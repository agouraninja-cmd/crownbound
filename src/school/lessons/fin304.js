// FIN 304 — Personal Finance & Wealth. Professor Kwabena Asamoah, the Trading Floor, in
// the Goldmark Exchange. Four lessons and the final test; the shape is written at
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
];
