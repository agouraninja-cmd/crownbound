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
          after: 'Sixteen percent. Few banks ever lose that much, but the weakest do. Hold that thought for lesson four.',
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
          title: 'A three-year yield',
          prompt: 'The one-year Treasury yields 3% today. Investors expect the one-year yield to be 4% a year from now and 5% two years from now. With no term premium, what is the three-year yield, in percent?',
          answer: 4,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Average the three one-year rates: today’s and the two expected ones.',
            '(3 + 4 + 5) ÷ 3.',
          ],
          solution: 'The three-year yield is about the average of the three one-year rates: (3% + 4% + 5%) ÷ 3 = 4%. Compounding exactly gives (1.03 × 1.04 × 1.05)^(1/3) − 1, which is also about 4.0%.',
          after: 'Four percent. A rising curve is the market saying it expects higher short rates ahead.',
        },
      },
      {
        solve: {
          title: 'A credit spread',
          prompt: 'A 10-year corporate bond yields 6.8%. The 10-year Treasury yields 4.3%. What is the credit spread, in basis points?',
          answer: 250,
          unit: 'basis points',
          accept: ['250 bp', '250 bps'],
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
          ask: 'A baker buys wheat futures at $6. By delivery the market price of wheat has risen to $7. What does the baker’s futures position do?',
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
            'The most a buyer can lose is the premium',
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
      link: 'https://www.theocc.com',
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
        say: 'In the early 1930s thousands of U.S. banks failed. Congress answered with deposit insurance (the FDIC) and the SEC. Today’s rules rest on four tools.',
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
            'Interest paid on reserves: the main dial for that rate',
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
          ask: 'Which best describes what made 2007–09 so destructive?',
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
              replies: ['Capital requirements', 'Deposit insurance', 'The lender of last resort'],
              right: 0,
              why: 'Thicker bases are more equity against assets, which is exactly what capital requirements force.',
            },
            { do: 'Pour in water from the central bank’s can', see: 'Sound cups short on cash borrow against good collateral, so none must dump everything. Lend freely, at a penalty rate, against good collateral: Walter Bagehot’s rule, from 1873.' },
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'fin303-5',
    title: 'Practice: reading a bank’s numbers',
    minutes: 13,
    goals: [
      'Compute ROA, ROE, the efficiency ratio and loan-to-deposit from a bank’s results',
      'Explain how leverage links ROA to ROE',
      'Spot the usual mistakes in comparing two banks',
    ],
    steps: [
      {
        say: 'Unit one taught you what a bank is. Now you practice reading one. Analysts do it every quarter with the same handful of ratios.',
        board: {
          title: 'Reading a Bank’s Numbers',
          lines: [
            'Return on assets (ROA)',
            'Return on equity (ROE)',
            'Efficiency ratio',
            'Loan-to-deposit ratio',
            'Why a good ROE can hide a risk',
          ],
        },
      },
      {
        say: 'Here is a year at Harbor Bank. Copy the figures. Everything is in millions of dollars.',
        board: {
          title: 'Harbor Bank, one year ($ millions)',
          lines: [
            'Assets 5,000   Loans 3,200   Deposits 4,100',
            'Equity 450',
            'Net interest income 150, fee income 40',
            'Operating expenses 120',
            'Net income 40',
          ],
        },
      },
      { say: 'Return on assets is net income over assets. Forty over 5,000 is 0.8%. It asks how much profit each dollar of the bank’s size produced.' },
      { say: 'Return on equity is net income over equity. Forty over 450 is 8.9%. It asks what the owners earned on their own money.' },
      {
        say: 'The two are tied together by leverage. ROE is ROA times assets over equity. Watch the numbers line up.',
        board: {
          title: 'ROA, leverage and ROE',
          lines: [
            'ROE = ROA × (assets ÷ equity)',
            '0.8% × (5,000 ÷ 450) = 0.8% × 11.1',
            'ROE = 8.9%',
            'More leverage lifts ROE, and risk with it',
          ],
        },
      },
      {
        check: {
          ask: 'Two banks both report a 12% ROE. Bank A has an ROA of 1.2%. Bank B has an ROA of 0.6%. Which one is using more leverage?',
          replies: ['Bank A', 'Bank B', 'Neither, since the ROEs are equal', 'You cannot tell without their loans'],
          right: 1,
          why: 'ROE = ROA × leverage. Bank A needs leverage of 10 to reach 12%. Bank B needs 20. Same ROE, but Bank B got there by borrowing more.',
        },
      },
      { say: 'So never judge a bank by ROE alone. An ordinary ROA with heavy leverage posts a fine ROE right up until the first bad year.' },
      {
        say: 'Next, the cost side. The efficiency ratio is operating expenses over revenue, where revenue is net interest income plus fees. Here, 120 over 190.',
        board: {
          title: 'Efficiency and funding',
          lines: [
            'Efficiency = expenses ÷ (NII + fee income)',
            '120 ÷ 190 = 63%. Lower is better',
            'Loan-to-deposit = 3,200 ÷ 4,100 = 78%',
            'Equity-to-assets = 450 ÷ 5,000 = 9%',
          ],
        },
      },
      { say: 'Lower is better for efficiency. It is the cost of earning one dollar of revenue. Loan-to-deposit asks how much of the deposits are already lent out.' },
      { say: 'Equity-to-assets is leverage turned upside down. At 9%, this bank holds about 11 dollars of assets per dollar of equity, the 11.1 we just used.' },
      {
        check: {
          ask: 'A bank’s loan-to-deposit ratio rises from 78% to 98% in two years. What is the main thing to worry about?',
          replies: ['Its profit must have fallen', 'Less cushion of unlent deposits if people withdraw', 'Its fee income is too high', 'Its leverage fell'],
          right: 1,
          why: 'At 98%, almost every deposit dollar is out on loan. A burst of withdrawals would have to be met by selling assets or borrowing, which is liquidity risk.',
        },
      },
      {
        say: 'Now the mistakes people really make. Learn them, and you will catch them in other people’s work, and in your own.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Comparing ROE across banks with different leverage',
            'Treating a one-time gain as if it repeats',
            'Reading a falling efficiency ratio as worse',
            'Mixing a quarter’s income with a year’s equity',
          ],
        },
      },
      { say: 'The last one bites often. A quarter’s net income of 10 is not 10 for the year. Multiply a typical quarter by four to annualize it before you compare.' },
      {
        solve: {
          title: 'Annualize, then ROE',
          prompt: 'A bank earned $12 million in one typical quarter. Its equity is $600 million. Annualize the income, then find its ROE, in percent.',
          answer: 8,
          unit: 'percent',
          hints: [
            'Four quarters in a year: multiply the quarter by four first.',
            'Annual income is 48. Divide by equity, 600.',
          ],
          solution: 'Annual net income ≈ 12 × 4 = $48 million. ROE = 48 ÷ 600 = 0.08, or 8%. Using 12 alone would have given a wrong 2%.',
          after: 'Eight percent, not two. The unit of time matters as much as the arithmetic.',
        },
      },
      { pause: 'Any questions so far? Next you do two on your own, with a different bank.' },
      { say: 'When two routes to a number agree, trust it. When they disagree, you have a mistake to find. Use both routes whenever you can.' },
      {
        solve: {
          title: 'Bank B’s ROE',
          prompt: 'Bank B, in millions: net interest income 300, fee income 100, expenses 240, net income 90, assets 10,000, equity 800. What is its ROE, in percent?',
          answer: 11.25,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'ROE is net income over equity. The other figures are for the next step.',
            '90 ÷ 800.',
          ],
          solution: 'ROE = 90 ÷ 800 = 0.1125, which is 11.25%. ROA is 90 ÷ 10,000 = 0.9%, so leverage is 10,000 ÷ 800 = 12.5, and 0.9% × 12.5 = 11.25%.',
          after: 'And it matches the ROA times leverage route. When two routes agree you can trust the number.',
        },
      },
      {
        solve: {
          title: 'Bank B’s efficiency ratio',
          prompt: 'Same Bank B: net interest income 300, fee income 100, expenses 240. What is its efficiency ratio, in percent?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Revenue is net interest income plus fee income.',
            'Expenses 240 over revenue 400.',
          ],
          solution: 'Revenue = 300 + 100 = 400. Efficiency = 240 ÷ 400 = 0.60, or 60%. It spends 60 cents to earn a dollar, better than Harbor’s 63 cents.',
          after: 'Sixty cents on the dollar. Harbor spends 63, so Bank B runs a little leaner.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you tell whether a bank’s high ROE came from good business or from heavy leverage?',
          example: 'Look at ROA and the equity multiplier. If ROA is ordinary and assets are 20 times equity, the ROE comes from leverage, and a small loss could hurt.',
        },
      },
      { say: 'Remember, ratios are clues, not verdicts. They tell you where in the filing to look next.' },
    ],
    recap: [
      'ROA is net income over assets. ROE is net income over equity. ROE = ROA × assets ÷ equity.',
      'The efficiency ratio is expenses over net interest income plus fees. Lower is better.',
      'A high loan-to-deposit ratio means little liquidity cushion.',
      'Annualize before you compare, and never compare ROE across banks without looking at leverage.',
    ],
    words: [
      { term: 'ROA', means: 'Return on assets: net income divided by total assets' },
      { term: 'ROE', means: 'Return on equity: net income divided by equity' },
      { term: 'efficiency ratio', means: 'Operating expenses divided by revenue; lower means a leaner bank' },
      { term: 'loan-to-deposit ratio', means: 'Loans divided by deposits; how much of the deposits are lent out' },
      { term: 'annualize', means: 'Scale a part of a year’s result up to a full year, such as a quarter times four' },
    ],
    homework: {
      deed: 'Compute ROA, ROE and the efficiency ratio for one real bank',
      how: '1. Pick a large U.S. bank and find its latest quarterly earnings release or annual report (its investor-relations page, or SEC EDGAR). 2. Copy net income, total assets, total equity, net interest income, fee (noninterest) income and noninterest expense. 3. If the figures are for a quarter, multiply net income by four. 4. Compute ROA, ROE, leverage and the efficiency ratio. 5. Write three sentences saying what the numbers suggest.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'fin303-6',
    title: 'Practice: bond prices, duration and spreads',
    minutes: 14,
    goals: [
      'Price a short bond from its coupon and the market yield',
      'Estimate a price change from duration',
      'Convert a yield gap to basis points and sanity-check any answer',
    ],
    steps: [
      {
        say: 'Lesson two said that bond prices fall when yields rise. Today you put numbers on it, and learn to check an answer before you trust it.',
        board: {
          title: 'Bond Drills',
          lines: [
            'Price from a yield',
            'The feel test, before you calculate',
            'Price change from duration',
            'Spreads in basis points',
            'Why long bonds swing more',
          ],
        },
      },
      { say: 'A bond’s price is the present value of its payments at today’s market yield. Coupons come along the way, and the face value returns at the end.' },
      {
        say: 'Price a two-year bond. Face 1,000, a 5% coupon paid once a year, and the market yield is 4%. Copy each step.',
        board: {
          title: 'Price a 2-year bond',
          lines: [
            'Face 1,000, coupon 5% a year, market yield 4%',
            'Year 1: 50 ÷ 1.04 = 48.08',
            'Year 2: 1,050 ÷ 1.04² = 970.79',
            'Price ≈ $1,018.86 (round only at the end)',
          ],
        },
      },
      { say: 'The coupon, 5%, is above the market yield, 4%. Buyers should pay more than face. A price above 1,000 was the right guess before any arithmetic.' },
      { say: 'Prices and yields are quoted every day, and they move in opposite directions. Duration is the exchange rate between the two.' },
      {
        say: 'Make that a habit. Guess the side first. It catches most slips, like a coupon left out or a face value added twice.',
        board: {
          title: 'The feel test',
          lines: [
            'Coupon above yield: price above face',
            'Coupon equal to yield: price at face',
            'Coupon below yield: price below face',
            'Guess the side, then calculate',
          ],
        },
      },
      {
        check: {
          ask: 'A bond pays a 3% coupon while market yields for its kind are 5%. Before any arithmetic, where will its price sit?',
          replies: ['Above face', 'At face', 'Below face', 'It cannot be told'],
          right: 2,
          why: 'Its coupon is below what new bonds pay, so buyers want a discount. The price must fall below face until its return matches the market’s.',
        },
      },
      {
        say: 'Duration turns a change in yield into a change in price. A bond with a duration of six loses about six percent for each full point the yield rises.',
        board: {
          title: 'Duration drill',
          lines: [
            'Price change ≈ −duration × yield change',
            'Duration 6, yield up 0.5 point (50 bp)',
            '−6 × 0.5% = −3%',
            '$1,000 bond falls to about $970',
          ],
        },
      },
      { say: 'It is a straight-line guess. It is close for small moves. For big moves the true price falls a little less, a cushion called convexity.' },
      {
        lab: {
          title: 'The bond seesaw',
          at: 1,
          intro: 'Come to the price board. It shows a 5-year bond and a 20-year bond, both with a 4% coupon. We will move yields and watch.',
          steps: [
            { do: 'Read both bonds at a 4% yield', see: 'Both prices read 1,000. The coupon equals the yield, so each sells at face.' },
            { do: 'Raise the yield to 5%', see: 'The 5-year bond drops to 956.71, down 4.3%. The 20-year bond drops to 875.38, down 12.5%.' },
            {
              do: 'Drop the yield to 3%',
              ask: 'What happens to the 5-year bond’s price?',
              replies: ['It falls to about 957', 'It rises to about 1,046', 'It stays at 1,000'],
              right: 1,
              why: 'A lower yield makes the fixed 4% coupon more valuable, so the price rises above face. The 5-year price is 1,045.80.',
            },
            {
              do: 'Compare the two bonds',
              ask: 'Why did the 20-year bond move so much more than the 5-year?',
              replies: ['It has a higher credit risk', 'Its payments are far off, so a yield change compounds for longer', 'Its face value is bigger'],
              right: 1,
              why: 'Both have the same coupon and face. The 20-year bond’s money arrives later, so discounting at a new yield changes its value by more. That is duration.',
            },
          ],
          record: 'In your own words: if you expected yields to rise, would you hold a 2-year or a 20-year bond?',
          after: 'That is duration risk, made of brass. Bond managers choose how much of it to carry on purpose.',
        },
      },
      { say: 'That is why central banks watch long bonds. A small change in yield is a large change in price when the payments are far away.' },
      { say: 'Spreads go in basis points. A corporate bond at 6.4% and a Treasury at 4.1% differ by 2.3 points. One point is 100 basis points, so the spread is 230.' },
      {
        check: {
          ask: 'A corporate bond yields 6.8%. A Treasury of the same maturity yields 4.9%. What is the credit spread?',
          replies: ['19 basis points', '190 basis points', '1.9 basis points', '1,190 basis points'],
          right: 1,
          why: '6.8 − 4.9 = 1.9 percentage points, and each point is 100 basis points, so 190. Mixing up percent and basis points is the most common spread error.',
        },
      },
      {
        say: 'Here are the traps in bond math. Most are one of these four.',
        board: {
          title: 'Mistakes in bond math',
          lines: [
            '0.5% is 50 basis points, not 5',
            'Leaving the face value out of the last payment',
            'Using duration for a very large move',
            'Getting the side wrong: re-check the feel test',
          ],
        },
      },
      {
        check: {
          ask: 'Two bonds have durations of 2 and 8. Yields rise one point. Which bond loses more, roughly?',
          replies: ['The duration-2 bond', 'Both lose the same', 'It depends only on the coupon', 'The duration-8 bond'],
          right: 3,
          why: 'Price change ≈ −duration × yield change. The duration-8 bond loses about 8%, the duration-2 bond about 2%.',
        },
      },
      { say: 'Bond people do three things all day: price it, estimate the move, check the answer. The checking is what keeps them out of trouble.' },
      {
        explain: {
          ask: 'Explain to a friend why a bond’s price falls when market yields rise.',
          look: ['fixed', 'coupon', 'yield', 'buyers', 'price'],
          model: 'A bond’s coupon is fixed. When new bonds pay a higher yield, nobody will pay full price for the old, lower coupon, so its price falls until its return matches the market’s.',
        },
      },
      { pause: 'Any questions? Now two problems on your own. Guess the side first, then calculate.' },
      {
        solve: {
          title: 'Price a 2-year bond',
          prompt: 'A 2-year bond has face $1,000 and pays a 6% coupon once a year. The market yield is 5%. What is its price, in dollars?',
          answer: 1018.59,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Coupon above yield, so the price should be above 1,000. Discount 60 for one year and 1,060 for two.',
            '60 ÷ 1.05 is 57.14. Now 1,060 ÷ 1.05².',
          ],
          solution: '60 ÷ 1.05 = 57.14. 1,060 ÷ 1.1025 = 961.45. Price = 57.14 + 961.45 ≈ $1,018.59. It sits above 1,000, as the feel test said.',
          after: 'Above face, just as the coupon-above-yield test promised.',
        },
      },
      {
        solve: {
          title: 'A move by duration',
          prompt: 'A bond priced at $1,000 has a duration of 7. Yields rise by 0.5 of a percentage point. About what is its new price, in dollars?',
          answer: 965,
          unit: 'dollars',
          hints: [
            'Price change ≈ −duration × yield change.',
            '−7 × 0.5% = −3.5%. Take that off 1,000.',
          ],
          solution: 'The change is −7 × 0.5% = −3.5%. 3.5% of 1,000 is 35, so the price is about $965.',
          after: 'Thirty-five dollars lost for half a point. That is why bond funds wobble when rates move.',
        },
      },
    ],
    recap: [
      'A bond’s price is the present value of its coupons and face at the market yield. Guess the side with the feel test first.',
      'Price change ≈ −duration × yield change. It is a straight-line guess, best for small moves.',
      'One percentage point is 100 basis points. Convert before you compare spreads.',
      'Longer bonds have more duration, so the same yield move hurts them more.',
    ],
    words: [
      { term: 'present value', means: 'What future payments are worth today, discounted at a rate' },
      { term: 'feel test', means: 'A quick guess of whether a price is above, at or below face, made before calculating' },
      { term: 'duration', means: 'A bond’s sensitivity to yield changes; its percent price move for a one-point yield change' },
      { term: 'convexity', means: 'The curve in the price–yield link; why duration overstates a loss and understates a gain' },
      { term: 'basis point', means: 'One hundredth of a percentage point' },
    ],
    homework: {
      deed: 'Price a bond at five yields in a spreadsheet and chart the result',
      how: '1. Open Google Sheets or Excel. 2. In column A list yields 3%, 4%, 5%, 6% and 7%. 3. In column B use =-PV(A1,5,40,1000) and fill down: a 5-year bond, $40 coupon, $1,000 face. 4. Check that the price at 4% is exactly 1,000. 5. Make a line chart of price against yield. 6. Write one sentence on the shape you see: it is a curve, not a straight line.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'fin303-7',
    title: 'Practice: option payoffs and hedges',
    minutes: 14,
    goals: [
      'Compute the profit of a long put, a protective put and a covered call, premium included',
      'Count the futures contracts a hedger needs',
      'Choose which side of a hedge a producer or a buyer takes',
    ],
    steps: [
      {
        say: 'Lesson three gave you the contracts. Today you work their payoffs until you can do them in your head, premium included.',
        board: {
          title: 'Payoffs You Can Draw',
          lines: [
            'Payoff = value at expiration minus what you paid',
            'Long put, protective put, covered call',
            'One option covers 100 shares',
            'Hedging with futures: how many contracts',
          ],
        },
      },
      { say: 'A standard stock option covers 100 shares. Premiums are quoted per share. Forget to multiply by 100 and you are off by a hundredfold.' },
      {
        say: 'A put gains when the stock falls. You buy a put with a strike of 40 for a premium of 2.50. The stock ends at 32.',
        board: {
          title: 'Long put',
          lines: [
            'Payoff = max(strike − price, 0) − premium',
            'Strike 40, premium 2.50, stock ends at 32',
            '(40 − 32) − 2.50 = 5.50 a share',
            '× 100 = $550 on one contract',
            'Stock ends at 45: put expires, you lose $250',
          ],
        },
      },
      {
        check: {
          ask: 'You buy a put with strike 60 for a premium of 3. The stock ends at 52. What is your profit per share?',
          replies: ['$5', '$8', '$3', '$11'],
          right: 0,
          why: 'The put is worth 60 − 52 = 8 at expiration. You paid 3 for it, so you made 8 − 3 = $5 a share. The $8 answer forgets the premium.',
        },
      },
      { say: 'Owners of stock combine options with their shares in two classic ways. The first is the protective put. It is insurance on a stock you own.' },
      {
        say: 'You own 100 shares you bought at 50. You buy a put struck at 48 for 1.50. Work out the worst case.',
        board: {
          title: 'Protective put',
          lines: [
            'Own 100 shares bought at $50',
            'Buy a put, strike $48, premium $1.50',
            'Worst case a share: (50 − 48) + 1.50 = $3.50',
            'Worst case in all: $350',
            'Upside stays open, less the premium',
          ],
        },
      },
      { say: 'The insurance has a deductible: the gap between your cost and the strike, plus the premium. You pay the premium whether or not the stock ever falls.' },
      { say: 'Every payoff here is a line with a bend at the strike. Sketch it on paper first and the numbers fall out almost by themselves.' },
      { say: 'The second is the covered call. You own the stock and sell a call above the price. You collect a premium now and give up the gains above the strike.' },
      {
        say: 'You own 100 shares bought at 50. You sell a call struck at 55 and collect 2.',
        board: {
          title: 'Covered call',
          lines: [
            'Own 100 shares bought at $50',
            'Sell a call, strike $55, premium $2',
            'Best case a share: (55 − 50) + 2 = $7',
            'Break-even: 50 − 2 = $48',
            'Above 55 you stop gaining',
          ],
        },
      },
      {
        check: {
          ask: 'In a covered call, what do you give up in return for the premium?',
          replies: ['Protection against a big drop', 'Gains above the strike price', 'Ownership of the shares today', 'Your right to sell the stock'],
          right: 1,
          why: 'If the stock soars past the strike, your shares are called away at the strike. You keep the premium but miss the rise. The premium cushions a small drop only.',
        },
      },
      {
        say: 'Now futures. A hedge starts with counting. A corn contract is 5,000 bushels. A farmer with 60,000 bushels to sell in the fall divides.',
        board: {
          title: 'Hedging with futures',
          lines: [
            'Farmer sells 60,000 bushels in the fall',
            'One corn contract = 5,000 bushels',
            '60,000 ÷ 5,000 = 12 contracts, sold',
            'Price falls 50¢: the crop loses $30,000',
            'Futures gain $30,000; basis risk is the small gap left',
          ],
        },
      },
      { say: 'The hedger takes the opposite side of the risk. The farmer fears a price fall, so the farmer sells. A cereal maker who fears a price rise would buy.' },
      {
        check: {
          ask: 'A cereal maker will need wheat in three months and fears the price will rise. What is the hedge?',
          replies: ['Sell wheat futures', 'Buy wheat futures', 'Sell a call on wheat', 'Do nothing, since hedges never help'],
          right: 1,
          why: 'Buying futures locks in today’s price. If wheat rises, the gain on the futures offsets the higher cost. Selling futures would double the exposure.',
        },
      },
      {
        explain: {
          ask: 'Explain why a protective put costs money even when it is never used, and what you get for that cost.',
          look: ['insurance', 'premium', 'worst case', 'floor', 'downside'],
          model: 'The premium is the price of insurance. If the stock never falls, the put expires worthless and the premium is gone. But it put a floor under the loss, so the worst case was known from the start.',
        },
      },
      { pause: 'Any questions? Now two on your own. Write the pieces down, and watch for the factor of 100.' },
      {
        solve: {
          title: 'The worst case of a protective put',
          prompt: 'You own 100 shares bought at $80 and buy one put with strike $75 for a premium of $2 a share. What is your largest possible loss, in dollars?',
          answer: 700,
          unit: 'dollars',
          hints: [
            'Per share: the drop from 80 to the strike, plus the premium.',
            '(80 − 75) + 2 = 7 a share. Now count the shares.',
          ],
          solution: 'Per share, the most you can lose is (80 − 75) + 2 = $7. For 100 shares that is 7 × 100 = $700, however far the stock falls.',
          after: 'Seven hundred dollars is the most it can cost you. That was the insurance you bought.',
        },
      },
      {
        solve: {
          title: 'The best case of a covered call',
          prompt: 'You bought 100 shares at $30, then sold one call with strike $33 for a premium of $1 a share. What is your largest possible profit, in dollars?',
          answer: 400,
          unit: 'dollars',
          hints: [
            'Best case: the stock is at or above the strike. You gain from 30 to 33, plus the premium.',
            '(33 − 30) + 1 = 4 a share, times 100.',
          ],
          solution: 'Per share, the most you can make is (33 − 30) + 1 = $4. For 100 shares that is 4 × 100 = $400. Past $33 you gain nothing more.',
          after: 'Four hundred dollars is the ceiling. You traded the sky for a premium.',
        },
      },
      { say: 'Hedging does not make money. It trades some of the chance for some of the certainty. Keep that trade honest and you will use it well.' },
    ],
    recap: [
      'An option profit is its payoff minus the premium paid, per share. Multiply by 100 for a contract.',
      'A protective put sets a floor on loss. A covered call earns a premium and caps the gain.',
      'Contracts needed = quantity to hedge ÷ the size of one contract.',
      'A producer who fears a price fall sells futures. A buyer who fears a rise buys them.',
    ],
    words: [
      { term: 'protective put', means: 'A put bought on stock you own, setting a floor on your loss' },
      { term: 'covered call', means: 'A call sold on stock you own, earning a premium and capping your gain' },
      { term: 'contract size', means: 'How much of the underlying one contract covers, such as 100 shares or 5,000 bushels' },
      { term: 'basis risk', means: 'The risk that a hedge and the thing hedged do not move exactly together' },
      { term: 'hedger', means: 'Someone who uses a contract to reduce a risk they already have' },
    ],
    homework: {
      deed: 'Draw the profit of one option strategy on paper, as a table and a chart',
      how: '1. Pick a strategy from today: long put, protective put or covered call. 2. Make up round numbers for the stock price, strike and premium. Do not trade. 3. In a spreadsheet or on paper list ending stock prices from 20% below to 20% above today’s price. 4. Compute the profit per share at each price, premium included. 5. Draw the chart. 6. Mark the break-even and the worst and best cases.',
      link: 'https://www.theocc.com',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'fin303-8',
    title: 'Practice: stress tests, leverage and the Fed',
    minutes: 14,
    goals: [
      'Run a capital stress test and find the ratio afterward',
      'Show what leverage does to a small fall in asset value',
      'Say how each Fed move should push yields',
    ],
    steps: [
      {
        say: 'Lesson four told the story of crises. Today you do the arithmetic regulators run: what a bad year does to a bank’s cushion.',
        board: {
          title: 'Stress Tests and the Fed',
          lines: [
            'Capital ratio = capital ÷ risk-weighted assets',
            'A stress test runs a bad year on paper',
            'Leverage multiplies a small fall',
            'Liquidity coverage',
            'Reading the Fed’s moves',
          ],
        },
      },
      { say: 'Regulators measure capital against risk-weighted assets, where riskier loans count more. Common equity must be at least 4.5% of them, plus buffers.' },
      {
        say: 'A stress test is simple in shape. Start with the cushion, apply a bad year, and see what is left.',
        board: {
          title: 'A stress test, step by step',
          lines: [
            'Start: capital 44, risk-weighted assets 400',
            'Ratio now: 44 ÷ 400 = 11%',
            'Bad year: loan losses 18, earnings 6',
            'Capital after: 44 − 18 + 6 = 32',
            'Ratio after: 32 ÷ 400 = 8%',
          ],
        },
      },
      { say: 'The ratio fell three points in one bad year. The bank survives, but with a thinner cushion. Finding that out in advance is the whole purpose.' },
      { say: 'Real tests are bigger. The Fed publishes severe scenarios, like a deep recession with falling home and stock prices, and shows how banks fare.' },
      {
        check: {
          ask: 'A bank has capital of 60 and risk-weighted assets of 500. In a bad year it loses 25 and earns 5. What is its capital ratio afterward?',
          replies: ['8%', '10%', '12%', '5%'],
          right: 0,
          why: 'Capital after = 60 − 25 + 5 = 40. Then 40 ÷ 500 = 8%. The 12% answer is the ratio before the bad year.',
        },
      },
      { say: 'Leverage works on funds as it does on banks. A fund with 30 dollars of assets per dollar of its own equity loses 60% of its equity on a 2% fall.' },
      { say: 'Some investment banks ran near 30 to 1 before 2008, so this example is not far-fetched. It is close to what happened.' },
      {
        say: 'Copy the rule. It is one line, and it explains why trouble starts in the most leveraged corners.',
        board: {
          title: 'Leverage drill',
          lines: [
            'Equity loss % = asset loss % × leverage',
            'Leverage 30×, assets fall 2%',
            '2% × 30 = 60% of equity gone',
            'At 50×, a 2% fall wipes it out',
          ],
        },
      },
      { say: 'Liquidity has a test too. The liquidity coverage ratio compares liquid assets with thirty days of outflows. It should be at least 100%.' },
      {
        check: {
          ask: 'A bank holds $120 million of high-quality liquid assets and expects $100 million of net outflows over thirty days. Its coverage ratio is...',
          replies: ['83%', '100%', '120%', '220%'],
          right: 2,
          why: 'Coverage = liquid assets ÷ outflows = 120 ÷ 100 = 120%. Above 100%, so it passes. Flipping the fraction would give the wrong 83%.',
        },
      },
      { say: 'The Fed now. When it buys Treasuries in bulk (quantitative easing), it adds reserves and pushes long yields down. Selling or run-off does the reverse.' },
      {
        say: 'Keep a table of the Fed’s tools and their usual effect. When you read a Fed statement you will use it at once.',
        board: {
          title: 'Reading the Fed',
          lines: [
            'Raise the target rate: borrowing costs up, demand cools',
            'Cut it: the reverse',
            'Buy bonds (QE): reserves up, long yields down',
            'Let bonds run off (QT): long yields tend up',
            'Always: what did it do, and what will it watch?',
          ],
        },
      },
      {
        check: {
          ask: 'The Fed says it will let its bond holdings shrink faster. All else equal, what tends to happen to long-term yields?',
          replies: ['They fall', 'They rise', 'They stay exactly the same', 'They turn negative'],
          right: 1,
          why: 'Less Fed buying and fewer reserves means fewer buyers of long bonds, so prices tend to ease and yields rise. Other news can push the other way.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do regulators test a bank against a bad year that has not happened?',
          example: 'A bank is weakest when losses come, and it is too late to fix then. A test on paper shows who needs more capital while there is still time to add it.',
        },
      },
      { pause: 'Any questions? Now two problems on your own: a stress test, then leverage.' },
      {
        solve: {
          title: 'A stress test',
          prompt: 'A bank has capital of $72 million and risk-weighted assets of $800 million. In the scenario it loses $40 million and earns $10 million. What is its capital ratio afterward, in percent?',
          answer: 5.25,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            'Capital after = capital − losses + earnings.',
            '72 − 40 + 10 = 42. Divide by 800.',
          ],
          solution: 'Capital after = 72 − 40 + 10 = $42 million. Ratio = 42 ÷ 800 = 0.0525, or 5.25%. It started at 9%. Only 0.75 point above the 4.5% minimum.',
          after: 'Five and a quarter percent. Above the minimum, but this bank would be told to add capital.',
        },
      },
      {
        solve: {
          title: 'Leverage bites',
          prompt: 'A fund holds assets worth 25 times its equity. Its assets fall 3%. What percent of its equity is lost?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Equity loss % = asset loss % × leverage.',
            '3 × 25.',
          ],
          solution: 'Equity loss = 3% × 25 = 75%. Three-quarters of the owners’ money gone from a small fall in prices.',
          after: 'Three quarters of the equity, from a 3% dip. That is leverage doing its job.',
        },
      },
      { say: 'One habit to keep: after every result, ask which assumption could be wrong. In a stress test it is usually how bad the bad year is.' },
    ],
    recap: [
      'A stress test: capital after = capital − losses + earnings, then divide by risk-weighted assets.',
      'Equity loss % = asset loss % × leverage. High leverage turns small dips into wipe-outs.',
      'The liquidity coverage ratio is liquid assets over thirty days of outflows; it should be at least 100%.',
      'Rate hikes and bond run-off tend to lift yields; cuts and bond buying tend to lower them.',
    ],
    words: [
      { term: 'risk-weighted assets', means: 'A bank’s assets counted by riskiness, so riskier loans count for more' },
      { term: 'stress test', means: 'A paper test of how a bank would hold up in a very bad scenario' },
      { term: 'capital ratio', means: 'A bank’s capital divided by its risk-weighted assets' },
      { term: 'liquidity coverage ratio', means: 'High-quality liquid assets divided by net cash outflows over thirty days' },
      { term: 'quantitative easing', means: 'Large central-bank purchases of bonds to push long-term yields down' },
    ],
    homework: {
      deed: 'Stress one real bank’s capital ratio with a loss of 2% of its assets',
      how: '1. Find a large U.S. bank’s latest earnings release or filing. 2. Copy its common equity tier 1 (CET1) capital, its risk-weighted assets and its CET1 ratio. 3. Check that capital divided by risk-weighted assets matches the ratio it reports. 4. Subtract a loss equal to 2% of risk-weighted assets from capital and compute the new ratio. 5. Say in two sentences whether the bank would stay above 4.5% and above the buffer it reports.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'fin303-9',
    title: 'On the job: a small-business loan file',
    minutes: 14,
    goals: [
      'Work through a loan request with the five Cs, the DSCR and a cushion test',
      'Say what makes a lending decision fair and legal',
      'Write a short recommendation a credit committee could act on',
    ],
    steps: [
      {
        say: 'Unit three is the job. You are a junior loan officer at a community bank. A baker walks in and asks for $150,000. Here is how it is handled.',
        board: {
          title: 'The Loan Officer’s File',
          lines: [
            'A request arrives with documents',
            'The five Cs of credit',
            'Debt service coverage ratio (DSCR)',
            'The cushion: how far can income fall?',
            'The credit memo, and fair lending',
          ],
        },
      },
      { say: 'Maple Street Bakery wants $150,000 for ovens and a van, over five years at 8%. She brings tax returns, a profit and loss statement and price quotes.' },
      {
        say: 'Bankers sort every request into five Cs. Copy them. Each one is a question you must be able to answer from a document.',
        board: {
          title: 'The five Cs',
          lines: [
            'Character: record of paying, honesty, experience',
            'Capacity: can the business repay from its cash flow?',
            'Capital: the owner’s own money at stake',
            'Collateral: what the bank can sell if repayment fails',
            'Conditions: the purpose, the market, the economy',
          ],
        },
      },
      { say: 'Capacity matters most. Collateral is only a second way out. Bankers would rather be repaid from cash flow than sell an oven at auction.' },
      { say: 'Capacity is measured by the debt service coverage ratio: cash available for debts, divided by the year’s loan payments. One means exact break-even.' },
      {
        say: 'The loan at 8% over five years costs about $3,040 a month. Copy the working.',
        board: {
          title: 'DSCR',
          lines: [
            'DSCR = net operating income ÷ annual debt service',
            'Payment: about $3,040 a month',
            'Annual debt service: 3,040 × 12 = $36,480',
            'Operating income: $60,000 a year',
            'DSCR = 60,000 ÷ 36,480 = 1.64',
          ],
        },
      },
      { say: 'Many lenders want about 1.25 or more. Policies differ. Below one, the business cannot cover its payments from operations alone.' },
      {
        check: {
          ask: 'A business earns $90,000 a year and its loan payments would be $60,000 a year. What is its DSCR?',
          replies: ['0.67', '1.25', '1.5', '2.5'],
          right: 2,
          why: 'DSCR = income ÷ debt service = 90,000 ÷ 60,000 = 1.5. The 0.67 answer turns the fraction upside down, and 1.25 is a typical lender minimum, not this case.',
        },
      },
      { say: 'Next, the cushion. A good officer asks how far income can fall before the payments are not covered. Bakeries have slow months.' },
      {
        say: 'The cushion is income minus debt service, as a share of income. Hers is large.',
        board: {
          title: 'The cushion',
          lines: [
            'Cushion = (income − debt service) ÷ income',
            '(60,000 − 36,480) ÷ 60,000 = 39%',
            'Income can fall 39% and she just breaks even',
            'Ask what the worst months look like',
          ],
        },
      },
      { say: 'On the job you build this in Excel or Google Sheets, with her tax returns and statements beside it, and check the figures against each other.' },
      { say: 'Many small loans are backed by the Small Business Administration, which in its 7(a) program guarantees part of a bank’s loan.' },
      {
        check: {
          ask: 'Which statement about collateral is right?',
          replies: ['It is the main source of repayment', 'It is a backup if cash flow fails', 'Banks never require it', 'It replaces the need to show capacity'],
          right: 1,
          why: 'Loans are meant to be repaid from cash flow. Collateral is the second way out, and selling it is costly and slow. It cannot replace capacity.',
        },
      },
      { say: 'Fairness is law. In the U.S., the Equal Credit Opportunity Act bars choosing by race, religion, sex, marital status, age and other protected traits.' },
      { say: 'A decline comes with a notice, usually written, giving the reasons or how to ask for them. Pointing to a path, like a smaller loan, beats a bare no.' },
      {
        note: {
          prompt: 'List the five Cs in your notebook and, for each, one document or question that would tell you about it.',
          example: 'Character: credit report. Capacity: tax returns and the profit and loss. Capital: the owner’s down payment. Collateral: the equipment list. Conditions: why now.',
        },
      },
      { pause: 'Any questions? Then a short writing task, and two problems on your own.' },
      {
        code: {
          title: 'Recommend to the credit committee',
          kind: 'write',
          prompt: 'Write four to six sentences to the credit committee about Maple Street Bakery. Give the request, the DSCR of 1.64, the 39% cushion, one risk and your recommendation.',
          starter: 'The bakery wants a loan.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'States the DSCR of 1.64', uses: '1\\.64' },
            { name: 'States the 39% cushion', uses: '39' },
            { name: 'Names one risk', uses: 'risk', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
          ],
          hints: [
            'Lead with your recommendation, then the numbers that support it.',
            'Give the request, the DSCR and the cushion in one or two sentences. Then name one risk, like a slow season, and one condition.',
          ],
          solution: 'I recommend approving the $150,000 equipment loan to Maple Street Bakery. The request is for five years at 8%, with payments of about $3,040 a month. Her operating income of $60,000 gives a DSCR of 1.64, above our 1.25 minimum. Income could fall about 39% before payments go uncovered. The main risk is a slow season, since the bakery depends on one location. I recommend requiring annual financial statements as a condition.',
          review: 'Look for a clear recommendation first, the DSCR and cushion stated correctly, one real risk, and plain wording a committee can read quickly.',
          after: 'That is a credit memo in miniature. Committees read the first two lines, so yours opened with the decision.',
        },
      },
      {
        solve: {
          title: 'How far can income fall?',
          prompt: 'A landscaper earns $80,000 a year and would pay $50,000 a year in loan payments. By what percent can income fall before it only just covers the payments?',
          answer: 37.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Cushion = (income − debt service) ÷ income.',
            '(80,000 − 50,000) ÷ 80,000.',
          ],
          solution: 'Cushion = (80,000 − 50,000) ÷ 80,000 = 30,000 ÷ 80,000 = 0.375, or 37.5%. Income can fall that far before the DSCR hits 1.0.',
          after: 'Thirty-seven and a half percent. Decent, but a landscaper has a winter, so ask about it.',
        },
      },
      {
        solve: {
          title: 'Count the old debts too',
          prompt: 'A shop earns $45,000 a year. It already pays $5,000 a year on old debts and would pay $40,000 a year on the new loan. What is its DSCR with both?',
          answer: 1,
          accept: ['1.0', '1.00'],
          hints: [
            'DSCR uses all the debt payments, old and new.',
            'Debt service is 5,000 + 40,000.',
          ],
          solution: 'Total debt service = 5,000 + 40,000 = $45,000. DSCR = 45,000 ÷ 45,000 = 1.0. There is no cushion at all, so most lenders would decline or reduce the loan.',
          after: 'A DSCR of exactly one. Without the old debts it looked fine. That is why you count them all.',
        },
      },
    ],
    recap: [
      'A loan file is judged by the five Cs: character, capacity, capital, collateral and conditions. Capacity comes first.',
      'DSCR = net operating income ÷ annual debt service, counting every debt. Many lenders want about 1.25 or more.',
      'The cushion shows how far income can fall before payments are missed.',
      'Lending decisions must be fair under the law, and a decline is explained in writing.',
    ],
    words: [
      { term: 'DSCR', means: 'Debt service coverage ratio: operating income divided by yearly loan payments' },
      { term: 'five Cs', means: 'Character, capacity, capital, collateral and conditions: the checklist of credit' },
      { term: 'collateral', means: 'An asset the lender can sell if the loan is not repaid' },
      { term: 'credit memo', means: 'A short document that sets out a loan request and a recommendation for the committee' },
      { term: 'underwriting', means: 'The work of judging a loan’s risk before it is made' },
    ],
    homework: {
      deed: 'Build a one-sheet DSCR calculator and test it on the bakery',
      how: '1. In Google Sheets or Excel make inputs for loan amount, yearly rate, years and annual operating income. 2. Compute the monthly payment with =PMT(rate/12, years*12, -amount). 3. Multiply by 12 for annual debt service. 4. Compute DSCR and the cushion. 5. Test it with $150,000, 8%, 5 years and $60,000: you should get about 1.64 and 39%. 6. Save it, and try two other loans of your own invention.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'fin303-10',
    title: 'On the job: the interest-rate gap report',
    minutes: 14,
    goals: [
      'Build a repricing gap and estimate the change in net interest income',
      'Explain how deposit beta can change the answer',
      'Write the result as a short email a CFO can use',
    ],
    steps: [
      {
        say: 'You are an analyst on the bank’s asset-liability committee, ALCO. The CFO emails: if the Fed raises rates a full point, what happens to our margin?',
        board: {
          title: 'The Gap Report',
          lines: [
            'Sort assets and liabilities by when they reprice',
            'Gap = rate-sensitive assets − rate-sensitive liabilities',
            'Change in NII ≈ gap × change in rates',
            'Then ask which assumption could be wrong',
          ],
        },
      },
      { say: 'You will answer with a gap report built in a spreadsheet from the bank’s loan and deposit files. Each line is sorted by when its rate can next change.' },
      {
        say: 'Here is Harbor Bank’s one-year picture. Copy the table. Everything is in millions.',
        board: {
          title: 'Harbor Bank gap, one year ($ millions)',
          lines: [
            'Floating loans 300 + short securities 100 = assets 400',
            'CDs 200 + money market 250 + borrowings 150 = 600',
            'Gap = 400 − 600 = −200',
            'Rates +1 point: −200 × 1% = −$2.0 million',
          ],
        },
      },
      { say: 'A negative gap means more liabilities than assets reprice within the year. The bank is liability-sensitive, and rising rates squeeze its margin first.' },
      {
        check: {
          ask: 'A bank has a positive one-year gap. Rates rise. All else equal, what happens to its net interest income?',
          replies: ['It rises', 'It falls', 'It stays the same', 'It depends only on loan losses'],
          right: 0,
          why: 'A positive gap means more assets than liabilities reprice within the year. Asset income climbs faster than funding costs, so net interest income rises.',
        },
      },
      { say: 'Now the catch. Not every liability moves one for one with market rates. The share of a rate change passed on to depositors is the deposit beta.' },
      { say: 'Checking accounts pay almost nothing and barely move: a beta near zero. CDs reprice close to one. Banks estimate betas from their own history.' },
      {
        say: 'Rerun the same bank with a beta of 0.5 on its liabilities. Watch what the sign does.',
        board: {
          title: 'Same bank, with a deposit beta',
          lines: [
            'Liabilities pass through only 50% of a rate rise',
            'Assets: 400 × 1% = +4.0',
            'Liabilities: 600 × 1% × 0.5 = +3.0 of extra cost',
            'Net: +4.0 − 3.0 = +$1.0 million',
            'The sign flipped. Assumptions decide the answer',
          ],
        },
      },
      { say: 'The same bank went from losing 2 million to gaining 1 million with no change in its balance sheet. So every gap report lists its assumptions.' },
      {
        check: {
          ask: 'Your CFO wants a single number for the effect of a one-point rise. What is the best reply?',
          replies: ['One number, with no mention of assumptions', 'A range under two or three beta assumptions, with the assumptions stated', 'Refuse, because the future is uncertain', 'The textbook’s answer'],
          right: 1,
          why: 'A good analyst gives the answer and the assumptions behind it, and shows how it moves if they change. A range is honest and still useful. A bare number hides the risk.',
        },
      },
      { say: 'Banks also test the value of equity, not just a year of income. The names are EVE, the economic value of equity, and NII at risk.' },
      { say: 'They test several shocks, often up and down 100 to 400 basis points, against limits the board sets. Regulators read the report.' },
      {
        say: 'Now the email. Busy readers read two lines, so put the answer there.',
        board: {
          title: 'The email',
          lines: [
            'Line 1: the answer, with the number',
            'Line 2: the main assumption behind it',
            'Line 3: what you need from the reader',
            'Attach the sheet',
          ],
        },
      },
      { say: 'Attach the sheet. A manager should be able to change a beta and watch the answer move. A model you cannot adjust is not trusted.' },
      {
        explain: {
          ask: 'Explain what a deposit beta is and why it can flip the answer of a gap report.',
          look: ['deposit', 'beta', 'pass', 'rate', 'gap'],
          model: 'A deposit beta is the share of a market rate change that a bank passes on to depositors. With a low beta, funding costs rise less than asset income, so a negative gap can turn into a gain.',
        },
      },
      { pause: 'Any questions? Then the email, and two problems on your own.' },
      {
        code: {
          title: 'Email the CFO',
          kind: 'write',
          prompt: 'Write a short email to the CFO. Give the effect of a one-point rise on Harbor Bank’s net interest income under both views, name the deposit beta assumption and say what you need.',
          starter: 'Hi. Rates will hurt us.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Mentions the gap', uses: 'gap', flags: 'i' },
            { name: 'Names the beta assumption', uses: 'beta|assumption', flags: 'i' },
            { name: 'Gives the numbers', uses: '2(\\.0)? million|\\$2|1(\\.0)? million|\\$1', flags: 'i' },
            { name: 'Does not promise an outcome', lacks: 'guarantee|definitely|certainly', flags: 'i' },
          ],
          hints: [
            'Open with the answer: a loss of about $2.0 million if liabilities reprice fully, a gain of $1.0 million at a beta of 0.5.',
            'Then name the assumption that decides it and ask for one thing, such as the latest deposit beta estimate.',
          ],
          solution: 'A one-point rise would cut net interest income by about $2.0 million if all our liabilities reprice fully, since our one-year gap is negative $200 million. If deposits pass through only half the rise, a deposit beta of 0.5, we would instead gain about $1.0 million. The answer depends mostly on that beta assumption, so I would like treasury’s latest estimate. The sheet is attached, and you can change the beta yourself.',
          review: 'Look for the answer in the first line, both cases stated, the beta named as the assumption that decides it, one clear request and no promises.',
          after: 'Answer first, assumption second, a request third. That is the order a CFO reads in.',
        },
      },
      {
        solve: {
          title: 'The gap, with full pass-through',
          prompt: 'A bank has $300 million of rate-sensitive assets and $450 million of rate-sensitive liabilities. Rates rise 2 percentage points, with full pass-through. By how many millions of dollars does net interest income fall?',
          answer: 3,
          unit: 'million dollars',
          hints: [
            'Gap = assets − liabilities that reprice. Here that is negative.',
            'Gap is −150. Multiply its size by 2%.',
          ],
          solution: 'Gap = 300 − 450 = −150. Change in NII ≈ −150 × 2% = −$3.0 million, so net interest income falls by $3 million.',
          after: 'A loss of 3 million. The gap and the size of the move did all the work.',
        },
      },
      {
        solve: {
          title: 'The same idea, with a beta',
          prompt: 'A bank has $750 million of rate-sensitive assets and $500 million of rate-sensitive liabilities. Rates rise 1 point. Its liabilities have a deposit beta of 0.6. By how many millions does net interest income change? Give the gain as a positive number.',
          answer: 4.5,
          tolerance: 0.05,
          unit: 'million dollars',
          hints: [
            'Asset income rises by 750 × 1%. Liability cost rises by 500 × 1% × 0.6.',
            '7.5 minus 3.0.',
          ],
          solution: 'Assets earn 750 × 1% = +7.5. Liabilities cost 500 × 1% × 0.6 = +3.0. Net = 7.5 − 3.0 = +$4.5 million.',
          after: 'A gain of 4.5 million. This bank is asset-sensitive, and a low beta helps it further.',
        },
      },
    ],
    recap: [
      'Gap = rate-sensitive assets − rate-sensitive liabilities. Change in NII ≈ gap × change in rates.',
      'A negative gap loses margin when rates rise; a positive gap gains.',
      'Deposit beta, the share passed on to depositors, can flip the answer. State your assumptions and show a range.',
      'Lead an email with the answer, then the assumption, then your request.',
    ],
    words: [
      { term: 'ALCO', means: 'The asset-liability committee that manages a bank’s interest-rate and funding risk' },
      { term: 'repricing gap', means: 'Rate-sensitive assets minus rate-sensitive liabilities over a period' },
      { term: 'deposit beta', means: 'The share of a market rate change that a bank passes on to depositors' },
      { term: 'NII at risk', means: 'How much net interest income could change under a given rate shock' },
      { term: 'EVE', means: 'Economic value of equity: how a rate shock changes the value of assets less liabilities' },
    ],
    homework: {
      deed: 'Build a gap sheet for an imagined bank and email its result',
      how: '1. In a spreadsheet make up a small bank: rate-sensitive assets, rate-sensitive liabilities and a deposit beta. 2. Compute the gap. 3. Compute the change in net interest income for shocks of +1, +2 and −1 point, at beta 1.0 and at beta 0.5. 4. Put the six answers in a table. 5. Write a five-line email in the order answer, assumption, request. 6. Save the sheet and send the email to yourself.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'fin303-11',
    title: 'On the job: the treasurer’s hedge',
    minutes: 14,
    goals: [
      'Show how a pay-fixed swap turns a floating loan into a fixed cost',
      'Name the paperwork and controls around a corporate hedge',
      'Say what a hedge costs and what it gives up',
    ],
    steps: [
      {
        say: 'You are on the treasury team at Brightwater Brewing. It has a $10 million term loan at SOFR plus 2.00%. The CFO worries that rates will rise.',
        board: {
          title: 'The Treasurer’s Hedge',
          lines: [
            'A floating loan costs more when rates rise',
            'Fix it with a pay-fixed, receive-floating swap',
            'Hedge a share, not everything',
            'The paperwork and the controls',
            'The result: a memo to the CFO',
          ],
        },
      },
      { say: 'SOFR, the Secured Overnight Financing Rate, replaced LIBOR as the main dollar benchmark. Most dollar LIBOR settings ended in mid-2023.' },
      { say: 'A floating loan costs more as SOFR rises. The fix is an interest rate swap. Brightwater pays a fixed rate to a bank and receives SOFR in return.' },
      {
        say: 'Look at how it fits together. SOFR appears on both sides and cancels out.',
        board: {
          title: 'The swap',
          lines: [
            'Loan: pays SOFR + 2.00% to the lender',
            'Swap: pay 4.10% fixed, receive SOFR, on $10 million',
            'SOFR cancels between the loan and the swap',
            'All-in cost = 4.10% + 2.00% = 6.10%',
            'Fixed, whatever SOFR does',
          ],
        },
      },
      {
        check: {
          ask: 'Brightwater pays 4% fixed and receives SOFR on a swap. Its loan costs SOFR plus 2%. SOFR rises to 6%. What is its all-in borrowing cost?',
          replies: ['8.0%', '6.0%', '4.0%', '2.0%'],
          right: 1,
          why: 'The loan costs 6 + 2 = 8%. The swap pays it 6 − 4 = 2 net. So 8 − 2 = 6.0%, which is the fixed 4% plus the 2% spread.',
        },
      },
      {
        say: 'Treasurers rarely hedge everything. A board policy might say hedge 50 to 75 percent of floating debt, so the firm keeps some benefit if rates fall.',
        board: {
          title: 'Hedge ratio',
          lines: [
            'Floating debt: $40 million',
            'Policy: hedge 60%',
            'Notional = 40 × 60% = $24 million',
            'The other $16 million stays floating',
          ],
        },
      },
      { say: 'Paperwork matters as much as pricing. Swaps are signed under an ISDA Master Agreement, the standard dealer contract, with terms for collateral.' },
      {
        say: 'Here is what a treasury team produces and keeps. Auditors and the board ask for every item.',
        board: {
          title: 'What the job produces',
          lines: [
            'Board policy: what may be hedged, how much, who signs',
            'ISDA Master Agreement and a confirmation for each swap',
            'Hedge documentation, written on day one',
            'Monthly: the swap’s mark-to-market value',
            'A memo to the CFO with the numbers',
          ],
        },
      },
      { say: 'Under U.S. accounting rules (ASC 815), a hedge documented from day one can use hedge accounting, so swap value swings do not whipsaw profit.' },
      { say: 'Ethics: a hedge reduces a risk the company already has. A swap bought to bet on rates is speculation, and most boards and policies forbid it.' },
      {
        lab: {
          title: 'The swap ticket',
          at: 2,
          intro: 'Come to the order desk. We will fill in the ticket for Brightwater’s swap the way a corporate treasury desk does, then stress it.',
          steps: [
            { do: 'Read the loan terms', see: '$10 million term loan, SOFR plus 2.00%, five years. SOFR is 4.30% today, so the loan costs 6.30% now.' },
            { do: 'Fill in the swap: pay fixed, receive floating', see: 'Notional $10 million. Brightwater pays 4.10% fixed and receives SOFR. A dealer bank takes the other side.' },
            {
              do: 'Run SOFR up to 5.30%',
              ask: 'What is the brewery’s all-in cost now?',
              replies: ['7.30%', '6.10%', '6.30%'],
              right: 1,
              why: 'The loan costs 7.30%. The swap pays 1.20 net, 5.30 received less 4.10 paid. So 7.30 − 1.20 = 6.10%, the same as before.',
            },
            {
              do: 'Run SOFR down to 3.30%',
              ask: 'What does the swap do now, and what is the all-in cost?',
              replies: ['Brightwater receives 0.80, cost 5.30%', 'Brightwater pays 0.80 on the swap, cost 6.10%', 'The swap ends, since the market fell'],
              right: 1,
              why: 'The loan costs 5.30%. The swap now costs 0.80, 4.10 paid less 3.30 received. So 5.30 + 0.80 = 6.10%. Fixed, even when it hurts.',
            },
            { do: 'Check the counterparty line', see: 'The swap has a value that changes daily, so each side is exposed to the other failing. The credit agreement sets limits and collateral.' },
          ],
          record: 'In your own words: what did Brightwater buy, and what did it give up?',
          after: 'It bought a known cost. It gave up the chance to gain if rates fall. That trade is the hedge.',
        },
      },
      { say: 'The swap is not free. The 4.10% fixed rate is the market’s price plus the dealer’s margin, and the swap’s value turns negative if rates fall.' },
      {
        check: {
          ask: 'What does Brightwater give up by fixing its rate with the swap?',
          replies: ['Protection if rates rise', 'The loan itself', 'The chance to benefit if rates fall', 'Nothing at all'],
          right: 2,
          why: 'Fixing removes both the risk of a rise and the gain from a fall. When rates drop, Brightwater still pays the 4.10% fixed rate on the swap.',
        },
      },
      { say: 'Keep each hedge small enough to explain in a sentence. If the CFO cannot say what it protects, the board will not approve it.' },
      { say: 'The result is a short memo to the CFO: the exposure, the hedge, the cost and what Brightwater gives up. One page, with the numbers up top.' },
      {
        explain: {
          ask: 'Explain in your own words how a pay-fixed swap protects a floating-rate borrower.',
          look: ['fixed', 'floating', 'SOFR', 'pay', 'receive'],
          model: 'The borrower pays the lender a floating rate. On the swap it pays a fixed rate and receives the floating rate. The floating parts cancel, so what is left is the fixed rate plus the loan’s spread.',
        },
      },
      { pause: 'Any questions? Two problems on your own. Take care with who pays and who receives.' },
      {
        solve: {
          title: 'What does the swap pay?',
          prompt: 'A company has a $25 million swap on which it pays 3.75% fixed and receives SOFR. SOFR averages 2.75% for the year. How many dollars does the company pay net on the swap?',
          answer: 250000,
          unit: 'dollars',
          accept: ['250,000', '$250,000'],
          hints: [
            'The company pays the fixed rate and receives the lower floating rate, so it pays the difference.',
            '3.75% − 2.75% = 1%, on $25 million.',
          ],
          solution: 'The net rate paid = 3.75% − 2.75% = 1.00%. On $25 million that is 0.01 × 25,000,000 = $250,000 paid by the company.',
          after: 'A quarter of a million paid out. The swap cost money this year, as insurance does when nothing goes wrong.',
        },
      },
      {
        solve: {
          title: 'The all-in rate',
          prompt: 'That company’s loan costs SOFR plus 1.50%. With the swap fixed at 3.75%, what is its all-in borrowing rate, in percent?',
          answer: 5.25,
          tolerance: 0.01,
          unit: 'percent',
          hints: [
            'SOFR cancels between the loan and the swap.',
            'Fixed rate plus the loan’s spread.',
          ],
          solution: 'Loan: SOFR + 1.50%. Swap: pay 3.75%, receive SOFR. Net = 3.75% + 1.50% = 5.25%, whatever SOFR is.',
          after: 'Five and a quarter, in any weather. That is what a hedge is for.',
        },
      },
      {
        solve: {
          title: 'How much to hedge',
          prompt: 'A company has $40 million of floating-rate debt and its board policy is to hedge 60% of it. What swap notional, in millions of dollars, does the policy call for?',
          answer: 24,
          unit: 'million dollars',
          hints: [
            'Notional = debt × the share to hedge.',
            '40 × 0.60.',
          ],
          solution: 'Notional = 40 × 0.60 = $24 million. The other $16 million stays floating.',
          after: 'Twenty-four million. Policy sets the share, so no one has to guess at the desk.',
        },
      },
    ],
    recap: [
      'A pay-fixed, receive-floating swap turns a floating loan into a fixed cost: the swap’s fixed rate plus the loan’s spread.',
      'Hedge to policy, usually a share of the debt, and keep the paperwork: board policy, ISDA agreement, documentation, monthly valuation.',
      'A hedge costs money in good times and gives up gains if rates fall. It is not a bet.',
      'A treasury memo gives the exposure, the hedge, the cost and what is given up.',
    ],
    words: [
      { term: 'interest rate swap', means: 'A contract to exchange a fixed rate for a floating rate on an agreed amount' },
      { term: 'notional', means: 'The amount a swap’s payments are figured on; it is not itself exchanged' },
      { term: 'SOFR', means: 'The Secured Overnight Financing Rate, the main benchmark for dollar floating rates' },
      { term: 'ISDA Master Agreement', means: 'The standard contract that dealers and clients sign for swaps and other derivatives' },
      { term: 'mark-to-market', means: 'Valuing a contract at today’s market price' },
      { term: 'hedge accounting', means: 'Accounting treatment that matches a hedge’s gains and losses to the item it hedges' },
    ],
    homework: {
      deed: 'Build a hedged versus unhedged table for a $1 million loan',
      how: '1. Look up today’s SOFR on the New York Fed’s site. 2. In a spreadsheet imagine a $1 million loan at SOFR plus 2% and a swap with a fixed rate of 4.00%. These are made-up terms; do not trade. 3. For SOFR of 3%, 4%, 5%, 6% and 7%, compute the yearly cost of the loan alone and of the loan plus swap. 4. Chart both. 5. Write a three-sentence memo: what the swap protects, what it costs and what it gives up.',
      link: 'https://www.newyorkfed.org/markets/reference-rates/sofr',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'fin303-12',
    title: 'On the job: compliance and the morning note',
    minutes: 13,
    goals: [
      'Say what a CTR and a SAR are and what structuring is',
      'Write a plain, factual morning note from yield data',
      'Name the conduct rules around inside information and advice',
    ],
    steps: [
      {
        say: 'Two jobs in one lesson. In the morning you write the market note. In the afternoon a teller asks you about a customer. Both need plain language.',
        board: {
          title: 'Compliance and the Morning Note',
          lines: [
            'Banks are gatekeepers against money laundering',
            'Know your customer, CTRs and SARs',
            'Structuring is a crime even with clean money',
            'The morning note: facts, size, what we watch',
            'Never trade on inside information',
          ],
        },
      },
      { say: 'Start with the teller’s case. A customer deposits $9,500 in cash on Monday, again on Tuesday and again on Wednesday. The teller feels uneasy. Why?' },
      { say: 'In the U.S., a bank files a Currency Transaction Report, a CTR, for cash over $10,000 in one business day. That is routine. It is not an accusation.' },
      {
        say: 'Copy the rules. They come from the Bank Secrecy Act, and every bank employee is trained on them.',
        board: {
          title: 'The cash rules',
          lines: [
            'Cash over $10,000 in one business day: file a CTR',
            'Several deposits in a day are added together',
            'Splitting cash to dodge the CTR is structuring',
            'Structuring is a federal crime, even with clean money',
            'Odd patterns: escalate to compliance',
          ],
        },
      },
      { say: 'The three deposits of $9,500 stay under the line, but the pattern looks like avoiding it. The teller does not accuse anyone. The teller escalates.' },
      {
        say: 'The compliance officer decides whether to file a Suspicious Activity Report, a SAR. By law, the bank may not tell the customer that one was filed.',
        board: {
          title: 'Two reports',
          lines: [
            'CTR: cash over $10,000 a day; routine, no suspicion needed',
            'SAR: suspicious activity, sent to the Treasury’s FinCEN',
            'Never tell the customer about a SAR',
            'Both are required by the Bank Secrecy Act',
          ],
        },
      },
      {
        check: {
          ask: 'A customer deposits $9,500 in cash on three days running. What should the teller do?',
          replies: ['Tell the customer a report will be filed', 'Refuse the deposits', 'Report the pattern to compliance and say nothing to the customer', 'Ignore it, since each deposit is under $10,000'],
          right: 2,
          why: 'The teller does not judge or warn. The pattern goes to the compliance officer, who decides on a SAR. Telling the customer is itself against the rules.',
        },
      },
      { say: 'Banks must also know their customers: verify identity at opening, and keep watching for activity that does not fit what the customer does.' },
      { say: 'Now the morning note. A trader wants the overnight news in thirty seconds: what moved, how much, why it may have, and what we watch.' },
      {
        say: 'Copy the shape. Short beats clever, and numbers beat adjectives.',
        board: {
          title: 'A morning note',
          lines: [
            'What moved: the 10-year yield rose',
            'How much: in basis points, with the level',
            'Why it may have: one reason, flagged as a view',
            'What we watch: the next data or meeting',
            'Source and time at the bottom',
          ],
        },
      },
      { say: 'Your sources can be public: the Treasury’s daily yield curve, FRED and the Fed’s site. Professionals add a Bloomberg terminal, but free data will do.' },
      {
        check: {
          ask: 'Which sentence belongs in a morning note?',
          replies: ['The 10-year yield will hit 5% by Friday.', 'Buy long bonds now before it is too late.', 'Rates are going nowhere, trust me.', 'The 10-year yield rose 15 basis points to 4.25% after a strong jobs report.'],
          right: 3,
          why: 'It states what moved, how much, the level and a time-order fact. The others make a prediction as certain, give a trade order or ask for blind trust.',
        },
      },
      { say: 'Two rules of conduct. A note gives facts and labeled views, never promises. And you never trade on, or pass on, nonpublic news about a company.' },
      { say: 'Advice is a separate line. Unless you are licensed and the client relationship exists, you describe markets. You do not tell a person what to buy.' },
      {
        note: {
          prompt: 'In your notebook: what must a bank do at a $10,000-plus cash deposit, and what must it do about a strange pattern of smaller ones?',
          example: 'File a CTR for the over-$10,000 deposit. For the pattern, escalate to compliance, who may file a SAR, and say nothing to the customer.',
        },
      },
      { pause: 'Any questions? Now write a note, then three short problems.' },
      {
        code: {
          title: 'Write the morning note',
          kind: 'write',
          prompt: 'Yesterday the 10-year yield was 4.10% and today 4.25%. The 2-year is 4.00%. The Fed meets next week. Write a three-to-five-sentence note: what moved, how much, and what you will watch.',
          starter: 'Treasury yields went up.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'States the 15 basis point move', uses: '15 (bp|basis)', flags: 'i' },
            { name: 'States the level, 4.25%', uses: '4\\.25' },
            { name: 'Mentions the Fed meeting', uses: 'Fed' },
            { name: 'Makes no promises', lacks: 'guarantee|certain|definitely|surely', flags: 'i' },
          ],
          hints: [
            'First sentence: the 10-year yield rose 15 basis points to 4.25%.',
            'Then the slope, 25 basis points over the 2-year, and what you will watch: next week’s Fed meeting.',
          ],
          solution: 'The 10-year Treasury yield rose 15 basis points to 4.25% today, up from 4.10% yesterday. The 2-year yield is 4.00%, so the curve slopes upward by 25 basis points. A move this size may reflect firmer expectations for growth, but that is a view, not a fact. We will watch the Fed meeting next week for guidance on rates. Source: Treasury daily yield curve, as of this morning.',
          review: 'Look for what moved, how much and the level stated correctly, one clearly labeled view, what will be watched, and no predictions presented as certain.',
          after: 'Facts first, one labeled view, and a watch item. That note could go out as written.',
        },
      },
      {
        solve: {
          title: 'Count the day’s cash',
          prompt: 'A customer deposits $6,200 in cash in the morning and $4,100 in the afternoon, on the same business day. What total does the bank count toward the CTR, in dollars?',
          answer: 10300,
          unit: 'dollars',
          accept: ['10,300', '$10,300'],
          hints: [
            'Several deposits by one person in one business day are added together.',
            '6,200 + 4,100.',
          ],
          solution: 'Deposits in one business day are aggregated: 6,200 + 4,100 = $10,300. That is over $10,000, so the bank files a CTR.',
          after: 'Over the line, so a CTR is filed. Routine, not an accusation.',
        },
      },
      {
        solve: {
          title: 'The slope in basis points',
          prompt: 'The 10-year Treasury yields 4.25% and the 2-year yields 4.00%. What is the slope, the 10-year minus the 2-year, in basis points?',
          answer: 25,
          unit: 'basis points',
          hints: [
            'Subtract the yields in percentage points, then convert.',
            '0.25 points is 25 basis points.',
          ],
          solution: '4.25 − 4.00 = 0.25 percentage points. Each point is 100 basis points, so the slope is 25 bp.',
          after: 'Twenty-five basis points, upward. A normal curve, for now.',
        },
      },
      {
        solve: {
          title: 'The day’s move',
          prompt: 'The 10-year yield was 4.10% yesterday and is 4.25% today. By how many basis points did it rise?',
          answer: 15,
          unit: 'basis points',
          hints: [
            'Today minus yesterday, in percentage points.',
            '0.15 of a point is 15 basis points.',
          ],
          solution: '4.25 − 4.10 = 0.15 percentage points = 15 basis points.',
          after: 'Fifteen basis points. A real move, and the number your note must state.',
        },
      },
    ],
    recap: [
      'A CTR is filed for cash over $10,000 in one business day. A SAR reports suspicious activity, and the customer is never told.',
      'Structuring, splitting cash to avoid a CTR, is a federal crime even if the money is clean.',
      'A morning note says what moved, how much, a labeled view and what to watch, in basis points and levels.',
      'Never trade on or share inside information, and describe markets rather than advise unless licensed.',
    ],
    words: [
      { term: 'CTR', means: 'Currency Transaction Report: filed by a bank for cash over $10,000 in a business day' },
      { term: 'SAR', means: 'Suspicious Activity Report: a confidential report of activity that may be illegal' },
      { term: 'structuring', means: 'Splitting cash deposits to avoid a CTR; illegal even if the money is clean' },
      { term: 'know your customer', means: 'The duty to verify who a customer is and watch for activity that does not fit' },
      { term: 'insider trading', means: 'Trading on, or passing on, important nonpublic information about a company' },
    ],
    homework: {
      deed: 'Write a real morning note from Treasury data and save it',
      how: '1. Open the Treasury’s daily yield curve page. 2. Write down the 2-year and 10-year yields for today (or the latest date) and the day before. 3. Compute each change in basis points and the 10-year minus 2-year slope. 4. Write a 60 to 100 word note: what moved, how much, one clearly labeled view, what you will watch. 5. Add the source and date at the bottom. 6. Save it. Do not give advice to anyone.',
      link: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'fin303-13',
    title: 'Your project: plan a rates dashboard',
    minutes: 12,
    goals: [
      'Pick one question a dashboard of real rates can help you answer',
      'Choose six data series and a weekly rhythm for them',
      'Lay out a sheet with two derived columns and the right units',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you build a rates dashboard: one sheet of real data that tells you what this class’s numbers mean for you.',
        board: {
          title: 'Your Project: A Rates Dashboard',
          lines: [
            'One sheet of the rates that touch your life',
            'Lesson 13 plan, 14 build, 15 check, 16 show',
            'Free data from FRED',
            'You keep it and update it',
            'It ends in a one-page brief',
          ],
        },
      },
      { say: 'Why this project? Every idea in this class shows up in a rate. A dashboard makes you read them regularly, which is how analysts get good at it.' },
      { say: 'Your data source is FRED, the free economic database of the Federal Reserve Bank of St. Louis. Each series has a short code and a download button.' },
      {
        say: 'Here are five series I suggest. They are the class in five codes.',
        board: {
          title: 'Choose your six series',
          lines: [
            'DGS2: two-year Treasury yield',
            'DGS10: ten-year Treasury yield',
            'FEDFUNDS: effective federal funds rate',
            'BAA10Y: Baa corporate yield minus the ten-year',
            'MORTGAGE30US: 30-year mortgage rate',
          ],
        },
      },
      { say: 'Pick a sixth that matters to you: UNRATE for unemployment, or CPIAUCSL for consumer prices. Write down its units before you add it.' },
      { say: 'The frequencies differ: Treasuries daily, mortgage rates weekly, the funds rate monthly. A good plan picks one rhythm. Weekly works for most.' },
      { say: 'Start from a question you care about. Mine: should I lock a car loan now, or wait? Write yours as a sentence with a decision inside it.' },
      {
        check: {
          ask: 'Which is the best question for a rates dashboard?',
          replies: ['What will the stock market do?', 'Should I lock a car loan now, given where rates are heading?', 'Is finance interesting?', 'What will the Fed do in 2030?'],
          right: 1,
          why: 'It ties to a real decision, and the dashboard’s data bear on it. The others are guesses about the unknowable or are too vague to test.',
        },
      },
      {
        say: 'Put the plan on one page. If you cannot, the project is too big.',
        board: {
          title: 'Plan on one page',
          lines: [
            'Question, with the decision it informs',
            'Six series, with codes and units',
            'Rhythm: weekly, same day, eight weeks',
            'Columns: date, each series, two spreads',
            'Done means: chart, check, one-page brief',
          ],
        },
      },
      { say: 'Plan two derived columns. The curve slope is the ten-year minus the two-year. The mortgage spread is the mortgage rate minus the ten-year.' },
      {
        say: 'Units are the first trap. FRED gives yields in percent: 4.25 means 4.25%. Keep percent, label it, and do your arithmetic in percentage points.',
        board: {
          title: 'Units',
          lines: [
            'FRED yields are in percent: 4.25 means 4.25%',
            'Slope in bp = (long − short) × 100',
            'Label every column with its unit',
          ],
        },
      },
      { say: 'Treat the plan as a promise to yourself. If a series will not fit your rhythm, drop it. Do not stretch the plan to keep it.' },
      {
        check: {
          ask: 'The ten-year yield is 4.25 and the two-year is 4.00. What is the slope in basis points?',
          replies: ['0.25', '25', '2.5', '250'],
          right: 1,
          why: 'The gap is 0.25 percentage points, and one point is 100 basis points, so 25. The 0.25 answer forgets to convert.',
        },
      },
      { say: 'Set your limits now. This is learning, not advice. The dashboard describes rates, and nothing in it puts real money at risk or tells you what to buy.' },
      {
        note: {
          prompt: 'In your notebook: your question, and one real decision it could change in the next few months.',
          example: 'Question: should I lock a car loan now or wait? Decision: whether to buy this month or in three months.',
        },
      },
      { pause: 'Any questions? Then write your plan, and do two quick problems.' },
      {
        code: {
          title: 'Write your project’s plan',
          kind: 'write',
          prompt: 'In three to five sentences, write the question your dashboard answers, name the series by code and say how often you will update it. Include a question mark.',
          starter: 'I want to track rates.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names a series by code', uses: 'DGS10|DGS2|FEDFUNDS|BAA10Y|MORTGAGE30US' },
            { name: 'Says how often it updates', uses: 'weekly|daily|monthly|every week', flags: 'i' },
          ],
          hints: [
            'Start with the question: what do you want to decide?',
            'Then list the codes, DGS10, DGS2, FEDFUNDS, BAA10Y and MORTGAGE30US, and say you will update weekly.',
          ],
          solution: 'Should I lock a car loan now, or wait a few months? I will track DGS2, DGS10, FEDFUNDS, BAA10Y and MORTGAGE30US from FRED, plus the unemployment rate. I will update the sheet weekly, on Fridays, for eight weeks. I will compute the curve slope and the mortgage spread to see whether borrowing costs are rising.',
          review: 'Look for a real question tied to a decision, the series named by code, a clear update rhythm and no predictions.',
          after: 'A question, six series and a rhythm. That is a plan you can finish.',
        },
      },
      {
        solve: {
          title: 'The mortgage spread',
          prompt: 'Your sheet shows a mortgage rate of 6.85 and a ten-year yield of 4.30, both in percent. What is the mortgage spread, in basis points?',
          answer: 255,
          unit: 'basis points',
          hints: [
            'Subtract the yields, then convert to basis points.',
            '6.85 − 4.30 = 2.55 percentage points.',
          ],
          solution: '6.85 − 4.30 = 2.55 percentage points, which is 255 basis points. It is the extra a borrower pays over what the government pays for ten years.',
          after: 'Two hundred and fifty-five basis points over the government. That is your second derived column.',
        },
      },
      {
        solve: {
          title: 'How big is the sheet?',
          prompt: 'You will record six series every week for eight weeks. How many values does the sheet hold, not counting the dates?',
          answer: 48,
          hints: [
            'One value per series per week.',
            '6 × 8.',
          ],
          solution: '6 series × 8 weeks = 48 values, plus 8 dates and the two spreads you compute. Small enough to check by hand, which is the point.',
          after: 'Forty-eight values. Small enough to check by hand, and you will.',
        },
      },
    ],
    recap: [
      'A good project starts from a question that ties to a real decision.',
      'Pick six FRED series, one rhythm, and plan two derived columns: the curve slope and the mortgage spread.',
      'Keep yields in percent, label units, and convert to basis points deliberately.',
      'Set limits: it describes rates, gives no advice, and risks no money.',
    ],
    words: [
      { term: 'FRED', means: 'The free economic data service of the Federal Reserve Bank of St. Louis' },
      { term: 'series code', means: 'The short name, like DGS10, that identifies one data series on FRED' },
      { term: 'derived column', means: 'A column calculated from others, like a spread' },
      { term: 'mortgage spread', means: 'The mortgage rate minus the ten-year Treasury yield' },
      { term: 'dashboard', means: 'One page that tracks the key numbers of a topic over time' },
    ],
    homework: {
      deed: 'Plan the dashboard: choose the series, write the question, lay out the sheet',
      how: '1. Open FRED and find each of your six series. Note its code, its units and how often it updates. 2. Write your question as one sentence with a decision in it. 3. In Google Sheets or Excel make a tab named Raw and a tab named Calc. 4. Put the column headings on Calc: date, each series, the slope and the mortgage spread. 5. Write your plan in three to five sentences at the top of a third tab named Plan.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'fin303-14',
    title: 'Your project: build the dashboard',
    minutes: 14,
    goals: [
      'Pull FRED data into a sheet and keep raw data apart from calculations',
      'Handle missing days and mixed frequencies',
      'Add the two spreads and a chart with clear units',
    ],
    steps: [
      {
        say: 'Today you build. Follow the order. Most spreadsheet disasters come from doing these five steps out of order.',
        board: {
          title: 'Build it in this order',
          lines: [
            '1 Pull each series, weekly dates',
            '2 Paste raw data on its own tab',
            '3 Fill holes with the last value, and mark them',
            '4 Add formulas for the two spreads',
            '5 Chart it, then label every axis',
          ],
        },
      },
      { say: 'On each series’ FRED page, a Download button gives a CSV or Excel file with dates and values. Past history is there, so you can fill weeks at once.' },
      { say: 'FRED can turn daily data into weekly. Pick a method, like end of period, and write it down. FEDFUNDS is monthly: repeat its value each week, marked.' },
      { say: 'Keep raw data on one tab and never edit it. Calculations go on another tab and point to the raw one. If something looks off, the source is intact.' },
      {
        check: {
          ask: 'Why keep raw data on its own tab and do calculations elsewhere?',
          replies: ['It makes the file look tidier', 'You can always trace a number back to its untouched source', 'Spreadsheets require it', 'It saves memory'],
          right: 1,
          why: 'If a result looks off, you can compare it with the untouched source. Edited-over raw data hides the error, and every error then looks like a data problem.',
        },
      },
      {
        lab: {
          title: 'The sheet on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a sheet in brass and paper, with two series from FRED. We will build the sheet’s key parts.',
          steps: [
            { do: 'Download a series as a file', see: 'The series page offers a CSV. The file has a date column and a value column, one row per observation, with the most recent at the bottom.' },
            { do: 'Look at the missing days', see: 'On a holiday the Treasury series shows a dot or a blank. A dot means no data that day. It is not a zero.' },
            {
              do: 'Add the slope formula',
              ask: 'The ten-year is in B2 and the two-year in C2, in percent. Which formula gives the slope in basis points?',
              replies: ['=B2-C2', '=(B2-C2)*100', '=B2/C2'],
              right: 1,
              why: 'The difference is in percentage points. Multiplying by 100 turns points into basis points. The ratio of two yields is not a spread.',
            },
            { do: 'Fill the formula down', see: 'Each row now holds its own slope. The first and last rows are checked by eye against the source before anything else.' },
            { do: 'Draw the chart', see: 'A line chart, dates along the bottom, percent up the side. The two yields share one axis. The spreads, being small, get a chart of their own.' },
          ],
          record: 'In your own words: what could go wrong if you typed a number over a formula in the middle of a column?',
          after: 'A hole in a formula column is a silent error. Fill down, never type over.',
        },
      },
      { say: 'Missing days happen on holidays. Do not fill with zero, a real value for some series. Use the last known value and mark it.',
        board: {
          title: 'Holes in the data',
          lines: [
            'Dot or blank on a holiday: no data, not zero',
            'Carry forward the last value',
            'Color the filled cell so a reader can see',
            'Never delete the row',
          ],
        },
      },
      {
        say: 'Add the formulas on the Calc tab. Label units in the header, so no one has to guess.',
        board: {
          title: 'The Calc tab',
          lines: [
            'Header: 10-year (%), 2-year (%), slope (bp)',
            'Slope (bp) = (10-year − 2-year) × 100',
            'Mortgage spread (bp) = (mortgage − 10-year) × 100',
            'Change since last week (bp) = (this − last) × 100',
          ],
        },
      },
      { say: 'The weekly change in basis points is the number you will quote most. A slope tells you the shape. A change tells you what just happened.' },
      {
        check: {
          ask: 'A Treasury series shows a dot on a holiday. What should your sheet do with that day?',
          replies: ['Enter zero', 'Delete the whole row and ignore it forever', 'Carry forward the last value and mark it as filled', 'Average it with the next year'],
          right: 2,
          why: 'Zero would be a false value and would wreck the chart. Carrying the last value forward is standard, as long as you mark it so a reader knows it was filled.',
        },
      },
      {
        say: 'Finally, the translation: what the numbers mean for you. A one-point move in a mortgage rate changes a $300,000 payment by about $200 a month.',
        board: {
          title: 'What it means for you',
          lines: [
            'Rates move, so payments move',
            'Example: a $300,000 mortgage for 30 years',
            'Ask: what would one more point cost me?',
            'Put that answer on the dashboard',
          ],
        },
      },
      { say: 'Do the Raw tab first, and check each paste against its page before building a formula on it. Errors caught early cost minutes.' },
      { say: 'A sheet is done when someone else could update it. Write the steps at the top of the Plan tab: where to download, which method, which formulas.' },
      {
        explain: {
          ask: 'Explain why you keep raw data on its own tab and never type over a formula.',
          look: ['raw', 'source', 'formula', 'check', 'error'],
          model: 'Raw data on its own tab stays untouched, so I can always compare my numbers to the source. Typing over a formula puts a silent error in the middle of a column that no one will see.',
        },
      },
      { say: 'Label the chart. A title, units on the axis, a source note and the date you pulled it. A chart no one can read is an unfinished chart.' },
      { say: 'If you get stuck, start with two or three series and add the rest once those are right. A sheet that works with three beats six half working.' },
      { pause: 'Any questions? Now two problems that match what your sheet will do.' },
      {
        solve: {
          title: 'What a point costs on a mortgage',
          prompt: 'A $300,000, 30-year mortgage has a payment of $1,798.65 a month at 6% and $1,995.91 a month at 7%. How much more is the payment each month at 7%, in dollars?',
          answer: 197.26,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Subtract the lower payment from the higher.',
            '1,995.91 − 1,798.65.',
          ],
          solution: '1,995.91 − 1,798.65 = $197.26 more each month. Over 360 payments that is about $71,000 more.',
          after: 'About two hundred dollars a month for one point. That is what your mortgage column means in real life.',
        },
      },
      {
        solve: {
          title: 'A weekly average',
          prompt: 'The daily 10-year yields in one week were 4.20, 4.22, 4.25, 4.23 and 4.20, all in percent. What is the weekly average, in percent?',
          answer: 4.22,
          tolerance: 0.005,
          unit: 'percent',
          hints: [
            'Add the five values and divide by five.',
            'The sum is 21.10.',
          ],
          solution: '4.20 + 4.22 + 4.25 + 4.23 + 4.20 = 21.10. Divided by 5 is 4.22%. A weekly average smooths a week, where end of period shows only its last day.',
          after: 'Four point two two. A smooth number, where end of week would show only Friday.',
        },
      },
    ],
    recap: [
      'Build in order: pull, paste raw, fill holes and mark them, add formulas, then chart.',
      'Keep raw data untouched on its own tab. Calculations point to it.',
      'Never fill a holiday with zero. Carry the last value and mark it.',
      'Label units everywhere and quote changes in basis points.',
    ],
    words: [
      { term: 'raw data', means: 'The numbers exactly as the source gave them, left untouched' },
      { term: 'carry forward', means: 'Fill a missing value with the last known one, and mark it as filled' },
      { term: 'end of period', means: 'A way of turning daily data into weekly data by taking the last day’s value' },
      { term: 'fill down', means: 'Copying a formula down a column so every row uses the same rule' },
      { term: 'basis point change', means: 'The move in a rate expressed in hundredths of a percentage point' },
    ],
    homework: {
      deed: 'Pull the data and build the sheet with at least eight weekly rows',
      how: '1. On each series’ FRED page click Download and choose a weekly frequency where offered. 2. Paste each series on the Raw tab, one block each, untouched. 3. On Calc, bring in the eight most recent weekly rows for each series with formulas. 4. Add the slope, the mortgage spread and the weekly change in basis points. 5. Carry forward any holes, and the monthly funds rate across each week of its month, and mark them. 6. Chart the two Treasury yields and, separately, the two spreads. Label units and the source.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'fin303-15',
    title: 'Your project: check and improve it',
    minutes: 12,
    goals: [
      'Spot-check a dashboard against its sources and against a second series',
      'Find the common spreadsheet and unit errors',
      'Make one improvement and a prediction you can test',
    ],
    steps: [
      {
        say: 'A dashboard no one has checked is a rumor in a grid. Today you check yours the way a careful analyst would, then you improve it.',
        board: {
          title: 'Check, Then Improve',
          lines: [
            'Spot-check against the source',
            'Check against a second series',
            'Hunt for unit and formula errors',
            'Write a prediction, then test it',
            'Make one improvement',
          ],
        },
      },
      { say: 'Start with a spot check. Pick three cells at random, early, middle and late, and compare each with the source page. If one is wrong, check them all.' },
      { say: 'Next, a second series. FRED publishes T10Y2Y, the ten-year minus two-year spread, in percent. It uses the same yields, so yours should match.' },
      {
        say: 'On the same date and method the match is exact. A basis point of gap is fair only if you averaged first.',
        board: {
          title: 'Is this gap rounding?',
          lines: [
            'Yields come to two decimals (0.01 point)',
            'T10Y2Y is built from the same yields: expect a match',
            'Averaged or rounded first: up to 1 bp of gap is fine',
            'A gap of 2 bp or more: look for a real error',
          ],
        },
      },
      {
        check: {
          ask: 'Your slope for a date is 21 bp. FRED’s T10Y2Y shows 0.24 for that date. What should you do?',
          replies: ['Ignore it, since it is close', 'Look for the cause: a 3 bp gap is more than rounding', 'Change your sheet to 24 without checking', 'Delete the column'],
          right: 1,
          why: 'Rounding explains a basis point at most, and only if you averaged or rounded first. A 3 bp gap means a wrong cell, a wrong date or a mixed method. Find the cause before changing anything.',
        },
      },
      {
        say: 'Now the usual errors. Most mistakes in finance spreadsheets are one of these, and every one is easy to make.',
        board: {
          title: 'Common errors',
          lines: [
            'Percent versus points: 0.25 labeled as 25',
            'A formula pointing at the wrong row',
            'A number stored as text, so it will not add',
            'Dates in different formats, or mismatched weeks',
            'Typed over a formula, a silent hole',
          ],
        },
      },
      {
        check: {
          ask: 'A cell shows a slope of 2.5, labeled basis points, but the yields are 4.25 and 4.00. What is wrong?',
          replies: ['Nothing, 2.5 is right', 'The yields are wrong', 'The slope should be 25 bp: the units or the factor of 100 is wrong', 'The date is wrong'],
          right: 2,
          why: 'The gap is 0.25 percentage points, which is 25 bp. A 2.5 means a wrong factor, such as multiplying by 10 instead of 100.',
        },
      },
      { say: 'Checking does not mean you are bad at this. Professionals check everything twice, and they write their checks down so others can repeat them.' },
      { say: 'Keep a Log tab. For each error write one line: what was wrong, the cause and the fix. The log is part of the project, and interviewers like it.' },
      { say: 'A sanity range catches the rest. A Treasury yield is not 425 and is not negative here. Set a rule that flags values outside a sensible range.' },
      { say: 'Then use the sheet. Write a prediction in plain words: next week the mortgage rate goes up or down. Check it next Friday.' },
      { say: 'When your numbers agree with FRED’s, say so in the brief. “Slope matches FRED within 1 basis point” earns more trust than any adjective.' },
      { say: 'Do not grade yourself on being right. Grade yourself on whether your reasons held. A good reason with a wrong outcome still teaches you something.' },
      {
        say: 'Then make one improvement. Pick one, do it well, and write down what you changed.',
        board: {
          title: 'One improvement',
          lines: [
            'A cell that shows whether the curve is inverted',
            'A rule that colors a big weekly move',
            'A cell that turns the mortgage rate into a monthly payment',
            'A source and date note on every chart',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how you would convince a skeptical colleague that your dashboard’s numbers are right.',
          look: ['source', 'check', 'spot', 'match', 'second'],
          model: 'I would spot-check several cells against the source pages, compare my slope with FRED’s own spread series, and show the formulas. If those agree within rounding, the numbers are sound.',
        },
      },
      { pause: 'Any questions? Then three problems about checking.' },
      {
        solve: {
          title: 'Average of four weeks',
          prompt: 'Four weekly 10-year yields are 4.20, 4.25, 4.31 and 4.28, in percent. What is their average, in percent?',
          answer: 4.26,
          tolerance: 0.005,
          unit: 'percent',
          hints: [
            'Add all four, then divide by four.',
            'The sum is 17.04.',
          ],
          solution: '4.20 + 4.25 + 4.31 + 4.28 = 17.04. Divided by 4 is 4.26%.',
          after: 'Four point two six. A number you can recompute in your head is a number you can trust.',
        },
      },
      {
        solve: {
          title: 'Find the right slope',
          prompt: 'Your sheet shows a slope of 2.5 labeled basis points. The yields are 4.25% and 4.00%. What should the slope say, in basis points?',
          answer: 25,
          unit: 'basis points',
          hints: [
            'First, the gap in percentage points.',
            '0.25 points × 100.',
          ],
          solution: '4.25 − 4.00 = 0.25 percentage points. Times 100 is 25 basis points. The sheet’s 2.5 used a factor of 10.',
          after: 'Twenty-five. The wrong factor turned a normal curve into a flat one.',
        },
      },
      {
        solve: {
          title: 'The size of the gap',
          prompt: 'Your slope for a date is 21 bp. FRED’s T10Y2Y shows 0.24 for the same date. By how many basis points do they differ?',
          answer: 3,
          unit: 'basis points',
          hints: [
            'Convert FRED’s 0.24 points to basis points.',
            '24 − 21.',
          ],
          solution: 'FRED’s 0.24 points is 24 bp. The difference is 24 − 21 = 3 bp. Rounding could explain 1 at most, so look for a wrong cell, date or method.',
          after: 'Three basis points, and more than rounding. Time to find the bad cell.',
        },
      },
    ],
    recap: [
      'Spot-check three cells against the source, and compare your slope with FRED’s T10Y2Y.',
      'On the same date and method the slope should match T10Y2Y. A gap of 2 basis points or more means a real error.',
      'Watch for unit mix-ups, wrong rows, numbers stored as text and typed-over formulas.',
      'Write a prediction, test it, and make one improvement.',
    ],
    words: [
      { term: 'spot check', means: 'Comparing a few randomly chosen cells with the original source' },
      { term: 'T10Y2Y', means: 'FRED’s series for the ten-year Treasury yield minus the two-year yield' },
      { term: 'sanity range', means: 'A sensible band of values; anything outside it is flagged for a check' },
      { term: 'rounding error', means: 'A small difference caused by showing numbers to a limited number of decimals' },
      { term: 'prediction log', means: 'A record of what you expected, to compare with what happened' },
    ],
    homework: {
      deed: 'Check the dashboard three ways, fix errors and add one improvement',
      how: '1. Pick three cells at random and compare each with its FRED page. 2. Download T10Y2Y and compare it with your slope on three dates, remembering that it is in percent. 3. Look for each common error on the list. 4. Fix what you find and write each fix in a Log tab. 5. Add one improvement: the inversion flag, a color rule, a payment cell or source notes. 6. Write a one-sentence prediction for next week and the date you will check it.',
      link: 'https://fred.stlouisfed.org/series/T10Y2Y',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'fin303-16',
    title: 'Your project: finish it and show it',
    minutes: 12,
    goals: [
      'Write a one-page brief a reader can use in a minute',
      'Describe the project honestly on a résumé and in an interview',
      'Name your next steps for learning and for keeping it current',
    ],
    steps: [
      {
        say: 'Today you finish and show what you built. A project that no one can understand in a minute is a project no one will remember.',
        board: {
          title: 'Finish and Show',
          lines: [
            'A one-page brief',
            'A résumé line, honestly written',
            'A sixty-second story',
            'What to learn next',
            'How to keep it current',
          ],
        },
      },
      {
        say: 'The brief has a fixed shape. Readers should find the answer in the first lines and the evidence below it.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Title and the question you asked',
            'One chart',
            'Three bullets: what changed, what it means, what to watch',
            'A data note: sources, dates, method',
            'Your name and the date',
          ],
        },
      },
      { say: 'Write the bullets with numbers. “The ten-year rose 12 basis points over eight weeks” says something. “Rates went up a bit” does not.' },
      { say: 'Ask one person to read the brief cold and tell you what it says. Whatever they misread becomes your edit list.' },
      { say: 'Say what it means for the decision you set out to study. Then say what would change your mind. Honest limits make a brief more believable, not less.' },
      {
        check: {
          ask: 'Which bullet is best for the brief?',
          replies: ['Rates are scary right now.', 'Rates went up a bit.', 'The mortgage spread widened from 240 to 255 basis points over eight weeks.', 'You should buy before rates rise.'],
          right: 2,
          why: 'It has a number, a span of time and a measured change. The others are mood, vague, or advice, which a student project must not give.',
        },
      },
      {
        say: 'Now your résumé. A good line has a verb, what you did, how, and what came of it. It must be true and checkable.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + how + result',
            'Built a weekly rates dashboard in Google Sheets',
            'Used six FRED series over eight weeks',
            'Wrote a one-page brief on borrowing costs',
            'Say student project, public data, honestly',
          ],
        },
      },
      { say: 'Finish by scheduling. A project you update stays alive. One you drop becomes a line on a résumé that you cannot discuss.' },
      { say: 'Skip “responsible for” and “helped with”. They hide what you did. Do not claim a job title or a result you did not have. Interviewers ask follow-ups.' },
      { say: 'For a portfolio, share the brief as a PDF and the sheet as view-only. Leave out your personal finances. Put a one-line description beside each.' },
      {
        say: 'In an interview, tell the project as a sixty-second story. Practice it aloud until it fits.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Why: the question I wanted to answer',
            'What I did: sources, sheet, checks',
            'What I found: one number, one meaning',
            'What I would do next',
          ],
        },
      },
      { say: 'Say what went wrong too. “My slope was off by three basis points and I traced it to a wrong date” shows exactly the care this field wants.' },
      { say: 'For what next, keep updating monthly and read the Fed’s statements beside your sheet. Study paths include the CFA Program and the SIE exam.' },
      {
        check: {
          ask: 'Which resume line is stronger?',
          replies: ['Helped with rates stuff.', 'Responsible for market analysis.', 'Built a rates dashboard from six FRED series and wrote a one-page brief.', 'Expert in interest rates.'],
          right: 2,
          why: 'It starts with a verb, says what and how, names the source and the product, and claims nothing it cannot back up. The others are vague or inflated.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, outline your sixty-second story: the why, what you did, what you found and what you would do next.',
          example: 'Why: should I lock a car loan? What: six FRED series, a sheet and checks. Found: the curve slope rose 20 basis points. Next: keep it current.',
        },
      },
      { pause: 'Any questions? Then your résumé line, and one last problem that puts a number on your question.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé describing the project. Start with a verb, say how you built it, and include a number. Be honest.',
          starter: 'Responsible for rates stuff.',
          tests: [
            { name: 'About 20 to 60 words', words: [20, 60] },
            { name: 'One to two sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a source or a tool', uses: 'FRED|Sheets|Excel|dashboard', flags: 'i' },
            { name: 'Avoids vague phrasing', lacks: 'responsible for|helped with|worked on|expert', flags: 'i' },
          ],
          hints: [
            'Begin with a strong verb, like Built or Tracked.',
            'Say the tool, the data and one number, such as six series or eight weeks.',
          ],
          solution: 'Built a weekly rates dashboard in Google Sheets from 6 FRED series over 8 weeks, computing the curve slope and mortgage spread. Wrote a one-page brief on what rising rates mean for borrowing costs.',
          review: 'Look for a strong opening verb, the tool and the data named, at least one number, and wording that is true and specific rather than vague or inflated.',
          after: 'A verb, a tool, a number. An interviewer can ask about every part of that line, and you can answer.',
        },
      },
      {
        solve: {
          title: 'Put a number on your question',
          prompt: 'A $25,000 car loan over 60 months has a payment of $483.32 a month at 6% and $495.03 a month at 7%. How much more per month is the 7% loan, in dollars?',
          answer: 11.71,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Subtract the lower payment from the higher.',
            '495.03 − 483.32.',
          ],
          solution: '495.03 − 483.32 = $11.71 more each month, about $703 over the 60 months. A point matters less on a short, small loan than on a mortgage.',
          after: 'Twelve dollars a month, against two hundred on a mortgage. Size and length change what a point costs.',
        },
      },
    ],
    recap: [
      'A one-page brief has the question, one chart, three numbered bullets and a data note.',
      'A résumé line is verb, what, how and result, and must be true. Say it was a student project with public data.',
      'Tell the project as a sixty-second story, including one thing that went wrong and how you fixed it.',
      'Keep updating the dashboard, and consider the CFA Program or the SIE exam as next steps.',
    ],
    words: [
      { term: 'brief', means: 'A short written summary that lets a reader use your findings quickly' },
      { term: 'portfolio', means: 'A collection of your work that you can show to others' },
      { term: 'data note', means: 'A short line naming your sources, dates and methods' },
      { term: 'SIE exam', means: 'The Securities Industry Essentials exam, open to anyone, a first step toward securities licenses' },
      { term: 'CFA Program', means: 'A series of three exams in investment analysis for a professional credential' },
    ],
    homework: {
      deed: 'Finish the project: one-page brief, résumé line and a 60-second story',
      how: '1. Make a one-page brief: title and question, one chart, three bullets with numbers, a data note and the date. Save it as a PDF. 2. Write your résumé line with a verb, the tool, the data and a number. 3. Write your sixty-second story in four sentences and say it aloud once, timed. 4. Show the brief to one person and ask what was unclear. 5. Put a monthly update on your calendar.',
      link: 'https://fred.stlouisfed.org',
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
    replies: ['2.5 basis points', '250 basis points', '25 basis points', '1,170 basis points'],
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
  {
    ask: 'A bank earns an ROA of 0.9% and has assets equal to 11 times its equity. What is its ROE, approximately?',
    replies: ['9.9%', '1.2%', '8.1%', '20%'],
    right: 0,
    why: 'ROE = ROA × assets ÷ equity = 0.9% × 11 = 9.9%. Leverage multiplies the return on assets into the return on equity.',
  },
  {
    ask: 'A bank has net interest income of 80, fee income of 20 and operating expenses of 60, all in millions. What is its efficiency ratio?',
    replies: ['75%', '60%', '40%', '133%'],
    right: 1,
    why: 'Revenue is 80 + 20 = 100. Efficiency = 60 ÷ 100 = 60%. Lower is better, so the bank spends 60 cents to earn a dollar.',
  },
  {
    ask: 'A 5-year bond with a 4% coupon is priced at par when yields are 4%. If market yields fall to 3%, what happens to its price?',
    replies: ['It falls below $1,000', 'It stays at $1,000', 'It rises above $1,000, to about $1,046', 'It cannot be told'],
    right: 2,
    why: 'Its fixed 4% coupon is now above the market yield, so buyers pay a premium. A 5-year bond at a 3% yield prices at about $1,045.80.',
  },
  {
    ask: 'You own 100 shares bought at $50 and buy one put with strike $45 for a premium of $2 a share. What is your largest possible loss?',
    replies: ['$500', '$200', '$5,000', '$700'],
    right: 3,
    why: 'Per share the most you lose is (50 − 45) + 2 = $7. For 100 shares that is $700, however far the stock falls.',
  },
  {
    ask: 'A bank has capital of 55 and risk-weighted assets of 500. In a bad year it loses 25 and earns 5. What is its capital ratio afterward?',
    replies: ['7%', '11%', '5%', '9%'],
    right: 0,
    why: 'Capital after = 55 − 25 + 5 = 35. Then 35 ÷ 500 = 7%. The 11% answer is the ratio before the bad year.',
  },
  {
    ask: 'A borrower earns $90,000 a year in operating income and would pay $72,000 a year on a new loan, with no other debts. What is its DSCR?',
    replies: ['0.8', '1.25', '1.8', '0.2'],
    right: 1,
    why: 'DSCR = 90,000 ÷ 72,000 = 1.25. That is right at a typical lender minimum, so there is little cushion.',
  },
  {
    ask: 'A bank has $200 million of rate-sensitive assets and $350 million of rate-sensitive liabilities. Rates rise 1 point, with full pass-through. What happens to net interest income?',
    replies: ['It rises $1.5 million', 'It rises $3.5 million', 'It falls $1.5 million', 'It is unchanged'],
    right: 2,
    why: 'Gap = 200 − 350 = −150. Change in NII ≈ −150 × 1% = −$1.5 million. A negative gap loses when rates rise.',
  },
  {
    ask: 'A firm’s loan costs SOFR plus 1.5%. It pays 4% fixed and receives SOFR on a matching swap. SOFR rises to 6%. What is its all-in borrowing cost?',
    replies: ['7.5%', '4.0%', '6.0%', '5.5%'],
    right: 3,
    why: 'SOFR cancels between the loan and the swap, leaving the fixed 4% plus the 1.5% spread, which is 5.5%, whatever SOFR does.',
  },
  {
    ask: 'A customer deposits $6,000 in cash in the morning and $4,500 in the afternoon, the same business day. What must the bank do?',
    replies: ['File a CTR, since the day’s cash totals $10,500', 'Do nothing, since each deposit is under $10,000', 'Refuse the afternoon deposit', 'Tell the customer a SAR is being filed'],
    right: 0,
    why: 'Cash by one person in one business day is added together. $10,500 is over $10,000, so a routine CTR is filed. No suspicion is needed.',
  },
  {
    ask: 'Your rates dashboard shows a 10-year yield of 425 where FRED’s page says 4.25%. What is the best first move?',
    replies: ['Leave it, since the trend is what matters', 'Find the unit or typing error and fix it, then check the other rows', 'Delete the column', 'Divide only that one cell by 100 and move on'],
    right: 1,
    why: 'A unit slip often affects more than one cell. Find the cause, fix it everywhere and spot-check against the source again.',
  },
];
