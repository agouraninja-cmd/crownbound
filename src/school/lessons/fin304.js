// FIN 304 — Personal Finance & Wealth. Professor Kwabena Asamoah, the Trading Floor, in
// the Goldmark Exchange. Sixteen lessons in four units and the final test; the shape is written at
// the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'fin304-1',
    title: 'Budgets, cash flow and emergency savings',
    minutes: 12,
    goals: [
      'Build a monthly budget from your real take-home pay',
      'Compute a savings rate and set aside money for irregular bills',
      'Size an emergency fund and say where to keep it',
    ],
    steps: [
      {
        say: 'Welcome to Personal Finance. I planned retirements for families for years. The ones who did well were not richer. They had a system.',
        board: {
          title: 'Budgets, Cash Flow, Emergency Savings',
          lines: [
            'Cash flow: what comes in, what goes out',
            'A budget is a plan, not a punishment',
            'Pay yourself first',
            'Save for the bills that come once a year',
            'An emergency fund: your shock absorber',
          ],
        },
      },
      { say: 'Everything in personal finance starts with one number: is more money coming in than going out? If not, nothing else in this class can help you.' },
      {
        say: 'Cash flow is simple arithmetic. Use take-home pay, not salary, because take-home is what you can actually spend.',
        board: {
          title: 'Cash flow and savings rate',
          lines: [
            'Cash flow = take-home pay − spending',
            'Savings rate = amount saved ÷ take-home pay',
            'Take-home $3,000, spending $2,550',
            'Saved $450. Savings rate = 450 ÷ 3,000 = 15%',
          ],
        },
      },
      { say: 'Take-home is your pay after taxes and deductions like health insurance. It is the number on the deposit, not on the offer letter.' },
      {
        say: 'A common starting frame splits take-home three ways. It is a guide to adjust, not a law.',
        board: {
          title: 'The 50 / 30 / 20 frame',
          lines: [
            '50% needs: rent, food, utilities, transport, minimum debt',
            '30% wants: eating out, streaming, trips, hobbies',
            '20% saving and paying down debt',
            'Expensive city? Needs may be 60%. Adjust the rest.',
          ],
        },
      },
      { say: 'A student with a tight budget may save 5% right now, and that is fine. The habit matters more than the amount. Raise the rate with every raise.' },
      {
        check: {
          ask: 'Which item belongs under “needs” in a 50/30/20 budget?',
          replies: ['A streaming bundle', 'A weekend trip', 'Rent', 'A new game console'],
          right: 2,
          why: 'Needs are the costs of staying housed, fed, clothed and able to work. Rent counts. Wants are real, but you could cut them in a hard month.',
        },
      },
      { say: 'Pay yourself first. Automate a transfer to savings the day you are paid, and spend what is left. Willpower fades. Automation does not.' },
      {
        say: 'Some bills come once a year: insurance, a car registration, gifts. They feel like surprises but they are not. Break each one into a monthly slice.',
        board: {
          title: 'A sinking fund',
          lines: [
            'Annual cost ÷ 12 = monthly amount to set aside',
            'Car insurance $720 a year → $60 a month',
            'Annual fee $120 → $10 a month',
            'Keep the money in its own savings account',
          ],
        },
      },
      {
        check: {
          ask: 'You owe $900 for textbooks next year and want to set aside the same amount every month for 12 months. How much each month?',
          replies: ['$90', '$75', '$100', '$60'],
          right: 1,
          why: '900 ÷ 12 = $75 a month. The $90 answer divides by ten. Count the months you actually have.',
        },
      },
      {
        lab: {
          title: 'The three jars',
          at: 0,
          intro: 'Come over to the demonstration table. Three brass jars sit here, labeled needs, wants and savings. We will pour a month of pay into them.',
          steps: [
            { do: 'Pour in $3,000 of take-home pay', see: 'Needs get $1,500, wants $900, savings $600. That is 50, 30 and 20 percent. The jars are full to different heights, but the pour is done.' },
            {
              do: 'Rent rises by $300',
              ask: 'The needs jar now needs $300 more. Which jar should give up the money first?',
              replies: ['Savings', 'Wants', 'Needs'],
              right: 1,
              why: 'Rent is a need and cannot be skipped, and savings are for your future. Trim wants first. If it lasts, you may have to rethink the rent.',
            },
            { do: 'A $900 car repair arrives; the savings jar is empty', see: 'With nothing set aside, the repair goes on a credit card at about 24% a year. Winston: “That is the debt a small cushion prevents.”' },
            {
              do: 'Set aside 3 months of essentials in the savings jar',
              ask: 'Your essentials cost $2,000 a month. How big should a 3-month cushion be?',
              replies: ['$2,000', '$6,000', '$12,000'],
              right: 1,
              why: '3 × $2,000 = $6,000. Many planners suggest three to six months of essential costs, depending on how steady your income is.',
            },
          ],
          record: 'In your own words: which jar do you most often overfill or forget, and what would you change?',
          after: 'The jars are a picture of a budget. The real work is making the pour automatic.',
        },
      },
      {
        say: 'Now the emergency fund. Its job is to keep a surprise, a job loss, a repair, a medical bill, from becoming debt. Size it by your essential costs.',
        board: {
          title: 'The emergency fund',
          lines: [
            'Goal: 3 to 6 months of essential costs',
            'Steady job, no dependents: closer to 3',
            'Variable income, a family: closer to 6',
            'Start with one month, then build',
            'Keep it separate from spending money',
          ],
        },
      },
      { say: 'Keep it safe and reachable: a savings account at an FDIC-insured bank or an insured credit union. High-yield accounts pay more. Check rates.' },
      { say: 'Last, net worth: what you own minus what you owe. It may be negative in school, and that is normal. Track it yearly and watch it climb.' },
      { pause: 'Any questions so far? Budgets feel personal. Ask about your own situation if you like, and I will keep it general.' },
      {
        solve: {
          title: 'Your savings rate',
          prompt: 'Your take-home pay is $3,400 a month. You spend $2,890 and put the rest into savings. What is your savings rate, in percent?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Savings = take-home − spending.',
            '3,400 − 2,890 = 510. Divide by 3,400.',
          ],
          solution: 'Savings = 3,400 − 2,890 = $510. Savings rate = 510 ÷ 3,400 = 0.15, which is 15%.',
          after: 'Fifteen percent. A lot of planners aim near that for retirement alone, once you are working.',
        },
      },
      {
        solve: {
          title: 'How many months are covered?',
          prompt: 'Your essential costs are $2,300 a month and you have $4,600 in an emergency fund. For how many months could you cover them with no income?',
          answer: 2,
          unit: 'months',
          hints: [
            'Divide the fund by the monthly essentials.',
            '4,600 ÷ 2,300.',
          ],
          solution: 'Months covered = 4,600 ÷ 2,300 = 2. To reach six months you would need 6 × 2,300 = $13,800.',
          after: 'Two months is a real start. Every extra month you add makes a job loss less frightening.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a savings rate, and why pay yourself first?',
          example: 'A savings rate is the share of take-home pay I save. Paying myself first means saving automatically the day I am paid, so I spend only what is left.',
        },
      },
      { say: 'A budget is just a decision about your money made in advance, calmly, instead of in the checkout line. Next time we turn to credit and debt.' },
    ],
    recap: [
      'Cash flow is take-home pay minus spending. The savings rate is the saved share of take-home pay.',
      'A 50/30/20 split is a starting frame: needs, wants, then saving and debt. Adjust it to your life.',
      'Split a yearly bill into twelve monthly slices so it never surprises you.',
      'An emergency fund of three to six months of essentials, in an insured savings account, keeps a shock from becoming debt.',
    ],
    words: [
      { term: 'take-home pay', means: 'Pay after taxes and deductions; what lands in your account' },
      { term: 'cash flow', means: 'Money coming in minus money going out' },
      { term: 'savings rate', means: 'The share of take-home pay that you save' },
      { term: 'sinking fund', means: 'Money set aside monthly for a known future expense' },
      { term: 'emergency fund', means: 'Savings for surprises, usually three to six months of essentials' },
      { term: 'net worth', means: 'What you own minus what you owe' },
    ],
    homework: {
      deed: 'Write a one-month budget from your last three months of spending',
      how: 'Open your bank or card statements for the last three months. Add up take-home pay and group spending into needs, wants and saving. Write next month’s budget on one page, find your savings rate, and compute 3 months of essentials as your emergency target.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'fin304-2',
    title: 'Credit, debt and loans',
    minutes: 13,
    goals: [
      'Explain what a credit score is made of and how to raise one',
      'Find the monthly cost of a credit card balance and a loan',
      'Compare two loans by their total cost, not just the payment',
    ],
    steps: [
      {
        say: 'Debt is a tool. Used well, it buys a house or a degree. Used badly, it eats your future pay. Today we learn to tell the difference with arithmetic.',
        board: {
          title: 'Credit, Debt and Loans',
          lines: [
            'Credit scores and what builds them',
            'Credit cards: the cost of a balance',
            'Installment loans: payment, term, total cost',
            'Mortgages and amortization',
            'Paying debt down, and student loans',
          ],
        },
      },
      { say: 'A credit score is a number, 300 to 850 for the common FICO scores, that guesses how likely you are to repay. Lenders use it to set your rate.' },
      {
        say: 'FICO publishes what goes into its score. Copy these weights. Two items make up nearly two-thirds of it.',
        board: {
          title: 'What builds a FICO score',
          lines: [
            'Payment history: 35%',
            'Amounts owed (how much of your limit): 30%',
            'Length of credit history: 15%',
            'New credit: 10%',
            'Mix of credit types: 10%',
          ],
        },
      },
      { say: 'So: pay on time, every time, and keep card balances low against your limits. You can see your reports free from each bureau at annualcreditreport.com.' },
      {
        say: 'Cards charge interest on a balance you carry. The APR, the annual percentage rate, is spread over each month. Watch what the minimum payment does.',
        board: {
          title: 'The cost of a card balance',
          lines: [
            'Balance $3,000, APR 20%',
            'Monthly interest ≈ 3,000 × 0.20 ÷ 12 = $50',
            'A minimum payment of about $90 pays $50 of interest',
            'Only about $40 reduces the balance',
            'Pay in full every month and the interest is zero',
          ],
        },
      },
      {
        check: {
          ask: 'You carry a $2,000 card balance at 24% APR and pay only the minimum. What happens to the debt?',
          replies: ['It is gone in a year', 'It shrinks slowly while interest keeps adding up', 'It stays the same forever', 'The bank forgives it'],
          right: 1,
          why: 'Most of each minimum payment goes to interest, so the balance falls slowly, and you may pay for years. Paying more than the minimum shortens it a lot.',
        },
      },
      {
        say: 'A car loan is an installment loan: equal payments over a fixed term. You met the formula in Principles of Finance. Here are the results.',
        board: {
          title: 'A $24,000 car loan at 6%',
          lines: [
            '60 months: payment $463.99, total paid $27,839',
            '   total interest ≈ $3,839',
            '36 months: payment $730.13, total paid $26,285',
            '   total interest ≈ $2,285',
          ],
        },
      },
      { say: 'The longer loan has the lower payment, and it costs $1,554 more. Dealers love to talk about the payment. Always ask for the total cost.' },
      {
        check: {
          ask: 'The same loan is offered for 48 months or for 72 months, at the same rate. Which costs more in total interest?',
          replies: ['The 48-month loan', 'The 72-month loan', 'They cost the same', 'It depends only on the lender'],
          right: 1,
          why: 'A longer term keeps the balance outstanding longer, so interest builds for longer. The payment is smaller, but the total cost is larger.',
        },
      },
      {
        lab: {
          title: 'Comparing loan offers',
          at: 2,
          intro: 'Come over to the order desk. Winston has three loan offers on the slate for the same $15,000. Let us see what each really costs.',
          steps: [
            { do: 'Read offer A and offer B', see: 'A: 6% for 36 months, $456.33 a month. B: 6% for 60 months, $289.99 a month. B looks cheaper because the payment is lower.' },
            {
              do: 'Add up what each costs in total',
              ask: 'About how much more interest does offer B cost than offer A?',
              replies: ['$300', '$972', '$2,400'],
              right: 1,
              why: 'A pays 36 × 456.33 = $16,428, so $1,428 of interest. B pays 60 × 289.99 = $17,400, so $2,400. The difference is about $972.',
            },
            { do: 'Offer C: 60 months at 9%, a lower score’s rate', see: 'The payment is $311.38 and the total interest $3,683, which is $1,283 more than B. Same loan, same term, a weaker credit score. Winston: “That is what a score is worth.”' },
            {
              do: 'Choose by the cost of borrowing, then by the budget',
              ask: 'Which should you compare first when choosing between loans?',
              replies: ['The monthly payment', 'The APR and total interest', 'The lender’s advertising'],
              right: 1,
              why: 'APR and total interest show the true cost. The payment must fit your budget, but it is a poor way to compare loans.',
            },
          ],
          record: 'In your own words: how would you decide between a loan with a lower payment and one with a lower total cost?',
          after: 'Cost first, payment second. Most borrowers do it backward.',
        },
      },
      {
        say: 'A mortgage is the same loan stretched long, and it shows amortization: early payments are mostly interest, and late payments are mostly principal.',
        board: {
          title: 'A $300,000 mortgage at 6%, 30 years',
          lines: [
            'Monthly payment (principal + interest): $1,798.65',
            'Month 1 interest: 300,000 × 0.005 = $1,500',
            'Month 1 principal: 1,798.65 − 1,500 = $298.65',
            'Total paid over 30 years ≈ $647,500',
          ],
        },
      },
      { say: 'With several debts there are two plans. Avalanche pays the highest rate first and costs least. Snowball pays the smallest balance first.' },
      { say: 'Student loans have their own rules. Federal loans offer protections, such as income-based plans, that private loans may lack. See studentaid.gov.' },
      { say: 'A test for any debt: does it buy something that lasts or earns more than it costs? A degree or a modest home often does. A card vacation does not.' },
      { pause: 'Any questions so far? Debt is where a lot of people feel shame, so no question here is too basic.' },
      {
        solve: {
          title: 'A month of card interest',
          prompt: 'You carry a $3,000 card balance at 20% APR. Using the monthly rate (APR ÷ 12), about how much interest is added in one month, in dollars?',
          answer: 50,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$50', '49.32'],
          hints: [
            'The monthly rate is the APR divided by 12.',
            '20% ÷ 12 is about 1.667%. Multiply it by 3,000.',
          ],
          solution: 'Monthly rate = 0.20 ÷ 12 = 0.016667. Interest = 3,000 × 0.016667 = $50. Cards usually compute daily, which gives about $49 for a 30-day month.',
          after: 'Fifty dollars a month for nothing. Pay it off and that money is yours again.',
        },
      },
      {
        solve: {
          title: 'The first mortgage payment',
          prompt: 'A $300,000 mortgage at 6% a year has a payment of $1,798.65. In month 1, how many dollars of that payment go to principal rather than interest?',
          answer: 298.65,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$298.65', '298.65'],
          hints: [
            'Month 1 interest is the monthly rate times the whole balance.',
            '0.06 ÷ 12 = 0.005, and 0.005 × 300,000 = 1,500. Subtract from the payment.',
          ],
          solution: 'Interest = 0.005 × 300,000 = $1,500. Principal = 1,798.65 − 1,500 = $298.65. Each month the balance shrinks a little, so the interest share shrinks and the principal share grows.',
          after: 'Only $298.65 of $1,798.65 touches the loan. That is why early extra payments on principal are powerful.',
        },
      },
      {
        solve: {
          title: 'Total interest on a loan',
          prompt: 'You borrow $12,000 for 36 months at 6%, with a payment of $365.06 a month. How much total interest do you pay, to the nearest dollar?',
          answer: 1142,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$1,142', '1142.16'],
          hints: [
            'Total paid is the payment times the number of payments.',
            '365.06 × 36 = 13,142. Subtract the amount borrowed.',
          ],
          solution: 'Total paid = 365.06 × 36 = $13,142.16. Interest = 13,142.16 − 12,000 = $1,142.16, about $1,142.',
          after: 'Eleven hundred dollars is the price of borrowing. Now you can compare it with what the loan buys.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are two ways to raise a credit score, and why compare loans by total cost?',
          example: 'Pay every bill on time and keep card balances low against limits. A lower payment can hide a longer term, which costs more interest overall.',
        },
      },
      { say: 'Debt is borrowed time. Borrow it deliberately, know the cost, and have a plan to pay it back. Next: the long game, investing for retirement.' },
    ],
    recap: [
      'A FICO score weighs payment history (35%) and amounts owed (30%) most. Pay on time and keep balances low.',
      'A card balance costs about the APR ÷ 12 each month, and minimum payments mostly cover interest.',
      'A longer loan has a smaller payment but costs more interest overall. Compare by APR and total cost.',
      'Early mortgage payments are mostly interest. Avalanche pays the highest rate first, snowball the smallest balance.',
    ],
    words: [
      { term: 'APR', means: 'Annual percentage rate; the yearly cost of borrowing, fees included for loans' },
      { term: 'credit score', means: 'A number from 300 to 850 that estimates how likely you are to repay' },
      { term: 'principal', means: 'The amount borrowed and still owed, apart from interest' },
      { term: 'amortization', means: 'Paying off a loan in equal payments, with the interest share shrinking over time' },
      { term: 'term', means: 'The length of a loan' },
      { term: 'avalanche method', means: 'Paying debts off from the highest interest rate down' },
      { term: 'snowball method', means: 'Paying debts off from the smallest balance up' },
    ],
    homework: {
      deed: 'Pull your credit report and list every debt with its APR',
      how: 'Get your free credit reports from annualcreditreport.com. Check them for errors. Then write a list of every debt you or your household has: balance, APR and minimum payment. Rank them by APR to find which the avalanche method would target first.',
      link: 'https://www.annualcreditreport.com',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'fin304-3',
    title: 'Investing for retirement: 401(k)s and IRAs',
    minutes: 14,
    goals: [
      'Say how a 401(k), a traditional IRA and a Roth IRA differ',
      'Work out an employer match and compare traditional with Roth',
      'Explain why starting early and low fees matter so much',
    ],
    steps: [
      {
        say: 'Retirement is the biggest number most people ever save toward, and the later you start, the harder it is to reach. Today: the accounts that help.',
        board: {
          title: 'Investing for Retirement',
          lines: [
            '401(k): the workplace account, and the match',
            'Traditional vs. Roth: pay tax now or later',
            'The IRA, and the rules on early withdrawal',
            'Why time and fees decide the result',
            'The order to fill your accounts',
          ],
        },
      },
      { say: 'A 401(k) is an employer’s retirement account. Money leaves your paycheck, goes into funds you pick from a menu, and grows with tax advantages.' },
      {
        say: 'Many employers match part of what you put in. It is free money, and the best return you will ever get.',
        board: {
          title: 'The employer match',
          lines: [
            'Example: match 100% of the first 4% of pay',
            'Salary $60,000. You contribute 4% = $2,400',
            'Employer adds $2,400. You now have $4,800',
            'Contribute only 2%? You leave $1,200 on the table',
            'Check the “vesting” schedule: when the match is yours',
          ],
        },
      },
      {
        say: 'Two flavors of tax treatment. Traditional: you skip tax now and pay it on withdrawal. Roth: you pay tax now and withdraw tax-free later.',
        board: {
          title: 'Traditional vs. Roth',
          lines: [
            'Traditional: deduction now, taxed when you withdraw',
            'Roth: taxed now, qualified withdrawals tax-free',
            'Qualified: age 59½ and the account open 5 years',
            'Same tax rate now and later: the results are equal',
            'Expect a higher rate later: Roth wins',
          ],
        },
      },
      {
        say: 'Why equal? A worked case. Both start with $4,000 of pay before tax, at a 25% rate, and the money grows to five times its size.',
        board: {
          title: 'Same rate, same result',
          lines: [
            'Traditional: $4,000 in → grows to $20,000 → tax 25% → $15,000',
            'Roth: pay 25% tax now → $3,000 in → grows to $15,000',
            'Tax-free at withdrawal: $15,000',
            'Same answer. The rate on the way in and out is what matters',
          ],
        },
      },
      {
        check: {
          ask: 'You are a student in the lowest tax bracket now, and you expect to earn much more later. Which account usually favors you?',
          replies: ['Traditional, since the deduction is worth more now', 'Roth, since you pay tax at today’s low rate', 'Neither can ever matter', 'A taxable account only'],
          right: 1,
          why: 'If you pay tax at a low rate now and would otherwise pay a higher rate later, Roth is better. A traditional account favors people whose rate will fall.',
        },
      },
      { say: 'An IRA is an individual retirement account you open yourself, at a brokerage. The IRS sets yearly limits on what you can put in.' },
      { say: 'For 2026 the limits are $24,500 for a 401(k) and $7,500 for an IRA, with extra allowed after 50. They rise most years, so check irs.gov.' },
      { say: 'Early withdrawals cost you. Before 59½, a traditional withdrawal means tax plus a 10% penalty, with exceptions. Roth contributions can come out.' },
      {
        check: {
          ask: 'At age 30 you withdraw $10,000 from a traditional IRA for a vacation. What usually happens?',
          replies: ['Nothing, it is your money', 'You owe income tax and a 10% penalty', 'You owe only a 10% penalty', 'You pay only a fee to the bank'],
          right: 1,
          why: 'Before 59½, a traditional withdrawal is taxed as income and hit with a 10% penalty, unless an exception applies. It is a costly way to spend.',
        },
      },
      {
        lab: {
          title: 'Two savers, ten years apart',
          at: 0,
          intro: 'Come over to the demonstration table. Two brass coin stacks, two savers. Each saves $300 a month, but one starts ten years later.',
          steps: [
            { do: 'Fill Saver A’s stack: age 25 to 65, 40 years', see: 'At 7% a year, compounded monthly, it reaches about $787,444. A put in $144,000 of their own money. (An illustration, not a prediction.)' },
            { do: 'Fill Saver B’s stack: age 35 to 65, 30 years', see: 'The same $300 a month for 30 years reaches about $365,991. B put in $108,000.' },
            {
              do: 'Compare the stacks',
              ask: 'B put in 75% as much money as A. About what share of A’s final sum did B end up with?',
              replies: ['About 75%', 'About 46%', 'About 25%'],
              right: 1,
              why: '365,991 ÷ 787,444 is about 0.46. Ten fewer years cost B more than half the result, because the early dollars have the longest to compound.',
            },
            {
              do: 'Split A’s stack into deposits and growth',
              ask: 'About what share of A’s final $787,444 is growth rather than deposits?',
              replies: ['About 18%', 'About 50%', 'About 82%'],
              right: 2,
              why: '787,444 − 144,000 = 643,444, which is about 82%. Most of a long saver’s money comes from compounding, not from deposits.',
            },
          ],
          record: 'In your own words: what is the cheapest, hardest-to-replace thing a young saver has?',
          after: 'Time. You cannot buy it back later at any price. Start small, and start now.',
        },
      },
      {
        say: 'What is inside the account matters too. Many people use low-cost index funds, or a target-date fund that shifts safer as retirement nears.',
        board: {
          title: 'Fees compound too',
          lines: [
            '$10,000 for 30 years, 7% before fees',
            'Fund fee 0.05% a year: about $75,063',
            'Fund fee 1.00% a year: about $57,435',
            'The 1% fee costs about $17,600',
          ],
        },
      },
      {
        say: 'A fee is quoted as an expense ratio. It comes out of your return every year, whether the fund gains or not. Compare it before you buy.',
      },
      {
        say: 'So what order do you fill accounts in? A common path, which you can adjust to your life:',
        board: {
          title: 'A common order',
          lines: [
            '1. 401(k) up to the full employer match',
            '2. Pay off high-interest debt, like cards',
            '3. Build the emergency fund',
            '4. Roth IRA (or traditional), up to the limit',
            '5. More 401(k), then a taxable brokerage account',
          ],
        },
      },
      { say: 'A taxable brokerage account has no limit and no age rule, but you owe tax on dividends and on gains when you sell. Fill it after the accounts above.' },
      { pause: 'Any questions? Tax rules change often, so tell me which part is fuzziest and I will say how to look it up.' },
      {
        solve: {
          title: 'The employer match',
          prompt: 'You earn $60,000 and your employer matches 100% of the first 4% of pay you contribute. You contribute 6%. How many dollars does your employer add in a year?',
          answer: 2400,
          unit: 'dollars',
          accept: ['$2,400', '2400.00'],
          hints: [
            'The match stops at 4% of pay, even though you contribute 6%.',
            '4% of 60,000 is 2,400. The match is 100% of that.',
          ],
          solution: 'The match covers the first 4% of pay: 0.04 × 60,000 = $2,400. A 100% match adds $2,400. Your extra 2% earns no match, though it still grows.',
          after: 'Twenty-four hundred free dollars a year. A 100% instant return is hard to beat anywhere.',
        },
      },
      {
        solve: {
          title: 'Roth after tax',
          prompt: 'You have $4,000 of pay before tax and a 25% tax rate now. You pay the tax and put the rest into a Roth IRA. Its value grows to 5 times what you put in. What do you withdraw, tax-free, in dollars?',
          answer: 15000,
          unit: 'dollars',
          accept: ['$15,000', '15000.00'],
          hints: [
            'First take 25% tax off the $4,000.',
            '4,000 × 0.75 = 3,000 goes in. Then multiply by 5.',
          ],
          solution: 'After tax: 4,000 × 0.75 = $3,000 invested. It grows to 3,000 × 5 = $15,000, withdrawn tax-free. A traditional account would give 20,000 × 0.75 = $15,000, the same.',
          after: 'Fifteen thousand either way, when the rate is unchanged. So the real question is which rate you expect later.',
        },
      },
      {
        solve: {
          title: 'The fee gap',
          prompt: 'Two funds earn 7% a year before fees. One charges 0.05% and grows $10,000 to $75,063 in 30 years. The other charges 1% and grows it to $57,435. How many dollars does the higher fee cost you?',
          answer: 17628,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$17,628'],
          hints: [
            'Subtract the lower final value from the higher one.',
            '75,063 − 57,435.',
          ],
          solution: '75,063 − 57,435 = $17,628. A fee that looks like one percentage point eats about a quarter of the final balance over 30 years.',
          after: 'Seventeen thousand dollars lost to a number most people never look at. Look at it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: Roth or traditional, and which would you open first? Say why.',
          example: 'A Roth makes sense now because my tax rate is low and I expect to earn more later. I will take the 401(k) match first.',
        },
      },
      { say: 'Do not wait to be an expert. Open the account, capture the match, and automate it. The rest you can learn while the money grows.' },
    ],
    recap: [
      'A 401(k) is an employer plan, and a match is free money. Take the full match first.',
      'Traditional: tax later. Roth: tax now. With the same rate on both ends, the results are equal; if your rate will rise, Roth wins.',
      'Withdrawing from a traditional account before 59½ usually costs tax plus a 10% penalty. Limits are set yearly; check irs.gov.',
      'Start early and keep fees low: compounding does most of the work over 30 or 40 years.',
    ],
    words: [
      { term: '401(k)', means: 'A retirement account offered by an employer, funded from your paycheck' },
      { term: 'employer match', means: 'Money an employer adds to your 401(k) when you contribute' },
      { term: 'traditional account', means: 'A retirement account where contributions are deductible and withdrawals are taxed' },
      { term: 'Roth account', means: 'A retirement account funded with after-tax money, with qualified withdrawals tax-free' },
      { term: 'IRA', means: 'Individual retirement account that you open yourself' },
      { term: 'vesting', means: 'The schedule by which an employer’s match becomes yours' },
      { term: 'expense ratio', means: 'The yearly fee a fund charges, as a percent of your money' },
    ],
    homework: {
      deed: 'Find your match and the fees on a real retirement option',
      how: 'If you have a job, read your 401(k) plan summary and write down the match, the vesting schedule and the expense ratio of its default fund. If not, look up a target-date index fund from a big fund company and write its expense ratio and its top holdings. Then write your plan to start one account.',
      link: 'https://www.irs.gov/retirement-plans',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'fin304-4',
    title: 'Insurance, taxes and estate basics',
    minutes: 14,
    goals: [
      'Work out what you pay on a medical bill under a deductible and coinsurance',
      'Tell a marginal tax rate from an average rate, and a deduction from a credit',
      'Name the documents and designations that protect your family',
    ],
    steps: [
      {
        say: 'Three topics that never feel urgent until they are. Insurance covers big losses, taxes take a share of income, and estate planning handles the rest.',
        board: {
          title: 'Insurance, Taxes, Estate Basics',
          lines: [
            'Insurance: pay a small cost to avoid a large one',
            'Premium, deductible, coinsurance, out-of-pocket max',
            'Marginal rate vs. average rate',
            'Deductions and credits',
            'Wills, beneficiaries and power of attorney',
          ],
        },
      },
      { say: 'Insurance hands a big, unlikely loss to a company for a small regular fee. Insure what you could not afford to lose, not what you could.' },
      {
        say: 'Health insurance has four numbers you must know. Copy them down.',
        board: {
          title: 'Reading a health plan',
          lines: [
            'Premium: what you pay each month to have the plan',
            'Deductible: what you pay first, each year',
            'Coinsurance: your share after the deductible (say 20%)',
            'Out-of-pocket maximum: the most you pay in a year',
            'Network: use in-network providers to pay less',
          ],
        },
      },
      {
        say: 'Here is a bill worked through. Deductible $1,500, coinsurance 20%, out-of-pocket maximum $5,000, and a $10,000 hospital bill.',
        board: {
          title: 'A $10,000 bill',
          lines: [
            'You pay the first $1,500 (deductible)',
            'Remaining 8,500 × 20% = $1,700',
            'You pay 1,500 + 1,700 = $3,200',
            'Under the $5,000 cap, so $3,200 stands',
          ],
        },
      },
      {
        check: {
          ask: 'Same plan: $1,500 deductible, 20% coinsurance, $5,000 out-of-pocket maximum. A surgery bill is $50,000. About what do you pay?',
          replies: ['$11,200', '$5,000', '$10,000', '$1,500'],
          right: 1,
          why: 'By the formula you would owe 1,500 + 0.20 × 48,500 = $11,200. But the out-of-pocket maximum caps your share at $5,000 for the year.',
        },
      },
      { say: 'Other coverage: auto liability, required in nearly every state, renters insurance for your things, and disability insurance if others rely on you.' },
      { say: 'Life insurance matters only if someone depends on your income. Usually cheap term life, for set years, is enough. Whole life costs far more.' },
      {
        check: {
          ask: 'You are 30, have two young children and need life insurance to cover 20 years of their needs. What is usually the better fit?',
          replies: ['Term life insurance', 'Whole life, since it lasts forever', 'No insurance at all', 'Life insurance only on the kids'],
          right: 0,
          why: 'Term insurance buys the most protection for the years your family relies on you, at a lower price. Whole life bundles in a savings feature at a higher cost.',
        },
      },
      { say: 'An HSA, a health savings account, pairs with a high-deductible plan. Money goes in untaxed, grows untaxed, and comes out untaxed for medical costs.' },
      {
        say: 'Now taxes. The U.S. income tax is progressive, with higher rates on higher slices. Here is a made-up, simple version to learn the mechanism.',
        board: {
          title: 'Marginal vs. average (toy brackets)',
          lines: [
            '10% on the first $20,000 of taxable income',
            '20% on every dollar above $20,000',
            'Taxable income $50,000:',
            'Tax = 2,000 + 6,000 = $8,000',
            'Average = 8,000 ÷ 50,000 = 16%; marginal = 20%',
          ],
        },
      },
      { say: 'The marginal rate is the rate on your next dollar. The average rate is total tax over total income. A raise never retaxes your old dollars.' },
      {
        say: 'Deductions and credits both cut your tax, but in different ways. A credit is far stronger per dollar.',
        board: {
          title: 'Deduction vs. credit',
          lines: [
            'Deduction: lowers taxable income',
            '$1,000 deduction at a 22% rate saves $220',
            'Credit: lowers the tax itself, dollar for dollar',
            '$1,000 credit saves $1,000',
          ],
        },
      },
      {
        lab: {
          title: 'The tax staircase',
          at: 0,
          intro: 'Come over to the demonstration table. A brass staircase stands here with two steps: 10% up to $20,000, and 20% above. Let us climb it.',
          steps: [
            {
              do: 'Climb to $30,000 of taxable income',
              ask: 'How much tax is owed on $30,000 of taxable income?',
              replies: ['$3,000', '$4,000', '$6,000'],
              right: 1,
              why: 'The first $20,000 at 10% is $2,000. The next $10,000 at 20% is $2,000. Total $4,000. $3,000 and $6,000 apply one rate to every dollar.',
            },
            { do: 'Take a $1,000 raise, to $31,000', see: 'Only the new $1,000 sits on the 20% step, so tax rises by $200 and the raise nets $800. The old dollars stay on their old steps. A raise never lowers take-home pay.' },
            {
              do: 'Compare a $1,000 deduction with a $500 credit',
              ask: 'At the 20% step, which saves more tax?',
              replies: ['The $1,000 deduction', 'The $500 credit', 'They are equal'],
              right: 1,
              why: 'The deduction saves 20% of $1,000, which is $200. The credit takes $500 straight off the tax. A credit beats a deduction of the same face value.',
            },
          ],
          record: 'In your own words: why is “I will not take the raise, it will push me into a higher bracket” a myth?',
          after: 'Only the slice above each step is taxed at the higher rate. Real brackets work the same way, with more steps.',
        },
      },
      { say: 'Withholding takes tax from each paycheck, so a big refund is a loan to the government. Investments held over a year usually earn lower tax rates.' },
      {
        say: 'Estate planning is for everyone, not only the wealthy. It answers who decides for you if you cannot, and who gets what if you die.',
        board: {
          title: 'The basic documents',
          lines: [
            'Will: who gets your property, and who guards your children',
            'Beneficiary designations: on 401(k)s, IRAs, life insurance',
            'Durable power of attorney: someone to handle money',
            'Health care directive: someone to decide care',
            'Check state rules; a lawyer or reputable service can help',
          ],
        },
      },
      { say: 'A beneficiary form beats a will. If an old one names an ex, the ex usually gets the account, whatever the will says. Review forms after life changes.' },
      { say: 'Most families owe no federal estate tax, because the exemption is very high. Some states have their own estate or inheritance taxes, so check yours.' },
      { pause: 'Any questions? Laws vary by state and change, so tell me what you want to look up and I will point you to the right place.' },
      {
        solve: {
          title: 'Your share of a medical bill',
          prompt: 'Your plan has a $1,000 deductible, 20% coinsurance after it, and a $4,000 out-of-pocket maximum. You have a $6,000 bill. How much do you pay, in dollars?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000', '2000.00'],
          hints: [
            'Pay the deductible first, then 20% of what is left.',
            '6,000 − 1,000 = 5,000. Twenty percent of 5,000 is 1,000.',
          ],
          solution: 'Deductible: $1,000. Remaining $5,000 × 20% = $1,000. Total $2,000. It is below the $4,000 maximum, so you pay $2,000.',
          after: 'Two thousand dollars. Which is why the emergency fund from lesson one earns its keep.',
        },
      },
      {
        solve: {
          title: 'Average tax rate',
          prompt: 'Toy brackets: 10% on the first $20,000 and 20% above it. On $40,000 of taxable income, what is your average tax rate, in percent?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Tax on the first $20,000 is 2,000. Tax on the next $20,000 is at 20%.',
            'Tax = 2,000 + 4,000 = 6,000. Divide by 40,000.',
          ],
          solution: 'Tax = 0.10 × 20,000 + 0.20 × 20,000 = 2,000 + 4,000 = $6,000. Average rate = 6,000 ÷ 40,000 = 0.15, which is 15%. The marginal rate is 20%.',
          after: 'Fifteen percent average, twenty percent marginal. Keep the two apart and tax talk gets easy.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which three documents or forms would you set up first, and who would you name in each?',
          example: 'A will, beneficiaries on my accounts, and a health care directive. I would name my sister for the directive and my parents as beneficiaries for now.',
        },
      },
      { say: 'You now have a map: budget, borrow carefully, invest early, insure the big risks and write the plan down. Do them once, and let time work for you.' },
    ],
    recap: [
      'On a medical bill you pay the deductible, then your coinsurance share, never more than the out-of-pocket maximum.',
      'Insure losses you could not afford. Term life usually fits people with dependents, and an HSA pairs with a high-deductible plan.',
      'The marginal rate applies to your next dollar and the average rate to all of them. A credit beats a deduction of the same size.',
      'A will, beneficiary designations, a power of attorney and a health care directive protect your family. Beneficiary forms beat a will.',
    ],
    words: [
      { term: 'premium', means: 'What you pay for an insurance policy, usually monthly' },
      { term: 'deductible', means: 'What you pay yourself before insurance starts to pay' },
      { term: 'coinsurance', means: 'Your percentage share of a covered bill after the deductible' },
      { term: 'out-of-pocket maximum', means: 'The most you pay for covered care in a plan year' },
      { term: 'marginal tax rate', means: 'The tax rate on your next dollar of income' },
      { term: 'tax credit', means: 'An amount that subtracts directly from the tax you owe' },
      { term: 'beneficiary', means: 'The person named to receive an account or policy when you die' },
    ],
    homework: {
      deed: 'Check who you named as beneficiary on every account and policy',
      how: 'List each account or policy that has a beneficiary: bank accounts with a payable-on-death form, any 401(k) or IRA, life insurance. Log in or call and confirm who is named and whether that is who you want today. Then write down who would handle your money and health decisions if you could not.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'fin304-5',
    title: 'Practice: a budget that balances to zero',
    minutes: 13,
    goals: [
      'Build a zero-based budget where every dollar of take-home pay has a job',
      'Budget an irregular income from its lowest month',
      'Check a budget against what you really spent, and catch the usual mistakes',
    ],
    steps: [
      {
        say: 'Unit two is practice. In lesson one you built a budget. Now we make it hold up against real life, with real messy numbers.',
        board: {
          title: 'Practice: A Budget That Balances',
          lines: [
            'Zero-based: every dollar gets a job',
            'Irregular income: budget on the lean month',
            'Plan vs. actual: the monthly check',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'A zero-based budget gives every dollar of take-home pay a job before the month begins. Pay minus the jobs is zero: not zero spent, zero unassigned.' },
      {
        say: 'Here is a worked case. Jordan takes home $3,200 a month. Watch me assign it, line by line.',
        board: {
          title: 'Jordan: $3,200 take-home',
          lines: [
            'Rent 1,150 · Food 420 · Utilities 160',
            'Transport 240 · Phone 55 · Min. debt 120',
            'Insurance slice 60 · Wants 500 · Savings 400',
            'Total assigned: $3,105',
            'Left to assign: 3,200 − 3,105 = $95',
          ],
        },
      },
      { say: 'Ninety-five dollars has no job. If you leave it, it drifts into wants. Give it one: extra on the card, or the emergency fund.' },
      {
        check: {
          ask: 'A zero-based budget has $0 left to assign. What does that mean?',
          replies: ['You will spend every dollar', 'Every dollar has a planned job, saving included', 'You have no savings', 'Your income is zero'],
          right: 1,
          why: 'Zero is the unassigned amount, not the savings. Savings and debt payments are jobs too. Many zero-based budgets save a lot.',
        },
      },
      {
        say: 'Now you do one. Your take-home and your list are on the slate. Find what is still unassigned.',
      },
      {
        solve: {
          title: 'What is left to assign?',
          prompt: 'Take-home pay $2,750. Rent $980, food $380, utilities $140, bus pass $90, phone $45, minimum loan payment $160, a $50 slice for yearly bills, wants $400, savings $300. How much is still unassigned?',
          answer: 205,
          unit: 'dollars',
          hints: [
            'Add every line, then subtract the total from take-home pay.',
            '980 + 380 + 140 + 90 + 45 + 160 + 50 + 400 + 300 = 2,545.',
          ],
          solution: 'Assigned: 980 + 380 + 140 + 90 + 45 + 160 + 50 + 400 + 300 = $2,545. Unassigned: 2,750 − 2,545 = $205. Give it a job before the month starts.',
          after: 'Two hundred five dollars found. That is a month of a debt paid faster, or a start on the cushion.',
        },
      },
      {
        say: 'Harder case: an income that changes. Tips, gig work, commission, freelance. The trick is to budget on your lean month, not your average.',
        board: {
          title: 'Irregular income',
          lines: [
            'Find your lowest month of the past 6 to 12',
            'Budget needs and minimums on that amount',
            'In a good month, the extra goes to a buffer',
            'Pay yourself a steady "salary" from the buffer',
            'Self-employed? Set aside money for taxes too',
          ],
        },
      },
      { say: 'Budget on the average and half your months come up short. Budget on the lowest and the good months fill a buffer that carries the bad ones.' },
      {
        solve: {
          title: 'Filling the buffer',
          prompt: 'A freelancer earned $1,800, $2,600, $1,500 and $2,300 over four months. She budgets on her lowest month, $1,500, and puts every dollar above it into a buffer. How much went into the buffer over the four months?',
          answer: 2200,
          unit: 'dollars',
          hints: [
            'For each month, subtract $1,500.',
            '300 + 1,100 + 0 + 800.',
          ],
          solution: 'Above $1,500: 300, 1,100, 0 and 800. Buffer = 300 + 1,100 + 0 + 800 = $2,200. That is over a lean month banked.',
          after: 'Two thousand two hundred dollars of calm. Her bad month no longer reaches her rent.',
        },
      },
      {
        say: 'The check that makes a budget real is plan versus actual. At month end, put what you planned beside what you spent.',
        board: {
          title: 'Plan vs. actual',
          lines: [
            'Category · Planned · Actual · Difference',
            'Food · 420 · 515 · over 95',
            'Transport · 240 · 205 · under 35',
            'Over by % = difference ÷ planned',
            'Fix the plan or fix the habit, not both blind',
          ],
        },
      },
      {
        solve: {
          title: 'Over by how much?',
          prompt: 'You planned $400 for groceries and spent $470. By what percent did you go over the plan?',
          answer: 17.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Difference ÷ planned.',
            '70 ÷ 400.',
          ],
          solution: 'Difference = 470 − 400 = $70. Over by 70 ÷ 400 = 0.175, which is 17.5%.',
          after: 'Seventeen and a half percent. Ask whether the plan was too low or the month was unusual.',
        },
      },
      {
        say: 'Now the mistakes I saw again and again in families’ budgets. Copy them, and check your own budget for each one.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Budgeting gross pay instead of take-home',
            'Forgetting yearly and irregular bills',
            'No line for fun, so the plan breaks in a week',
            'Subscriptions nobody remembers signing up for',
            'Never comparing plan with actual',
          ],
        },
      },
      {
        check: {
          ask: 'Your budget sums to your salary of $60,000 ÷ 12 = $5,000 a month, but $3,900 lands in your account. What went wrong?',
          replies: ['You budgeted gross pay, not take-home', 'You forgot a want', 'Nothing; that is normal', 'You saved too much'],
          right: 0,
          why: 'Taxes, insurance and retirement come out before pay lands. Budget the $3,900 you can spend, or you are $1,100 short every month.',
        },
      },
      { say: 'Checking your own work is quick: add the categories and see they equal take-home. Then read three months of statements for anything not on the plan.' },
      { say: 'One more habit: keep a small miscellaneous line, about 2 to 5% of take-home. Something always comes up, and this keeps the plan honest.' },
      { pause: 'Any questions so far? Irregular income trips up many people. Ask if your pay works differently.' },
      {
        explain: {
          ask: 'Explain to a friend with tip income why she should budget on her lowest month, not her average.',
          look: ['lowest', 'average', 'buffer', 'short'],
          model: 'If you budget on your average, about half your months come in below it and you fall short. Budget your needs on the lowest month, and save the extra from good months in a buffer to cover the lean ones.',
        },
      },
      { say: 'Good. A budget that balances to zero, a buffer for lumpy pay, and a monthly look at plan against actual. Next we practice paying off debt.' },
    ],
    recap: [
      'In a zero-based budget, take-home pay minus every planned job, saving included, equals zero.',
      'With irregular income, budget needs on the lowest month and bank the good months in a buffer.',
      'Each month, compare plan with actual; over by % = difference ÷ planned.',
      'Catch the usual mistakes: gross pay, forgotten yearly bills, no fun money, stray subscriptions.',
    ],
    words: [
      { term: 'zero-based budget', means: 'A budget that assigns every dollar of take-home pay a job, so nothing is left unplanned' },
      { term: 'irregular income', means: 'Pay that changes from month to month, such as tips, commission or freelance work' },
      { term: 'income buffer', means: 'Savings from good months used to pay a steady amount in lean months' },
      { term: 'variance', means: 'The difference between what was planned and what really happened' },
      { term: 'gross pay', means: 'Pay before taxes and deductions are taken out' },
    ],
    homework: {
      deed: 'Make a zero-based budget for next month and check last month against it',
      how: '1. In a spreadsheet or on paper, list next month’s take-home pay. 2. Give every dollar a job until $0 is left to assign, saving and yearly-bill slices included. 3. If your pay varies, use your lowest month of the last six. 4. Put last month’s real spending beside each line and mark any category over by more than 10%. 5. Save the sheet.',
      link: 'https://www.consumerfinance.gov/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'fin304-6',
    title: 'Practice: paying debt down faster',
    minutes: 14,
    goals: [
      'Order several debts by the avalanche and the snowball methods',
      'Work out where a payment goes: interest first, then principal',
      'Judge a balance transfer and spot debt traps before they cost you',
    ],
    steps: [
      {
        say: 'In lesson two we met avalanche and snowball. Today you use them on a real-looking set of debts, and price the shortcuts people are offered.',
        board: {
          title: 'Practice: Paying Debt Down',
          lines: [
            'List every debt: balance, APR, minimum',
            'Avalanche: highest rate first',
            'Snowball: smallest balance first',
            'Balance transfers: read the fee',
            'Traps: settlement firms, closing old cards',
          ],
        },
      },
      {
        say: 'Meet Sam. Three debts. Always pay every minimum, then send every extra dollar to one target.',
        board: {
          title: 'Sam’s debts',
          lines: [
            'Card A: $3,000 at 24%, minimum $90',
            'Card B: $900 at 18%, minimum $30',
            'Car loan: $8,000 at 7%, payment $250',
            'Extra money each month: $200',
          ],
        },
      },
      {
        check: {
          ask: 'Using the avalanche method, which of Sam’s debts gets the extra $200 first?',
          replies: ['Card B, the smallest balance', 'The car loan, the biggest balance', 'Card A, the highest rate', 'Split it evenly'],
          right: 2,
          why: 'Avalanche targets the highest APR, Card A at 24%. It saves the most interest. The snowball would pick Card B for a quick win.',
        },
      },
      { say: 'Snowball is not foolish. Card B is gone in about four months, and that early win keeps many people going. The best plan is one you finish.' },
      {
        say: 'Next, where a card payment goes. Interest for the month is taken first. Only what is left cuts the balance.',
        board: {
          title: 'One payment, split',
          lines: [
            'Monthly rate = APR ÷ 12',
            'Card A: 24% ÷ 12 = 2% a month',
            'Interest: 0.02 × 3,000 = $60',
            'Pay $290: $60 interest, $230 to principal',
          ],
        },
      },
      {
        solve: {
          title: 'How much reaches the balance?',
          prompt: 'A card has a $2,400 balance at 21% APR. You pay $150 this month and make no new charges. How many dollars of your payment go to principal?',
          answer: 108,
          unit: 'dollars',
          hints: [
            'Monthly rate = 21% ÷ 12 = 1.75%.',
            'Interest = 0.0175 × 2,400 = $42. Subtract from $150.',
          ],
          solution: 'Monthly rate = 0.21 ÷ 12 = 0.0175. Interest = 0.0175 × 2,400 = $42. Principal = 150 − 42 = $108.',
          after: 'Only $108 of $150 moved the balance. That is why the extra dollars matter so much.',
        },
      },
      {
        lab: {
          title: 'The debt board',
          at: 1,
          intro: 'Walk with me to the price board. Odalys has chalked up Sam’s three debts. We will pay them down a month at a time.',
          steps: [
            { do: 'Pay all minimums and $200 extra to Card A', see: 'Odalys wipes and rewrites. Card A drops from $3,000 to $2,770: $290 paid, $60 of it interest. The other two shrink by their minimums less interest.' },
            {
              do: 'Jump ahead: Card A is paid off',
              ask: 'Card A is gone. Its $90 minimum and the $200 extra are free. Where should that $290 go now?',
              replies: ['Spend it as a reward', 'Add it to Card B’s payment', 'Split it across all debts'],
              right: 1,
              why: 'That is the avalanche rolling: the next highest rate, Card B, now gets its own $30 plus the freed $290. Payments grow as each debt falls.',
            },
            { do: 'Sam closes Card A to avoid temptation', see: 'Odalys frowns. Sam’s total limit falls, so the same balance is a bigger share of it, and his score can dip. Cutting up the card but keeping it open is gentler.' },
            {
              do: 'A firm calls offering to “settle” the debt',
              ask: 'A company wants fees up front to negotiate the debts down. What is the safer first step?',
              replies: ['Pay the fee today', 'Talk to a nonprofit credit counselor', 'Stop paying all debts at once'],
              right: 1,
              why: 'Charging fees before settling credit card debt is illegal for most such firms under FTC rules. A nonprofit counselor can review options, such as a debt management plan.',
            },
          ],
          record: 'Write the order you would pay your own debts in, and which method you chose.',
          after: 'That rolling payment is the whole secret. Each debt you kill makes the next one die faster.',
        },
      },
      {
        say: 'Now balance transfers. A new card offers 0% for, say, 18 months, but charges a fee of 3 to 5% of the amount moved. Price it before you leap.',
        board: {
          title: 'Is a balance transfer worth it?',
          lines: [
            'Fee: often 3% to 5% of the balance moved',
            '$4,500 × 3% = $135 fee',
            'Pay it off before the 0% ends, or the rate jumps',
            'Monthly target = balance ÷ months at 0%',
            'Do not run the old card back up',
          ],
        },
      },
      {
        solve: {
          title: 'Price the transfer',
          prompt: 'You move a $4,500 card balance to a new card at 0% for 15 months, with a 3% transfer fee added to the balance. How much must you pay each month to clear it before the 0% ends?',
          answer: 309,
          unit: 'dollars',
          hints: [
            'The fee is 3% of $4,500. Add it to the balance.',
            '(4,500 + 135) ÷ 15.',
          ],
          solution: 'Fee = 0.03 × 4,500 = $135. New balance = $4,635. Payment = 4,635 ÷ 15 = $309 a month.',
          after: 'Three hundred nine a month, and you are free. At 24% you would pay about $90 a month in interest on that balance alone.',
        },
      },
      {
        check: {
          ask: 'You owe $1,600 across two cards with limits of $3,000 and $5,000. You close the $5,000 card. What happens to your utilization?',
          replies: ['It falls from 20% to 5%', 'It stays at 20%', 'It rises from 20% to about 53%', 'It disappears'],
          right: 2,
          why: 'Before: 1,600 ÷ 8,000 = 20%. After: 1,600 ÷ 3,000 ≈ 53%. The balance is the same but the limit shrank, and utilization is a big part of the score.',
        },
      },
      { say: 'Check your plan two ways: does every debt get at least its minimum, and does the total of all payments fit inside your zero-based budget?' },
      { say: 'If debts feel past saving, a nonprofit credit counselor, for example through the NFCC, is a sound first call. Bankruptcy is a lawyer’s question.' },
      { say: 'Write every debt down, even money owed to family. A plan built on a partial list fails quietly.' },
      { say: 'Read your card statement’s minimum payment box once. By law it shows how long paying only the minimum would take. It is sobering.' },
      { say: 'Watch a 0% store card’s fine print. Some charge deferred interest, back to the first day, if any balance is left when the offer ends.' },
      { say: 'And stop adding to the pile while you dig. Many people pay with cash or debit for daily spending until the cards are clear.' },
      { pause: 'Any questions? Debt is heavy to talk about. Ask in general terms if you like.' },
      {
        note: {
          prompt: 'In your notebook: the avalanche and the snowball in one line each, and which suits you, and why.',
          example: 'Avalanche: highest rate first, cheapest. Snowball: smallest balance first, quick wins. I lose heart easily, so I would start with snowball for one win, then switch.',
        },
      },
      { say: 'Debt shrinks the same way it grew: a little each month, compounding. Next time, the other side: making compound growth work for you.' },
    ],
    recap: [
      'Pay every minimum, then send all extra money to one target: highest rate (avalanche) or smallest balance (snowball).',
      'Interest is taken first; only the rest of a payment cuts the balance.',
      'Price a balance transfer: fee plus balance, divided by the 0% months, must fit your budget.',
      'Keep old cards open, and beware firms that ask for fees before settling debt.',
    ],
    words: [
      { term: 'avalanche method', means: 'Paying extra on the highest-rate debt first' },
      { term: 'snowball method', means: 'Paying extra on the smallest balance first, for quick wins' },
      { term: 'balance transfer', means: 'Moving a card balance to another card, often at a low rate for a time, for a fee' },
      { term: 'credit utilization', means: 'Card balances as a share of total credit limits' },
      { term: 'debt management plan', means: 'A repayment plan arranged by a nonprofit credit counselor, often with lower rates' },
    ],
    homework: {
      deed: 'List your debts and write a month-by-month payoff order',
      how: '1. List each debt you have, or invent three realistic ones if you have none: balance, APR, minimum. 2. Order them by avalanche and by snowball. 3. Choose one and note why. 4. In a spreadsheet, track the first three months: interest, payment, new balance. 5. Save it.',
      link: 'https://www.nfcc.org/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'fin304-7',
    title: 'Practice: the math of growing money',
    minutes: 13,
    goals: [
      'Estimate doubling time with the rule of 72',
      'Find what a sum or a monthly saving grows to at a steady return',
      'Measure what a missed match, a late start and a high fee really cost',
    ],
    steps: [
      {
        say: 'Lesson three gave you the accounts. Today we practice the arithmetic inside them, so you can check any claim a salesperson or a website makes.',
        board: {
          title: 'Practice: Growing Money',
          lines: [
            'The rule of 72: a quick doubling time',
            'A lump sum: FV = PV × (1 + r)^n',
            'A monthly habit: the =FV function',
            'What a late start costs',
            'What a fee costs',
          ],
        },
      },
      {
        say: 'First, a tool you can use in your head. Divide 72 by the yearly return in percent and you get roughly the years to double.',
        board: {
          title: 'The rule of 72',
          lines: [
            'Years to double ≈ 72 ÷ yearly return (%)',
            'At 8%: 72 ÷ 8 = about 9 years',
            'At 6%: 72 ÷ 6 = about 12 years',
            'Works for debt too: 24% doubles in about 3 years',
          ],
        },
      },
      {
        solve: {
          title: 'Doubling time',
          prompt: 'Using the rule of 72, about how many years does money take to double at a 9% yearly return?',
          answer: 8,
          unit: 'years',
          hints: [
            'Divide 72 by the return in percent.',
            '72 ÷ 9.',
          ],
          solution: 'Years ≈ 72 ÷ 9 = 8. The exact answer is about 8.04 years, so the rule is very close.',
          after: 'Eight years. Now turn it around: a card at 24% doubles what you owe in about three.',
        },
      },
      {
        say: 'Next, a lump sum. You met this formula in Principles of Finance. Here is one worked through to retirement age.',
        board: {
          title: 'A lump sum left alone',
          lines: [
            'FV = PV × (1 + r)^n',
            '$10,000 at 7% for 30 years',
            '1.07^30 ≈ 7.61',
            'FV ≈ 10,000 × 7.61 = $76,123',
          ],
        },
      },
      { say: 'Seven percent is an assumption, not a promise. Stock returns swing hard year to year. Use a cautious rate and check your plan more than once.' },
      {
        solve: {
          title: 'Now you: a lump sum',
          prompt: 'You leave $5,000 in an index fund that earns 6% a year, compounded yearly, for 25 years. What is it worth, to the nearest dollar?',
          answer: 21459,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'FV = 5,000 × 1.06^25.',
            '1.06^25 ≈ 4.2919.',
          ],
          solution: 'FV = 5,000 × 1.06^25 = 5,000 × 4.2919 ≈ $21,459.',
          after: 'Over four times what you put in, and you did nothing but wait.',
        },
      },
      {
        say: 'Saving every month is a stream, not a lump. In a spreadsheet, =FV(rate/12, months, -payment) does the sum for you. Here are two savers.',
        board: {
          title: 'Two savers, $300 a month at 7%',
          lines: [
            'Starts at 25, saves 40 years: about $787,000',
            'Starts at 35, saves 30 years: about $366,000',
            'Extra paid in by the early saver: $36,000',
            'Extra she ends with: about $421,000',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the early saver end with so much more, though she paid in only $36,000 more?',
          replies: ['She chose better funds', 'Her early money compounds for ten more years', 'Her taxes were lower', 'The rule of 72 favors early savers by law'],
          right: 1,
          why: 'Same rate, same payment. Her first ten years of deposits compound longest, and by the end most of her balance is growth on growth.',
        },
      },
      {
        say: 'Fees compound against you in the same way. Look at the cost of one percentage point a year.',
        board: {
          title: '$100,000 for 30 years',
          lines: [
            'Earning 7% a year: about $761,000',
            'Earning 6% after a 1% fee: about $574,000',
            'The fee cost about $187,000',
            'Index funds often charge under 0.10%',
          ],
        },
      },
      {
        solve: {
          title: 'The match left on the table',
          prompt: 'You earn $60,000. Your employer matches 100% of what you put in, up to 4% of pay. You contribute only 3%. How many dollars of match a year are you leaving behind?',
          answer: 600,
          unit: 'dollars',
          hints: [
            'The full match would be 4% of $60,000. You get 3%.',
            'The gap is 1% of $60,000.',
          ],
          solution: 'Full match = 0.04 × 60,000 = $2,400. You get 0.03 × 60,000 = $1,800. Left behind: $600 a year, before any growth on it.',
          after: 'Six hundred a year for a one-percent change on a form. Grown for thirty years, it is tens of thousands.',
        },
      },
      {
        say: 'The real mistakes I saw. Copy them, and look for them in your own accounts.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Not saving enough to get the full match',
            'Cashing out a 401(k) when changing jobs',
            'Paying 1% or more for a plain fund',
            'Assuming a high return to make the plan work',
            'Selling in a panic after a fall',
          ],
        },
      },
      { say: 'Cashing out when you leave a job means income tax plus, before 59½, usually a 10% penalty. Roll it into the new plan or an IRA instead.' },
      {
        check: {
          ask: 'You leave a job with $12,000 in its 401(k). Which choice usually keeps the most for retirement?',
          replies: ['Cash it out to pay off a vacation', 'Roll it into an IRA or the new plan', 'Leave it and forget the login', 'Withdraw half every year'],
          right: 1,
          why: 'A direct rollover keeps the money growing with no tax or penalty. Cashing out loses tax and usually a 10% penalty, and the growth it would have earned.',
        },
      },
      { say: 'Check your own work with a second tool. The SEC’s free compound interest calculator at investor.gov should agree with your sheet within rounding.' },
      { say: 'Use a cautious rate in a plan. Many planners use 5% to 7% a year for a mostly-stock mix, and less for answers in today’s dollars.' },
      { say: 'Inflation matters too. At 3% a year, prices roughly double in 24 years, so a big number at 67 buys less than it sounds.' },
      { pause: 'Any questions so far? Formulas look scarier than they are. Ask me to walk one through again.' },
      {
        note: {
          prompt: 'Write the rule of 72 and the lump-sum formula in your own words, with one example of each from your life.',
          example: 'Rule of 72: divide 72 by the return to get years to double. At 8%, my savings double in about 9 years. FV = PV × (1 + r)^n: $2,000 at 6% for 20 years is about $6,400.',
        },
      },
      { say: 'Time, rate and fees: those three decide your retirement more than any stock tip. Next, we practice reading a pay stub and choosing insurance.' },
    ],
    recap: [
      'Rule of 72: years to double ≈ 72 ÷ the yearly return in percent.',
      'A lump sum grows as PV × (1 + r)^n; a monthly habit is summed by a spreadsheet’s FV function.',
      'Starting ten years earlier can more than double the result; a 1% fee can cost a quarter of it.',
      'Take the full match, roll over old 401(k)s, and check your sheet against a second calculator.',
    ],
    words: [
      { term: 'rule of 72', means: 'Dividing 72 by a yearly percent return to estimate the years to double' },
      { term: 'future value', means: 'What money will be worth at a later date after growth' },
      { term: 'compounding', means: 'Earning returns on earlier returns, not just on what you put in' },
      { term: 'rollover', means: 'Moving retirement money from one plan or IRA to another without tax' },
      { term: 'expense ratio', means: 'A fund’s yearly fee, as a percent of the money invested' },
    ],
    homework: {
      deed: 'Model your own retirement saving at three rates and two start dates',
      how: '1. In a spreadsheet, use =FV(rate/12, months, -payment) for a monthly amount you could really save. 2. Try 5%, 6% and 7% yearly, for your age to 67. 3. Then start the same habit five years later. 4. Check one result with the compound interest calculator at investor.gov. 5. Write one sentence on what surprised you, and save the sheet.',
      link: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'fin304-8',
    title: 'Practice: pay stubs, withholding and plan choice',
    minutes: 13,
    goals: [
      'Read a pay stub and check its payroll taxes',
      'Tell whether your withholding is too high or too low',
      'Choose between two health plans by their worst-case and likely cost',
    ],
    steps: [
      {
        say: 'Lesson four was insurance and taxes in outline. Today you check real documents: a pay stub, a withholding form and two health plans side by side.',
        board: {
          title: 'Practice: Pay, Tax and Plans',
          lines: [
            'Read a pay stub line by line',
            'FICA: Social Security and Medicare',
            'Withholding: the W-4',
            'Two health plans: worst case and likely case',
          ],
        },
      },
      {
        say: 'A pay stub starts at gross pay and subtracts its way down to net. Here is a two-week stub, simplified.',
        board: {
          title: 'A biweekly pay stub',
          lines: [
            'Gross pay: $2,000',
            '401(k), pre-tax 5%: −$100',
            'Social Security 6.2%: −$124 · Medicare 1.45%: −$29',
            'Federal income tax withheld: −$150 · State: −$60',
            'Net pay: $1,537',
          ],
        },
      },
      { say: 'Social Security and Medicare together are called FICA, 7.65% of most wages. Social Security stops above a yearly wage cap; Medicare does not.' },
      { say: 'A traditional 401(k) lowers the pay that income tax is figured on, but not the pay FICA is figured on. That is why FICA here uses the full $2,000.' },
      {
        solve: {
          title: 'Check the FICA',
          prompt: 'Your gross pay this period is $1,800. What should your total FICA, Social Security plus Medicare, be in dollars? (Use 7.65%.)',
          answer: 137.7,
          tolerance: 0.05,
          unit: 'dollars',
          accept: ['137.70'],
          hints: [
            '7.65% = 6.2% + 1.45%.',
            '0.0765 × 1,800.',
          ],
          solution: 'FICA = 0.0765 × 1,800 = $137.70: Social Security $111.60 and Medicare $26.10.',
          after: 'Right. If a stub ever shows something else on ordinary wages, ask payroll. Mistakes do happen.',
        },
      },
      {
        check: {
          ask: 'On a stub, which number should match what arrives in your bank account?',
          replies: ['Gross pay', 'Net pay', 'Year-to-date gross', 'Federal taxable wages'],
          right: 1,
          why: 'Net pay is what is left after every deduction, and it is what is deposited. Your budget runs on it.',
        },
      },
      {
        say: 'Withholding is a guess at your yearly tax, taken a slice per paycheck. You steer it with Form W-4 at work.',
        board: {
          title: 'Is your withholding right?',
          lines: [
            'Big refund: you lent the government money, free',
            'Big bill in April: too little withheld',
            'Aim for a small refund or small balance due',
            'Use the IRS Tax Withholding Estimator',
            'Update the W-4 after a marriage, baby or 2nd job',
          ],
        },
      },
      { say: 'A $2,400 refund is $200 a month you could have had all year, to pay a card at 24% or build your emergency fund.' },
      {
        say: 'Now health plans. Compare them on two numbers: the likely year and the worst year. Premiums are certain; the rest depends on your health.',
        board: {
          title: 'Two plans (made simple)',
          lines: [
            'Plan A: premium $150/mo, deductible $500',
            'Plan B: premium $60/mo, deductible $3,000',
            'Say both pay everything after the deductible',
            'A’s year: 1,800 + up to 500',
            'B’s year: 720 + up to 3,000',
          ],
        },
      },
      {
        solve: {
          title: 'The likely year',
          prompt: 'Use Plans A and B from the board. You expect about $1,000 of medical costs this year. What is your total cost under Plan B, premiums included?',
          answer: 1720,
          unit: 'dollars',
          hints: [
            'B’s premiums: 60 × 12 = $720.',
            '$1,000 of costs is under B’s $3,000 deductible, so you pay all of it.',
          ],
          solution: 'Premiums = 60 × 12 = $720. Costs = $1,000, all under the deductible. Total = 720 + 1,000 = $1,720. Plan A would be 1,800 + 500 = $2,300.',
          after: 'Plan B wins the likely year by $580. Now check the worst year before you choose.',
        },
      },
      {
        solve: {
          title: 'The worst year',
          prompt: 'Same plans. A serious illness means $20,000 of bills. What is your total cost under Plan B, premiums included?',
          answer: 3720,
          unit: 'dollars',
          hints: [
            'You pay up to the deductible, then the plan pays the rest.',
            '720 + 3,000.',
          ],
          solution: 'Premiums $720 plus the full $3,000 deductible = $3,720. Plan A would be 1,800 + 500 = $2,300.',
          after: 'Plan B costs $1,420 more in a bad year. If you could cover that from savings, B can be the better bet.',
        },
      },
      {
        check: {
          ask: 'You have $4,000 in an emergency fund and are usually healthy. Plan B costs less in a likely year but up to $1,420 more in a bad one. A fair choice?',
          replies: ['Plan B, since the savings can absorb the worst case', 'Plan A, always choose the lowest deductible', 'No insurance at all', 'Whichever the coworker chose'],
          right: 0,
          why: 'A high deductible makes sense when you can pay the worst case without debt. With no savings, the lower deductible protects you better.',
        },
      },
      { say: 'A high-deductible plan may allow an HSA, which we met in lesson four. Real plans add coinsurance and copays, so read the plan’s summary of benefits.' },
      { say: 'Check auto and renters policies the same way. State minimum liability is often too low to cover a serious crash. Ask what higher limits cost.' },
      { say: 'Read the year-to-date column on a stub too. It should rise each paycheck; a jump or a gap is worth a question to payroll.' },
      { say: 'Keep your last stub of the year. Its totals should match your W-2, and lenders and landlords often ask for recent stubs.' },
      { pause: 'Any questions? Bring a real pay stub of your own to the homework if you have one.' },
      {
        explain: {
          ask: 'Explain how you would choose between a low-deductible and a high-deductible health plan.',
          look: ['premium', 'deductible', 'worst', 'savings'],
          model: 'Add up a year of premiums plus what you would likely pay, then do the same for a bad year when you hit the deductible. Pick the cheaper likely year only if your savings can cover the worst case.',
        },
      },
      { say: 'Paper is where money quietly leaks. Read your stub, set your W-4, price the worst year. Next unit, we see how professionals do this work.' },
    ],
    recap: [
      'A stub runs from gross to net; FICA is 7.65% of most wages, on the full gross even with a 401(k).',
      'A big refund or a big bill means your W-4 needs adjusting; the IRS estimator helps.',
      'Compare health plans on a likely year and a worst year, premiums included.',
      'Choose a high deductible only if your savings can absorb it.',
    ],
    words: [
      { term: 'net pay', means: 'Pay left after all taxes and deductions; what is deposited' },
      { term: 'FICA', means: 'Social Security and Medicare taxes taken from wages, 7.65% for most workers' },
      { term: 'withholding', means: 'Income tax taken from each paycheck toward the year’s bill' },
      { term: 'Form W-4', means: 'The form you give an employer to set your federal withholding' },
      { term: 'premium', means: 'The regular price paid to keep an insurance policy' },
      { term: 'deductible', means: 'What you pay each year before insurance starts to pay' },
    ],
    homework: {
      deed: 'Check one real pay stub and run the IRS withholding estimator',
      how: '1. Take a recent pay stub, yours or a sample one found online. 2. Check that Social Security is 6.2% and Medicare 1.45% of gross, and that net pay matches the deposit. 3. If you work, run the IRS Tax Withholding Estimator and note whether you are on track. 4. Write down any line you did not understand and who to ask.',
      link: 'https://www.irs.gov/individuals/tax-withholding-estimator',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'fin304-9',
    title: 'On the job: a first meeting with a client',
    minutes: 14,
    goals: [
      'Turn a client’s papers into a net worth statement and a cash-flow statement',
      'Measure debt-to-income and set two or three priorities in order',
      'Write a clear, kind follow-up that stays inside the counselor’s role',
    ],
    steps: [
      {
        say: 'Unit three is the job. You are a financial counselor at a credit union. Your client is Dana, a 29-year-old nurse. Here is how a first meeting runs.',
        board: {
          title: 'The First Client Meeting',
          lines: [
            'Intake: goals, worries, documents',
            'Net worth statement: own minus owe',
            'Cash-flow statement: in minus out',
            'Ratios, then two or three priorities',
            'The follow-up email, the same day',
          ],
        },
      },
      { say: 'Before the meeting Dana fills in an intake form: income, accounts, debts, goals. She brings statements. You read numbers from papers, not from memory.' },
      { say: 'Start by listening. Ask what keeps her up at night. Dana says: “I make decent money and I never seem to get ahead.” That is the real goal.' },
      {
        say: 'First document: the net worth statement. Every asset at today’s value, every debt at today’s balance. Here are hers.',
        board: {
          title: 'Dana: what she owns and owes',
          lines: [
            'Checking 1,800 · Savings 2,500 · 401(k) 14,000',
            'Car, today’s value: 11,000',
            'Car loan 9,500 · Cards 4,300 · Student loans 22,000',
            'Net worth = assets − liabilities',
          ],
        },
      },
      {
        solve: {
          title: 'Dana’s net worth',
          prompt: 'Use the board. Dana’s assets are checking $1,800, savings $2,500, 401(k) $14,000 and a car worth $11,000. She owes $9,500 on the car, $4,300 on cards and $22,000 in student loans. What is her net worth? (It may be negative.)',
          answer: -6500,
          unit: 'dollars',
          accept: ['-$6,500'],
          hints: [
            'Assets: 1,800 + 2,500 + 14,000 + 11,000.',
            'Assets $29,300; liabilities 9,500 + 4,300 + 22,000 = $35,800.',
          ],
          solution: 'Assets = 1,800 + 2,500 + 14,000 + 11,000 = $29,300. Liabilities = 9,500 + 4,300 + 22,000 = $35,800. Net worth = 29,300 − 35,800 = −$6,500.',
          after: 'Negative six and a half thousand. Normal at 29 with student loans. It is a starting line, not a grade.',
        },
      },
      {
        say: 'Second: debt-to-income, or DTI. Monthly debt payments over gross monthly income. Lenders look at it, and so should she.',
        board: {
          title: 'Debt-to-income',
          lines: [
            'DTI = monthly debt payments ÷ gross monthly income',
            'Dana: car 320 + cards 130 + loans 250 = 700',
            'Gross pay: $5,600 a month',
            'DTI = 700 ÷ 5,600 = 12.5%',
            'Mortgage lenders often look for 36% or less',
          ],
        },
      },
      {
        check: {
          ask: 'Dana takes home $4,200 and spends $3,950 a month. What does her cash-flow statement show?',
          replies: ['A $250 monthly surplus', 'A $250 monthly shortfall', 'A $1,650 surplus', 'Net worth of $250'],
          right: 0,
          why: 'Cash flow = take-home minus spending: 4,200 − 3,950 = $250 left. It is small, which explains why she never feels ahead.',
        },
      },
      { say: 'Her cards cost her about 22%. Her emergency fund covers about a month. She gets a match she does not fully use. Now you rank what matters most.' },
      {
        say: 'A common order of priorities, the same one from lesson three, set against her numbers.',
        board: {
          title: 'Dana’s priorities',
          lines: [
            '1. Take the full 401(k) match',
            '2. A one-month cushion, then pay the cards',
            '3. Build to three months of essentials',
            'Later: extra on student loans, more investing',
          ],
        },
      },
      {
        say: 'Now the rules of the job. Who may say what to a client matters, and the client’s papers are private.',
        board: {
          title: 'Standards of the work',
          lines: [
            'Fiduciary: the client’s interest comes first',
            'CFP and AFC professionals follow ethics codes',
            'Investment advice for pay needs registration',
            'Tax and legal questions go to the right expert',
            'Keep documents secure; share nothing',
          ],
        },
      },
      { say: 'A counselor helps with budgets, debt and goals. Picking Dana’s funds for pay is investment advice, which in the U.S. needs a registered adviser.' },
      {
        check: {
          ask: 'Dana asks, “Should I sell my car to buy one stock my friend likes?” What fits a counselor who is not a registered investment adviser?',
          replies: ['Tell her to buy it', 'Explain the general risks and refer her to a registered adviser', 'Buy some yourself first', 'Refuse to talk to her'],
          right: 1,
          why: 'You can explain general ideas, like diversification, and the car’s role in her budget. A specific investment pick for pay belongs to a registered adviser.',
        },
      },
      { say: 'Assets go in at today’s value: the car at what it would sell for, not what she paid. Kelley Blue Book or Edmunds give a fair guess.' },
      { say: 'Then set a date to meet again, about six weeks out. Follow-up is where plans actually change.' },
      {
        note: {
          prompt: 'In your notebook: the three numbers you build at a first meeting, and the formula for each.',
          example: 'Net worth = assets − debts. Cash flow = take-home − spending. Debt-to-income = monthly debt payments ÷ gross monthly pay.',
        },
      },
      { pause: 'Any questions about the meeting? Then you write the email, which is what she will actually keep.' },
      {
        code: {
          title: 'The follow-up email',
          kind: 'write',
          prompt: 'Write Dana a follow-up email of four to seven sentences. Thank her, give her net worth and her monthly surplus, and list her first two priorities in order.',
          starter: 'Dana, you have a lot of debt.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'Gives her net worth', uses: '6,?500' },
            { name: 'Gives her $250 surplus', uses: '250' },
            { name: 'Names the match', uses: 'match', flags: 'i' },
          ],
          hints: [
            'Open with thanks, then the two numbers, then the first steps in order.',
            'Keep it warm and plain: “Your net worth today is −$6,500, which is common at this stage.” Then: “First, raise your 401(k) to get the full match.”',
          ],
          solution: 'Hi Dana, thank you for meeting with me today. Your net worth is −$6,500, which is common with student loans, and you have about $250 a month left after spending. First, raise your 401(k) contribution enough to get the full employer match. Second, build a one-month cushion, then send every extra dollar to the cards at 22%. We will meet again in six weeks to look at your progress. Please call me with any questions.',
          review: 'Look for a warm, plain tone, the two numbers stated correctly, priorities in a clear order, and no specific investment pick.',
          after: 'Short and kind, with numbers she can check. Clients keep emails like that on the fridge.',
        },
      },
      { say: 'On the job your tools are a spreadsheet and a planning program, but the skill is the one you used: clean numbers, a clear order, plain words.' },
    ],
    recap: [
      'A first meeting starts with listening and the client’s own documents.',
      'Net worth = assets − liabilities; cash flow = take-home − spending; DTI = debt payments ÷ gross income.',
      'Rank priorities: the match, a small cushion, high-rate debt, then the full emergency fund.',
      'Put the client first, keep papers private, and refer investment, tax and legal questions to licensed experts.',
    ],
    words: [
      { term: 'net worth statement', means: 'A list of assets and liabilities with their difference, at one date' },
      { term: 'cash-flow statement', means: 'Money coming in and going out over a period, usually a month' },
      { term: 'debt-to-income ratio', means: 'Monthly debt payments divided by gross monthly income' },
      { term: 'fiduciary', means: 'Someone legally bound to act in the client’s best interest' },
      { term: 'intake form', means: 'A form a client fills in before a first meeting, listing income, debts and goals' },
    ],
    homework: {
      deed: 'Write your own net worth statement and debt-to-income ratio',
      how: '1. In a spreadsheet list every account and asset at today’s value, and every debt at today’s balance; leave out account numbers. 2. Compute net worth. 3. Add your monthly debt payments and divide by gross monthly pay for DTI. 4. Write your top two priorities in one line each. 5. Save it somewhere private.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'fin304-10',
    title: 'On the job: the benefits enrollment desk',
    minutes: 14,
    goals: [
      'Walk a new hire through a 401(k) election, a match and a vesting schedule',
      'Compare a high-deductible plan with an HSA against a traditional plan',
      'Explain benefits without choosing for the employee, and keep health facts private',
    ],
    steps: [
      {
        say: 'Today you work in human resources, at the benefits desk. A new hire, Marco, 24, has 30 days to choose. You explain; he decides.',
        board: {
          title: 'The Benefits Desk',
          lines: [
            'The 401(k): rate, match, vesting',
            'Health: a traditional plan or an HDHP with an HSA',
            'Other choices: FSA, life, disability',
            'Deadlines: the enrollment window',
            'Explain, never choose for them',
          ],
        },
      },
      { say: 'Marco earns $52,000. The company auto-enrolls new hires at 3% and matches 100% of what they put in, up to 4% of pay. He is unsure.' },
      {
        solve: {
          title: 'Marco’s full match',
          prompt: 'Marco earns $52,000. The employer matches 100% of contributions up to 4% of pay. If he contributes 4%, how many dollars a year does the employer add?',
          answer: 2080,
          unit: 'dollars',
          hints: [
            'The match equals his contribution, up to 4% of pay.',
            '0.04 × 52,000.',
          ],
          solution: 'Match = 0.04 × 52,000 = $2,080 a year. At the default 3% he would get only $1,560, leaving $520 behind.',
          after: 'Two thousand and eighty a year. Showing him that number is often enough.',
        },
      },
      {
        say: 'Next, vesting. Your own contributions are always yours. The employer’s match may vest over time, by a schedule the law limits.',
        board: {
          title: 'Vesting the match',
          lines: [
            'Your contributions: 100% yours, always',
            'Cliff: 0% until 3 years, then 100%',
            'Graded: 20% after 2 years, +20% a year',
            '…fully vested by year 6',
            'Leave early: unvested match goes back',
          ],
        },
      },
      {
        solve: {
          title: 'How much is vested?',
          prompt: 'A plan uses graded vesting: 20% after 2 years of service, 40% after 3, 60% after 4, 80% after 5 and 100% after 6. An employee leaves after 4 years with $9,000 of employer match in the account. How many dollars of match does she keep?',
          answer: 5400,
          unit: 'dollars',
          hints: [
            'After 4 years she is 60% vested.',
            '0.60 × 9,000.',
          ],
          solution: 'After 4 years she is 60% vested. She keeps 0.60 × 9,000 = $5,400 of the match, plus all of her own contributions.',
          after: 'Right. Someone thinking of leaving at three years and eleven months should know this.',
        },
      },
      {
        say: 'Then health. Here are his two plans as the form shows them.',
        board: {
          title: 'Marco’s health choices',
          lines: [
            'PPO: higher premium, lower deductible',
            'HDHP: lower premium, higher deductible',
            'Only the HDHP can pair with an HSA',
            'Compare a likely year and a worst year',
          ],
        },
      },
      {
        lab: {
          title: 'The enrollment form',
          at: 2,
          intro: 'Come to the order desk. Winston has Marco’s enrollment form. We will go through it box by box as he would.',
          steps: [
            { do: 'Read the 401(k) box', see: 'It says 3%, the default. A line beneath: “Contribution rate may be raised at any time.” Winston taps the match note: “4% gets it all.”' },
            {
              do: 'Read the two health plans',
              ask: 'Marco is healthy and has $3,000 saved. The HDHP has a lower premium and allows an HSA. What should you do?',
              replies: ['Pick the HDHP for him', 'Show both plans’ likely and worst-year costs, and let him choose', 'Tell him insurance is a waste'],
              right: 1,
              why: 'Your job is to explain the costs clearly, as in lesson eight. The choice, and what he knows about his own health, are his.',
            },
            { do: 'Read the HSA box', see: 'An HSA: money in before tax, growth untaxed, out tax-free for medical costs. It stays his if he leaves. The IRS sets a yearly limit; check irs.gov.' },
            {
              do: 'Read the FSA box',
              ask: 'A health FSA has a use-it-or-lose-it rule. Which is the sensible amount to put in?',
              replies: ['The largest allowed, just in case', 'About what he is sure to spend on care this year', 'Nothing, ever'],
              right: 1,
              why: 'Unspent FSA money is mostly lost at year end, though some plans allow a small carryover or grace period. Put in what you are sure to use.',
            },
            { do: 'Check the deadline and beneficiary', see: 'Due in 30 days, or he gets the default until next open enrollment. The beneficiary line is blank. Winston: “Always fill that in.”' },
          ],
          record: 'Write which box on a real enrollment form you would most want explained, and why.',
          after: 'That form is how most people make their biggest money choices, in ten minutes, at a new job. Doing it well matters.',
        },
      },
      {
        check: {
          ask: 'Marco says, “I’ll leave the 401(k) at 3% and decide later.” Which reply fits the benefits desk best?',
          replies: ['“Fine, sign here.”', '“At 4% you’d get $520 more match a year. It’s your call.”', '“You must choose 10%.”', '“Ask your friends.”'],
          right: 1,
          why: 'You give the fact that matters, in dollars, and leave the choice to him. That is explaining, not pushing.',
        },
      },
      { say: 'After the window closes, most changes wait for open enrollment, unless he has a qualifying life event, like a marriage or birth, usually in 30 days.' },
      { say: 'Health facts are private. In the U.S., HIPAA protects health information in the plan. Never discuss an employee’s claims with a coworker or manager.' },
      {
        say: 'And the other benefits, quickly. Many are cheap through work and worth a look.',
        board: {
          title: 'Other benefits',
          lines: [
            'Disability insurance: replaces pay if you cannot work',
            'Group term life: often 1× salary, free or cheap',
            'Commuter benefits: transit paid before tax',
            'Employee assistance program: free counseling',
          ],
        },
      },
      {
        check: {
          ask: 'Which risk does long-term disability insurance cover?',
          replies: ['A broken phone', 'Being unable to work for months because of illness or injury', 'A stock market fall', 'A late rent payment'],
          right: 1,
          why: 'Your ability to earn is usually your biggest asset. Disability insurance replaces part of your pay if illness or injury stops you working.',
        },
      },
      { say: 'He compares them as you did in lesson eight: a year of premiums plus what he would likely pay, then the worst year.' },
      { say: 'If the employer puts money into his HSA, count it on that plan’s side. Some employers add a few hundred dollars a year.' },
      { say: 'Many new hires never name a beneficiary. It takes a minute, and it decides who gets the money if the worst happens.' },
      { say: 'Unsure of a rule? Look in the plan’s summary plan description. Every 401(k) has one, and employees may ask for it.' },
      { pause: 'Any questions? Enrollment season is busy. Think about what new hires most often ask.' },
      {
        note: {
          prompt: 'In your notebook: the three numbers you would make sure every new hire hears, and why.',
          example: 'The full match in dollars. The worst-year cost of each health plan. The enrollment deadline. These are the ones people regret missing.',
        },
      },
      { say: 'Benefits work is teaching in small doses. The best benefits people turn a form full of jargon into three clear numbers.' },
    ],
    recap: [
      'Show the match in dollars; contributing enough to get all of it is usually the first step.',
      'Your own 401(k) money is always vested; the employer’s may vest by a cliff or graded schedule.',
      'An HSA pairs with a high-deductible plan and stays yours; an FSA is mostly use it or lose it.',
      'Explain the choices, let the employee decide, and keep health information private.',
    ],
    words: [
      { term: 'vesting', means: 'Earning ownership of employer contributions over years of service' },
      { term: 'open enrollment', means: 'The yearly window to change benefit choices' },
      { term: 'qualifying life event', means: 'A change like marriage or a birth that lets you change benefits outside open enrollment' },
      { term: 'HDHP', means: 'High-deductible health plan; can be paired with an HSA' },
      { term: 'FSA', means: 'Flexible spending account: pre-tax money for care, mostly lost if unspent by year end' },
      { term: 'disability insurance', means: 'Insurance that replaces part of your pay if you cannot work' },
    ],
    homework: {
      deed: 'Read one real benefits guide and pull out the three key numbers',
      how: '1. Find a real benefits summary: your own employer’s, a family member’s with permission, or a public employer’s guide online. 2. Find the 401(k) or 403(b) match, the vesting schedule, and each health plan’s premium and deductible. 3. Work out the full match in dollars for a salary you choose. 4. Write the three numbers on one page.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'fin304-11',
    title: 'On the job: a tax preparer’s client',
    minutes: 14,
    goals: [
      'Gather a client’s tax forms and work from income to taxable income',
      'Find whether a client gets a refund or owes, and why',
      'Name the rules a paid preparer works under, and the free help that exists',
    ],
    steps: [
      {
        say: 'Today you are a tax preparer in filing season. Priya, 26, a lab technician, sits down with a folder. Here is how a return is built.',
        board: {
          title: 'The Tax Preparer’s Desk',
          lines: [
            'Gather the forms: W-2, 1099s, 1098s',
            'Income − adjustments = AGI',
            'AGI − deduction = taxable income',
            'Tax − credits vs. what was withheld',
            'Refund or balance due, and a signature',
          ],
        },
      },
      {
        say: 'First, the documents. Each form reports one kind of money. Copy the common ones.',
        board: {
          title: 'The common forms',
          lines: [
            'W-2: wages and tax withheld, from an employer',
            '1099-NEC: pay for freelance work',
            '1099-INT: interest from a bank',
            '1098-E: student loan interest paid',
            '1098-T: tuition paid to a school',
          ],
        },
      },
      { say: 'Priya brings a W-2 with $48,000 of wages, a 1099-INT for $200 of savings interest, and a 1098-E showing $1,200 of student loan interest.' },
      {
        check: {
          ask: 'Priya also did $3,000 of weekend freelance work. Which form would usually report it?',
          replies: ['W-2', '1098-T', '1099-NEC', 'W-4'],
          right: 2,
          why: 'Pay for work as a contractor comes on a 1099-NEC, with no tax withheld. She owes income tax and self-employment tax on it, so ask about it every time.',
        },
      },
      { say: 'We will set the freelance work aside to keep the case simple. Now the staircase from income down to taxable income.' },
      {
        say: 'Student loan interest is an adjustment, taken before AGI, up to $2,500, with income limits. Then the standard deduction comes off.',
        board: {
          title: 'Priya’s return, step by step',
          lines: [
            'Wages 48,000 + interest 200 = 48,200',
            'Less student loan interest: 1,200',
            'AGI = 47,000',
            'Standard deduction (single, 2026): 16,100',
            'Taxable income = 47,000 − 16,100',
          ],
        },
      },
      {
        solve: {
          title: 'Priya’s taxable income',
          prompt: 'Use the board. Priya’s AGI is $47,000 and she takes the 2026 standard deduction for a single filer, $16,100. What is her taxable income?',
          answer: 30900,
          unit: 'dollars',
          hints: [
            'Taxable income = AGI − deduction.',
            '47,000 − 16,100.',
          ],
          solution: 'Taxable income = 47,000 − 16,100 = $30,900. Tax is figured on this amount through the brackets.',
          after: 'Thirty thousand nine hundred. Notice how much of her income is never taxed at all.',
        },
      },
      { say: 'She itemizes only if her deductions, like mortgage interest and charity, beat the standard deduction. For most renters they do not.' },
      {
        say: 'The software runs the brackets. Through the 2026 brackets her tax comes to $3,460. Then compare with what her employer already withheld.',
        board: {
          title: 'Refund or balance due',
          lines: [
            'Tax after credits: $3,460',
            'Withheld on her W-2: $3,900',
            'Withheld more than owed → refund',
            'Withheld less than owed → balance due',
            'Due mid-April; an extension delays filing, not paying',
          ],
        },
      },
      {
        solve: {
          title: 'Her refund',
          prompt: 'Priya’s tax after credits is $3,460 and $3,900 was withheld from her pay. Does she get a refund or owe? Type the amount she gets back as a positive number.',
          answer: 440,
          unit: 'dollars',
          hints: [
            'Compare withheld with owed.',
            '3,900 − 3,460.',
          ],
          solution: 'Withheld $3,900 − tax $3,460 = $440 more than she owed, so she gets a $440 refund.',
          after: 'A small refund: her withholding is close to right. That is the target from lesson eight.',
        },
      },
      {
        say: 'The rules of the trade. A paid preparer in the U.S. works under IRS rules, and mistakes carry real penalties.',
        board: {
          title: 'Standards of the work',
          lines: [
            'A PTIN from the IRS to prepare returns for pay',
            'Sign every return you prepare',
            'Due diligence: ask questions for credits like EITC',
            'A written plan to keep client data secure',
            'Never base your fee on the size of the refund',
          ],
        },
      },
      {
        check: {
          ask: 'A client says, “Just put down that I have two kids; nobody checks.” What does a preparer do?',
          replies: ['Do it; the client signs too', 'Refuse to claim dependents without facts that support it', 'Claim one, as a compromise', 'Charge more for the risk'],
          right: 1,
          why: 'Preparers must not file a return they know is false, and must ask questions to support credits like the EITC. Both preparer and client face penalties.',
        },
      },
      { say: 'Free help exists. The IRS’s VITA program prepares returns free for people with moderate incomes, and IRS Free File offers free software.' },
      { say: 'Client records hold Social Security numbers and bank details. Lock them up, send them securely, and beware emails pretending to be the IRS.' },
      { say: 'Before filing, go over the return with the client line by line, have them sign, and keep copies. Most returns are now filed electronically.' },
      { pause: 'Any questions? Taxes have many special cases. On the job, you look up each one; nobody memorizes the code.' },
      {
        note: {
          prompt: 'Write the staircase from total income to refund in five short steps, in your own words.',
          example: 'Add all income. Subtract adjustments to get AGI. Subtract the standard deduction to get taxable income. Figure tax and subtract credits. Compare with what was withheld: refund or bill.',
        },
      },
      { say: 'A return is just the year’s money story, told on forms. Next, we sit with a couple planning to retire.' },
    ],
    recap: [
      'Gather every form first: W-2, the 1099s and the 1098s.',
      'Income − adjustments = AGI; AGI − deduction = taxable income.',
      'Tax after credits compared with withholding gives a refund or a balance due.',
      'Paid preparers need a PTIN, sign returns, ask due-diligence questions and protect client data. VITA and Free File help free.',
    ],
    words: [
      { term: 'W-2', means: 'The form an employer sends showing yearly wages and tax withheld' },
      { term: '1099', means: 'A family of forms reporting income other than wages, such as freelance pay or interest' },
      { term: 'AGI', means: 'Adjusted gross income: total income less certain adjustments' },
      { term: 'standard deduction', means: 'A fixed amount subtracted from income for those who do not itemize' },
      { term: 'PTIN', means: 'Preparer tax identification number, needed to prepare returns for pay' },
      { term: 'VITA', means: 'The IRS’s free tax preparation program run by trained volunteers' },
    ],
    homework: {
      deed: 'Walk your own last return, or a sample, from income to refund',
      how: '1. Find your last federal return, or a sample Form 1040 and its instructions at irs.gov. 2. Find total income, AGI, the deduction, taxable income, total tax and the withholding. 3. Write the five steps with those numbers on one page. 4. Note one line you did not understand and look it up in the instructions.',
      link: 'https://www.irs.gov/forms-pubs/about-form-1040',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'fin304-12',
    title: 'On the job: a retirement check-in for a couple',
    minutes: 14,
    goals: [
      'Estimate how much a couple needs saved, using spending, Social Security and the 4% rule',
      'Show how the age you claim Social Security changes the benefit',
      'Write a planning letter that is honest about uncertainty',
    ],
    steps: [
      {
        say: 'Today you are a planner. Ruth and Glen, both 58, want to know one thing: can we retire at 65? Here is how that question is worked.',
        board: {
          title: 'The Retirement Check-In',
          lines: [
            'What will you spend each year?',
            'What will Social Security pay?',
            'The gap, and the savings it needs',
            'When to claim Social Security',
            'The risks, and the letter',
          ],
        },
      },
      { say: 'They have $640,000 saved. They expect to spend $70,000 a year in today’s dollars. Their Social Security statements show about $42,000 a year at 67.' },
      {
        say: 'Spending minus guaranteed income is the gap their savings must fill each year. Then a rough guide gives the size of the pot.',
        board: {
          title: 'The gap and the pot',
          lines: [
            'Gap = spending − Social Security',
            '70,000 − 42,000 = $28,000 a year',
            'The 4% rule: pot ≈ gap ÷ 0.04',
            '= gap × 25',
          ],
        },
      },
      {
        solve: {
          title: 'How big a pot?',
          prompt: 'Ruth and Glen need $28,000 a year from savings. Using the 4% rule as a rough guide, how much should they have saved?',
          answer: 700000,
          unit: 'dollars',
          hints: [
            'Pot ≈ yearly need ÷ 0.04, or × 25.',
            '28,000 × 25.',
          ],
          solution: 'Pot ≈ 28,000 ÷ 0.04 = 28,000 × 25 = $700,000. They have $640,000, so they are about $60,000 short today.',
          after: 'About sixty thousand short, seven years out. That is fixable. Now we look for the levers.',
        },
      },
      { say: 'The 4% rule comes from 1990s studies of past markets. It is a rule of thumb, not a promise. Many planners use 3.5% to 4.5% and revisit each year.' },
      {
        say: 'The biggest lever is often when to claim Social Security. Your full retirement age is 67 if you were born in 1960 or later.',
        board: {
          title: 'When to claim',
          lines: [
            'At full retirement age (67): 100% of benefit',
            'At 62: about 70% for life',
            'Each year past 67, up to 70: +8%',
            'At 70: about 124%',
            'Medicare starts at 65, whatever you claim',
          ],
        },
      },
      {
        solve: {
          title: 'Claiming at 62',
          prompt: 'Glen’s benefit at his full retirement age of 67 is $2,000 a month. If he claims at 62 he gets about 70% of it, for life. How much a month?',
          answer: 1400,
          unit: 'dollars',
          hints: [
            '70% of $2,000.',
            '0.70 × 2,000.',
          ],
          solution: '0.70 × 2,000 = $1,400 a month. Waiting until 70 would give about 1.24 × 2,000 = $2,480 a month.',
          after: 'Fourteen hundred against almost twenty-five hundred. The right age depends on health, need and a spouse’s benefit.',
        },
      },
      {
        check: {
          ask: 'Glen is healthy, his family lives long, and they can live on savings for a few years. Which claiming age tends to help them most?',
          replies: ['62, the earliest', 'Later, up to 70', 'It never matters', 'Before 62'],
          right: 1,
          why: 'Waiting raises the benefit for life, and for the surviving spouse if Glen’s is the larger. Long life makes the larger check worth more. Poor health can favor claiming sooner.',
        },
      },
      {
        say: 'Then the risks. A plan is only honest if it names them.',
        board: {
          title: 'Risks to name',
          lines: [
            'Sequence risk: a market fall early in retirement',
            'Inflation: prices roughly double in 24 years at 3%',
            'Health costs and long-term care',
            'Living longer than expected',
            'Required withdrawals: from age 73 or 75',
          ],
        },
      },
      { say: 'Required minimum distributions from traditional accounts begin at 73 for people born 1951 to 1959, and at 75 for those born in 1960 or later.' },
      {
        check: {
          ask: 'Why is a market fall in the first years of retirement worse than the same fall twenty years in?',
          replies: ['Early withdrawals sell shares low, and that money cannot recover', 'Markets never fall late', 'Taxes are higher early', 'It is not worse'],
          right: 0,
          why: 'That is sequence risk. Selling to live on while prices are down locks in the loss on a bigger pot. A cash reserve of a year or two can help.',
        },
      },
      { say: 'The standards: a planner who is a fiduciary puts the clients first. Watch too for signs of elder financial abuse, and know how to report it.' },
      { say: 'Ask where each number came from. Spending should come from their real budget, and Social Security from their own statements at ssa.gov.' },
      { say: 'Then the levers, easiest first: work a little longer, save a little more, spend a little less, or claim Social Security later.' },
      { say: 'Seven more years of saving may close the $60,000 gap. Plan for 65 to 67, before Social Security starts, too.' },
      {
        note: {
          prompt: 'Write the steps from yearly spending to the size of the savings pot, in your own words.',
          example: 'Take yearly spending, subtract Social Security and any pension to get the gap, then multiply the gap by 25 for a rough pot.',
        },
      },
      { pause: 'Any questions? Then the letter. Clients read the first paragraph most carefully.' },
      {
        code: {
          title: 'The planning letter',
          kind: 'write',
          prompt: 'Write Ruth and Glen a letter of five to eight sentences: their $28,000 gap, the $700,000 target against their $640,000, one lever, and one honest word on risk.',
          starter: 'You will be fine.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'States the $28,000 gap', uses: '28,?000' },
            { name: 'States the $700,000 target', uses: '700,?000' },
            { name: 'Mentions Social Security', uses: 'social security', flags: 'i' },
            { name: 'Names a risk honestly', uses: 'risk|not a guarantee|no guarantee|uncertain', flags: 'i' },
          ],
          hints: [
            'Start with the answer: close, and fixable. Then the numbers, then the levers, then the risk.',
            'Levers include working or saving a little longer, spending a bit less, or claiming Social Security later. Say plainly that markets are uncertain.',
          ],
          solution: 'Dear Ruth and Glen, you are close to retiring at 65, and the gap is fixable. You plan to spend $70,000 a year, and Social Security should cover about $42,000, leaving a gap of $28,000. Using the 4% rule as a rough guide, that needs about $700,000 saved, against the $640,000 you have today. Saving steadily for seven more years should close most of it. Delaying Social Security past 67 is another strong lever we can compare. Markets are uncertain, so this is an estimate, not a guarantee, and we will review it every year.',
          review: 'Look for the answer first, correct numbers, at least one real lever, plain words, and honest language about uncertainty with no promises.',
          after: 'Clear, honest and calm. That is the letter people keep for years.',
        },
      },
      { say: 'On the job planners use planning software, but the logic is what you just did: spending, income, the gap, the levers, the risks.' },
    ],
    recap: [
      'Gap = retirement spending − guaranteed income; the 4% rule gives a rough pot of the gap × 25.',
      'Full retirement age is 67 for those born 1960 or later; claiming at 62 pays about 70%, waiting to 70 about 124%.',
      'Name the risks: sequence of returns, inflation, health costs, a long life, required withdrawals.',
      'A good plan letter leads with the answer, shows the numbers and promises nothing.',
    ],
    words: [
      { term: '4% rule', means: 'A rough guide that a retiree can withdraw about 4% of savings in year one, adjusted for inflation' },
      { term: 'full retirement age', means: 'The age at which you get 100% of your Social Security benefit' },
      { term: 'sequence risk', means: 'The danger of market losses early in retirement, while withdrawals are being made' },
      { term: 'required minimum distribution', means: 'A yearly withdrawal the law requires from traditional retirement accounts after a set age' },
      { term: 'retirement income gap', means: 'Yearly spending minus guaranteed income, which savings must fill' },
    ],
    homework: {
      deed: 'Get your Social Security statement and estimate your own gap',
      how: '1. Make a free account at ssa.gov and download your statement, or use its online estimator. 2. Note your estimate at 62, 67 and 70. 3. Guess your yearly spending in retirement in today’s dollars. 4. Compute the gap and the 4% rule pot. 5. Write it on one page; it is an estimate to revisit, not a verdict.',
      link: 'https://www.ssa.gov/myaccount/',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'fin304-13',
    title: 'Your project: plan your money plan',
    minutes: 12,
    goals: [
      'Choose the scope of a one-page personal financial plan and its spreadsheet',
      'Turn vague wishes into goals with an amount, a date and a monthly figure',
      'Gather the documents you need, and keep them private',
    ],
    steps: [
      {
        say: 'Unit four is your project: your own money plan, built over four lessons and kept for life. Today we plan it. You do the work at home.',
        board: {
          title: 'Your Project: My Money Plan',
          lines: [
            '13 · Plan it: scope, goals, documents',
            '14 · Build it: the spreadsheet',
            '15 · Check and improve it',
            '16 · Finish it and show it',
          ],
        },
      },
      {
        say: 'The plan is one spreadsheet with six tabs and a one-page summary. Each tab uses something you already learned in this class.',
        board: {
          title: 'The six tabs',
          lines: [
            'Net worth: own minus owe (lesson 9)',
            'Cash flow and budget, zero-based (lesson 5)',
            'Debts and the payoff order (lesson 6)',
            'Goals with dates and monthly amounts',
            'Retirement, and a protection checklist (7, 8, 12)',
          ],
        },
      },
      { say: 'If you have little income or no debts yet, the plan still works. A student’s plan may be one part-time job, a phone bill and a first goal.' },
      {
        say: 'A wish is “save more.” A goal has three things: what it is, how much, and by when. From those comes the monthly figure that makes it real.',
        board: {
          title: 'Turning a wish into a goal',
          lines: [
            'What: an emergency fund',
            'How much: $6,000 · By when: 15 months',
            'Monthly = (target − saved now) ÷ months',
            '(6,000 − 0) ÷ 15 = $400 a month',
          ],
        },
      },
      {
        solve: {
          title: 'The monthly figure',
          prompt: 'You want $3,000 for a car repair fund in 10 months. You already have $500 set aside. How much must you save each month?',
          answer: 250,
          unit: 'dollars',
          hints: [
            'Subtract what you have from the target first.',
            '(3,000 − 500) ÷ 10.',
          ],
          solution: 'Still needed = 3,000 − 500 = $2,500. Monthly = 2,500 ÷ 10 = $250.',
          after: 'Two hundred fifty a month. Now check it fits inside your zero-based budget.',
        },
      },
      {
        check: {
          ask: 'Which of these is a goal you can plan with?',
          replies: ['Be better with money', 'Save more someday', '$1,200 for a laptop by August 1', 'Stop spending'],
          right: 2,
          why: 'It has an amount and a date, so you can work out a monthly figure and check progress. The others are wishes until they get numbers.',
        },
      },
      { say: 'Choose three goals at most: one for safety, one for debt or saving, and one you are excited about. With more than three, none of them move.' },
      {
        solve: {
          title: 'Does it fit?',
          prompt: 'Your budget has $520 a month for goals. Your three goals need $250, $180 and $150 a month. By how many dollars a month are you over?',
          answer: 60,
          unit: 'dollars',
          hints: [
            'Add the three goals, then subtract $520.',
            '250 + 180 + 150 = 580.',
          ],
          solution: 'Goals need 250 + 180 + 150 = $580. Budget gives $520. Over by 580 − 520 = $60 a month. Push one date back, or find $60 in wants.',
          after: 'Sixty over. Planners call this the moment of truth. Move a date rather than pretend.',
        },
      },
      {
        say: 'Now the documents. You need real numbers, so collect them before you build.',
        board: {
          title: 'Documents to gather',
          lines: [
            'Three months of bank and card statements',
            'A recent pay stub',
            'Loan statements: balance, APR, payment',
            'Retirement account and any 401(k) match',
            'Insurance summaries and beneficiary forms',
          ],
        },
      },
      { say: 'Keep it private. Leave account numbers and passwords out of the sheet. Store it in an account with two-step sign-in, and share it only with care.' },
      {
        check: {
          ask: 'Where should your account numbers and passwords go in this spreadsheet?',
          replies: ['In the first row, for easy access', 'Nowhere; use names like “Credit union savings”', 'In a shared folder with friends', 'In the file name'],
          right: 1,
          why: 'The plan needs balances, not numbers that let someone into your accounts. Use plain names, and keep passwords in a password manager.',
        },
      },
      { say: 'Set a schedule: one hour to gather, one to build, one to check, one to finish. Four short sessions, like these four lessons.' },
      { say: 'A plan is only as good as its numbers. Use three months of real spending, not what you hope you spend.' },
      { say: 'Name the file plainly, such as Money Plan and the year, so you can find it at each review.' },
      { say: 'Decide what is out of scope too. Picking stocks, buying a home, starting a business: those are separate projects for later.' },
      { pause: 'Any questions about scope? If your life is simple, your plan is short. Short is fine.' },
      {
        note: {
          prompt: 'Write your three goals, each with an amount, a date and the monthly figure.',
          example: 'Emergency fund: $4,500 by next June, $375 a month. Pay off the card: $1,800 by March, $300 a month. Trip: $900 by August, $100 a month.',
        },
      },
      { say: 'A plan you write down is many times more likely to happen than one in your head. Gather your papers. Next time, we build.' },
    ],
    recap: [
      'The project is one spreadsheet of six tabs and a one-page summary, built on this class’s lessons.',
      'A goal has an amount and a date; monthly = (target − saved now) ÷ months.',
      'Choose three goals at most, and check they fit inside the budget.',
      'Gather statements, a pay stub, loan, retirement and insurance papers, and keep them private.',
    ],
    words: [
      { term: 'financial plan', means: 'A written picture of where your money is, where you want it to go, and the steps to get there' },
      { term: 'scope', means: 'What a project will cover, and what it will leave out' },
      { term: 'target date', means: 'The date a goal should be reached' },
      { term: 'two-step sign-in', means: 'A login that needs a second proof, such as a code, as well as a password' },
    ],
    homework: {
      deed: 'Gather your money documents and write three dated goals',
      how: '1. Download three months of bank and card statements and a recent pay stub. 2. List each loan with balance, APR and payment, and any retirement account. 3. Write three goals, each with an amount, a date and a monthly figure. 4. Check the monthly figures add up to less than you can save. 5. Store it all in one private folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'fin304-14',
    title: 'Your project: build the spreadsheet',
    minutes: 14,
    goals: [
      'Build the net worth, budget and debt tabs with formulas, not typed totals',
      'Use PMT, NPER and FV to answer your own questions',
      'Lay out a goals tab that shows each goal’s finish date',
    ],
    steps: [
      {
        say: 'Today we build. Open Google Sheets or Excel beside your notebook. Every total is a formula, so the plan updates itself when a number changes.',
        board: {
          title: 'Build It',
          lines: [
            'Inputs in one color, formulas in another',
            'Every total is =SUM(), never typed',
            'Net worth, budget, debts, goals',
            'PMT, NPER and FV for the hard questions',
          ],
        },
      },
      { say: 'A habit from the job: put the numbers you type, the inputs, in blue, and the formulas in black. Then anyone can see what to change and what to leave.' },
      {
        say: 'Tab one: net worth. Two columns, assets and debts, and one line at the bottom.',
        board: {
          title: 'Net worth tab',
          lines: [
            'A: name · B: value',
            'Assets in rows 2–8, debts in rows 11–17',
            'B9: =SUM(B2:B8) · B18: =SUM(B11:B17)',
            'B20: =B9-B18 is your net worth',
            'Add a date: you will repeat this each quarter',
          ],
        },
      },
      {
        say: 'Tab two: the zero-based budget. Plan, actual and difference, with a check cell that must read zero.',
        board: {
          title: 'Budget tab',
          lines: [
            'Columns: Category · Planned · Actual · Difference',
            'D2: =C2-B2, copied down',
            'Take-home in a cell of its own, say B30',
            'Check: =B30-SUM(B2:B25) should be 0',
          ],
        },
      },
      {
        lab: {
          title: 'Building the debt tab',
          at: 0,
          intro: 'Come to the demonstration table. The slate there is wired to a big screen. We will build the debt tab together, row by row.',
          steps: [
            { do: 'Enter one card: $2,400 at 18%, paying $150', see: 'Three blue input cells fill: balance 2,400, APR 18%, payment 150. Winston leans over: “Now ask the sheet how long it takes.”' },
            {
              do: 'Type =NPER(18%/12, -150, 2400)',
              ask: 'The cell shows about 18.4. What does that number mean?',
              replies: ['18.4 years to pay it off', 'About 18 and a half monthly payments to clear it', '$18.40 of interest'],
              right: 1,
              why: 'NPER returns the number of periods. With a monthly rate and a monthly payment, the periods are months: about 18 and a half.',
            },
            { do: 'Change the payment to $250', see: 'The cell drops to about 10.4 months. Raising the payment by $100 cut eight months off, and the interest paid falls with it.' },
            {
              do: 'Sort the debts by APR, highest first',
              ask: 'Which payoff method does this order follow?',
              replies: ['The snowball', 'The avalanche', 'Neither'],
              right: 1,
              why: 'Highest rate first is the avalanche from lesson six. Sort by balance, smallest first, for the snowball.',
            },
          ],
          record: 'Write the NPER result for one of your own debts, and what a $50 larger payment would do.',
          after: 'Three functions do most of a planner’s arithmetic: PMT, NPER and FV. You now own all three.',
        },
      },
      {
        solve: {
          title: 'Months to the cushion',
          prompt: 'Your emergency fund goal is $7,500. You have $1,500 and can add $400 a month (ignore interest). How many months until you reach it?',
          answer: 15,
          unit: 'months',
          hints: [
            'Subtract what you have, then divide by the monthly amount.',
            '(7,500 − 1,500) ÷ 400.',
          ],
          solution: 'Still needed = 7,500 − 1,500 = $6,000. Months = 6,000 ÷ 400 = 15.',
          after: 'Fifteen months. Put that date in your goals tab, then watch it get closer.',
        },
      },
      {
        say: 'Tab four: goals. Each row is one goal, and the sheet works out the finish date for you.',
        board: {
          title: 'Goals tab',
          lines: [
            'Goal · Target · Saved · Monthly · Months left',
            'Months left: =(B2-C2)/D2',
            'Finish: =EDATE(TODAY(), E2)',
            'Format the finish cell as a date',
          ],
        },
      },
      {
        check: {
          ask: 'Your net worth cell shows a total that does not change when you edit a balance. What is the likely cause?',
          replies: ['The total was typed, not a formula', 'Your net worth is fixed by law', 'The sheet is too long', 'The balances are in blue'],
          right: 0,
          why: 'A typed total never updates. Click the cell; if it shows a number instead of =SUM(...) or =B9-B18, replace it with the formula.',
        },
      },
      { say: 'Tab five: retirement. Use =FV(rate/12, months, -monthly, -balance) with a cautious rate, as in lesson seven. Note the match you get, and the full one.' },
      {
        solve: {
          title: 'Your 401(k) at 67',
          prompt: 'You are 37 with $20,000 in a 401(k), adding $500 a month. In a sheet, =FV(6%/12, 360, -500, -20000) gives the balance at 67. To the nearest thousand dollars, what is it?',
          answer: 623000,
          tolerance: 3000,
          unit: 'dollars',
          hints: [
            'The lump sum grows to 20,000 × 1.005^360 ≈ $120,450.',
            'The $500 a month grows to about 500 × ((1.005^360 − 1) ÷ 0.005) ≈ $502,258. Add the two.',
          ],
          solution: '1.005^360 ≈ 6.0226. Lump sum: 20,000 × 6.0226 ≈ $120,452. Monthly: 500 × (6.0226 − 1) ÷ 0.005 ≈ $502,258. Total ≈ $622,710, about $623,000.',
          after: 'About six hundred twenty-three thousand, at a cautious 6%. Your own sheet will show your own number.',
        },
      },
      { say: 'Tab six: protection. A checklist, not math: health plan, renters or home, auto, disability, life if anyone depends on you, beneficiaries, a will.' },
      { say: 'Freeze the top row so the headings stay put, and add a notes column saying where each number came from.' },
      { say: 'Start with the tab you know best. For most people that is the budget, built from last lesson’s statements.' },
      { say: 'Save a copy before big changes. Google Sheets keeps a version history; in Excel, save a dated copy.' },
      { say: 'Keep formulas simple. A sheet only its author can read is a liability, not an asset.' },
      {
        check: {
          ask: 'What does =PMT(6%/12, 60, -20000) return?',
          replies: ['The monthly payment on a $20,000 loan at 6% over 5 years', 'The total interest paid', 'The number of months left', 'What $20,000 grows to'],
          right: 0,
          why: 'PMT gives the payment per period. With a monthly rate and 60 months it is the monthly payment: about $387 on $20,000 at 6%.',
        },
      },
      { pause: 'Any questions on the formulas? Type them slowly. One wrong cell reference is the most common mistake on any sheet.' },
      {
        explain: {
          ask: 'Explain why every total in your plan should be a formula and not a typed number.',
          look: ['formula', 'update', 'change', 'mistake'],
          model: 'Balances change every month. With formulas, I change one input and every total, ratio and date updates by itself. A typed total goes stale and hides mistakes.',
        },
      },
      { say: 'You have built what a planner builds for a client, for yourself. Next time we check it as hard as an auditor would.' },
    ],
    recap: [
      'Inputs in one color, formulas in another; every total is a formula.',
      'Net worth = SUM of assets − SUM of debts; the budget’s check cell must read zero.',
      'NPER gives months to pay off a debt; FV gives a future balance; PMT gives a payment.',
      'A goals tab with months left and a finish date turns goals into a calendar.',
    ],
    words: [
      { term: 'input cell', means: 'A cell where you type a number that formulas read' },
      { term: 'NPER', means: 'A spreadsheet function giving the number of payments to pay off a loan' },
      { term: 'FV', means: 'A spreadsheet function giving the future value of savings' },
      { term: 'PMT', means: 'A spreadsheet function giving the payment on a loan' },
      { term: 'EDATE', means: 'A spreadsheet function that adds a number of months to a date' },
    ],
    homework: {
      deed: 'Build your money plan spreadsheet: all six tabs, with formulas',
      how: '1. Make a new private spreadsheet with tabs: Net worth, Budget, Debts, Goals, Retirement, Protection. 2. Enter your own numbers from last lesson’s documents as inputs. 3. Make every total a formula. 4. Use NPER on each debt and a finish date on each goal. 5. Save it with today’s date in the file name.',
      link: 'https://support.google.com/docs/table/25273',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'fin304-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Check your plan three ways: against statements, by hand, and by its own check cells',
      'Stress-test the plan against a pay cut and a surprise bill',
      'Find and make the improvements that are worth the most',
    ],
    steps: [
      {
        say: 'Your sheet exists. Today you try to break it. A plan nobody has checked is a guess dressed up in a spreadsheet.',
        board: {
          title: 'Check It and Improve It',
          lines: [
            'Check 1: against your statements',
            'Check 2: one total by hand',
            'Check 3: the check cells read zero',
            'Stress tests: what if?',
            'Improvements: biggest first',
          ],
        },
      },
      { say: 'Check one: reconcile. Each balance in the sheet should match the latest statement. If savings shows $2,480, the sheet says $2,480, not a memory.' },
      { say: 'Check two: pick one total and add it by hand, or with a calculator. If the sheet disagrees, a cell is missing from a range or counted twice.' },
      {
        check: {
          ask: 'Your budget’s check cell, take-home minus planned spending, shows −$140. What does that tell you?',
          replies: ['You planned $140 more than you take home', 'You have $140 unassigned', 'The sheet is fine', 'You saved $140'],
          right: 0,
          why: 'Take-home minus planned is negative, so the plan spends more than comes in. Cut $140 of plans, starting with wants, until the cell reads zero.',
        },
      },
      {
        say: 'Now the common sheet errors. Click any total and read its formula aloud.',
        board: {
          title: 'Errors to hunt',
          lines: [
            'A range that stops one row short',
            'A debt entered as a positive asset',
            'Yearly costs mixed with monthly ones',
            'Gross pay where take-home belongs',
            'An APR typed as 18 instead of 18%',
          ],
        },
      },
      {
        say: 'Stress tests ask “what if?” Planners run them for every client. Here are the two that matter most for a young plan.',
        board: {
          title: 'Two stress tests',
          lines: [
            'Pay falls 20%: do needs still fit?',
            'A $1,500 surprise bill: from savings or a card?',
            'Take-home 3,600 → 2,880 after a 20% cut',
            'Needs 2,700 → $180 left',
          ],
        },
      },
      {
        solve: {
          title: 'A pay cut',
          prompt: 'Your take-home pay is $3,200 and your needs cost $2,500 a month. If take-home falls by 25%, how many dollars a month are left after needs? (It may be negative.)',
          answer: -100,
          unit: 'dollars',
          accept: ['-$100'],
          hints: [
            'New take-home = 3,200 × 0.75.',
            '2,400 − 2,500.',
          ],
          solution: 'New take-home = 3,200 × 0.75 = $2,400. Left after needs = 2,400 − 2,500 = −$100. The plan breaks: needs must shrink or the emergency fund covers the gap.',
          after: 'Minus one hundred. Now you know exactly what your emergency fund is for, and roughly how fast it would drain.',
        },
      },
      { say: 'A failed stress test is good news, found early. Write down what you would cut first, so the choice is made calmly now, not in a panic later.' },
      {
        say: 'Then improve. Rank the changes by dollars a year, and do the biggest first.',
        board: {
          title: 'Improvements, biggest first',
          lines: [
            'Take the full match if you are not',
            'Cancel subscriptions you do not use',
            'Raise your 401(k) 1% at each raise',
            'Move savings to a higher-yield insured account',
            'Ask a card for a lower APR',
          ],
        },
      },
      {
        solve: {
          title: 'Three subscriptions',
          prompt: 'You find three subscriptions you rarely use: $15.99, $11.99 and $9.99 a month. How many dollars a year does cancelling all three save?',
          answer: 455.64,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$455.64'],
          hints: [
            'Add the three monthly prices.',
            '37.97 × 12.',
          ],
          solution: 'Monthly = 15.99 + 11.99 + 9.99 = $37.97. Yearly = 37.97 × 12 = $455.64.',
          after: 'Four hundred fifty-five dollars for ten minutes of clicking. That is a month of a goal paid for.',
        },
      },
      {
        solve: {
          title: 'One percent more',
          prompt: 'You earn $55,000 and raise your 401(k) contribution by 1% of pay. How many more dollars a year go into the account, before any match?',
          answer: 550,
          unit: 'dollars',
          hints: [
            '1% of $55,000.',
            '0.01 × 55,000.',
          ],
          solution: '0.01 × 55,000 = $550 a year, about $46 a month. Because it is pre-tax, your take-home falls by less than that.',
          after: 'Five hundred fifty a year you will barely feel. Many plans can raise it for you automatically each year.',
        },
      },
      {
        check: {
          ask: 'Which improvement should usually come first?',
          replies: ['Saving 1% more in a taxable account', 'Raising contributions to get the full employer match', 'A new phone plan saving $5 a month', 'Reading one more budgeting book'],
          right: 1,
          why: 'An unclaimed match is an instant return of 50% or 100% on that money. Nothing else on the list comes close.',
        },
      },
      { say: 'Test the surprise bill too: if $1,500 came today, would it come from savings or from a card at 24%? Write the answer down.' },
      { say: 'Compare your savings rate with lesson one’s. If it is under 10%, look for one change that lifts it a point or two.' },
      { say: 'Ask someone you trust to read the summary, not your balances, and say if any part is unclear. Fresh eyes find what tired ones miss.' },
      { say: 'Keep a log tab: each change, with its date. In a year you will see how far the plan has come.' },
      { pause: 'Any questions? If a check finds an error, that is the check working. Fix it and note what it was.' },
      {
        note: {
          prompt: 'List each error you found, how you fixed it, and the one improvement you made, with its dollars a year.',
          example: 'My debt total left out the car loan row; fixed the range. Utilities were yearly; divided by 12. Improvement: cancelled two subscriptions, $312 a year.',
        },
      },
      { say: 'Checked, stressed, improved. Your plan is now one you can trust. Next time we finish it, and you learn to show it.' },
    ],
    recap: [
      'Check three ways: against statements, one total by hand, and check cells that must read zero.',
      'Hunt the usual errors: short ranges, wrong signs, yearly mixed with monthly, gross for net, a bad percent.',
      'Stress-test a pay cut and a surprise bill, and decide now what you would cut.',
      'Make improvements in order of dollars a year, the match first.',
    ],
    words: [
      { term: 'reconcile', means: 'To check that your records match an official statement' },
      { term: 'stress test', means: 'Running a plan through a bad case to see whether it holds' },
      { term: 'check cell', means: 'A cell whose formula should give a known answer, such as zero, when the sheet is right' },
      { term: 'auto-escalation', means: 'A 401(k) feature that raises your contribution a little each year' },
    ],
    homework: {
      deed: 'Check your plan three ways, run two stress tests and make one improvement',
      how: '1. Match every balance to its latest statement. 2. Add one total by hand. 3. Make sure the budget’s check cell reads zero. 4. Rerun the budget with take-home cut 20% and with a $1,500 surprise, and write what you would cut. 5. Make one real improvement, such as cancelling an unused subscription, and note its yearly dollars.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'fin304-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page summary of your plan and set it to run on its own',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next, and know the credentials in this field',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the plan, set it running, and learn to talk about it. A plan nobody acts on is only a nice spreadsheet.',
        board: {
          title: 'Finish It and Show It',
          lines: [
            'The one-page summary',
            'Automate it',
            'Put the reviews on the calendar',
            'The résumé line and the interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The one-page summary is what you will actually reread. Five short parts, a few lines each.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Where I stand: net worth, cash flow, DTI',
            'My three goals: amount, date, monthly',
            'My debt order and payoff dates',
            'Retirement: rate, match, projected balance',
            'Protection: what is covered, what to fix',
          ],
        },
      },
      {
        say: 'Then automate. Willpower fades; automation does not, as we said in lesson one. Set transfers to run the day after payday.',
        board: {
          title: 'Set it to run',
          lines: [
            'Payday +1: transfer to each goal account',
            'Autopay at least the minimum on every debt',
            '401(k) rate set at work, auto-escalation on',
            'Reviews: monthly 15 min, yearly 1 hour',
          ],
        },
      },
      {
        solve: {
          title: 'Progress at the review',
          prompt: 'At your three-month review, your emergency fund holds $2,600 toward a $6,000 goal. What percent of the goal have you reached?',
          answer: 43.3,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Saved ÷ goal.',
            '2,600 ÷ 6,000.',
          ],
          solution: '2,600 ÷ 6,000 = 0.4333, about 43.3% of the goal.',
          after: 'Forty-three percent in three months. Tracked like this, progress is something you can see.',
        },
      },
      {
        solve: {
          title: 'Net worth, a year on',
          prompt: 'Your net worth was −$6,500 when you built the plan. A year later it is −$2,100. By how many dollars did it improve?',
          answer: 4400,
          unit: 'dollars',
          hints: [
            'Later minus earlier.',
            '−2,100 − (−6,500).',
          ],
          solution: 'Change = −2,100 − (−6,500) = 4,400. Net worth rose by $4,400, though it is still below zero.',
          after: 'Four thousand four hundred better. Still negative, and clearly moving the right way. That is the story.',
        },
      },
      {
        say: 'Now showing it. Your numbers stay private, but the skill is real and employers want it. Describe the work, not your balances.',
        board: {
          title: 'On a résumé',
          lines: [
            'Built a personal financial plan in Google Sheets',
            '…net worth, zero-based budget, debt payoff',
            '…goal tracking and retirement projections',
            'Used PMT, NPER and FV; stress-tested results',
            'Never list your own balances or accounts',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about the project. Which detail is wise to share?',
          replies: ['Your exact card balance', 'How you built the sheet, found an error and fixed it', 'Your bank login', 'Your partner’s salary'],
          right: 1,
          why: 'Talk about method and judgment: the formulas, the checks, the fix, the result in general terms. Your private figures are nobody’s business.',
        },
      },
      { say: 'Tell it as a short story: the problem, what you built, a mistake you caught, and the result. Sixty seconds. Practice it aloud twice.' },
      {
        say: 'And if this class lit a fire, here are real paths into the work.',
        board: {
          title: 'What to learn next',
          lines: [
            'CFP: education, an exam, experience, ethics',
            'AFC: the Accredited Financial Counselor',
            'IRS VITA: volunteer tax preparer training',
            'investor.gov and consumerfinance.gov',
            'FIN 301 Investments, if you have not taken it',
          ],
        },
      },
      { say: 'Volunteering with VITA is free training and real experience; many sites need volunteers each season. Many credit unions hire counselors too.' },
      {
        check: {
          ask: 'Which keeps a personal plan working over years?',
          replies: ['Building it once, perfectly, and never opening it again', 'Short scheduled reviews and automatic transfers', 'Checking balances every hour', 'Waiting until you earn more'],
          right: 1,
          why: 'Automation does the saving, and short, regular reviews catch changes. Constant checking breeds worry, and never looking lets the plan drift.',
        },
      },
      { say: 'Save the summary as a PDF or print it, and keep the spreadsheet as the working copy.' },
      { say: 'Share the plan only with people who share your money, like a partner, and only the parts they need.' },
      { say: 'A good review asks three things: did the numbers move as planned, has life changed, and does any goal need a new date?' },
      { say: 'Expect setbacks. A month that goes wrong is a data point, not a failure. Adjust the plan and keep the automation running.' },
      {
        note: {
          prompt: 'Write your sixty-second project story: the problem, what you built, a mistake you caught, the result.',
          example: 'I never knew where my pay went. I built a six-tab plan in Google Sheets. My check cell caught yearly bills entered as monthly. Now I save $400 a month automatically.',
        },
      },
      { pause: 'Any questions as we finish? Ask about the field, the next class, or your plan in general terms.' },
      {
        code: {
          title: 'Your plan in five sentences',
          kind: 'write',
          prompt: 'Write the opening of your one-page summary in five to seven sentences: where you stand, your top goal with amount and date, what you automated, and when you will review.',
          starter: 'I made a budget.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Names a goal with a dollar amount', uses: '\\$\\s?\\d' },
            { name: 'Says what is automated', uses: 'automat', flags: 'i' },
            { name: 'Sets a review', uses: 'review', flags: 'i' },
            { name: 'Mentions net worth or cash flow', uses: 'net worth|cash flow', flags: 'i' },
          ],
          hints: [
            'Write it as you would read it in a year: plain facts first.',
            'For example: “My net worth is improving and my cash flow is positive. My top goal is $6,000 for emergencies by next June.” Then what is automated and when you review.',
          ],
          solution: 'My net worth is still below zero, but my cash flow is positive each month. My top goal is a $6,000 emergency fund by next June, at $400 a month. I pay the cards by the avalanche method and will be free of them by March. I automated a transfer to savings the day after payday and set my 401(k) to get the full match. I will review the plan for fifteen minutes each month and for an hour every January.',
          review: 'Look for plain facts, a specific goal with an amount and date, real automation, a review schedule, and no account numbers.',
          after: 'That paragraph is your plan in your pocket. Print the page, or pin it where you will see it.',
        },
      },
      { say: 'That is the class. Budget, borrow carefully, invest early, insure the big risks, write it down, and let time work. It was a pleasure teaching you.' },
    ],
    recap: [
      'A one-page summary covers where you stand, your goals, your debts, retirement and protection.',
      'Automate transfers and payments, and review briefly each month and fully each year.',
      'Show the skill on a résumé and in a sixty-second story, never your balances.',
      'Next steps include the CFP or AFC paths, VITA volunteering and FIN 301.',
    ],
    words: [
      { term: 'automation', means: 'Setting transfers and payments to happen on their own on a schedule' },
      { term: 'CFP', means: 'Certified Financial Planner: a credential needing education, an exam, experience and ethics' },
      { term: 'AFC', means: 'Accredited Financial Counselor: a credential for counseling on budgets, credit and debt' },
      { term: 'annual review', means: 'A yearly look at the whole plan to update goals and numbers' },
    ],
    homework: {
      deed: 'Finish your one-page plan, set one automatic transfer and draft a résumé line',
      how: '1. Write the one-page summary from your spreadsheet, with no account numbers. 2. Set up at least one automatic transfer or autopay with your bank. 3. Put a monthly 15-minute review and a yearly review on your calendar. 4. Write a résumé line and a 60-second story about the project, and say it aloud twice.',
      link: 'https://www.cfp.net/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your take-home pay is $2,800 a month and you spend $2,380. What is your savings rate?',
    replies: ['10%', '12%', '15%', '20%'],
    right: 2,
    why: 'You save 2,800 − 2,380 = $420. 420 ÷ 2,800 = 0.15, so 15%.',
  },
  {
    ask: 'Your essential costs are $2,500 a month. You want an emergency fund covering four months. How large should it be?',
    replies: ['$10,000', '$7,500', '$12,500', '$5,000'],
    right: 0,
    why: '4 × $2,500 = $10,000. The target scales with essential costs, not with your income.',
  },
  {
    ask: 'You pay $720 a year for car insurance and want to avoid a lump-sum shock. How much should you set aside each month?',
    replies: ['$72', '$60', '$75', '$90'],
    right: 1,
    why: 'Annual cost ÷ 12 = 720 ÷ 12 = $60. Splitting a yearly bill into months is a sinking fund.',
  },
  {
    ask: 'Which item carries the largest weight in the FICO credit score?',
    replies: ['The mix of credit types', 'The number of new accounts', 'The length of your history', 'Whether you pay on time'],
    right: 3,
    why: 'Payment history is about 35% of the score. Amounts owed is next at about 30%. Mix and new credit are each about 10%.',
  },
  {
    ask: 'You carry a credit card balance at 24% APR and pay only the minimum each month. Why does the balance fall so slowly?',
    replies: ['Most of each payment covers interest', 'The bank charges extra fees on minimums', 'Payments go only to late fees', 'The APR rises every month'],
    right: 0,
    why: 'The monthly interest on a large balance is close to the minimum, so little reduces the principal. Paying more than the minimum matters a great deal.',
  },
  {
    ask: 'Two loans for the same amount charge the same rate. One lasts 36 months and the other 60. Compared with the 36-month loan, the 60-month loan has...',
    replies: ['a higher payment and less interest', 'a higher payment and more interest', 'a lower payment and more total interest', 'a lower payment and less total interest'],
    right: 2,
    why: 'Stretching the term lowers each payment but keeps the balance outstanding longer, so total interest is higher.',
  },
  {
    ask: 'Your employer matches 50% of the first 6% of pay you contribute. You earn $80,000 and contribute 6%. How much does the employer add?',
    replies: ['$4,800', '$2,400', '$1,200', '$3,600'],
    right: 1,
    why: '6% of $80,000 is $4,800. A 50% match adds half of that: $2,400.',
  },
  {
    ask: 'You expect your tax rate in retirement to be higher than it is now. Which account tends to favor you?',
    replies: ['A traditional account', 'A taxable account only', 'No account, tax rates never matter', 'A Roth account'],
    right: 3,
    why: 'With a Roth you pay tax at today’s lower rate and withdraw tax-free. If your rate will rise, that is the better trade.',
  },
  {
    ask: 'Your plan has a $2,000 deductible, 20% coinsurance and a $6,000 out-of-pocket maximum. A $60,000 bill arrives. What is the most you pay for the year?',
    replies: ['$13,600', '$12,000', '$6,000', '$2,000'],
    right: 2,
    why: 'The formula gives 2,000 + 0.20 × 58,000 = $13,600, but the out-of-pocket maximum caps what you owe at $6,000.',
  },
  {
    ask: 'Your will leaves everything to your sister, but your old 401(k) form still names your ex-partner as beneficiary. Who gets the 401(k)?',
    replies: ['Your ex-partner, as the form says', 'Your sister, as the will says', 'Whoever the court picks at random', 'The employer'],
    right: 0,
    why: 'A beneficiary designation overrides a will for that account. Review beneficiary forms after every major life change.',
  },
  {
    ask: 'Your take-home is $2,900. Your budget assigns $2,780 to bills, wants and savings. In a zero-based budget, what should you do next?',
    replies: ['Leave the $120 in checking to drift', 'Lower your savings to match', 'Ask for a raise first', 'Give the last $120 a job, such as extra on a debt'],
    right: 3,
    why: 'Zero-based means every dollar gets a job before the month starts. Unassigned money tends to drift into wants.',
  },
  {
    ask: 'Your income from tips changes a lot. Which amount should your needs be budgeted on?',
    replies: ['Your lowest month of the past six to twelve', 'Your best month', 'Your average month', 'Last month, whatever it was'],
    right: 0,
    why: 'Budget needs on the lean month and bank the good months in a buffer. Budgeting on the average leaves about half your months short.',
  },
  {
    ask: 'A card has a $3,000 balance at 18% APR. You pay $200 this month and make no new charges. How much of the payment goes to principal?',
    replies: ['$200', '$54', '$155', '$45'],
    right: 2,
    why: 'Monthly rate 1.5%. Interest = 0.015 × 3,000 = $45. Principal = 200 − 45 = $155.',
  },
  {
    ask: 'By the rule of 72, about how long does money take to double at 6% a year?',
    replies: ['6 years', '12 years', '18 years', '72 years'],
    right: 1,
    why: 'Years to double ≈ 72 ÷ 6 = 12.',
  },
  {
    ask: 'You earn $1,500 of gross pay this period and put 5% into a traditional 401(k). On how much is your FICA figured?',
    replies: ['$1,425', '$75', '$0, because of the 401(k)', '$1,500'],
    right: 3,
    why: 'A traditional 401(k) lowers income-tax wages but not FICA wages. FICA, 7.65%, is figured on the full $1,500.',
  },
  {
    ask: 'A client’s assets are $40,000 and her debts are $52,000. Her monthly debt payments are $900 on gross pay of $6,000. Which pair is right?',
    replies: ['Net worth $12,000; DTI 6.7%', 'Net worth −$12,000; DTI 15%', 'Net worth −$12,000; DTI 22%', 'Net worth $92,000; DTI 15%'],
    right: 1,
    why: 'Net worth = 40,000 − 52,000 = −$12,000. DTI = 900 ÷ 6,000 = 15%.',
  },
  {
    ask: 'A plan vests the match 20% a year starting after year 2, fully by year 6. You leave after 3 years. What share of the match is yours?',
    replies: ['40%', '0%', '60%', '100%'],
    right: 0,
    why: '20% after 2 years and 40% after 3. Your own contributions are always 100% yours.',
  },
  {
    ask: 'A client’s AGI is $52,000 and the standard deduction is $16,100. What is the taxable income?',
    replies: ['$68,100', '$52,000', '$35,900', '$16,100'],
    right: 2,
    why: 'Taxable income = AGI − deduction = 52,000 − 16,100 = $35,900. Tax is then figured on that amount.',
  },
  {
    ask: 'A couple needs $30,000 a year from savings on top of Social Security. Using the 4% rule as a rough guide, about how much should they have saved?',
    replies: ['$120,000', '$300,000', '$1,200,000', '$750,000'],
    right: 3,
    why: 'Pot ≈ 30,000 ÷ 0.04 = 30,000 × 25 = $750,000. It is a rule of thumb to revisit, not a promise.',
  },
  {
    ask: 'On a résumé, how should you describe a personal financial plan you built?',
    replies: ['By the method: the sheet, the formulas, the checks', 'By your account balances', 'By your bank and account numbers', 'Leave it off; personal work never counts'],
    right: 0,
    why: 'Describe the skill: what you built, the tools, how you checked it. Your own balances and accounts stay private.',
  },
];
