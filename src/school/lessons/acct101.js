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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acct101-5',
    title: 'Journal entries on a messier month',
    minutes: 14,
    goals: [
      'Record credit sales, collections, bill payments and payroll correctly',
      'Tell a collection of cash apart from earning revenue',
      'Post entries to ledger accounts and find each running balance',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the pieces. This unit is practice, on messier material, until you’re sure. Today: July at Rye & Rise.',
        board: {
          title: 'ACCT 101 · Practice: July',
          lines: [
            'June is closed. July is a month of real mess.',
            'Credit sales, collections, bills, payday, dividends',
            'One habit: three questions before every entry',
            'Then post to the ledger and read the balances',
          ],
        },
      },
      {
        say: 'Here is the habit. Before any entry, ask three questions, in this order. It works on a $5 sale or a $5 million one.',
        board: {
          title: 'Three questions',
          lines: [
            '1. Which accounts changed?',
            '2. What kind is each: asset, debt, equity, revenue, expense?',
            '3. Did each go up or down, so debit or credit?',
            'Then check: debits = credits',
          ],
        },
      },
      { say: 'July 1: Rye & Rise delivers $1,500 of cakes to a caterer, who will pay in 30 days. The cake is delivered, so the revenue is earned today.' },
      {
        say: 'You don’t have the cash, but you do have a promise to pay: Accounts Receivable, an asset. It goes up, so it’s a debit. Revenue is a credit.',
        board: {
          title: 'July 1 · Sale on account',
          code: 'Accounts Receivable      1,500\n  Sales Revenue                  1,500\n\nAsset up: debit. Revenue up: credit.',
        },
      },
      { say: 'July 3: the wedding customer from June finally pays the $1,000 bill. Careful here. That is not new revenue. You booked it in June.' },
      {
        say: 'Cash goes up, a debit. The receivable goes down, a credit. One asset swapped for another, so the equation doesn’t move.',
        board: {
          title: 'July 3 · Collection',
          code: 'Cash                     1,000\n  Accounts Receivable            1,000\n\nNo revenue. It was recorded in June.',
        },
      },
      {
        check: {
          ask: 'On July 25 the caterer pays the $1,500 owed for the July 1 cakes. What is the entry?',
          replies: [
            'Debit Sales Revenue 1,500; credit Cash 1,500',
            'Debit Cash 1,500; credit Sales Revenue 1,500',
            'Debit Accounts Receivable 1,500; credit Cash 1,500',
            'Debit Cash 1,500; credit Accounts Receivable 1,500',
          ],
          right: 3,
          why: 'The cake was already counted as revenue on July 1. Now cash rises, a debit, and the receivable is cleared, a credit. Crediting revenue again would count the same sale twice.',
        },
      },
      { say: 'July 10 is payday: you pay the bakers $1,100 by check. But $300 of that was earned in June, and you already booked it as Wages Payable.' },
      {
        say: 'So the entry has three lines, not two. Debit the old liability to clear it. Debit this month’s expense. Credit cash for the total.',
        board: {
          title: 'July 10 · Payday',
          code: 'Wages Payable              300\nWages Expense              800\n  Cash                         1,100\n\nJune’s $300 was expensed in June.\nJuly bears only $800.',
        },
      },
      { say: 'Why split it? If you debited all $1,100 to expense, June’s wages would be counted twice. July’s profit would look $300 too small.' },
      { say: 'July 15: $2,000 in cash sales. Debit Cash, credit Sales Revenue. July 20: a $400 dividend to the owners. Debit Dividends, credit Cash.' },
      {
        check: {
          ask: 'July 6: Rye & Rise buys $900 of flour from the mill and will pay next month. Which entry is right?',
          replies: [
            'Debit Supplies 900; credit Accounts Payable 900',
            'Debit Supplies Expense 900; credit Cash 900',
            'Debit Accounts Payable 900; credit Supplies 900',
            'Debit Cash 900; credit Accounts Payable 900',
          ],
          right: 0,
          why: 'The flour is an asset until it’s used, so Supplies goes up. You owe the mill, so Accounts Payable goes up too. No cash moved yet.',
        },
      },
      { say: 'Now the ledger. Each entry gets posted to the accounts it touched, and every account keeps a running balance. Let’s do it by hand.' },
      {
        lab: {
          title: 'Posting to the great ledgers',
          at: 1,
          intro: 'Come over to the great ledgers. I’ve opened the pages for Accounts Receivable and Accounts Payable. June 30’s balances are written at the top.',
          steps: [
            { do: 'Read the opening balances', see: 'Accounts Receivable begins at $1,000, the wedding. Accounts Payable begins at $500, the mill. Both are June 30’s closing numbers.' },
            { do: 'Post July 1 and July 3 to Receivable', see: 'July 1 adds a debit of 1,500. July 3 adds a credit of 1,000. The running balance column shows 2,500, then 1,500.' },
            {
              do: 'Read the Receivable balance',
              ask: 'What does Accounts Receivable say after July 3?',
              replies: ['$1,000', '$2,500', '$1,500', '$500'],
              right: 2,
              why: 'Start at 1,000. Add the July 1 sale, 1,500, for 2,500. Subtract the July 3 collection, 1,000. The caterer’s 1,500 is all that’s still owed.',
            },
            { do: 'Post July 5 and July 6 to Payable', see: 'July 5, Rye & Rise pays the mill’s $500: a debit that clears the page. July 6 adds the $900 flour bill as a credit.' },
            {
              do: 'Read the Payable balance',
              ask: 'What does Accounts Payable say after July 6?',
              replies: ['$900', '$1,400', '$500', '$0'],
              right: 0,
              why: 'The opening 500 was paid and cleared, leaving zero. The new bill of 900 is all that Rye & Rise owes the mill.',
            },
          ],
          record: 'In your own words: what does the balance of Accounts Receivable tell the owner?',
          after: 'Posting is just copying with care. The balance column is what lets you answer “who owes us?” in one glance.',
        },
      },
      { pause: 'Any questions about payday’s three-line entry, or about posting? Ask now, before you do one on your own.' },
      {
        solve: {
          title: 'What July’s wages cost',
          prompt: 'On July 10 Rye & Rise pays the bakers $1,100. Of that, $300 was earned in June and booked then as Wages Payable. How much Wages Expense goes on July’s books for this payday?',
          answer: 800,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Some of this payday only pays off a debt the company already recorded.',
            'Total paid, minus what June already took as expense.',
          ],
          solution: 'Paid 1,100. June’s 300 was already expensed in June and sits in Wages Payable. July’s expense is 1,100 − 300 = $800.',
          after: 'Yes. The cash is $1,100 but the July expense is $800. That gap is accrual accounting at work.',
        },
      },
      {
        solve: {
          title: 'July’s cash, line by line',
          prompt: 'Cash items in July: collected $1,000 from the wedding; paid the mill $500; paid wages $1,100; cash sales $2,000; paid a $400 dividend. By how much did cash change in these five items? Use a minus sign if it fell.',
          answer: 1000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Money in: add. Money out: subtract. Take care to count all five.',
            'In: 1,000 + 2,000. Out: 500 + 1,100 + 400.',
          ],
          solution: 'In: 1,000 + 2,000 = 3,000. Out: 500 + 1,100 + 400 = 2,000. Net change: +$1,000.',
          after: 'Right. Notice the sale on account and the flour bill aren’t in it. They moved no cash yet.',
        },
      },
      { say: 'One check on your own work: after each entry, add the debits and the credits. If they differ, the entry is wrong, however it looks.' },
      {
        note: {
          prompt: 'Write the entry for a customer paying a bill from last month, and say in one line why it records no revenue.',
          example: 'Debit Cash, credit Accounts Receivable. The revenue was recorded when the work was done, so counting it now would be double.',
        },
      },
      { say: 'Next time we hunt for errors. Real books have them, and finding them is a skill you can practice.' },
    ],
    recap: [
      'Ask three questions before every entry: which accounts, what kind, up or down.',
      'A collection of cash from a customer debits Cash and credits Receivable. It is not new revenue.',
      'A payday that clears an accrued liability debits Wages Payable and Wages Expense.',
      'Post to ledger accounts to keep a running balance, and check debits equal credits on every entry.',
    ],
    words: [
      { term: 'sale on account', means: 'A sale made on credit. The revenue is earned now; the cash comes later.' },
      { term: 'collection', means: 'Cash received from a customer for a bill already recorded. It reduces Accounts Receivable.' },
      { term: 'posting', means: 'Copying each journal entry’s amounts to the ledger accounts it touched.' },
      { term: 'running balance', means: 'The balance of a ledger account after each entry, so you can read it any time.' },
      { term: 'dividend', means: 'A share of profit paid to the owners. It reduces equity but is not an expense.' },
    ],
    homework: {
      deed: 'Write journal entries for a week of your own money',
      how: '1. From your bank or card app, pick 8 transactions from this week: a paycheck, a bill, a purchase, a transfer to savings.\n2. For each, write its journal entry on paper or in a spreadsheet, with a debit and a credit.\n3. Add the debit column and the credit column; they must match.\n4. Circle the one that took the most thought and write why.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acct101-6',
    title: 'Hunting errors and correcting them',
    minutes: 13,
    goals: [
      'Use the size of a trial balance gap to guess what kind of error caused it',
      'Spot errors a trial balance cannot catch',
      'Write a correcting entry instead of erasing',
    ],
    steps: [
      {
        say: 'Every set of books has errors. Beginners think good accountants don’t make them. Good accountants find them fast. Today you learn how.',
        board: {
          title: 'ACCT 101 · Finding Errors',
          lines: [
            'The gap tells a story: how big, how divisible',
            'Errors a trial balance cannot see',
            'Never erase: write a correcting entry',
            'A routine for checking your own work',
          ],
        },
      },
      { say: 'The trial balance is the first test. If debits and credits don’t match, there’s an error, and the size of the gap is your clue.' },
      {
        say: 'Learn these four patterns. Each one leaves a different fingerprint on the gap.',
        board: {
          title: 'Reading the gap',
          lines: [
            'Gap = one whole amount: one side of an entry left out',
            'Gap = twice an amount: an amount posted to the wrong side',
            'Gap divisible by 9: two digits swapped (81 for 18)',
            'No gap at all: this test can’t help you',
          ],
        },
      },
      { say: 'Suppose debits total $31,450 and credits total $31,000. The gap is $450. Look for a $450 amount posted on one side only.' },
      { say: 'Now suppose a $450 payment was debited to Cash when it should have been credited. Debits are 450 too high and credits 450 too low. The gap is 900.' },
      {
        check: {
          ask: 'A trial balance shows debits of $12,455 and credits of $12,000. The gap is $455. Which is the best first guess?',
          replies: [
            'A $455 amount was posted on one side only',
            'A $455 amount was posted on the wrong side',
            'Two digits were swapped in an amount',
            'A whole transaction was left out of the books',
          ],
          right: 0,
          why: 'A gap of one whole figure, 455, points to half an entry: one side posted without its partner. A wrong-side posting would leave twice 455, or 910, and 455 isn’t divisible by nine.',
        },
      },
      { say: 'Swapped digits: you write 54 where the receipt says 45. The difference is 9. Any swap of two neighboring digits differs by a multiple of nine.' },
      { say: 'So a gap of 27 or 90 or 360 makes you suspect a swap. It’s only a clue, not a proof. Still, it tells you where to look first.' },
      {
        say: 'Here’s what a trial balance cannot catch. Debits can equal credits and the books can still be wrong. These are the dangerous ones.',
        board: {
          title: 'Errors balance can’t see',
          lines: [
            'A whole transaction left out (both sides)',
            'The right amount to the wrong account',
            'A wrong amount on both sides, equally',
            'Two errors that cancel each other',
          ],
        },
      },
      {
        solve: {
          title: 'A payment on the wrong side',
          prompt: 'A $275 rent payment was recorded correctly as a debit to Rent Expense. But the clerk also debited Cash $275 instead of crediting it. By how much do total debits now exceed total credits?',
          answer: 550,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'The debit side is right by 275 for rent. Then the cash line adds 275 on the debit side that should have been on the credit side.',
            'A wrong-side posting moves the amount from credits to debits, so the gap is double the amount.',
          ],
          solution: 'Correct: debit 275, credit 275. Recorded: debit 275 + debit 275. Debits are 550, credits 0, so the gap is 2 × 275 = $550.',
          after: 'Right. Twice the amount. Remember it: half the gap is the figure to hunt for.',
        },
      },
      { pause: 'Questions on reading the gap, or on the errors the trial balance can’t catch?' },
      { say: 'Say you find an error already posted. Never erase it or scribble over it. Real books keep every trace, so an auditor can follow what happened.' },
      {
        say: 'Instead you write a correcting entry. It reverses the wrong part and records the right part, with a note saying why.',
        board: {
          title: 'Correcting entry',
          code: 'Mistake: $800 rent paid, debited to Supplies\n\nRent Expense               800\n  Supplies                       800\n\nNote: corrects rent posted to Supplies\non the date of the original entry',
        },
      },
      {
        check: {
          ask: 'A $600 repair bill, paid in cash, was debited to Equipment instead of Repairs Expense. What is the correcting entry?',
          replies: [
            'Debit Repairs Expense 600; credit Equipment 600',
            'Debit Equipment 600; credit Repairs Expense 600',
            'Debit Repairs Expense 600; credit Cash 600',
            'Erase the Equipment entry and start again',
          ],
          right: 0,
          why: 'The original wrongly raised an asset. Reverse it with a credit to Equipment and put the cost where it belongs: a debit to Repairs Expense. Cash was right the first time and needs no change.',
        },
      },
      {
        solve: {
          title: 'The swapped digits',
          prompt: 'A customer paid $740. The clerk posted $470 to the debit side of Cash but posted $740 to the credit side of Accounts Receivable. By how much is debits short of credits?',
          answer: 270,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Debits show 470. Credits show 740. What is the difference?',
            'It should be a multiple of 9.',
          ],
          solution: 'Credits 740 − debits 470 = $270. And 270 ÷ 9 = 30, so it divides evenly by nine, as a swap leaves it.',
          after: 'Yes. Tomas checks for nine first, every time. It’s a fast test.',
        },
      },
      { say: 'Finally, a routine for your own work. Do it every time. Sources first: does each entry have a receipt, invoice or bank line behind it?' },
      {
        say: 'Then amounts: does the entry match the document to the penny? Then accounts: is it in the right place? Last, does the total balance?',
        board: {
          title: 'The self-check',
          lines: [
            '1. Source: a document behind every entry',
            '2. Amount: matches the document exactly',
            '3. Account: right kind, right name',
            '4. Balance: debits = credits, then the trial balance',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the gap rules in your own words: what each kind of gap suggests. Then list one error a trial balance can never catch.',
          example: 'One whole amount: half an entry. Double an amount: wrong side. Divisible by nine: swapped digits. Can’t catch: right amount, wrong account.',
        },
      },
      { say: 'Next, adjusting entries on your own, with no hints from me.' },
    ],
    recap: [
      'A trial balance gap equal to one amount suggests a one-sided entry; twice an amount, a wrong-side posting.',
      'A gap divisible by nine suggests two swapped digits.',
      'A trial balance cannot catch a wrong account, a missing whole transaction or errors that cancel.',
      'Correct posted errors with a correcting entry, never an eraser, and check source, amount, account and balance.',
    ],
    words: [
      { term: 'transposition', means: 'Swapping two digits when copying a number, like 54 for 45. The difference is always divisible by nine.' },
      { term: 'correcting entry', means: 'A new entry that reverses a mistake and records the right amounts, leaving the trail visible.' },
      { term: 'one-sided entry', means: 'A debit or credit posted without its partner, so the books fall out of balance.' },
      { term: 'source document', means: 'The receipt, invoice or bank record that proves a transaction happened.' },
    ],
    homework: {
      deed: 'Plant and hunt three errors in a practice set of books',
      how: '1. Write ten simple transactions from your own life as journal entries in a spreadsheet, with a debit and credit column.\n2. Add each column and confirm they match.\n3. Now plant three errors: swap two digits in one, drop one side of another, put an amount on the wrong side of a third.\n4. Total the columns again. For each gap, write which error it points to, then find and fix it with a correcting entry.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acct101-7',
    title: 'Month-end adjustments, on your own',
    minutes: 14,
    goals: [
      'Identify which adjusting entries a month-end needs without being told',
      'Compute and record insurance, depreciation, unearned revenue and wages',
      'Judge how skipping an adjustment misstates profit',
    ],
    steps: [
      {
        say: 'In unit one I walked you through the adjustments. Today you do them without hints. It’s August 31 at Rye & Rise. What needs fixing?',
        board: {
          title: 'ACCT 101 · August Close',
          lines: [
            'Find the accounts time has changed',
            'Compute each adjustment from the facts',
            'Write the entry; check which statement it hits',
            'Judge what skipping each would do to profit',
          ],
        },
      },
      {
        say: 'Here is a checklist. Run through it at every month-end. Most small businesses need the first four.',
        board: {
          title: 'The adjustment checklist',
          lines: [
            'Prepaids: insurance, rent paid ahead',
            'Depreciation on equipment',
            'Unearned revenue now earned',
            'Wages and interest earned but not paid',
          ],
        },
      },
      { say: 'Start with insurance. On August 1 Rye & Rise paid $1,800 for six months of insurance and recorded Prepaid Insurance. One month is gone.' },
      { say: 'The sum: $1,800 over six months is $300 a month. Debit Insurance Expense 300; credit Prepaid Insurance 300. The remaining $1,500 is still an asset.' },
      { say: 'Next, equipment. In August the company bought a new mixer for $3,600 that should last five years. That’s $720 a year, so $60 a month.' },
      {
        check: {
          ask: 'Rye & Rise bought a $3,600 mixer on August 1 that lasts 5 years. After the August adjustment, what is Accumulated Depreciation on the mixer?',
          replies: [
            '$720',
            '$3,600',
            '$300',
            '$60',
          ],
          right: 3,
          why: 'Straight line: 3,600 ÷ 5 = 720 a year; ÷ 12 = $60 a month. After one month, Accumulated Depreciation is $60. The $720 is a year’s worth.',
        },
      },
      { say: 'Now unearned revenue. A café paid $900 in advance on August 1 for six weekly cake deliveries. By August 31, four were delivered.' },
      {
        say: 'Four of six deliveries are earned: 900 ÷ 6 = $150 each, so $600. The other $300 is still owed in cakes. It stays a liability.',
        board: {
          title: 'Unearned revenue',
          code: 'Aug 1:   Cash                    900\n           Unearned Revenue           900\n\nAug 31:  Unearned Revenue        600\n           Sales Revenue              600\n\n$300 of cakes still owed: stays a liability',
        },
      },
      { say: 'Last, wages. The bakers earn $200 a day in all. The last three days of August are paid on September 3: $600 earned but not yet paid.' },
      {
        say: 'Debit Wages Expense 600; credit Wages Payable 600. Accrual accounting says August used those days, so August bears the cost.',
        board: {
          title: 'August 31 · Four adjustments',
          code: 'Insurance Expense          300\n  Prepaid Insurance              300\nDepreciation Expense        60\n  Accumulated Depreciation        60\nUnearned Revenue           600\n  Sales Revenue                  600\nWages Expense              600\n  Wages Payable                  600',
        },
      },
      {
        solve: {
          title: 'The adjusted profit',
          prompt: 'Before adjustments, August’s net income looks like $5,200. Then you record: insurance used $300; mixer depreciation $60; wages owed $600; and $600 of the café’s deposit now earned as revenue. What is the adjusted net income?',
          answer: 4840,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Earned revenue raises profit. The three expenses lower it.',
            '5,200 + 600 − 300 − 60 − 600.',
          ],
          solution: '5,200 + 600 revenue = 5,800. Less expenses: 300 + 60 + 600 = 960. 5,800 − 960 = $4,840.',
          after: 'Yes. Net effect: profit falls $360 from the first look. Skipping all four would have overstated profit.',
        },
      },
      { pause: 'Questions on any of the four adjustments? Next you’ll judge what happens when one is skipped.' },
      {
        check: {
          ask: 'A company forgets to record the wages its employees earned but weren’t paid by month-end. What is wrong with its statements?',
          replies: [
            'Expenses and liabilities are understated; profit is overstated',
            'Revenue is overstated; liabilities are correct',
            'Assets are overstated and profit is understated',
            'Nothing, since no cash moved',
          ],
          right: 0,
          why: 'The expense and the liability, Wages Payable, are both missing. With expenses too low, net income is too high. The fact that no cash moved is exactly why people forget it.',
        },
      },
      { say: 'Here’s a pattern. Forgetting an expense adjustment overstates profit. Forgetting a revenue one, like unearned revenue now earned, understates it.' },
      {
        say: 'Notice the shape of every adjustment: one side an income statement account, the other a balance sheet account. Never cash. That’s your sanity check.',
        board: {
          title: 'The shape of an adjustment',
          lines: [
            'One side: revenue or expense (income statement)',
            'Other side: asset or liability (balance sheet)',
            'Never Cash: that was recorded when it moved',
            'Skip an expense: profit too high. Skip revenue: too low.',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is NOT a valid adjusting entry?',
          replies: [
            'Debit Insurance Expense; credit Prepaid Insurance',
            'Debit Cash; credit Sales Revenue',
            'Debit Unearned Revenue; credit Sales Revenue',
            'Debit Depreciation Expense; credit Accumulated Depreciation',
          ],
          right: 1,
          why: 'Adjusting entries never involve cash: the cash was recorded when it moved. Debit Cash, credit Sales Revenue is an ordinary sale, not an adjustment.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a company records depreciation when no cash leaves its bank account that month.',
          look: ['cost', 'spread', 'years', 'asset', 'expense', 'matching'],
          model: 'The cash went out when the equipment was bought. Depreciation spreads that cost across the years the equipment helps earn revenue, so each month carries its fair share of the expense, and no new cash moves.',
        },
      },
      { say: 'Next unit, we leave the classroom. You’ll see how people do this work for pay: first, a month of books for a small client.' },
    ],
    recap: [
      'Run a checklist every month-end: prepaids, depreciation, unearned revenue, accrued wages and interest.',
      'Compute each adjustment from the facts: cost ÷ months, deposit × share delivered, days earned × daily pay.',
      'Adjusting entries touch an income statement account and a balance sheet account, never cash.',
      'Forgetting an expense adjustment overstates profit; forgetting a revenue one understates it.',
    ],
    words: [
      { term: 'accumulated depreciation', means: 'The total depreciation recorded so far on an asset. A contra-asset account that offsets the asset’s cost.' },
      { term: 'straight-line', means: 'Depreciation that charges the same amount each period: cost ÷ useful life.' },
      { term: 'adjustment checklist', means: 'A list of recurring month-end items to review, so no needed adjusting entry is forgotten.' },
      { term: 'overstated', means: 'Reported higher than the truth. Skipping an expense adjustment overstates profit.' },
    ],
    homework: {
      deed: 'Make a month-end checklist for your own life, with amounts',
      how: '1. List every cost you pay in advance (a phone plan, insurance, a gym year, a subscription) and when it was paid.\n2. For each, compute how much is used up per month and how much is still prepaid.\n3. List anything you used but haven’t paid, like a bill that arrives next week.\n4. Write the adjusting entry for each line and save the page.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acct101-8',
    title: 'Building statements from a trial balance',
    minutes: 14,
    goals: [
      'Build all three statements from an adjusted trial balance',
      'Tie the statements to each other to prove they are right',
      'Compute profit margin and debt ratio and say what they mean',
    ],
    steps: [
      {
        say: 'You’ve practiced the pieces. Now the whole job: take an adjusted trial balance and build the statements from it, then prove they’re right.',
        board: {
          title: 'ACCT 101 · Trial Balance to Statements',
          lines: [
            'A new company: Birch Lane Bike Repair',
            'Income statement first, then retained earnings',
            'Then the balance sheet',
            'Then ties and two ratios',
          ],
        },
      },
      { say: 'Meet Birch Lane Bike Repair, a corporation in its second year. Here’s its adjusted trial balance at year-end, with every adjustment already posted.' },
      {
        say: 'Each account’s balance sits on its natural side. Add each column. They should match. Here they are.',
        board: {
          title: 'Birch Lane · Adjusted trial balance',
          code: '                         Debit    Credit\nCash                     7,000\nAccounts receivable      2,000\nSupplies                   500\nEquipment                6,000\nAccum. depreciation                100\nAccounts payable                   900\nNotes payable                    4,000\nCommon stock                     8,000\nRetained earnings, start         2,000\nDividends                1,000\nService revenue                  6,200',
        },
      },
      {
        say: 'The expenses are wages 3,000, rent 1,200, supplies 400 and depreciation 100. Debits total 21,200 and credits 21,200. It balances.',
        board: {
          title: 'The sorting rule',
          lines: [
            'Revenue and expense accounts → income statement',
            'Dividends and starting retained earnings → retained earnings',
            'Everything else → balance sheet',
            'Each account goes in exactly one place',
          ],
        },
      },
      { say: 'Step one, the income statement. Revenue of 6,200 less expenses of 4,700. Wages 3,000 plus rent 1,200 plus supplies 400 plus depreciation 100.' },
      {
        solve: {
          title: 'Birch Lane’s net income',
          prompt: 'Service revenue is $6,200. Expenses are wages $3,000, rent $1,200, supplies $400 and depreciation $100. The $1,000 dividend is not an expense. What is net income?',
          answer: 1500,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add the four expenses first. Leave the dividend out.',
            '3,000 + 1,200 + 400 + 100 = 4,700. Revenue minus that.',
          ],
          solution: 'Expenses: 3,000 + 1,200 + 400 + 100 = 4,700. Net income: 6,200 − 4,700 = $1,500.',
          after: 'Good. Now net income carries into retained earnings.',
        },
      },
      { say: 'Step two: retained earnings. It began the year at 2,000. Add net income of 1,500. Subtract the dividend of 1,000. That leaves 2,500.' },
      { say: 'Step three, the balance sheet. Assets: cash 7,000, receivable 2,000, supplies 500, equipment 6,000 less 100 of depreciation. That’s 15,400.' },
      {
        say: 'Liabilities: payable 900 and notes 4,000, so 4,900. Equity: stock 8,000 plus retained earnings 2,500, so 10,500. 4,900 plus 10,500 is 15,400.',
        board: {
          title: 'Birch Lane · Balance sheet',
          code: 'Total assets                    15,400\n\nAccounts payable                   900\nNotes payable                    4,000\n  Total liabilities              4,900\nCommon stock                     8,000\nRetained earnings                2,500\n  Total equity                  10,500\nTotal liabilities and equity    15,400',
        },
      },
      {
        check: {
          ask: 'Your balance sheet shows assets of $15,400 but liabilities plus equity of $16,400. What is the most likely cause?',
          replies: [
            'Revenue was counted twice on the income statement',
            'The dividend was left out when rolling retained earnings forward',
            'Accounts receivable should be removed from assets',
            'The dividend should have been counted as an expense',
          ],
          right: 1,
          why: 'Equity is too big by exactly $1,000, the dividend. Retained earnings 2,000 + 1,500 = 3,500 without it, instead of 2,500. Always subtract dividends when you roll retained earnings forward.',
        },
      },
      { pause: 'Questions so far? Next, the ties and two ratios.' },
      {
        say: 'Now prove it. A statement that balances can still be wrong, so run the ties. These checks catch most mistakes before a client ever sees them.',
        board: {
          title: 'Four tie-outs',
          lines: [
            'Total assets = total liabilities + equity',
            'Net income on income statement = in retained earnings',
            'Ending cash = bank balance, after reconciling',
            'Trial balance debits = credits before you begin',
          ],
        },
      },
      { say: 'Ratios turn numbers into meaning. The profit margin is net income divided by revenue: how many cents of each sales dollar are kept.' },
      { say: 'Birch Lane: 1,500 ÷ 6,200 is about 0.242. Roughly 24 cents of profit from each dollar of sales. Better than many shops.' },
      {
        solve: {
          title: 'Birch Lane’s debt ratio',
          prompt: 'The debt ratio is total liabilities divided by total assets. Birch Lane has liabilities of $4,900 and assets of $15,400. What percent of its assets are financed by debt? Round to one decimal.',
          answer: 31.8,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Divide liabilities by assets, then multiply by 100.',
            '4,900 ÷ 15,400 is about 0.318.',
          ],
          solution: '4,900 ÷ 15,400 = 0.3182, so about 31.8%. The rest, 68.2%, belongs to the owners.',
          after: 'Yes. About a third of Birch Lane is borrowed. Lenders look at this number closely.',
        },
      },
      {
        check: {
          ask: 'A shop earns $2,000 of net income on $50,000 of revenue. What is its profit margin?',
          replies: ['40%', '4%', '25%', '2%'],
          right: 1,
          why: '2,000 ÷ 50,000 = 0.04, which is 4%. Margins vary by trade: a grocer keeps pennies on the dollar, a software firm far more.',
        },
      },
      {
        note: {
          prompt: 'Write the order for building statements from a trial balance, and the four tie-outs you would run before handing them to anyone.',
          example: 'Income statement, retained earnings, balance sheet. Ties: assets = liabilities + equity, net income matches, cash matches the bank once reconciled, trial balance balanced.',
        },
      },
      { say: 'That’s unit two. Next unit, you go to work: how a bookkeeper handles a real client’s month.' },
    ],
    recap: [
      'Build in order: income statement, retained earnings, balance sheet, each account in exactly one place.',
      'Retained earnings: starting balance + net income − dividends.',
      'Run tie-outs: balance, net income, cash to the bank, trial balance.',
      'Profit margin = net income ÷ revenue; debt ratio = liabilities ÷ assets.',
    ],
    words: [
      { term: 'adjusted trial balance', means: 'A trial balance listed after all adjusting entries are posted; the source for the statements.' },
      { term: 'tie-out', means: 'A check that two figures that must agree, like ending cash and the bank balance, really do.' },
      { term: 'profit margin', means: 'Net income divided by revenue. How much of each sales dollar is kept as profit.' },
      { term: 'debt ratio', means: 'Total liabilities divided by total assets. The share of a company financed by borrowing.' },
    ],
    homework: {
      deed: 'Build three statements for a made-up one-person business',
      how: '1. Invent a small business (lawn care, tutoring, baking) with about 12 transactions: starting cash, some sales, a few costs, one loan.\n2. Record them, post to accounts and write the trial balance.\n3. Build the income statement and balance sheet.\n4. Run the four tie-outs, write down the profit margin and debt ratio, and save the pages.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acct101-9',
    title: 'A month of books for a small client',
    minutes: 14,
    goals: [
      'Sort a client’s bank lines into the right accounts, business or personal',
      'Run a month-end checklist so nothing is forgotten',
      'Tell a client the month in a short, plain email',
    ],
    steps: [
      {
        say: 'Unit three leaves the classroom. You are now a part-time bookkeeper. Your client is Dana, who runs Tidy Tails, a dog-grooming shop.',
        board: {
          title: 'ACCT 101 · On the Job',
          lines: [
            'Client: Dana, owner of Tidy Tails (a sole proprietor)',
            'She hands you: a bank file, a card file, a shoebox',
            'Your job: records, month-end check, a short report',
            'Today: October’s books',
          ],
        },
      },
      { say: 'First, what a bookkeeper is. You record the transactions, keep the records tidy and report the numbers. An accountant or CPA advises and files taxes.' },
      {
        say: 'Dana could use a spreadsheet, like Excel or Google Sheets. Many shops use software such as QuickBooks or Xero. The ideas are identical.',
        board: {
          title: 'Tools and papers',
          lines: [
            'Spreadsheet or software: QuickBooks, Xero, Excel, Sheets',
            'Bank and credit card statements, downloaded',
            'Receipts and invoices: the source documents',
            'A chart of accounts: the list of account names',
          ],
        },
      },
      { say: 'The chart of accounts is the menu of accounts you may use. Keep it short. Twenty or thirty accounts is plenty for a shop like Dana’s.' },
      {
        say: 'Here is part of hers. Every bank line must land on exactly one of these.',
        board: {
          title: 'Tidy Tails · Chart of accounts',
          code: 'ASSETS       Checking · Equipment\nLIABILITIES  Card payable · Sales tax payable\nEQUITY       Owner’s capital · Owner’s draw\nREVENUE      Grooming sales · Retail sales\nEXPENSES     Supplies · Rent · Utilities · Wages\n             Insurance · Advertising · Bank fees',
        },
      },
      { say: 'Dana is a sole proprietor, not a corporation. So the owner’s equity has Owner’s capital, and what she takes out is an owner’s draw, not a dividend.' },
      { say: 'Now categorize. For each bank line, ask: is this the business’s money or Dana’s own? Then: is it an expense, an asset or something else?' },
      {
        lab: {
          title: 'Sorting Dana’s bank lines',
          at: 1,
          intro: 'Come over to the great ledgers. Here is Dana’s bank file for October, printed. Let’s put each line in its right account.',
          steps: [
            { do: 'Run your finger down the bank file', see: 'Forty-one lines. Deposits from customers, card payments, rent, a few odd ones. Most are routine. Five need thought.' },
            {
              do: 'Sort “Pet Supply Wholesale, $54”',
              ask: 'Shampoo and brush refills. Which account?',
              replies: ['Equipment', 'Supplies', 'Owner’s draw', 'Advertising'],
              right: 1,
              why: 'Shampoo is used up within weeks, so it is a Supplies expense. It is not worth carrying as an asset.',
            },
            {
              do: 'Sort “Grooming Depot, $1,200”',
              ask: 'A commercial dryer the shop will use for years. Which account?',
              replies: ['Supplies', 'Repairs', 'Equipment', 'Rent'],
              right: 2,
              why: 'A dryer lasts years, so it is an asset: Equipment, depreciated over time. Your accountant sets the dollar line between a small expense and an asset.',
            },
            {
              do: 'Sort “Fresh Market, $86” on the business card',
              ask: 'Groceries for Dana’s home. How do you record it?',
              replies: ['Supplies', 'Owner’s draw', 'Wages', 'Advertising'],
              right: 1,
              why: 'Personal spending on a business card is not a business expense. Record it as Owner’s draw: money Dana took out. It does not lower profit.',
            },
            { do: 'Flag the line you cannot place', see: 'One $140 debit says only “CHECK #1042”. You can’t tell what it was. You put it in a holding account and write down a question for Dana.' },
          ],
          record: 'In your own words: why is a personal purchase on a business card not an expense?',
          after: 'Good. Don’t guess when you can ask. A question costs a minute, and a wrong guess can cost the client at tax time.',
        },
      },
      { say: 'That held account is worth a rule. Use a “suspense” or “uncategorized” account, but never leave a balance in it at month-end. Ask, then move it.' },
      {
        say: 'After categorizing, run the month-end checklist. Do it in the same order every month so nothing is missed.',
        board: {
          title: 'Month-end checklist',
          lines: [
            '1. Every bank and card line categorized',
            '2. Bank reconciled to the statement',
            '3. Unpaid bills and unpaid customers recorded',
            '4. Adjustments: prepaids, depreciation, payroll owed',
            '5. Statements printed and read, then sent',
          ],
        },
      },
      { say: 'Keep every receipt, scanned or filed by month. In the U.S., the IRS generally wants records kept at least three years. Ask your client’s tax pro.' },
      { say: 'And keep it private. A client’s numbers are theirs. You don’t share them or talk about them outside the work.' },
      {
        check: {
          ask: 'Dana pays $2,400 for a year of liability insurance on October 1 and you record it as Prepaid Insurance. By October 31, what should the books show?',
          replies: [
            'Insurance expense of $2,400 for October',
            'An adjustment moving $200 from Prepaid Insurance to expense',
            'No entry until the year is over',
            'An adjustment moving $2,400 to expense',
          ],
          right: 1,
          why: 'Two thousand four hundred over twelve months is $200 a month. If she paid it up front, it began as Prepaid Insurance, and one month, $200, becomes expense.',
        },
      },
      { pause: 'Any questions about sorting lines or the checklist? Then you’ll write Dana her monthly note.' },
      { say: 'The report is the step clients remember. Dana is busy. She wants three things: how did we do, how much cash, and what do you need from me.' },
      {
        say: 'So write the email like that: results first, in dollars, then cash, then your question. No jargon. Avoid debits, credits and accrual.',
        board: {
          title: 'The monthly note',
          lines: [
            'Open with the result: revenue, costs, profit',
            'Then the cash in the bank on the last day',
            'Then one clear question or request',
            'Plain words, short, friendly, a clear next step',
          ],
        },
      },
      {
        code: {
          title: 'Write Dana’s October email',
          kind: 'write',
          prompt: 'October for Tidy Tails: revenue $9,400, expenses $7,150, so profit $2,250. Cash at the bank on October 31: $6,300. One open question: a $140 debit, check #1042. Write Dana a short, friendly email (60 to 140 words).',
          starter: 'Hi Dana, October is done. The numbers are attached. Thanks.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'States the profit', uses: '2,250' },
            { name: 'States the cash balance', uses: '6,300' },
            { name: 'Asks about check #1042', uses: '1042' },
            { name: 'Includes a question mark', uses: '\\?' },
            { name: 'Avoids accounting jargon', lacks: 'debit|credit|accrual|journal', flags: 'i' },
          ],
          hints: [
            'Lead with the result: revenue, expenses and profit, in dollars.',
            'Then give the cash in the bank, then ask what check #1042 was for. End with a friendly line.',
          ],
          solution: 'Hi Dana, October is done. Tidy Tails brought in $9,400 and spent $7,150, so profit for the month was $2,250. That is a solid month. On October 31 there was $6,300 in the bank. I have one question: what was check #1042 for $140? I can’t tell from the bank file, and I’d like to file it correctly before I close the books. Reply when you have a minute and I’ll finish up. Thanks, and I’m glad the shop is busy.',
          review: 'Look for results in dollars first, then cash, then one clear question; plain words and a friendly, short tone.',
          after: 'That is the note a client reads. Results, cash, one question. Dana will thank you.',
        },
      },
      {
        check: {
          ask: 'A client’s card shows a $60 charge at a pizza place. You don’t know if it was a client lunch or a family dinner. What do you do?',
          replies: [
            'Record it as a meals expense; most are business',
            'Record it as Owner’s draw to be safe',
            'Leave it uncategorized and ask the client',
            'Leave it out of the books',
          ],
          right: 2,
          why: 'Ask. A business meal can be an expense, a family dinner is a draw, and the books should show which. Guessing either way risks a wrong record, and leaving it out is worse.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the month-end checklist in your own words, and the one thing you do when you cannot place a bank line.',
          example: 'Categorize all lines, reconcile the bank, record unpaid bills, adjust, report. When I can’t place a line I hold it and ask the client.',
        },
      },
      { say: 'Next, one of the most important checks in all of bookkeeping: reconciling the books to the bank.' },
    ],
    recap: [
      'A bookkeeper records, keeps the records and reports; the chart of accounts is the short menu of accounts.',
      'Ask of each line: business or personal, and expense, asset or something else. Personal spending is an owner’s draw.',
      'Run the same month-end checklist every month, and clear the uncategorized account by asking.',
      'Report results first, then cash, then one clear question, in plain words.',
    ],
    words: [
      { term: 'bookkeeper', means: 'A person who records a business’s transactions, keeps its records and prepares its reports.' },
      { term: 'chart of accounts', means: 'The list of account names a business uses to sort its transactions.' },
      { term: 'owner’s draw', means: 'Money a sole proprietor takes out of the business for personal use. Not an expense.' },
      { term: 'source document', means: 'A receipt, invoice or bank record that proves a transaction.' },
      { term: 'suspense account', means: 'A holding account for a transaction you can’t yet place. Clear it before closing the month.' },
    ],
    homework: {
      deed: 'Categorize a month of your own bank lines like a bookkeeper',
      how: '1. Download last month’s bank or card transactions as a spreadsheet (most banks offer CSV).\n2. Add a column “Account” and give each line a name from a short chart you invent: Rent, Food, Transport, Fun, Savings, Other.\n3. Add a “Why” note on every line that took thought, and ask yourself: asset or expense?\n4. Total each account and write a three-sentence note to yourself, results first.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acct101-10',
    title: 'Bank reconciliation and internal controls',
    minutes: 13,
    goals: [
      'Reconcile a bank statement to the books and record the entries it requires',
      'Explain why books and bank rarely agree on the same day',
      'Name simple controls that protect a small business’s money',
    ],
    steps: [
      {
        say: 'It’s October 31, and Dana’s books say one cash balance while her bank says another. Neither is wrong. Your job is to explain the difference.',
        board: {
          title: 'ACCT 101 · Reconciliation',
          lines: [
            'Bank and books record things at different times',
            'Reconciling finds why they differ',
            'Some items fix the bank side, some the books',
            'Then: controls that keep the money safe',
          ],
        },
      },
      { say: 'Why would they differ? Timing, mostly. Dana writes a check on the 29th. The bank doesn’t see it until the customer cashes it on the 3rd.' },
      {
        say: 'Here are Dana’s numbers. The bank statement’s ending balance is $6,420. Her books say $6,855. Look at what separates them.',
        board: {
          title: 'Tidy Tails · October 31',
          lines: [
            'Bank statement balance: $6,420',
            'Books (Checking account): $6,855',
            'Books only: deposit $800; checks $340 and $200',
            'Bank only: fee $25; bounced check $150',
          ],
        },
      },
      { say: 'The night deposit of $800 went in on the 31st. The bank will show it on the 1st. That’s a deposit in transit. It needs to be added to the bank side.' },
      { say: 'Checks $340 and $200 are written but not cashed. They’re outstanding checks. The bank hasn’t paid them, so subtract them from the bank side.' },
      {
        say: 'Work the bank side first. Start from the statement and adjust it to what is truly in the account.',
        board: {
          title: 'Bank side',
          code: 'Balance per bank statement         6,420\n+ Deposit in transit                 800\n− Outstanding checks (340 + 200)    (540)\nAdjusted bank balance              6,680',
        },
      },
      {
        solve: {
          title: 'The adjusted bank balance',
          prompt: 'A bank statement shows $6,420. There is a deposit in transit of $800 and outstanding checks of $540. What is the adjusted bank balance?',
          answer: 6680,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'A deposit in transit adds. Outstanding checks subtract.',
            '6,420 + 800 − 540.',
          ],
          solution: '6,420 + 800 = 7,220. 7,220 − 540 = $6,680.',
          after: 'Yes. Now the books side has to land on the same $6,680.',
        },
      },
      { say: 'Now the books. The bank charged a $25 monthly fee that Dana hadn’t recorded. And a customer’s $150 check bounced, “NSF”, not sufficient funds.' },
      {
        say: 'Both lower the books’ cash. The fee is an expense. The bounced check means the customer still owes Dana, so the receivable comes back.',
        board: {
          title: 'Books side and entries',
          code: 'Book balance                       6,855\n− Bank fee                           (25)\n− NSF check                         (150)\nAdjusted book balance              6,680\n\nBank Fees Expense       25 / Cash        25\nAccounts Receivable    150 / Cash       150',
        },
      },
      { say: '6,680 on both sides. That’s the reconciliation: it proves the books are right, or it shows you exactly where to look.' },
      {
        check: {
          ask: 'Which of these items is added to the BANK statement balance during reconciliation?',
          replies: [
            'An outstanding check',
            'A bank service fee',
            'A deposit in transit',
            'A bounced customer check',
          ],
          right: 2,
          why: 'A deposit in transit is in the books but not yet at the bank, so it’s added to the bank side. Fees and bounced checks fix the books; outstanding checks are subtracted.',
        },
      },
      {
        solve: {
          title: 'Fixing the books',
          prompt: 'A client’s books show cash of $4,210. The bank charged a $18 fee and paid $6 of interest, neither yet recorded. What should the books’ cash balance be after you record them?',
          answer: 4198,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'The fee lowers cash. The interest raises it.',
            '4,210 − 18 + 6.',
          ],
          solution: '4,210 − 18 = 4,192. 4,192 + 6 = $4,198.',
          after: 'Right. Each of those needs its own entry: the fee to expense, the interest to income.',
        },
      },
      { pause: 'Questions on reconciling? Next, why we do it every month: it’s a control.' },
      { say: 'A control keeps money from being lost or stolen, by mistake or on purpose. Small shops are easy targets, because one person does everything.' },
      {
        say: 'The big idea is separation of duties. The person who handles the money should not also be the person who records it and checks it.',
        board: {
          title: 'Simple controls for a small shop',
          lines: [
            'Separate duties: one deposits, another records',
            'The owner reads the bank statement herself each month',
            'Checks need approval; two signatures above a set amount',
            'Every payment has a document behind it',
            'Review reconciliations; rotate duties or require vacations',
          ],
        },
      },
      {
        check: {
          ask: 'At a small office, one employee opens the mail, writes the deposits, records them in the books and reconciles the bank. What is the main risk?',
          replies: [
            'The reconciliation will take longer',
            'She could hide a theft, since no one else checks her work',
            'The bank will reject the deposits',
            'The books will not balance',
          ],
          right: 1,
          why: 'With every step in one person’s hands, no one would notice if cash went missing. Splitting the jobs, or having the owner review the reconciliation, means a second pair of eyes.',
        },
      },
      { say: 'If you find something odd, like a check to an unknown name? Don’t accuse anyone. Write down the facts and tell the owner or your supervisor.' },
      { say: 'Finish by documenting. A reconciliation is a page: the date, the two balances, the list of reconciling items, your name and the owner’s sign-off.' },
      {
        note: {
          prompt: 'List what you add to or subtract from the bank side and what you fix on the books side, with an example of each from this lesson.',
          example: 'Bank side: add deposit in transit, subtract outstanding checks. Books side: subtract bank fees and NSF checks, add interest earned.',
        },
      },
      { say: 'Next, getting paid: the invoices a business sends and how it follows up on the ones that go unpaid.' },
    ],
    recap: [
      'Books and bank differ for timing and unrecorded items; reconciling explains every dollar of the difference.',
      'Bank side: add deposits in transit, subtract outstanding checks. Books side: record fees and NSF checks.',
      'Both sides must reach the same adjusted balance, and each books-side item needs an entry.',
      'Controls like separate duties and the owner’s own review of the statement protect small businesses.',
    ],
    words: [
      { term: 'bank reconciliation', means: 'A page comparing the bank’s balance with the books’ balance and explaining each difference.' },
      { term: 'deposit in transit', means: 'A deposit made and recorded but not yet shown by the bank.' },
      { term: 'outstanding check', means: 'A check written and recorded but not yet cashed.' },
      { term: 'NSF check', means: 'A check that bounced because the writer’s account lacked the funds.' },
      { term: 'separation of duties', means: 'Splitting handling, recording and checking money among different people so one cannot hide an error or theft.' },
    ],
    homework: {
      deed: 'Reconcile your own checking account for last month',
      how: '1. Open your bank statement for last month and write its ending balance.\n2. In your own record (a spreadsheet or budgeting app), find the same date’s balance.\n3. List every item that explains the difference: a purchase not yet posted, a deposit still pending, a fee.\n4. Adjust both sides until they match. If they won’t, write what you could not explain. Save the page.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acct101-11',
    title: 'Invoices, receivables and getting paid',
    minutes: 13,
    goals: [
      'Write an invoice with the parts a client needs to pay it',
      'Read credit terms and an aging report',
      'Write a polite, firm payment reminder',
    ],
    steps: [
      {
        say: 'Revenue isn’t cash until the customer pays. Dana’s shop sells on account to a kennel, and some bills run late. Let’s chase them well.',
        board: {
          title: 'ACCT 101 · Getting Paid',
          lines: [
            'An invoice is the bill. It starts the clock.',
            'Terms say when and how much to pay',
            'An aging report shows who is late',
            'A reminder: polite first, firm later',
          ],
        },
      },
      {
        say: 'An invoice is a bill you send after the work. It must make payment easy, so it needs a few parts every time.',
        board: {
          title: 'An invoice has',
          lines: [
            'Your name and contact; the customer’s name',
            'A unique invoice number and the date',
            'What was done, quantity and price, the total',
            'The terms and the due date',
            'How to pay: address, payment link or account',
          ],
        },
      },
      { say: 'Send it promptly. A bill sent the day the work is done gets paid sooner than one sent a month later.' },
      { say: 'The number matters. When you say “invoice 1043 is late,” everyone knows which one. Numbers also let an auditor tell if any invoice is missing.' },
      {
        say: 'Terms say when it’s due. “Net 30” means the whole amount is due 30 days after the invoice. Some add a discount for paying early.',
        board: {
          title: 'Credit terms',
          lines: [
            'Net 30: full amount due in 30 days',
            'Due on receipt: pay right away',
            '2/10, n/30: 2% off if paid in 10 days, else full by day 30',
          ],
        },
      },
      {
        solve: {
          title: 'Taking the early-payment discount',
          prompt: 'A $2,000 invoice is on terms 2/10, n/30. The customer pays on day 8. How much does he pay?',
          answer: 1960,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            '2% of 2,000 is the discount.',
            '2,000 × 0.02 = 40. Subtract it.',
          ],
          solution: '2% of 2,000 = 40. He pays 2,000 − 40 = $1,960, because day 8 is within the 10-day window.',
          after: 'Yes. A 2% discount for paying 20 days sooner is a big annual rate, which is why some customers take it.',
        },
      },
      { say: 'A shop that sells goods often collects sales tax. That money isn’t revenue; it belongs to the state, a liability. Check your state’s rules.' },
      { say: 'Now follow-up. An aging report lists every unpaid invoice, grouped by how many days overdue. It tells you where to spend your time.' },
      {
        say: 'Here is the kennel’s account. Four unpaid invoices, grouped by how far past due.',
        board: {
          title: 'Tidy Tails · Aging report',
          code: 'Invoice   Amount   Days past due\n#1031       250       75\n#1038       300       45\n#1042       650       20\n#1047       400        0 (not yet due)\n\nTotal owed: 1,600',
        },
      },
      {
        solve: {
          title: 'Reading the aging report',
          prompt: 'Using the report above, how many dollars are MORE than 30 days past due?',
          answer: 550,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Which invoices are past 30 days? Check the last column.',
            'Invoices #1031 (75 days) and #1038 (45 days).',
          ],
          solution: 'Over 30 days past due: #1031 at $250 and #1038 at $300. 250 + 300 = $550.',
          after: 'Right. The older the debt, the less likely it will ever be paid, so those two get called first.',
        },
      },
      { pause: 'Questions on invoices or terms? Next, the follow-up itself.' },
      {
        say: 'Chasing money is a ladder. Start gentle, since most late payers just forgot. Each step is a little firmer, and you keep every message on file.',
        board: {
          title: 'The follow-up ladder',
          lines: [
            '1. A friendly reminder a few days late',
            '2. A call or second email at 30 days',
            '3. A firm note: new date, what happens next',
            '4. A last resort: the owner decides (collection, write-off)',
          ],
        },
      },
      { say: 'If a customer will never pay, the business writes it off: it records a bad debt expense and removes the receivable. That is a decision for the owner.' },
      { say: 'A good reminder has the same few parts: friendly, specific and easy to act on. Name the invoice, the amount, the date, and how to pay.' },
      {
        code: {
          title: 'Write the reminder',
          kind: 'write',
          prompt: 'Invoice #1038 for $300, grooming for the kennel, was due 45 days ago. Write a polite but firm reminder to the kennel’s manager, Sam (60 to 130 words).',
          starter: 'Sam, you owe us money. Pay now.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Greets Sam by name', uses: 'Sam' },
            { name: 'Names the invoice', uses: '1038' },
            { name: 'States the amount', uses: '\\$?300' },
            { name: 'Asks for a payment date or a reply', uses: 'by |please|let me know|when', flags: 'i' },
            { name: 'Is courteous, with no threats', lacks: 'lawsuit|sue |threat|or else|final warning', flags: 'i' },
          ],
          hints: [
            'Open with a friendly greeting, then name invoice #1038 and the $300.',
            'Say it was due 45 days ago, give a way to pay, and ask for a date.',
          ],
          solution: 'Hi Sam, I hope the kennel is having a good week. I’m writing about invoice #1038 for $300, for grooming in the spring. It was due 45 days ago and I don’t see a payment on our end. If it crossed in the mail, please let me know. If not, could you send payment by Friday? You can pay by check to the shop address or with the link at the bottom of the invoice. I’ve attached another copy. Thanks very much for your help.',
          review: 'Look for a courteous tone, the invoice number, amount and due date, a clear request with a date or reply, and a way to pay.',
          after: 'Firm without being rude. The best reminders assume an honest mistake, and most are.',
        },
      },
      {
        check: {
          ask: 'A customer bought $500 of goods on credit and, 60 days later, has gone out of business with no hope of payment. What does the business record?',
          replies: [
            'Debit Sales Revenue 500; credit Accounts Receivable 500',
            'Debit Bad Debt Expense 500; credit Accounts Receivable 500',
            'Debit Cash 500; credit Accounts Receivable 500',
            'Debit Accounts Receivable 500; credit Bad Debt Expense 500',
          ],
          right: 1,
          why: 'Credit the receivable, which is gone; debit Bad Debt Expense for the loss. Revenue stands: the sale happened. (A simple write-off; big firms estimate bad debts ahead.)',
        },
      },
      {
        check: {
          ask: 'A customer’s invoice is on terms net 30, dated June 5. When is it due?',
          replies: ['June 15', 'July 5', 'July 30', 'June 30'],
          right: 1,
          why: 'Net 30 means 30 days after the invoice date. June has 30 days, so 25 days brings us to June 30, and five more reach July 5.',
        },
      },
      {
        note: {
          prompt: 'Write the parts of an invoice, and the first two steps of the follow-up ladder, in your own words.',
          example: 'Invoice: names, number, date, work and total, terms and due date, how to pay. Ladder: a friendly reminder, then a call or second email at 30 days.',
        },
      },
      { say: 'Last, the hardest part of this work: telling the story of the numbers to a lender, and telling it honestly.' },
    ],
    recap: [
      'An invoice needs numbered identity, the work and total, the terms and due date, and how to pay.',
      'Net 30 means due 30 days after the invoice date; 2/10, n/30 gives 2% off for paying in 10 days.',
      'An aging report groups unpaid invoices by days past due and shows where to chase first.',
      'Follow up on a ladder from friendly to firm, and write off a debt only on the owner’s decision.',
    ],
    words: [
      { term: 'invoice', means: 'A bill a business sends a customer after the work, showing what was done, the amount and when it is due.' },
      { term: 'credit terms', means: 'The agreed time to pay, such as net 30, and any discount for paying early.' },
      { term: 'aging report', means: 'A list of unpaid invoices grouped by how many days overdue they are.' },
      { term: 'write-off', means: 'Removing a receivable that will not be paid, recorded as bad debt expense.' },
      { term: 'sales tax payable', means: 'Sales tax collected for the state but not yet paid to it. A liability, not revenue.' },
    ],
    homework: {
      deed: 'Make a real invoice and a reminder for a pretend or real job',
      how: '1. Use a free invoice template (Google Docs and Sheets both offer one) or build your own.\n2. Fill it in for a real or pretend job: your name, a customer, an invoice number, the work, the total, terms and how to pay.\n3. Save it as a PDF.\n4. Write a friendly 3-sentence reminder for it as if it were 30 days late, and keep both together.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acct101-12',
    title: 'Telling the numbers to a lender, honestly',
    minutes: 14,
    goals: [
      'Compute the ratios a lender looks at from a set of statements',
      'Write a short summary of a business’s numbers for a decision-maker',
      'Explain why the numbers must never be bent, and who can sign what',
    ],
    steps: [
      {
        say: 'Dana wants a $15,000 loan for a second table and a van. Her banker wants statements. You’ll help her tell the story, and tell it truthfully.',
        board: {
          title: 'ACCT 101 · The Lender’s View',
          lines: [
            'What a lender asks for: statements, tax returns, a plan',
            'Three ratios a lender checks first',
            'A one-paragraph summary a decision-maker will read',
            'Honesty: where it matters most',
          ],
        },
      },
      { say: 'You are not Dana’s banker and you do not decide the loan. Your job is accurate numbers and a clear explanation of them.' },
      { say: 'A lender asks one question: will I be paid back? The statements give clues. Is there profit? Cash? Too much debt already?' },
      {
        say: 'Here are Dana’s numbers for the year, drawn from her statements. We’ll turn them into the ratios a banker reads first.',
        board: {
          title: 'Tidy Tails · Year summary',
          lines: [
            'Revenue $112,000; net income $15,400',
            'Current assets $20,000; current liabilities $8,000',
            'Total liabilities $18,000; total equity $30,000',
            'Total assets $48,000',
          ],
        },
      },
      { say: 'First, profit margin: net income over revenue. This tells the banker how much of each sales dollar is real profit, the cushion for loan payments.' },
      {
        solve: {
          title: 'Dana’s profit margin',
          prompt: 'Net income is $15,400 on revenue of $112,000. What is the profit margin as a percent, rounded to one decimal?',
          answer: 13.8,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide net income by revenue, then multiply by 100.',
            '15,400 ÷ 112,000 is about 0.1375.',
          ],
          solution: '15,400 ÷ 112,000 = 0.1375, which is 13.75%, or about 13.8%.',
          after: 'About 14 cents of profit from each sales dollar. Healthy for a service shop.',
        },
      },
      { say: 'Second, the current ratio from lesson four: current assets over current liabilities. Can she pay what’s due within a year?' },
      {
        solve: {
          title: 'Dana’s current ratio',
          prompt: 'Current assets are $20,000 and current liabilities are $8,000. What is the current ratio?',
          answer: 2.5,
          tolerance: 0,
          unit: 'to 1',
          hints: [
            'Divide current assets by current liabilities.',
            '20,000 ÷ 8,000.',
          ],
          solution: '20,000 ÷ 8,000 = 2.5. Dana has $2.50 of near-cash for every $1 due this year.',
          after: 'Good. Many lenders like to see at least about 1.5 or 2, though it depends on the trade.',
        },
      },
      { say: 'Third, debt to equity: total liabilities over total equity. It compares what Dana owes with what she and the business have put in.' },
      {
        solve: {
          title: 'Dana’s debt-to-equity ratio',
          prompt: 'Total liabilities are $18,000 and total equity is $30,000. What is the debt-to-equity ratio?',
          answer: 0.6,
          tolerance: 0,
          unit: 'to 1',
          hints: [
            'Divide liabilities by equity.',
            '18,000 ÷ 30,000.',
          ],
          solution: '18,000 ÷ 30,000 = 0.6. For every dollar of owner’s equity, there are 60 cents of debt.',
          after: 'A lower number means less risk to the lender. Adding the new loan will raise it, and the banker will check that too.',
        },
      },
      { pause: 'Questions on the three ratios before we write the summary?' },
      {
        say: 'Ratios aren’t the story. People are. A decision-maker has a minute. Give a short summary: strengths, one honest weakness, and what you’re asking for.',
        board: {
          title: 'A summary for a decision-maker',
          lines: [
            'Lead with the answer or the request',
            'Three facts, in numbers',
            'One honest weakness or risk',
            'What you are asking for and what happens next',
          ],
        },
      },
      {
        code: {
          title: 'Summarize Tidy Tails for the banker',
          kind: 'write',
          prompt: 'In 50 to 110 words, write a short summary of Tidy Tails’ year for the loan officer: its profit margin, current ratio and debt-to-equity, one honest weakness, and that Dana asks for $15,000.',
          starter: 'Tidy Tails is a great business and should get the loan.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Mentions the $15,000 request', uses: '15,000' },
            { name: 'Gives the profit margin', uses: '13\\.[78]|14%' },
            { name: 'Gives the current ratio', uses: '2\\.5' },
            { name: 'Gives the debt-to-equity ratio', uses: '0\\.6' },
            { name: 'Names one honest weakness or risk', uses: 'risk|however|weakness|but |concern', flags: 'i' },
          ],
          hints: [
            'Open with who she is and what she asks: a $15,000 loan.',
            'Give the three ratios as numbers, then one honest weakness, such as the new debt raising the ratio.',
          ],
          solution: 'Tidy Tails is a dog-grooming shop asking for a $15,000 loan for equipment and a van. Last year it earned a profit margin of 13.8% on $112,000 of revenue. Its current ratio is 2.5, so it can easily cover bills due this year, and its debt-to-equity ratio is 0.6. One risk: the new loan will raise its debt, and the shop depends on one owner. However, steady profits give it room to repay.',
          review: 'Look for the request up front, the three ratios in numbers, an honest weakness and a clear, concise tone.',
          after: 'A summary like that respects the reader. Naming the weakness yourself makes the rest more believable.',
        },
      },
      { say: 'Here is where honesty matters most. Suppose Dana says, “Can you move a few bills into next year so the profit looks bigger?” What do you say?' },
      {
        say: 'You say no, kindly. Records must show what really happened, in the right period. Changing them to fool a lender is fraud, and you could be part of it.',
        board: {
          title: 'The honest-books rules',
          lines: [
            'Record what happened, in the period it happened',
            'Never invent or hide a sale, a cost or a debt',
            'If the news is bad, explain it, don’t disguise it',
            'Say what the books support, and offer a real alternative',
          ],
        },
      },
      { say: 'A real alternative: add a note explaining a one-time cost, or show the trend. Lenders accept a bad month with a reason. They don’t forgive a lie.' },
      {
        check: {
          ask: 'The owner asks you to record a $5,000 sale in December even though the job won’t be done until February, so the year looks better. What do you do?',
          replies: [
            'Record it, since the owner decides',
            'Record it as unearned revenue and mention it to the bank',
            'Decline, since the sale was not earned in December',
            'Record half of it, as a compromise',
          ],
          right: 2,
          why: 'Revenue belongs to the period it is earned, here February. Recording it early overstates profit and misleads the lender. You can offer to explain the coming work in the summary instead.',
        },
      },
      {
        check: {
          ask: 'A bank wants statements from Dana that carry a professional’s review. Who may issue a review or audit report in the U.S.?',
          replies: [
            'Any bookkeeper with experience',
            'The business owner, if she signs',
            'A licensed CPA',
            'Anyone using accounting software',
          ],
          right: 2,
          why: 'Audit and review reports are signed by licensed CPAs. A compilation, which gives no assurance, is the lightest level. A bookkeeper’s work is the raw material, but cannot carry that signature.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a bookkeeper should refuse to bend the numbers even when the client asks.',
          look: ['fraud', 'lender', 'truth', 'period', 'trust', 'records'],
          model: 'The books must show what really happened, in the right period. Bending them to fool a lender is fraud, and the bookkeeper who does it shares the blame. It also destroys trust, which is the thing the books exist to create.',
        },
      },
      { say: 'Now you can do the job and tell it straight. Unit four is yours: a project you carry through four lessons, with real numbers from your own life.' },
    ],
    recap: [
      'Lenders check profit margin, the current ratio and debt to equity first.',
      'Profit margin = net income ÷ revenue; current ratio = current assets ÷ current liabilities; debt to equity = liabilities ÷ equity.',
      'A good summary leads with the request, gives three numbers and one honest weakness.',
      'Never bend the books: record what happened in the period it happened. Only licensed CPAs sign audit and review reports.',
    ],
    words: [
      { term: 'debt to equity', means: 'Total liabilities divided by total equity. How much is owed for each dollar the owners have invested.' },
      { term: 'loan officer', means: 'The banker who reviews a business’s numbers and decides whether to lend.' },
      { term: 'compilation', means: 'The lightest CPA service: statements put in proper form, with no assurance about their accuracy.' },
      { term: 'fraud', means: 'Deliberately recording or reporting false numbers to mislead someone.' },
      { term: 'cutoff', means: 'The line between one period and the next. Revenue and expenses belong to the period they occur in.' },
    ],
    homework: {
      deed: 'Compute three ratios for a real public company and write a summary',
      how: '1. Pick a company you know and open its latest annual report (10-K) on SEC EDGAR.\n2. Find revenue, net income, current assets, current liabilities, total liabilities and total equity.\n3. Compute profit margin, current ratio and debt to equity.\n4. Write a 4-sentence summary as if for a lender: three ratios, one honest weakness, a conclusion. Save the page.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acct101-13',
    title: 'Project: plan your own financial statements',
    minutes: 13,
    goals: [
      'Choose a month and gather the records your project needs',
      'Set up a workbook with a chart of accounts and opening balances',
      'Compute your own opening net worth',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your project. You will do real accounting on your own money: three financial statements for one month of your own life.',
        board: {
          title: 'ACCT 101 · Your Project',
          lines: [
            'The project: your own three statements for one month',
            '13 Plan it · 14 Record it',
            '15 Check and improve it · 16 Finish and show it',
            'Every homework is one step of it, done in real life',
          ],
        },
      },
      { say: 'Why your own money? Because you can’t fake it, you care about the answer, and a finished set of statements is something real to show an employer.' },
      { say: 'Plan on four sittings of 15 to 45 minutes, one a lesson. Small steps, done in real life, beat one heroic night the day before.' },
      {
        say: 'Here is the end product. By lesson sixteen you’ll have a workbook and a one-page summary. Everything stays private unless you choose to share it.',
        board: {
          title: 'What you will have made',
          lines: [
            'An income statement for one month',
            'A balance sheet: what you own, owe and are worth',
            'A cash flow statement: where your cash went',
            'A one-page summary and a plan for next month',
          ],
        },
      },
      { say: 'Step one: choose the month. Pick the last full calendar month, so every bank and card line is already there and nothing is half done.' },
      {
        say: 'Step two: gather your source documents. They’re the proof behind every entry, just like Dana’s shoebox. Keep them in one folder.',
        board: {
          title: 'Gather your records',
          lines: [
            'Bank statement for the month: checking and savings',
            'Credit card statement (and the one before it)',
            'Pay stubs, loan statements, a lease or rent record',
            'A list of what you own that is worth something',
          ],
        },
      },
      { say: 'Step three: build the workbook. A spreadsheet with four tabs does it: Accounts, Journal, Ledger and Statements. We fill them in over the next lessons.' },
      {
        say: 'The accounts tab is your chart of accounts. Keep it short: fifteen to twenty names. Group them by the five kinds you know.',
        board: {
          title: 'A personal chart of accounts',
          code: 'ASSETS      Checking · Savings · Laptop\nLIABILITIES Credit card · Student loan\nEQUITY      Net worth (opening)\nINCOME      Wages · Other income\nEXPENSES    Rent · Food · Phone · Transport\n            Fun · Interest · Taxes withheld',
        },
      },
      { say: 'Notice what a personal chart leaves out: no dividends and no stock. Your equity is simply your net worth, what you own minus what you owe.' },
      {
        lab: {
          title: 'Laying out the project workbook',
          at: 0,
          intro: 'Come over to the demonstration table. I’ve set out a sample student’s papers. Let’s set up her workbook the way yours will be.',
          steps: [
            { do: 'Lay out her records', see: 'A bank statement, a card statement, two pay stubs and a student-loan letter. A small stack, but every number she needs is in it.' },
            { do: 'Open a new sheet with four tabs', see: 'Accounts, Journal, Ledger, Statements. She types her chart of accounts on the first tab, one account to a row, with its kind beside it.' },
            {
              do: 'List her opening balances',
              ask: 'Her opening laptop value is $700. Is it an asset or an expense?',
              replies: ['An expense', 'An asset', 'Income', 'A liability'],
              right: 1,
              why: 'She owns it and it will serve her for years, so it is an asset. Its value goes in as an opening balance; she isn’t spending on it this month.',
            },
            {
              do: 'Decide the period',
              ask: 'Which period should her statements cover?',
              replies: ['Whatever feels right', 'Last full calendar month', 'The current month so far', 'A random two weeks'],
              right: 1,
              why: 'A full, finished month has every line in the statements and makes a clean beginning and end. A partial month can’t be reconciled.',
            },
          ],
          record: 'In your own words: which records will you gather, and which month will you use?',
          after: 'Good start. A project this size lives or dies on the setup: right accounts, right opening numbers, and clear dates.',
        },
      },
      { say: 'Keep this file private. It holds your real balances. Store it where only you can open it, and back it up like any important paper.' },
      { say: 'Opening balances are the heart of the setup. They’re your balance sheet on the first day of the month, taken from your statements, not guessed.' },
      {
        solve: {
          title: 'Your opening net worth, practice',
          prompt: 'A student’s first-day balances: checking $1,800, savings $3,000, laptop $700, credit card owed $600, student loan $2,500. What is her opening net worth?',
          answer: 2400,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add up what she owns, then what she owes.',
            'Assets 1,800 + 3,000 + 700 = 5,500. Liabilities 600 + 2,500 = 3,100.',
          ],
          solution: 'Assets: 1,800 + 3,000 + 700 = 5,500. Liabilities: 600 + 2,500 = 3,100. Net worth = 5,500 − 3,100 = $2,400.',
          after: 'Right. We’ll follow this student next lesson, and her $2,400 will be our check number.',
        },
      },
      {
        check: {
          ask: 'Which of these is a LIABILITY on a personal balance sheet?',
          replies: [
            'A savings account balance',
            'A student loan balance',
            'A laptop you own',
            'Your monthly rent payment',
          ],
          right: 1,
          why: 'A liability is something you owe. Savings and a laptop are assets you own. A monthly rent payment is an expense for the month, not a balance you carry.',
        },
      },
      { pause: 'Questions about the plan or the workbook? Ask now. After this you’ll be doing it yourself.' },
      {
        check: {
          ask: 'A friend suggests using a spreadsheet only for the statements and skipping the journal tab. Why is that risky?',
          replies: [
            'Spreadsheets cannot do addition',
            'With no record of each entry, errors are very hard to trace',
            'Statements need a journal by law',
            'It makes the statements less colorful',
          ],
          right: 1,
          why: 'The journal is your trail: every number can be traced back to an entry and a statement line. Without it, a wrong total has nowhere to be found.',
        },
      },
      {
        note: {
          prompt: 'Write your project plan: the month you chose, the records you will gather, the accounts you will use, and one worry.',
          example: 'Last month. Bank and card statements, two pay stubs, my loan letter. Accounts: checking, savings, card, rent, food. Worry: lots of small cash purchases.',
        },
      },
      { say: 'Next, you record: every transaction of the month, as a journal entry, in your own workbook.' },
    ],
    recap: [
      'The project is your own income statement, balance sheet and cash flow statement for one full month.',
      'Gather source documents first: bank, card, pay stubs and loan statements.',
      'Build a workbook with Accounts, Journal, Ledger and Statements tabs and a short chart of accounts.',
      'Opening net worth = assets − liabilities, taken from your statements on the first day.',
    ],
    words: [
      { term: 'net worth', means: 'What you own minus what you owe. For a person, it plays the role of equity.' },
      { term: 'opening balance', means: 'An account’s balance on the first day of the period, carried from the last period’s end.' },
      { term: 'source document', means: 'A statement, receipt or stub that proves a transaction really happened.' },
      { term: 'chart of accounts', means: 'The short list of account names you will use to sort every transaction.' },
    ],
    homework: {
      deed: 'Project step 1: set up your workbook and opening balances',
      how: '1. Pick your month: the last full calendar month. Put its bank, card and pay records in one folder.\n2. Create a spreadsheet with four tabs: Accounts, Journal, Ledger, Statements.\n3. On Accounts, list 15 to 20 accounts with their kind (asset, liability, income, expense).\n4. From your statements, enter your balances on the month’s first day and compute your opening net worth. Save the file and note the total.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acct101-14',
    title: 'Project: record your month',
    minutes: 14,
    goals: [
      'Write journal entries for pay, rent, card spending and loan payments',
      'Keep spending apart from paying off a card',
      'Compute a month’s net income from your own entries',
    ],
    steps: [
      {
        say: 'Today you do the real work: every transaction of your month goes in the journal. I’ll show the tricky ones. Then you’ll do the rest.',
        board: {
          title: 'ACCT 101 · Record Your Month',
          lines: [
            'Pay: gross, withholding, take-home',
            'Card: the charge is the expense, not the payment',
            'Loan payments: interest and principal',
            'Go in date order, one entry per transaction',
          ],
        },
      },
      { say: 'First, your paycheck. Your stub shows gross pay, then taxes taken out, then take-home. The bank only shows take-home, so use the stub.' },
      {
        say: 'Gross pay is $2,400, $400 withheld, take-home $2,000. You earned $2,400, so that is income; the $400 is a cost (a simple personal view).',
        board: {
          title: 'The paycheck',
          code: 'Checking                 2,000\nTaxes Withheld (expense)   400\n  Wages Income                   2,400\n\nGross 2,400 − withheld 400 = deposit 2,000',
        },
      },
      { say: 'Rent is simple. You pay $800 from checking. Debit Rent Expense, credit Checking.' },
      { say: 'Now the card, where beginners go wrong. When you swipe the card for $540 of groceries, you owe the bank. That’s when the expense happens.' },
      {
        say: 'The later payment is different: it pays off a debt. It reduces your checking and your card balance. It is not a second expense.',
        board: {
          title: 'The card, two events',
          code: 'Swipe $540 of groceries:\n  Food Expense             540\n    Credit Card Payable          540\n\nPay $300 of the bill:\n  Credit Card Payable      300\n    Checking                     300',
        },
      },
      {
        check: {
          ask: 'You pay your $300 card bill from checking. What happens to your expenses for the month?',
          replies: [
            'They rise by $300',
            'They don’t change; the expense was recorded when you swiped',
            'They fall by $300',
            'They rise by $600',
          ],
          right: 1,
          why: 'The expense was recorded at the swipe. Paying the bill moves cash against a debt: checking down, card balance down. Counting it again would record the same spending twice.',
        },
      },
      {
        solve: {
          title: 'Which spending counts?',
          prompt: 'This month you swiped $540 of groceries on your card and paid $300 of the card bill from checking. How much food expense belongs to the month?',
          answer: 540,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Which of the two events is the spending?',
            'Paying the bill only pays down a debt already recorded.',
          ],
          solution: 'Food expense is recorded when the groceries are bought on the card: $540. The $300 payment reduces cash and the card balance, and is not an expense.',
          after: 'Right. The card payment shows up on the cash flow statement instead, as cash out.',
        },
      },
      { say: 'Loans work the same way. Your student-loan payment of $150 has two parts: interest, a cost, and principal, which pays down what you owe.' },
      {
        say: 'Your loan statement splits it. Say $20 is interest and $130 is principal. Only the interest is an expense.',
        board: {
          title: 'The loan payment',
          code: 'Interest Expense           20\nStudent Loan Payable      130\n  Checking                       150\n\nOnly the interest is an expense.\nThe $130 lowers what you owe.',
        },
      },
      { pause: 'Questions on the paycheck, the card or the loan before you do your own?' },
      {
        say: 'Now a month’s totals for our sample student. Income $2,400. Costs: rent 800, food 540, phone 60, transport 120, fun 160, interest 20, taxes 400.',
        board: {
          title: 'Sample month · Income statement',
          code: 'Wages income                    2,400\nRent               800\nFood               540\nTaxes withheld     400\nFun                160\nTransport          120\nPhone               60\nInterest            20\nTotal expenses                  2,100',
        },
      },
      {
        solve: {
          title: 'The sample month’s net income',
          prompt: 'Income was $2,400. Expenses were rent $800, food $540, taxes withheld $400, fun $160, transport $120, phone $60 and interest $20. What is the net income for the month?',
          answer: 300,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add all seven expenses, then subtract from income.',
            '800 + 540 + 400 + 160 + 120 + 60 + 20 = 2,100.',
          ],
          solution: 'Expenses: 800 + 540 + 400 + 160 + 120 + 60 + 20 = 2,100. Net income: 2,400 − 2,100 = $300.',
          after: 'Yes. That $300 will raise her net worth from $2,400 to $2,700. Remember that for the check.',
        },
      },
      { say: 'A few tips. Enter transactions in date order. Write a short note on each: the date, who, what for. Do a little each sitting, not all at once.' },
      { say: 'Cash and small purchases? Use the receipt if you have it, or your best estimate noted as an estimate. Don’t leave them out: small things add up.' },
      {
        check: {
          ask: 'Your loan statement shows a $200 payment: $35 interest and $165 principal. Which entry is right?',
          replies: [
            'Debit Interest Expense 200; credit Checking 200',
            'Debit Loan Payable 200; credit Checking 200',
            'Debit Interest Expense 35; debit Loan Payable 165; credit Checking 200',
            'Debit Loan Payable 35; debit Interest Expense 165; credit Checking 200',
          ],
          right: 2,
          why: 'Only the interest, $35, is a cost. The principal, $165, lowers what you owe. Together they equal the $200 that left checking.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why paying a credit card bill is not an expense but swiping the card is.',
          look: ['swipe', 'debt', 'expense', 'cash', 'owe', 'twice'],
          model: 'Swiping the card is when you use something up and take on a debt, so that is the expense. Paying the bill just moves cash to pay off the debt. Counting it again would record the same spending twice.',
        },
      },
      { say: 'Next time you check your work and improve it. For now, get every line in the journal.' },
    ],
    recap: [
      'Record pay from the stub: gross is income, withholding is a cost, take-home is the deposit.',
      'A card swipe is the expense; paying the card bill only reduces cash and the card balance.',
      'A loan payment splits into interest, an expense, and principal, which lowers what you owe.',
      'Enter every transaction in date order with a note, estimates marked, small purchases included.',
    ],
    words: [
      { term: 'gross pay', means: 'Pay before anything is taken out. The amount you actually earned.' },
      { term: 'withholding', means: 'Taxes and other amounts an employer takes out of your pay before paying you.' },
      { term: 'principal', means: 'The part of a loan payment that lowers the amount you owe, as opposed to interest.' },
      { term: 'journal entry', means: 'A dated record of one transaction, with equal debits and credits.' },
    ],
    homework: {
      deed: 'Project step 2: record every transaction of your month',
      how: '1. Open your Journal tab. Go through your bank statement in date order and enter each line with its debit and credit accounts and a short note.\n2. Do the same for your card statement, remembering the swipe is the expense and a payment is not.\n3. Enter your pay from your stub and your loan payment split.\n4. Add the debit and credit columns; they must match. Save and write down your net income.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acct101-15',
    title: 'Project: check and improve your statements',
    minutes: 13,
    goals: [
      'Run the tie-outs on your own statements and fix what fails',
      'Reconcile your cash to your bank statement',
      'Use two simple ratios to decide what to improve',
    ],
    steps: [
      {
        say: 'Your journal is full. Now do what professionals do before handing anything over: check it. You’ll find errors. Everyone does. Fixing them is the job.',
        board: {
          title: 'ACCT 101 · Check and Improve',
          lines: [
            'Build the statements from your entries',
            'Run the tie-outs; fix what fails',
            'Two ratios that point at what to improve',
            'One change you will actually make',
          ],
        },
      },
      { say: 'First build the three statements from your journal: post to the ledger, list a trial balance, then income statement, balance sheet and cash flow.' },
      { say: 'For cash flow, sort each cash movement: pay and spending are operating, big purchases investing, loan and card principal payments financing.' },
      {
        say: 'Then run the tie-outs. Each is a place two numbers must agree. If one doesn’t, something is wrong, and you now know where.',
        board: {
          title: 'The tie-outs',
          lines: [
            '1. Trial balance: debits = credits',
            '2. Ending net worth = opening + net income',
            '3. Balance sheet: assets = liabilities + net worth',
            '4. Ending cash = bank statement, after reconciling',
            '5. Cash flow statement’s ending cash = balance sheet cash',
          ],
        },
      },
      {
        lab: {
          title: 'The tie-out at the vault door',
          at: 2,
          intro: 'Come over to the vault door. Beatrix has our sample student’s statements and a clipboard. Let’s tie them out one by one.',
          steps: [
            { do: 'Check the trial balance', see: 'Debits and credits come to the same total. Beatrix ticks the first box on her clipboard.' },
            {
              do: 'Check net worth',
              ask: 'Opening net worth was $2,400 and her net income is $300. What should the ending net worth be?',
              replies: ['$2,100', '$2,400', '$2,700', '$300'],
              right: 2,
              why: 'With no dividends or outside money in, net worth grows by net income alone: 2,400 + 300 = $2,700. The balance sheet must show exactly that.',
            },
            {
              do: 'Check cash against the bank',
              ask: 'Her books show checking at $2,020 but the bank says $1,985. A $35 debit card purchase isn’t in the books. What is the likely fix?',
              replies: [
                'Subtract $35 from the bank’s number',
                'Record the missing $35 purchase and recheck',
                'Add $35 to income',
                'Ignore it; it is small',
              ],
              right: 1,
              why: 'A purchase the bank saw but the books missed is an unrecorded entry. Recording it lowers the books by 35 to meet the bank. Small differences usually have a specific cause; find it.',
            },
            { do: 'Tick the last two boxes', see: 'The balance sheet balances, and the cash flow statement’s ending cash matches the balance sheet’s cash. Beatrix initials the page: “Tied out.”' },
          ],
          record: 'In your own words: which tie-out do you think will catch the most errors in your own books, and why?',
          after: 'Tie-outs are what separate a guess from numbers you can trust. Never skip them, however small the job.',
        },
      },
      { say: 'Don’t be discouraged if the first tie-out fails. Most first attempts do, and each failure points to something you can fix.' },
      { say: 'If a tie-out fails, go back to lesson six. Check the gap for a swap or a one-sided entry, then look at the last few entries you made.' },
      { say: 'Also review your categories. If “Other” is more than about a tenth of your spending, split it up. A big miscellaneous line hides the story.' },
      { say: 'Check the cutoff: did you include every bill that belongs to the month, even if unpaid? A bill you used in the month but pay next week still counts.' },
      {
        say: 'Keep an error log as you go. It turns a frustrating hunt into a short list, and it shows an employer that you work like a professional.',
        board: {
          title: 'A simple error log',
          lines: [
            'Date found · what was wrong · how you found it',
            'The fix: the correcting entry you wrote',
            'What you will do differently next month',
          ],
        },
      },
      { say: 'And one rule you must never break: never plug. A plug is a made-up number added just to make a total tie. It hides the error, and the error stays.' },
      {
        check: {
          ask: 'Your trial balance is off by $12 and you can’t find why. A friend says to add $12 to Miscellaneous so it balances. What do you do?',
          replies: [
            'Add it; $12 is too small to matter',
            'Don’t plug; keep hunting, and log it if you can’t find it',
            'Delete the last entry',
            'Change the credit column total to match',
          ],
          right: 1,
          why: 'A plug hides an error under an invented number. Keep looking for a swap or a missing side, and if you truly can’t find it, note it openly in your error log.',
        },
      },
      {
        check: {
          ask: 'Your balance sheet balances, but your checking account is $35 off the bank statement. What does that tell you?',
          replies: [
            'Everything is fine, since the sheet balances',
            'Something unrecorded or misrecorded affects cash and its partner account',
            'The bank is wrong',
            'Your net worth is definitely overstated by $35',
          ],
          right: 1,
          why: 'A balanced sheet doesn’t prove every amount is right. A $35 gap to the bank means an entry is missing or wrong, and its other side is off too. Find the item, then correct it.',
        },
      },
      { pause: 'Questions on tie-outs or on what to do when one fails?' },
      {
        say: 'Now, improve. Two simple ratios turn your statements into a decision. The savings rate is net income over income: how much of what you earn you keep.',
        board: {
          title: 'Two ratios for your life',
          lines: [
            'Savings rate = net income ÷ income',
            'Sample student: 300 ÷ 2,400 = 12.5%',
            'Months of cushion = savings ÷ monthly spending',
            'Higher is safer. Pick a target.',
          ],
        },
      },
      {
        solve: {
          title: 'Months of cushion',
          prompt: 'A student has $3,000 in savings and her essential monthly costs, rent, food, phone, transport and loan payment, are $1,500. How many months could the savings cover those costs?',
          answer: 2,
          tolerance: 0,
          unit: 'months',
          hints: [
            'Divide the savings by the monthly cost.',
            '3,000 ÷ 1,500.',
          ],
          solution: '3,000 ÷ 1,500 = 2. Her savings would cover two months of essential costs.',
          after: 'Two months is a start. Many advisers suggest building toward a few months, though what is right depends on your life.',
        },
      },
      {
        solve: {
          title: 'The ending net worth',
          prompt: 'The sample student’s opening net worth was $2,400 and her month’s net income was $300, with no other changes to her net worth. What must her balance sheet show as net worth on the last day?',
          answer: 2700,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Net worth grows by what she earned and kept.',
            '2,400 + 300.',
          ],
          solution: 'Ending net worth = opening 2,400 + net income 300 = $2,700. If her balance sheet shows anything else, there is an error to find.',
          after: 'That one check, opening plus income equals ending, catches a surprising number of mistakes.',
        },
      },
      { say: 'Last, pick one change. Not five. A real choice you’ll make next month: cut one cost, raise one saving, or fix one habit of recording.' },
      {
        note: {
          prompt: 'After checking your statements, write the tie-out that failed first (or passed), what you fixed, and the one change you will make next month.',
          example: 'Cash was $35 off the bank; I missed a debit card purchase. Fixed it. Next month I will move $50 to savings on payday.',
        },
      },
      { say: 'In the last lesson you’ll finish, polish and learn to show this project to the world.' },
    ],
    recap: [
      'Run the tie-outs: trial balance, net worth roll-forward, balance sheet, cash to the bank, cash flow to balance sheet.',
      'When a tie-out fails, check the gap for the usual patterns, then recent entries; a balanced sheet alone proves little.',
      'Review categories (split a large “Other”) and check the month’s cutoff.',
      'Savings rate and months of cushion turn your statements into one real change.',
    ],
    words: [
      { term: 'tie-out', means: 'A check that two figures that must agree, like ending cash and the bank balance, really do.' },
      { term: 'cutoff', means: 'The line between months: every cost and income belongs to the month it happened in.' },
      { term: 'savings rate', means: 'Net income divided by income. The share of your earnings you keep.' },
      { term: 'months of cushion', means: 'Savings divided by essential monthly costs. How long savings could cover them.' },
    ],
    homework: {
      deed: 'Project step 3: tie out your statements and pick one change',
      how: '1. Post your journal to the Ledger tab and build the trial balance. Confirm debits equal credits.\n2. Build your three statements on the Statements tab.\n3. Run the five tie-outs, including reconciling checking to your bank statement. Write down each result and fix what fails.\n4. Compute your savings rate and months of cushion, and write the one change you will make next month.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acct101-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Finish a one-page summary of your statements for a reader',
      'Describe the project on a résumé and in an interview',
      'Name your next steps in accounting',
    ],
    steps: [
      {
        say: 'You’ve planned, recorded and checked. Today you finish and learn to show the work. A project nobody can see helps nobody.',
        board: {
          title: 'ACCT 101 · Finish and Show',
          lines: [
            'A one-page summary a stranger could read',
            'A résumé line with a number in it',
            'A thirty-second story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with privacy. Your real numbers are your business. To show this to anyone outside your family, use a version with rounded or invented figures.' },
      {
        say: 'Now the one-page summary. Think of a friend who will read it in a minute. Answer three questions, and keep it to a page.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Top: the month, and one sentence of the result',
            'Middle: the three statements, each a few lines',
            'Then: two ratios and what they say',
            'Bottom: the one change, and a plan to check it',
          ],
        },
      },
      { say: 'Put the answer first: “In March I earned $2,400, kept $300, and my net worth rose to $2,700.” Numbers up top, then the proof beneath.' },
      { say: 'Show the three statements side by side, short. Then connect them in a sentence: net income raised net worth, and cash moved for different reasons.' },
      {
        check: {
          ask: 'Which opening line best begins your one-page summary?',
          replies: [
            'This is my accounting project for class.',
            'Here are some numbers from my bank.',
            'In March I earned $2,400, kept $300, and my net worth rose to $2,700.',
            'I learned a lot from this project.',
          ],
          right: 2,
          why: 'The best opening gives the reader the result, in numbers, in one sentence. The others tell the reader nothing they can use.',
        },
      },
      { say: 'Now describe it for a résumé. Employers read bullets, not essays. Start with a strong verb, say what you did, and add a number.' },
      {
        say: 'Compare these. The weak one says what you were given. The strong one says what you did and what came of it.',
        board: {
          title: 'Weak and strong bullets',
          lines: [
            'Weak: Did accounting project for class',
            'Strong: Built income statement, balance sheet and cash flow',
            'statement from 60+ transactions; reconciled cash to the bank',
            'and found a $35 unrecorded purchase',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'You built your three statements from 62 transactions, reconciled checking to the bank and found a $35 error. Write one résumé bullet (15 to 40 words) that starts with a strong verb and includes at least one number.',
          starter: 'Did an accounting project for school.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with a strong action verb', uses: '^\\s*[•\\-–]?\\s*(Built|Prepared|Created|Recorded|Reconciled|Analyzed|Produced|Compiled|Tracked|Developed)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions reconciling or the bank', uses: 'reconcil|bank' , flags: 'i' },
            { name: 'Avoids weak “helped” or “did”', lacks: '\\b(helped|did|worked on)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Built or Prepared, then name the statements.',
            'Add the 62 transactions, the reconciling to the bank, and the $35 error you caught.',
          ],
          solution: 'Built income statement, balance sheet and cash flow statement from 62 transactions; reconciled checking to the bank and corrected a $35 unrecorded purchase.',
          review: 'Look for a strong opening verb, what was built, a number and the reconciling work, in one tight bullet.',
          after: 'That bullet shows skill and care in one line. An employer can picture exactly what you did.',
        },
      },
      { say: 'In an interview, you’ll be asked to tell about a project. Give it thirty seconds: the problem, what you did, what you found, what you changed.' },
      {
        say: 'Try this shape. It works for any project you’ll ever describe. Practice it aloud once, so it comes out smoothly.',
        board: {
          title: 'Thirty-second story',
          lines: [
            'Goal: I wanted to see where my money really went',
            'Action: I recorded a month and built three statements',
            'Result: I caught an error and saw my savings rate',
            'Change: I moved money to savings on payday',
          ],
        },
      },
      { pause: 'Questions on the summary, the bullet or the interview story?' },
      {
        explain: {
          ask: 'Explain how the three statements in your project connect, as if telling an interviewer.',
          look: ['net income', 'net worth', 'cash', 'balance sheet', 'income statement', 'connect'],
          model: 'The income statement gives net income. Net income increases net worth on the balance sheet. The cash flow statement explains why cash changed, which can differ from net income because of timing, like card spending paid later.',
        },
      },
      { say: 'Where next? In ACCT 102, Managerial Accounting, you’ll use numbers to decide: costs, break-even and budgets. In ACCT 201, you go deeper on the rules.' },
      { say: 'Skills to add: Excel or Google Sheets, especially sums, lookups and pivot tables. Bookkeeping software like QuickBooks is learned in an afternoon.' },
      { say: 'Paths: bookkeeping usually needs no license. In the U.S., a CPA generally needs college coursework, an exam and experience. Check your state board.' },
      {
        check: {
          ask: 'You want to show the project to a recruiter. What should you do with the numbers?',
          replies: [
            'Show everything exactly as it is',
            'Use a version with rounded or invented figures',
            'Never mention the project',
            'Post the real file publicly',
          ],
          right: 1,
          why: 'Your real finances are private. The recruiter wants to see your method and care, which a version with rounded or made-up numbers shows just as well.',
        },
      },
      { say: 'You started with debits and credits. You’ve finished with a project you did, checked and can explain. That is accounting.' },
    ],
    recap: [
      'Open your one-page summary with the result in numbers, then the three statements, two ratios and one change.',
      'A strong résumé bullet starts with an action verb, says what you built and includes a number.',
      'Tell a project in thirty seconds: goal, action, result, change.',
      'Show others a rounded or invented version; next learn spreadsheets, ACCT 102 and 201.',
    ],
    words: [
      { term: 'résumé bullet', means: 'One short line on a résumé that starts with an action verb and shows what you did, with a number.' },
      { term: 'portfolio', means: 'A small collection of your work that you can show to employers.' },
      { term: 'pivot table', means: 'A spreadsheet tool that summarizes lots of rows by category with a few clicks.' },
      { term: 'CPA', means: 'A Certified Public Accountant: a license in the U.S. for accountants who meet education, exam and experience rules.' },
    ],
    homework: {
      deed: 'Project step 4: finish your summary page and résumé bullet',
      how: '1. Write your one-page summary: the result in numbers at the top, the three statements in a few lines each, two ratios and your one change.\n2. Make a copy with rounded or invented numbers that you could safely show someone.\n3. Write one résumé bullet for the project, starting with a strong verb and including a number.\n4. Say your thirty-second story aloud once, or record it on your phone, and save everything in one folder.',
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
  {
    ask: 'On July 3, a customer pays a $1,000 bill for a cake delivered in June. What is the entry?',
    replies: [
      'Debit Accounts Receivable 1,000; credit Cash 1,000',
      'Debit Cash 1,000; credit Sales Revenue 1,000',
      'Debit Cash 1,000; credit Accounts Receivable 1,000',
      'Debit Sales Revenue 1,000; credit Accounts Receivable 1,000',
    ],
    right: 2,
    why: 'The revenue was recorded in June when the cake was delivered. Now cash rises and the receivable is cleared. Crediting Sales Revenue would count the sale twice.',
  },
  {
    ask: 'A shop pays its workers $900 on payday. Of that, $250 was earned last month and already recorded as Wages Payable. What is this month’s wages expense from this payday?',
    replies: ['$650', '$900', '$250', '$1,150'],
    right: 0,
    why: 'The $250 was expensed last month and sits in Wages Payable. Paying it clears that liability. Only 900 − 250 = $650 is this month’s expense.',
  },
  {
    ask: 'A payment of $540 is posted as $450 on the debit side only, and correctly as $540 on the credit side. By how much do credits exceed debits?',
    replies: ['$450', '$540', '$1,080', '$90'],
    right: 3,
    why: '540 − 450 = $90. The gap divides evenly by nine, the signature of swapped digits.',
  },
  {
    ask: 'A $400 repair bill, paid in cash, was debited to Equipment by mistake. What is the correcting entry?',
    replies: [
      'Debit Equipment 400; credit Repairs Expense 400',
      'Debit Repairs Expense 400; credit Equipment 400',
      'Debit Repairs Expense 400; credit Cash 400',
      'Erase the entry and post it again',
    ],
    right: 1,
    why: 'Reverse the wrong part by crediting Equipment, and put the cost where it belongs with a debit to Repairs Expense. Cash was right already, and a posted entry is corrected, never erased.',
  },
  {
    ask: 'A bakery bought a $4,800 oven that should last 4 years with no value at the end. What is one month’s straight-line depreciation?',
    replies: ['$1,200', '$400', '$4,800', '$100'],
    right: 3,
    why: '4,800 ÷ 4 years = $1,200 a year, and ÷ 12 = $100 a month.',
  },
  {
    ask: 'Your balance sheet balances, but your checking account is $35 off the bank statement. What should you do?',
    replies: [
      'Reconcile: find the unrecorded or pending items until the two agree',
      'Ignore it, since the sheet balances',
      'Add $35 to income',
      'Change the bank statement',
    ],
    right: 0,
    why: 'A balanced sheet doesn’t prove every amount is right. A gap to the bank means an unrecorded or misrecorded item, so list the differences and find it.',
  },
  {
    ask: 'A bank statement shows $3,000. There is a deposit in transit of $500 and outstanding checks of $350. What is the adjusted bank balance?',
    replies: ['$2,850', '$3,150', '$3,850', '$3,350'],
    right: 1,
    why: 'Add the deposit in transit and subtract the outstanding checks: 3,000 + 500 − 350 = $3,150.',
  },
  {
    ask: 'At a small shop, one clerk takes the deposits, records them and reconciles the bank. Which change best lowers the risk of hidden theft?',
    replies: [
      'Pay her more',
      'Reconcile less often',
      'Have someone else, such as the owner, review the bank statement and reconciliation',
      'Switch to a different bank',
    ],
    right: 2,
    why: 'A second person checking her work is separation of duties. Pay, timing or the bank’s name does nothing to stop one person hiding a theft.',
  },
  {
    ask: 'In your personal-statements project you pay a $300 credit card bill from checking. How should it be recorded?',
    replies: [
      'Debit Credit Card Payable 300; credit Checking 300, with no new expense',
      'Debit Food Expense 300; credit Checking 300',
      'Debit Checking 300; credit Credit Card Payable 300',
      'Debit Credit Card Payable 300; credit Wages Income 300',
    ],
    right: 0,
    why: 'The expense was recorded when you swiped the card. The payment reduces both checking and the card balance, so it is not a new expense.',
  },
  {
    ask: 'A client asks you to leave an unpaid $3,000 bill out of the year-end books so a loan application looks better. What is the best response?',
    replies: [
      'Leave it out, since the client owns the business',
      'Record half now and half next year',
      'Move it to the owner’s personal account',
      'Decline, record it in the period it belongs to, and offer to explain it in the summary',
    ],
    right: 3,
    why: 'Costs belong to the period they were incurred. Hiding a bill to mislead a lender is fraud. You can honestly explain it in the summary.',
  },
];
