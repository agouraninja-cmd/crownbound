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
              why: '5.10 − 0.60 = 4.50. The hedge cancelled the rise: your net is the price you locked.',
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
          why: 'A short futures hedge locks the price, so a rally’s gain is cancelled by the loss on futures. A put’s cost is its premium, but the upside stays open.',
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
            'None, since contracts are cancelled by weather',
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
];
