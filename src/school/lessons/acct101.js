// ACCT 101 — Financial Accounting. Professor Imelda Strzelecki, the Balance
// Room, the Counting House (Goldmark, the Business Campus).
// The first accounting class: the accounting equation, debits and credits,
// journal entries, the ledger and the trial balance, month-end adjusting
// entries, and the three statements — income statement, balance sheet and
// statement of cash flows — and how they connect. One small company is
// followed through all four lessons: Rye & Rise, a bakery, in its first month
// (June). Its numbers tie out from lesson to lesson:
//   unadjusted trial balance 25,000 = 25,000; adjustments 800 + 800 + 75 + 300 + 30;
//   net income 4,495; retained earnings 3,995; total assets 20,825;
//   cash 8,900 = operating 2,400 − investing 9,000 + financing 15,500.
// The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acct101-1',
    title: 'Debits, credits and the accounting equation',
    minutes: 12,
    goals: [
      'Keep the accounting equation in balance through any transaction',
      'Sort accounts into assets, liabilities, equity, revenue and expenses',
      'Say whether a debit or a credit increases each kind of account',
    ],
    steps: [
      {
        say: 'Welcome to the Balance Room and to ACCT 101. I’m Professor Strzelecki. I kept a bakery chain’s books for fifteen years.',
        board: {
          title: 'ACCT 101 · Debits and Credits',
          lines: [
            'Accounting: recording what a business has and owes',
            'The equation: Assets = Liabilities + Equity',
            'Debits and credits: left and right',
            'Our company all term: Rye & Rise, a small bakery',
          ],
        },
      },
      { say: 'Accounting is how a business keeps score. Banks, investors and managers all read the same few reports, built the same way.' },
      { say: 'We’ll follow one business through all four lessons. Say you open a bakery, Rye & Rise, as a small corporation.' },
      {
        say: 'June 1: you put $10,000 of your savings into the company. In return it issues you its stock. You are the owner.',
        board: {
          title: 'June 1 at Rye & Rise',
          lines: [
            'You invest $10,000 cash; you receive common stock',
            'The company has: Cash $10,000',
            'Who has a claim on it? You, the owner: $10,000',
            'Assets $10,000 = Liabilities $0 + Equity $10,000',
          ],
        },
      },
      { say: 'Notice the company is separate from you. Its books hold its cash, not your wallet. Accountants call that the economic entity assumption.' },
      {
        say: 'Everything a business has came from somewhere. Either it was borrowed, or the owners put it in or earned it.',
        board: {
          title: 'The accounting equation',
          lines: [
            'Assets = Liabilities + Equity',
            'Assets: what the business owns (cash, an oven, flour)',
            'Liabilities: what it owes others (loans, unpaid bills)',
            'Equity: the owners’ claim, what is left for them',
          ],
        },
      },
      { say: 'Same day, the bank lends the company $6,000. Cash rises to $16,000. Notes Payable, a liability, rises $6,000. Both sides grew. Still balanced.' },
      { say: 'June 2: you buy an oven for $9,000 cash. Cash falls $9,000; Equipment rises $9,000. One asset traded for another. Total assets don’t move.' },
      {
        check: {
          ask: 'June 3: you buy $1,200 of flour on account. You’ll pay the mill in 30 days. What happens to the equation?',
          replies: [
            'Assets up $1,200 and equity up $1,200',
            'Assets up $1,200 and liabilities up $1,200',
            'Cash down $1,200 and supplies up $1,200',
            'Nothing yet, because no cash has moved',
          ],
          right: 1,
          why: 'You gained supplies, an asset, and you owe the mill: Accounts Payable, a liability. No cash moved, but the deal happened, so you record it now.',
        },
      },
      { say: 'Equity grows two ways. The owners put money in, or the business earns it. Revenue raises equity. Expenses lower it.' },
      {
        say: 'Here is everything that moves equity. Copy this one down.',
        board: {
          title: 'What moves equity',
          lines: [
            'Up: owners invest (common stock)',
            'Up: revenue, from selling bread and cakes',
            'Down: expenses, like wages, rent and flour used up',
            'Down: dividends, profit paid out to the owners',
            'Profit kept in the business: retained earnings',
          ],
        },
      },
      {
        solve: {
          title: 'What the owners can claim',
          prompt: 'On June 30, after its first month, Rye & Rise has cash of $8,900, $1,000 owed to it by a customer, supplies of $400, rent paid in advance of $1,600 and an oven on the books at $8,925. It owes the bank $6,000 for the loan and $30 of interest, the mill $500 and its bakers $300. What is the owners’ equity?',
          answer: 13995,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add up everything it owns first. Those are the assets. Then add up everything it owes.',
            'Assets are $20,825. Liabilities are 6,000 + 30 + 500 + 300 = $6,830. Equity = Assets − Liabilities.',
          ],
          solution: 'Assets: 8,900 + 1,000 + 400 + 1,600 + 8,925 = $20,825. Liabilities: 6,000 + 30 + 500 + 300 = $6,830. Equity = 20,825 − 6,830 = $13,995.',
          after: 'Right. Equity is whatever is left once everyone else is paid. It isn’t a pile of cash; it’s a claim.',
        },
      },
      { pause: 'Any questions so far about the equation? Ask me now, before we get to debits and credits.' },
      { say: 'Now the two words that scare everyone: debit and credit. They don’t mean good and bad. Debit means left. Credit means right.' },
      {
        say: 'Picture each account as a letter T. Increases go on one side, decreases on the other. Which side depends on the kind of account.',
        board: {
          title: 'Which side increases?',
          lines: ['DEALER: Dividends, Expenses, Assets grow with a debit', 'Liabilities, Equity, Revenue grow with a credit'],
          code: '             DEBIT     CREDIT\nAssets       up        down\nExpenses     up        down\nDividends    up        down\nLiabilities  down      up\nEquity       down      up\nRevenue      down      up',
        },
      },
      { say: 'Why do assets grow on the left? They sit on the left of the equation. Liabilities and equity sit on the right, so they grow on the right.' },
      { say: 'Expenses and dividends shrink equity, so they work the opposite way to it: debits. Revenue grows equity, so it’s a credit.' },
      { say: 'One rule never bends. In every transaction, total debits equal total credits. That’s why the equation can never fall out of balance.' },
      {
        check: {
          ask: 'Rye & Rise pays its bakers $2,000 in wages, in cash. Which is right?',
          replies: [
            'Debit Cash 2,000; credit Wages Expense 2,000',
            'Debit Wages Expense 2,000; credit Accounts Payable 2,000',
            'Debit Wages Expense 2,000; credit Cash 2,000',
          ],
          right: 2,
          why: 'The expense increases, and expenses grow with a debit. Cash, an asset, decreases: a credit. $2,000 on each side. Accounts Payable would be right only if you hadn’t paid yet.',
        },
      },
      { say: 'One trap: your bank “credits” your account when you deposit. To the bank, your money is a debt it owes you, a liability. That’s its books, not yours.' },
      {
        note: {
          prompt: 'Write the accounting equation. Under each part, list two accounts Rye & Rise has, and which side, debit or credit, increases it.',
          example: 'Assets (debit up): Cash, Equipment. Liabilities (credit up): Notes Payable, Accounts Payable. Equity (credit up): Common Stock, Retained Earnings.',
        },
      },
      { say: 'Next time we write these as journal entries, post them to the ledger, and prove the books balance. Bring a pencil.' },
    ],
    recap: [
      'Assets = Liabilities + Equity, after every transaction, without exception.',
      'Owner investment and revenue raise equity; expenses and dividends lower it.',
      'Debit means left, credit means right. Assets, expenses and dividends grow with debits; liabilities, equity and revenue with credits.',
      'In every transaction, total debits equal total credits.',
    ],
    words: [
      { term: 'asset', means: 'Something the business owns or controls that has value: cash, equipment, money customers owe it.' },
      { term: 'liability', means: 'Something the business owes to others: a bank loan, an unpaid bill, wages owed.' },
      { term: 'equity', means: 'The owners’ claim on the assets: assets minus liabilities.' },
      { term: 'revenue', means: 'What the business earns by selling its goods or services. It increases equity.' },
      { term: 'expense', means: 'The cost of what was used up to earn revenue: wages, rent, supplies. It decreases equity.' },
      { term: 'debit', means: 'The left side of an account. It increases assets, expenses and dividends.' },
      { term: 'credit', means: 'The right side of an account. It increases liabilities, equity and revenue.' },
      { term: 'dividend', means: 'Profit a corporation pays out to its owners. It lowers equity but is not an expense.' },
    ],
    homework: {
      deed: 'List your own assets and liabilities and find your equity',
      how: 'On paper, make two columns. Left: what you own, with a fair value — checking and savings balances, your car, anything you could sell. Right: what you owe — student loans, card balances, money owed to family. Total each. Assets minus liabilities is your equity, also called your net worth. Don’t judge the number; just write it down and date it.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acct101-2',
    title: 'Recording transactions and the trial balance',
    minutes: 13,
    goals: [
      'Write a journal entry for a business transaction',
      'Post entries to ledger accounts and find each balance',
      'Prepare a trial balance and know what it can and cannot catch',
    ],
    steps: [
      {
        say: 'Last time you learned the rules. Today you use them the way a bookkeeper does, in three steps.',
        board: {
          title: 'ACCT 101 · Journal to Trial Balance',
          lines: [
            '1. Journalize: write each transaction as debits and credits',
            '2. Post: copy each line to its account in the ledger',
            '3. Trial balance: list every balance; debits = credits',
          ],
        },
      },
      { say: 'It starts with a source document: a receipt, an invoice, a deposit slip. No paper, no entry. That’s how anyone can trace a number later.' },
      {
        say: 'A journal entry has a date, the debits first, the credits indented below, and a short explanation.',
        board: {
          title: 'A journal entry',
          code: 'June 2  Equipment       9,000\n          Cash                  9,000\n        Bought an oven for cash.',
        },
      },
      { say: 'Read it aloud: debit Equipment nine thousand, credit Cash nine thousand. What we got, then what we gave up for it.' },
      {
        say: 'Here is Rye & Rise’s whole first month, ten transactions. We’ll journalize the tricky ones together.',
        board: {
          title: 'Rye & Rise · June',
          code: 'Jun 1  Owner invests, gets stock  10,000\nJun 1  Borrows from the bank       6,000\nJun 1  Pays 3 months’ rent ahead   2,400\nJun 2  Buys an oven for cash       9,000\nJun 3  Buys flour on account       1,200\nJun 30 Cash sales for the month    7,500\nJun 30 Caters a wedding, billed    1,000\nJun 30 Pays wages                  2,000\nJun 30 Pays the mill, on account     700\nJun 30 Pays a dividend               500',
        },
      },
      { say: 'June 1, rent for June, July and August, $2,400. You haven’t used it yet, so it’s an asset, Prepaid Rent. Debit Prepaid Rent; credit Cash.' },
      {
        check: {
          ask: 'June 30: you cater a wedding for $1,000 and send a bill. They’ll pay in July. Which entry?',
          replies: [
            'Debit Cash 1,000; credit Sales Revenue 1,000',
            'No entry until the cash arrives',
            'Debit Accounts Receivable 1,000; credit Sales Revenue 1,000',
            'Debit Sales Revenue 1,000; credit Accounts Receivable 1,000',
          ],
          right: 2,
          why: 'You did the work now, so revenue goes up now: a credit. The customer owes you, so Accounts Receivable, an asset, goes up: a debit. Cash comes later.',
        },
      },
      { say: 'June 30, a $500 dividend. Debit Dividends, credit Cash. A dividend isn’t an expense. It’s profit handed back to the owners.' },
      { say: 'Paying the mill $700 isn’t an expense either. You’re paying off a debt: debit Accounts Payable, credit Cash. The expense comes when flour is used.' },
      {
        say: 'Posting copies each line of the journal into its own account in the ledger. Here is the Cash account after June.',
        board: {
          title: 'The Cash account, June',
          code: '               CASH\n Debit             | Credit\n 10,000 stock      |  2,400 rent\n  6,000 loan       |  9,000 oven\n  7,500 sales      |  2,000 wages\n                   |    700 mill\n                   |    500 dividend\n 23,500            | 14,600\n Balance  8,900    |',
        },
      },
      { say: 'Add each side. Debits 23,500, credits 14,600. Cash is an asset, so its balance sits on the debit side: $8,900.' },
      {
        say: 'Do that for every account, then list the balances side by side. That list is the trial balance.',
        board: {
          title: 'Trial balance · Debit | Credit',
          code: 'Cash                 8,900\nAccounts Receivable  1,000\nSupplies             1,200\nPrepaid Rent         2,400\nEquipment            9,000\nAccounts Payable                 500\nNotes Payable                  6,000\nCommon Stock                  10,000\nDividends              500\nSales Revenue                  8,500\nWages Expense        2,000\nTotals              25,000    25,000',
        },
      },
      { say: 'Both columns total $25,000. That proves debits and credits went in equally. It does not prove they went in right.' },
      {
        lab: {
          title: 'A trial balance that won’t balance',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas copied out the trial balance this morning, and it won’t balance. Let’s find out why.',
          steps: [
            { do: 'Read the totals at the foot', see: 'Debits $25,900. Credits $25,000. Off by $900. Tomas taps the gap with his pencil: “Nine hundred. Divide it by nine first.”' },
            {
              do: 'Divide the gap by nine',
              ask: '900 ÷ 9 = 100, a whole number. What kind of slip does Tomas suspect?',
              replies: ['Two digits swapped in one number', 'A whole entry left out', 'An entry posted twice'],
              right: 0,
              why: 'Swapping two digits always leaves a gap that divides by 9. Leaving out or doubling a whole entry changes both columns equally, so it leaves no gap at all.',
            },
            {
              do: 'Run your finger down the balances',
              ask: 'The ledger says Cash is $8,900. Which line of Tomas’s copy is wrong?',
              replies: ['Supplies, written $1,200', 'Cash, written $9,800', 'Wages Expense, written $2,000'],
              right: 1,
              why: '8,900 became 9,800: the 8 and the 9 traded places. 9,800 − 8,900 = 900, the whole gap.',
            },
            { do: 'Correct the line and add again', see: 'Tomas writes $8,900. Debits $25,000, credits $25,000. He closes the book. “Balanced. Now I can go home.”' },
          ],
          record: 'Write the trick for a trial balance that is off: what you divide the gap by, and what each result points to.',
          after: 'That trick works in any ledger or spreadsheet. Divide the gap by 9 for swapped digits, and by 2 for an amount posted on the wrong side.',
        },
      },
      {
        say: 'So a balanced trial balance is a first test, not a proof. These errors slip right through it.',
        board: {
          title: 'Balanced, and still wrong',
          lines: [
            'A whole transaction left out, or recorded twice',
            'The right amount in the wrong account',
            'The same wrong amount on both sides',
            'Debit and credit swapped in one entry',
          ],
        },
      },
      {
        check: {
          ask: 'Tomas posts a $300 flour purchase to Equipment instead of Supplies. Will the trial balance catch it?',
          replies: [
            'No, because the debits still equal the credits',
            'Yes, the totals will differ by $300',
            'Yes, the totals will differ by $600',
          ],
          right: 0,
          why: 'The debit is still $300 and the credit is still $300, so the columns match. Only someone checking the papers behind each entry would find it. That’s what auditors do.',
        },
      },
      {
        solve: {
          title: 'The mill’s account',
          prompt: 'Accounts Payable at Rye & Rise: June 3, credit $1,200 (flour on account). June 30, debit $700 (paid the mill). In July it buys $900 more flour on account and pays the mill $1,100. What is the balance of Accounts Payable on July 31?',
          answer: 300,
          unit: 'dollars',
          hints: [
            'Accounts Payable is a liability, so credits increase it and debits decrease it.',
            'June ends at 1,200 − 700 = $500. Then add July’s purchases and subtract July’s payments.',
          ],
          solution: 'June: 1,200 − 700 = $500 owed. July: 500 + 900 − 1,100 = $300. A credit balance: Rye & Rise still owes the mill $300.',
          after: 'Good. That is exactly what a bookkeeper checks against the supplier’s own statement each month.',
        },
      },
      { pause: 'Questions about journal entries, the ledger or the trial balance? Ask away.' },
      {
        explain: {
          ask: 'In your own words, describe the path a sale takes, from the receipt to the trial balance.',
          look: ['journal', 'debit', 'credit', 'ledger', 'post', 'trial balance'],
          model: 'The receipt is the source document. I journalize it: debit Cash, credit Sales Revenue, same amount. I post each line to its ledger account, find each balance, and list all the balances in a trial balance to check that debits equal credits.',
        },
      },
      { say: 'Most businesses now do this in software like QuickBooks or Xero, and posting is instant. But underneath, the software follows these exact rules.' },
      { say: 'Next time, the trial balance turns out to be unfinished. We’ll adjust it at month’s end and build the income statement.' },
    ],
    recap: [
      'Every entry starts from a source document: a receipt, an invoice, a deposit slip.',
      'A journal entry lists debits first, credits indented below, and they must be equal.',
      'Posting moves each line into its ledger account; each balance goes on the trial balance.',
      'A trial balance proves debits equal credits, not that every entry is right.',
    ],
    words: [
      { term: 'source document', means: 'The paper or file behind a transaction: a receipt, invoice, contract or bank record.' },
      { term: 'journal entry', means: 'A transaction written in the journal by date, with its debits, its credits and a short explanation.' },
      { term: 'ledger', means: 'The book or file of all the accounts, each showing its increases, decreases and balance.' },
      { term: 'posting', means: 'Copying each line of a journal entry into its account in the ledger.' },
      { term: 'trial balance', means: 'A list of every account’s balance at one date, debits in one column and credits in the other.' },
      { term: 'accounts receivable', means: 'Money customers owe the business for goods or services already delivered. An asset.' },
      { term: 'accounts payable', means: 'Money the business owes suppliers for things bought on credit. A liability.' },
      { term: 'transposition error', means: 'Two digits swapped in a number, like 54 for 45. It leaves a gap that divides evenly by 9.' },
    ],
    homework: {
      deed: 'Journalize five of your own transactions from this week',
      how: 'Open your bank app or your receipts. Pick five things from this week: a paycheck, groceries, a bill, a transfer to savings. Write each as a journal entry, as if you were a small business: for groceries paid by debit card, debit Groceries Expense, credit Cash. Then total all your debits and all your credits. They should match.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acct101-3',
    title: 'Adjusting entries and the income statement',
    minutes: 14,
    goals: [
      'Explain accrual accounting: revenue when earned, expenses when incurred',
      'Record the common month-end adjusting entries',
      'Prepare an income statement and a statement of retained earnings',
    ],
    steps: [
      {
        say: 'The trial balance said $25,000 and $25,000. Balanced. But by June 30, some of those numbers are out of date.',
        board: {
          title: 'ACCT 101 · Adjusting Entries',
          lines: [
            'Accrual basis: earned and incurred, not paid',
            'Month-end adjustments at Rye & Rise',
            'The income statement',
            'The statement of retained earnings',
          ],
        },
      },
      {
        say: 'There are two ways to keep score. Cash basis records money when it moves. Accrual basis records what happened when it happened.',
        board: {
          title: 'Cash basis vs. accrual basis',
          lines: [
            'Cash: revenue when cash comes in; expense when it goes out',
            'Accrual: revenue when earned; expense when incurred',
            'U.S. GAAP financial statements use the accrual basis',
            'Many very small businesses keep cash-basis books',
          ],
        },
      },
      { say: 'The wedding you billed? Accrual says it’s June’s revenue, though the cash comes in July. You baked and delivered in June.' },
      { say: 'Costs follow the same idea: each expense belongs to the period that used it up. Accountants call that matching.' },
      { say: 'So at month’s end you adjust. Adjusting entries fix the accounts that time has changed, with no new receipt to tell you.' },
      { say: 'Start with supplies. You bought $1,200 of flour and such, and bakers have been scooping from it all month. Nobody wrote down each scoop.' },
      {
        lab: {
          title: 'Counting the storeroom',
          at: 0,
          intro: 'Come over to the demonstration table. I’ve set out what’s left in Rye & Rise’s storeroom on June 30. Let’s count it.',
          steps: [
            { do: 'Count the flour sacks', see: 'Six unopened sacks of flour. The mill’s invoice says $50 a sack, so that’s $300 of flour.' },
            { do: 'Count the rest of the shelf', see: 'Yeast, sugar and salt. At the prices on their invoices, another $100. Supplies on hand: $400.' },
            {
              do: 'Compare the count with the books',
              ask: 'Supplies on the trial balance: $1,200. On the shelf: $400. How much was used in June?',
              replies: ['$400', '$1,600', '$1,200', '$800'],
              right: 3,
              why: 'What you had, $1,200, minus what is left, $400, is what you used: $800. That’s June’s Supplies Expense. The $400 on the shelf stays an asset.',
            },
            {
              do: 'Write the adjusting entry',
              ask: 'Which entry records the flour used?',
              replies: [
                'Debit Supplies 800; credit Supplies Expense 800',
                'Debit Supplies Expense 800; credit Supplies 800',
                'Debit Supplies Expense 800; credit Cash 800',
              ],
              right: 1,
              why: 'The expense goes up, a debit, and the asset goes down, a credit. No cash moves tonight. Cash moved when you paid the mill.',
            },
          ],
          record: 'Why count the shelf at month’s end instead of recording each scoop of flour as it’s used?',
          after: 'Shops count their stock like this at month’s end. A bigger bakery would call flour inventory and its use cost of goods sold. Same count, same logic.',
        },
      },
      {
        say: 'The rest of June’s adjustments work the same way. Copy them down.',
        board: {
          title: 'June 30 adjustments',
          code: 'a. Supplies used (count: $400 left)\n   Supplies Expense        800\n     Supplies                    800\nb. One month of prepaid rent used\n   Rent Expense            800\n     Prepaid Rent                800\nc. Oven: $9,000 over 10 years\n   Depreciation Expense     75\n     Accumulated Depreciation     75',
        },
      },
      { say: 'Rent: you paid $2,400 for three months. One is used up, so $800 moves from Prepaid Rent, an asset, to Rent Expense.' },
      { say: 'The oven cost $9,000 and should last ten years. Spread evenly, that’s $900 a year, $75 a month. That’s straight-line depreciation.' },
      { say: 'Its credit goes to Accumulated Depreciation, a contra-asset. The oven’s cost stays on the books, and the wear piles up beside it.' },
      {
        check: {
          ask: 'A florist pays $1,200 on June 1 for a year of insurance and records Prepaid Insurance. What is the adjusting entry on June 30?',
          replies: [
            'Debit Prepaid Insurance 100; credit Insurance Expense 100',
            'Debit Insurance Expense 1,200; credit Cash 1,200',
            'No entry, because the policy was already paid',
            'Debit Insurance Expense 100; credit Prepaid Insurance 100',
          ],
          right: 3,
          why: 'One month of twelve is used: 1,200 ÷ 12 = $100. The expense goes up, a debit, and the prepaid asset goes down, a credit. The cash was recorded on June 1.',
        },
      },
      {
        say: 'Those were deferrals: cash first, expense later. Accruals run the other way: the expense or revenue first, the cash later.',
        board: {
          title: 'June 30 adjustments, continued',
          code: 'd. Wages earned June 29–30, paid July 3\n   Wages Expense           300\n     Wages Payable               300\ne. Interest on the $6,000 bank loan\n   Interest Expense          ?\n     Interest Payable              ?',
        },
      },
      { say: 'Your bakers worked the last two days of June. Payday is July 3. They earned $300 in June, so June bears the expense, and you owe it.' },
      {
        solve: {
          title: 'June’s interest',
          prompt: 'Rye & Rise borrowed $6,000 from the bank on June 1 at 6% a year. The interest is paid once a year. How much interest expense belongs to June, the amount of adjusting entry e?',
          answer: 30,
          unit: 'dollars',
          hints: [
            '6% is the rate for a whole year. June is one month of twelve.',
            '$6,000 × 0.06 = $360 for the year. Divide by 12.',
          ],
          solution: 'A year’s interest: 6,000 × 6% = $360. One month: 360 ÷ 12 = $30. Debit Interest Expense 30; credit Interest Payable 30.',
          after: 'Yes, $30. The bank won’t send a bill until next year, but June used the money, so June bears the cost.',
        },
      },
      { say: 'One more kind you’ll meet: unearned revenue. Take a $200 deposit for a July cake, and you owe the cake. It’s a liability until you bake it.' },
      { pause: 'Before we build the statement: any questions about deferrals, accruals or depreciation?' },
      {
        say: 'Now the payoff. With every adjustment posted, the income statement lists June’s revenue and expenses.',
        board: {
          title: 'Rye & Rise · Income statement · June',
          code: 'Sales revenue                    8,500\nExpenses\n  Wages              2,300\n  Supplies             800\n  Rent                 800\n  Depreciation          75\n  Interest              30\nTotal expenses                   4,005\nNet income                       4,495',
        },
      },
      { say: 'Revenue minus expenses: net income, $4,495. Before the adjustments it looked like $6,500. You’d have overstated profit by $2,005.' },
      {
        say: 'Notice what’s missing: the dividend. It isn’t an expense. It goes on the statement of retained earnings.',
        board: {
          title: 'Retained earnings · June',
          code: 'Retained earnings, June 1          0\nAdd: net income                4,495\nLess: dividends                 (500)\nRetained earnings, June 30     3,995',
        },
      },
      {
        check: {
          ask: 'In July, Rye & Rise earns net income of $3,000 and pays $1,000 in dividends. What are retained earnings on July 31?',
          replies: ['$2,000', '$5,995', '$6,995', '$3,995'],
          right: 1,
          why: 'Start from June’s ending balance: 3,995 + 3,000 − 1,000 = $5,995. Retained earnings carry over; they are profit kept over the company’s whole life.',
        },
      },
      {
        note: {
          prompt: 'Write the two families of adjusting entries, deferrals and accruals, with one Rye & Rise example of each and its entry.',
          example: 'Deferral, cash first: prepaid rent used, debit Rent Expense 800, credit Prepaid Rent 800. Accrual, expense first: wages earned not paid, debit Wages Expense 300, credit Wages Payable 300.',
        },
      },
      { say: 'Next time we finish the set: the balance sheet, the statement of cash flows, and how all three statements connect.' },
    ],
    recap: [
      'Accrual accounting records revenue when earned and expenses when incurred, whenever the cash moves.',
      'Deferrals: cash first, then the expense or revenue (prepaid rent, depreciation, unearned revenue).',
      'Accruals: the expense or revenue first, then the cash (wages payable, interest payable).',
      'Net income = revenue − expenses. Retained earnings = beginning + net income − dividends.',
    ],
    words: [
      { term: 'accrual basis', means: 'Recording revenue when it is earned and expenses when they are incurred, not when cash moves.' },
      { term: 'adjusting entry', means: 'An entry made at the end of a period to bring an account up to date, such as supplies used or wages owed.' },
      { term: 'prepaid expense', means: 'A cost paid in advance, like rent or insurance, held as an asset until it is used up.' },
      { term: 'unearned revenue', means: 'Cash received before the work is done. A liability until the goods or service are delivered.' },
      { term: 'accrued expense', means: 'An expense incurred but not yet paid, like wages or interest owed at month’s end. Recorded with a payable.' },
      { term: 'depreciation', means: 'Spreading a long-lived asset’s cost over the years it is used. Straight-line: the same amount each period.' },
      { term: 'net income', means: 'Revenue minus expenses for a period. A loss if expenses are larger.' },
      { term: 'retained earnings', means: 'The profit a corporation has kept over its whole life: all net income less all dividends.' },
    ],
    homework: {
      deed: 'Draw up your own income statement for last month',
      how: 'From your bank and card statements, list last month’s income and group your spending into five or six expense lines: rent, food, transport, phone, fun. Subtract to get your “net income.” Then find one accrual: something you used last month but haven’t paid yet, like a phone bill that comes next week. Add it to last month’s expenses.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acct101-4',
    title: 'Reading a balance sheet and cash flow',
    minutes: 14,
    goals: [
      'Prepare a classified balance sheet and check that it balances',
      'Read a statement of cash flows: operating, investing and financing',
      'Explain how the three financial statements connect',
    ],
    steps: [
      {
        say: 'Today we finish Rye & Rise’s first month. Two more statements, and then you’ll see how all three fit together.',
        board: {
          title: 'ACCT 101 · Balance Sheet, Cash Flow',
          lines: [
            'Balance sheet: a photograph of one day',
            'Statement of cash flows: where the cash went',
            'How the three statements connect',
          ],
        },
      },
      { say: 'The income statement is a video of a period, June start to finish. The balance sheet is a photograph: everything on one day, June 30.' },
      {
        say: 'A classified balance sheet groups assets by how soon they turn into cash or get used up. Current means within a year.',
        board: {
          title: 'Rye & Rise · Balance sheet · June 30',
          code: 'ASSETS\nCurrent assets\n  Cash                         8,900\n  Accounts receivable          1,000\n  Supplies                       400\n  Prepaid rent                 1,600\n  Total current assets        11,900\nEquipment                      9,000\n  Less accumulated depreciation  (75)\n  Equipment, net               8,925\nTotal assets                  20,825',
        },
      },
      { say: 'Look where the adjustments landed: supplies down to $400, prepaid rent to $1,600, the oven at $8,925. Each entry touched two statements.' },
      {
        say: 'The other side: what Rye & Rise owes, and what belongs to its owners. The bank loan is due in three years, so it’s long-term.',
        board: {
          title: 'Balance sheet, continued',
          code: 'LIABILITIES\nCurrent liabilities\n  Accounts payable               500\n  Wages payable                  300\n  Interest payable                30\nNotes payable, long-term       6,000\nTotal liabilities              6,830\nSTOCKHOLDERS’ EQUITY\n  Common stock                10,000\n  Retained earnings            3,995\nTotal equity                  13,995\nTotal liabilities and equity  20,825',
        },
      },
      { say: '$20,825 on both sides. Equity is $13,995, the number you found in lesson one, and $3,995 of it is last lesson’s retained earnings.' },
      { say: 'Lenders often start with current assets ÷ current liabilities, the current ratio. Rye & Rise: 11,900 ÷ 830, about 14. Plenty of cover.' },
      {
        check: {
          ask: 'A hardware store has current assets of $30,000 and current liabilities of $40,000. What does its current ratio warn you about?',
          replies: [
            'It is losing money',
            'It has too much cash sitting idle',
            'It may struggle to pay the bills due this year',
            'It has too much long-term debt',
          ],
          right: 2,
          why: 'The ratio is 0.75: less than a dollar of near-cash for each dollar due within a year. It says nothing on its own about profit or long-term debt.',
        },
      },
      { say: 'Now the third statement. It answers a plain question: where did the cash come from, and where did it go? Only cash that really moved counts.' },
      {
        say: 'Every cash flow goes in one of three sections. Here are June’s.',
        board: {
          title: 'Rye & Rise · Cash flows · June',
          code: 'OPERATING ACTIVITIES\n  Cash from customers          7,500\n  Paid rent, wages, the mill  (5,100)\n  Net cash from operating      2,400\nINVESTING ACTIVITIES\n  Bought an oven              (9,000)\nFINANCING ACTIVITIES\n  Stock 10,000 · loan 6,000\n  Dividend paid (500)\n  Net cash from financing     15,500\nNet increase in cash           8,900\nCash, June 30 (began at 0)     8,900',
        },
      },
      { say: 'Operating is the daily business: customers, staff, suppliers. Investing is buying or selling long-term assets. Financing is owners and lenders.' },
      {
        lab: {
          title: 'Sorting the bank record',
          at: 2,
          intro: 'Come over to the vault door. Beatrix has Rye & Rise’s bank record for July, and every line needs a section.',
          steps: [
            { do: 'Unroll July’s bank record', see: 'Beatrix spreads it on the counter. Every line is cash that really moved, in or out. “Three bins,” she says. “Operating, investing, financing.”' },
            {
              do: 'Sort the first line',
              ask: 'July 2: the wedding customer pays the $1,000 bill. Which section?',
              replies: ['Operating', 'Investing', 'Financing'],
              right: 0,
              why: 'Collecting from customers is the daily business, so it’s operating. And it isn’t July’s revenue: that was earned and recorded in June.',
            },
            {
              do: 'Sort the second line',
              ask: 'July 10: Rye & Rise buys a used delivery van for $8,000 cash. Which section?',
              replies: ['Operating', 'Financing', 'Investing'],
              right: 2,
              why: 'Buying a long-term asset, a van, an oven, a building, is investing. It shows as an outflow, (8,000).',
            },
            {
              do: 'Sort the third line',
              ask: 'July 31: Rye & Rise repays $1,000 of the bank loan. Which section?',
              replies: ['Financing', 'Operating', 'Investing'],
              right: 0,
              why: 'Borrowing, repaying a loan, issuing stock and paying dividends are financing. The interest on a loan, though, is operating under U.S. GAAP.',
            },
            { do: 'Tick the ending cash against the bank', see: 'Beatrix checks the record’s closing cash against the bank’s own statement. They match to the penny. “Now,” she says, “I can believe this number.”' },
          ],
          record: 'Write the three sections of a cash flow statement, with one example of each from your own money.',
          after: 'Sorting is most of reading a cash flow statement. Watch operating cash above all. It shows whether the business itself brings money in.',
        },
      },
      { say: 'Here’s a puzzle. Net income was $4,495, but operating cash only $2,400. Where did the difference go? It’s all timing.' },
      { say: 'The wedding’s $1,000 isn’t collected. $1,600 of rent is paid ahead. $400 of flour sits on the shelf. All cash out, or not yet in.' },
      { say: 'The other way: $75 of depreciation and $830 of unpaid bills cut income but used no cash. Add it all up and you get exactly $2,400.' },
      {
        say: 'And that’s how the three statements connect. Copy this one twice.',
        board: {
          title: 'How the three statements connect',
          lines: [
            'Income statement → net income',
            'Net income − dividends → retained earnings',
            'Retained earnings → equity on the balance sheet',
            'Cash flow statement’s ending cash = balance sheet cash',
            'Same transactions, three views: profit, position, cash',
          ],
        },
      },
      {
        solve: {
          title: 'Reading a stranger’s cash flow',
          prompt: 'A coffee cart starts the year with $6,000 in cash. Its statement of cash flows shows: net cash from operating $18,000; investing −$25,000 (a new espresso machine); financing +$10,000 (a bank loan). What cash will its year-end balance sheet show?',
          answer: 9000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add the three sections together to get the year’s change in cash.',
            '18,000 − 25,000 + 10,000 = +3,000. Add that to the cash it started with.',
          ],
          solution: 'Change in cash: 18,000 − 25,000 + 10,000 = $3,000. Ending cash: 6,000 + 3,000 = $9,000. That must be the cash on its balance sheet.',
          after: 'Right. And notice the cart’s own business brought in $18,000; the loan helped pay for the machine. That’s a healthy story.',
        },
      },
      {
        check: {
          ask: 'A company reports net income of $80,000, but net cash from operating activities of only $20,000. What could explain it?',
          replies: [
            'Customers bought on credit and haven’t paid yet',
            'It bought a new building for cash',
            'It paid its owners a large dividend',
            'It repaid a large bank loan',
          ],
          right: 0,
          why: 'Sales on credit count in net income now, but bring cash only when collected. A building is investing; dividends and loan repayments are financing. None touch operating cash.',
        },
      },
      { pause: 'Any questions on the balance sheet, the cash flow statement, or how they tie together?' },
      {
        explain: {
          ask: 'Explain how Rye & Rise’s June net income ends up on its balance sheet, and why its cash isn’t the same number.',
          look: ['net income', 'retained earnings', 'equity', 'dividends', 'cash', 'receivable'],
          model: 'Net income of $4,495, less the $500 dividend, becomes retained earnings of $3,995, which is part of equity on the balance sheet. Cash is different because of timing: the wedding wasn’t collected, rent and flour were paid ahead, and some expenses weren’t paid yet.',
        },
      },
      { say: 'Every public U.S. company files these three statements in its annual report, the 10-K. They’re free to read on the SEC’s website, EDGAR.' },
      { say: 'You started with a bakery’s first day. Now you can read the books of a company of any size. Go read one. It’s a story.' },
    ],
    recap: [
      'The balance sheet shows one day: assets = liabilities + equity, current items first.',
      'The cash flow statement sorts real cash into operating, investing and financing.',
      'Net income less dividends flows into retained earnings, which is part of equity.',
      'Ending cash on the cash flow statement equals cash on the balance sheet.',
    ],
    words: [
      { term: 'balance sheet', means: 'The statement of a company’s assets, liabilities and equity on one date.' },
      { term: 'current assets', means: 'Cash and assets expected to become cash or be used up within a year.' },
      { term: 'current liabilities', means: 'Debts due within a year, like accounts payable and wages payable.' },
      { term: 'current ratio', means: 'Current assets ÷ current liabilities. Below 1 can mean trouble paying near-term bills.' },
      { term: 'statement of cash flows', means: 'The statement of where a company’s cash came from and went during a period.' },
      { term: 'operating activities', means: 'Cash flows from the daily business: customers, employees, suppliers, interest and taxes.' },
      { term: 'investing activities', means: 'Cash spent on or received from long-term assets like equipment, buildings and investments.' },
      { term: 'financing activities', means: 'Cash from or to owners and lenders: issuing stock, borrowing, repaying loans, paying dividends.' },
    ],
    homework: {
      deed: 'Find the three statements in a real company’s 10-K',
      how: 'Pick a company you know. Search for it on SEC EDGAR, or its “Investor Relations” page, and open its latest annual report (10-K). Find the balance sheet: write total assets, total liabilities and equity, and check that they balance. Find the income statement’s net income, and the cash flow statement’s three section totals. One sentence: what story do they tell?',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A food truck has assets of $60,000 and liabilities of $35,000. What is the owners’ equity?',
    replies: ['$95,000', '$60,000', '$25,000', '$35,000'],
    right: 2,
    why: 'Assets = Liabilities + Equity, so Equity = Assets − Liabilities = 60,000 − 35,000 = $25,000.',
  },
  {
    ask: 'Which of these accounts is increased by a credit?',
    replies: ['Unearned Revenue', 'Rent Expense', 'Accounts Receivable', 'Dividends'],
    right: 0,
    why: 'Unearned Revenue is a liability, and liabilities grow with credits. Expenses, assets and dividends all grow with debits.',
  },
  {
    ask: 'A gym collects $600 cash today for six months of memberships that start next month. What is today’s entry?',
    replies: [
      'Debit Cash 600; credit Membership Revenue 600',
      'Debit Unearned Revenue 600; credit Cash 600',
      'No entry until the memberships begin',
      'Debit Cash 600; credit Unearned Revenue 600',
    ],
    right: 3,
    why: 'The cash is in, but nothing is earned yet: the gym owes six months of service. That’s a liability, Unearned Revenue. It becomes revenue month by month.',
  },
  {
    ask: 'A trial balance shows debits of $15,363 and credits of $15,300. What kind of error should you look for first?',
    replies: [
      'An amount posted on the wrong side',
      'Two digits swapped, such as 18 written for 81',
      'A whole transaction left out',
      'An amount posted to the wrong account',
    ],
    right: 1,
    why: 'The gap, 63, divides evenly by 9, the mark of swapped digits. A wrong-side posting leaves twice an amount, an even gap; an omission or a wrong account leaves no gap at all.',
  },
  {
    ask: 'A company buys a $24,000 van expected to last 5 years, with no value at the end. Using straight-line depreciation, what is one month’s expense?',
    replies: ['$4,800', '$400', '$2,000', '$200'],
    right: 1,
    why: '24,000 ÷ 5 years = $4,800 a year. One month is 4,800 ÷ 12 = $400: debit Depreciation Expense, credit Accumulated Depreciation.',
  },
  {
    ask: 'Employees earn $2,000 in the last week of March and are paid on April 4. How does this show on the March statements?',
    replies: [
      'As March wages expense, with $2,000 of wages payable',
      'As April’s expense, recorded when paid',
      'As a prepaid expense',
      'Not at all, since no cash moved in March',
    ],
    right: 0,
    why: 'Under accrual accounting the expense belongs to the period it was incurred, March. Since it isn’t paid yet, a liability, Wages Payable, is recorded too.',
  },
  {
    ask: 'For the year: revenue $90,000, wages $40,000, rent $12,000, depreciation $5,000 and dividends paid $10,000. What is net income?',
    replies: ['$23,000', '$28,000', '$38,000', '$33,000'],
    right: 3,
    why: '90,000 − 40,000 − 12,000 − 5,000 = $33,000. Dividends are not an expense, so they don’t reduce net income; they reduce retained earnings.',
  },
  {
    ask: 'Retained earnings were $40,000 on January 1. For the year, net income was $25,000 and dividends were $10,000. What are retained earnings on December 31?',
    replies: ['$65,000', '$50,000', '$55,000', '$75,000'],
    right: 2,
    why: 'Beginning + net income − dividends: 40,000 + 25,000 − 10,000 = $55,000. That figure then appears in equity on the balance sheet.',
  },
  {
    ask: 'On the statement of cash flows, where does a company show the cash dividends it paid to its stockholders?',
    replies: [
      'Operating activities',
      'Investing activities',
      'Nowhere, since dividends are not an expense',
      'Financing activities',
    ],
    right: 3,
    why: 'Paying owners is financing, along with issuing stock and borrowing or repaying loans. Dividends aren’t an expense, but they are real cash out.',
  },
  {
    ask: 'A clothing store reports net income of $120,000 but net cash from operating activities of $45,000. Which is the likeliest reason?',
    replies: [
      'It bought new shelving with cash',
      'Its accounts receivable grew: customers owe it more',
      'It repaid part of its bank loan',
      'It recorded a large depreciation expense',
    ],
    right: 1,
    why: 'Credit sales raise net income but bring no cash until collected. Shelving is investing and loan repayment is financing. Depreciation cuts income but not cash, pushing the other way.',
  },
];
