// AGBU 302 — Commodity Markets & Marketing. Professor Walter Dunmore, in the
// Counting Loft of the Mill & Machine Shed (stations: the demonstration table,
// the price board; Nell the farm loan officer). Cash markets, basis and the
// futures idea; hedging with futures and options; marketing plans and
// contracts; direct sales, pricing and brand. U.S. grain markets and direct
// sales as they work today. Every price in a worked example is a made-up round
// one. Costs and breakevens were AG 201’s; farm finance is AGBU 303’s. Not
// investment advice: the class teaches how a farmer uses these tools. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agbu302-1',
    title: 'Cash markets, basis and the futures idea',
    minutes: 13,
    goals: [
      'Say what a cash price is, and what basis is',
      'Calculate basis and use it to estimate a harvest cash price',
      'Explain what a futures contract is, and who uses it',
    ],
    steps: [
      {
        say: 'Welcome back to the Counting Loft. This class is about selling. A farmer can grow a fine crop and still sell it badly. Today: how the price is made.',
        board: {
          title: 'AGBU 302 · Lesson 1: Cash, Basis, Futures',
          lines: [
            'The cash price: what you are paid today',
            'Basis: the gap between local cash and futures',
            'The futures contract and who trades it',
          ],
        },
      },
      { say: 'The cash market is simple. You deliver grain to a buyer: an elevator, an ethanol plant, a mill. They post a bid, and you are paid that price.' },
      { say: 'The elevator doesn’t invent its bid. It starts from a big national price, then adjusts for its own situation. That adjustment is the basis.' },
      {
        say: 'Basis is a subtraction, and a sign matters. Copy this one down.',
        board: {
          title: 'Basis',
          lines: [
            'Basis = local cash price − futures price',
            'Cash $4.10, December futures $4.50',
            'Basis = 4.10 − 4.50 = −$0.40, “40 under”',
            'Cash price = futures price + basis',
          ],
        },
      },
      { say: 'What moves basis? Freight to the nearest river or railroad, how full the bins are, how much the buyer needs your grain, and the quality it wants.' },
      { say: 'At harvest the bins fill, so basis is usually wide: a bigger number under. Months later it usually narrows, as buyers need grain and supply thins.' },
      {
        check: {
          ask: 'Soybean cash price is $11.20 and the nearby futures price is $11.85. What is the basis?',
          replies: ['+65¢', '−65¢', '−$11.85', '−$11.20'],
          right: 1,
          why: 'Cash minus futures: 11.20 − 11.85 = −0.65, or 65 cents under. “+65¢” has the sign wrong. The other two are just prices, not a difference.',
        },
      },
      { say: 'So what is the futures price the elevator starts from? It is the price of a futures contract.' },
      {
        say: 'A futures contract is an agreement, made today, to deliver a set amount of a set grade at a set time, for a price agreed now.',
        board: {
          title: 'A futures contract (corn)',
          lines: [
            'Standard: 5,000 bushels, a set grade, a delivery month',
            'Corn months: Mar, May, Jul, Sep, Dec',
            'Traded on an exchange (the Chicago Board of Trade)',
            'A clearinghouse stands behind both sides',
            'Most contracts are closed out, not delivered',
          ],
        },
      },
      { say: 'Everything about it is standard except the price. Because it’s standard, anyone can trade it. That makes the price public, and everyone can see it.' },
      { say: 'Two kinds of traders use it. Hedgers, such as farmers and mills, who have grain or need it. And speculators, who take the other side hoping to profit.' },
      {
        lab: {
          title: 'Reading the price board',
          at: 1,
          intro: 'Come over to the price board. It shows the futures price and what three buyers will bid in cash. Find each one’s basis.',
          steps: [
            {
              do: 'Read the futures prices',
              see: 'December corn futures show $4.62 a bushel. March shows $4.78. These are the big, public numbers every buyer watches.',
            },
            {
              do: 'Read the cash bids',
              see: 'Elevator A bids $4.27. Elevator B bids $4.35. The ethanol plant, 40 miles farther, bids $4.40. All are against December futures.',
            },
            {
              do: 'Work out Elevator A’s basis',
              ask: 'Cash $4.27, futures $4.62. What is the basis?',
              replies: ['−35¢', '+35¢', '−$4.27'],
              right: 0,
              why: '4.27 − 4.62 = −0.35. A basis of −35¢ means the elevator pays 35 cents under the December price.',
            },
            {
              do: 'Find the strongest basis',
              ask: 'Which buyer has the strongest (highest) basis?',
              replies: [
                'Elevator A, −35¢',
                'Elevator B, −27¢',
                'The ethanol plant, −22¢',
              ],
              right: 2,
              why: '4.40 − 4.62 = −0.22. The least negative basis is the strongest: that buyer pays closest to futures.',
            },
            {
              do: 'Count the freight',
              ask: 'The plant is 40 miles farther. Hauling costs 6¢ a bushel more. Which buyer nets the most?',
              replies: [
                'Elevator B: $4.35 against $4.34 for the plant',
                'The ethanol plant, since it bids most',
                'Elevator A',
              ],
              right: 0,
              why: 'The plant’s $4.40 less 6¢ of extra freight is $4.34, a cent under Elevator B’s $4.35. Always compare what you net.',
            },
          ],
          record: 'In your own words: why can two elevators have different basis on the same day?',
          after: 'Marketers shop basis the way you’d shop price. Same grain, a different net.',
        },
      },
      {
        say: 'The same arithmetic lets a farmer forecast. If you know futures and you can guess the basis, you can guess your cash price months out.',
        board: {
          title: 'Forecasting a cash price',
          lines: [
            'Expected cash = futures + expected basis',
            'December futures $4.55 today',
            'Your usual harvest basis: −$0.25',
            'Expected harvest cash = 4.55 − 0.25 = $4.30',
          ],
        },
      },
      {
        solve: {
          title: 'Soybean basis',
          prompt: 'Soybeans at another elevator: cash price $10.95, nearby futures $11.40. What is the basis in dollars? Use a minus sign for under.',
          answer: -0.45,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['-45', '-45 cents', '-45¢', '45 under', '45 cents under', '45¢ under', '0.45 under'],
          hints: [
            'Basis = cash − futures.',
            '10.95 − 11.40 = −0.45.',
          ],
          solution: 'Basis = cash − futures = $10.95 − $11.40 = −$0.45, which traders call 45 under.',
          after: 'Negative is normal. If a basis ever turns positive, buyers are bidding over futures to get grain.',
        },
      },
      {
        solve: {
          title: 'Expected harvest cash price',
          prompt: 'December corn futures are $4.55. Your harvest basis is usually −$0.25. What cash price should you expect at harvest?',
          answer: 4.3,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Cash price = futures + basis.',
            '4.55 + (−0.25) = 4.30.',
          ],
          solution: 'Expected cash = futures + expected basis = $4.55 + (−$0.25) = $4.30 a bushel.',
          after: 'That’s how a marketer plans. The futures price gives the level, and your own basis history gives the adjustment.',
        },
      },
      {
        check: {
          ask: 'Corn basis at harvest is −45¢. In spring, with futures unchanged, it is −20¢. What does a farmer who stored the grain gain from basis?',
          replies: [
            'Nothing, since futures did not move',
            '25¢ a bushel: the basis improved',
            '65¢ a bushel',
            'He loses 25¢, because the basis is smaller',
          ],
          right: 1,
          why: 'Cash = futures + basis, so a basis move from −45 to −20 adds 25¢ to the cash price even when futures stand still. Storage can earn that, less its cost.',
        },
      },
      {
        check: {
          ask: 'A farmer sells a December corn futures contract. What most likely happens to that contract before December ends?',
          replies: [
            'He delivers 5,000 bushels to Chicago',
            'It is closed out before delivery by an opposite trade',
            'It expires and he owes nothing',
            'It turns into a cash contract at his elevator',
          ],
          right: 1,
          why: 'Almost all futures positions are closed by buying back what you sold, or selling what you bought. Few go to delivery. The farmer sells his actual grain in the cash market.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, write what basis is and what it tells a farmer. Use a made-up price.',
          example: 'Basis is local cash minus futures. If cash is $4.10 and futures $4.50, basis is −40¢. A weaker basis means the local buyer is paying less.',
        },
      },
      { say: 'Next time: how a farmer can use that futures market to lock in a price months before harvest.' },
    ],
    recap: [
      'The cash price is what a local buyer pays today. Basis is cash minus futures; it is usually negative and changes with place and season.',
      'Expected cash price = futures price + expected basis. Compare buyers by what you net after freight.',
      'A futures contract is a standard agreement for a set amount, grade and month, traded on an exchange. Most are closed out, not delivered.',
    ],
    words: [
      { term: 'cash price', means: 'the price a buyer pays today for grain delivered to them' },
      { term: 'basis', means: 'the local cash price minus the futures price' },
      { term: 'futures contract', means: 'a standard agreement to deliver a set amount of a commodity in a set month at a price agreed now' },
      { term: 'hedger', means: 'a trader who has or needs the real commodity and uses futures to manage price risk' },
      { term: 'speculator', means: 'a trader who takes price risk hoping to profit, with no use for the physical commodity' },
      { term: 'strong basis', means: 'a higher basis (less under futures, or further over): the buyer pays more against futures' },
      { term: 'exchange', means: 'the organized market where futures are bought and sold' },
    ],
    homework: {
      deed: 'Find your local basis for one crop from three buyers’ bids',
      how: 'Look up today’s nearby futures price for corn or soybeans on a free quote page. Then find at least three local cash bids (an elevator’s website or a USDA report for your region). Calculate each basis, and write which buyer is strongest.',
      link: 'https://www.cmegroup.com/markets/agriculture.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agbu302-2',
    title: 'Hedging with futures and options',
    minutes: 13,
    goals: [
      'Work out the net price of a short hedge in a rising and a falling market',
      'Explain how a put option sets a price floor and what it costs',
      'Say what the risks of hedging are, including basis and margin calls',
    ],
    steps: [
      {
        say: 'You know what futures are. Now the point: a farmer plants in April and sells in October, and the price can move in between. A hedge deals with that.',
        board: {
          title: 'Lesson 2: Hedging',
          lines: [
            'Short hedge with futures',
            'What a hedge gives up',
            'Put options: a floor you pay for',
            'Basis risk and margin calls',
          ],
        },
      },
      { say: 'A hedge is a trade that makes money when your grain loses value. Not to get rich: to make the two cancel. You do it in the futures market.' },
      { say: 'A farmer who will have grain is “long” the crop. To cancel that, he sells futures. If prices fall, his grain loses value but the futures gain.' },
      {
        say: 'Here is a hedge, step by step. Prices are made up.',
        board: {
          title: 'A short hedge',
          lines: [
            'April: sell December futures at $4.80',
            'Expected harvest basis: −$0.30 → target ≈ $4.50',
            'October: sell the grain in the cash market',
            'Buy back the futures to close the hedge',
            'Net price = cash price + futures gain (or − loss)',
          ],
        },
      },
      {
        say: 'Now see what happens in each direction. Look at both columns.',
        board: {
          title: 'Two possible Octobers',
          lines: [
            'Falls: futures $4.20, cash $3.90 (basis −0.30)',
            'Futures gain 4.80 − 4.20 = +0.60 → net 3.90 + 0.60 = $4.50',
            'Rises: futures $5.40, cash $5.10',
            'Futures loss 4.80 − 5.40 = −0.60 → net 5.10 − 0.60 = $4.50',
            'Same $4.50 either way',
          ],
        },
      },
      { say: 'The hedge locked the price, not the direction. That also means you gave up the gain. When the market rose, the hedge took it away.' },
      { say: 'It locks futures, not the basis. If basis ends up weaker than you expected, your net is lower. That leftover risk is basis risk.' },
      {
        check: {
          ask: 'You sold December futures at $4.80. At harvest futures are $5.40 and cash is $5.10. What happened to the hedge account?',
          replies: [
            'It gained 60¢ a bushel',
            'It lost 60¢ a bushel, offset by a higher cash price',
            'It broke even',
            'It lost 30¢, the basis',
          ],
          right: 1,
          why: 'Sold at 4.80, bought back at 5.40: a 60¢ loss. The grain sold for more, so the two cancel to about $4.50. A hedge account loses in a rally, by design.',
        },
      },
      { say: 'Count contracts carefully: corn futures are 5,000 bushels each. Never hedge more than you will likely grow, or an over-hedge becomes a bet.' },
      { say: 'And budget for margin. A futures account must be funded. If prices rise against a short hedge, margin calls demand cash before your grain is sold.' },
      {
        check: {
          ask: 'A farm has 42,000 bushels of corn in its bins and wants to hedge as much as it can without going over. How many contracts?',
          replies: ['10', '8', '9', '4'],
          right: 1,
          why: 'Each contract is 5,000 bushels. 8 contracts is 40,000 bushels, just under what is in the bins. 9 would be 45,000, more than it has, which is over-hedging.',
        },
      },
      {
        solve: {
          title: 'Net price of a hedge',
          prompt: 'You sold December futures at $4.80. At harvest you buy them back at $4.35 and sell your grain in the cash market for $4.00. What is your net price per bushel, counting the futures gain?',
          answer: 4.45,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Futures gain = sold price − buy-back price = 4.80 − 4.35.',
            'Gain 0.45. Net price = cash 4.00 + 0.45.',
          ],
          solution: 'Futures gain = $4.80 − $4.35 = $0.45. Net price = cash $4.00 + gain $0.45 = $4.45. (The basis was 4.00 − 4.35 = −0.35, a bit weaker than the −0.30 expected.)',
          after: 'The hedge made up the fall. The cash price alone, $4.00, would have been 45¢ worse.',
        },
      },
      {
        say: 'Options give a different deal. A put option gives you the right, not the duty, to sell futures at a set price, the strike, by a set date.',
        board: {
          title: 'A put option',
          lines: [
            'You pay a premium up front; it is gone either way',
            'Strike $4.60, premium $0.22',
            'Futures fall to $4.00: put gains 4.60 − 4.00 = 0.60',
            'Net = 4.00 + 0.60 − 0.22 = $4.38 (the floor)',
            'Futures rise to $5.20: put expires; net 5.20 − 0.22 = $4.98',
          ],
        },
      },
      { say: 'Floor = strike − premium. Here that is $4.38, before basis. If prices rise, the put just expires and you still sell high, less the premium.' },
      {
        lab: {
          title: 'Hedging at the board',
          at: 1,
          intro: 'Back to the price board. It can run a hedge both ways. Work the account up and down, then try a put.',
          steps: [
            {
              do: 'Open the hedge',
              see: 'You sell 2 December futures at $4.80, covering 10,000 bushels. The board shows your short position and a margin deposit set aside.',
            },
            {
              do: 'Push futures up to $5.40',
              ask: 'What does the futures account do?',
              replies: [
                'Loses 60¢ a bushel, $6,000, and may bring a margin call',
                'Gains $6,000',
                'Nothing, since the grain is unsold',
              ],
              right: 0,
              why: 'You sold at 4.80 and must buy back at 5.40: 60¢ × 10,000 = $6,000 lost. A margin call may follow, so you must have cash on hand.',
            },
            {
              do: 'Sell the grain at $5.10',
              ask: 'What is the net price, counting the $0.60 futures loss?',
              replies: ['$5.10', '$4.50', '$4.80'],
              right: 1,
              why: '5.10 − 0.60 = 4.50. The hedge canceled the rise: your net is the price you locked.',
            },
            {
              do: 'Reset: futures fall to $4.20',
              see: 'The futures account gains $6,000. Cash is $3.90, so the net is again $4.50. The hedge locked the price, whichever way the market went.',
            },
            {
              do: 'Try a $4.60 put at 22¢',
              ask: 'Futures fall to $4.00. What did the put do?',
              replies: [
                'Gained 60¢; net of the 22¢ premium it adds 38¢',
                'Expired worthless',
                'Lost 22¢ more',
              ],
              right: 0,
              why: 'The put gives the right to sell at $4.60 when futures are $4.00: worth 60¢. You paid 22¢ for it, so it nets 38¢ above the 4.00 market.',
            },
          ],
          record: 'In your own words: when would you choose a put instead of a futures hedge?',
          after: 'A futures hedge locks the price and the risk. A put locks a floor and keeps the upside, for a price.',
        },
      },
      {
        solve: {
          title: 'The lowest net price with a put',
          prompt: 'You buy a put with a $4.60 strike for a premium of $0.22. Your expected basis is −$0.30. What is the lowest net cash price you can end up with, per bushel?',
          answer: 4.08,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Floor in futures terms = strike − premium.',
            '4.60 − 0.22 = 4.38. Then add the basis of −0.30.',
          ],
          solution: 'Floor = strike − premium = $4.60 − $0.22 = $4.38. Net cash floor = $4.38 + (−$0.30) = $4.08 a bushel. If prices rise, you can do better.',
          after: 'Compare that with the $4.50 target from the futures hedge: a lower floor, but a chance at much more.',
        },
      },
      {
        check: {
          ask: 'Which hedging tool gives up the chance to profit if prices rise a lot?',
          replies: [
            'Buying a put option',
            'Selling futures',
            'Neither: both keep all the upside',
            'Waiting and selling at harvest',
          ],
          right: 1,
          why: 'A short futures hedge locks the price, so a rally’s gain is canceled by the loss on futures. A put’s cost is its premium, but the upside stays open.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how does a short hedge protect a farmer, and what are two risks it leaves?',
          look: ['futures', 'basis', 'margin', 'price'],
          model: 'A farmer sells futures so a fall in the price of his grain is offset by a gain on the futures. The two risks it leaves are basis risk, if the basis ends up different from what he expected, and margin calls, since a rally costs him cash on the futures before he sells the grain.',
        },
      },
      { say: 'Hedging is a tool, not a bet. Next: how a farmer ties these tools and the contracts together into a marketing plan.' },
    ],
    recap: [
      'A short hedge: sell futures now, sell the grain later, buy the futures back. Net price = cash price plus the futures gain or loss.',
      'A hedge gives up the upside and leaves basis risk. Futures also bring margin calls, so keep cash handy. Never hedge more than you will grow.',
      'A put option sets a floor, the strike minus the premium, and keeps the upside. The premium is paid either way.',
    ],
    words: [
      { term: 'hedge', means: 'a futures or options position taken to offset the price risk of real grain' },
      { term: 'short hedge', means: 'selling futures to protect the price of grain you will have to sell' },
      { term: 'margin call', means: 'a demand for more cash in a futures account after prices move against you' },
      { term: 'basis risk', means: 'the risk that basis ends up different from what you expected' },
      { term: 'put option', means: 'the right, not the duty, to sell a futures contract at a set price by a set date' },
      { term: 'strike price', means: 'the price at which an option lets you sell or buy' },
      { term: 'premium', means: 'the price paid up front for an option' },
    ],
    homework: {
      deed: 'Work a paper hedge with real futures prices',
      how: 'Pick corn or soybeans. Write down today’s deferred futures price and your region’s usual harvest basis. Pretend you hedge 10,000 or 5,000 bushels. Then work out your net price if futures end 50¢ higher and 50¢ lower, assuming the basis holds. A half page, no real trades.',
      link: 'https://www.cmegroup.com/markets/agriculture.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agbu302-3',
    title: 'Marketing plans and contracts',
    minutes: 13,
    goals: [
      'Write a marketing plan with price targets and dates',
      'Work out an average sale price from sales made at different times',
      'Tell the common grain contracts apart and say what to check in one',
    ],
    steps: [
      {
        say: 'Many farmers sell all their grain at harvest because the bins are full, or all in one hopeful moment. A plan takes the place of hope.',
        board: {
          title: 'Lesson 3: Marketing Plans and Contracts',
          lines: [
            'The parts of a marketing plan',
            'Selling in pieces, and the average price',
            'The contracts a buyer will offer',
            'What to read before you sign',
          ],
        },
      },
      {
        say: 'A marketing plan is a page, written before planting. It answers when, how much, and at what price.',
        board: {
          title: 'The marketing plan',
          lines: [
            '1. Your breakeven price (from AG 201)',
            '2. Expected production, and what is already sold',
            '3. Price targets and dates for each piece',
            '4. The tool for each: cash, forward, hedge, option',
            '5. A date to review, and a rule to stop and think',
          ],
        },
      },
      { say: 'Start from your breakeven. A target below your cost is a plan to lose money. Set targets above it, so each sale is a margin you chose.' },
      { say: 'Then sell in pieces. Nobody knows the top, so don’t bet it all on one day. Sell a share when each target is hit, and some at other times.' },
      {
        say: 'Here is a four-piece plan, 25% at a time. The farm expects 80,000 bushels.',
        board: {
          title: 'Selling in pieces: 80,000 bushels',
          lines: [
            '20,000 bu before planting at $4.60',
            '20,000 bu in June at $4.90',
            '20,000 bu at harvest at $4.40',
            '20,000 bu the next spring at $4.10',
            'Average = (4.60 + 4.90 + 4.40 + 4.10) ÷ 4 = $4.50',
          ],
        },
      },
      { say: 'The average sits between the best sale and the worst: no single day decides the year. If the pieces differ in size, use a weighted average.' },
      {
        solve: {
          title: 'The average price',
          prompt: 'A farm sells 30,000 bushels at $4.80, 20,000 bushels at $4.50 and 50,000 bushels at $4.20. What is the average price per bushel?',
          answer: 4.44,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Weight each price by its bushels: add the three revenues.',
            '144,000 + 90,000 + 210,000 = 444,000. Divide by 100,000 bushels.',
          ],
          solution: 'Revenue = 30,000 × 4.80 + 20,000 × 4.50 + 50,000 × 4.20 = 144,000 + 90,000 + 210,000 = $444,000. Bushels = 100,000. Average = $4.44.',
          after: 'Weight by bushels, not by how many sales. A small sale at a high price moves the average very little.',
        },
      },
      {
        say: 'One rule above the rest: don’t sell what you may not grow. Yield isn’t known until harvest.',
        board: {
          title: 'The pre-harvest limit',
          lines: [
            'Short crop + contracts = you owe grain you don’t have',
            'You buy it back at today’s price: a loss in a drought',
            'Many advisors cap pre-harvest sales well under expected yield',
            'Revenue crop insurance can help cover a shortfall',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer forward-contracted 90% of his expected corn before planting. A drought leaves him with half a crop. What is the trouble?',
          replies: [
            'He owes more bushels than he grew and may have to buy them back at a high price',
            'None, since contracts are canceled by weather',
            'He earns more, since prices rose',
            'He can ignore the contracts',
          ],
          right: 0,
          why: 'A contract is a promise to deliver. A widespread drought often pushes prices up too, so buying back the missing bushels costs more than he sold them for. That is why caps on early sales matter.',
        },
      },
      {
        say: 'Now the contracts a buyer will offer. They differ by what you fix now and what you leave open.',
        board: {
          title: 'Common grain contracts',
          lines: [
            'Forward: price (futures and basis) fixed now, delivery later',
            'Basis: basis fixed now, futures price chosen later',
            'Hedge-to-arrive (HTA): futures fixed now, basis later',
            'Minimum price: a floor now, upside kept',
            'Delayed price: deliver now, price (and pay) later',
          ],
        },
      },
      { say: 'Same idea each time: cash = futures + basis, and the contract fixes one or both. Choose by what you think will improve and what you most fear.' },
      {
        check: {
          ask: 'You like today’s futures price, but you expect the basis to be much stronger by spring. Which contract fits?',
          replies: [
            'A forward contract for harvest',
            'A basis contract',
            'A hedge-to-arrive',
            'A delayed-price contract',
          ],
          right: 2,
          why: 'An HTA fixes the futures price now and leaves the basis open to set later, when you expect it to be better. A basis contract does the opposite.',
        },
      },
      {
        lab: {
          title: 'Choosing a contract',
          at: 1,
          intro: 'Come to the price board. It is early summer, the crop still in the field, and the elevator has put two offers up. Read each as a marketer would.',
          steps: [
            {
              do: 'Read the forward contract',
              see: 'Offer A: $4.55 for delivery at harvest. That is December futures at $4.85 with a basis of −30¢, both locked now.',
            },
            {
              do: 'Read the HTA',
              ask: 'Offer B is a hedge-to-arrive at $4.85. What does it fix?',
              replies: [
                'The futures price, with basis set later',
                'The basis, with futures set later',
                'The whole cash price',
              ],
              right: 0,
              why: 'An HTA locks only the futures part. The basis is left to be agreed before delivery, so you carry basis risk.',
            },
            {
              do: 'Weigh the basis outlook',
              ask: 'Basis usually improves from harvest to spring. Which offer lets you profit from that?',
              replies: [
                'The HTA, setting basis later',
                'The forward contract',
                'Neither',
              ],
              right: 0,
              why: 'The forward contract fixes the harvest basis now. The HTA lets you wait and set basis later, when it may have narrowed, though you carry the risk that it has not.',
            },
            {
              do: 'Test the risk',
              ask: 'Yield comes in 40% short. What problem appears on every one of these contracts?',
              replies: [
                'You may owe bushels you did not grow',
                'Prices cannot rise',
                'No problem at all',
              ],
              right: 0,
              why: 'Every one is a promise to deliver a quantity. Contract only the bushels you are confident you will have.',
            },
          ],
          record: 'In your own words: which offer would you take, and what are you giving up?',
          after: 'Every contract trades something: a locked price for lost upside, or flexibility for risk.',
        },
      },
      {
        say: 'Before you sign any of them, read it. A farmer can lose a crop’s worth of money on a line nobody read.',
        board: {
          title: 'Read before you sign',
          lines: [
            'Quantity, and the tolerance either way',
            'Delivery window and place',
            'Quality: discounts for moisture, damage, test weight',
            'What happens if you can’t deliver',
            'Who the buyer is, and whether they can pay',
          ],
        },
      },
      { say: 'Buyers can fail. On some contracts you are an unsecured creditor if the elevator goes under. Check your state’s protections, and get it in writing.' },
      {
        solve: {
          title: 'Margin locked by a target',
          prompt: 'A farm expects 60,000 bushels and its breakeven is $4.20. The plan sells 15,000 bushels at $4.90. How many dollars above breakeven does that piece lock in?',
          answer: 10500,
          unit: 'dollars',
          hints: [
            'Margin per bushel = price − breakeven = 4.90 − 4.20.',
            '$0.70 × 15,000 bushels.',
          ],
          solution: 'Margin = $4.90 − $4.20 = $0.70 a bushel. 15,000 bushels × $0.70 = $10,500 above breakeven locked in.',
          after: 'That $10,500 is a margin locked on a quarter of the crop, if the crop comes in as expected. The other three-quarters still carry price risk.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a three-line marketing plan for a crop: your breakeven, your price targets, and the share you’ll sell at each.',
          example: 'Breakeven $4.20. Sell 20% at $4.80 in spring, 20% at $5.00 in June, 30% at harvest, the rest stored for spring.',
        },
      },
      { say: 'A farmer who can’t set the commodity price can still set the plan. Last lesson: selling directly, and setting your own price.' },
    ],
    recap: [
      'A marketing plan states your breakeven, expected production, price targets and dates, the tool for each piece, and a review date.',
      'Selling in pieces gives an average price: weight each price by its bushels. Don’t sell more than you are confident of growing.',
      'Forward, basis, HTA, minimum-price and delayed-price contracts each fix a different part of the price. Read the terms and check the buyer.',
    ],
    words: [
      { term: 'marketing plan', means: 'a written plan of when, how much and at what price a farm will sell' },
      { term: 'price target', means: 'a price at which you decided in advance to sell a piece of the crop' },
      { term: 'forward contract', means: 'an agreement to deliver later at a price (futures and basis) fixed now' },
      { term: 'basis contract', means: 'a contract that fixes the basis now and leaves the futures price to be set later' },
      { term: 'hedge-to-arrive', means: 'a contract that fixes the futures price now and leaves the basis to be set later' },
      { term: 'minimum-price contract', means: 'a contract that sets a floor price and keeps the chance of a higher one' },
      { term: 'delayed price', means: 'a contract where grain is delivered now and priced and paid for later' },
    ],
    homework: {
      deed: 'Write a one-page marketing plan for a crop and a year',
      how: 'Choose a crop. Write its breakeven (use an extension budget), expected production for a 500-acre farm, and four price targets with dates and the share to sell at each. Name the contract or tool for each piece. Add one rule for when to stop and review.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agbu302-4',
    title: 'Direct sales, pricing and building a brand',
    minutes: 13,
    goals: [
      'Name the direct-sale channels and what each asks of a farmer',
      'Price a product to earn a margin you choose',
      'Say what a brand is and what rules apply to selling food directly',
    ],
    steps: [
      {
        say: 'Everything so far was about taking a market price. Today the opposite: selling direct, to people, at a price you set. More work, more control.',
        board: {
          title: 'Lesson 4: Direct Sales and Brand',
          lines: [
            'The direct-sale channels',
            'Pricing: markup and margin',
            'Building a brand',
            'Rules for selling food',
          ],
        },
      },
      {
        say: 'There are many channels. Each trades your time for a better price than a commodity pays.',
        board: {
          title: 'Direct-sale channels',
          lines: [
            'Farmers market: you set price, you stand there all day',
            'Farm stand or U-pick: customers come to you',
            'CSA: members pay in advance for a season of shares',
            'Restaurants and grocers: steady, but they bargain',
            'Online and shipping: wide reach, packing and postage',
          ],
        },
      },
      { say: 'Be honest about what you take on: selling time, packaging, fees, insurance, driving. Those are costs. A high price that doesn’t cover them is no gain.' },
      { say: 'Pricing starts with cost. Add up everything a unit costs you, then add what you need to earn. Two words people mix up are markup and margin.' },
      {
        say: 'Markup is on cost. Margin is on price. Same sale, two different percentages. Study the example.',
        board: {
          title: 'Markup versus margin',
          lines: [
            'Cost $1.60 a pound, price $2.40',
            'Profit = $0.80',
            'Markup = 0.80 ÷ 1.60 = 50% (of cost)',
            'Margin = 0.80 ÷ 2.40 = 33% (of price)',
            'To get a margin m: price = cost ÷ (1 − m)',
          ],
        },
      },
      {
        check: {
          ask: 'A product costs $4 and sells for $5. What is the margin?',
          replies: ['25%', '20%', '80%', '1%'],
          right: 1,
          why: 'Profit is $1, and margin is profit ÷ price: 1 ÷ 5 = 20%. The 25% is the markup (1 ÷ 4). Mixing them up is how people underprice.',
        },
      },
      {
        solve: {
          title: 'Price for a margin',
          prompt: 'An egg business has a cost of $2.10 a dozen (feed, hens, cartons, labor). You want a 35% margin on price. What price per dozen should you charge?',
          answer: 3.23,
          tolerance: 0.01,
          unit: 'dollars a dozen',
          hints: [
            'Price = cost ÷ (1 − margin).',
            '2.10 ÷ 0.65 = about 3.23.',
          ],
          solution: 'Price = $2.10 ÷ (1 − 0.35) = $2.10 ÷ 0.65 = $3.23 a dozen. Check: profit $1.13, and 1.13 ÷ 3.23 = 35%.',
          after: 'Had you added 35% to cost ($2.84) you’d earn only a 26% margin. Divide by (1 − margin) to get it right.',
        },
      },
      { say: 'Cost sets your floor. The market and your story set the ceiling. Always look at what the next stall charges before you settle on a number.' },
      {
        lab: {
          title: 'Pricing a jar of honey',
          at: 0,
          intro: 'Come to the demonstration table. There’s a jar of honey, a scale and a stack of costs. Let’s price it the way a market vendor would.',
          steps: [
            {
              do: 'Add up the jar’s costs',
              see: 'Honey $3.40, jar and label $0.85, your share of the market fee $0.40, your labor $0.60. The jar costs $5.25 to bring to market.',
            },
            {
              do: 'Question the labor line',
              ask: 'A friend says leave out the labor because it is your own time. What happens?',
              replies: [
                'The price is just right',
                'The price is too low: you would work for nothing',
                'Customers would pay more',
              ],
              right: 1,
              why: 'Your time has value. Leave it out and you can look profitable while paying yourself nothing, which is how small direct sellers fail.',
            },
            {
              do: 'Price for a 40% margin',
              ask: 'Cost $5.25. What price gives a 40% margin?',
              replies: ['$7.35', '$8.75', '$5.65'],
              right: 1,
              why: '5.25 ÷ (1 − 0.40) = 5.25 ÷ 0.60 = $8.75. The $7.35 adds 40% to cost, which is a 28.6% margin, not 40%.',
            },
            {
              do: 'Look at the next stalls',
              see: 'Three other stands sell similar honey for $8, $9 and $12. At $8.75 you sit in the middle. The $12 jar has a hand-lettered story on the label.',
            },
            {
              do: 'Read what the $12 jar is doing',
              ask: 'Why might a buyer pay $12 for honey?',
              replies: [
                'They trust the maker and can picture where it came from',
                'Only lower costs allow high prices',
                'Labels never matter',
              ],
              right: 0,
              why: 'Direct buyers pay for a product and a person they trust. That is the start of a brand, and why a direct price can exceed a commodity’s.',
            },
          ],
          record: 'In your own words: what makes a customer pay more for the same product?',
          after: 'Pricing is cost, then what the market will bear, then a story that earns trust.',
        },
      },
      { say: 'Start small. One market, a few products you make well, sold out each week. Add a new product only when the last one sells out.' },
      {
        say: 'A brand isn’t a logo. It is what people expect when they see your name, and whether you deliver it every time.',
        board: {
          title: 'Building a brand',
          lines: [
            'Know who your customer is and what they want',
            'Make a promise you can keep every time',
            'Tell a true story: who, where, how it is grown',
            'Keep quality and look the same everywhere',
            'Collect customers’ names so you can reach them',
          ],
        },
      },
      { say: 'A farmer with an email list can tell fifty customers a week’s harvest in one message. A farmer without one starts from zero each Saturday.' },
      {
        say: 'Now the rules. Selling food directly is regulated, and the rules differ by state. Check yours before you sell, not after.',
        board: {
          title: 'Rules to check (they vary by state)',
          lines: [
            'Licenses and permits for selling food',
            'Cottage food laws for home-made goods',
            'Meat: USDA- or state-inspected processing (few exemptions)',
            'Labels: weights, ingredients, what you may claim',
            '“Organic” is a legal term: USDA sets the rules',
          ],
        },
      },
      { say: 'Also: liability insurance and sales tax. A customer who gets sick is a real risk. Your state’s extension office can walk you through the rules.' },
      {
        solve: {
          title: 'Pricing a CSA share',
          prompt: 'A CSA box holds $24 of produce at market prices. The season is 18 weeks. You offer members 10% off for paying in full in advance. What is the price of a season share?',
          answer: 388.8,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Full price for the season: $24 × 18 weeks.',
            '$432 at full price. Take 10% off: multiply by 0.90.',
          ],
          solution: 'Full value = $24 × 18 = $432. With 10% off: $432 × 0.90 = $388.80 for the season share.',
          after: 'The members’ cash comes in spring, before the work. That is the big gain of a CSA, and the big promise you have made.',
        },
      },
      {
        check: {
          ask: 'What is the main extra risk a CSA farmer takes on that a farmers-market vendor does not?',
          replies: [
            'None: it is the same',
            'Members have paid in advance, so a crop failure hits a promise already sold',
            'Selling to people who don’t pay',
            'Having no price set',
          ],
          right: 1,
          why: 'The money comes first; the weekly boxes are owed all season. Members agree to share some risk, but a July hailstorm still leaves boxes to fill and members to keep. Plan diverse crops and a reserve.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how is pricing for a direct sale different from selling a commodity, and what makes a brand?',
          look: ['cost', 'margin', 'brand', 'trust'],
          model: 'A commodity farmer takes the market price. A direct seller sets the price from his cost plus a margin he chooses, and can earn more when customers trust his name. A brand is the promise and the story customers expect every time they see it.',
        },
      },
      { say: 'That’s AGBU 302: read the market, hedge what you must, plan the sale, and where you can, sell direct. Put it all together in the plan you write.' },
    ],
    recap: [
      'Direct channels: markets, stands, CSAs, restaurants, grocers and online. Each trades your time for control of the price. Count the costs of selling.',
      'Markup is profit over cost and margin is profit over price. For a margin m, price = cost ÷ (1 − m). Include your own labor in the cost.',
      'A brand is a promise kept and a true story. Food selling has rules that vary by state: licenses, inspection, labels, and what “organic” may mean.',
    ],
    words: [
      { term: 'direct sale', means: 'selling straight to the customer instead of to a commodity buyer' },
      { term: 'CSA', means: 'community supported agriculture: members pay ahead for a season of a farm’s shares' },
      { term: 'markup', means: 'profit as a share of cost' },
      { term: 'margin', means: 'profit as a share of price' },
      { term: 'brand', means: 'what customers expect when they see your name, built by a promise kept' },
      { term: 'cottage food law', means: 'a state law that lets people sell some home-made foods without a full commercial kitchen' },
    ],
    homework: {
      deed: 'Price one product you could sell and check your state’s rules',
      how: 'Choose a product (eggs, jam, vegetables, honey). List every cost per unit, including your time. Price it for a 35% margin using price = cost ÷ 0.65. Then look up your state’s rules for selling it directly and write the first license or permit you would need.',
      link: 'https://www.ams.usda.gov/local-food-directories',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agbu302-5',
    title: 'Basis history and the storage decision',
    minutes: 13,
    goals: [
      'Build a basis forecast from several years of the same buyer’s history',
      'Work out what storing grain costs and what waiting can earn',
      'Say why a storage gain is only safe once it is locked in',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the words. Now we use them on harder numbers, the way a merchandiser does. Today: basis history, and whether to store.',
        board: {
          title: 'Lesson 5: Basis History and Storage',
          lines: [
            'A basis table and its average',
            'Harvest basis against spring basis',
            'What storing grain costs',
            'When the carry pays you to wait',
          ],
        },
      },
      { say: 'Compare like with like: same buyer, same week of the year, same futures month. One basis a year makes a table. Last year alone is only a guess.' },
      {
        say: 'Here is a table for one elevator, five years of harvest basis and five years of spring basis. The numbers are made up.',
        board: {
          title: 'One elevator, five years (cents)',
          lines: [
            'Harvest basis: −32, −28, −40, −25, −35',
            'Sum = −160, so average = −160 ÷ 5 = −32¢',
            'Spring basis: −12, −10, −18, −8, −12',
            'Average spring basis = −60 ÷ 5 = −12¢',
            'Usual gain, harvest to spring: 20¢',
          ],
        },
      },
      { say: 'Use it as unit 1 taught: expected cash = futures + expected basis. With December futures at $4.50 and a −32¢ average, expect about $4.18 at harvest.' },
      { say: 'If one year looks odd, find out why before you drop it. A closed plant or a flood can explain a basis that will not come back.' },
      {
        check: {
          ask: 'An elevator’s harvest basis the last three years was −30¢, −34¢ and −26¢. What is your best guess for this year?',
          replies: [
            '−26¢, the best of the three',
            '0¢, because basis is random',
            '−30¢, the average of the years you have',
            '−34¢, the worst of the three',
          ],
          right: 2,
          why: 'The average of the years you have, 90 ÷ 3 = 30 under, is the fairest guess. More years would be better. Picking the best or worst year just guesses a mood.',
        },
      },
      {
        solve: {
          title: 'Five-year average basis',
          prompt: 'Another elevator’s harvest basis, in cents, over five years: −30, −26, −38, −22, −34. How many cents under futures is the five-year average?',
          answer: 30,
          tolerance: 0.5,
          unit: 'cents under',
          accept: ['-30', '-30 cents', '-30¢', '30¢', '30 under', '30¢ under', '-0.30', '0.30'],
          hints: [
            'Add the five numbers, then divide by five.',
            '30 + 26 + 38 + 22 + 34 = 150. And 150 ÷ 5 = 30.',
          ],
          solution: 'Sum of the five = 150 cents under. 150 ÷ 5 = 30. The average harvest basis is −30¢, or 30 under.',
          after: 'Good. Ten years would be better still, and so would knowing why a year was odd.',
        },
      },
      { say: 'Now the other half of the question. Grain left in a bin is a bet, and the bet costs money every month. First, what the waiting costs.' },
      {
        say: 'Two costs people forget. Interest is real even on money you own, because you could have paid down a loan. And space has a price, even a bin you own.',
        board: {
          title: 'What storing costs (made-up)',
          lines: [
            'Interest = price × rate × months ÷ 12',
            '$4.20 × 6% × 9 ÷ 12 = about 19¢',
            'Storage: 2¢ a month × 9 months = 18¢',
            'Interest plus storage: 19 + 18 = 37¢ a bushel',
          ],
        },
      },
      {
        solve: {
          title: 'Interest on stored corn',
          prompt: 'Corn is worth $4.00 a bushel at harvest. You store it 6 months at 6% a year. What is the interest cost per bushel?',
          answer: 0.12,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          accept: ['12', '12¢', '12 cents'],
          hints: [
            'Interest = price × rate × months ÷ 12.',
            '4.00 × 0.06 × 6 ÷ 12 = 0.12.',
          ],
          solution: '$4.00 × 0.06 = $0.24 for a full year. Six months is half a year: $0.24 × 6 ÷ 12 = $0.12, or 12¢ a bushel.',
          after: 'That is the cost of waiting on money alone. Add the bin and you have the price of patience.',
        },
      },
      {
        say: 'Now what waiting can earn. Compare the cash price you would get at harvest with the cash price you expect next July. Both are futures plus basis.',
        board: {
          title: 'Sell at harvest, or store to July?',
          lines: [
            'Harvest: Dec futures 4.50 − 0.30 basis = $4.20',
            'July: July futures 4.80 − 0.10 basis = $4.70',
            'Gain from waiting: 4.70 − 4.20 = 50¢',
            'Cost of waiting: 37¢',
            'Net gain from storing: 13¢ a bushel',
          ],
        },
      },
      {
        solve: {
          title: 'Net gain from storing',
          prompt: 'Cash at harvest is $4.10. You expect $4.55 next summer. Interest is 11¢ and storage is 18¢ a bushel. What is the net gain from storing?',
          answer: 0.16,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          accept: ['16', '16¢', '16 cents'],
          hints: [
            'Gain from waiting = later cash price − cash price now.',
            '4.55 − 4.10 = 0.45. Then take away 0.11 + 0.18 = 0.29.',
          ],
          solution: 'Gain from waiting = 4.55 − 4.10 = 45¢. Costs = 11 + 18 = 29¢. Net = 45 − 29 = 16¢ a bushel.',
          after: 'Sixteen cents on 50,000 bushels is $8,000. That is why people run this sum every year.',
        },
      },
      {
        lab: {
          title: 'Finding the carry at the board',
          at: 1,
          intro: 'Come over to the price board. It shows two futures months. Let us find what the market pays to wait.',
          steps: [
            {
              do: 'Read the December price',
              see: 'December corn futures show $4.50. This is the price for grain delivered at harvest time.',
            },
            {
              do: 'Read the July price',
              see: 'July corn futures show $4.80. This is the price for grain delivered next summer.',
            },
            {
              do: 'Work out the carry',
              ask: 'How much does the market pay for waiting from December to July?',
              replies: ['30¢', '10¢', '$4.80'],
              right: 0,
              why: '4.80 − 4.50 = 0.30. That gap between months is the carry. It is what the futures market pays you to store.',
            },
            {
              do: 'Add what basis does',
              ask: 'Basis improves from −30¢ at harvest to −10¢ in July. What does basis add to your cash price?',
              replies: ['20¢', '40¢', 'Nothing'],
              right: 0,
              why: 'Cash is futures plus basis. Basis going from −30 to −10 adds 20¢. Carry of 30¢ plus basis gain of 20¢ is the 50¢ you saw on the board.',
            },
          ],
          record: 'In your own words: why do the carry and the basis gain both belong in a storage sum?',
          after: 'Two sources of gain, two numbers to forecast. That is the whole storage decision.',
        },
      },
      { say: 'Here is the catch. That 13¢ is only a forecast. If prices fall while the corn sits, the gain can vanish. Waiting unpriced means owning the price risk.' },
      { say: 'To lock the carry, sell July futures against the corn, or sign a forward contract for summer delivery. Then the gain becomes a number, not a hope.' },
      {
        check: {
          ask: 'A farmer stores corn for July with nothing sold, and prices fall 40¢. Which statement is true?',
          replies: [
            'The carry still pays him, because it is built into futures',
            'He loses on the flat price and may lose more than the carry earned',
            'Basis cannot move in his favor any more',
            'He is protected, because he owns the grain',
          ],
          right: 1,
          why: 'Owning grain means owning its price. A 40¢ fall can wipe out a 13¢ storage gain. Only selling the price, by futures or contract, locks the carry.',
        },
      },
      {
        say: 'Three mistakes to look for in your own sums: forgetting the basis, leaving out interest, and treating your own bin as free.',
        board: {
          title: 'Checking a storage sum',
          lines: [
            '1. Cash then − cash now, not just the spread',
            '2. Interest on the grain’s value, every month',
            '3. Count the bin: upkeep, shrink, handling',
            '4. Locked in, or still a bet?',
          ],
        },
      },
      {
        check: {
          ask: 'December to July futures spread is only 5¢. Your costs of storing are 30¢. What does that suggest?',
          replies: [
            'Store anyway: the spread always pays',
            'Wait for the spread to fall to zero',
            'Basis would have to gain at least 25¢ to break even, which is unlikely',
            'Buy more corn to store',
          ],
          right: 2,
          why: 'A small spread pays little. You need the rest, 25¢ here, from basis gain. When the market pays little to wait, selling at harvest is often the better plan.',
        },
      },
      {
        note: {
          prompt: 'Write your own rule for deciding whether to store, using the carry, the basis gain and your costs.',
          example: 'I store only if the carry plus the expected basis gain beats interest plus storage by at least 10¢, and I lock it in the same day.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put the hedge on paper: contracts, margin, and what happens when a hedge does not go to plan.' },
    ],
    recap: [
      'Average the same buyer’s basis over several years, at the same time of year, to forecast it. One year is only a guess.',
      'Storing earns the carry plus the basis gain, and costs interest plus storage. Net gain = cash later − cash now − costs.',
      'A storage gain is a forecast until it is locked in with futures or a forward contract. Unlocked, you own the price risk too.',
    ],
    words: [
      { term: 'carry', means: 'the price gap between a nearby futures month and a later one: what the market pays to store' },
      { term: 'basis table', means: 'a list of one buyer’s basis at the same time each year, used to forecast it' },
      { term: 'interest cost', means: 'what the money tied up in stored grain could have earned or saved' },
      { term: 'flat price', means: 'the futures price level itself, as against the basis' },
      { term: 'deferred delivery', means: 'grain to be delivered in a later month than today’s' },
    ],
    homework: {
      deed: 'Work out a real storage sum for one crop from live prices',
      how: '1) Find today’s nearby futures and one later futures month for corn or soybeans on a free quote page. 2) Find a local elevator’s cash bid for harvest and its deferred bid (many post both). 3) In a spreadsheet, work out each basis and the carry. 4) Use 6% interest and 2¢ a month storage to find the net gain of storing. 5) Write one line: store or sell, and why.',
      link: 'https://www.cmegroup.com/markets/agriculture.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agbu302-6',
    title: 'Futures and puts: sizing, margin and surprises',
    minutes: 14,
    goals: [
      'Size a hedge in whole contracts and compute its net price',
      'Work out the cash a hedge can demand in margin calls',
      'Compare put floors at different strikes',
    ],
    steps: [
      {
        say: 'Lesson 2 showed a hedge that worked perfectly. Real ones are messier. Today we size a hedge, price its surprises, and compare puts.',
        board: {
          title: 'Lesson 6: Hedge Practice',
          lines: [
            'How many contracts?',
            'When basis surprises you',
            'Margin: the cash a hedge can cost',
            'Puts at three strikes',
          ],
        },
      },
      { say: 'Start with size. A contract is 5,000 bushels, so you can only hedge in 5,000s. Work from the crop you expect, then hedge less than all of it.' },
      {
        say: 'Why less? Yields can fall. A drought cuts your crop and lifts the price. Sell more than you grew, and you are short grain in a rising market.',
        board: {
          title: 'Sizing a hedge',
          lines: [
            '600 acres × 180 bushels = 108,000 bushels',
            'Hedge no more than 40%: 43,200 bushels',
            '43,200 ÷ 5,000 = 8.64 contracts',
            'Round down: 8 contracts = 40,000 bushels',
          ],
        },
      },
      { say: 'Work in bushels first, then contracts. The bushels left unhedged are your open price risk, so write that number down.' },
      {
        check: {
          ask: 'A farm expects 72,000 bushels and will hedge at most half. How many corn contracts?',
          replies: ['6', '7', '8', '14'],
          right: 1,
          why: 'Half of 72,000 is 36,000. Divided by 5,000 that is 7.2, and you round down to 7 contracts. Eight would be more than half the crop.',
        },
      },
      { say: 'You can add a contract later if the price improves. You cannot take back a trade after the market has moved against it.' },
      {
        say: 'Now a surprise. Basis is the part a futures hedge does not lock. Watch what happens when it comes in weaker than the plan.',
        board: {
          title: 'A hedge with a basis surprise',
          lines: [
            'April: sell Dec futures at $4.60',
            'Expected basis −$0.30, so the target is $4.30',
            'Oct: futures $4.10, cash $3.65 (basis −$0.45)',
            'Futures gain: 4.60 − 4.10 = +$0.50',
            'Net = 3.65 + 0.50 = $4.15, not $4.30',
          ],
        },
      },
      {
        solve: {
          title: 'The net price after a surprise',
          prompt: 'You sold December futures at $4.40. Harvest comes: futures $4.00, and your cash price is $3.55. What is your net price?',
          answer: 3.95,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Futures gain = the price you sold at − the price you bought back at.',
            'Gain = 4.40 − 4.00 = 0.40. Net = cash price + gain.',
          ],
          solution: 'Futures gain = 4.40 − 4.00 = $0.40. Net price = cash 3.55 + gain 0.40 = $3.95 a bushel.',
          after: 'Notice the price you locked was futures only. The basis you took on harvest day.',
        },
      },
      { say: 'The cure is not to avoid hedging. Use a good basis forecast from your table, and accept that a hedge removes flat-price risk, not all risk.' },
      {
        say: 'Margin. When futures rise, your short position loses money each day and the broker takes it from your account. Your grain gains, but not in cash.',
        board: {
          title: 'Margin, in cash',
          lines: [
            'Short 8 contracts = 40,000 bushels',
            'Futures rise 40¢ against you',
            '40,000 × 0.40 = $16,000 owed to the account',
            'Your grain is worth $16,000 more, but unsold',
          ],
        },
      },
      {
        solve: {
          title: 'A margin call',
          prompt: 'You are short 6 corn futures contracts. Futures rise 30¢. How many dollars must you add to your account?',
          answer: 9000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$9,000', '9,000'],
          hints: [
            'Six contracts of 5,000 bushels is how many bushels?',
            '30,000 bushels × $0.30 = $9,000.',
          ],
          solution: '6 × 5,000 = 30,000 bushels. A 30¢ rise costs 30,000 × 0.30 = $9,000, paid into the account as margin.',
          after: 'Plan your cash for it before you hedge. Many farms arrange a credit line for exactly this.',
        },
      },
      { say: 'The deposit per contract is set by the exchange and your broker, and it changes with the market. Ask for today’s number.' },
      {
        explain: {
          ask: 'Explain in your own words why a farmer hedges only part of the expected crop, and what danger he avoids.',
          look: ['yield', 'drought', 'short', 'price', 'margin'],
          model: 'Yield is not certain. If a drought cuts the crop, he may not have the bushels he sold on paper, and a drought also lifts prices, so the hedge loses money while he has less grain to sell. Hedging part of the crop keeps that danger small.',
        },
      },
      { pause: PAUSE },
      { say: 'Options on futures expire a few weeks before the futures month itself, so check the date before you rely on a put to cover a sale.' },
      {
        say: 'Last, puts. A put costs a premium, but it has no margin calls. Higher strikes give a higher floor, and cost more. Let us compare three.',
        board: {
          title: 'Three puts (Dec futures $4.60, basis −$0.30)',
          lines: [
            'Strike 4.40, premium 0.12: floor 4.40 − 0.12 − 0.30 = 3.98',
            'Strike 4.60, premium 0.22: floor 4.60 − 0.22 − 0.30 = 4.08',
            'Strike 4.80, premium 0.33: floor 4.80 − 0.33 − 0.30 = 4.17',
            'Floor = strike − premium + basis (basis is negative)',
          ],
        },
      },
      {
        solve: {
          title: 'A put’s floor',
          prompt: 'You buy a put with a $4.20 strike for a $0.18 premium. Your expected basis is −$0.35. What is your lowest net cash price?',
          answer: 3.67,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Floor = strike − premium + expected basis.',
            '4.20 − 0.18 − 0.35 = 3.67.',
          ],
          solution: 'Floor = strike − premium + basis = 4.20 − 0.18 − 0.35 = $3.67. If prices end higher, you do better than that.',
          after: 'That is the worst case on the plan, not a promise. Basis still has to come in as forecast.',
        },
      },
      {
        check: {
          ask: 'You bought the $4.60 put for $0.22 and your basis is −$0.30. Futures at harvest are $5.20, and the put expires worthless. What is your net price?',
          replies: ['$4.08', '$4.68', '$4.90', '$5.20'],
          right: 1,
          why: 'Cash = 5.20 − 0.30 = 4.90. Take off the premium you paid: 4.90 − 0.22 = $4.68. The put kept the upside but its price is gone either way.',
        },
      },
      {
        check: {
          ask: 'Which statement is true of futures hedges and bought puts?',
          replies: [
            'Both can send margin calls',
            'Only a put leaves you cash to find for margin calls',
            'A futures hedge can send margin calls, but a bought put cannot',
            'Neither one ever costs cash before harvest',
          ],
          right: 2,
          why: 'Futures settle in cash every day, so a rising market means margin calls. A bought put’s cost is the premium, paid at the start. The most you can lose on the put is that premium.',
        },
      },
      { say: 'Next time: plans and contracts, with the fine print where the money hides.' },
    ],
    recap: [
      'Hedge in whole 5,000-bushel contracts, rounded down, and never all of the expected crop: yield can fall.',
      'A futures hedge locks futures, not basis. Net price = cash price + futures gain (or − loss). Forecast basis from your table.',
      'Rising futures cost a short hedger cash each day. A bought put has no margin calls: its floor = strike − premium + basis.',
    ],
    words: [
      { term: 'hedge ratio', means: 'the share of the expected crop that is hedged' },
      { term: 'initial margin', means: 'the cash deposit a broker asks for when a futures position is opened' },
      { term: 'maintenance margin', means: 'the lowest the account may fall before the broker calls for more cash' },
      { term: 'settlement price', means: 'the official end-of-day price used to credit or charge a futures account' },
      { term: 'at the money', means: 'an option whose strike price is about the same as the futures price' },
    ],
    homework: {
      deed: 'Run a paper hedge in a spreadsheet through three price scenarios',
      how: '1) In Google Sheets or Excel, set up a farm of 40,000 bushels of corn with 5,000-bushel contracts. 2) Pick today’s December futures price and an expected basis. 3) Hedge 3 contracts on paper. 4) Make three rows for harvest futures: 50¢ lower, unchanged, 50¢ higher, each with a basis surprise of ±10¢. 5) Work out net price and the margin cash needed in the worst row. Paper only: no real trade.',
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agbu302-7',
    title: 'Plans, averages and contract fine print',
    minutes: 13,
    goals: [
      'Work out the average price and margin of a plan sold in pieces',
      'Read a grain contract’s shrink and discount terms and price them',
      'Spot the danger of selling more than you may grow',
    ],
    steps: [
      {
        say: 'Today the plan and the contract meet the real world. A good plan has a number at the end of it. A good contract has no surprise in it.',
        board: {
          title: 'Lesson 7: Plans and Fine Print',
          lines: [
            'A plan’s average price and margin',
            'Moisture shrink and drying',
            'What can go wrong with oversold bushels',
            'The clauses to read before you sign',
          ],
        },
      },
      { say: 'A farm expects 120,000 bushels, breakeven $3.90. Unit 1 said to sell in pieces. Here is that plan after the year is over, every sale logged.' },
      {
        say: 'Add up what each piece brought, then divide by all the bushels. The average has to be weighted: a big sale counts more than a small one.',
        board: {
          title: 'A plan, after the year',
          lines: [
            '24,000 bushels at $4.60 = $110,400',
            '36,000 bushels at $4.40 = $158,400',
            '30,000 bushels at $4.10 = $123,000',
            '30,000 bushels at $3.95 = $118,500',
            'Total $510,300 ÷ 120,000 = about $4.25',
          ],
        },
      },
      {
        solve: {
          title: 'Weighted average price',
          prompt: 'A farm sold 10,000 bushels at $4.80, 20,000 at $4.50 and 20,000 at $4.20. What is its average price per bushel?',
          answer: 4.44,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Multiply each sale by its price, then add them up.',
            '48,000 + 90,000 + 84,000 = 222,000, divided by 50,000 bushels.',
          ],
          solution: 'Revenue = 48,000 + 90,000 + 84,000 = $222,000. Bushels = 50,000. Average = 222,000 ÷ 50,000 = $4.44.',
          after: 'The plain average of the three prices would be $4.50, which is wrong. Always weight.',
        },
      },
      {
        solve: {
          title: 'Margin over breakeven',
          prompt: 'The plan on the board sold all 120,000 bushels for $510,300. The farm’s breakeven is $3.90 a bushel. How many dollars did it make above breakeven?',
          answer: 42300,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$42,300', '42,300'],
          hints: [
            'What would 120,000 bushels cost at the breakeven price?',
            '120,000 × 3.90 = 468,000. Then 510,300 − 468,000.',
          ],
          solution: 'Cost at breakeven = 120,000 × 3.90 = $468,000. Revenue 510,300 − 468,000 = $42,300 above breakeven.',
          after: 'That $42,300 is what the plan was for. Without a breakeven, you cannot say if a price was good.',
        },
      },
      { say: 'A plan only looks good next to something. Two honest yardsticks: your breakeven, and the price anyone could have had at harvest.' },
      { say: 'Now the contract. Elevators buy at a base moisture. Wet corn costs them to dry and shrinks as it dries. Their discount schedule says how much.' },
      {
        say: 'Schedules differ. Here is a made-up one so you can practice the arithmetic. Your elevator’s numbers will be on its own sheet.',
        board: {
          title: 'Moisture (corn, made-up schedule)',
          lines: [
            'Base moisture 15%. Delivered at 18%: 3 points over',
            'Shrink: 1.2% of the bushels for each point',
            '3 × 1.2% = 3.6%, so you are paid for 96.4%',
            'Drying charge: 4¢ a point per bushel = 12¢',
            '10,000 bushels in: 9,640 paid, less $1,200 drying',
          ],
        },
      },
      {
        solve: {
          title: 'Paid bushels after shrink',
          prompt: 'You deliver 20,000 bushels at 17% moisture. Base is 15%, and shrink is 1.2% for each point over. How many bushels are you paid for?',
          answer: 19520,
          tolerance: 1,
          unit: 'bushels',
          accept: ['19,520'],
          hints: [
            'Two points over base. Shrink is 1.2% a point.',
            '2 × 1.2% = 2.4%. And 20,000 × 0.976.',
          ],
          solution: 'Points over = 17 − 15 = 2. Shrink = 2 × 1.2% = 2.4%. Paid bushels = 20,000 × (1 − 0.024) = 19,520.',
          after: 'Wet corn is not only drying money. It is bushels you never get paid for.',
        },
      },
      { say: 'Light corn can be discounted too, and soybeans have their own moisture base, commonly 13%. Always ask for the whole schedule.' },
      {
        check: {
          ask: 'Two elevators bid $4.40. One has a harsh discount schedule, the other a mild one. Your corn is wet. Which compares them fairly?',
          replies: [
            'The one with the higher posted bid',
            'The nearer elevator, always',
            'The one that nets you more after shrink, drying and freight',
            'The one that pays first',
          ],
          right: 2,
          why: 'A bid is only the starting number. What you net after shrink, discounts and hauling is what the farm keeps. Compare the net, as in lesson 1.',
        },
      },
      {
        say: 'Now the danger. A forward contract promises bushels. If the crop falls short and you promised too many, the market can make you pay.',
        board: {
          title: 'Oversold',
          lines: [
            'Sold forward: 90,000 bushels at $4.40',
            'Drought: only 70,000 bushels grown',
            'Short 20,000 bushels. Prices have risen 60¢',
            'Buyout cost: 20,000 × $0.60 = $12,000',
          ],
        },
      },
      {
        check: {
          ask: 'A farm sold 50,000 bushels forward and grew only 38,000. The market is 50¢ higher than the contract price. About what does the shortfall cost?',
          replies: ['$600', '$6,000', '$19,000', '$25,000'],
          right: 1,
          why: 'Short 12,000 bushels, and 12,000 × 0.50 = $6,000. That is the buyer’s loss, usually charged to you. Crop insurance and a sale cap, like 50% before harvest, protect you from it.',
        },
      },
      { say: 'So sell only part of the crop before it is made, often half or less, and ask an insurance agent about covering yield. Lesson 11 returns to this.' },
      {
        say: 'So before you sign, read these. A short list, and each one has cost someone money.',
        board: {
          title: 'Read before you sign',
          lines: [
            'Quantity: exact, or plus or minus a few percent?',
            'Delivery window: dates, and what a late load costs',
            'Discounts: moisture, test weight, damage',
            'Payment: when, and how the price is finally set',
            'Default: what you owe if you cannot deliver',
          ],
        },
      },
      { say: 'A contract is a legal paper. If a clause is unclear, ask the buyer to explain it in writing, and for a big one ask a lawyer.' },
      {
        note: {
          prompt: 'Write one rule of your own for a marketing plan, in the form: if this happens, then I will do that.',
          example: 'If the cash price reaches my target but I have already sold half the expected crop, then I will sell no more before harvest.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: selling direct. Pricing a product that has no exchange behind it, and finding out if a stall makes money.' },
    ],
    recap: [
      'A plan’s average price is weighted: total revenue divided by total bushels. Margin over breakeven = (average − breakeven) × bushels.',
      'Shrink and drying take bushels and money. Compare elevators by what you net after discounts, drying and freight, not by the bid.',
      'A forward contract is a promise to deliver. Selling more than you may grow can force a buyout. Read quantity, delivery, discounts, payment, default.',
    ],
    words: [
      { term: 'weighted average', means: 'an average where each part counts by its size, such as bushels sold at each price' },
      { term: 'shrink', means: 'the weight lost when wet grain is dried, which a buyer takes out of the bushels paid' },
      { term: 'discount schedule', means: 'a buyer’s table of price cuts for moisture, test weight and damage' },
      { term: 'oversold', means: 'having contracted to deliver more than you end up with' },
      { term: 'buyout', means: 'paying a buyer the market difference when you cannot deliver on a contract' },
    ],
    homework: {
      deed: 'Get a real discount schedule and price a wet load with it',
      how: '1) Find a local elevator’s discount schedule for corn or soybeans: on its website, or by phone or email (ask for the moisture, test weight and damage tables). 2) Save or copy it. 3) Work out what 10,000 bushels at 19% moisture, 55 lb test weight would net at a $4.20 cash price. 4) Write the three clauses of a contract you would read twice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agbu302-8',
    title: 'Direct sales: cost, price and break-even',
    minutes: 13,
    goals: [
      'Work out the full cost of one unit, including labor and a stall fee',
      'Set a price for a target margin and find the break-even volume',
      'Compare retail and wholesale margins on the same product',
    ],
    steps: [
      {
        say: 'A commodity has a price handed to you. In a direct sale you choose it, and a good price starts with knowing your cost. Our example: eggs.',
        board: {
          title: 'Lesson 8: Pricing a Direct Sale',
          lines: [
            'The full cost of one unit',
            'A price for the margin you want',
            'Break-even volume at a stall',
            'Retail against wholesale',
          ],
        },
      },
      { say: 'Say you keep sixty hens and sell eggs at a market. Eggs have state rules we cover in lesson 12. For now, only the money. Every figure is made up.' },
      {
        say: 'Start with the costs that rise with each dozen: the feed, the carton and label, supplies, and your time. Your time counts. It is real work.',
        board: {
          title: 'Cost of a dozen eggs (made-up)',
          lines: [
            'Feed: $1.60',
            'Carton and label: $0.25. Supplies and vet: $0.15',
            'Your time: 6 minutes at $15 an hour = $1.50',
            'Cost that rises with each dozen: $3.50',
            'Stall fee $30 ÷ 25 dozen sold = $1.20',
          ],
        },
      },
      {
        solve: {
          title: 'Full cost of a dozen',
          prompt: 'A dozen costs $3.50 to produce, and the day’s stall fee of $30 is shared over 25 dozen sold. What is the full cost of one dozen sold at the stall?',
          answer: 4.7,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['4.70', '$4.70'],
          hints: [
            'Share the stall fee: 30 ÷ 25 = 1.20.',
            'Then 3.50 + 1.20 = 4.70.',
          ],
          solution: 'Stall fee per dozen = 30 ÷ 25 = $1.20. Full cost = 3.50 + 1.20 = $4.70 a dozen.',
          after: 'Notice: sell only 10 dozen and the fee share is $3.00. Volume changes the cost.',
        },
      },
      { say: 'Your time is the cost people drop first. Leave it out and you are working for free, and calling it profit.' },
      { say: 'Now price it. Lesson 4 gave you the rule. If you want a margin as a share of price, divide the cost by one minus that share.' },
      {
        say: 'A 35% margin means the cost is 65% of the price. So price = cost ÷ 0.65.',
        board: {
          title: 'Price for a margin',
          lines: [
            'Price = cost ÷ (1 − margin)',
            'Full cost $4.70, margin 35%',
            '4.70 ÷ 0.65 = $7.23, which you round to $7.25',
            'Check: (7.25 − 4.70) ÷ 7.25 = 35%',
          ],
        },
      },
      {
        solve: {
          title: 'Price for a target margin',
          prompt: 'A product has a full cost of $6.00. You want a 40% margin on the price. What price do you charge?',
          answer: 10,
          tolerance: 0.05,
          unit: 'dollars',
          accept: ['$10', '10.00', '$10.00'],
          hints: [
            'If the margin is 40% of the price, the cost is 60% of it.',
            'Price = 6.00 ÷ 0.60.',
          ],
          solution: 'Cost is 60% of the price. Price = 6.00 ÷ 0.60 = $10.00. Check: (10 − 6) ÷ 10 = 40%.',
          after: 'Not 6.00 × 1.40. That is a markup, and it would give $8.40 and a 29% margin.',
        },
      },
      { say: 'Round up to a clean price, never down, then recompute the margin. A price of $7.25 reads better than $7.23.' },
      {
        say: 'A stall has a fixed cost, the fee, and a profit on each unit after the costs that rise with volume. Find how many you must sell just to pay the fee.',
        board: {
          title: 'Break-even volume',
          lines: [
            'Price $7.25. Cost that rises with volume $3.50',
            'Each dozen leaves 7.25 − 3.50 = $3.75',
            'Stall fee $30 ÷ $3.75 = 8 dozen',
            'The 9th dozen is where the profit begins',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even at the stall',
          prompt: 'A stall costs $60 for the day. Each unit sells for $9 and costs $5 to make. How many units must you sell to cover the fee?',
          answer: 15,
          unit: 'units',
          hints: [
            'Each unit leaves 9 − 5 dollars toward the fee.',
            '60 ÷ 4 = 15.',
          ],
          solution: 'Each unit leaves 9 − 5 = $4 toward the fee. Units to break even = 60 ÷ 4 = 15.',
          after: 'If you cannot honestly sell 15 on a slow day, that stall is a bad bet.',
        },
      },
      { say: 'Use a day you can believe in. Count a rainy Saturday, not your best one, and plan on the sales you expect, not the ones you hope for.' },
      {
        check: {
          ask: 'A café offers $5.00 a dozen, delivered, no stall. Your cost per dozen is $3.50. Which statement about the café’s margin is true?',
          replies: [
            'The café pays below cost',
            'The café margin is 30% before delivery costs',
            'The café margin is 50%',
            'The café price is higher than retail',
          ],
          right: 1,
          why: 'Wholesale margin = (5.00 − 3.50) ÷ 5.00 = 30%, before delivery. It is lower than retail, but it takes no stall time and is sold in bulk.',
        },
      },
      { say: 'Once a stall works, test the price. Raise it 10% for a month and watch whether sales fall by more than a tenth. That is your market talking.' },
      {
        say: 'Wholesale is not just a smaller margin. No stall fee, one buyer instead of twenty, a standing order, and less money per dozen. Know which you want.',
        board: {
          title: 'Retail against wholesale (eggs)',
          lines: [
            'Retail $7.25: full cost $4.70, margin 35%',
            'Wholesale $5.00: cost $3.50, margin 30%',
            'Wholesale: no fee, fixed orders, less per dozen',
            'Retail: more per dozen, but the stall time is yours',
          ],
        },
      },
      {
        check: {
          ask: 'A neighbor charges $5 a dozen, so you set your price at $5. Your full cost is $4.70. What is the mistake?',
          replies: [
            'You priced from a neighbor’s price, not your own cost',
            'A price below $7.25 is always wrong',
            'Margins do not matter at a stall',
            'None: copying a neighbor is safest',
          ],
          right: 0,
          why: 'A neighbor’s price is a clue, not a plan. At $5 you keep 30¢ a dozen, about 6%, before your own long hours. Price from your costs, then compare.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why selling at the same price as a neighbor can lose money, and what to do first.',
          look: ['cost', 'labor', 'fee', 'margin', 'price'],
          model: 'The neighbor may have lower costs, a different fee share or no labor counted. Copying the price skips my own costs, so I may sell at a loss without knowing. First I work out my full cost per unit, then my price from the margin I want.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 takes this to the real world: the licenses, the labels and the pitch to a buyer. Keep your price sheet. We will use it.' },
    ],
    recap: [
      'Full cost per unit = what rises with each unit (feed, packing, your time) + a share of fixed costs like a stall fee. Volume changes the share.',
      'Price = cost ÷ (1 − margin). A margin is a share of the price. A markup on cost gives a smaller margin.',
      'Break-even volume = fixed cost ÷ what each unit leaves after its own costs. Compare retail and wholesale margin before choosing.',
    ],
    words: [
      { term: 'full cost', means: 'all the costs of one unit: what rises with each unit plus a share of the fixed costs' },
      { term: 'fixed cost', means: 'a cost that does not change with how much you sell, such as a stall fee' },
      { term: 'break-even volume', means: 'how many units must be sold to cover the fixed costs' },
      { term: 'wholesale', means: 'selling in bulk to a business that will resell or use the product' },
      { term: 'retail', means: 'selling one unit at a time to the person who will use it' },
    ],
    homework: {
      deed: 'Cost and price one product you could sell, and test the price',
      how: '1) Pick a product you could really make or grow: baked goods, plant starts, herbs, eggs. 2) Make a sheet listing every cost per unit, including your time at a wage you choose. 3) Add a made-up stall fee and a volume. 4) Find a price for a 35% margin, and the break-even volume. 5) Look at the real prices of three similar items at a market or store and write one line comparing yours.',
      link: 'https://www.ams.usda.gov/local-food-directories/farmersmarkets',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agbu302-9',
    title: 'The merchandiser’s desk: a farmer’s call',
    minutes: 14,
    goals: [
      'Build a bid from futures and basis, and see how an elevator earns its margin',
      'Read a scale ticket and work out the bushels delivered',
      'Write a clear confirmation of a grain sale',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Today you sit at the desk of a grain merchandiser, take a farmer’s call, and send the paper that follows.',
        board: {
          title: 'Lesson 9: The Merchandiser’s Desk',
          lines: [
            'The morning bid sheet',
            'How the elevator earns a margin',
            'Hedging the bushels bought',
            'The scale ticket and the confirmation',
          ],
        },
      },
      { say: 'Meet Dana, a merchandiser at a river elevator. She buys grain from farmers and sells it to ethanol plants, mills and exporters.' },
      {
        say: 'Each morning she starts with futures, then adds her basis for each delivery month. That makes the bid sheet farmers see and hear.',
        board: {
          title: 'The morning bid sheet (made up)',
          lines: [
            'December corn futures: $4.50',
            'October delivery, basis −30¢: bid $4.20',
            'November delivery, basis −28¢: bid $4.22',
            'January delivery, basis −20¢: bid $4.30',
            'Bid = futures + basis',
          ],
        },
      },
      { say: 'Where does her basis come from? What the plant pays, the freight, how full her bins are, and what rivals bid. It is a business decision.' },
      {
        say: 'Here is why she can afford to buy at that basis. She has already lined up a buyer at a stronger one.',
        board: {
          title: 'How the elevator earns',
          lines: [
            'Buys from the farmer at basis −30¢',
            'Sells to the ethanol plant at basis −15¢',
            'Gross margin: 15¢ a bushel',
            'Handling, interest and shrink: about 8¢',
            'Left for the elevator: 7¢ a bushel',
          ],
        },
      },
      {
        solve: {
          title: 'What the elevator makes on a lot',
          prompt: 'Dana buys 10,000 bushels at a basis of −30¢ and sells them at −15¢ against the same futures. Her costs are 8¢ a bushel. What does the elevator make on the lot?',
          answer: 700,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$700'],
          hints: [
            'Gross margin = the selling basis − the buying basis, in cents.',
            '15¢ − 8¢ = 7¢ a bushel, and 10,000 × 0.07.',
          ],
          solution: 'Gross margin = −15 − (−30) = 15¢. Less costs of 8¢ = 7¢ a bushel. 10,000 × $0.07 = $700.',
          after: 'Seven cents looks small. Moving millions of bushels a season, it is the whole business.',
        },
      },
      { say: 'Now the call. Tom, a farmer, wants to sell 10,000 bushels for October. Dana quotes $4.20 and asks what the corn will test and when he can haul.' },
      { say: 'Tom’s sale leaves Dana long 10,000 bushels. If prices fall before she sells them to the plant, she loses. So she hedges the same day, with futures.' },
      {
        check: {
          ask: 'Dana buys 25,000 bushels from several farmers today. How many December futures contracts does she sell to hedge them?',
          replies: ['2', '5', '25', '50'],
          right: 1,
          why: 'A contract is 5,000 bushels, so 25,000 ÷ 5,000 = 5 contracts. When she sells the grain to the plant, she buys the futures back.',
        },
      },
      {
        explain: {
          ask: 'Explain how Dana makes money whether corn prices go up or down.',
          look: ['basis', 'hedge', 'futures', 'margin', 'cancel'],
          model: 'She buys grain from farmers at one basis and sells it at a stronger one, and she hedges with futures so that price moves cancel out. What is left is the basis difference less her costs.',
        },
      },
      {
        say: 'After the call comes the paper. A phone promise is not enough. Dana sends a written confirmation, so that nothing has to be remembered.',
        board: {
          title: 'A grain contract confirmation',
          lines: [
            'Seller, buyer, contract number, date',
            'Grain, grade, quantity: 10,000 bu No. 2 yellow corn',
            'Price: Dec futures + basis (−30¢) = $4.20',
            'Delivery: October 1 to 31, discount schedule attached',
            'Payment terms, and the way to reach Dana',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Dana’s bid sheet',
          at: 1,
          intro: 'Come over to the price board. It shows Dana’s bids today. Tom has asked what each delivery month pays.',
          steps: [
            {
              do: 'Read the bids',
              see: 'December futures are $4.50. October bids $4.20, November $4.22 and January $4.30. These are all against December futures.',
            },
            {
              do: 'Check a basis',
              ask: 'The January bid is $4.30 against $4.50 futures. What is its basis?',
              replies: ['−20¢', '+20¢', '−$4.30'],
              right: 0,
              why: '4.30 − 4.50 = −0.20. January’s basis is strongest, since buyers need grain more as the winter goes on.',
            },
            {
              do: 'Compare with storage',
              ask: 'Waiting from October to January gains 10¢ and costs Tom 13¢ in interest and storage. Should he wait?',
              replies: ['Yes: the bid is higher', 'No: he loses 3¢ a bushel by waiting'],
              right: 1,
              why: 'A higher bid is not a higher net. The gain of 10¢ less costs of 13¢ leaves him 3¢ worse off. Dana’s sheet is only half the sum.',
            },
          ],
          record: 'In your own words: what does Tom need to know besides Dana’s bid before he chooses a month?',
          after: 'Good. The best merchandisers help a farmer see the net, not only the bid.',
        },
      },
      {
        say: 'On the day, Tom hauls to the scale. The truck is weighed full, then empty. Corn is sold by the bushel, and a bushel of corn is 56 pounds.',
        board: {
          title: 'A scale ticket',
          lines: [
            'Truck loaded (gross): 79,800 lb',
            'Truck empty (tare): 28,000 lb',
            'Net: 51,800 lb ÷ 56 = 925 bushels',
            'A probe sample is tested for moisture and test weight',
            'The settlement adds every ticket and pays the price',
          ],
        },
      },
      {
        solve: {
          title: 'Bushels on a scale ticket',
          prompt: 'A truck weighs 77,400 lb loaded and 27,000 lb empty. A bushel of corn is 56 pounds. How many bushels were delivered?',
          answer: 900,
          tolerance: 0.5,
          unit: 'bushels',
          hints: [
            'Net weight = loaded weight − empty weight.',
            '77,400 − 27,000 = 50,400 pounds, and 50,400 ÷ 56.',
          ],
          solution: 'Net = 77,400 − 27,000 = 50,400 lb. Bushels = 50,400 ÷ 56 = 900.',
          after: 'Scales are inspected by the state. An honest scale and honest tickets are the trade’s oldest rule.',
        },
      },
      { say: 'Standards matter here. Never quote a price you will not stand behind. Keep notes of every call and copies of every paper. Paper settles disputes.' },
      { say: 'Also: a good merchandiser says the unwelcome thing early. If the plant is full or a bin is closed, a farmer who hears it today can plan around it.' },
      {
        check: {
          ask: 'Tom says Dana quoted $4.20 on the phone, and Dana’s notes say $4.10. What settles this best?',
          replies: [
            'Whoever remembers it best',
            'A dated written confirmation sent right after the call',
            'The higher number, always',
            'The next day’s bid sheet',
          ],
          right: 1,
          why: 'A written, dated confirmation is the record. That is why Dana sends it right after the call and keeps her call notes. Memory fades, paper does not.',
        },
      },
      {
        code: {
          title: 'Write the confirmation',
          kind: 'write',
          prompt: 'Write Dana’s email to Tom confirming the sale: 10,000 bushels of corn at $4.20, October delivery. Include the moisture discount schedule and a thank-you.',
          starter: 'Hi Tom, ok we have a deal. Dana',
          tests: [
            { name: 'A real email: 60–150 words', words: [60, 150] },
            { name: 'Gives the quantity: 10,000', uses: '10,000' },
            { name: 'Gives the price: $4.20', uses: '4\\.20' },
            { name: 'Names the delivery month: October', uses: 'October|Oct\\.' },
            { name: 'Mentions the discount schedule or moisture', uses: 'discount|moisture' },
            { name: 'Thanks him', uses: 'thank' , flags: 'i' },
          ],
          hints: [
            'Start with what was agreed: the grain, the quantity, the price.',
            'Then the delivery window, the discount schedule you attach, and when he is paid.',
          ],
          solution: 'Hi Tom,\n\nThank you for the call. This confirms our deal: you are selling me 10,000 bushels of No. 2 yellow corn at $4.20 a bushel, which is the December futures price plus a basis of 30 cents under.\n\nDelivery is October 1 to October 31 to our river elevator. Our discount schedule for moisture and test weight is attached, and you will be paid on the settlement after the last load.\n\nCall me with any questions.\n\nDana',
          review: 'Look for every number a dispute would turn on (quantity, grade, price, basis, delivery window, discounts, payment), plain words, and a polite close.',
          after: 'That is the email an elevator would be glad to have on file: every number a dispute would turn on, and a next step.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the market adviser, who reads the reports and tells a farm what its plan says to do.' },
    ],
    recap: [
      'An elevator’s bid is futures plus its basis. It earns the gap between the basis it buys at and the basis it sells at, less its costs.',
      'She hedges grain bought with futures, so price moves cancel and the basis margin is left. On a scale ticket, net pounds ÷ 56 gives corn bushels.',
      'A sale is confirmed in a dated writing with every number a dispute would turn on: quantity, grade, price, delivery, discounts and payment.',
    ],
    words: [
      { term: 'merchandiser', means: 'a grain buyer who buys from farmers and sells to processors and exporters' },
      { term: 'bid sheet', means: 'a buyer’s list of cash bids for each month of delivery' },
      { term: 'scale ticket', means: 'the record of a truck’s gross, empty and net weight at the scale' },
      { term: 'tare', means: 'the weight of the empty truck, taken off the loaded weight' },
      { term: 'settlement', means: 'the paper that adds up the tickets and shows what the farmer is paid' },
      { term: 'confirmation', means: 'a written statement of the terms of a sale, sent after the deal is made' },
    ],
    homework: {
      deed: 'Write a mock confirmation for a real elevator’s bid',
      how: '1) Find a local elevator’s cash bids for corn or soybeans online, or ask for them by phone. 2) Pick one delivery month. 3) Work out the basis against the futures month it uses. 4) Write the confirmation email you would send for a sale of 5,000 bushels: quantity, grade, price, basis, delivery window, discounts and payment. 5) Save it with the bid sheet you used.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agbu302-10',
    title: 'Market reports and the weekly note',
    minutes: 13,
    goals: [
      'Name the public reports that move grain prices and when they come out',
      'Work out stocks-to-use and check a plan target against today’s price',
      'Write a plain, honest weekly market note',
    ],
    steps: [
      {
        say: 'Today you sit in an adviser’s chair. The skill: read public reports and tell a farm, in plain words, what they mean for the plan it already has.',
        board: {
          title: 'Lesson 10: Reports and the Weekly Note',
          lines: [
            'The reports that move grain prices',
            'Stocks-to-use: one number for supply',
            'Reading a report against expectations',
            'Writing the weekly note',
          ],
        },
      },
      { say: 'Meet Maya, a marketing adviser at a farm cooperative. Each Friday she writes member farms a note on where the market stands and what each plan says.' },
      {
        say: 'Her sources are public and free. No secret information, just the habit of reading the same ones on the same schedule.',
        board: {
          title: 'Reports she reads',
          lines: [
            'WASDE (USDA): supply and demand, once a month',
            'Crop Progress (USDA): weekly, Mondays, in the season',
            'Acreage and Grain Stocks (USDA): late June, and quarterly',
            'Futures settlements and local bids: daily',
            'Her farms’ plans: what each one decided to do',
          ],
        },
      },
      { say: 'Crop Progress says how much is planted or harvested and how the crop is rated. Fast planting and good ratings suggest a big crop.' },
      { say: 'WASDE adds the whole picture: the crop, the use, and what is left over at the end of the year. That leftover is the number everyone watches.' },
      {
        say: 'Stocks-to-use turns the leftover into a share, so years of different size can be compared. A higher share usually goes with lower prices.',
        board: {
          title: 'Stocks-to-use (made-up)',
          lines: [
            'Ending stocks: grain left when the year ends',
            'Use: all the grain used in the year',
            'Stocks-to-use = ending stocks ÷ use',
            '1,800 ÷ 15,000 = 12%',
            'Higher usually means lower prices, lower means higher',
          ],
        },
      },
      {
        solve: {
          title: 'Stocks-to-use',
          prompt: 'A year’s ending stocks are 1,350 million bushels and total use is 13,500 million bushels. What is stocks-to-use, as a percent?',
          answer: 10,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['10%', '0.10', '0.1'],
          hints: [
            'Stocks-to-use = ending stocks ÷ use.',
            '1,350 ÷ 13,500 = 0.10.',
          ],
          solution: 'Stocks-to-use = 1,350 ÷ 13,500 = 0.10, or 10%.',
          after: 'Ten percent is a tighter year than twelve. That, all else equal, supports prices.',
        },
      },
      { say: 'Here is the subtle part. Prices already hold what traders expect. A report moves them by how it differs from the guesses, not by how it sounds.' },
      {
        check: {
          ask: 'Analysts expected ending stocks of 1,800 million bushels. USDA reports 1,900. What is the likely first reaction in futures?',
          replies: [
            'Lower: more grain than expected',
            'Higher: bigger numbers are always good news',
            'No move: reports never matter',
            'Higher, because stocks are over a billion',
          ],
          right: 0,
          why: 'More leftover grain than expected means more supply, which weighs on prices. What matters is the surprise, 100 million over, not the size of the number.',
        },
      },
      { say: 'A report day is a reason to look at the plan, not to throw it out. Maya does not chase a jump or run from a drop. She asks what the plan says.' },
      {
        say: 'Her Friday note has the same three parts every week, so clients know where to look.',
        board: {
          title: 'The weekly note',
          lines: [
            '1. What changed this week: two or three facts',
            '2. What it means, in plain words',
            '3. What each plan says to do now, with numbers',
            'No promises: nobody knows where prices will go',
            'Name the sources, and the time of the prices',
          ],
        },
      },
      {
        say: 'Part three is where the work is. Maya checks each farm’s next target against today’s cash price.',
        board: {
          title: 'Is the target close?',
          lines: [
            'Plan: sell the next 24,000 bu at $4.50 cash',
            'Dec futures $4.62, local basis −28¢',
            'Cash today: 4.62 − 0.28 = $4.34',
            'Gap to target: 4.50 − 4.34 = 16¢',
            'Note: “16¢ to go. No sale yet.”',
          ],
        },
      },
      {
        solve: {
          title: 'The gap to a target',
          prompt: 'A plan’s next target is $4.50 cash. December futures are $4.58 and the local basis is −$0.30. How many dollars below the target is today’s cash price?',
          answer: 0.22,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['22', '22¢', '22 cents'],
          hints: [
            'Today’s cash = futures + basis.',
            '4.58 − 0.30 = 4.28. Then 4.50 − 4.28.',
          ],
          solution: 'Cash today = 4.58 − 0.30 = $4.28. Gap = 4.50 − 4.28 = $0.22, or 22¢ below target.',
          after: 'The note should say that number plainly. The farm then knows what it is waiting for.',
        },
      },
      { say: 'A rule of the work: notes for your own or a practice farm are study. In the U.S., trading advice for pay can need registration. Check first.' },
      {
        check: {
          ask: 'Which sentence belongs in a professional weekly note?',
          replies: [
            'Corn will hit $5 by June, so hold everything.',
            'Trust me: sell it all today.',
            'Futures rose 8¢ this week; your plan’s next target is 16¢ away.',
            'Everyone is buying, so follow them.',
          ],
          right: 2,
          why: 'It states a fact, relates it to the plan with a number, and promises nothing. The others predict the future or ask for blind trust.',
        },
      },
      {
        code: {
          title: 'Write a weekly note',
          kind: 'write',
          prompt: 'Write a short weekly note for a practice farm: what changed, what it means, and what the plan says. Say it with numbers and promise nothing.',
          starter: 'Corn is going up. Sell now!',
          tests: [
            { name: 'A real note: 90–200 words', words: [90, 200] },
            { name: 'Three to five short paragraphs', paragraphs: [3, 5] },
            { name: 'Mentions the plan', uses: 'plan' , flags: 'i' },
            { name: 'Names the December futures price', uses: 'Dec' , flags: 'i' },
            { name: 'Has numbers in it', uses: '\\d' },
            { name: 'Makes no promises', lacks: 'guarantee|definitely|will hit|sure thing|for certain', flags: 'i' },
          ],
          hints: [
            'Open with one or two facts: a report, a price change, with numbers.',
            'Then say what it means, then what the plan says to do. Close with how you know.',
          ],
          solution: 'This week December corn futures rose 8 cents to $4.62 after Monday’s Crop Progress showed planting ahead of average.\n\nWhat it means: faster planting points to a bigger crop, which usually weighs on prices over time. Today’s move was small, and nobody knows what comes next.\n\nWhat the plan says: the next target is $4.50 cash for 24,000 bushels. Cash today is $4.34, so the gap is 16 cents and no sale is due. The plan’s hedge stays as it is.\n\nSources: USDA Crop Progress and Friday’s settlement prices. Next review is next Friday.',
          review: 'Look for facts with numbers, a plain meaning, the plan’s instruction with a gap, named sources, and no promises about where prices will go.',
          after: 'That is the shape of every good note. Same three parts, same schedule, nothing promised.',
        },
      },
      {
        note: {
          prompt: 'Write the three parts of a weekly note in your own words, and one thing you will never put in one.',
          example: 'What changed, what it means, what the plan says. I will never write that prices are certain to go anywhere.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the paperwork behind a hedge, and what a lender and an insurance agent want to see.' },
    ],
    recap: [
      'Read the same public reports on schedule: WASDE monthly, Crop Progress weekly, Acreage and Grain Stocks on set dates. Stocks-to-use = stocks ÷ use.',
      'A report moves prices by how it differs from what was expected. A report day is a reason to look at the plan, not to abandon it.',
      'A weekly note has three parts: what changed, what it means, and what each plan says to do with the gap to target. Name sources and promise nothing.',
    ],
    words: [
      { term: 'WASDE', means: 'the monthly USDA report on world and U.S. crop supply and demand' },
      { term: 'Crop Progress', means: 'the weekly USDA report on planting, harvest and crop condition' },
      { term: 'ending stocks', means: 'the grain left over when a marketing year ends' },
      { term: 'stocks-to-use', means: 'ending stocks divided by total use, a measure of how tight supply is' },
      { term: 'marketing adviser', means: 'a person who explains the market and a farm’s plan to the farm' },
    ],
    homework: {
      deed: 'Write a one-page weekly note from this week’s real reports',
      how: '1) Open the latest WASDE summary and the latest Crop Progress report. 2) Write down two facts from them with numbers. 3) Find today’s corn or soybean futures price and one local bid. 4) Write a note of three short parts: what changed, what it means, and what a practice plan’s target says. 5) Name your sources and the date, and promise nothing.',
      link: 'https://www.usda.gov/oce/commodity/wasde',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agbu302-11',
    title: 'The hedge account, the lender and insurance',
    minutes: 14,
    goals: [
      'Describe the papers and checks in opening a hedge account',
      'Work out the margin a lender will want a farm to be able to cover',
      'Work through a simplified revenue-insurance payment',
    ],
    steps: [
      {
        say: 'A plan on paper does nothing until three more things stand behind it: a hedge account, a lender’s trust, and insurance. Today we meet all three.',
        board: {
          title: 'Lesson 11: Account, Lender, Insurance',
          lines: [
            'Opening a hedge account with a broker',
            'Reading a daily account statement',
            'What a lender wants to see',
            'Revenue insurance in one example',
          ],
        },
      },
      { say: 'Priya farms 900 acres of corn and soybeans with her family. This spring she wants to hedge part of the crop, and needs an operating loan.' },
      { say: 'To hedge she needs a broker. Futures brokers register with the federal regulator, the CFTC, and belong to the NFA, the industry’s own watchdog.' },
      {
        say: 'Anyone can look a broker up on the NFA’s free BASIC database before signing a thing. Then comes the paperwork.',
        board: {
          title: 'Opening a hedge account',
          lines: [
            'Application: who owns the farm, what it grows, why it hedges',
            'Risk disclosure statement: read it, then sign it',
            'Margin: the deposit, and what happens if cash runs short',
            'Fees: a commission on each contract traded',
            'Orders: who may place them, and how they are confirmed',
          ],
        },
      },
      {
        say: 'Once she trades, a statement arrives daily: her positions, the settlement price, gains and losses, and cash. She reads it every day.',
        board: {
          title: 'A daily statement (made up)',
          lines: [
            'Position: short 8 December corn at $4.60',
            'Settlement today: $4.70, up 10¢ against her',
            'Change in value: −$4,000 (8 × 5,000 × 0.10)',
            'Cash balance falls from $16,000 to $12,000',
            'If cash falls below what is needed: a margin call',
          ],
        },
      },
      {
        solve: {
          title: 'A margin stress test',
          prompt: 'Priya is short 8 corn futures contracts. A drought lifts futures 80¢ against her. How many dollars of margin calls must she cover?',
          answer: 32000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$32,000', '32,000'],
          hints: [
            'Eight contracts of 5,000 bushels is how many bushels?',
            '40,000 bushels × $0.80.',
          ],
          solution: '8 × 5,000 = 40,000 bushels. 40,000 × $0.80 = $32,000 of margin calls.',
          after: 'A lender will ask this exact question: where does that $32,000 come from?',
        },
      },
      { say: 'Now the lender. Nell, a farm loan officer, wants records first. A marketing plan shows what a balance sheet cannot: how the farm means to be paid.' },
      {
        say: 'Many lenders also set aside a margin line, a credit line used only for margin calls. It is how a hedge stays a hedge, instead of a cash crisis.',
        board: {
          title: 'What a lender asks of a plan',
          lines: [
            'Expected bushels and breakeven for each crop',
            'How much is priced, at what, and by what tool',
            'Hedge size, and the cash or credit to cover margin',
            'Insurance on the crop',
            'A stress case: yield and price both 20% lower',
          ],
        },
      },
      {
        check: {
          ask: 'A farm applies for a loan and has hedged 8 contracts. Which document does the lender most need to see?',
          replies: [
            'A promise that prices will rise',
            'A plan showing the hedge and how a margin call would be paid',
            'The farm’s old photographs',
            'Nothing: hedges are the broker’s business',
          ],
          right: 1,
          why: 'A lender lends against cash flow. A hedge can draw cash in a rising market, so the plan must show how the margin would be met. Hope is not a source of cash.',
        },
      },
      {
        say: 'Third, insurance. Revenue protection pays when a farm’s revenue falls below a guarantee. An agent sells it; the government pays part of the premium.',
        board: {
          title: 'Revenue insurance, simplified',
          lines: [
            '500 acres × 180 bu history × 75% coverage = 67,500 bu',
            'Guarantee: 67,500 × $4.60 projected price = $310,500',
            'Bad year: 60,000 bu × $4.10 harvest price = $246,000',
            'Pays the gap: 310,500 − 246,000 = $64,500',
            'A real policy has more rules: ask an agent',
          ],
        },
      },
      { say: 'It pairs well with forward sales. If prices rise, the guarantee uses the higher harvest price, which helps pay to buy back bushels never grown.' },
      {
        solve: {
          title: 'An insurance payment',
          prompt: '300 acres, 170-bushel history, 70% coverage, projected price $4.50. The farm harvests 33,000 bushels, and the harvest price is $4.00 (lower than projected). What is the payment?',
          answer: 28650,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$28,650', '28,650'],
          hints: [
            'Guarantee bushels = 300 × 170 × 0.70. Then × the projected price.',
            '35,700 × 4.50 = 160,650. Revenue to count = 33,000 × 4.00.',
          ],
          solution: 'Guarantee = 300 × 170 × 0.70 = 35,700 bu × $4.50 = $160,650. Revenue = 33,000 × $4.00 = $132,000. Payment = 160,650 − 132,000 = $28,650.',
          after: 'Simplified, as the board said. Always ask an agent to run a policy’s real numbers.',
        },
      },
      {
        check: {
          ask: 'A farm sold 70% of its expected crop forward. A drought halves its yield and prices rise. Which tool covers the worst of it?',
          replies: [
            'More forward sales',
            'Revenue protection that counts the harvest price',
            'A bigger bin',
            'Waiting for the market to fall',
          ],
          right: 1,
          why: 'With the harvest price option, the guarantee rises as prices rise, so the policy helps pay for buying back bushels that were sold but never grown.',
        },
      },
      { say: 'Honesty is the rule here. Records must be true. If cash is short for a margin call, tell your lender early. Surprises end loans.' },
      { say: 'And read before you sign. A policy and an account agreement are contracts. Ask what each fee, deadline and exclusion means, in writing if you can.' },
      {
        note: {
          prompt: 'In three sentences, tell a lender how much of your crop is priced and how you would cover a margin call.',
          example: 'About 40% of the expected crop is hedged with 8 contracts. An 80¢ rise would need $32,000. I will cover it from a $40,000 margin line and cash on hand.',
        },
      },
      { pause: PAUSE },
      { say: 'Insurance has deadlines: in many places a spring crop must be insured by mid-March, so ask an agent early. Next time: selling direct, and its rules.' },
    ],
    recap: [
      'A hedge account needs a registered broker (check NFA’s BASIC), a signed risk disclosure and a cash plan for margin. Read every daily statement.',
      'A lender wants a plan showing how much is priced, the hedge size, and how a margin call would be paid. Stress-test yield and price together.',
      'Revenue protection pays when revenue falls below a guarantee, and its harvest price option follows rising prices. Ask an agent for the real numbers.',
    ],
    words: [
      { term: 'broker', means: 'a registered firm or person who places futures trades for a customer' },
      { term: 'risk disclosure', means: 'a paper explaining the risks of futures that a customer must read and sign' },
      { term: 'margin line', means: 'a credit line kept to pay margin calls' },
      { term: 'revenue protection', means: 'crop insurance that pays when revenue falls below a guarantee' },
      { term: 'guarantee', means: 'the revenue an insurance policy promises to protect' },
      { term: 'stress test', means: 'working out a plan’s result in a bad year' },
    ],
    homework: {
      deed: 'Make a margin stress table and check a broker on the NFA’s site',
      how: '1) In a spreadsheet, pick a practice hedge of 6 corn contracts. 2) Make a table of what margin calls would be if futures rose 20¢, 50¢, 80¢ and $1.00. 3) Write one line on where the cash would come from. 4) Use the NFA’s free BASIC database to look up one broker firm. Write down what the record shows. 5) Look up your state’s spring crop insurance sales closing date. No trade, no account.',
      link: 'https://www.rma.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agbu302-12',
    title: 'Selling direct: rules, papers and the pitch',
    minutes: 14,
    goals: [
      'Say who to ask about the rules for selling a farm product',
      'Work out whether a wholesale delivery makes or loses money',
      'Write a short, clear pitch to a business buyer',
    ],
    steps: [
      {
        say: 'Selling direct is a business, and a business has rules, papers and a customer to win. Today we follow Lena and her eggs, from the rules to the pitch.',
        board: {
          title: 'Lesson 12: Rules and the Wholesale Pitch',
          lines: [
            'Rules that vary by state and product',
            'The papers a market asks for',
            'Delivery costs can sink a deal',
            'The pitch to a café',
          ],
        },
      },
      { say: 'Lena sells eggs at a market and wants a café to buy from her too. First, the rules. They differ by state, by product and by how much you sell.' },
      { say: 'So the first job is asking. Three places: the state department of agriculture, the county health department, and the county Extension office.' },
      {
        say: 'Bring the same short list of questions to each. Write down who you spoke to, and what they said.',
        board: {
          title: 'Questions for the state',
          lines: [
            'Do I need a license or registration for this product?',
            'How must it be stored, kept cold and labeled?',
            'May I sell at a market, to a café, online?',
            'Is there a limit on how much I can sell?',
            'Does my county or market have more rules?',
          ],
        },
      },
      { say: 'For eggs, many states require cold storage, often 45°F or colder, and labeled cartons. Check yours. Meat usually needs an inspected plant.' },
      {
        say: 'Then the papers. Markets and cafés ask for some of these before they let a new seller start.',
        board: {
          title: 'Papers a market or buyer may ask for',
          lines: [
            'A business name and its registration, sole owner or LLC',
            'A seller’s permit or tax number, where your state taxes it',
            'A vendor application and booth fee',
            'Liability insurance, sometimes with a certificate',
            'Your product’s license or inspection, if any',
          ],
        },
      },
      { say: 'Taxes vary too. Some states do not tax unprocessed food. Either way, record every sale and cost: for taxes, for a loan, and to know your price works.' },
      { say: 'Now back to money. Wholesale looks good on paper. It is a standing order, no stall fee. Then you count the drive.' },
      {
        say: 'Here is Lena’s café offer. The price is $5.00 a dozen, and eggs cost her $3.50 a dozen to make, as in lesson 8.',
        board: {
          title: 'A weekly café order (made up)',
          lines: [
            '6 dozen at $5.00 = $30.00 a week',
            'Eggs cost $3.50 a dozen to make: $21.00',
            'Delivery: 18 miles round trip at 70¢ a mile = $12.60',
            'Left: 30.00 − 21.00 − 12.60 = −$3.60',
            'The deal loses money every week',
          ],
        },
      },
      {
        solve: {
          title: 'One delivery, made or lost',
          prompt: 'A café orders 6 dozen a week at $5.00 a dozen. Eggs cost $3.50 a dozen to make. Each delivery costs $12.60 in driving. What does Lena make or lose per delivery? Use a minus sign for a loss.',
          answer: -3.6,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['-3.60', '-$3.60', '$-3.60', '3.60 loss', 'lose 3.60', '-3.6'],
          hints: [
            'Revenue = 6 × 5.00. Egg cost = 6 × 3.50.',
            '30.00 − 21.00 − 12.60.',
          ],
          solution: 'Revenue = 6 × $5.00 = $30.00. Egg cost = 6 × $3.50 = $21.00. Driving = $12.60. 30 − 21 − 12.60 = −$3.60.',
          after: 'A loss of $3.60 a week. Lena is working for the café’s breakfast, not for herself.',
        },
      },
      { say: 'Fixes: a bigger minimum, a delivery on a day she is already going that way, a better price, or the café picking up at her stall.' },
      {
        solve: {
          title: 'The minimum order fixed',
          prompt: 'Lena asks for a 12-dozen minimum a week at $5.00 a dozen. Eggs cost $3.50 a dozen, and the delivery still costs $12.60. What does she make per delivery?',
          answer: 5.4,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['5.40', '$5.40'],
          hints: [
            'Revenue = 12 × 5.00, egg cost = 12 × 3.50.',
            '60.00 − 42.00 − 12.60.',
          ],
          solution: 'Revenue = 12 × $5.00 = $60.00. Egg cost = 12 × $3.50 = $42.00. Driving = $12.60. 60 − 42 − 12.60 = $5.40.',
          after: 'Better, though still thin. A delivery shared with a second stop would do more.',
        },
      },
      {
        check: {
          ask: 'A delivery loses money because the order is small. Which change most directly fixes it?',
          replies: [
            'Drive faster',
            'Raise the minimum order, or add stops to the same trip',
            'Charge less, to win more orders',
            'Skip the invoice',
          ],
          right: 1,
          why: 'The driving cost is mostly fixed per trip. More dozen on the trip, or more stops sharing the drive, spreads that cost. Cutting the price makes the margin thinner.',
        },
      },
      {
        check: {
          ask: 'Lena asks the state about a rule and gets an answer by phone. What should she do next?',
          replies: [
            'Nothing: a phone call is enough',
            'Write down who she spoke to, the date and what was said',
            'Ask a neighbor to confirm it instead',
            'Forget it until a customer complains',
          ],
          right: 1,
          why: 'Rules change and memories fade. A note of who said what, and when, shows she asked in good faith and lets her check the rule again later.',
        },
      },
      {
        say: 'Now the pitch. A busy cook reads a few lines, not a page. Say who you are, what you offer, the price, the terms and the next step. In that order.',
        board: {
          title: 'A wholesale pitch, in order',
          lines: [
            '1. Who you are, and how the eggs are raised',
            '2. The product, and the price per dozen',
            '3. Minimum order, delivery day, payment terms',
            '4. A sample, and one clear next step',
            'Short: six lines, not twelve',
          ],
        },
      },
      { say: 'After the first sale, an invoice: date, buyer, item, quantity, price, total, due date, how to pay, your name and number. Keep a copy.' },
      {
        code: {
          title: 'Write the pitch',
          kind: 'write',
          prompt: 'Write Lena’s pitch email to a café: who she is, the eggs at $5.00 per dozen, a minimum order, delivery day, payment, and an offer of a sample.',
          starter: 'Hi, want eggs? Lena',
          tests: [
            { name: 'A short pitch: 80–170 words', words: [80, 170] },
            { name: 'States a price per dozen', uses: 'per dozen' , flags: 'i' },
            { name: 'Sets a minimum order', uses: 'minimum' , flags: 'i' },
            { name: 'Says when you deliver', uses: 'deliver' , flags: 'i' },
            { name: 'Says how and when they pay', uses: 'invoice|pay' , flags: 'i' },
            { name: 'Offers a sample', uses: 'sample' , flags: 'i' },
            { name: 'No boasting: leave out “best” and “cheapest”', lacks: 'cheapest|the best eggs', flags: 'i' },
          ],
          hints: [
            'Open with who you are and how the hens are kept, in a sentence.',
            'Then price, minimum, delivery day, payment terms, and offer a free sample of a dozen.',
          ],
          solution: 'Hello Chef Alvarez,\n\nI am Lena Ortiz, and I keep sixty hens on pasture nine miles from your café. Our eggs are gathered and cartoned the same day.\n\nI would like to supply your kitchen. The price is $5.00 per dozen, with a minimum order of 12 dozen a week. I deliver every Thursday morning, and I send an invoice with each delivery, to be paid within 14 days.\n\nMay I drop off a free sample dozen this week? You can tell me what you think, and we can talk about the order.\n\nThank you,\nLena',
          review: 'Look for a short, polite pitch in the right order: who she is, product and price, minimum, delivery day, payment terms and a sample, with no boasting.',
          after: 'Short, in order, with the terms stated. A cook can say yes to that in one reply.',
        },
      },
      {
        note: {
          prompt: 'Write the three rules or papers you would check first before selling your own product.',
          example: 'For eggs in my state: does it need a license, how cold must they be kept, and what must the carton say. I will ask the Extension office.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 4 is yours: a marketing plan for a practice farm, tested on last year’s prices. Start thinking about which crop you want to follow.' },
    ],
    recap: [
      'Rules for selling a farm product vary by state, product and size. Ask the state agriculture department, county health office and Extension.',
      'Wholesale can lose money once delivery is counted. A bigger minimum, shared trips or a better price fixes it. Count the drive before saying yes.',
      'A pitch states who you are, the product and price, the terms and the next step. After the first sale, send an invoice and keep a copy.',
    ],
    words: [
      { term: 'Extension', means: 'a state university service that gives farmers and food sellers free advice' },
      { term: 'seller’s permit', means: 'a state registration that lets a business collect sales tax, where that applies' },
      { term: 'liability insurance', means: 'insurance that pays if a customer is harmed by what you sold' },
      { term: 'invoice', means: 'a bill sent to a buyer, listing what was sold and when it must be paid' },
      { term: 'minimum order', means: 'the smallest order a seller will deliver' },
      { term: 'pitch', means: 'a short message that offers a product to a possible buyer' },
    ],
    homework: {
      deed: 'Find your state’s rules for one product and send one question',
      how: '1) Choose one food or farm product you could really sell: eggs, honey, vegetables, baked goods. 2) Find your state department of agriculture’s page for it, and your county Extension office. 3) Write down five rules: license, storage, labeling, where you may sell, and limits. 4) Send one real question by email or call, and note the answer. 5) Save the rules and the answer in one file.',
      link: 'https://www.sba.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agbu302-13',
    title: 'Your project: plan a farm’s marketing',
    minutes: 14,
    goals: [
      'Choose a farm and crop, and set its size, breakeven and goal',
      'Turn a margin goal into a futures target and a hedge size',
      'Write plan rules a tired person could follow',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing: a marketing plan for a farm, tested on last year’s real prices. It is paper only. No money, no real trades.',
        board: {
          title: 'Lesson 13: Plan Your Project',
          lines: [
            'The project: a plan, tested on last year',
            'Choose the farm and the crop',
            'Set breakeven, size and rules',
            'Write the plan before you look at prices',
          ],
        },
      },
      { say: 'Pick the farm: your family’s or a neighbor’s, with permission, or a practice farm. Ours grows corn: 500 acres at 180 bushels an acre.' },
      {
        say: 'Real numbers beat made-up ones. Take breakeven from AG 201, an Extension crop budget or the farm’s books. A guess is fine if you label it.',
        board: {
          title: 'The practice farm',
          lines: [
            '500 acres × 180 bushels = 90,000 bushels',
            'Breakeven $3.90 a bushel',
            'Goal: at least 40¢ over breakeven',
            'Expected harvest basis: −$0.30 (or your own table)',
            'Cap: no more than half sold before harvest',
          ],
        },
      },
      { say: 'Start from the goal. A cash target is breakeven plus the margin you want. For a hedge, take the expected basis out to get a futures target.' },
      {
        solve: {
          title: 'A futures target from a margin goal',
          prompt: 'Breakeven is $3.90 and you want a 40¢ margin. Your expected harvest basis is −$0.30. At what December futures price does the plan sell?',
          answer: 4.6,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['4.60', '$4.60'],
          hints: [
            'Cash target = breakeven + margin = 3.90 + 0.40.',
            'Futures target = cash target − basis = 4.30 − (−0.30).',
          ],
          solution: 'Cash target = 3.90 + 0.40 = $4.30. Cash = futures + basis, so futures = 4.30 − (−0.30) = $4.60.',
          after: 'Good. That is how a margin goal becomes a number you can watch on a screen.',
        },
      },
      { say: 'Next, the rules. A plan is a handful of if-then rules, each short enough that a tired person on a bad day could follow it.' },
      {
        say: 'Here is one set. Notice every rule has a trigger, an action and a size. None says “when it feels right”.',
        board: {
          title: 'Plan rules (example)',
          lines: [
            'If cash reaches $4.30 and under 25% is sold, sell 25%',
            'If cash reaches $4.60, sell another 25%',
            'No more than 50% sold before harvest',
            'Hedge in whole contracts: 9 at most',
            'Review on the first Friday of every month',
          ],
        },
      },
      {
        solve: {
          title: 'Contracts under a cap',
          prompt: 'A farm expects 84,000 bushels and will hedge at most half. How many whole 5,000-bushel contracts is that?',
          answer: 8,
          tolerance: 0.5,
          unit: 'contracts',
          hints: [
            'Half of 84,000 bushels, then divide by 5,000.',
            '42,000 ÷ 5,000 = 8.4. Round down.',
          ],
          solution: 'Half of 84,000 = 42,000 bushels. 42,000 ÷ 5,000 = 8.4, rounded down to 8 contracts.',
          after: 'Down, never up. A hedge that is too big breaks the cap you set.',
        },
      },
      { say: 'The key rule of the project: write the plan before you look at last year’s prices. Otherwise your rules fit the past and the test proves nothing.' },
      {
        check: {
          ask: 'Why must the plan be written before you see last year’s prices?',
          replies: [
            'It looks more professional',
            'The rules will otherwise be fitted to what already happened',
            'Prices are secret until the year ends',
            'It makes the plan shorter',
          ],
          right: 1,
          why: 'Looking first lets you pick targets that happened to work. The test is only fair if the plan could have been followed on the day, knowing only what was known then.',
        },
      },
      { say: 'Choose your tools: a cash sale, a forward contract, a paper hedge, a paper put. Two tools are plenty for a first plan. Fewer rules are easier to keep.' },
      { say: 'Also decide the hedge size now, in whole contracts. Lesson 6 showed why: it is a cap, and it is set before the market tempts you.' },
      {
        check: {
          ask: 'Which of these is a rule the plan could actually follow?',
          replies: [
            'Sell when the price looks high',
            'Sell when I feel good about it',
            'Hold everything until it goes up',
            'If cash reaches $4.30 and under 25% is sold, sell 25%',
          ],
          right: 3,
          why: 'It has a trigger (a price), an action (sell) and a size (25%), and a limit. The others depend on a mood, and no one could check afterwards whether they were followed.',
        },
      },
      {
        say: 'Last, a short list of what could go wrong, with what you would do. It is the lender’s question from lesson 11, answered ahead of time.',
        board: {
          title: 'A risk list',
          lines: [
            'Yield falls: sold bushels exceed the crop',
            'Basis weakens: cash lands under the target',
            'Prices rise on a hedge: margin cash is needed',
            'For each: the limit, and the action',
          ],
        },
      },
      {
        say: 'Keep everything in one spreadsheet, a tab for each part. It is how the next three lessons will fit together.',
        board: {
          title: 'Your project file',
          lines: [
            'Farm: acres, yield, bushels, breakeven',
            'Plan: the rules, the tools, the limits',
            'Prices: last year’s futures and basis',
            'Log: every sale and trade',
            'Scorecard: the result',
          ],
        },
      },
      {
        code: {
          title: 'Write your plan’s rules',
          kind: 'write',
          prompt: 'Write four or five if-then rules for your plan. Each needs a price or date trigger, an action and a size. Include a limit on sales before harvest.',
          starter: 'Sell when the price looks good.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'At least three “if” rules', count: '\\bif\\b', min: 3, flags: 'i' },
            { name: 'Uses a price or a percent', uses: '\\$|¢|%' },
            { name: 'Includes a limit before harvest', uses: 'harvest|no more than|never' , flags: 'i' },
            { name: 'No feelings: leave out “feel”, “hope”, “gut”', lacks: '\\bfeel|\\bhope|\\bgut\\b', flags: 'i' },
          ],
          hints: [
            'Try this form: If cash reaches $X and less than Y% is sold, sell Z%.',
            'Add one rule that caps how much is sold before harvest, and one about review.',
          ],
          solution: 'If cash reaches $4.30 and less than 25% is sold, sell 25% of the crop. If cash reaches $4.60, sell another 25%. If less than 50% is sold by September 1, review the plan and sell enough to reach 40%. Never sell more than 50% of the expected crop before harvest. Review the plan on the first Friday of each month.',
          review: 'Look for rules that each have a trigger, an action and a size, a cap on pre-harvest sales, and a review date, with nothing left to feelings.',
          after: 'Rules a stranger could follow. That is the whole point of a plan.',
        },
      },
      {
        note: {
          prompt: 'Which farm and crop did you choose, and why? Say where each of your numbers came from.',
          example: 'A practice corn farm, 500 acres at 180 bu. The breakeven of $3.90 is from my AG 201 sheet, and the basis is my guess until I find a real table.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you do it: you walk the plan through last year, a week at a time, and log every sale. Do not peek at the prices until then.' },
    ],
    recap: [
      'A plan starts from a farm’s size and breakeven. Cash target = breakeven + margin goal. Futures target = cash target − expected basis.',
      'Rules need a trigger, an action and a size, plus a cap on pre-harvest sales and a review date. Hedge in whole contracts, rounded down.',
      'Write the plan before you look at last year’s prices, or the test only measures how well you can fit the past.',
    ],
    words: [
      { term: 'back-test', means: 'running a plan through past prices to see what it would have done' },
      { term: 'trigger', means: 'the price or date that tells a plan to act' },
      { term: 'cap', means: 'a limit a plan sets on how much may be sold or hedged' },
      { term: 'hindsight', means: 'knowing how things turned out, which a real plan never has' },
      { term: 'project file', means: 'one spreadsheet holding the farm, plan, prices, log and scorecard' },
    ],
    homework: {
      deed: 'Start your project file: the Farm and Plan tabs, rules written first',
      how: '1) Make a spreadsheet with tabs: Farm, Plan, Prices, Log, Scorecard. 2) On Farm, write your farm or practice farm, the acres, yield, bushels and breakeven, and where each number came from. 3) On Plan, write four or five if-then rules, a cap on pre-harvest sales, a hedge size and a monthly review date. 4) Do NOT look at last year’s prices yet. Save it with today’s date.',
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agbu302-14',
    title: 'Your project: run the plan through last year',
    minutes: 14,
    goals: [
      'Fill a price table with last year’s futures and basis',
      'Follow the plan’s rules week by week and log every sale',
      'Log a paper hedge and keep it in step with the grain',
    ],
    steps: [
      {
        say: 'Today you walk the plan through a year that has already happened. The rule is simple: on each date you may use only what was known on that date.',
        board: {
          title: 'Lesson 14: Run the Plan',
          lines: [
            'Gather last year’s prices',
            'Walk the year, one row at a time',
            'Log every sale and trade',
            'Keep the hedge and the grain in step',
          ],
        },
      },
      { say: 'Free quote pages show past prices. Take one weekly close for December futures, March to December. Short on time? Use month-end rows, about ten.' },
      { say: 'For basis, use a real chart if your elevator posts one. If not, use the plan’s expected basis and say so. Either is honest. Hiding which is not.' },
      {
        say: 'Set up the Prices tab like this, one row a period, and never fix a price after you have copied it down.',
        board: {
          title: 'The Prices tab',
          lines: [
            'Date, futures settlement, basis, cash = futures + basis',
            'One row a week, or a month-end row',
            'Mark the rows where a plan rule fires',
            'Copy prices as you find them. Never edit later.',
          ],
        },
      },
      { say: 'Now walk down the rows. At each, read the cash price and ask each rule: has its trigger been hit? If so, act once and write it in the log.' },
      {
        say: 'Here is a log with three sales. Every row says when, why, how much and at what price, and the bushels add up to the crop.',
        board: {
          title: 'A trade log',
          lines: [
            'May 6, target hit: sold 18,000 bu at $4.70 (20%)',
            'Jun 17, target hit: sold 27,000 bu at $4.55 (30%)',
            'Oct 14, harvest: sold 45,000 bu at $4.25 (50%)',
            'Check: 18,000 + 27,000 + 45,000 = 90,000 bushels',
          ],
        },
      },
      {
        solve: {
          title: 'The plan’s average price',
          prompt: 'The log shows 18,000 bu at $4.70, 27,000 bu at $4.55 and 45,000 bu at $4.25. What is the average price for the 90,000 bushels?',
          answer: 4.43,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Weight each price by its bushels. Add the three revenues.',
            '84,600 + 122,850 + 191,250 = 398,700, divided by 90,000.',
          ],
          solution: 'Revenue = 18,000 × 4.70 + 27,000 × 4.55 + 45,000 × 4.25 = 84,600 + 122,850 + 191,250 = $398,700. Average = 398,700 ÷ 90,000 = $4.43.',
          after: 'That one number is the heart of your scorecard. Keep it exact.',
        },
      },
      { say: 'If your plan hedges, a hedge goes in the same log. Write the paper sale of futures, the paper buy-back, and the gain or loss in dollars.' },
      {
        say: 'The hedge is a separate row, and so is the cash sale. Add them to find the net price.',
        board: {
          title: 'A paper hedge in the log',
          lines: [
            'Apr 8: sold 5 Dec futures at $4.70 (paper)',
            'Nov 3: bought back 5 at $4.10',
            'Gain: 5 × 5,000 × 0.60 = $15,000',
            'Cash sale that day: $3.85, so net = 3.85 + 0.60 = $4.45',
            'Nothing was ever really traded',
          ],
        },
      },
      {
        solve: {
          title: 'Paper hedge result',
          prompt: 'Your log shows 4 December futures sold on paper at $4.80 and bought back at $4.25. How many dollars was the paper gain?',
          answer: 11000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$11,000', '11,000'],
          hints: [
            'Four contracts of 5,000 bushels is how many bushels?',
            '20,000 bushels × (4.80 − 4.25).',
          ],
          solution: '4 × 5,000 = 20,000 bushels. The gain per bushel is 4.80 − 4.25 = $0.55. 20,000 × 0.55 = $11,000.',
          after: 'And if futures had risen, the same sum would be a paper loss. Log it the same way.',
        },
      },
      { say: 'Keep the hedge and the grain in step. When you log the cash sale, log the buy-back of the matching contracts in the same row, or you are speculating.' },
      {
        check: {
          ask: 'The log shows 20,000 bushels hedged with 4 contracts. The plan sells those 20,000 bushels for cash today. What else goes in the log today?',
          replies: [
            'Nothing: the hedge runs on by itself',
            'Selling 4 more contracts',
            'Buying back the 4 contracts on paper, the same day',
            'Moving the hedge to next year',
          ],
          right: 2,
          why: 'The hedge protected those bushels. Once they are sold, the hedge has done its job, so it is closed in the same row. A hedge left open becomes a bet.',
        },
      },
      {
        say: 'Four common mistakes in a back-test. Look for them in your own work.',
        board: {
          title: 'Back-test mistakes',
          lines: [
            'Peeking at later rows before you act on an earlier one',
            'Selling the same bushels twice',
            'Forgetting the basis, and logging futures as cash',
            'Bending a rule afterwards to fit the result',
          ],
        },
      },
      {
        check: {
          ask: 'In week 30 you find you skipped a sale the plan called for, because you misread a price. What do you do?',
          replies: [
            'Pretend you sold it at the right time',
            'Log what actually happened, note the error, and go on',
            'Rewrite the rule so the skipped sale was fine',
            'Throw the project away and start again',
          ],
          right: 1,
          why: 'An honest log with a note of the mistake is worth more than a tidy one. Errors you hide make the scorecard false. Errors you write down teach you.',
        },
      },
      { say: 'Do not worry if the plan did badly in this year. A bad result honestly logged is worth more than a good one that was tidied up.' },
      { say: 'Keep notes as you go. A line beside each row about what you saw makes the scorecard, and the interview story, far easier to write.' },
      {
        note: {
          prompt: 'Write one plain sentence for each sale in your log, saying why the plan sold then.',
          example: 'May 6: cash hit $4.30 and less than 25% was sold, so the first rule sold 25%.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you judge the result: the scorecard, two yardsticks, a stress test and one change.' },
    ],
    recap: [
      'Back-testing means using only what was known on each date. Build a price table of futures, basis and cash, and never edit a price once copied.',
      'Log every sale with its date, reason, bushels and price, so the bushels add up to the crop. The plan’s average price is weighted by bushels.',
      'Log a paper hedge as its own rows, and close it the same day the matching grain is sold. Write down errors instead of hiding them.',
    ],
    words: [
      { term: 'trade log', means: 'the dated record of every sale and trade a plan makes' },
      { term: 'paper trade', means: 'a pretend trade written down to practice, with no real money' },
      { term: 'settlement', means: 'a futures contract’s official closing price for the day' },
      { term: 'in step', means: 'a hedge matching the grain it protects, opened and closed with it' },
      { term: 'speculating', means: 'holding a price position with no grain behind it' },
    ],
    homework: {
      deed: 'Run your plan through last year’s prices and log every sale',
      how: '1) On the Prices tab, copy in last year’s December futures closes, one a week (or month-end), March to December, with basis and cash. 2) Walk down the rows, applying your plan’s rules as written. 3) On the Log tab, record each sale: date, reason, bushels, price, and any paper hedge with its buy-back. 4) Check that the bushels sold add up to the whole crop. 5) Write down any mistake you made and fixed.',
      link: 'https://www.cmegroup.com/markets/agriculture.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agbu302-15',
    title: 'Your project: score it and improve it',
    minutes: 13,
    goals: [
      'Score a plan against two fair yardsticks',
      'Tell a lucky year from a good plan',
      'Stress-test the plan and make one change',
    ],
    steps: [
      {
        say: 'Your log is done. Now you judge it. A good plan beat what the farm would have done without one, and it was followed as written.',
        board: {
          title: 'Lesson 15: Score and Improve',
          lines: [
            'The scorecard: a few numbers',
            'Two yardsticks to beat',
            'Process against outcome',
            'One change at a time',
          ],
        },
      },
      { say: 'The scorecard has three numbers. Average price, margin over breakeven, and the gain over a yardstick. Every one is a sum you have already done.' },
      { say: 'If a number looks too good, check it first. Most big results in a first back-test turn out to be a typing error or a sale counted twice.' },
      {
        say: 'Here they are for our practice farm. Yours will be different.',
        board: {
          title: 'The scorecard',
          lines: [
            'Average price, weighted: $4.43',
            'Margin: (4.43 − 3.90) × 90,000 = $47,700',
            'Yardstick 1: all sold at harvest cash, $4.05',
            'Gain: 38¢ × 90,000 = $34,200',
            'Yardstick 2: the average cash price of the year',
          ],
        },
      },
      {
        solve: {
          title: 'The gain over a yardstick',
          prompt: 'A plan averaged $4.43 on 90,000 bushels. Selling everything at harvest would have brought $4.05. How many dollars did the plan gain?',
          answer: 34200,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$34,200', '34,200'],
          hints: [
            'The gain per bushel is 4.43 − 4.05.',
            '0.38 × 90,000.',
          ],
          solution: 'Gain per bushel = 4.43 − 4.05 = $0.38. 0.38 × 90,000 = $34,200.',
          after: 'Say that number carefully. It is a practice result on past prices, not money anyone earned.',
        },
      },
      { say: 'Why two yardsticks? Selling at harvest is what many farms do. The year’s average asks if you beat a random week. Both could really have been done.' },
      {
        check: {
          ask: 'Which of these is NOT a fair yardstick for a plan?',
          replies: [
            'The harvest cash price',
            'The average cash price over the year',
            'The highest price of the year',
            'The price on the first of each month',
          ],
          right: 2,
          why: 'No one can know the top while it is happening. A yardstick must be something that could really have been done on the day. The year’s high is only visible afterwards.',
        },
      },
      {
        say: 'Now, one result is not proof. Judge the process as well as the outcome. There are four cases.',
        board: {
          title: 'Process and outcome',
          lines: [
            'Followed rules, beat yardstick: keep the rules',
            'Followed rules, missed: one year is not proof',
            'Broke rules, beat yardstick: luck, do not copy it',
            'Broke rules, missed: the rules were not the cause',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer ignores his plan, sells everything at a high price and beats the yardstick. What does it show about the plan?',
          replies: [
            'The plan was wrong',
            'The plan was right',
            'Nothing: the plan was not followed, so the year was luck',
            'Selling all at once is the best rule',
          ],
          right: 2,
          why: 'A plan can only be judged on the days it was followed. A lucky break from it says nothing about its rules, good or bad.',
        },
      },
      { say: 'Now stress it. Run the same plan in a bad year: every price 15% lower. Does the farm still clear breakeven? A lender, like Nell, will ask.' },
      {
        say: 'Cut every sale price by 15% and add up again.',
        board: {
          title: 'A stress test',
          lines: [
            'Revenue was $398,700. Now × 0.85 = $338,895',
            'Costs at breakeven: 90,000 × $3.90 = $351,000',
            'Short by about $12,100',
            'Ask: could the farm live through that year?',
          ],
        },
      },
      {
        solve: {
          title: 'The stress result',
          prompt: 'A plan’s revenue was $398,700. In a stress year every price is 15% lower. Costs are $351,000. What is the result in dollars? Use a minus sign for a loss.',
          answer: -12105,
          tolerance: 1,
          unit: 'dollars',
          accept: ['-$12,105', '-12,105', '$-12,105', 'loss of 12,105', '12,105 loss'],
          hints: [
            'Stress revenue = 398,700 × 0.85.',
            '338,895 − 351,000.',
          ],
          solution: 'Stress revenue = 398,700 × 0.85 = $338,895. Result = 338,895 − 351,000 = −$12,105, a loss.',
          after: 'A small loss in a bad year. Knowing that number is what makes it a plan and not a hope.',
        },
      },
      { say: 'Now improve it, but change only one rule: the one that most cost or earned money. Re-run and compare. Change three and you will not know which helped.' },
      { say: 'Do not fit the plan to one year. A rule tuned to match last year perfectly often fails next year. Prefer rules simple enough to explain to a farmer.' },
      { say: 'Be honest about errors: fix a mistake in the log and note it. Better, show your numbers to someone. A second pair of eyes finds a wrong column fast.' },
      {
        explain: {
          ask: 'Explain why you change only one rule at a time, and why one good year is not proof.',
          look: ['one', 'change', 'luck', 'rule', 'year'],
          model: 'If I change several rules at once I cannot tell which change helped. And one year can be lucky or unlucky, so a single result does not show whether the rules are good. I need the process followed, and more than one year.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: finish it. One page, an honest résumé line, and how to tell it in an interview.' },
    ],
    recap: [
      'Score a plan by its weighted average price, margin over breakeven, and gain over fair yardsticks: harvest cash and the year’s average. Not the high.',
      'Judge process as well as outcome. A lucky break from the rules says nothing about them, and one good year is not proof.',
      'Stress-test with lower prices at every date, then change one rule, re-run and compare. Keep rules simple, and write down errors.',
    ],
    words: [
      { term: 'scorecard', means: 'the few numbers that sum up how a plan did' },
      { term: 'yardstick', means: 'a simple alternative a plan is compared with' },
      { term: 'stress test', means: 'running a plan through a bad year to see if it survives' },
      { term: 'overfitting', means: 'tuning rules to one year so closely that they fail in another' },
      { term: 'process', means: 'whether the plan’s rules were followed as written' },
    ],
    homework: {
      deed: 'Score your plan, stress-test it and make one change',
      how: '1) On the Scorecard tab, work out your weighted average price, your margin over breakeven, and your gain over selling everything at harvest and over the year’s average cash price. 2) Run a stress year with every price 15% lower. 3) Write whether you followed your rules. 4) Change ONE rule, run the year again, and compare the average. 5) Ask one other person to check one column.',
      link: 'https://www.agmrc.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agbu302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Put the project on one honest page',
      'Write résumé bullets that are true and specific',
      'Tell the project as a 60-second story, and choose what to learn next',
    ],
    steps: [
      {
        say: 'A project nobody sees is half done. Today you finish it as one page that a farmer, a lender or an employer can read in two minutes.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The one-page marketing brief',
            'Putting it on a résumé honestly',
            'Telling it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The brief has five parts, and the first line should tell a stranger the whole thing.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Top line: farm, crop, bushels, breakeven',
            'The plan in five lines: rules, tools, limits',
            'The result: average price, margin, yardsticks',
            'What went wrong, and the one change you made',
            'A line saying it is a practice test on past prices',
          ],
        },
      },
      { say: 'That last line matters most. You tested on a past year and could look back. A practice result is not a track record, and the page must say so.' },
      { say: 'Keep the page plain: short lines, round numbers, and no jargon the reader has to look up. Write for someone who has never seen your spreadsheet.' },
      {
        check: {
          ask: 'Which line belongs at the bottom of the brief?',
          replies: [
            'This plan earned $34,200 for the farm.',
            'Practice test on last year’s prices, on paper: no real trades.',
            'Guaranteed to beat the market.',
            'The farmer should copy this plan next season.',
          ],
          right: 1,
          why: 'It tells the reader what the result is and is not. The others claim money earned, a guarantee, or advice to a farmer that a practice test cannot support.',
        },
      },
      { say: 'Now the résumé. A good bullet starts with a verb, carries a number, and says what you did, not what you were near. And it is true to the letter.' },
      {
        say: 'Compare. The first bullet says almost nothing. The second says what, how big, how, and what came of it.',
        board: {
          title: 'Two résumé bullets',
          lines: [
            'Weak: Responsible for grain marketing',
            'Better: Built a corn marketing plan for a 90,000-bushel',
            'practice farm and back-tested it on last year’s prices.',
            'Averaged $4.43, 38¢ over harvest cash, in three sales',
            'and a paper hedge of five contracts. Practice test.',
          ],
        },
      },
      {
        solve: {
          title: 'The gain as a percent',
          prompt: 'The plan averaged $4.43 and harvest cash was $4.05. By what percent did the plan beat harvest cash? Round to one decimal place.',
          answer: 9.4,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['9.4%', '9.38', '9.38%'],
          hints: [
            'The gain is 4.43 − 4.05 = 0.38.',
            'Percent = 0.38 ÷ 4.05 × 100.',
          ],
          solution: 'Gain = 4.43 − 4.05 = $0.38. 0.38 ÷ 4.05 = 0.0938, which is 9.4%.',
          after: 'Say the number in the same words every time. A figure repeated differently looks like a different claim.',
        },
      },
      { say: 'The rule of the résumé: never claim results you did not have. Do not write that you traded, managed or earned money if you did not. Employers check.' },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé sentences for your project. Start with a verb, include a number, name the kind of project, and be clear it was a practice test.',
          starter: 'Responsible for marketing.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Has a number in it', uses: '\\d' },
            { name: 'Names the grain or bushels', uses: 'bushel|corn|soybean' , flags: 'i' },
            { name: 'Says it was practice, paper or a back-test', uses: 'practice|paper|back-?test' , flags: 'i' },
            { name: 'No weak phrases: “responsible for”, “helped with”', lacks: 'responsible for|helped with|worked on', flags: 'i' },
          ],
          hints: [
            'Start the first sentence with “Built” or “Wrote”, and say what and how big.',
            'Make the second sentence the result with a number, and finish with “practice test”.',
          ],
          solution: 'Built a corn marketing plan for a 90,000-bushel practice farm and back-tested it on last year’s prices in a spreadsheet. Averaged $4.43 a bushel, 38 cents over the harvest cash price, by selling in three pieces and hedging five contracts on paper.',
          review: 'Look for strong verbs, specific numbers, a clear statement that it was a practice test, and nothing claimed that did not happen.',
          after: 'True, specific and honest about what it is. That is a bullet an interviewer will ask about.',
        },
      },
      {
        say: 'In an interview, tell it as a story of about sixty seconds. Situation, what you did, the result, and what you learned.',
        board: {
          title: 'A 60-second story',
          lines: [
            'Situation: a farm with 90,000 bushels and no plan',
            'What I did: wrote rules, tested them on last year',
            'Result: 38¢ over harvest cash, on paper',
            'Learned: basis surprised me; I changed one rule',
            'Next: I would test two more years',
          ],
        },
      },
      { say: 'If the farm was a real one, ask permission before you share the brief, and remove names and private numbers from anything that leaves your computer.' },
      {
        check: {
          ask: 'Your practice used a neighbor’s farm, with permission. You want the brief in a portfolio. What should you do first?',
          replies: [
            'Post it as it is: they said yes once',
            'Ask again, and take out names and private numbers',
            'Change the prices to look better',
            'Keep it secret from everyone',
          ],
          right: 1,
          why: 'Permission to help is not permission to publish. Ask again, and remove what identifies the farm or shows its private figures. A portfolio can show your method without that.',
        },
      },
      {
        say: 'What next? Farming runs on money and law, so AGBU 303 on finance and credit and AGBU 304 on leases and land are the natural classes.',
        board: {
          title: 'What to learn next',
          lines: [
            'AGBU 303: finance, credit, the lender’s side',
            'AGBU 304: leases, land and legal structure',
            'Extension: free marketing workshops near you',
            'Elevators and co-ops: merchandiser trainee roles',
            'Rerun the project each year on live prices',
          ],
        },
      },
      { say: 'Last, share it. Send the page to one real person: a teacher, an Extension agent, a farmer. Ask what they would question. That is your next fix.' },
      {
        note: {
          prompt: 'In two sentences, say what you would do differently if you ran the project again next year.',
          example: 'I would test a second year before trusting any rule, and I would find a real basis chart instead of using a guess.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of AGBU 302. You can name the price, hedge it, plan around it, and sell direct. Take the final test whenever you feel ready.' },
    ],
    recap: [
      'The one-page brief opens with the farm, crop, bushels and breakeven, shows the plan and result, and says plainly it is a practice test on past prices.',
      'Résumé bullets start with a verb, carry a number and tell the truth. Never claim trading or earnings you did not have, and say it was practice.',
      'Tell it as a 60-second story. Get permission and remove private details before sharing a real farm’s figures, then ask one person what they question.',
    ],
    words: [
      { term: 'brief', means: 'a one-page summary a busy reader can understand in two minutes' },
      { term: 'portfolio', means: 'a collection of your work to show to an employer or school' },
      { term: 'track record', means: 'results actually earned in real trading or work, not practice' },
      { term: 'résumé bullet', means: 'one line of a résumé that states what you did and what came of it' },
      { term: 'interview story', means: 'a short account of a project: situation, action, result, lesson' },
    ],
    homework: {
      deed: 'Finish your one-page brief and share it with one real person',
      how: '1) Write the one-page brief: the top line, the plan in five lines, the result with your scorecard numbers, the one change you made, and a line saying it is a practice test on past prices. 2) Write two true résumé bullets about it. 3) Write your 60-second story. 4) Remove any private names or numbers. 5) Send the brief to one real person (a teacher, an Extension agent, a farmer) and ask what they would question.',
      link: 'https://www.agmrc.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Cash corn is $3.80 and nearby futures are $4.15. What is the basis?',
    replies: ['−35¢', '+35¢', '−$3.80', '+$4.15'],
    right: 0,
    why: 'Basis = cash − futures = 3.80 − 4.15 = −0.35, or 35 under. The sign matters: cash below futures is negative.',
  },
  {
    ask: 'A corn futures contract covers 5,000 bushels. A farm has 62,000 bushels in its bins and hedges as much as it can without going over. How many contracts?',
    replies: ['13', '14', '12', '62'],
    right: 2,
    why: '12 contracts cover 60,000 bushels. 13 would be 65,000, more than the farm has, which turns part of the hedge into a bet.',
  },
  {
    ask: 'Your cost for a jar of jam is $3. You want a 40% margin on price. What price do you charge?',
    replies: ['$4.20', '$5.00', '$3.40', '$1.20'],
    right: 1,
    why: 'Price = cost ÷ (1 − 0.40) = 3 ÷ 0.60 = $5.00. Adding 40% to cost, $4.20, yields only a 28.6% margin.',
  },
  {
    ask: 'December futures are $4.70. Your usual harvest basis is −$0.30. What cash price should you expect at harvest?',
    replies: ['$5.00', '$4.70', '$4.10', '$4.40'],
    right: 3,
    why: 'Expected cash = futures + basis = 4.70 + (−0.30) = $4.40.',
  },
  {
    ask: 'You sold futures at $5.00, bought them back at $4.50 and sold your grain for $4.20 cash. What is your net price?',
    replies: ['$4.20', '$4.70', '$5.00', '$4.50'],
    right: 1,
    why: 'The futures gained $0.50 (5.00 − 4.50). Net = cash 4.20 + 0.50 = $4.70.',
  },
  {
    ask: 'You buy a put with a $5.00 strike for a $0.25 premium. Your expected basis is −$0.30. What is your lowest net cash price?',
    replies: ['$5.00', '$4.75', '$4.45', '$4.20'],
    right: 2,
    why: 'Floor = strike − premium = 5.00 − 0.25 = 4.75. Add the basis, −0.30: $4.45. If prices rise you can do better.',
  },
  {
    ask: 'Compared with a short futures hedge, what is true of buying a put option?',
    replies: [
      'It also locks the price and gives up all the upside',
      'It costs nothing',
      'It has margin calls just like futures',
      'It sets a floor and keeps the upside, for a premium paid either way',
    ],
    right: 3,
    why: 'A put gives the right to sell at the strike, so it makes a floor. If prices rise it expires and you sell higher, but the premium is gone.',
  },
  {
    ask: 'A farm sells 20,000 bushels at $4.80, 10,000 at $4.20 and 20,000 at $4.50. What is its average price?',
    replies: ['$4.56', '$4.50', '$4.44', '$4.65'],
    right: 0,
    why: 'Revenue = 96,000 + 42,000 + 90,000 = 228,000. Bushels = 50,000. Average = $4.56. A plain average of the three prices ($4.50) ignores the weights.',
  },
  {
    ask: 'A product costs $5 and sells for $8. What is the margin?',
    replies: ['60%', '3%', '37.5%', '62.5%'],
    right: 2,
    why: 'Profit $3 ÷ price $8 = 37.5%. The 60% is the markup, 3 ÷ 5.',
  },
  {
    ask: 'A hedge-to-arrive contract fixes which part of the cash price?',
    replies: [
      'The basis',
      'The futures price, leaving the basis for later',
      'Both basis and futures',
      'Neither: it fixes only the delivery date',
    ],
    right: 1,
    why: 'HTA = futures fixed now, basis set later. A basis contract is the reverse, and a forward contract fixes both.',
  },
  {
    ask: 'Harvest cash is $4.00. You expect $4.35 cash next July. Interest and storage together cost 30¢ a bushel. What is the net gain from storing?',
    replies: ['35¢', '5¢', '30¢', '65¢'],
    right: 1,
    why: 'The gain from waiting is 4.35 − 4.00 = 35¢. Take away the 30¢ cost and 5¢ is left. Forgetting the costs gives 35¢, which overstates the gain.',
  },
  {
    ask: 'A farm expects 66,000 bushels and will hedge at most 60% of them. How many whole corn contracts can it sell?',
    replies: ['6', '8', '7', '13'],
    right: 2,
    why: '60% of 66,000 is 39,600 bushels. Divided by 5,000 that is 7.92, and you round down to 7 so the cap is not passed. Eight would hedge more than 60%.',
  },
  {
    ask: 'You sold December futures at $5.10 and bought them back at $4.70. Your cash sale that day was $4.25. What is your net price?',
    replies: ['$4.65', '$4.25', '$4.70', '$5.10'],
    right: 0,
    why: 'The futures gain is 5.10 − 4.70 = 40¢. Net price = cash 4.25 + 0.40 = $4.65. The cash price alone leaves out the hedge’s gain.',
  },
  {
    ask: 'A farm is short 7 corn futures contracts and futures rise 20¢. How much margin cash does it have to add?',
    replies: ['$700', '$1,000', '$3,500', '$7,000'],
    right: 3,
    why: '7 × 5,000 = 35,000 bushels. And 35,000 × $0.20 = $7,000. The grain is worth that much more, but the cash has to be paid into the account before it is sold.',
  },
  {
    ask: 'You buy a put with a $4.80 strike for a $0.30 premium. Your expected basis is −$0.25. What is your lowest net cash price?',
    replies: ['$4.55', '$4.25', '$5.05', '$4.80'],
    right: 1,
    why: 'Floor = strike − premium + basis = 4.80 − 0.30 − 0.25 = $4.25. If prices end higher, you do better than that, but never worse, if basis is as expected.',
  },
  {
    ask: 'A farm sold 10,000 bushels at $4.50 and 30,000 bushels at $4.10. What is the average price per bushel?',
    replies: ['$4.30', '$4.10', '$4.20', '$4.50'],
    right: 2,
    why: 'Revenue = 45,000 + 123,000 = $168,000 for 40,000 bushels, so the average is $4.20. A plain average of the two prices, $4.30, ignores that more bushels sold at the lower one.',
  },
  {
    ask: 'You deliver 30,000 bushels of corn at 16% moisture. Base is 15%, and the elevator shrinks 1.2% for each point over. How many bushels are paid?',
    replies: ['30,000', '29,880', '29,400', '29,640'],
    right: 3,
    why: 'One point over base means 1.2% shrink. 30,000 × (1 − 0.012) = 29,640 bushels are paid. Drying charges, if any, come on top of the shrink.',
  },
  {
    ask: 'A stall costs $72 for the day. Each unit sells for $11 and costs $5 to make. How many units must you sell to cover the stall fee?',
    replies: ['12', '6', '72', '432'],
    right: 0,
    why: 'Each unit leaves 11 − 5 = $6 toward the fee. And 72 ÷ 6 = 12 units. The 6 is what one unit leaves, not how many units cover the fee.',
  },
  {
    ask: 'A farm hedged 80% of its expected crop. A drought halves its yield and prices rise. What is the main danger?',
    replies: [
      'Basis turns positive and helps',
      'Its hedge gains more than expected',
      'Margin calls on futures, and bushels sold that were never grown',
      'It has too much grain to store',
    ],
    right: 2,
    why: 'A short crop plus rising prices is the worst case for an over-sized hedge: cash goes out in margin calls while there is less grain to sell. That is why hedges are capped and insured.',
  },
  {
    ask: 'In a back-test of a marketing plan, why must the plan be written before looking at the past year’s prices?',
    replies: [
      'So the rules can be copied faster',
      'So the rules are not fitted to results already known',
      'Because past prices are not public',
      'So the plan will beat every yardstick',
    ],
    right: 1,
    why: 'Looking first lets you choose targets that happened to work. A fair test follows a plan that could have been followed on the day, knowing only what was known then.',
  },
];
