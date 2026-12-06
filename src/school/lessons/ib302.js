// IB 302 — Global Finance & Currency Risk. Professor Kwabena Asamoah, the Trading Floor,
// in the Goldmark Exchange. Sixteen lessons in four units and the final test; the shape is written at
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

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ib302-5',
    title: 'Practice: quotes, conversions and common slips',
    minutes: 13,
    goals: [
      'Convert an invoice either way between two currencies without a slip',
      'Use the three-step check on every conversion',
      'Work out a percent change from the right side of a quote',
    ],
    steps: [
      {
        say: 'Unit one taught you to read a quote. Unit two is practice: harder numbers, the mistakes people really make, and how to catch your own.',
        board: {
          title: 'Practice: Quotes and Conversions',
          lines: [
            'Multiply or divide? Let the units decide',
            'The three-step check',
            'Direct and indirect quotes',
            'Percent changes from the right side',
            'A live two-way quote at the price board',
          ],
        },
      },
      {
        say: 'Here is the habit that saves you. Three steps, every time, even when you are sure.',
        board: {
          title: 'The three-step check',
          lines: [
            '1. Name the base and the quote currency',
            '2. Write the unit beside every number',
            '3. Ask: should the answer be bigger or smaller?',
            'Units cancel like fractions: ¥ ÷ (¥ per $) = $',
          ],
        },
      },
      {
        say: 'A worked example. A Japanese supplier bills you ¥4,500,000. USD/JPY is 150, so 150 yen per dollar. You want dollars.',
        board: {
          title: 'Worked: a yen invoice',
          lines: [
            'Bill: ¥4,500,000. Rate: 150 yen per dollar',
            'Yen ÷ (yen per dollar) = dollars',
            '4,500,000 ÷ 150 = $30,000',
            'Check: yen are small, so fewer dollars. Yes.',
            'The slip: 4,500,000 × 150 = $675 million',
          ],
        },
      },
      { say: 'That slip is real. People multiply because the last quote they used, EUR/USD, needed multiplying. The units tell you which way, not habit.' },
      {
        check: {
          ask: 'A Japanese firm bills you ¥3,000,000 and USD/JPY is 150. How many dollars do you owe?',
          replies: ['$450,000,000', '$20,000', '$200,000', '$2,000'],
          right: 1,
          why: '3,000,000 yen ÷ 150 yen per dollar = $20,000. Multiplying gives $450 million, which fails the bigger-or-smaller check at once.',
        },
      },
      { say: 'In the U.S., a direct quote gives dollars per foreign unit, like $1.10 per euro. An indirect quote gives foreign units per dollar, like 150 yen.' },
      { say: 'Markets have a convention. The euro, pound, Australian and New Zealand dollars are quoted as the base against the dollar.' },
      { say: 'Most other currencies use the dollar as the base: USD/JPY, USD/CAD, USD/MXN, USD/CHF.' },
      { say: 'So EUR/USD rises when the euro gains, but USD/JPY rises when the yen loses. Read which side is the base before you say who got stronger.' },
      {
        say: 'Percent changes are the second trap. A move looks different from each side of the quote. Work it from the currency you are asked about.',
        board: {
          title: 'Two sides of one move',
          lines: [
            'USD/JPY goes from 140 to 154',
            'Dollar in yen: 154 ÷ 140 − 1 = +10%',
            'Yen in dollars: 140 ÷ 154 − 1 = −9.09%',
            'The dollar rose 10%; the yen fell 9.09%',
          ],
        },
      },
      {
        check: {
          ask: 'You are buying euros from your bank, which quotes EUR/USD 1.0995 / 1.1005. Which rate do you pay?',
          replies: ['1.0995, the bid', '1.1005, the ask', 'The middle, 1.1000', 'Whichever you choose'],
          right: 1,
          why: 'The bank sells you euros at its ask, the higher price. You only get the bid when you sell euros back to it.',
        },
      },
      {
        lab: {
          title: 'A two-way pound quote',
          at: 1,
          intro: 'Come to the price board. Odalys has sterling up. Your firm pays a London contractor and also gets paid by a British client.',
          steps: [
            { do: 'Read the GBP/USD quote', see: 'Bid 1.2648, ask 1.2652. Odalys: “I pay 1.2648 for pounds and sell them at 1.2652.” The pound is the base.' },
            {
              do: 'Buy £40,000 to pay the contractor',
              ask: 'How many dollars does it cost?',
              replies: ['$50,592', '$50,608', '$31,616'],
              right: 1,
              why: 'You buy pounds at the ask: 40,000 × 1.2652 = $50,608. The $31,616 answer divided, which fails the check: pounds are worth more than dollars.',
            },
            {
              do: 'Sell £25,000 your client paid you',
              ask: 'How many dollars do you receive?',
              replies: ['$31,620', '$31,630', '$19,760'],
              right: 0,
              why: 'You sell pounds at the bid: 25,000 × 1.2648 = $31,620. The dealer always takes the side that pays her the spread.',
            },
            { do: 'Ask Odalys about netting', see: 'She smiles: “Pay the contractor with the client’s pounds first. Then you only buy £15,000, and you cross the spread on less.”' },
          ],
          record: 'Which side of the quote did you use to buy, and which to sell? Write the rule in one line.',
          after: 'Buy at the ask, sell at the bid, and net what you can first. That rule never changes.',
        },
      },
      { say: 'Checking your own work is a skill, not a mood. Redo the sum the other way: $30,000 × 150 should give back ¥4,500,000. If it does, you are done.' },
      { say: 'Notice what netting did at the board: one conversion of £15,000 instead of two, and less of the spread paid.' },
      { say: 'Slow is fine. A dealer who checks twice beats one who is fast and wrong.' },
      { pause: 'Any questions? Mistakes here are cheap. On the job they cost money, so make them now.' },
      {
        solve: {
          title: 'A yen invoice',
          prompt: 'A supplier in Osaka bills you ¥4,500,000. USD/JPY is 150. How many dollars do you owe?',
          answer: 30000,
          unit: 'dollars',
          accept: ['$30,000'],
          hints: [
            'Yen divided by yen per dollar gives dollars.',
            '4,500,000 ÷ 150.',
          ],
          solution: '4,500,000 yen ÷ 150 yen per dollar = $30,000. Check backward: 30,000 × 150 = 4,500,000. Yen are worth less than dollars, so the dollar figure is smaller, as it should be.',
          after: 'Thirty thousand. And you checked it backward, which is the habit.',
        },
      },
      {
        solve: {
          title: 'How far did the yen fall?',
          prompt: 'USD/JPY moves from 140 to 154. By what percent did the yen weaken against the dollar? Give the size of the fall, to two decimals.',
          answer: 9.09,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            'Work it from the yen’s side: a yen was worth 1/140 dollars and is now 1/154.',
            '140 ÷ 154 − 1.',
          ],
          solution: 'A yen was worth 1/140 of a dollar and is now 1/154. The change is (1/154) ÷ (1/140) − 1 = 140 ÷ 154 − 1 = −0.0909, a fall of 9.09%. The dollar rose 10%; the two are not the same number.',
          after: 'Nine point oh nine, not ten. Small gaps like that matter on big sums.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you know whether to multiply or divide when you convert, and how do you check your answer?',
          look: ['base', 'units', 'bigger', 'smaller', 'check'],
          model: 'I write the units beside the rate. If I have the base currency, I multiply; if I have the quote currency, I divide, so the units cancel. Then I ask whether the answer should be bigger or smaller, and I redo it backward.',
        },
      },
      { say: 'Next time: you price a forward yourself, from the interest rates, and choose between hedges with a table instead of a hunch.' },
    ],
    recap: [
      'Let the units decide: base times the rate gives the quote currency; the quote currency divided by the rate gives the base.',
      'The three-step check: name the base, write the units, ask bigger or smaller. Then redo it backward.',
      'A move looks different from each side: USD/JPY from 140 to 154 is +10% for the dollar and −9.09% for the yen.',
      'You buy at the ask and sell at the bid. Net your payments first and you cross the spread on less.',
    ],
    words: [
      { term: 'direct quote', means: 'Home currency per unit of foreign currency, such as $1.10 per euro in the U.S.' },
      { term: 'indirect quote', means: 'Foreign currency per unit of home currency, such as 150 yen per dollar' },
      { term: 'market convention', means: 'The usual way a pair is quoted, such as EUR/USD rather than USD/EUR' },
      { term: 'netting', means: 'Offsetting money owed and money due in the same currency before converting' },
    ],
    homework: {
      deed: 'Convert three real foreign prices to dollars and check each one',
      how: 'Find three real prices in other currencies (a foreign online shop, a hotel, a train ticket). Look up today’s rate from your bank or the Federal Reserve’s H.10 page. Convert each to dollars, write the units beside every number, do the bigger-or-smaller check, and redo each backward. Keep the page.',
      link: 'https://www.federalreserve.gov/releases/h10/current/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ib302-6',
    title: 'Practice: pricing a forward for any date',
    minutes: 14,
    goals: [
      'Price a forward for 30, 90 or 180 days from spot and two interest rates',
      'Read forward points and say which currency trades at a premium',
      'Compare a forward with leaving the payment open, in a scenario table',
    ],
    steps: [
      {
        say: 'In lesson two you met the forward and where its rate comes from. Today you price forwards yourself, for any date, and use them to decide.',
        board: {
          title: 'Practice: Pricing a Forward',
          lines: [
            'The formula for any number of days',
            'Forward points',
            'Premium and discount',
            'A scenario table: hedge or not',
            'The slips: unscaled rates, flipped fractions',
          ],
        },
      },
      {
        say: 'The rule is covered interest parity. Scale each annual rate to the days, and put the quote currency’s rate on top.',
        board: {
          title: 'Forward for d days',
          lines: [
            'F = S × (1 + i_quote × d/360) ÷ (1 + i_base × d/360)',
            'EUR/USD: dollar rate on top, euro rate below',
            'Most money markets count a year as 360 days',
            'Sterling counts 365; check the market you use',
          ],
        },
      },
      {
        say: 'A worked example. EUR/USD spot 1.1000. Dollar rate 5%, euro rate 3%. Price the 90-day forward.',
        board: {
          title: 'Worked: 90 days',
          lines: [
            'Dollar side: 1 + 0.05 × 90/360 = 1.0125',
            'Euro side: 1 + 0.03 × 90/360 = 1.0075',
            'F = 1.1000 × 1.0125 ÷ 1.0075 = 1.1055',
            'Forward points: 1.1055 − 1.1000 = +55 pips',
          ],
        },
      },
      { say: 'The euro trades at a forward premium here, because euro interest is lower. The currency with the lower rate is dearer forward. That is not a forecast.' },
      { say: 'The first slip is forgetting to scale. Using 5% and 3% for a 90-day trade gives 1.1214, a forward far too high. Scale the rates to the days.' },
      {
        check: {
          ask: 'A 180-day trade, dollar rate 4% a year. What goes in the formula for the dollar side?',
          replies: ['1.04', '1.02', '1.0004', '1.40'],
          right: 1,
          why: '1 + 0.04 × 180/360 = 1.02. The annual 4% is earned only for half a year. Using 1.04 is the unscaled slip.',
        },
      },
      { say: 'The second slip is flipping the fraction. Put the base currency’s rate on top and the forward moves the wrong way. Check: lower rate, dearer forward.' },
      { say: 'Banks quote forwards as points added to spot. A dealer might say “plus fifty-five” for three months. You add them to the spot rate she gives you.' },
      { say: 'Points can be negative too. Then you subtract them, and the base currency trades at a forward discount.' },
      {
        say: 'Now use it. Your firm owes €200,000 in 90 days. Put the forward beside leaving it open, at three possible spot rates.',
        board: {
          title: 'Hedge or not: €200,000 in 90 days',
          lines: [
            'Spot then   Open (unhedged)   Forward at 1.1055',
            '1.05        $210,000          $221,100',
            '1.10        $220,000          $221,100',
            '1.16        $232,000          $221,100',
          ],
        },
      },
      { say: 'Read the table honestly. The forward is never the cheapest case and never the dearest. You give up the good surprise to escape the bad one.' },
      { say: 'Your choice depends on what the firm can bear, not on a guess about the euro.' },
      { say: 'Remember the forward is a contract. You must deliver or take the currency on the date, whatever happens to the deal.' },
      {
        check: {
          ask: 'Dollar interest is 2% and Swiss franc interest is 0.5%. Quoted as USD/CHF, how does the forward compare with spot?',
          replies: ['Above spot', 'Below spot', 'Equal to spot', 'It cannot be known'],
          right: 1,
          why: 'Here the dollar is the base and the franc is the quote. F = S × (1 + franc rate) ÷ (1 + dollar rate), so it is below spot. The lower-rate franc is dearer forward.',
        },
      },
      { pause: 'Questions? The formula is short, but which rate goes on top is where people lose points and money.' },
      {
        solve: {
          title: 'A 90-day pound forward',
          prompt: 'GBP/USD spot is 1.2500. The dollar rate is 4% a year and the pound rate is 5% a year. Use 90/360 for both. What is the 90-day forward rate, to four decimals?',
          answer: 1.2469,
          tolerance: 0.0003,
          unit: 'dollars per pound',
          hints: [
            'Dollar side on top: 1 + 0.04 × 90/360. Pound side below: 1 + 0.05 × 90/360.',
            '1.2500 × 1.01 ÷ 1.0125.',
          ],
          solution: 'Dollar side: 1 + 0.04 × 0.25 = 1.01. Pound side: 1 + 0.05 × 0.25 = 1.0125. F = 1.2500 × 1.01 ÷ 1.0125 = 1.2469. The pound, with the higher rate, trades at a forward discount of about 31 pips.',
          after: 'One point two four six nine. The higher-rate pound is cheaper forward, just as the rule says.',
        },
      },
      {
        solve: {
          title: 'Forward points',
          prompt: 'EUR/USD spot is 1.0850 and the six-month forward is 1.0921. How many forward points (pips) is that?',
          answer: 71,
          hints: [
            'Subtract spot from the forward.',
            '1.0921 − 1.0850 = 0.0071, and one pip is 0.0001.',
          ],
          solution: '1.0921 − 1.0850 = 0.0071. A pip is 0.0001, so that is 71 points. They are positive, so the euro trades at a forward premium, which means euro rates are below dollar rates.',
          after: 'Seventy-one points, a premium. You can now tell which currency pays more interest just from the points.',
        },
      },
      {
        note: {
          prompt: 'Write the forward formula in your notebook, and in one line say how you know which rate goes on top.',
          example: 'F = S × (1 + quote rate × d/360) ÷ (1 + base rate × d/360). The quote currency’s rate goes on top, so the lower-rate currency is dearer forward.',
        },
      },
      { say: 'Next time: options. They protect you like a forward but keep the good surprise, and you pay for that up front.' },
    ],
    recap: [
      'F = S × (1 + quote rate × d/360) ÷ (1 + base rate × d/360). Scale annual rates to the days.',
      'The currency with the lower interest rate trades at a forward premium. That is arithmetic, not a forecast.',
      'Forward points are the forward minus spot, counted in pips.',
      'A scenario table shows what a forward does: it removes both the bad and the good surprise.',
    ],
    words: [
      { term: 'covered interest parity', means: 'The rule that a forward rate reflects the interest-rate gap between two currencies' },
      { term: 'forward points', means: 'The forward rate minus the spot rate, in pips' },
      { term: 'forward premium', means: 'When a currency costs more forward than spot' },
      { term: 'forward discount', means: 'When a currency costs less forward than spot' },
      { term: 'scenario table', means: 'A table showing the result of a choice at several possible future rates' },
    ],
    homework: {
      deed: 'Price a real 90-day forward from published rates and compare it',
      how: 'Look up today’s EUR/USD or GBP/USD rate and a short-term interest rate for each currency (for example the U.S. three-month Treasury bill and the euro short-term rate, €STR, from the European Central Bank). Price the 90-day forward with the formula. Then build a three-row scenario table for a €100,000 bill. On paper only.',
      link: 'https://fred.stlouisfed.org/series/DTB3',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ib302-7',
    title: 'Practice: currency options as a hedge',
    minutes: 13,
    goals: [
      'Choose the right option, a call or a put, for a payment or a receipt',
      'Work out the worst case and the break-even rate with the premium counted',
      'Compare an option with a forward in a scenario table',
    ],
    steps: [
      {
        say: 'A forward locks a rate. An option sets a limit and leaves you the upside. Today you work options until choosing one is easy.',
        board: {
          title: 'Practice: Options as a Hedge',
          lines: [
            'Call: the right to buy at the strike',
            'Put: the right to sell at the strike',
            'The premium, paid up front, either way',
            'Worst case and break-even',
            'Option or forward: a table decides',
          ],
        },
      },
      { say: 'An option gives the right, but not the duty, to trade at a set rate, the strike, by a set date. The buyer pays a premium for that right.' },
      {
        say: 'Match the option to your risk. Ask one question: do I have to buy the foreign currency, or sell it?',
        board: {
          title: 'Which option?',
          lines: [
            'You must PAY euros: fear a rising euro: buy a euro CALL',
            'You will RECEIVE euros: fear a falling euro: buy a euro PUT',
            'The option caps the bad case',
            'If the market is kinder, let it lapse',
          ],
        },
      },
      {
        check: {
          ask: 'A U.S. exporter will be paid ¥50 million in three months. Which option protects it?',
          replies: ['A yen call', 'A yen put', 'A forward to buy yen', 'No option can'],
          right: 1,
          why: 'It will receive yen and must sell them, so it fears a falling yen. A yen put gives the right to sell at the strike.',
        },
      },
      {
        say: 'A worked case. You owe €200,000 in 90 days. You buy a euro call, strike 1.10, premium 2 cents a euro: $4,000, paid today.',
        board: {
          title: 'Worked: a euro call',
          lines: [
            'Premium: 200,000 × $0.02 = $4,000',
            'Spot 1.16: exercise at 1.10: $220,000 + 4,000 = $224,000',
            'Spot 1.05: let it lapse: $210,000 + 4,000 = $214,000',
            'Worst case: $224,000, however high the euro goes',
          ],
        },
      },
      { say: 'The most common slip is leaving out the premium. It is paid whether you use the option or not, so add it to every row of your table.' },
      { say: 'Premiums are not small. They rise with the time to maturity and with how much the currency tends to move.' },
      {
        say: 'Now line it up against last lesson’s forward at 1.1055, which cost $221,100 in every case.',
        board: {
          title: 'Option or forward?',
          lines: [
            'Spot then   Forward     Call (1.10, 2¢)',
            '1.05        $221,100    $214,000',
            '1.10        $221,100    $224,000',
            '1.16        $221,100    $224,000',
            'Option wins only if spot ends below 1.0855',
          ],
        },
      },
      { say: 'Where does 1.0855 come from? The option wins when spot plus the premium beats the forward: 1.1055 − 0.02 = 1.0855. That is the break-even.' },
      { say: 'Options suit uncertain deals. Say you bid for a contract priced in euros and may not win it.' },
      { say: 'An option lets you walk away if you lose the bid. A forward would leave you holding a position you no longer need.' },
      { say: 'Firms also buy a collar: a call above and a put below, sold to pay for the call. It can cost little, but it gives up gains past the put’s strike.' },
      { say: 'Put simply: a forward is a lock, and an option is insurance. You pay for insurance whether you claim or not.' },
      {
        check: {
          ask: 'Why might a firm choose an option over a forward for a payment it might not have to make?',
          replies: ['Options are always cheaper', 'It can let the option lapse if the deal falls through', 'Options have no premium', 'Forwards cannot be used for payments'],
          right: 1,
          why: 'A forward must be settled even if the deal dies. An option can simply lapse; the most it costs is its premium.',
        },
      },
      { pause: 'Any questions? Call to buy, put to sell, and never forget the premium.' },
      {
        solve: {
          title: 'An exporter’s put',
          prompt: 'A U.S. exporter will receive €300,000. It buys a euro put, strike 1.08, premium $0.015 per euro. At maturity spot is 1.02. How many dollars does it end with, after the premium?',
          answer: 319500,
          unit: 'dollars',
          accept: ['$319,500'],
          hints: [
            'Spot is below the strike, so it exercises and sells at 1.08. Then take off the premium.',
            '300,000 × 1.08 = 324,000. Premium: 300,000 × 0.015 = 4,500.',
          ],
          solution: 'It exercises: 300,000 × 1.08 = $324,000. The premium was 300,000 × $0.015 = $4,500. Net: $319,500. Unhedged at 1.02 it would have had only $306,000.',
          after: 'Three hundred nineteen thousand five hundred, against three hundred six thousand unhedged. That is what the put bought.',
        },
      },
      {
        solve: {
          title: 'The break-even rate',
          prompt: 'The 90-day forward is 1.1055. A euro call with strike 1.10 costs $0.02 a euro. Below what spot rate at maturity would the call have been the cheaper hedge for a payment?',
          answer: 1.0855,
          tolerance: 0.0002,
          unit: 'dollars per euro',
          hints: [
            'Unused, the call costs spot plus the premium. Set that equal to the forward.',
            'Spot + 0.02 = 1.1055.',
          ],
          solution: 'When the call lapses, the cost is spot + $0.02 a euro. It beats the forward when spot + 0.02 < 1.1055, that is, spot < 1.0855. Above that, the forward was the better buy.',
          after: 'One point oh eight five five. Now you can say exactly what the option is betting on.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when would you choose an option over a forward to hedge a foreign payment?',
          look: ['premium', 'upside', 'lapse', 'uncertain', 'cap'],
          model: 'When the payment is uncertain, or when I want to keep the gain if the currency moves my way. The option caps my worst case and I can let it lapse, but I pay a premium for that up front.',
        },
      },
      { say: 'Next time: the biggest practice case of the unit. You value a foreign project in dollars, with the currency moving under it.' },
    ],
    recap: [
      'To pay foreign currency, buy a call on it; to receive it, buy a put. The option caps the bad case.',
      'The premium is paid up front and counted in every outcome.',
      'An option beats a forward only past the break-even: the forward rate less the premium for a call.',
      'Options suit uncertain deals, because they can simply lapse.',
    ],
    words: [
      { term: 'call option', means: 'The right, not the duty, to buy at the strike by a set date' },
      { term: 'put option', means: 'The right, not the duty, to sell at the strike by a set date' },
      { term: 'strike', means: 'The rate at which an option lets you trade' },
      { term: 'premium', means: 'The price of an option, paid up front' },
      { term: 'break-even rate', means: 'The rate at which two choices cost the same' },
      { term: 'collar', means: 'A bought option paired with a sold one to cut the premium, giving up some gain' },
    ],
    homework: {
      deed: 'Build a paper table comparing an option and a forward for one payment',
      how: 'Use real rates you looked up last time. Imagine your firm owes €100,000 in 90 days. Pick a strike near spot and assume a premium of 1.5 cents a euro. Make a table at five spot rates showing unhedged, forward and option costs, and mark the break-even. On paper or a spreadsheet only; no real trades.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ib302-8',
    title: 'Practice: valuing a foreign project in dollars',
    minutes: 14,
    goals: [
      'Convert a project’s foreign cash flows at expected exchange rates',
      'Find its net present value in dollars, with the right discount rate',
      'Test how much the answer depends on the currency',
    ],
    steps: [
      {
        say: 'A project abroad earns in pesos, but your owners count dollars. Today you value one the way an analyst does, and you see the currency move the answer.',
        board: {
          title: 'Practice: A Foreign Project',
          lines: [
            'Forecast the cash flows in local currency',
            'Forecast the exchange rate for each year',
            'Convert, then discount at a dollar rate',
            'Test the currency: what if it moves more?',
            'The slips analysts make',
          ],
        },
      },
      {
        say: 'The case. A plant in Mexico costs 20 million pesos today. It returns 12 million pesos at the end of each of two years. USD/MXN is 20.00.',
        board: {
          title: 'The plant in pesos',
          lines: [
            'Cost today: MXN 20,000,000 = $1,000,000 at 20.00',
            'Year 1: MXN 12,000,000',
            'Year 2: MXN 12,000,000',
            'In pesos: 24 million back for 20. Looks good.',
          ],
        },
      },
      { say: 'Now forecast the rate. In lesson one, relative PPP said the peso slides by the inflation gap. Mexico at 6% and the U.S. at 2% gives about 4% a year.' },
      {
        say: 'So the peso weakens about 4% a year: 20.00 becomes 20.80, then 21.63. Divide the pesos by each year’s rate.',
        board: {
          title: 'Convert, year by year',
          lines: [
            'Year 1: 12,000,000 ÷ 20.80 = $576,923',
            'Year 2: 12,000,000 ÷ 21.632 = $554,734',
            'Discount at 10%, the dollar rate with country risk',
            '524,476 + 458,458 − 1,000,000 = −$17,067',
          ],
        },
      },
      { say: 'The plant that looked good in pesos loses about $17,000 in dollars. Nothing about the plant changed. Only the currency did.' },
      { say: 'Notice the rate compounds: 20.00 × 1.04 = 20.80, then × 1.04 again = 21.632. Adding 4% twice gives 21.60, a small but real slip.' },
      {
        check: {
          ask: 'You convert peso cash flows to dollars. Which discount rate goes with dollar cash flows?',
          replies: ['A peso interest rate', 'A dollar rate, with a premium for the country’s risk', 'Zero, since it is abroad', 'Mexico’s inflation rate'],
          right: 1,
          why: 'Match the rate to the currency of the cash flows. Dollar flows take a dollar discount rate, raised for the country’s extra risk, as in lesson four.',
        },
      },
      { say: 'The common slip is mixing them: peso cash flows discounted at a dollar rate.' },
      { say: 'That ignores the peso’s slide and flatters every project in a high-inflation country.' },
      { say: 'A second slip is assuming you can bring the money home. Some countries limit transfers abroad or tax dividends sent out. Count only what reaches you.' },
      { say: 'Present the answer as a range. A manager can then decide how much currency risk the firm is willing to carry.' },
      { say: 'The firm could also fund part of the plant by borrowing pesos. Then peso debt offsets peso income: a natural hedge.' },
      {
        say: 'Now test it. Analysts never trust one forecast. Change the currency and see how the answer moves.',
        board: {
          title: 'Sensitivity to the peso',
          lines: [
            'Peso flat at 20.00: NPV +$41,322',
            'Peso −4% a year: NPV −$17,067',
            'Peso −8% a year: NPV clearly negative',
            'The decision turns on the currency',
          ],
        },
      },
      {
        check: {
          ask: 'The project’s value swings from positive to negative as the peso forecast changes. What should the analyst do?',
          replies: ['Pick the forecast that gives a yes', 'Report the range and say the decision depends on the peso', 'Ignore the currency', 'Use the peso rate to discount'],
          right: 1,
          why: 'Honest analysis shows the range and names what the answer depends on. Choosing the friendly forecast is how bad projects get approved.',
        },
      },
      {
        lab: {
          title: 'A second opinion at the order desk',
          at: 2,
          intro: 'Take your numbers to the order desk. Winston checks analysts’ sheets before they go upstairs.',
          steps: [
            { do: 'Hand Winston your two-year table', see: 'He reads down the rate column first. “Twenty point eight, then twenty-one point six three. You compounded it, good. People add four percent twice and get 21.60.”' },
            {
              do: 'He asks you to check Year 1',
              ask: 'Did you divide or multiply the pesos by 20.80?',
              replies: ['Divided: pesos ÷ pesos per dollar', 'Multiplied: pesos × pesos per dollar'],
              right: 0,
              why: 'USD/MXN gives pesos per dollar, so pesos ÷ rate = dollars. Multiplying would give a number in pesos squared per dollar, which means nothing.',
            },
            { do: 'He asks where the money goes', see: '“Can the plant send its profit home?” He taps a note: dividends abroad may face a withholding tax. “Find the rate in the tax treaty before you sign anything.”' },
          ],
          record: 'Write the two slips Winston looks for first, and how you would catch each yourself.',
          after: 'Every good sheet has had a second pair of eyes. Ask for one, and offer yours.',
        },
      },
      { pause: 'Any questions? This is the full method, and the next unit uses it on the job.' },
      {
        solve: {
          title: 'The first year in dollars',
          prompt: 'The plant returns MXN 12,000,000 at the end of year 1. The expected USD/MXN rate then is 20.80. How many dollars is that, to the nearest dollar?',
          answer: 576923,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'USD/MXN is pesos per dollar, so divide.',
            '12,000,000 ÷ 20.80.',
          ],
          solution: '12,000,000 ÷ 20.80 = $576,923. The peso weakened 4%, so the same pesos buy about 4% fewer dollars than at today’s 20.00 ($600,000).',
          after: 'Five hundred seventy-six thousand nine hundred twenty-three. About twenty-three thousand lost to the slide in one year.',
        },
      },
      {
        solve: {
          title: 'If the peso held steady',
          prompt: 'Same plant: cost $1,000,000 today, MXN 12,000,000 at the end of each of two years, discount rate 10%. If USD/MXN stayed at 20.00, what would the NPV be in dollars, to the nearest dollar?',
          answer: 41322,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Each year: 12,000,000 ÷ 20 = $600,000. Discount each year back.',
            '600,000 ÷ 1.10 + 600,000 ÷ 1.21 − 1,000,000.',
          ],
          solution: 'Each year is $600,000. Present values: 600,000 ÷ 1.10 = 545,455 and 600,000 ÷ 1.21 = 495,868. Sum 1,041,322, less the $1,000,000 cost: NPV = $41,322. With a 4% slide a year it falls to about −$17,067.',
          after: 'Plus forty-one thousand if the peso holds, minus seventeen thousand if it slides. Now you know what the decision rests on.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: the four steps for valuing a foreign project, and the two slips to watch for.',
          example: 'Forecast local cash flows, forecast the rate, convert, discount at a dollar rate with country risk. Slips: discounting local flows at a dollar rate, and ignoring limits on sending money home.',
        },
      },
      { say: 'That ends practice. Next unit you go to work: a treasury desk, an export deal, a bank, and a memo to a manager.' },
    ],
    recap: [
      'Value a foreign project in four steps: local cash flows, expected rates, convert, discount at a dollar rate with country risk.',
      'The currency alone can turn a good project into a bad one.',
      'Show the range: test the answer at several currency paths and say what the decision rests on.',
      'Count only money that can come home, after transfer limits and taxes on dividends sent abroad.',
    ],
    words: [
      { term: 'net present value', means: 'The value today of future cash flows, less what it costs now' },
      { term: 'sensitivity analysis', means: 'Changing one input to see how much the answer moves' },
      { term: 'repatriation', means: 'Bringing profits from a foreign business back home' },
      { term: 'withholding tax', means: 'A tax taken at source on money paid abroad, such as dividends' },
    ],
    homework: {
      deed: 'Value a small made-up foreign project in a spreadsheet at three currency paths',
      how: 'In a spreadsheet, make up a project in a currency you choose: a cost today and two or three years of local cash flows. Use today’s real rate and the two countries’ latest inflation to forecast the rate by relative PPP. Convert, discount at 10%, and find the NPV. Then redo it with the currency flat and with it sliding twice as fast. Write one sentence on what the decision rests on.',
      link: 'https://www.imf.org/external/datamapper/PCPIPCH@WEO',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ib302-9',
    title: 'On the job: the treasury exposure report',
    minutes: 14,
    goals: [
      'Build a net exposure from a firm’s receivables and payables by currency',
      'Size a hedge by the firm’s written policy and say what is left open',
      'Report the result to a manager in a short, clear email',
    ],
    steps: [
      {
        say: 'Unit three is the job. You are a junior treasury analyst at a U.S. maker of outdoor gear. Your CFO wants this month’s currency exposure report.',
        board: {
          title: 'On the Job: The Exposure Report',
          lines: [
            'Where the numbers come from',
            'Gross to net exposure, currency by currency',
            'The hedging policy decides the size',
            'What a 10% move would cost',
            'The email to the CFO',
          ],
        },
      },
      { say: 'The numbers come from the company’s accounting system, the ERP: every open invoice to customers and from suppliers, by currency and due date.' },
      { say: 'Larger firms keep them in a treasury management system, or TMS. Many smaller ones use a spreadsheet. Either way, the work is the same.' },
      {
        say: 'Start with gross figures, then net them. A euro you will receive cancels a euro you must pay. Only the net is at risk.',
        board: {
          title: 'Euro exposure, next 90 days',
          lines: [
            'Receivables from European stores: €3,000,000',
            'Payables to a German supplier: €1,800,000',
            'Net: €1,200,000 to receive (net long euros)',
            'Risk: a falling euro',
          ],
        },
      },
      { say: 'Treasury can net inside the firm too, between its own subsidiaries in different countries.' },
      { say: 'Instead of each paying the others, one payment settles the difference. Fewer transfers, fewer spreads.' },
      {
        check: {
          ask: 'A firm will receive £2.0 million and pay £2.6 million in the next quarter. What is its net pound exposure?',
          replies: ['£4.6 million long', '£0.6 million short', '£0.6 million long', 'None'],
          right: 1,
          why: '2.0 − 2.6 = −0.6. It must pay out £0.6 million more than it takes in, so it is short pounds and fears a rising pound.',
        },
      },
      {
        say: 'You do not choose how much to hedge by feel. The board approved a written policy, and you follow it.',
        board: {
          title: 'A typical hedging policy',
          lines: [
            'Hedge 75% of firm commitments due within 90 days',
            'Hedge 25–50% of forecasts out to 12 months',
            'Forwards and bought options only; no selling options',
            'Never hedge more than the exposure',
            'Two people: one trades, another confirms',
          ],
        },
      },
      { say: 'So 75% of €1,200,000 is €900,000, sold forward. €300,000 stays open. Your report must say both, because the CFO is responsible for both.' },
      { say: 'Hedging more than the exposure is not hedging. It is a bet on the currency with the company’s money, and most policies forbid it outright.' },
      {
        say: 'Then the number a CFO really wants: what happens if the euro moves 10%? Put it in dollars.',
        board: {
          title: 'What a 10% fall costs (spot 1.10)',
          lines: [
            'Unhedged, all €1,200,000: $132,000 lost',
            'Hedged per policy, €300,000 open: $33,000 lost',
            'The forward covers the other €900,000',
          ],
        },
      },
      {
        check: {
          ask: 'Policy: hedge 75%. A trader sure the euro will fall wants to sell €1,500,000 forward against €1,200,000 of exposure. The problem?',
          replies: ['None, it protects more', 'It breaks policy: the extra €300,000 is a bet, not a hedge', 'Forwards cannot be sold', 'The amount is too small'],
          right: 1,
          why: 'Selling beyond the exposure creates a new position. If the euro rises, that extra €300,000 loses money with nothing to offset it.',
        },
      },
      { say: 'Write it so a busy reader gets it in thirty seconds. The bottom line first, then the numbers, then what you need from them.' },
      { say: 'Attach the sheet, but never make the reader open it to find the answer.' },
      { say: 'Run the report the same way every month: same layout, same cut-off date. Then a change stands out at once.' },
      { pause: 'Questions? This report is the first thing many treasury analysts are trusted with, so it is worth getting the shape right.' },
      {
        solve: {
          title: 'Sizing the hedge',
          prompt: 'Net euro exposure is €1,200,000 to receive within 90 days. Policy says hedge 75% of commitments. How many euros should be sold forward?',
          answer: 900000,
          unit: 'euros',
          accept: ['€900,000'],
          hints: [
            'Take the policy’s share of the net, not the gross.',
            '0.75 × 1,200,000.',
          ],
          solution: '0.75 × €1,200,000 = €900,000 sold forward. The other €300,000 is left open, as the policy allows. Hedging 75% of the gross €3,000,000 would have been a bet.',
          after: 'Nine hundred thousand. Net first, then the policy.',
        },
      },
      {
        solve: {
          title: 'What is left open',
          prompt: 'After hedging, €300,000 is still open. Spot EUR/USD is 1.10. In dollars, how much would a 10% fall in the euro cost on that open amount?',
          answer: 33000,
          unit: 'dollars',
          accept: ['$33,000'],
          hints: [
            'Value it in dollars, then take 10%.',
            '300,000 × 1.10 = 330,000; 10% of that.',
          ],
          solution: '€300,000 × 1.10 = $330,000. A 10% fall takes $33,000 off. Unhedged, the whole €1,200,000 would have lost $132,000.',
          after: 'Thirty-three thousand at risk instead of a hundred thirty-two. That is the sentence your CFO reads.',
        },
      },
      {
        code: {
          title: 'The email to the CFO',
          kind: 'write',
          prompt: 'Write a short email to the CFO reporting the euro exposure: the net amount, what was hedged and how, what is left open, and what a 10% fall would cost.',
          starter: 'Hi, here is some stuff about euros. We did some hedging I think.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Gives the net exposure', uses: '1,200,000|1\\.2 million', flags: 'i' },
            { name: 'Says what was hedged', uses: '900,000|75%', flags: 'i' },
            { name: 'Names the tool', uses: 'forward', flags: 'i' },
            { name: 'Says what a 10% move costs', uses: '33,000|\\$33', flags: 'i' },
          ],
          hints: [
            'Lead with one line: our euro exposure this quarter and what we did about it.',
            'Then: net €1,200,000 to receive; sold €900,000 forward per the 75% policy; €300,000 open; a 10% euro fall would cost about $33,000 on it.',
          ],
          solution: 'Hi Dana,\n\nBottom line: our euro exposure for the next 90 days is hedged in line with policy. We expect to receive a net €1,200,000 after supplier payments. Per our 75% policy, we sold €900,000 forward at 1.1055 for settlement in 90 days. The remaining €300,000 is open, so a 10% fall in the euro would cost us about $33,000. Unhedged, the same move would have cost about $132,000. Let me know if you want the open amount covered too.\n\nThanks,\nSam',
          review: 'Look for the bottom line first, the net (not gross) exposure, the hedge amount and tool, the open amount and its dollar risk, and a clear ask. Short sentences.',
          after: 'Bottom line, numbers, ask. A CFO can act on that in a minute.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: why does treasury hedge the net exposure, and why does it follow a written policy instead of a view on the currency?',
          example: 'Only the net can lose money, so hedging the gross would create a bet. A policy keeps hedging consistent and stops anyone gambling with company money.',
        },
      },
    ],
    recap: [
      'Exposure comes from the ERP or a TMS: open receivables and payables by currency and date.',
      'Net receipts against payments first; only the net is at risk.',
      'Size the hedge by the written policy, never beyond the exposure, and report what stays open.',
      'Tell the manager the bottom line first, with the dollar cost of a 10% move.',
    ],
    words: [
      { term: 'transaction exposure', means: 'Risk on a known future payment or receipt in a foreign currency' },
      { term: 'net long', means: 'Holding or expecting more of a currency than you owe' },
      { term: 'ERP', means: 'Enterprise resource planning: the company’s main accounting and operations system' },
      { term: 'treasury management system', means: 'Software that tracks a firm’s cash, exposures and hedges' },
      { term: 'hedging policy', means: 'The board-approved rules on what, how much and how a firm hedges' },
      { term: 'hedge ratio', means: 'The share of an exposure that is hedged' },
    ],
    homework: {
      deed: 'Build a one-page exposure report for a made-up firm and write the email',
      how: 'In a spreadsheet, list six made-up invoices for a small firm: three to receive and three to pay, in two foreign currencies, with due dates. Net each currency. Apply a 75% policy to the net, find what stays open, and work out what a 10% move would cost in dollars at today’s real rates. Then write the five-sentence email to a CFO.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ib302-10',
    title: 'On the job: an export deal from quote to payment',
    minutes: 14,
    goals: [
      'Quote a foreign buyer a price in their currency without taking on hidden risk',
      'Choose payment terms and an Incoterm that fit a first-time buyer',
      'Check a letter of credit’s documents against its terms before the bank does',
    ],
    steps: [
      {
        say: 'A new case. You work in export sales for a small U.S. bootmaker. A distributor in Germany, new to you, wants 2,000 pairs, priced in euros.',
        board: {
          title: 'On the Job: An Export Deal',
          lines: [
            'Quote the price in euros, safely',
            'Screen the buyer before anything else',
            'Pick the payment terms and the Incoterm',
            'Check the documents for the letter of credit',
            'Get paid, and convert',
          ],
        },
      },
      { say: 'Before a price, screen the buyer. In the U.S., the free Consolidated Screening List checks a name against export and sanctions lists.' },
      { say: 'Selling to a listed party can bring heavy fines even if you did not know, and prison if you did. Screen every new customer. It takes two minutes.' },
      {
        say: 'Now the price. Your boots sell for $48 a pair at home. You want those dollars, so quote euros at the forward rate for the payment date, then hedge.',
        board: {
          title: 'Pricing in euros',
          lines: [
            'Target: $48 a pair, paid in 90 days',
            '90-day EUR/USD forward: 1.12',
            'Euro price: 48 ÷ 1.12 = €42.86 a pair',
            'Sell the euros forward when the order is signed',
          ],
        },
      },
      { say: 'Quoting at today’s spot and hoping is the classic error. You fixed a euro price but left your dollar income to chance. Price and hedge together.' },
      { say: 'When the euros arrive, the forward settles: your bank takes the euros and pays you the dollars you locked.' },
      {
        check: {
          ask: 'You quoted the buyer in euros, and they signed. When should you hedge the receipt?',
          replies: ['When the euros arrive', 'When the order is firm, so the price and rate are locked together', 'Only if the euro starts falling', 'Never, for a small firm'],
          right: 1,
          why: 'The risk starts the moment the price in euros is fixed. Hedging then locks the dollar income the price was built on.',
        },
      },
      {
        say: 'Next, payment terms. With a new buyer abroad, you cannot know if they will pay. Pick from the risk ladder you learned in lesson three.',
        board: {
          title: 'Terms for a first-time buyer',
          lines: [
            'Cash in advance: safest for you, hard to win',
            'Letter of credit: a bank promises to pay',
            'Documentary collection: banks pass documents',
            'Open account: easiest for them, risky for you',
            'Export credit insurance can make open account safe',
          ],
        },
      },
      { say: 'In the U.S., the Export-Import Bank, called EXIM, sells export credit insurance. It covers most of the loss if a foreign buyer fails to pay.' },
      { say: 'With insurance in place, many exporters offer open account terms, which buyers prefer, and win more orders.' },
      { say: 'The Incoterm says who pays freight and who carries risk on the way. The rules in use are Incoterms 2020, from the ICC.' },
      {
        say: 'For goods in a container, FCA usually fits better than FOB. FOB is meant for cargo loaded straight onto a ship.',
        board: {
          title: 'Incoterms 2020 for this deal',
          lines: [
            'EXW: the buyer collects at your door; most on the buyer',
            'FCA: you hand over to the buyer’s carrier',
            'FOB: loaded on board a ship; not for containers',
            'DDP: you deliver with duties paid; most on you',
          ],
        },
      },
      {
        check: {
          ask: 'Under a letter of credit, what does the bank actually check before it pays?',
          replies: ['The quality of the boots', 'That the documents match the credit’s terms exactly', 'That the buyer is happy', 'The seller’s profit margin'],
          right: 1,
          why: 'Banks deal in documents, not goods. Under the ICC’s rules, UCP 600, they pay if the papers match the credit, and have at most five banking days to examine them.',
        },
      },
      {
        lab: {
          title: 'Checking the documents',
          at: 2,
          intro: 'Bring the shipping papers to the order desk. Winston has the letter of credit beside them. Find the problems before the bank does.',
          steps: [
            { do: 'Read the credit’s key terms', see: '2,000 pairs of leather boots. Amount €85,720. Latest shipment 15 March. Buyer: Bergwerk Schuh GmbH. Documents: invoice, bill of lading, packing list.' },
            {
              do: 'Compare the invoice',
              ask: 'The invoice reads “Bergwerk Shuh GmbH”. Is that a problem?',
              replies: ['No, a letter is close enough', 'Yes, a name that does not match is a discrepancy'],
              right: 1,
              why: 'A misspelled name can be enough for a bank to refuse. Fix it before you present the documents; it costs nothing now and a lot later.',
            },
            {
              do: 'Check the bill of lading date',
              ask: 'It says shipped on board 18 March. What now?',
              replies: ['Fine, three days late is normal', 'Late shipment: ask the buyer to amend the credit before presenting'],
              right: 1,
              why: 'Shipment after the latest date breaks the credit. The fix is an amendment from the buyer’s bank, agreed before you present.',
            },
            { do: 'Ask Winston how often this happens', see: '“Often,” he says. “Many first presentations of documents are rejected for some discrepancy. That is why exporters check twice and keep a checklist.”' },
          ],
          record: 'Write three items for your own checklist before presenting documents under a letter of credit.',
          after: 'A checklist and a careful eye are what get exporters paid on time. Banks pay what matches.',
        },
      },
      { say: 'Fix discrepancies before presenting whenever you can. A late fix can cost an amendment fee and days of waiting.' },
      { pause: 'Any questions? Screening, pricing, terms and documents. Each one can sink a deal if it is skipped.' },
      {
        solve: {
          title: 'The euro price',
          prompt: 'Your boots need to bring in $48 a pair, paid in 90 days. The 90-day EUR/USD forward is 1.12. What euro price per pair should you quote, to the cent?',
          answer: 42.86,
          tolerance: 0.01,
          unit: 'euros per pair',
          accept: ['€42.86'],
          hints: [
            'EUR/USD is dollars per euro, so divide the dollars by it.',
            '48 ÷ 1.12.',
          ],
          solution: '48 ÷ 1.12 = €42.857, so €42.86 a pair. Hedge the receipt at 1.12 and each pair brings in $48 whatever the spot rate does.',
          after: 'Forty-two eighty-six. Priced and protected in one move.',
        },
      },
      {
        solve: {
          title: 'The order in dollars',
          prompt: 'The buyer orders 2,000 pairs at €42.86. You sold the euros forward at 1.12. How many dollars will you receive, to the nearest dollar?',
          answer: 96006,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$96,006'],
          hints: [
            'First the euros: 2,000 × 42.86. Then times the forward.',
            '85,720 × 1.12.',
          ],
          solution: '2,000 × €42.86 = €85,720. At the forward, 85,720 × 1.12 = $96,006.40. That is $48.00 a pair, as planned; rounding to the cent gave the extra $6.',
          after: 'Ninety-six thousand and six. The plan held to the dollar.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what would you set up for a first sale to a new foreign buyer, and why?',
          look: ['screen', 'letter of credit', 'forward', 'Incoterm', 'documents'],
          model: 'I would screen the buyer first, ask for a letter of credit or insure the sale, quote in their currency at the forward rate and hedge when the order is firm, choose an Incoterm like FCA, and check every document against the credit before presenting it.',
        },
      },
    ],
    recap: [
      'Screen every new foreign buyer on the U.S. Consolidated Screening List before quoting.',
      'Quote in the buyer’s currency at the forward rate, and hedge the moment the order is firm.',
      'For a new buyer, use a letter of credit or export credit insurance; choose the Incoterm that fits the cargo.',
      'Banks pay on documents that match the credit exactly. Check them yourself first.',
    ],
    words: [
      { term: 'Consolidated Screening List', means: 'A free U.S. government search of export and sanctions lists' },
      { term: 'export credit insurance', means: 'Insurance that pays if a foreign buyer fails to pay' },
      { term: 'EXIM', means: 'The Export-Import Bank of the United States, which insures and finances exports' },
      { term: 'discrepancy', means: 'A mismatch between the documents and a letter of credit’s terms' },
      { term: 'UCP 600', means: 'The International Chamber of Commerce rules most letters of credit follow' },
      { term: 'amendment', means: 'A change to a letter of credit agreed by the buyer’s bank' },
    ],
    homework: {
      deed: 'Write an export checklist and run one practice screening search',
      how: 'Open the U.S. Consolidated Screening List search and try it on a well-known company name to see how results look. Then write a one-page checklist for a first export sale: screening, pricing at the forward, payment terms, Incoterm, and the five document checks you would make before presenting under a letter of credit.',
      link: 'https://www.trade.gov/consolidated-screening-list',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ib302-11',
    title: 'On the job: placing a hedge with a bank',
    minutes: 13,
    goals: [
      'Describe how a forward is traded with a bank, from quote to settlement',
      'Choose the best of several bank quotes and measure the difference',
      'Mark a forward to market and explain the gain or loss',
    ],
    steps: [
      {
        say: 'Back at treasury. The CFO approved selling €900,000 forward. Today you see how that trade actually happens, and what follows it.',
        board: {
          title: 'On the Job: Placing the Hedge',
          lines: [
            'Paperwork first: the master agreement and a credit line',
            'Ask several banks for a quote',
            'Trade, then confirm by someone else',
            'Settle on the value date',
            'Mark it to market each month',
          ],
        },
      },
      { say: 'Before any trade, the firm signs a master agreement with each bank. The standard one for derivatives is the ISDA Master Agreement.' },
      { say: 'The bank also sets a credit line, a limit on how much it will trade with you, since a forward is a promise it must trust you to keep.' },
      {
        say: 'Then you ask for quotes, ideally from three banks at once. Many firms use an online trading platform; some still phone.',
        board: {
          title: 'Three quotes: sell €900,000, 90 days',
          lines: [
            'Bank A: 1.1048',
            'Bank B: 1.1052',
            'Bank C: 1.1045',
            'You are selling euros: take the highest',
          ],
        },
      },
      {
        check: {
          ask: 'You are selling euros forward and banks quote 1.1048, 1.1052 and 1.1045. Which do you take?',
          replies: ['1.1045', '1.1048', '1.1052', 'The average'],
          right: 2,
          why: 'Selling euros, you want the most dollars for each euro: 1.1052. Keep the three quotes on file; it shows you got the best price.',
        },
      },
      { say: 'The trade is done in seconds. Then a different person, in the back office, matches the bank’s confirmation against your record. Never the trader.' },
      { say: 'That split is called segregation of duties. It is how firms catch a mistyped amount, and how they stop one person hiding a bad trade.' },
      { say: 'Keep each trade’s quotes, ticket and confirmation together. An auditor will ask for them, and so will your manager.' },
      { say: 'On the value date the forward settles: your euros go to the bank and its dollars come to you, sent through the SWIFT network between banks.' },
      {
        say: 'Between trade and settlement, auditors want a value each month. That is marking to market: compare your rate with today’s forward for the same date.',
        board: {
          title: 'Marking to market, one month on',
          lines: [
            'You sold €900,000 at 1.1052',
            'Forward for the same date now: 1.0852',
            'Value ≈ (1.1052 − 1.0852) × 900,000 = +$18,000',
            'Roughly offset by the fall in the receivable',
          ],
        },
      },
      { say: 'Exact valuations also discount for time, since the money comes later. Your bank or your system will do that part.' },
      {
        say: 'Then the accountants. Hedge accounting rules let a hedge’s gains and losses be reported alongside the item it protects.',
        board: {
          title: 'Hedge accounting',
          lines: [
            'U.S. GAAP: ASC 815',
            'International rules: IFRS 9',
            'Document the hedge’s purpose when it starts',
            'Then its gains and losses match the hedged item',
          ],
        },
      },
      { say: 'Those rules need paperwork written when the hedge starts. Treasury and accounting set it up together; it is a real job skill to know they exist.' },
      {
        check: {
          ask: 'The forward shows a gain of $18,000. Did the firm make $18,000?',
          replies: ['Yes, it is pure profit', 'No, the euro receivable lost about the same; the hedge did its job', 'No, forwards never gain', 'Yes, if it sells the forward today'],
          right: 1,
          why: 'The euro fell, so the receivable is worth less in dollars. The forward gained about as much. Together they are close to flat, which was the point.',
        },
      },
      { say: 'Most firms also set a limit per trader, approved in advance. A trade above it needs a second signature.' },
      { pause: 'Any questions? A hedge is a small trade wrapped in a lot of careful process. The process is what keeps it honest.' },
      {
        solve: {
          title: 'The value of a better quote',
          prompt: 'You sell €900,000 forward. Bank B quotes 1.1052 and Bank A quotes 1.1048. How many more dollars does Bank B’s quote bring in?',
          answer: 360,
          unit: 'dollars',
          accept: ['$360'],
          hints: [
            'Find the gap in the rates, then multiply by the euros.',
            '(1.1052 − 1.1048) × 900,000.',
          ],
          solution: 'The gap is 0.0004 dollars a euro. 0.0004 × 900,000 = $360. Small on one trade, but a firm that trades every week without comparing quotes gives up thousands a year.',
          after: 'Three hundred sixty dollars, for asking two more banks. Always ask.',
        },
      },
      {
        solve: {
          title: 'Mark to market',
          prompt: 'You sold €900,000 forward at 1.1052. A month later, the forward rate for the same settlement date is 1.0852. Ignoring discounting, what is the forward worth to you, in dollars?',
          answer: 18000,
          unit: 'dollars',
          accept: ['$18,000'],
          hints: [
            'You locked in selling at 1.1052; the market would now pay only 1.0852.',
            '(1.1052 − 1.0852) × 900,000.',
          ],
          solution: '(1.1052 − 1.0852) × 900,000 = 0.0200 × 900,000 = $18,000 in your favor. The euros you will receive have lost about that much in dollars, so the two roughly cancel.',
          after: 'Eighteen thousand on the hedge, about eighteen thousand off the receivable. Flat, and on purpose.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: the five steps of a hedge trade, from paperwork to settlement, and why the trader never confirms his own trade.',
          example: 'Master agreement and credit line, quotes from several banks, the trade, confirmation by the back office, settlement on the value date. Someone else confirms so errors and hidden trades are caught.',
        },
      },
    ],
    recap: [
      'Before trading, a firm needs a master agreement (often ISDA) and a credit line with the bank.',
      'Ask several banks and take the best quote; keep the quotes as evidence.',
      'Someone other than the trader confirms each trade. That is segregation of duties.',
      'Mark hedges to market each month; a hedge’s gain is usually offset by the item it protects.',
    ],
    words: [
      { term: 'ISDA Master Agreement', means: 'The standard contract between a firm and a bank for trading derivatives' },
      { term: 'credit line', means: 'The most a bank will trade with a client, given the risk the client fails to pay' },
      { term: 'confirmation', means: 'The written record of a trade, matched by both sides' },
      { term: 'segregation of duties', means: 'Splitting a task so no one person can both do and check it' },
      { term: 'mark to market', means: 'Valuing a position at today’s market prices' },
      { term: 'hedge accounting', means: 'Rules that let a hedge’s gains and losses be reported with the item it protects' },
    ],
    homework: {
      deed: 'Write a one-page trade procedure for a small firm’s currency hedges',
      how: 'Write a numbered procedure, one page, for how a small firm should place a currency forward: who approves it, how many bank quotes, who trades, who confirms and by when, how settlement is checked, and how it is valued each month. Name one control that stops a trader hiding a bad trade.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ib302-12',
    title: 'On the job: a country risk memo',
    minutes: 14,
    goals: [
      'Gather a country’s risk evidence from standard, free sources',
      'Weigh political risk insurance against an expected loss',
      'Write a decision memo with the bottom line first',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your manager asks: should we build a $10 million warehouse in another country? She wants a two-page memo by Friday.',
        board: {
          title: 'On the Job: The Country Risk Memo',
          lines: [
            'The sources analysts use',
            'Price the risk: expected loss',
            'Ways to cut it: insurance, treaties, partners',
            'The law: bribery and sanctions',
            'Write it: bottom line first',
          ],
        },
      },
      {
        say: 'Start with the evidence. These are free, standard and respected. A memo that cites them is trusted.',
        board: {
          title: 'Where analysts look',
          lines: [
            'Sovereign ratings: S&P, Moody’s, Fitch',
            'OECD country risk classification: 0 best to 7',
            'World Bank governance indicators',
            'U.S. State Department investment climate reports',
            'IMF country reports',
          ],
        },
      },
      { say: 'Read them for the five risks from lesson four: seizure, blocked transfers, violence, rule changes and sanctions. Note which are live.' },
      { say: 'Then price the risk. Expected loss is the chance a year times the loss if it happens.' },
      { say: 'It is rough, but it puts the risk in dollars, beside every other cost in the memo.' },
      {
        check: {
          ask: 'A country has a 1.5% yearly chance of an event that would wipe out a $10 million investment. What is the expected yearly loss?',
          replies: ['$15,000', '$150,000', '$1,500,000', '$10,000,000'],
          right: 1,
          why: '0.015 × $10,000,000 = $150,000 a year. It is not what will happen in any one year, but it is the fair average cost of carrying the risk.',
        },
      },
      {
        say: 'Then the tools that cut the risk. Most firms use several together.',
        board: {
          title: 'Reducing political risk',
          lines: [
            'Political risk insurance: MIGA, the U.S. DFC, private insurers',
            'Investment treaties allow international arbitration',
            'A local partner who knows the ground',
            'Borrow locally: less to seize, a natural hedge',
            'Invest in stages, not all at once',
          ],
        },
      },
      { say: 'MIGA, part of the World Bank Group, insures investments in developing countries against seizure, war and currency blocks.' },
      { say: 'The DFC, the U.S. International Development Finance Corporation, offers similar cover to U.S. investors.' },
      { say: 'Premiums depend on the country and the cover. Compare the premium with the expected loss it removes.' },
      { say: 'Count what else cover brings, too. Lenders often want it before they will finance a project abroad.' },
      {
        say: 'Then the law. Two rules travel with every U.S. firm, wherever it builds.',
        board: {
          title: 'The law abroad',
          lines: [
            'FCPA: never offer anything of value to win favor from officials',
            'It covers payments made through agents and partners',
            'Sanctions: check people and firms against OFAC lists',
            'When in doubt, ask legal counsel before acting',
          ],
        },
      },
      { say: 'The FCPA is enforced hard, with large fines for firms and prison for people.' },
      { say: 'A local partner who “takes care of permits” with cash is your risk too. Ask, check, and write it down.' },
      {
        check: {
          ask: 'A local agent says a $20,000 “fee” to an official will speed your permit. What should you do?',
          replies: ['Pay it; it is how things work there', 'Pay it through the agent so it is not yours', 'Refuse, and report it to your legal and compliance team', 'Pay half'],
          right: 2,
          why: 'A payment like this can break the FCPA; its narrow exception for small routine fees does not cover it, and paying through an agent does not protect you. Refuse and report it.',
        },
      },
      { pause: 'Questions? This is a memo a junior analyst really writes. The sources and the bottom-line shape will serve you anywhere.' },
      {
        solve: {
          title: 'Is the insurance worth it?',
          prompt: 'The warehouse costs $10,000,000. You estimate a 1.5% yearly chance of losing it all to seizure or war. Insurance covering 90% of the loss costs 0.8% of the amount a year. By how many dollars a year does the expected loss covered exceed the premium?',
          answer: 55000,
          unit: 'dollars a year',
          accept: ['$55,000'],
          hints: [
            'Expected loss covered: 0.015 × 10,000,000 × 0.90. Premium: 0.008 × 10,000,000.',
            '135,000 − 80,000.',
          ],
          solution: 'Expected loss: 0.015 × $10,000,000 = $150,000; 90% covered is $135,000. Premium: 0.008 × $10,000,000 = $80,000. The cover removes $55,000 more expected loss a year than it costs. If your 1.5% is too high, that edge shrinks, so say so.',
          after: 'Fifty-five thousand a year in favor of insuring, on your estimate. Show the estimate, and say how sure you are.',
        },
      },
      {
        code: {
          title: 'The memo’s first paragraph',
          kind: 'write',
          prompt: 'Write the opening of the memo: your recommendation first, the two or three risks that matter most with the evidence, and the steps you advise to reduce them.',
          starter: 'There are many things to think about when building abroad and countries can be risky in lots of ways.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Makes a recommendation', uses: '\\b(recommend|advise|propose)', flags: 'i' },
            { name: 'Cites a source', uses: 'rating|OECD|World Bank|State Department|IMF|Moody|Fitch|S&P', flags: 'i' },
            { name: 'Names a way to cut the risk', uses: 'insurance|MIGA|DFC|treaty|arbitration|partner|stages', flags: 'i' },
            { name: 'Puts the risk in dollars', uses: '\\$\\d' },
          ],
          hints: [
            'Open with one sentence: I recommend we go ahead, with conditions, or that we wait.',
            'Then name the risks with a source each, put the expected loss in dollars, and list two steps: insurance and building in stages, for example.',
          ],
          solution: 'I recommend we build the warehouse, on two conditions. The country’s sovereign rating is BB, two steps below investment grade, and its OECD risk class is 5, so the main risks are a currency block and sudden tax changes. I estimate a 1.5% yearly chance of a serious loss, an expected cost of about $150,000 a year. First, we should buy political risk insurance from MIGA or the DFC, which costs about $80,000 a year on my estimate. Second, we should build in two stages and borrow part of the cost locally. I would review the decision if the rating falls again.',
          review: 'Look for the recommendation in the first sentence, specific risks backed by named sources, a dollar figure for the risk, and concrete steps to reduce it. No hedging words in the bottom line.',
          after: 'A manager can decide from that paragraph alone. The rest of the memo is support.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: three free sources you would cite on a country’s risk, and two ways a firm can cut that risk.',
          example: 'Its sovereign rating, its OECD risk class and the State Department’s investment climate report. Insure with MIGA or the DFC, and invest in stages with a local partner.',
        },
      },
    ],
    recap: [
      'Cite standard sources: sovereign ratings, the OECD risk class, World Bank and State Department reports, the IMF.',
      'Expected loss, chance times loss, puts political risk in dollars beside the premium that removes it.',
      'Cut the risk with insurance, treaties, local partners, local borrowing and staged investment.',
      'The FCPA and sanctions go wherever you go. Refuse bribes, screen partners, ask legal counsel.',
    ],
    words: [
      { term: 'sovereign rating', means: 'A rating agency’s grade of a government’s ability to repay its debt' },
      { term: 'OECD country risk classification', means: 'A 0-to-7 scale of the risk of lending to a country' },
      { term: 'MIGA', means: 'The World Bank Group’s agency that insures investments against political risk' },
      { term: 'DFC', means: 'The U.S. International Development Finance Corporation, which finances and insures abroad' },
      { term: 'FCPA', means: 'The U.S. Foreign Corrupt Practices Act, which bans bribing foreign officials' },
      { term: 'OFAC', means: 'The U.S. Treasury office that runs economic sanctions lists' },
    ],
    homework: {
      deed: 'Write a one-page country risk memo with three cited sources',
      how: 'Pick a country. Look up its sovereign rating, its OECD country risk class and the State Department’s Investment Climate Statement for it. Write a one-page memo on a made-up $10 million warehouse there: your recommendation first, the risks that matter with a source each, an expected loss in dollars, and two steps to cut it.',
      link: 'https://www.state.gov/investment-climate-statements/',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ib302-13',
    title: 'Your project: plan a currency risk brief',
    minutes: 12,
    goals: [
      'Choose one real cost or income of yours that crosses a currency',
      'Define its exposure: amount, currency, date and direction',
      'Lay out a sheet of real exchange-rate data and a plan on one page',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you write a currency risk brief on something real in your own life. You keep it, and you can show it.',
        board: {
          title: 'Your Project: A Currency Risk Brief',
          lines: [
            'One real cost or income in another currency',
            'Lesson 13 plan, 14 do, 15 check, 16 show',
            'Free data from the Federal Reserve',
            'A scenario table and a decision rule',
            'Paper only: no real trades',
          ],
        },
      },
      {
        say: 'Pick a case that is truly yours. Here are good ones. The best has a real date and a real amount.',
        board: {
          title: 'Good cases',
          lines: [
            'A trip abroad: the hotel, the rail pass, spending money',
            'A study term or course paid in another currency',
            'Money you send to family in another country',
            'An order from a shop abroad',
            'A small business idea that buys or sells abroad',
          ],
        },
      },
      { say: 'No real case? Use a realistic made-up one, such as a small café importing coffee priced in euros. Say plainly in the brief that it is made up.' },
      {
        say: 'Now define the exposure the way treasury does in lesson nine. Four facts, written down.',
        board: {
          title: 'Define the exposure',
          lines: [
            'Amount: how much foreign currency',
            'Currency: which one, and its quote convention',
            'Date: when the money changes hands',
            'Direction: you pay it (short) or receive it (long)',
          ],
        },
      },
      {
        check: {
          ask: 'You will pay €2,400 for a study course in Spain in four months. What is your exposure?',
          replies: ['Long euros: you fear a falling euro', 'Short euros: you fear a rising euro', 'None, it is a course', 'Short dollars only'],
          right: 1,
          why: 'You must pay euros you do not yet have, so you are short euros. A rising euro makes the course cost more dollars.',
        },
      },
      { say: 'Your data source is FRED, the free database of the Federal Reserve Bank of St. Louis. It carries the Federal Reserve’s daily exchange rates.' },
      { say: 'Each pair has a code. DEXUSEU is dollars per euro. DEXJPUS is yen per dollar. DEXMXUS is pesos per dollar.' },
      { say: 'Read the units on each series page before you use it.' },
      { say: 'That last sentence is the first trap. Some series give dollars per foreign unit and some the other way. Lesson five’s units check applies to data too.' },
      {
        say: 'Lay out the sheet before you fill it. Three tabs keep it honest.',
        board: {
          title: 'The sheet',
          lines: [
            'Plan: your case, the four facts, the question',
            'Data: date and rate, one row per month, two years',
            'Calc: monthly change, scenarios, costs',
            'Label every column with its unit',
          ],
        },
      },
      { say: 'Write the question with a decision inside it. Mine: should I convert my €2,400 now, in halves, or at the end? Yours should be just as plain.' },
      {
        check: {
          ask: 'Which is the best question for your brief?',
          replies: ['Where will the euro be next year?', 'Should I convert my course fee now, in two halves, or just before I pay?', 'Is the euro a good currency?', 'Why do currencies move?'],
          right: 1,
          why: 'It ties to a decision you will really make, and the data bear on it. The others ask for a forecast or are too broad to finish.',
        },
      },
      { say: 'Set the limits now. This brief describes risk and your own choices. It is not advice to anyone else, and nothing in it trades real money.' },
      { say: 'Keep it small: one exposure, one currency, one date. A finished small brief beats a big one left half done.' },
      {
        note: {
          prompt: 'In your notebook: your case, and the four facts of its exposure.',
          example: 'A €2,400 course fee in Spain, paid in four months. Amount €2,400, currency euro (EUR/USD), date in four months, direction: I pay, so I am short euros.',
        },
      },
      { pause: 'Questions? Then write your plan, and work two quick problems on your own case’s numbers.' },
      {
        code: {
          title: 'Your project’s plan',
          kind: 'write',
          prompt: 'In three to six sentences, describe your case, state the four facts of the exposure, name your data series by its FRED code, and ask the question with a decision in it.',
          starter: 'I am going to look at currencies.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names a FRED series code', uses: '\\bDEX[A-Z]{4}\\b' },
            { name: 'Gives a date or a time span', uses: 'month|week|January|February|March|April|May|June|July|August|September|October|November|December|\\d{4}', flags: 'i' },
            { name: 'Says the direction', uses: '\\b(pay|paying|receive|receiving|send|sending|short|long)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the case: what you will pay or receive, in which currency, and when.',
            'Then: I will pay €2,400 in four months, so I am short euros. I will use DEXUSEU from FRED. Then ask your question with a question mark.',
          ],
          solution: 'In four months I will pay €2,400 for a summer course in Valencia. That makes me short euros: if the euro rises, the course costs me more dollars. I will use FRED’s DEXUSEU series, dollars per euro, monthly for the last two years. Should I convert the whole fee now, in two halves, or just before I pay? This is a paper study of my own choice, with no trades.',
          review: 'Look for a real case, all four facts (amount, currency, date, direction), a FRED code with the right units, and a question tied to a decision.',
          after: 'A case, four facts, a source and a question. That plan can be finished in three lessons.',
        },
      },
      {
        solve: {
          title: 'Your exposure in dollars today',
          prompt: 'Your course costs €2,400. FRED’s DEXUSEU shows 1.08 dollars per euro today. What is the cost in dollars today?',
          answer: 2592,
          unit: 'dollars',
          accept: ['$2,592'],
          hints: [
            'DEXUSEU is dollars per euro, so multiply.',
            '2,400 × 1.08.',
          ],
          solution: '2,400 × 1.08 = $2,592. That is your baseline: every scenario in the brief is measured against it.',
          after: 'Two thousand five hundred ninety-two. Your baseline.',
        },
      },
      {
        solve: {
          title: 'How many rows?',
          prompt: 'You will record one rate a month for two years. How many data rows will your Data tab hold?',
          answer: 24,
          hints: [
            'One row per month.',
            '12 × 2.',
          ],
          solution: '12 months × 2 years = 24 rows. Small enough to spot-check every one by eye, which you will do in lesson fifteen.',
          after: 'Twenty-four rows. Small and checkable, on purpose.',
        },
      },
    ],
    recap: [
      'Pick one real cost or income in another currency, or a realistic made-up one, labeled as such.',
      'Define the exposure: amount, currency, date and direction.',
      'Use FRED’s exchange-rate series, and read each one’s units before using it.',
      'Ask a question with a decision in it, and keep it to paper: no real trades.',
    ],
    words: [
      { term: 'FRED', means: 'The free economic database of the Federal Reserve Bank of St. Louis' },
      { term: 'DEXUSEU', means: 'FRED’s daily series of U.S. dollars per one euro' },
      { term: 'baseline', means: 'The starting figure every scenario is compared with' },
      { term: 'currency risk brief', means: 'A short document stating an exposure, its risk and a decision rule' },
    ],
    homework: {
      deed: 'Plan the brief: define your exposure, find the series, set up the sheet',
      how: '1. Write your case and its four facts: amount, currency, date, direction. 2. Find the right FRED series and write down its units. 3. In Google Sheets or Excel make three tabs: Plan, Data, Calc. 4. On Plan, write three to six sentences and your question. 5. On Data, add the headings with their units.',
      link: 'https://fred.stlouisfed.org/categories/94',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ib302-14',
    title: 'Your project: gather the data and run the scenarios',
    minutes: 14,
    goals: [
      'Load two years of real monthly rates and compute monthly changes',
      'Build a scenario table for your exposure at five rates',
      'Price the real costs of converting: spreads, card fees and the terminal trap',
    ],
    steps: [
      {
        say: 'Lesson fourteen is the doing. You load real data, measure how much your currency moves, and see what the moves and the fees cost you.',
        board: {
          title: 'Your Project: Do the Work',
          lines: [
            'Load two years of monthly rates',
            'Monthly change and the range',
            'A scenario table at five rates',
            'The cost of converting, compared',
            'A first decision rule',
          ],
        },
      },
      { say: 'On FRED, set the series to monthly, choose the last two years, and download it as a CSV file. Paste it into your Data tab, units in the heading.' },
      { say: 'FRED turns daily data into monthly averages by default. Say so in your heading. Either averages or month-ends is fine; mixing them is not.' },
      { say: 'Keep the raw download untouched in its own tab, and work on copies. Then you can always check against the original.' },
      {
        say: 'Next to each rate, compute the change from the month before. That is how much your currency really moves, in your own numbers.',
        board: {
          title: 'Monthly change',
          lines: [
            'Change = this month ÷ last month − 1',
            'In a sheet: =B3/B2-1, formatted as a percent',
            'Then: the biggest rise, the biggest fall',
            'And the high and low over two years',
          ],
        },
      },
      { say: 'In recent years the euro has often moved one to three percent in a month. Your own data will tell you this year’s truth.' },
      {
        check: {
          ask: 'The rate was 1.0800 last month and 1.1016 this month. What is the monthly change?',
          replies: ['+0.0216%', '+2.0%', '+21.6%', '−2.0%'],
          right: 1,
          why: '1.1016 ÷ 1.0800 − 1 = 0.02, so +2.0%. The first answer forgot to divide; it is the change in the rate, not the percent.',
        },
      },
      {
        say: 'Now the scenario table, like lesson six’s. Take your baseline and move the rate up and down by the sizes your data showed.',
        board: {
          title: 'Scenarios: €2,400, baseline 1.08',
          lines: [
            'Euro −10%: 0.972 → $2,333',
            'Euro −5%: 1.026 → $2,462',
            'Baseline 1.08 → $2,592',
            'Euro +5%: 1.134 → $2,722',
            'Euro +10%: 1.188 → $2,851',
          ],
        },
      },
      { say: 'Moves are only half your cost. The other half is how you convert, and for a person that can be bigger than the market move. Let us price it.' },
      {
        lab: {
          title: 'What converting really costs',
          at: 1,
          intro: 'Come to the price board. Odalys has put up four ways a traveler might buy €2,400 today. The market rate, the middle, is 1.0800.',
          steps: [
            { do: 'Read the four offers', see: 'An airport kiosk sells euros at 1.1600. A bank branch at 1.1150. A card with a 3% foreign transaction fee at the network rate, 1.0820. A no-fee card at 1.0820.' },
            {
              do: 'Price the airport kiosk',
              ask: 'What does €2,400 cost there, and how much over the market rate?',
              replies: ['$2,784, $192 over', '$2,592, nothing over', '$2,676, $84 over'],
              right: 0,
              why: '2,400 × 1.16 = $2,784. At the market rate it is $2,592, so the kiosk takes $192, about 7.4%. Its spread is the fee, even when the sign says “no commission”.',
            },
            {
              do: 'Price the card with a 3% fee',
              ask: 'About how much does €2,400 cost on it?',
              replies: ['$2,597', '$2,675', '$2,784'],
              right: 1,
              why: '2,400 × 1.0820 = $2,596.80, plus 3% is about $2,675. A no-fee card would cost about $2,597, so the fee alone is about $78.',
            },
            { do: 'Pay at a terminal abroad', see: 'The screen offers: “Pay in USD?” Odalys shakes her head. That is dynamic currency conversion; its rate is usually worse than your card’s. Choose to pay in euros.' },
          ],
          record: 'Write the four costs in your sheet, cheapest first, and the dollar gap between the best and the worst.',
          after: 'The same euros cost $2,597 or $2,784. The way you convert can matter more than the currency’s move.',
        },
      },
      {
        say: 'Rank the ways to convert, cheapest first, with the dollar gap between them.',
        board: {
          title: 'What €2,400 costs, four ways',
          lines: [
            'No-fee card at 1.0820: $2,597',
            'Card with a 3% fee: about $2,675',
            'Bank branch at 1.1150: $2,676',
            'Airport kiosk at 1.1600: $2,784',
          ],
        },
      },
      {
        check: {
          ask: 'Abroad, a card terminal asks whether to charge you in dollars or in euros. Which is usually cheaper?',
          replies: ['Dollars, since it is your currency', 'Euros, and let your card convert', 'It never matters', 'Ask for cash instead'],
          right: 1,
          why: 'Choosing dollars there is dynamic currency conversion, and its rate is usually worse than your card network’s. Pay in the local currency.',
        },
      },
      { say: 'A money transfer service can also beat a bank. Compare its rate with the mid-market rate, then add its fee.' },
      { say: 'Write the source and the date beside every rate and fee you record. Rates and fees change, and a reader must be able to check you.' },
      { say: 'Now a first decision rule, written in advance, so a scary headline does not decide for you. For example: convert half now and half in two months.' },
      { say: 'Splitting into parts is called layering. It does not beat the market; it narrows how wrong you can be. Treasury desks do the same with their hedges.' },
      { pause: 'Questions? Keep your formulas visible and your units labeled. Next lesson you check everything.' },
      {
        solve: {
          title: 'Your worst scenario',
          prompt: 'You must pay €2,400. Your baseline rate is 1.08 dollars per euro. If the euro rises 10%, how many dollars does it cost, to the nearest dollar?',
          answer: 2851,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$2,851'],
          hints: [
            'A 10% rise: 1.08 × 1.10. Then times the euros.',
            '2,400 × 1.188.',
          ],
          solution: 'The rate becomes 1.08 × 1.10 = 1.188. Then 2,400 × 1.188 = $2,851.20. Against the $2,592 baseline, that is $259 more.',
          after: 'Two thousand eight hundred fifty-one. Now you know the size of your bad case.',
        },
      },
      {
        solve: {
          title: 'The card fee',
          prompt: 'Your card charges a 3% foreign transaction fee. You spend €600 at a network rate of 1.0820. How many dollars is the fee alone, to the cent?',
          answer: 19.48,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$19.48'],
          hints: [
            'Convert first, then take 3%.',
            '600 × 1.0820 = 649.20; 3% of that.',
          ],
          solution: '600 × 1.0820 = $649.20. The fee is 0.03 × 649.20 = $19.48. A no-fee card saves that on every €600 spent.',
          after: 'Nineteen forty-eight on six hundred euros. Small, steady, and avoidable.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your data show about how much your currency moves, and what costs more for you, the moves or the conversion?',
          look: ['monthly', 'range', 'scenario', 'spread', 'fee'],
          model: 'The euro moved up to about 2% in a month and about 8% over the two years, so a 10% scenario is a fair bad case. For my €2,400, the kiosk’s spread would cost more than a 5% move, so how I convert matters as much as when.',
        },
      },
    ],
    recap: [
      'Load two years of monthly rates and compute each month’s change: this month ÷ last month − 1.',
      'A scenario table at ±5% and ±10% shows your bad case in dollars.',
      'Spreads, card fees and paying in dollars at a terminal can cost more than the currency’s move.',
      'Write a decision rule in advance, such as converting in layers.',
    ],
    words: [
      { term: 'CSV file', means: 'A plain text table, one row a line, that any spreadsheet can open' },
      { term: 'foreign transaction fee', means: 'A card’s charge, often up to 3%, on purchases in another currency' },
      { term: 'dynamic currency conversion', means: 'Being offered to pay in your home currency abroad, usually at a worse rate' },
      { term: 'layering', means: 'Converting or hedging in parts over time to narrow the range of outcomes' },
      { term: 'mid-market rate', means: 'The midpoint between the bid and the ask' },
    ],
    homework: {
      deed: 'Load two years of rates, build the scenario table and price the conversions',
      how: '1. Download your FRED series, monthly, two years, as CSV, into the Data tab. 2. Add a monthly change column and find the biggest rise, fall, high and low. 3. On Calc, build a five-row scenario table for your exposure. 4. Find three real ways you could convert (your bank, your card’s fee, a money transfer service) and price each. 5. Write one decision rule.',
      link: 'https://fred.stlouisfed.org/series/DEXUSEU',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ib302-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Check the brief’s data and arithmetic against the source and by hand',
      'Find the weak spots with a stress test and a reader’s eye',
      'Improve the decision rule and compare it with the other choices',
    ],
    steps: [
      {
        say: 'Lesson fifteen: check and improve. A brief with one wrong number loses all its trust. Today you find the wrong number before anyone else does.',
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'Spot-check data against the source',
            'Recompute one row by hand',
            'Hunt the classic slips',
            'Stress test the rule',
            'Ask a reader, then improve',
          ],
        },
      },
      { say: 'First the data. Pick three dates at random and look them up on FRED again. Your sheet must match to the last digit.' },
      { say: 'Then the arithmetic. Recompute one scenario row and one monthly change on paper. If paper and sheet disagree, the sheet is wrong until proven right.' },
      { say: 'Check the formulas, not just the numbers: click a cell and read what it points to. A shifted row hides well.' },
      { say: 'When a check fails, fix it, then rerun the whole chain. One bad rate can move every scenario after it.' },
      {
        say: 'Then hunt the slips from this class. Every analyst has made each of these at least once.',
        board: {
          title: 'The slip list',
          lines: [
            'A series in the wrong direction: yen per dollar, not dollars',
            'A percent change worked from the wrong side',
            'A 5% move added to the rate as +0.05',
            'Fees and spreads left out of the cost',
            'A formula that points one row too far',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet multiplies yen by DEXJPUS to get dollars. What is wrong?',
          replies: ['Nothing', 'DEXJPUS is yen per dollar, so you must divide', 'FRED has no yen data', 'You should add the rate'],
          right: 1,
          why: 'DEXJPUS gives yen per dollar. Yen ÷ (yen per dollar) = dollars. Multiplying gives a meaningless, huge number.',
        },
      },
      { say: 'Next, stress test the rule. Ask: what if the worst month in my data happened twice in a row? Write that dollar cost beside your scenarios.' },
      {
        say: 'Then compare your rule with the plain choices on the same table. That shows what layering buys.',
        board: {
          title: 'Three choices, €2,400 (now 1.08)',
          lines: [
            'All now at 1.08: $2,592, known today',
            'All later at 1.12: $2,688; at 1.04: $2,496',
            'Half now, half later at 1.12: $2,640',
            'Half now, half later at 1.04: $2,544',
            'Layering halves the range of outcomes',
          ],
        },
      },
      { say: 'Read it fairly. Converting all now gives certainty. All later is a bet either way. Half and half halves the spread of outcomes, and halves the luck.' },
      { say: 'Improve the rule if your data say so. If the euro moved 12% in your two years, a 10% scenario may be too mild.' },
      {
        check: {
          ask: 'Converting half now at 1.08 and half later at 1.12, what is your average rate?',
          replies: ['1.08', '1.10', '1.12', '1.20'],
          right: 1,
          why: 'Equal euro amounts at each rate average to (1.08 + 1.12) ÷ 2 = 1.10. On €2,400 that is $2,640.',
        },
      },
      {
        say: 'Write your limits now too. Plain limits make a reader trust the rest.',
        board: {
          title: 'Limits to state',
          lines: [
            'Past moves do not predict future ones',
            'My own case, not advice to anyone',
            'Paper only: no real trades',
            'Rates and fees as of the date shown',
          ],
        },
      },
      { say: 'Then a reader. Hand your one page to a friend for five minutes. Ask what they think it says, and what confused them. Fix what they stumbled on.' },
      { say: 'Improve one thing at a time, and note it in a change log at the bottom: date, what changed, why. It shows care, and interviewers notice it.' },
      { pause: 'Questions? Checking is not a step you do when you have time. It is the step that makes the rest worth showing.' },
      {
        solve: {
          title: 'The layered cost',
          prompt: 'You convert €1,200 now at 1.08 and €1,200 later at 1.12. What is the total cost in dollars?',
          answer: 2640,
          unit: 'dollars',
          accept: ['$2,640'],
          hints: [
            'Price each half, then add.',
            '1,200 × 1.08 + 1,200 × 1.12.',
          ],
          solution: '1,200 × 1.08 = $1,296 and 1,200 × 1.12 = $1,344. Total $2,640, an average of 1.10 per euro. All later would have been $2,688; all now $2,592.',
          after: 'Two thousand six hundred forty, between the two pure choices, as layering always is.',
        },
      },
      {
        solve: {
          title: 'A slip caught',
          prompt: 'A brief says a ¥300,000 rail pass costs $45,000,000, using DEXJPUS = 150. What is the correct cost in dollars?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000'],
          hints: [
            'DEXJPUS is yen per dollar. Divide.',
            '300,000 ÷ 150.',
          ],
          solution: '300,000 yen ÷ 150 yen per dollar = $2,000. The brief multiplied instead. The bigger-or-smaller check would have caught it at once: yen are worth less than dollars.',
          after: 'Two thousand, not forty-five million. That is what checking is for.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: the two slips you found or nearly made in your own brief, and how you will catch each next time.',
          example: 'I had a monthly change formula pointing one row too far, and I left out my card’s 3% fee. Next time I will recompute one row by hand and list every cost before the scenarios.',
        },
      },
    ],
    recap: [
      'Spot-check three data points against FRED and recompute one row by hand.',
      'Hunt the classic slips: series direction, wrong-side percents, missing fees, shifted formulas.',
      'Stress test your rule and compare it with converting all now or all later.',
      'Ask a reader, fix what confused them, and keep a change log.',
    ],
    words: [
      { term: 'spot-check', means: 'Checking a few items picked at random against the source' },
      { term: 'stress test', means: 'Trying a plan against a severe but possible case' },
      { term: 'change log', means: 'A dated list of what was changed and why' },
      { term: 'average rate', means: 'The blended rate of several conversions, weighted by amount' },
    ],
    homework: {
      deed: 'Check the brief: three spot-checks, one row by hand, one reader',
      how: '1. Look up three of your data points again on FRED and fix any that differ. 2. Recompute one monthly change and one scenario on paper. 3. Go through the slip list line by line. 4. Add a stress test and a three-choice comparison. 5. Give the page to one person for five minutes, fix what confused them, and log every change.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ib302-16',
    title: 'Your project: finish the brief and show it',
    minutes: 13,
    goals: [
      'Finish a one-page currency risk brief with the decision first',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next in global finance',
    ],
    steps: [
      {
        say: 'Last lesson. Today the brief becomes a finished page, and you learn to talk about it so it opens doors.',
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'One page, decision first',
            'One chart, one table',
            'A résumé line with a number in it',
            'The interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The finished page has five parts, in this order. A reader should get the decision in the first two lines.',
        board: {
          title: 'The one-page brief',
          lines: [
            'The decision and why, in two sentences',
            'The exposure: amount, currency, date, direction',
            'A chart of two years of the rate',
            'The scenario table, fees included',
            'Sources, limits and the change log',
          ],
        },
      },
      { say: 'One chart is enough: the rate over two years, with today marked. Title it with what it shows, label both axes, and name the source under it.' },
      { say: 'Say your limits plainly: past moves do not predict future ones, and it is not advice. Saying so builds trust.' },
      {
        check: {
          ask: 'Which opening line is best for the finished brief?',
          replies: ['Currencies are complex and move for many reasons.', 'I will convert half my €2,400 fee now, half in two months; it cuts my worst case $130.', 'This brief looks at the euro.', 'Here is a lot of data.'],
          right: 1,
          why: 'It gives the decision and the reason in one line, with a number. The others make the reader dig.',
        },
      },
      {
        say: 'Now show it. On a résumé, a project goes under Projects, as one line: a strong verb, what you did, and a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Analyzed currency risk on a €2,400 obligation',
            'using two years of Federal Reserve data;',
            'built a scenario table and a layered plan',
            'that cut the worst case by $130',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result.' },
      { say: 'Interviewers call that the STAR method. Keep it to two minutes.' },
      { say: 'Have one slip ready to talk about. “I first multiplied by a yen-per-dollar series” shows you check your work. Every good analyst has such a story.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you used data to make a decision.” What should your answer end with?',
          replies: ['A list of every formula you used', 'The result: what you decided and what it saved or showed', 'An apology for it being small', 'A forecast for the euro'],
          right: 1,
          why: 'STAR ends on the Result. A small project with a clear result is better than a big one with none.',
        },
      },
      {
        say: 'What next? Here are real paths from this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'IB 303: working across cultures',
            'IB 304: taking a business to a new country',
            'FIN 301 and FIN 303: investments and markets',
            'Treasury work: the AFP’s Certified Treasury Professional',
            'Keep the sheet: update it monthly for a year',
          ],
        },
      },
      { say: 'The Certified Treasury Professional, or CTP, comes from the Association for Financial Professionals.' },
      { say: 'It is a common credential in corporate treasury. To earn it you pass an exam and show some years of work in the field.' },
      { say: 'You started this class not knowing which side of a quote was the base. You end it with a brief you can hand to an employer. Well done.' },
      { say: 'Keep the PDF in your portfolio with a short note on what you would do with more time.' },
      { pause: 'Last questions? Ask anything: about the brief, the résumé line, or the work itself.' },
      {
        code: {
          title: 'The brief’s top lines and your résumé line',
          kind: 'write',
          prompt: 'Write the brief’s opening (the decision and why, with a number), then on a new paragraph your one-line résumé entry for the project.',
          starter: 'This brief is about currency.\n\nI did a project on money.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'States the decision', uses: '\\b(I will|we will|I decided|I chose|convert)', flags: 'i' },
            { name: 'Gives a number in dollars', uses: '\\$\\d' },
            { name: 'Names the data source', uses: 'Federal Reserve|FRED', flags: 'i' },
            { name: 'Starts the résumé line with a strong verb', uses: '\\n\\s*\\n\\s*(Analyzed|Built|Modeled|Designed|Created|Measured|Developed|Wrote)' },
          ],
          hints: [
            'First paragraph: I will convert half now and half later, because… with the dollar range it narrows.',
            'Second paragraph: Analyzed currency risk on a €2,400 fee using two years of Federal Reserve data; … cut the worst case by $130.',
          ],
          solution: 'I will convert half of my €2,400 course fee now and half in two months. Two years of FRED data show the euro can move 10% in a year, and layering cuts my worst case by about $130 while keeping fees under $10 with a no-fee card.\n\nAnalyzed currency risk on a €2,400 obligation using two years of Federal Reserve data; built a scenario table and layered plan that cut the worst case by $130.',
          review: 'Look for the decision in the first sentence, a dollar figure, the source named, and a résumé line that starts with a strong verb and ends on a result.',
          after: 'Decision first, a number, a source, and a line you can paste into your résumé tonight.',
        },
      },
      {
        solve: {
          title: 'How much did layering narrow the range?',
          prompt: 'Converting all later, your €2,400 fee could cost from $2,496 (at 1.04) to $2,688 (at 1.12). Converting half now at 1.08, it ranges from $2,544 to $2,640. By how many dollars did layering cut the worst case?',
          answer: 48,
          unit: 'dollars',
          accept: ['$48'],
          hints: [
            'The worst case is the highest cost in each plan.',
            '2,688 − 2,640.',
          ],
          solution: 'Worst case all later: $2,688. Worst case layered: $2,640. Layering cut it by $48 in this range. With a wider range, say a 10% move each way, the saving on the worst case grows, to about $130.',
          after: 'Forty-eight dollars here, more with bigger moves. Say the number your own data give.',
        },
      },
      {
        explain: {
          ask: 'Tell your project as a two-minute interview answer: the situation, the task, what you did, and the result.',
          look: ['situation', 'exposure', 'data', 'scenario', 'result'],
          model: 'I had a €2,400 course fee due in four months, so I was short euros. I wanted to decide when to convert. I pulled two years of Federal Reserve data, built scenarios and priced the ways to convert. I chose to convert half now and half later with a no-fee card, which cut my worst case by about $130 and saved about $190 against an airport kiosk.',
        },
      },
    ],
    recap: [
      'A finished brief is one page: decision first, the exposure, one chart, the scenarios with fees, then sources and limits.',
      'On a résumé: a strong verb, what you did, and a number. In an interview: situation, task, action, result.',
      'Keep a slip story ready; it shows you check your work.',
      'Next: IB 303 and 304, more finance, the CTP, and a sheet updated every month.',
    ],
    words: [
      { term: 'STAR method', means: 'Telling a work story as situation, task, action and result' },
      { term: 'Certified Treasury Professional', means: 'A credential for corporate treasury work, from the Association for Financial Professionals' },
      { term: 'portfolio', means: 'A collection of finished work you can show an employer' },
    ],
    homework: {
      deed: 'Finish the one-page brief, add the résumé line, practice the story aloud',
      how: '1. Put the brief on one page in the five parts: decision, exposure, chart, scenarios with fees, sources and limits. 2. Export it as a PDF and save it with your portfolio. 3. Add the one-line entry under Projects on your résumé. 4. Record yourself telling it as a two-minute STAR story on your phone, and listen back once.',
      link: 'https://www.afponline.org/certifications/ctp',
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
  {
    ask: 'A supplier bills you ¥6,000,000 and USD/JPY is 150. How many dollars do you owe?',
    replies: ['$900,000,000', '$4,000', '$400,000', '$40,000'],
    right: 3,
    why: 'Yen ÷ (yen per dollar) = dollars: 6,000,000 ÷ 150 = $40,000. Multiplying gives $900 million, which fails the bigger-or-smaller check.',
  },
  {
    ask: 'EUR/USD spot is 1.1000, the dollar rate is 5% a year and the euro rate 3%. Using 90/360, what is the 90-day forward, about?',
    replies: ['1.1055', '1.0946', '1.1214', '1.1000'],
    right: 0,
    why: '1.1000 × 1.0125 ÷ 1.0075 = 1.1055. Using unscaled annual rates gives 1.1214; flipping the fraction gives 1.0946.',
  },
  {
    ask: 'A U.S. firm will receive ¥80 million in three months and wants protection while keeping any gain. What should it buy?',
    replies: ['A yen call', 'A forward to buy yen', 'A yen put', 'Nothing; yen never move'],
    right: 2,
    why: 'It must sell yen it will receive, so it fears a falling yen. A yen put gives the right to sell at the strike and can lapse if the yen rises.',
  },
  {
    ask: 'You owe €100,000 and buy a euro call, strike 1.10, premium $0.02 a euro. Spot ends at 1.20. What is your total dollar cost?',
    replies: ['$120,000', '$112,000', '$110,000', '$122,000'],
    right: 1,
    why: 'You exercise at 1.10: $110,000, plus the $2,000 premium = $112,000. Leaving out the premium is the common slip.',
  },
  {
    ask: 'An analyst discounts a Mexican plant’s peso cash flows at a 10% dollar rate without converting them. What is wrong?',
    replies: ['Nothing, 10% is a fair rate', 'Peso flows must be discounted at the inflation rate', 'Only the first year matters', 'The rate and the currency do not match; convert at expected rates first'],
    right: 3,
    why: 'Match the discount rate to the currency of the cash flows. Converting at expected rates first shows the peso’s slide, which can turn the NPV negative.',
  },
  {
    ask: 'A firm will receive €3.0 million and pay €1.8 million within 90 days. Its policy hedges 75% of net commitments. How many euros should it sell forward?',
    replies: ['€2,250,000', '€900,000', '€1,200,000', '€3,600,000'],
    right: 1,
    why: 'Net first: 3.0 − 1.8 = €1.2 million. Then 75% of it: €900,000. Hedging 75% of the gross would create a bet.',
  },
  {
    ask: 'You sold €500,000 forward at 1.1000. A month later the forward for the same date is 1.0800. Ignoring discounting, what is the forward worth to you?',
    replies: ['+$10,000', '−$10,000', '+$1,000', '$0'],
    right: 0,
    why: '(1.1000 − 1.0800) × 500,000 = $10,000 in your favor. The euros you will receive lost about as much, so the hedge did its job.',
  },
  {
    ask: 'Under a letter of credit, the invoice spells the buyer’s name differently from the credit. What is the likely result?',
    replies: ['The bank pays anyway', 'The bank pays half', 'The bank may refuse it as a discrepancy', 'The goods are sent back'],
    right: 2,
    why: 'Banks pay against documents that match the credit exactly, under the ICC’s UCP 600 rules. A name that does not match is a discrepancy; fix it before presenting.',
  },
  {
    ask: 'A local agent abroad asks for cash to pass to an official so your firm’s permit comes faster. Under U.S. law, what is the right response?',
    replies: ['Pay it if the amount is small', 'Pay it through the agent so the firm is not involved', 'Pay it and record it as a fee', 'Refuse and take it to legal and compliance'],
    right: 3,
    why: 'The Foreign Corrupt Practices Act bans offering value to foreign officials to win business or favor, including through agents. Refuse and report it internally.',
  },
  {
    ask: 'Abroad, a card terminal offers to charge you in U.S. dollars instead of the local currency. What is usually the better choice?',
    replies: ['Pay in dollars; it is always cheaper', 'Pay in the local currency and let your card convert', 'Ask for cash in dollars', 'It makes no difference'],
    right: 1,
    why: 'Paying in dollars there is dynamic currency conversion, and its rate is usually worse than your card network’s. Choose the local currency.',
  },
];
