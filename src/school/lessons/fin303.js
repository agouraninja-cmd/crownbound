// FIN 303 — Financial Markets & Institutions. Professor Kwabena Asamoah, the Trading
// Floor, in the Goldmark Exchange. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'fin303-1',
    title: 'Banks, credit and how money moves',
    minutes: 13,
    goals: [
      'Read a bank’s balance sheet and say how it earns its profit',
      'Name the three big risks a bank carries, and what a run is',
      'Follow a card payment from your tap to the merchant’s account',
    ],
    steps: [
      {
        say: 'Welcome to Financial Markets and Institutions. Before I traded a single bond I spent a year learning what a bank really is. Let us start there.',
        board: {
          title: 'Banks, Credit and How Money Moves',
          lines: [
            'A bank borrows short and lends long',
            'Its balance sheet: assets, liabilities, equity',
            'Its profit: the gap between two rates',
            'Its dangers: credit, interest rate, liquidity',
            'How a payment actually moves',
          ],
        },
      },
      { say: 'A bank takes in money from people who have extra and lends it to people who need it. It earns the difference. The danger is in the details.' },
      {
        say: 'Here is a small bank, drawn as a balance sheet. Copy it. Both sides must always total the same number.',
        board: {
          title: 'A small bank ($ millions)',
          lines: [
            'ASSETS                    LIABILITIES + EQUITY',
            'Loans            60       Deposits           90',
            'Securities       30       Equity             10',
            'Cash, reserves   10',
            'Total           100       Total             100',
          ],
        },
      },
      { say: 'Your checking balance is an asset to you but a liability to the bank, which owes it back on demand. The loans it made are its assets.' },
      { say: 'Equity is what is left if the bank sold everything and paid every depositor. It is the owners’ money, and the cushion that absorbs losses first.' },
      {
        say: 'Now the profit. A bank pays one rate on deposits and charges a higher one on loans. The gap, times the money, is net interest income.',
        board: {
          title: 'Net interest income',
          lines: [
            'Net interest income = interest earned − interest paid',
            'Net interest margin = net interest income ÷ earning assets',
            'Loans earn 6%, deposits cost 2%',
            '$100 lent from deposits earns 6 − 2 = $4',
            'Fees are the second income stream',
          ],
        },
      },
      {
        check: {
          ask: 'The small bank’s loans lose 4 in value and are written off. What happens to its balance sheet?',
          replies: ['Deposits fall by 4', 'Equity falls from 10 to 6', 'Reserves rise by 4', 'Nothing changes'],
          right: 1,
          why: 'Assets drop to 96, and deposits still owe 90. The balance sheet must balance, so equity absorbs the loss and falls to 6. Depositors are paid first.',
        },
      },
      { say: 'Three risks follow. Credit risk: borrowers do not repay. Interest rate risk: rates move, and the gap between what it earns and pays shifts.' },
      { say: 'The third is liquidity risk. Deposits can leave tomorrow, but loans are repaid over years. A bank cannot return money it has lent out.' },
      {
        lab: {
          title: 'The bank in brass blocks',
          at: 0,
          intro: 'Come over to the demonstration table. I have built our small bank out of brass blocks on two trays. Let us break it a few ways.',
          steps: [
            { do: 'Weigh the two trays', see: 'Left tray: loans 60, securities 30, reserves 10. Right tray: deposits 90, equity 10. The beam sits level at 100 each.' },
            { do: 'Write off 4 of the loans', see: 'The left tray drops by 4. The deposit blocks do not move. The equity block shrinks from 10 to 6, and the beam stays level.' },
            {
              do: 'Write off more loans',
              ask: 'How much more loan loss, beyond the 4, would leave equity at zero?',
              replies: ['4', '6', '10'],
              right: 1,
              why: 'Equity is 6 after the first loss, so 6 more wipes it out. Past that point depositors lose money, and the bank is insolvent.',
            },
            {
              do: 'Pull 30 of the deposits out at once',
              ask: 'The bank has 10 in reserves. How much more must it raise, fast, to pay the 30?',
              replies: ['10', '20', '30'],
              right: 1,
              why: 'Reserves cover 10. The other 20 must come from selling securities, perhaps at a loss, or from borrowing. This is a run in miniature.',
            },
          ],
          record: 'In your own words: why can a bank with good loans still fail in a run?',
          after: 'Good loans, bad timing. That is liquidity risk, and it is why banks have rules and a backstop. We come to both.',
        },
      },
      {
        say: 'Look at the leverage. This bank holds 100 of assets on 10 of equity, ten to one. Leverage multiplies profits and losses alike.',
        board: {
          title: 'Leverage',
          lines: [
            'Leverage = assets ÷ equity = 100 ÷ 10 = 10×',
            'Assets up 2%: equity up 20%',
            'Assets down 2%: equity down 20%',
            'Assets down 10%: equity gone',
          ],
        },
      },
      { say: 'In the U.S., the FDIC insures deposits up to $250,000 per depositor, per bank, per ownership category. That is why most people never run.' },
      {
        check: {
          ask: 'You hold $400,000 in one individual savings account at one FDIC-insured bank. How much is insured?',
          replies: ['All $400,000', '$250,000', '$100,000', '$0, since it is a savings account'],
          right: 1,
          why: 'The standard limit is $250,000 per depositor, per bank, per ownership category. Spreading money across banks or categories, such as a joint account, raises coverage.',
        },
      },
      {
        say: 'Now money in motion. When you tap a card, nobody carries cash. Messages fly, and the banks settle up afterward.',
        board: {
          title: 'A card payment',
          lines: [
            '1. You tap; the merchant’s processor asks your bank',
            '2. Your bank approves and holds the amount',
            '3. Banks settle through the card network, a day or so later',
            '4. The merchant is paid, minus fees (about 2–3% in all)',
          ],
        },
      },
      { say: 'Banks settle in reserve accounts at the Federal Reserve, the bank’s bank. Fedwire moves big payments one by one; ACH batches small ones, like payroll.' },
      { pause: 'Any questions so far? The balance sheet is the key to the whole class, so ask before we do the numbers.' },
      {
        solve: {
          title: 'A bank’s net interest income',
          prompt: 'A bank has $800 million in loans earning 7%, $200 million in securities earning 4%, and $900 million of deposits costing 2%. In millions of dollars, what is its net interest income for the year?',
          answer: 46,
          unit: 'million dollars',
          accept: ['46 million', '$46 million', '46000000'],
          hints: [
            'Interest earned: 7% of 800, plus 4% of 200.',
            'Earned is 56 + 8 = 64. Interest paid is 2% of 900 = 18.',
          ],
          solution: 'Earned: 0.07 × 800 = 56, plus 0.04 × 200 = 8, so 64. Paid: 0.02 × 900 = 18. Net interest income = 64 − 18 = $46 million. On $1,000 million of earning assets, the margin is 4.6%.',
          after: 'That 4.6% margin pays the staff and the losses. A margin that thin is why a bank cares so much about credit risk.',
        },
      },
      {
        solve: {
          title: 'How big a loan loss can it take?',
          prompt: 'A bank has $2,000 million in assets, $160 million in equity and $1,000 million in loans. If a share of the loans default and nothing is recovered, what percent must default to wipe out the equity?',
          answer: 16,
          unit: 'percent',
          hints: [
            'Equity is the cushion. A loss equal to equity leaves it at zero.',
            'Divide the cushion, 160, by the loans, 1,000.',
          ],
          solution: 'The loss that erases equity is $160 million. As a share of the $1,000 million loan book, 160 ÷ 1,000 = 0.16, which is 16%. Regulators watch this cushion closely.',
          after: 'Sixteen percent. A bad recession can get near that in a weak loan book. Hold that thought for lesson four.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a bank’s equity, and why does a bank with lots of leverage fail so easily?',
          example: 'Equity is assets minus liabilities, the cushion for losses. With leverage of ten, a loss of 10% of assets wipes it out.',
        },
      },
      { say: 'Everything else in this class, rates, derivatives, crises, is a story about this one balance sheet and the people who trust it.' },
    ],
    recap: [
      'A bank’s assets are its loans and securities. Deposits are its liabilities, and equity is the cushion for losses.',
      'It earns net interest income: what loans pay, minus what deposits cost.',
      'It carries credit, interest rate and liquidity risk. Leverage makes small losses large.',
      'FDIC insurance covers $250,000 per depositor, per bank, per ownership category, which keeps most people from running.',
    ],
    words: [
      { term: 'balance sheet', means: 'A list of what a firm owns (assets) and owes (liabilities), with the difference as equity' },
      { term: 'equity', means: 'Assets minus liabilities; the owners’ cushion that absorbs losses first' },
      { term: 'net interest income', means: 'Interest a bank earns on loans and securities minus interest it pays' },
      { term: 'leverage', means: 'Assets divided by equity; how much a bank has borrowed per dollar of its own' },
      { term: 'liquidity risk', means: 'The danger that cash is needed sooner than assets can be turned into it' },
      { term: 'bank run', means: 'Many depositors withdrawing at once, fearing the bank cannot pay' },
      { term: 'FDIC', means: 'The U.S. agency that insures bank deposits up to $250,000 per depositor, per bank, per category' },
    ],
    homework: {
      deed: 'Read one real bank’s balance sheet and find its leverage',
      how: 'Search for the latest annual report or quarterly filing of a large U.S. bank (the investor-relations page, or SEC EDGAR). Find total assets, total deposits and total equity. Compute assets ÷ equity. Write down which share of assets is loans.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'fin303-2',
    title: 'Interest rates and the yield curve',
    minutes: 13,
    goals: [
      'Break a nominal interest rate into inflation, real return and risk',
      'Read a yield curve and say what an inverted one is hinting at',
      'Compute a credit spread and a bond’s price move from its duration',
    ],
    steps: [
      {
        say: 'An interest rate is the price of borrowing money for a length of time. Almost every price in finance leans on it. Today we learn to read it.',
        board: {
          title: 'Interest Rates and the Yield Curve',
          lines: [
            'What a rate is made of',
            'Treasuries, the benchmark',
            'The yield curve, drawn by maturity',
            'What an inverted curve says',
            'Spreads, and what a rate move does to a bond',
          ],
        },
      },
      {
        say: 'A lender wants three things: to keep their buying power, a real reward for waiting, and extra for the risk of not being repaid.',
        board: {
          title: 'What is in a rate',
          lines: [
            'Nominal rate ≈ real rate + expected inflation + risk premium',
            'Real 2% + inflation 3% + risk 1% = 6%',
            'Treasuries carry almost no default risk',
            'Real rate ≈ nominal − expected inflation',
          ],
        },
      },
      { say: 'The Treasury borrows with bills (a year or less), notes (two to ten years) and bonds (twenty or thirty). Its yields are the benchmark.' },
      {
        say: 'Now line them up. A yield curve plots the yield of Treasuries against their maturity, all on one day. Here is an illustrative one.',
        board: {
          title: 'A normal yield curve (illustrative)',
          lines: [
            '3-month   4.0%',
            '2-year    4.2%',
            '5-year    4.4%',
            '10-year   4.7%',
            '30-year   5.0%',
          ],
        },
      },
      { say: 'Normally it slopes upward. Lenders ask more to tie up money longer, because more can go wrong, and inflation and rates can change.' },
      {
        say: 'One idea explains much of the shape: the expectations idea. A long yield is roughly the average of the short yields expected over its life.',
        board: {
          title: 'Expectations',
          lines: [
            'Today’s 1-year yield: 3%',
            'Expected 1-year yield next year: 5%',
            '2-year yield ≈ average = (3% + 5%) ÷ 2 = 4%',
            'Plus a term premium for the risk of waiting',
          ],
        },
      },
      {
        check: {
          ask: 'The 1-year yield is 4% today, and the market expects the 1-year yield to be 6% next year. About what is the 2-year yield, ignoring any term premium?',
          replies: ['4%', '5%', '6%', '10%'],
          right: 1,
          why: 'The 2-year yield is about the average of the two one-year rates: (4 + 6) ÷ 2 = 5%. Expected rising rates give an upward-sloping curve.',
        },
      },
      {
        say: 'Sometimes the curve flips. Short yields rise above long ones. That is an inverted curve, and the market is saying something specific.',
        board: {
          title: 'An inverted curve (illustrative)',
          lines: [
            '3-month   5.3%',
            '2-year    4.8%',
            '10-year   4.2%',
            '10-year minus 2-year = 4.2 − 4.8 = −0.6 points',
            'The market expects short rates to fall',
          ],
        },
      },
      { say: 'Short rates are high because the central bank holds them up. Long rates are lower because investors expect them to fall, often as growth slows.' },
      { say: 'An inverted curve has often come before a recession. But it is a hint, not a clock. The delay varies, and it has given false alarms.' },
      {
        lab: {
          title: 'Three moods of the curve',
          at: 1,
          intro: 'Come over to the price board. Odalys has chalked three yield curves on the glass, and she wants you to read each one.',
          steps: [
            { do: 'Read the normal curve', see: 'Short yields low, long yields higher, a gentle upward slope. Odalys: “Lenders get paid more for waiting. The market expects steady conditions.”' },
            {
              do: 'Read the inverted curve',
              ask: 'It shows a 3-month yield of 5.3% and a 10-year of 4.2%. What is 10-year minus 3-month?',
              replies: ['+1.1 points', '−1.1 points', '−9.5 points'],
              right: 1,
              why: '4.2 − 5.3 = −1.1 points. A negative spread between the long and the short end is what inversion means.',
            },
            {
              do: 'Ask what the inversion is saying',
              ask: 'What is the market most likely pricing in?',
              replies: ['Short rates will fall later', 'Short rates will rise later', 'Long bonds are safer than short ones'],
              right: 0,
              why: 'Long yields are the average of expected short yields. If long yields sit below short ones, the market expects short rates to come down.',
            },
            { do: 'Cut the short-term rate', see: 'The front of the curve drops sharply, the back barely moves, and the curve steepens. The central bank controls the short end; the market sets the long end.' },
          ],
          record: 'In your own words: why would investors accept a lower yield for ten years than for three months?',
          after: 'They are betting that today’s high short rate will not last. Good. You can read it now.',
        },
      },
      {
        say: 'Companies borrow at a premium over the Treasury. That gap is the credit spread, quoted in basis points, hundredths of a percent.',
        board: {
          title: 'Credit spread',
          lines: [
            'Spread = corporate yield − Treasury yield (same maturity)',
            '1 basis point (bp) = 0.01%',
            'Corporate 6.5%, Treasury 4.0%: spread 2.5% = 250 bp',
            'Wider spread = more fear of default',
          ],
        },
      },
      {
        say: 'A rate move reprices every bond. Rule of thumb: price change ≈ −duration × yield change. Duration 7, yield up 1 point: price down about 7%.',
      },
      {
        check: {
          ask: 'A bond fund has a duration of 5. Yields fall by 2 percentage points. About what happens to its price?',
          replies: ['Falls about 10%', 'Rises about 10%', 'Rises about 2.5%', 'Falls about 2%'],
          right: 1,
          why: 'Price change ≈ −5 × (−2%) = +10%. Falling yields lift bond prices. It is an approximation, and it fades for big moves.',
        },
      },
      { pause: 'Any questions? Spreads and duration trip up everyone the first time, so ask now.' },
      {
        solve: {
          title: 'The real rate',
          prompt: 'A one-year certificate pays 5% a year. Expected inflation is 3%. Using the rule “real rate ≈ nominal − expected inflation,” what is the approximate real rate, in percent?',
          answer: 2,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The nominal rate is what you are paid in dollars. Take out what inflation eats.',
            '5 − 3 = ?',
          ],
          solution: 'Real rate ≈ nominal − expected inflation = 5% − 3% = 2%. The exact version is 1.05 ÷ 1.03 − 1 = 1.94%, close enough for quick work.',
          after: 'Two percent real. If inflation came in at 5%, your real return would be nothing, which is why savers watch it.',
        },
      },
      {
        solve: {
          title: 'The two-year yield',
          prompt: 'The one-year Treasury yields 4% today. Investors expect the one-year yield a year from now to be 6%. Using the expectations idea, with no term premium, what is the two-year yield, in percent?',
          answer: 5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Average the two one-year rates.',
            '(4 + 6) ÷ 2.',
          ],
          solution: 'The two-year yield is about the average of the one-year rate now and the one expected next year: (4% + 6%) ÷ 2 = 5%. Compounding exactly gives √(1.04 × 1.06) − 1 = 4.995%.',
          after: 'Five percent. A rising curve is the market saying it expects higher short rates ahead.',
        },
      },
      {
        solve: {
          title: 'A credit spread',
          prompt: 'A 10-year corporate bond yields 6.8%. The 10-year Treasury yields 4.3%. What is the credit spread, in basis points?',
          answer: 250,
          unit: 'basis points',
          accept: ['250 bp', '250 bps', '2.5'],
          hints: [
            'Subtract the Treasury yield from the corporate yield.',
            '6.8 − 4.3 = 2.5 points. One point is 100 basis points.',
          ],
          solution: '6.8% − 4.3% = 2.5 percentage points. Each percentage point is 100 basis points, so the spread is 250 bp.',
          after: 'Two hundred fifty. Watch that number swell in a panic: it is the market’s fear gauge for companies.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a yield curve plot, and what does it mean when it inverts?',
          example: 'It plots yields against maturity on one day. An inverted curve has short yields above long ones, which suggests the market expects rates to fall, often in a slowdown.',
        },
      },
      { say: 'Next time we leave bonds for a harder subject: contracts that bet on prices, and how companies use them to protect themselves.' },
    ],
    recap: [
      'A nominal rate is roughly the real rate plus expected inflation plus a risk premium.',
      'The yield curve plots Treasury yields by maturity. A long yield is about the average of expected short rates, plus a term premium.',
      'An inverted curve has often come before recessions, but it is only a hint with no fixed timing.',
      'A credit spread is a corporate yield minus a Treasury yield. Price change ≈ −duration × yield change.',
    ],
    words: [
      { term: 'yield curve', means: 'A plot of Treasury yields against their maturities on one day' },
      { term: 'inverted curve', means: 'A curve where short-term yields are above long-term yields' },
      { term: 'real rate', means: 'A nominal rate minus expected inflation' },
      { term: 'term premium', means: 'Extra yield for lending for longer' },
      { term: 'credit spread', means: 'A corporate bond’s yield minus the Treasury yield of the same maturity' },
      { term: 'basis point', means: 'One hundredth of a percentage point, 0.01%' },
      { term: 'duration', means: 'A measure of a bond’s price sensitivity to a change in yield' },
    ],
    homework: {
      deed: 'Look up today’s Treasury yield curve and read its shape',
      how: 'Open the U.S. Treasury’s daily yield curve page. Write down the 3-month, 2-year, 10-year and 30-year yields. Compute 10-year minus 2-year. Say in two sentences whether the curve is normal, flat or inverted, and what that suggests.',
      link: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'fin303-3',
    title: 'Derivatives and managing risk',
    minutes: 14,
    goals: [
      'Describe a futures contract, a call and a put, and a swap',
      'Compute the payoff of a call at expiration, premium included',
      'Say how a hedger and a speculator use the same contract',
    ],
    steps: [
      {
        say: 'A derivative is a contract whose value comes from something else: a price, a rate, an index. At bottom, it is an agreement about the future.',
        board: {
          title: 'Derivatives and Managing Risk',
          lines: [
            'A contract whose value is derived from something else',
            'Forwards and futures: an obligation',
            'Options: a right, not an obligation',
            'Swaps: trading one stream of payments for another',
            'Hedging and speculating',
          ],
        },
      },
      { say: 'Start with a story. A baker needs wheat in three months. A farmer will have wheat in three months. Neither knows the price then. Both hate that.' },
      { say: 'So they agree today: in three months the farmer delivers at $6 a bushel and the baker pays $6, whatever the market does. That is a forward.' },
      {
        say: 'A futures contract is a forward made standard and traded on an exchange. Copy the main facts.',
        board: {
          title: 'Futures',
          lines: [
            'Standard size: wheat is 5,000 bushels a contract',
            'Exchange-traded; a clearinghouse stands between the two sides',
            'Margin: a good-faith deposit, a small part of the value',
            'Marked to market: gains and losses settled every day',
            'Long = agrees to buy. Short = agrees to sell',
          ],
        },
      },
      {
        check: {
          ask: 'A baker buys wheat futures at $6, then the price rises to $7 by delivery. The market price is $7. What does the baker’s futures position do?',
          replies: ['It loses $1 a bushel', 'It gains $1 a bushel, offsetting the dearer wheat', 'It has no effect', 'It cancels the contract'],
          right: 1,
          why: 'The long position gains $1 a bushel. Paying $7 for the wheat and earning $1 on the contract nets $6, the price locked in. That is a hedge.',
        },
      },
      {
        say: 'An option is different. It gives you a right, not an obligation. You pay a price for that right, called the premium.',
        board: {
          title: 'Options',
          lines: [
            'Call: the right to BUY at the strike price',
            'Put: the right to SELL at the strike price',
            'Premium: what you pay for the option',
            'Expiration: the date the right ends',
            'The buyer’s most you can lose is the premium',
          ],
        },
      },
      {
        say: 'Here is a call, worked out. Strike $50, premium $3 a share, at expiration. If the stock is under $50 you walk away. Above it, you exercise.',
        board: {
          title: 'Call: strike 50, premium 3',
          lines: [
            'Profit per share = max(price − 50, 0) − 3',
            'Stock at 45:  0 − 3 = −3   (you lose the premium)',
            'Stock at 53:  3 − 3 =  0   (break even: 50 + 3)',
            'Stock at 58:  8 − 3 = +5',
            'One contract covers 100 shares',
          ],
        },
      },
      { say: 'The buyer’s loss is capped at the premium. The seller keeps the premium but can lose a great deal. Risk moved. It did not vanish.' },
      {
        check: {
          ask: 'You own a stock bought at $100 and buy a put with strike $90 for $2 a share. The stock falls to $70. What is your net loss per share?',
          replies: ['$30', '$22', '$12', '$2'],
          right: 2,
          why: 'The stock loses $30. The put pays $90 − $70 = $20, and you paid $2 for it. Net loss: 30 − 20 + 2 = $12. Without the put you would have lost $30.',
        },
      },
      {
        lab: {
          title: 'Placing a call order',
          at: 2,
          intro: 'Come over to the order desk. Winston has a ticket on the slate. We will buy one call and watch where the stock goes.',
          steps: [
            { do: 'Read the order ticket', see: 'Buy 1 call, strike $50, expires in 30 days, premium $3.00 a share. One contract is 100 shares, so the ticket shows a cost of $300.' },
            {
              do: 'Check the most you can lose',
              ask: 'What is the most you can lose on this call?',
              replies: ['$300', '$5,000', 'Unlimited'],
              right: 0,
              why: 'A buyer can lose only the premium, $3 × 100 = $300, no matter how far the stock falls.',
            },
            {
              do: 'Fast-forward: the stock is $58',
              ask: 'What is your profit on the contract?',
              replies: ['$800', '$500', '$300'],
              right: 1,
              why: 'The call is worth $8 a share at expiration (58 − 50). Subtract the $3 premium: $5 a share, or $500 on 100 shares.',
            },
            { do: 'Fast-forward: the stock is $45', see: 'The call expires worthless and you lose the full $300 premium. Winston: “Cheap is not the same as likely. You paid for a chance and this time it did not come.”' },
            {
              do: 'Compare with owning 100 shares bought at $50',
              ask: 'At $45, which lost less money?',
              replies: ['The shares', 'The call', 'They lost the same'],
              right: 1,
              why: 'The shares lost $5 × 100 = $500. The call lost $300. But at $58 the shares would have made $800, more than the call. Each fits a different goal.',
            },
          ],
          record: 'In your own words: when would you buy a put, and when a call?',
          after: 'Good. An option is insurance or a bet depending on what you already hold. Never buy one you cannot afford to lose.',
        },
      },
      {
        say: 'A swap trades one stream of payments for another. The most common: one side pays a fixed rate, the other a floating rate.',
        board: {
          title: 'An interest rate swap',
          lines: [
            'Notional $10 million (never exchanged)',
            'You pay fixed 4%; you receive floating',
            'Floating averages 5% over the year',
            'You receive 5% − 4% = 1%: $100,000',
            'A firm with a floating-rate loan is protected',
          ],
        },
      },
      { say: 'Why swap? A firm with a floating-rate loan fears rising rates, and a swap fixes its cost. The other side may want the opposite. Both hedge.' },
      { say: 'A speculator, with no wheat or loan, uses the same contract to bet on price. Leverage makes swings large, and margin calls can force a sale.' },
      { say: 'Exchange-traded contracts have a clearinghouse behind them. Private deals carry counterparty risk: the other side may not pay.' },
      { pause: 'Any questions? The payoff arithmetic matters most, so say so if any step is shaky.' },
      {
        solve: {
          title: 'A wheat futures gain',
          prompt: 'You are long one wheat futures contract of 5,000 bushels. The price rises by $0.20 a bushel. What do you gain, in dollars?',
          answer: 1000,
          unit: 'dollars',
          accept: ['$1,000', '1000.00'],
          hints: [
            'The gain is the price change times the bushels in the contract.',
            '0.20 × 5,000.',
          ],
          solution: 'Gain = $0.20 × 5,000 bushels = $1,000. A short position would have lost the same amount, because futures are zero-sum.',
          after: 'A thousand dollars on a 20-cent move. That is leverage, since only a small margin was posted.',
        },
      },
      {
        solve: {
          title: 'A call’s profit',
          prompt: 'You buy 1 call contract (100 shares), strike $40, premium $2.50 a share. At expiration the stock is $48. What is your total profit, in dollars?',
          answer: 550,
          unit: 'dollars',
          accept: ['$550'],
          hints: [
            'Value at expiration per share: price minus strike.',
            '48 − 40 = 8. Subtract the premium, 2.50, then multiply by 100.',
          ],
          solution: 'Per share: (48 − 40) − 2.50 = 5.50. For 100 shares: 5.50 × 100 = $550. Break-even was $42.50.',
          after: 'Five hundred fifty. Notice you only profit once the stock clears the strike by more than the premium.',
        },
      },
      {
        solve: {
          title: 'A swap settlement',
          prompt: 'You pay a fixed 3% and receive floating on a $20 million notional swap. Floating averages 4.5% over the year. What do you receive net, in dollars, for the year?',
          answer: 300000,
          unit: 'dollars',
          accept: ['$300,000', '300000.00'],
          hints: [
            'Net rate: floating received minus fixed paid.',
            '4.5% − 3% = 1.5%. Apply it to $20 million.',
          ],
          solution: 'Net rate = 4.5% − 3.0% = 1.5%. 0.015 × $20,000,000 = $300,000. Only the net amount changes hands, not the notional.',
          after: 'Three hundred thousand. If floating had averaged 2%, you would have paid instead.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how can the same futures contract be a hedge for one person and a gamble for another?',
          example: 'A baker who needs wheat uses it to lock the price, which lowers risk. A trader with no wheat uses it to bet, which adds risk.',
        },
      },
      { say: 'Derivatives do not create risk. They move it from people who do not want it to people who will take it for a price.' },
    ],
    recap: [
      'A forward or future is an obligation to trade at a set price on a set date. Futures are standardized, margined and marked to market daily.',
      'An option is a right, not an obligation. A call buys, a put sells, and the buyer’s loss is limited to the premium.',
      'A call’s profit at expiration is max(price − strike, 0) minus the premium, and it breaks even at strike plus premium.',
      'A swap exchanges payment streams, as with fixed for floating. Hedgers cut risk with these contracts; speculators add it.',
    ],
    words: [
      { term: 'derivative', means: 'A contract whose value comes from another price, rate or index' },
      { term: 'futures contract', means: 'A standard, exchange-traded agreement to buy or sell at a set price on a set date' },
      { term: 'margin', means: 'A good-faith deposit that backs a futures position' },
      { term: 'call option', means: 'The right to buy an asset at the strike price' },
      { term: 'put option', means: 'The right to sell an asset at the strike price' },
      { term: 'premium', means: 'The price paid for an option' },
      { term: 'swap', means: 'An agreement to exchange one stream of payments for another' },
      { term: 'hedge', means: 'A position taken to offset another risk' },
    ],
    homework: {
      deed: 'Price one real option and work out its break-even',
      how: 'On a brokerage or finance site, pick a large stock. Find a call about a month out and note its strike and premium (the ask, per share). Write the break-even price, the most you could lose per contract, and the profit if the stock rises 10%. Do not trade.',
      link: 'https://www.theocc.com/Company-Information/Documents-and-Archives/Options-Disclosure-Document',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'fin303-4',
    title: 'Regulation, crises and the Fed’s tools',
    minutes: 14,
    goals: [
      'Say why financial rules exist and name four tools they use',
      'List the Fed’s main tools and what each one does',
      'Explain how leverage and short-term funding turned losses into a crisis',
    ],
    steps: [
      {
        say: 'Last lesson. We have seen that finance is built on trust and borrowed money. Today: what keeps it standing, and the times it fell.',
        board: {
          title: 'Regulation, Crises and the Fed',
          lines: [
            'Why finance is regulated',
            'The tools: insurance, capital, supervision, a backstop',
            'What the Fed can do',
            'Anatomy of the 2007–09 crisis',
            'A run in the modern day',
          ],
        },
      },
      { say: 'Why regulate? When a bank fails, the damage spreads. Depositors panic, lenders stop lending, and healthy firms starve.' },
      {
        say: 'In the early 1930s thousands of U.S. banks failed. Congress answered with deposit insurance (the FDIC) and the SEC. Four tools came of it.',
        board: {
          title: 'Four tools of the rules',
          lines: [
            '1. Deposit insurance: stops most runs',
            '2. Capital rules: owners must keep a cushion',
            '3. Supervision and stress tests: look before it breaks',
            '4. A lender of last resort: the central bank',
          ],
        },
      },
      { say: 'Capital rules matter most. A bank must hold minimum equity against its assets, and riskier assets need more. We measured that cushion earlier.' },
      {
        say: 'Now the Fed. By law its job is maximum employment and stable prices, and it aims for 2% inflation. Here are its tools.',
        board: {
          title: 'The Fed’s tools',
          lines: [
            'Target range for the federal funds rate (banks’ overnight loans)',
            'Interest on reserves: sets a floor under that rate',
            'Buying or selling securities (QE and QT)',
            'Discount window: lends to banks, the last resort',
            'Reserve requirements: set to zero since March 2020',
          ],
        },
      },
      { say: 'The FOMC picks a target range for the federal funds rate and steers it with the interest it pays on reserves. Loan rates follow.' },
      {
        check: {
          ask: 'A bank is sound but short of cash in a panic and cannot borrow elsewhere. Which Fed tool is meant for it?',
          replies: ['Quantitative easing', 'Raising the target range', 'The discount window', 'Reserve requirements'],
          right: 2,
          why: 'The discount window lends directly to banks against collateral. It is the lender of last resort. QE buys securities to ease conditions across the whole market.',
        },
      },
      {
        say: 'Now a crisis, taken apart. The 2007–09 story had a long fuse. Copy the chain, step by step.',
        board: {
          title: 'The chain of 2007–09',
          lines: [
            '1. Cheap credit; U.S. house prices climb for years',
            '2. Lenders loosen standards, including subprime loans',
            '3. Loans bundled into securities, sold worldwide',
            '4. Banks and funds borrow heavily to hold them',
            '5. House prices fall; the securities lose value',
          ],
        },
      },
      { say: 'Losses hit firms with thin equity and short-term borrowing. Nobody knew who held the bad assets, so lenders stopped lending to everyone.' },
      { say: 'Lehman Brothers failed on September 15, 2008. The next day a big money market fund holding its debt fell below a dollar a share.' },
      { say: 'The response: by December 2008 the Fed cut its target to nearly zero and lent emergency cash. Congress passed a $700 billion rescue fund.' },
      {
        check: {
          ask: 'Which pairing best describes what made 2007–09 so destructive?',
          replies: ['Too little borrowing, so banks lent too little', 'Losses on securities, magnified by leverage and short-term funding', 'A shortage of Treasury bills', 'Deposit insurance that was too generous'],
          right: 1,
          why: 'Thin capital meant modest losses wiped firms out, and short-term funding could vanish overnight. The same pattern shows up in many crises.',
        },
      },
      {
        lab: {
          title: 'The chain of cups',
          at: 0,
          intro: 'Come over to the demonstration table. Five brass cups stand in a row, each one a lender to the next. Watch what a crack does.',
          steps: [
            { do: 'Let the first cup lose 10% of its water', see: 'Its water was borrowed, with only a thin layer of its own metal. It cannot repay its lender in full, so the second cup now has a hole.' },
            { do: 'Watch the second and third cups', see: 'Each one has a thin layer of its own metal, so each hole is larger than the last. By the third cup it is empty. Leverage turned a small loss into a collapse.' },
            { do: 'Thicken every cup’s base', see: 'With a thicker base, the first loss is absorbed in the first cup, and the chain holds. Winston: “That is all capital rules are. A thicker base.”' },
            {
              do: 'Name the rule the thick base stands for',
              ask: 'Which of the four tools is the thickened base?',
              replies: ['Capital requirements', 'Deposit insurance', 'Open market operations'],
              right: 0,
              why: 'Thicker bases are more equity against assets, which is exactly what capital requirements force.',
            },
            { do: 'Pour in water from the central bank’s can', see: 'Cups that are sound but short on cash borrow against good collateral, so none must dump everything at once. Lend freely, at a penalty rate, against good collateral: an old rule from 1873.' },
          ],
          record: 'In your own words: which of the four tools would have helped most in the chain of cups, and why?',
          after: 'Each tool fixes a different weakness. None works alone, and each has a cost, because a safer system also lends less.',
        },
      },
      { say: 'In March 2023 Silicon Valley Bank failed. Its long-dated bonds had lost value as rates rose, and most deposits were above the insured limit.' },
      { say: 'Uninsured depositors left within days, helped by phones and social media. Same pattern as always: borrow short, hold long, thin cushion, and a spark.' },
      { pause: 'Any questions? This is the part that ends up in the news, so ask what you like.' },
      {
        solve: {
          title: 'The wipeout',
          prompt: 'A firm holds $750 of assets on $30 of equity, borrowing the rest. What percent fall in the value of its assets wipes out the equity?',
          answer: 4,
          unit: 'percent',
          hints: [
            'The equity is the cushion. A loss equal to it leaves nothing.',
            'Divide 30 by 750.',
          ],
          solution: 'Equity is $30. The assets can fall by $30 before it is zero. As a share of $750, that is 30 ÷ 750 = 0.04, which is 4%. Leverage here is 25 to 1.',
          after: 'Four percent. A price drop that small would not make the news. It ends the firm.',
        },
      },
      {
        solve: {
          title: 'A small fall, a big loss',
          prompt: 'A fund holds $400 of assets on $20 of its own equity. Its assets fall 3%. What percent of its original equity is lost?',
          answer: 60,
          unit: 'percent',
          hints: [
            'First find the dollar loss on the assets.',
            '3% of 400 is 12. Compare it with the 20 of equity.',
          ],
          solution: 'Loss = 0.03 × 400 = $12. That is 12 ÷ 20 = 0.60, so the fund loses 60% of its equity on a 3% fall in prices. Leverage is 20 to 1.',
          after: 'Three percent became sixty. That is why lenders flee a leveraged firm at the first sign of trouble.',
        },
      },
      {
        explain: {
          ask: 'Explain how a bank can fail even when most of its loans and securities are good.',
          look: ['liquidity', 'run', 'deposits', 'short-term', 'equity', 'leverage'],
          model: 'A bank borrows short-term, since deposits can leave any day, and holds long-term assets. If many depositors withdraw at once it must sell assets fast, perhaps at a loss. With thin equity, even a small loss can leave it unable to pay.',
        },
      },
      { say: 'That is the market and its institutions. You can now read a bank, a curve, a contract and a crisis. The news will make more sense.' },
    ],
    recap: [
      'Finance is regulated because one failure spreads. Tools: deposit insurance, capital rules, supervision, and a lender of last resort.',
      'The Fed sets a target range for the federal funds rate, pays interest on reserves, buys or sells securities and lends at the discount window.',
      'Crises tend to follow a pattern: cheap credit, loose lending, leverage, short-term funding, then a drop in prices and a loss of trust.',
      'Leverage makes small losses large: with 20-to-1 leverage, a 3% fall in assets takes 60% of equity.',
    ],
    words: [
      { term: 'capital requirement', means: 'A rule that a bank hold a minimum amount of equity against its assets' },
      { term: 'federal funds rate', means: 'The rate at which banks lend reserves to each other overnight; the Fed’s main target' },
      { term: 'lender of last resort', means: 'A central bank that lends to sound banks when no one else will' },
      { term: 'quantitative easing', means: 'The central bank buying securities in bulk to lower long-term rates' },
      { term: 'stress test', means: 'A check of whether a bank could survive a severe imagined downturn' },
      { term: 'subprime', means: 'Lending to borrowers with weaker credit histories' },
      { term: 'securitization', means: 'Bundling loans into securities that are sold to investors' },
    ],
    homework: {
      deed: 'Read the Fed’s latest statement and say what it did and why',
      how: 'Find the most recent FOMC statement on the Federal Reserve’s site. Write down the target range for the federal funds rate and whether it changed. Write three sentences: what the Fed said about inflation, about jobs, and what it said it would watch next.',
      link: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bank has $200 million in assets and $16 million of equity. By what percent would the value of its assets have to fall to wipe out the equity?',
    replies: ['4%', '8%', '16%', '20%'],
    right: 1,
    why: 'Equity is the cushion. A fall in assets equal to 16 million leaves nothing: 16 ÷ 200 = 8%. Leverage here is 12.5 to 1.',
  },
  {
    ask: 'On a bank’s balance sheet, which of these is a liability?',
    replies: ['A mortgage the bank made', 'Its cash at the Federal Reserve', 'Your checking account balance', 'Treasury bonds it owns'],
    right: 2,
    why: 'Your balance is money the bank owes you on demand. Loans, reserves and securities are things the bank owns, so they are assets.',
  },
  {
    ask: 'A bank has $500 million in loans earning 5% and $500 million in deposits costing 2%. Ignoring everything else, what is its net interest income?',
    replies: ['$10 million', '$25 million', '$35 million', '$15 million'],
    right: 3,
    why: 'Interest earned: 0.05 × 500 = 25 million. Interest paid: 0.02 × 500 = 10 million. Net: 25 − 10 = $15 million.',
  },
  {
    ask: 'The 3-month Treasury yields 5.2% and the 10-year yields 4.1%. What does this inverted curve most likely say about market expectations?',
    replies: ['Short-term rates will fall later', 'Short-term rates will keep rising', 'Inflation will accelerate', 'Banks will lend more'],
    right: 0,
    why: 'A long yield is about the average of expected short yields. A long yield below short ones means the market expects short rates to come down.',
  },
  {
    ask: 'A corporate bond yields 7.1% and a Treasury of the same maturity yields 4.6%. What is the credit spread?',
    replies: ['2.5 basis points', '250 basis points', '25 basis points', '1,150 basis points'],
    right: 1,
    why: '7.1 − 4.6 = 2.5 percentage points. One point is 100 basis points, so the spread is 250 bp.',
  },
  {
    ask: 'A one-year bond pays a nominal 6% and inflation is expected to be 4%. What is the approximate real rate?',
    replies: ['10%', '4%', '2%', '6%'],
    right: 2,
    why: 'Real rate ≈ nominal − expected inflation = 6% − 4% = 2%. The 10% answer adds them instead of taking inflation out.',
  },
  {
    ask: 'A wheat farmer worried that the price will fall before harvest wants to lock in today’s price. What should the farmer do?',
    replies: ['Buy wheat futures', 'Buy a call option on wheat', 'Wait and sell at harvest', 'Sell wheat futures'],
    right: 3,
    why: 'Selling (shorting) futures fixes a selling price. If wheat falls, the gain on the futures offsets the lower sale price. Buying futures would double the risk.',
  },
  {
    ask: 'An investor buys a put option for a $4 premium. What is the most they can lose on it, per share?',
    replies: ['$4', 'The stock’s full price', 'Unlimited', '$0'],
    right: 0,
    why: 'The buyer’s loss is capped at the premium paid. The put can expire worthless, but nothing can take more than the price of the option.',
  },
  {
    ask: 'A sound bank is short of cash during a panic and no private lender will help. Which tool is meant for this?',
    replies: ['Raising the target range', 'Quantitative tightening', 'The discount window', 'FDIC insurance'],
    right: 2,
    why: 'The discount window lets the Fed lend to banks against collateral. It is the lender-of-last-resort tool.',
  },
  {
    ask: 'Which best sums up how the 2007–09 crisis grew from falling house prices into a worldwide freeze?',
    replies: ['Banks held too much Treasury debt', 'Losses on mortgage securities hit firms with thin equity and short-term funding', 'The Fed raised rates too slowly in 2008', 'Depositors withdrew because of low savings rates'],
    right: 1,
    why: 'Mortgage-linked losses landed on highly leveraged firms that relied on short-term funding. Lenders pulled back from everyone, and the freeze spread.',
  },
];
