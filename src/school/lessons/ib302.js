// IB 302 — Global Finance & Currency Risk. Professor Kwabena Asamoah, the Trading Floor,
// in the Goldmark Exchange. Four lessons and the final test; the shape is written at
// the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ib302-1',
    title: 'How exchange rates are set and move',
    minutes: 13,
    goals: [
      'Read a currency quote and convert between two currencies',
      'Work out a cross rate and the cost of a dealer’s spread',
      'Name what moves exchange rates, including inflation and purchasing power',
    ],
    steps: [
      {
        say: 'Welcome to Global Finance. A sale in euros is worth only what the euro is worth the day you are paid. Today you learn to read that price.',
        board: {
          title: 'How Exchange Rates Are Set and Move',
          lines: [
            'How a quote is written: base and quote currency',
            'Bid, ask and the spread',
            'Cross rates',
            'Floating rates and pegs',
            'What moves a rate: inflation, interest rates, flows',
          ],
        },
      },
      {
        say: 'An exchange rate is the price of one currency in another. A quote like EUR/USD 1.10 means one euro costs 1.10 dollars. The first is the base.',
        board: {
          title: 'Reading a quote',
          lines: [
            'EUR/USD = 1.10: 1 euro (base) costs $1.10 (quote)',
            'Flip it: USD/EUR = 1 ÷ 1.10 = 0.909',
            'Buy €50,000 of goods: 50,000 × 1.10 = $55,000',
            'Base × rate = amount of the quote currency',
          ],
        },
      },
      {
        say: 'When the rate rises, the base currency gets stronger, or appreciates. The other side gets weaker. Watch the percentages carefully.',
        board: {
          title: 'Appreciation',
          lines: [
            'EUR/USD rises from 1.10 to 1.21',
            'Euro up: 1.21 ÷ 1.10 − 1 = +10%',
            'Dollar in euros: 0.909 → 0.826',
            'Dollar down: 0.826 ÷ 0.909 − 1 = −9.1%',
          ],
        },
      },
      {
        check: {
          ask: 'USD/JPY is 150. What does that quote tell you?',
          replies: ['One yen costs 150 dollars', 'One dollar costs 150 yen', 'The yen is 150% of the dollar', 'A dollar is worth 1.5 yen'],
          right: 1,
          why: 'The first currency is the base, so one dollar buys 150 yen. A yen is about 1/150 of a dollar, less than a cent.',
        },
      },
      { say: 'Dealers quote two prices. They buy the base at the bid and sell at the higher ask. The gap is the spread, their pay. A pip is 0.0001 for most pairs.' },
      { say: 'Currency is the biggest market on earth, trillions of dollars a day, and the dollar sits on one side of most trades. That is why the cross rate works.' },
      {
        say: 'Often you need a rate nobody quotes directly. Build it from two others through the dollar. That is a cross rate.',
        board: {
          title: 'A cross rate',
          lines: [
            'EUR/USD = 1.10 and USD/JPY = 150',
            'EUR/JPY = EUR/USD × USD/JPY',
            'EUR/JPY = 1.10 × 150 = 165',
            'One euro buys 165 yen',
          ],
        },
      },
      { say: 'Major currencies float: the dollar, euro, yen and pound move with supply and demand all day. Spot trades usually settle two business days later.' },
      { say: 'Some countries peg. The Saudi riyal is held at 3.75 to the dollar, and Hong Kong’s dollar moves in a narrow band. The eurozone shares one currency.' },
      {
        say: 'What moves a floating rate? Everything that changes demand for a currency. Here are the five big drivers.',
        board: {
          title: 'What moves a rate',
          lines: [
            'Inflation: higher inflation, weaker currency over years',
            'Interest rates: higher rates attract money',
            'Trade: exporters buy the home currency; importers sell it',
            'Investment flows and risk mood',
            'Central bank action and expectations',
          ],
        },
      },
      {
        say: 'Inflation has a classic rule. If a basket costs more at home, the currency should fall until it buys the same abroad. That is purchasing power parity.',
        board: {
          title: 'Purchasing power parity',
          lines: [
            'Same goods, same price, in a common currency',
            'Basket: $5.00 in the U.S., €4.00 in Europe',
            'PPP rate = 5.00 ÷ 4.00 = 1.25 dollars per euro',
            'Relative PPP: inflation gap ≈ yearly currency change',
            'U.S. 2%, Mexico 6%: the peso slides about 4% a year',
          ],
        },
      },
      {
        check: {
          ask: 'Country A has 8% inflation and its main trading partner has 2%. What should happen to A’s currency over many years?',
          replies: ['It strengthens about 6% a year', 'It weakens about 6% a year', 'Nothing, inflation never matters', 'It stays pegged'],
          right: 1,
          why: 'Under relative PPP the currency with higher inflation depreciates by about the gap, here 6% a year. It holds over years but not over weeks.',
        },
      },
      {
        lab: {
          title: 'Reading a dealer’s screen',
          at: 1,
          intro: 'Come over to the price board. Odalys has the euro-dollar screen up, live. Read it the way a dealer does.',
          steps: [
            { do: 'Read the quote on the screen', see: 'EUR/USD bid 1.0998, ask 1.1002. Odalys: “I buy euros from you at 1.0998 and sell them to you at 1.1002.” The gap is 0.0004, four pips.' },
            {
              do: 'Sell €100,000 to the dealer',
              ask: 'How many dollars do you receive?',
              replies: ['$109,980', '$110,020', '$110,000'],
              right: 0,
              why: 'You sell at the dealer’s bid: 100,000 × 1.0998 = $109,980. A dealer buying from you pays the lower price.',
            },
            {
              do: 'Now buy €100,000, then sell it straight back',
              ask: 'How much do you lose to the spread?',
              replies: ['$0', '$40', '$400'],
              right: 1,
              why: 'You pay 100,000 × 1.1002 = $110,020 and get back $109,980. The loss is $40, the dealer’s pay for always being ready.',
            },
            { do: 'Watch the screen after an unexpected rate rise in Europe', see: 'The euro jumps to 1.1100 in seconds. Money chasing a higher euro return pushes the rate up. Odalys stays calm: “News moves it. I just keep quoting.”' },
          ],
          record: 'In your own words: why does a dealer quote a bid and a higher ask, and who pays the spread?',
          after: 'You paid $40 on $110,000, tiny, but it is on every trade. Large firms and small travelers pay it alike, in different sizes.',
        },
      },
      { say: 'Be careful with forecasts. Rates are hard to predict, even for professionals. Most firms do not try. They manage the risk, which is next lesson.' },
      { pause: 'Any questions so far? Base and quote is the part that trips people, so ask until it is clear.' },
      {
        solve: {
          title: 'The same goods, a stronger euro',
          prompt: 'A U.S. firm will pay €50,000 for goods. EUR/USD is 1.10 today. If the euro rises 10% to 1.21 before it pays, how many more dollars does the bill cost?',
          answer: 5500,
          unit: 'dollars',
          accept: ['$5,500', '5500.00'],
          hints: [
            'Find the dollar cost at each rate: euros times the rate.',
            '50,000 × 1.21 = 60,500 and 50,000 × 1.10 = 55,000. Subtract.',
          ],
          solution: 'At 1.10: 50,000 × 1.10 = $55,000. At 1.21: 50,000 × 1.21 = $60,500. The bill rises by $5,500, which is a 10% rise in the euro.',
          after: 'Five thousand five hundred dollars, and no change to the goods. That is currency risk.',
        },
      },
      {
        solve: {
          title: 'A cross rate',
          prompt: 'EUR/USD is 1.20 and USD/CAD is 1.30. Using EUR/CAD = EUR/USD × USD/CAD, what is the EUR/CAD rate?',
          answer: 1.56,
          tolerance: 0.005,
          unit: 'Canadian dollars per euro',
          hints: [
            'Multiply the two quotes. The dollars cancel.',
            '1.20 × 1.30.',
          ],
          solution: 'EUR/CAD = 1.20 × 1.30 = 1.56. One euro buys 1.56 Canadian dollars. The USD in the middle cancels: EUR/USD × USD/CAD leaves EUR/CAD.',
          after: 'One point five six. Dealers do this in their heads all day.',
        },
      },
      {
        solve: {
          title: 'The inflation gap',
          prompt: 'U.S. inflation is 2% a year and Mexico’s is 6%. By relative purchasing power parity, about how much should the peso weaken against the dollar each year, in percent?',
          answer: 4,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Relative PPP: the currency change is about the inflation gap.',
            '6 − 2.',
          ],
          solution: 'Gap = 6% − 2% = 4%. The peso should lose about 4% a year against the dollar so that prices stay equal across the border. The exact figure is a little different but close.',
          after: 'Four percent. Over ten years that adds up to a third of the currency’s value.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you read EUR/USD = 1.10, and what pushes a currency to weaken over years?',
          example: 'One euro costs $1.10. A country with higher inflation than its partners tends to see its currency weaken over time.',
        },
      },
      { say: 'Next time: what a firm can actually do about all this. We call it hedging, and it is a tool, not a bet.' },
    ],
    recap: [
      'A quote like EUR/USD 1.10 says how many dollars one euro costs. Base times rate gives the quote currency.',
      'Dealers buy at the bid and sell at the higher ask. The spread is a real cost on each trade.',
      'A cross rate multiplies two quotes: EUR/JPY = EUR/USD × USD/JPY.',
      'Rates move on inflation, interest rates, trade, investment flows and central banks. Purchasing power parity ties currencies to inflation over years.',
    ],
    words: [
      { term: 'exchange rate', means: 'The price of one currency in terms of another' },
      { term: 'base currency', means: 'The first currency in a quote, the one being priced' },
      { term: 'bid and ask', means: 'The price a dealer pays and the higher price a dealer charges' },
      { term: 'spread', means: 'The gap between bid and ask' },
      { term: 'cross rate', means: 'A rate worked out from two others through a third currency' },
      { term: 'peg', means: 'A fixed or tightly held rate against another currency' },
      { term: 'purchasing power parity', means: 'The idea that exchange rates adjust until the same goods cost the same everywhere' },
    ],
    homework: {
      deed: 'Track one exchange rate for a week and explain one move',
      how: 'Pick one currency pair, such as USD/EUR or USD/JPY, and write down the rate at the same time each day for a week. Compute the weekly percent change. Then search the news and write two sentences on one event that may explain a move.',
      link: 'https://www.federalreserve.gov/releases/h10/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ib302-2',
    title: 'Hedging currency risk',
    minutes: 14,
    goals: [
      'Name the three kinds of currency exposure',
      'Hedge a foreign payment with a forward contract and compute its rate',
      'Say what each hedge costs and what it gives up',
    ],
    steps: [
      {
        say: 'Last time a euro bill grew by $5,500 while the goods stayed the same. Today we learn to stop that from happening.',
        board: {
          title: 'Hedging Currency Risk',
          lines: [
            'The three kinds of exposure',
            'The forward contract',
            'Where the forward rate comes from',
            'The money market hedge, and options',
            'Natural hedges, and what hedging costs',
          ],
        },
      },
      {
        say: 'Start with a case. A U.S. importer owes €200,000 in 90 days. The rate today is 1.10. The bill is $220,000 today. But who knows in 90 days?',
        board: {
          title: 'The risk in one picture',
          lines: [
            'Owe €200,000 in 90 days',
            'Euro at 1.10: bill $220,000',
            'Euro at 1.15: bill $230,000 (+$10,000)',
            'Euro at 1.05: bill $210,000 (−$10,000)',
          ],
        },
      },
      {
        say: 'Firms face three kinds of currency exposure. The first is the one we will hedge today.',
        board: {
          title: 'Three exposures',
          lines: [
            'Transaction: a known payment in foreign currency',
            'Translation: foreign books turned into dollars for the report',
            'Economic: lasting change in competitiveness',
            'Today: transaction exposure',
          ],
        },
      },
      {
        say: 'The simplest tool is a forward contract. You agree today on a rate for a future date. Then it does not matter where the market goes.',
        board: {
          title: 'A forward contract',
          lines: [
            'Agree today: buy €200,000 in 90 days at 1.1050',
            'Cost: 200,000 × 1.1050 = $221,000, locked in',
            'Euro at 1.15 or 1.05: you still pay $221,000',
            'No premium paid up front; a bank agrees the rate',
          ],
        },
      },
      {
        say: 'Why 1.1050 and not 1.10? The forward rate comes from interest rates in the two countries. It is not a forecast. Here is the idea.',
        board: {
          title: 'Where the forward rate comes from',
          lines: [
            'Forward = Spot × (1 + dollar rate) ÷ (1 + euro rate)',
            'Spot 1.10, dollar 5%, euro 3%, one year',
            'Forward = 1.10 × 1.05 ÷ 1.03 = 1.1214',
            'The higher-rate currency trades at a forward discount',
          ],
        },
      },
      { say: 'It is called covered interest parity. If forwards were any other price, traders could earn a riskless profit, and they would trade it away in seconds.' },
      {
        check: {
          ask: 'U.S. interest rates are 5% and euro rates are 3%. Compared with the spot rate, the one-year EUR/USD forward rate will be...',
          replies: ['Higher than spot', 'Lower than spot', 'Equal to spot', 'Equal to the expected future spot'],
          right: 0,
          why: 'Forward = spot × 1.05 ÷ 1.03, which is above spot. The lower-rate currency, the euro, trades at a forward premium. It is arithmetic, not a prediction.',
        },
      },
      {
        say: 'A second way to get the same result is the money market hedge. You do it yourself with loans and deposits. Watch it match the forward.',
        board: {
          title: 'A money market hedge',
          lines: [
            'Owe €100,000 in one year; euro deposits pay 3%',
            'Deposit 100,000 ÷ 1.03 = €97,087 today',
            'Buy it at 1.10: $106,796 today (borrow dollars at 5%)',
            'Repay in a year: 106,796 × 1.05 = $112,136',
            'Same as the forward: 100,000 × 1.1214',
          ],
        },
      },
      { say: 'A third tool is a currency option: you pay a premium for the right, not the duty, to buy euros at a set rate. If the euro falls, let it lapse.' },
      { say: 'Hedges need not be financial. A natural hedge is to earn and spend in the same currency. Invoicing in your own currency moves the risk to the buyer.' },
      {
        check: {
          ask: 'A U.S. exporter sells goods and agrees to be paid in dollars. Who now bears the exchange rate risk?',
          replies: ['The exporter', 'The foreign buyer', 'The U.S. government', 'Nobody'],
          right: 1,
          why: 'The buyer must find the dollars, so the buyer carries the risk. It may cost the exporter a sale if the buyer wants its own currency.',
        },
      },
      {
        lab: {
          title: 'Locking a rate',
          at: 2,
          intro: 'Come over to the order desk. Winston has your importer’s ticket on the slate: €200,000 due in 90 days. Let us see what a forward does.',
          steps: [
            { do: 'Place the forward order', see: 'Buy €200,000 forward, delivery in 90 days, at 1.1050. Cost fixed at $221,000. Winston stamps it. “Done. That number cannot move.”' },
            {
              do: 'Fast-forward 90 days: the euro is at 1.15',
              ask: 'What would an unhedged firm pay?',
              replies: ['$221,000', '$230,000', '$220,000'],
              right: 1,
              why: '200,000 × 1.15 = $230,000. Your forward saved you $9,000.',
            },
            {
              do: 'Run it again: the euro is at 1.05',
              ask: 'The unhedged firm pays $210,000. Who did better?',
              replies: ['The hedged firm', 'The unhedged firm', 'They are the same'],
              right: 1,
              why: 'Unhedged paid $210,000, hedged $221,000. A forward removes the bad outcome and the good one. You bought certainty, not a better price.',
            },
            {
              do: 'Tally what the hedge gave the firm',
              ask: 'What does hedging chiefly deliver?',
              replies: ['A higher profit on average', 'A known dollar cost', 'A guaranteed gain'],
              right: 1,
              why: 'A known cost lets the firm price its goods and plan. The rate was fair at the time, so on average it gives no extra profit, only less risk.',
            },
          ],
          record: 'In your own words: when would a firm choose an option over a forward?',
          after: 'Remember that hedging is a decision about risk, not a guess about direction. That is the whole discipline.',
        },
      },
      { say: 'Treasurers do not hedge everything. They set a policy, say most of the next quarter and less beyond. Hedging has costs.' },
      { say: 'Not hedging is a choice too. A firm that leaves the risk open is betting. The point is to decide on purpose, not to guess.' },
      { pause: 'Any questions? Covered interest parity is a lot at once. Ask for any step you would like me to redo.' },
      {
        solve: {
          title: 'A forward’s cost',
          prompt: 'A U.S. firm owes €200,000 in 90 days. It buys the euros forward at 1.1050 dollars per euro. What is its dollar cost, locked in?',
          answer: 221000,
          unit: 'dollars',
          accept: ['$221,000', '221000.00'],
          hints: [
            'Euros owed times the forward rate gives dollars.',
            '200,000 × 1.1050.',
          ],
          solution: 'Cost = €200,000 × 1.1050 = $221,000. It does not change with the spot rate, since the rate is fixed by the contract.',
          after: 'Two hundred twenty-one thousand, locked. Whatever the euro did, that was the number.',
        },
      },
      {
        solve: {
          title: 'The one-year forward rate',
          prompt: 'EUR/USD spot is 1.10. One-year interest rates are 5% in dollars and 3% in euros. Using Forward = Spot × (1.05 ÷ 1.03), what is the one-year forward rate?',
          answer: 1.1214,
          tolerance: 0.002,
          hints: [
            'Divide 1.05 by 1.03 first. It is about 1.0194.',
            'Multiply 1.10 by 1.0194.',
          ],
          solution: 'Forward = 1.10 × 1.05 ÷ 1.03 = 1.10 × 1.019417 = 1.1214. It is above spot because the dollar has the higher interest rate.',
          after: 'One point one two one four. That is the price of the interest rate difference, nothing more.',
        },
      },
      {
        solve: {
          title: 'The money market hedge',
          prompt: 'You owe €100,000 in one year. Euro deposits pay 3%, and EUR/USD spot is 1.10. How many dollars do you need today to buy the euros to deposit?',
          answer: 106796,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$106,796', '106796.12'],
          hints: [
            'You need enough euros today that, with 3% interest, they grow to €100,000.',
            '100,000 ÷ 1.03 = about €97,087. Convert at 1.10.',
          ],
          solution: 'Euros to deposit: 100,000 ÷ 1.03 = €97,087.38. In dollars: 97,087.38 × 1.10 = $106,796. In a year, borrowed at 5%, that is $112,136, equal to the forward.',
          after: 'About $106,796. Done properly, the two hedges cost the same, which is covered interest parity at work.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a forward contract give you, and what does it take away?',
          example: 'It gives a known rate and cost. It takes away the chance of a better rate if the market moves my way.',
        },
      },
      { say: 'Next, the plumbing: how money and goods actually move across a border, and who stands behind the promise.' },
    ],
    recap: [
      'Transaction exposure is a known payment in a foreign currency. Translation and economic exposure are the other two kinds.',
      'A forward fixes the rate for a future date. It removes the bad outcome and the good one.',
      'For EUR/USD, forward = spot × (1 + dollar rate) ÷ (1 + euro rate). It reflects interest rates, not a forecast.',
      'Options keep the upside for a premium. Natural hedges, like matching income and costs, are cheap. Hedging has costs, and so does leaving risk open.',
    ],
    words: [
      { term: 'transaction exposure', means: 'Risk on a payment already owed or due in a foreign currency' },
      { term: 'forward contract', means: 'An agreement to exchange currencies at a fixed rate on a future date' },
      { term: 'covered interest parity', means: 'The link between spot, forward and the two interest rates' },
      { term: 'forward premium', means: 'A forward rate above spot for the base currency' },
      { term: 'money market hedge', means: 'Using loans and deposits to lock in a future currency cost' },
      { term: 'currency option', means: 'The right, but not the duty, to exchange currency at a set rate' },
      { term: 'natural hedge', means: 'Matching income and costs in the same currency' },
    ],
    homework: {
      deed: 'Find a firm’s currency risk in its latest report and say how it hedges',
      how: 'Pick a large company that sells abroad, such as a U.S. maker with big overseas sales. Search its latest annual report for “foreign currency” or “hedging”. Write down which currencies matter, whether it uses forwards or options, and what a 10% dollar change would do to sales.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ib302-3',
    title: 'Paying and financing across borders',
    minutes: 14,
    goals: [
      'Rank ways to get paid by how much risk each puts on seller and buyer',
      'Follow a letter of credit and read the Incoterms FOB and CIF',
      'Find the true cost of sending money and of borrowing in another currency',
    ],
    steps: [
      {
        say: 'Selling next door is easy. Selling across an ocean is harder: you may never meet the buyer, and courts are far away. Payment terms solve this.',
        board: {
          title: 'Paying and Financing Across Borders',
          lines: [
            'The trust problem, and the risk ladder',
            'The letter of credit',
            'Incoterms: who ships, who insures',
            'What a transfer really costs',
            'Borrowing in another currency',
          ],
        },
      },
      { say: 'Both sides are nervous. The seller fears not being paid. The buyer fears not getting the goods. Terms decide who bears the risk.' },
      {
        say: 'Here are four ways to be paid. Seen from the seller, they run from safest to riskiest. The buyer sees the same ladder upside down.',
        board: {
          title: 'The risk ladder (seller’s view)',
          lines: [
            '1. Cash in advance: safest for seller',
            '2. Letter of credit: a bank promises to pay',
            '3. Documentary collection: banks pass papers, no promise',
            '4. Open account: ship now, buyer pays later; riskiest',
          ],
        },
      },
      {
        say: 'The letter of credit is the classic tool. The buyer’s bank promises the seller payment if the papers match. Follow the steps.',
        board: {
          title: 'A letter of credit',
          lines: [
            '1. Buyer’s bank issues the L/C to the seller',
            '2. Seller ships the goods',
            '3. Seller presents papers to a bank (invoice, bill of lading)',
            '4. The bank checks them against the L/C, exactly',
            '5. If they match, the bank pays the seller',
          ],
        },
      },
      { say: 'Banks deal in documents, not goods. A wrong date or a misspelled name is a discrepancy, and the bank may refuse to pay. Read the terms with care.' },
      {
        check: {
          ask: 'Under a letter of credit, when must the issuing bank pay the seller?',
          replies: ['When the buyer feels satisfied with the goods', 'When the seller ships, whatever the papers say', 'When the papers presented match the credit’s terms', 'Only after the buyer’s inspection'],
          right: 2,
          why: 'The promise is tied to documents. If they match the letter of credit exactly, the bank pays, even if the buyer later complains. That is what makes it reliable.',
        },
      },
      { say: 'Documentary collection is cheaper but weaker. Banks hand over papers against payment but promise nothing. If the buyer balks, the seller is stuck.' },
      {
        say: 'Next, who handles the shipping? The International Chamber of Commerce publishes Incoterms, standard terms. The current set is Incoterms 2020.',
        board: {
          title: 'Four Incoterms, simply',
          lines: [
            'EXW: buyer collects at the seller’s door; buyer bears most',
            'FOB: seller loads on the ship; buyer pays sea freight',
            'CIF: seller pays freight and insurance to the port',
            'DDP: seller delivers to buyer’s door, duties paid',
            'More cost and risk on the seller as you go down',
          ],
        },
      },
      {
        check: {
          ask: 'A Chicago buyer wants to pick the goods up from a seller’s factory abroad and handle all shipping. Which term fits?',
          replies: ['DDP', 'CIF', 'FOB', 'EXW'],
          right: 3,
          why: 'Under EXW the seller just makes the goods available at its own premises. The buyer arranges everything after that. DDP is the opposite, with the seller handling it all.',
        },
      },
      {
        lab: {
          title: 'Following a letter of credit',
          at: 0,
          intro: 'Come over to the demonstration table. Winston has laid out a letter of credit and a tray of shipping papers. Let us test them.',
          steps: [
            { do: 'Read the credit’s terms', see: 'Pay $80,000 against: a commercial invoice, a full set of bills of lading, and an insurance certificate. Goods shipped by June 30.' },
            {
              do: 'Present papers showing shipment on July 3',
              ask: 'What does the bank do?',
              replies: ['Pays anyway', 'Rejects them for a discrepancy', 'Pays half'],
              right: 1,
              why: 'The shipment date is after the credit’s deadline, so the papers do not match. The bank is bound to its terms, not to the seller’s good intentions.',
            },
            { do: 'Ask the buyer to extend the deadline, then present again', see: 'The buyer agrees and its bank amends the credit to July 5. The papers now match. The bank pays $80,000 within days, then collects from the buyer. Winston stamps it paid.' },
            {
              do: 'Check whose promise stands behind the payment',
              ask: 'After the credit is issued, whose promise protects the seller?',
              replies: ['The buyer’s alone', 'The issuing bank’s', 'No one’s'],
              right: 1,
              why: 'The bank’s promise replaces the buyer’s. That is why it works across borders: a bank’s credit is easier to trust than a stranger’s.',
            },
          ],
          record: 'In your own words: why does a letter of credit make an unknown buyer safe to sell to?',
          after: 'That is the whole trick: replace a stranger’s promise with a bank’s.',
        },
      },
      {
        say: 'Now small payments. Sending money abroad has two costs: a fee, and a poorer exchange rate than the real one. The second is often bigger.',
        board: {
          title: 'The true cost of a transfer',
          lines: [
            'Mid-market rate: $1 = €0.90 (the fair rate)',
            'Provider’s rate: $1 = €0.87, plus a $5 fee',
            'Send $1,000: (1,000 − 5) × 0.87 = €865.65',
            'At the fair rate: 1,000 × 0.90 = €900',
            'Shortfall €34.35 ÷ 900 = 3.8%',
          ],
        },
      },
      { say: 'So compare the euros that arrive, not the fee alone. Banks usually cost more than specialist transfer services. Check both before you send.' },
      {
        say: 'Financing across borders. Exporters can get paid early through trade finance, such as factoring, and the U.S. EXIM Bank backs some export loans.',
      },
      {
        say: 'Firms also borrow in other currencies, often because the rate is lower. But the exchange rate can add to the cost.',
        board: {
          title: 'Borrowing in euros',
          lines: [
            'Borrow €1,000,000 at 3% when EUR/USD = 1.10',
            'Receive $1,100,000',
            'Repay €1,030,000 when EUR/USD = 1.15',
            'Cost in dollars: 1,030,000 × 1.15 = $1,184,500',
            'Effective dollar rate: 1,184,500 ÷ 1,100,000 − 1 = 7.68%',
          ],
        },
      },
      {
        check: {
          ask: 'A U.S. firm borrows euros at 3% while a dollar loan costs 5%. Over the year the euro strengthens sharply. What happens to its real cost?',
          replies: ['It is still 3%', 'It becomes much higher than 3%', 'It falls below 3%', 'It is exactly 5%'],
          right: 1,
          why: 'The firm repays in euros that now cost more dollars, which adds to the 3%. A foreign loan is cheap only if the currency does not rise against you.',
        },
      },
      { pause: 'Any questions? Terms and Incoterms feel like jargon until you do a deal. Ask me about any of them.' },
      {
        solve: {
          title: 'The cost of sending money',
          prompt: 'The fair rate is $1 = €0.90. A provider charges a $5 fee and converts at $1 = €0.87. You send $1,000. The euros arriving fall short of the fair amount by what percent?',
          answer: 3.8,
          tolerance: 0.15,
          unit: 'percent',
          hints: [
            'Euros that arrive: (1,000 − 5) × 0.87. Fair amount: 1,000 × 0.90 = 900.',
            'Arrives: 865.65. The shortfall is 34.35. Divide by 900.',
          ],
          solution: 'Arrives: 995 × 0.87 = €865.65. Fair: 1,000 × 0.90 = €900. Shortfall = 34.35, and 34.35 ÷ 900 = 0.0382, about 3.8%.',
          after: 'Three point eight percent. A fee that looked like half a percent was the small part.',
        },
      },
      {
        solve: {
          title: 'What the euro loan really cost',
          prompt: 'A U.S. firm borrows €1,000,000 at 3% for a year when EUR/USD is 1.10. It repays when EUR/USD is 1.15. What is its effective dollar interest rate, in percent?',
          answer: 7.68,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Dollars received: 1,000,000 × 1.10. Euros repaid: 1,000,000 × 1.03.',
            'Repaid in dollars: 1,030,000 × 1.15 = 1,184,500. Divide by 1,100,000 and subtract 1.',
          ],
          solution: 'Received: $1,100,000. Repaid: €1,030,000 × 1.15 = $1,184,500. Effective rate = 1,184,500 ÷ 1,100,000 − 1 = 0.0768, which is 7.68%, well above the 5% dollar loan.',
          after: 'Seven point six eight. The cheap loan was not cheap once the euro rose.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a letter of credit safer for a seller than an open account?',
          example: 'A bank promises to pay if the papers match, so the seller does not rely on the buyer. On an open account the seller ships first and hopes.',
        },
      },
      { say: 'You can now say how a deal is paid for, shipped and financed. The last piece is the risk that no contract covers: politics.' },
    ],
    recap: [
      'From the seller’s view, risk rises: cash in advance, letter of credit, documentary collection, open account.',
      'A letter of credit swaps the buyer’s promise for a bank’s, but only if the documents match exactly.',
      'Incoterms 2020 say who pays and bears risk: EXW leaves most to the buyer, DDP to the seller.',
      'Compare transfers by what arrives. A foreign-currency loan costs more than its rate if that currency rises against you.',
    ],
    words: [
      { term: 'letter of credit', means: 'A bank’s promise to pay a seller if stated documents are presented' },
      { term: 'open account', means: 'Selling on credit: goods ship first and the buyer pays later' },
      { term: 'bill of lading', means: 'A shipping paper that is a receipt and title for goods on a carrier' },
      { term: 'Incoterms', means: 'Standard trade terms that say who pays freight, insurance and risk' },
      { term: 'discrepancy', means: 'A mismatch between documents and a letter of credit’s terms' },
      { term: 'mid-market rate', means: 'The fair midpoint between the buy and sell exchange rates' },
      { term: 'trade finance', means: 'Loans and services that fund goods moving across borders' },
    ],
    homework: {
      deed: 'Compare the true cost of sending $1,000 abroad on two services',
      how: 'Look up today’s mid-market rate for a currency pair. Then get a quote to send $1,000 from two providers, such as your bank and one transfer service. For each, note the fee and the rate, work out the amount that arrives, and compute its shortfall from the mid-market amount.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ib302-4',
    title: 'Political risk and international investment',
    minutes: 14,
    goals: [
      'Tell direct investment from portfolio investment, and list the main political risks',
      'Price political risk with a higher discount rate and an expected loss',
      'Combine local return and currency change into a return in dollars',
    ],
    steps: [
      {
        say: 'Last lesson. A firm can hedge a currency, but a government that changes the rules is far harder to hedge. Today: how to weigh that risk.',
        board: {
          title: 'Political Risk and International Investment',
          lines: [
            'Direct investment and portfolio investment',
            'The kinds of political risk',
            'Pricing it: a higher discount rate, an expected loss',
            'Managing it: insurance, partners, structure',
            'Returns abroad include the currency',
          ],
        },
      },
      {
        say: 'Two ways to invest abroad. Direct investment means building or buying a business you control. Portfolio investment means buying stocks or bonds.',
        board: {
          title: 'Two kinds of foreign investment',
          lines: [
            'Foreign direct investment (FDI): a lasting interest',
            'Standard test: 10% or more of the voting shares',
            'Greenfield: build new. Acquisition: buy existing',
            'Portfolio investment: stocks and bonds, no control',
          ],
        },
      },
      { say: 'Firms go abroad for customers, for lower costs, for resources, and to spread their risk. Each of those pulls has a price, and part of it is political.' },
      {
        say: 'Political risk is the chance that a government or event changes the value of your investment. It comes in several forms.',
        board: {
          title: 'Kinds of political risk',
          lines: [
            'Expropriation: assets seized (or taxed away, slowly)',
            'Transfer and convertibility limits: cannot move profits out',
            'Political violence: war, riots, terror',
            'Rule changes: contracts broken, taxes raised',
            'Sanctions: legal bans on doing business',
          ],
        },
      },
      { say: 'A firm builds a factory abroad. Two years on, a new law bans sending profits home. The factory runs, but the money is stuck. That is transfer risk.' },
      {
        check: {
          ask: 'A foreign government stops companies from exchanging local currency for dollars. Which political risk is this?',
          replies: ['Expropriation', 'Political violence', 'Convertibility and transfer risk', 'A fall in the exchange rate'],
          right: 2,
          why: 'The investment still exists, but profits cannot leave. That is convertibility and transfer risk. It is different from a falling rate, where conversion is possible at a worse price.',
        },
      },
      {
        say: 'How do you price it? One common way is to add a country risk premium to the discount rate. A riskier place means future cash is worth less today.',
        board: {
          title: 'A country risk premium',
          lines: [
            'A $1,000,000 cash flow in one year',
            'At a 10% discount rate: PV = $909,091',
            'Add a 4-point country premium: 14%',
            'PV = 1,000,000 ÷ 1.14 = $877,193',
            'Higher premium, lower value today',
          ],
        },
      },
      {
        say: 'A second way is an expected loss. Estimate a chance of a bad event and the share you would lose. Multiply them.',
        board: {
          title: 'Expected loss',
          lines: [
            'Invest $50 million',
            'Chance of expropriation: 10%',
            'Loss if it happens: 60% of the investment = $30 million',
            'Expected loss = 0.10 × 30 = $3 million',
          ],
        },
      },
      { say: 'The probabilities are guesses, so lean on ranges and ask what would change your mind. The exercise forces you to say the risk out loud.' },
      {
        lab: {
          title: 'The country risk board',
          at: 1,
          intro: 'Come over to the price board. Odalys has posted dollar-bond yields for three countries beside the U.S. Treasury. The numbers are illustrative.',
          steps: [
            { do: 'Read the board', see: 'U.S. Treasury 10-year: 4.3%. Country A: 4.6%. Country B: 6.3%. Country C: 11.3%. The gaps over Treasuries are 30, 200 and 700 basis points.' },
            {
              do: 'Rank the countries by risk',
              ask: 'Which does the market see as the riskiest borrower?',
              replies: ['Country A', 'Country B', 'Country C'],
              right: 2,
              why: 'Investors demand the highest extra yield, 700 basis points, from Country C. A wider spread means more perceived risk of default or trouble.',
            },
            { do: 'Add each spread to a 10% project discount rate', see: 'A: 10.3%, so $1,000,000 next year is worth $906,618. B: 12.0%, worth $892,857. C: 17.0%, worth $854,701. A rough method, but it shows the price of risk.' },
            {
              do: 'News: Country B announces capital controls',
              ask: 'What does B’s yield on the board most likely do?',
              replies: ['Rises, as investors want more for the risk', 'Falls', 'Stays exactly the same'],
              right: 0,
              why: 'Capital controls raise the chance investors cannot get their money out. They demand a higher yield, which pushes the price down.',
            },
          ],
          record: 'In your own words: how does a bond market tell you about political risk before a company does?',
          after: 'The market prices risk every second. A manager who reads it is never the last to know.',
        },
      },
      {
        say: 'To manage it: political risk insurance (MIGA, the U.S. DFC), local partners, investing in stages, arbitration terms. None removes it all.',
      },
      {
        say: 'Remember currency too. A foreign return in dollars blends two moves: what the investment earned locally and what the currency did.',
        board: {
          title: 'Return in dollars',
          lines: [
            '(1 + local return) × (1 + currency change) − 1',
            'Foreign stock +12% in local currency',
            'Currency falls 8% against the dollar',
            '1.12 × 0.92 − 1 = +3.04% in dollars',
          ],
        },
      },
      {
        check: {
          ask: 'A U.S. investor owns a foreign stock that rises 10% in local currency while that currency falls 10% against the dollar. What is the dollar return?',
          replies: ['0%', '+1%', '−1%', '+10%'],
          right: 2,
          why: '1.10 × 0.90 − 1 = −0.01, which is −1%. The two moves multiply. They do not simply cancel, because the loss applies to a larger amount.',
        },
      },
      { say: 'One legal warning. The U.S. Foreign Corrupt Practices Act bans bribing foreign officials, and sanctions lists bar some deals. Ignorance is no defense.' },
      { pause: 'Any questions? Political risk has no right answer, only informed ones, so tell me what you would like to test.' },
      {
        solve: {
          title: 'Value with a risk premium',
          prompt: 'A project will return $1,000,000 in one year. The base discount rate is 10% and the country adds a 4-point risk premium. What is the present value, to the nearest dollar?',
          answer: 877193,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$877,193', '877192.98'],
          hints: [
            'The discount rate is now 10% + 4% = 14%.',
            'PV = 1,000,000 ÷ 1.14.',
          ],
          solution: 'The discount rate is 14%. PV = 1,000,000 ÷ 1.14 = $877,193. Without the premium it would be $909,091, so the country risk costs about $31,900.',
          after: 'About $877,000. A project must earn that extra four points to be worth the risk.',
        },
      },
      {
        solve: {
          title: 'An expected loss',
          prompt: 'You will invest $50 million abroad. There is a 10% chance of expropriation, in which you would lose 60% of the investment. What is the expected loss, in millions of dollars?',
          answer: 3,
          unit: 'million dollars',
          accept: ['$3 million', '3000000', '$3,000,000'],
          hints: [
            'Loss if it happens: 60% of $50 million.',
            '30 × 0.10.',
          ],
          solution: 'Loss if it happens = 0.60 × 50 = $30 million. Expected loss = 0.10 × 30 = $3 million. That is 6% of the investment, which the expected profit must cover.',
          after: 'Three million. Not a prediction, just a price tag you can set against the return.',
        },
      },
      {
        solve: {
          title: 'A return in dollars',
          prompt: 'A U.S. investor owns a foreign stock that gains 12% in local currency. The currency falls 8% against the dollar. What is the return in dollars, in percent?',
          answer: 3.04,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Multiply the two growth factors, 1.12 and 0.92.',
            '1.12 × 0.92 = 1.0304.',
          ],
          solution: 'Return in dollars = 1.12 × 0.92 − 1 = 1.0304 − 1 = 0.0304, which is 3.04%. A 12% stock gain became about 3% after the currency fell.',
          after: 'Three point oh four. Currency took most of it. Remember this when you hear about foreign returns.',
        },
      },
      {
        explain: {
          ask: 'Explain how a company can price the political risk of a foreign factory.',
          look: ['discount rate', 'premium', 'probability', 'expected loss', 'insurance', 'present value'],
          model: 'Add a country risk premium to the discount rate so future cash is worth less today, or multiply the chance of a bad event by the loss it would cause. Insurance and local partners can cut the risk.',
        },
      },
      { say: 'That is Global Finance: rates, hedges, payments and politics. When a headline says a currency fell, you know who gains, who loses and what to do.' },
    ],
    recap: [
      'FDI is a lasting stake of about 10% or more in a business abroad. Portfolio investment is stocks and bonds without control.',
      'Political risk includes expropriation, transfer limits, violence, rule changes and sanctions.',
      'Price it by adding a country premium to the discount rate, or by multiplying probability by loss.',
      'A foreign return in dollars is (1 + local return) × (1 + currency change) − 1. Insurance, partners and staging reduce the risk.',
    ],
    words: [
      { term: 'foreign direct investment', means: 'A lasting stake in a business abroad, often 10% or more of its voting shares' },
      { term: 'portfolio investment', means: 'Buying foreign stocks or bonds without control of the firm' },
      { term: 'expropriation', means: 'A government taking over private property' },
      { term: 'convertibility risk', means: 'The danger that local currency cannot be exchanged for dollars' },
      { term: 'country risk premium', means: 'An extra amount added to the discount rate for a country’s risk' },
      { term: 'political risk insurance', means: 'Coverage against seizure, violence or currency blocks abroad' },
      { term: 'sanctions', means: 'Legal limits on trade or dealings with a country, firm or person' },
    ],
    homework: {
      deed: 'Write a one-page political-risk note on a country a firm might enter',
      how: 'Pick one country. Find its sovereign credit rating or the yield on its dollar bonds, then read one recent news item on its politics or currency. Write a page: which of the five political risks matter most there, how you would price one, and one way a firm could reduce it.',
      link: 'https://www.miga.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'GBP/USD is quoted at 1.25. What does that mean?',
    replies: ['One pound costs 1.25 dollars', 'One dollar costs 1.25 pounds', 'The pound is 1.25% of a dollar', 'One pound buys 0.80 dollars'],
    right: 0,
    why: 'The first currency is the base. One pound costs $1.25. The dollar price of a pound is the quote, and the pound price of a dollar is its inverse, 0.80.',
  },
  {
    ask: 'EUR/USD is 1.20 and USD/CAD is 1.30. What is EUR/CAD?',
    replies: ['0.92', '1.56', '2.50', '1.50'],
    right: 1,
    why: 'EUR/CAD = EUR/USD × USD/CAD = 1.20 × 1.30 = 1.56. The dollars cancel.',
  },
  {
    ask: 'A U.S. investor holds a foreign stock that gains 10% in local currency while the local currency falls 10% against the dollar. What is the return in dollars?',
    replies: ['0%', '+10%', '−1%', '−10%'],
    right: 2,
    why: '1.10 × 0.90 = 0.99, a 1% loss. The effects multiply, so a 10% gain and a 10% fall do not cancel.',
  },
  {
    ask: 'Country X has 9% inflation and its main trading partner has 3%. By relative purchasing power parity, X’s currency tends to...',
    replies: ['Strengthen about 6% a year', 'Strengthen about 12% a year', 'Stay unchanged', 'Weaken about 6% a year'],
    right: 3,
    why: 'The inflation gap is 6 points, so the higher-inflation currency should depreciate about 6% a year. It holds over years rather than days.',
  },
  {
    ask: 'Interest rates are 6% in dollars and 2% in euros. By covered interest parity, the one-year EUR/USD forward rate is...',
    replies: ['Above the spot rate', 'Below the spot rate', 'Equal to the spot rate', 'A forecast of where the spot rate will go'],
    right: 0,
    why: 'Forward = spot × 1.06 ÷ 1.02, above spot. It reflects the interest rate gap, not a prediction.',
  },
  {
    ask: 'A U.S. firm owes €500,000 in 60 days and buys the euros forward at 1.08. What is its dollar cost?',
    replies: ['$462,963', '$500,000', '$540,000', '$580,000'],
    right: 2,
    why: '500,000 × 1.08 = $540,000, whatever the spot rate does. The $462,963 answer divides by 1.08 instead of multiplying.',
  },
  {
    ask: 'Which choice moves a seller’s currency risk onto the buyer?',
    replies: ['Buying a forward contract', 'Invoicing in the seller’s own currency', 'Using a money market hedge', 'Paying with a letter of credit'],
    right: 1,
    why: 'If the buyer must pay in the seller’s currency, the buyer carries the exchange risk. The other tools manage the risk instead of moving it.',
  },
  {
    ask: 'Under a letter of credit, the seller’s papers show shipment after the credit’s deadline. What is the bank likely to do?',
    replies: ['Pay anyway to keep the buyer happy', 'Pay half now and half later', 'Refer the case to a court', 'Refuse, citing a discrepancy'],
    right: 3,
    why: 'Banks pay against documents that match the credit’s terms exactly. A late shipment date is a discrepancy.',
  },
  {
    ask: 'Under which Incoterm does the seller deliver to the buyer’s door with import duties paid?',
    replies: ['DDP', 'FOB', 'EXW', 'CIF'],
    right: 0,
    why: 'Delivered Duty Paid puts the most cost and risk on the seller. EXW puts the most on the buyer, and FOB and CIF fall in between.',
  },
  {
    ask: 'A company buys 40% of the voting shares of a foreign firm and takes seats on its board. How is this investment best classified?',
    replies: ['Portfolio investment', 'A currency hedge', 'Foreign direct investment', 'A letter of credit'],
    right: 2,
    why: 'A lasting stake of 10% or more with influence over management is foreign direct investment. Portfolio investment is passive, without control.',
  },
];
