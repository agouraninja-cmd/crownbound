// AG 201 — Agricultural Economics. Professor Walter Dunmore, in the Counting
// Loft of the Mill & Machine Shed (stations: the demonstration table, the
// price board; Nell the farm loan officer). Supply and demand for a farm
// product, costs and breakeven prices, why farm prices swing (weather, trade,
// storage), and risk for a farmer who is a price taker. U.S. farming, as it is
// done today; every number in a worked example is a made-up round one. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ag201-1',
    title: 'Supply and demand for farm products',
    minutes: 13,
    goals: [
      'Read a supply and demand table and find the price where they meet',
      'Tell a shift of supply from a move along the supply line',
      'Explain why a bigger crop can mean less money for farmers',
    ],
    steps: [
      {
        say: 'Welcome to the Counting Loft and to AG 201. I’m Professor Dunmore. I grew up on a grain farm, so these numbers were my dinner table.',
        board: {
          title: 'AG 201 · Lesson 1: Supply and Demand',
          lines: [
            'How a market sets the price of corn, wheat, milk, hogs',
            'Shifts: what moves the whole curve',
            'Why farm demand is so stubborn (inelastic)',
            'Why a big crop can shrink farm income',
          ],
        },
      },
      { say: 'My father never set a price in his life. Every fall he drove to the elevator and was told one. It puzzled me as a boy. It won’t puzzle you.' },
      { say: 'Demand first. Demand is how much buyers will take at each price. Lower the price and they take more. Raise it and they take less.' },
      { say: 'Supply is how much farmers will offer at each price. Raise the price and more is offered, since it pays to plant more or sell what was stored.' },
      {
        say: 'Here is a toy corn market. Quantities are millions of bushels. Look for the row where the two columns match.',
        board: {
          title: 'A toy corn market (millions of bushels)',
          lines: [
            '$3: buyers want 90, farmers offer 50  → shortage',
            '$4: buyers want 80, farmers offer 60  → shortage',
            '$5: buyers want 70, farmers offer 70  → balanced',
            '$6: buyers want 60, farmers offer 80  → surplus',
            '$7: buyers want 50, farmers offer 90  → surplus',
          ],
        },
      },
      { say: 'At $5 the two match. That is the equilibrium price: the price where the amount wanted equals the amount offered. Here, $5 and 70 million bushels.' },
      { say: 'Why does the price end up there? Below it, buyers outbid each other for a shortage. Above it, a surplus piles up and sellers cut their price.' },
      {
        check: {
          ask: 'Which of these SHIFTS the supply curve, moving the whole thing, rather than just sliding along it?',
          replies: [
            'The corn price falls from $5 to $4',
            'A drought cuts yields across the Corn Belt',
            'Buyers take less because the price rose',
            'The elevator posts a new bid',
          ],
          right: 1,
          why: 'A price change slides you along a curve. A change in something else — weather, input costs, technology — moves the whole curve: farmers offer a different amount at every price.',
        },
      },
      {
        lab: {
          title: 'Reading the price board',
          at: 1,
          intro: 'Come over to the price board. It runs our toy market. Watch what the price does when the quantities don’t match.',
          steps: [
            {
              do: 'Read the posted price',
              see: 'The board reads corn at $5.00 a bushel, with 70 million bushels traded. Buyers and sellers both agree at that number. The market is clear.',
            },
            {
              do: 'Pin the price at $3.00',
              ask: 'Buyers want 90 million, farmers offer 50. What does the market do?',
              replies: [
                'Buyers compete, and the price gets bid up',
                'Farmers cut the price again',
                'Nothing, $3 is stuck',
              ],
              right: 0,
              why: 'A shortage means buyers who want grain are left empty-handed. Some will pay more to get it, and the price is bid up until supply and demand meet again.',
            },
            {
              do: 'Pin the price at $7.00',
              ask: 'Farmers offer 90 million, buyers want 50. What happens?',
              replies: [
                'Buyers pay $7 anyway',
                'A surplus builds, and sellers cut their price to move it',
                'Farmers offer even more',
              ],
              right: 1,
              why: 'Forty million bushels have no buyer at $7. Sellers with grain on their hands cut the price until buyers will take it.',
            },
            {
              do: 'Report a drought',
              see: 'Supply drops by 30 at every price. The board settles at $6.50 and 55 million bushels. The price went up, and the amount sold went down.',
            },
          ],
          record: 'In your own words: why does a shortage push a price up?',
          after: 'Every commodity board in the world is this machine, with more traders on it. A drought raises the price because there is less to go around.',
        },
      },
      {
        say: 'Now the part that surprises people. Farm products are special on the demand side.',
        board: {
          title: 'Elasticity: how much buyers react',
          lines: [
            'Elasticity = % change in quantity ÷ % change in price',
            'Inelastic: a small reaction (size under 1)',
            'Elastic: a big reaction (size over 1)',
            'Staple foods and feed grains: inelastic',
          ],
        },
      },
      { say: 'If bread gets 10% dearer, you don’t eat 10% less. You grumble and buy the same loaf. Feed grain is similar: a hog still eats. That is inelastic.' },
      { say: 'Now add a bumper crop. Supply jumps, and the price must fall far enough to coax out more buying. With inelastic demand, that is a big fall.' },
      {
        say: 'Same market, with supply up. Work the equation with me.',
        board: {
          title: 'Solving for the price',
          lines: [
            'Demand: Qd = 120 − 10P.  Supply: Qs = 20 + 10P',
            'Set equal: 120 − 10P = 20 + 10P → 100 = 20P → P = $5',
            'Q = 120 − 50 = 70',
            'Bigger crop: Qs = 60 + 10P',
            '120 − 10P = 60 + 10P → 60 = 20P → P = $3',
          ],
        },
      },
      {
        solve: {
          title: 'A new equilibrium price',
          prompt: 'A different toy market has demand Qd = 90 − 10P and supply Qs = 10 + 10P (P in dollars, Q in millions of bushels). Find the equilibrium price.',
          answer: 4,
          unit: 'dollars',
          hints: [
            'At equilibrium the two quantities are equal: set 90 − 10P = 10 + 10P.',
            'Collect the P terms: 80 = 20P. Divide by 20.',
          ],
          solution: 'Set Qd = Qs: 90 − 10P = 10 + 10P. Add 10P to both sides and subtract 10: 80 = 20P, so P = $4. Quantity: 90 − 40 = 50 million bushels; supply 10 + 40 = 50 ✓.',
          after: 'Nicely done. Always check by putting the price back into both equations. If the two quantities match, you have it.',
        },
      },
      {
        say: 'Back to the bumper crop. Price went from $5 to $3, and quantity from 70 to 90 million. Revenue is price times quantity.',
        board: {
          title: 'The bumper-crop paradox',
          lines: [
            'Before: $5 × 70 = $350 million',
            'After:  $3 × 90 = $270 million',
            'Farmers sold 29% more bushels and made 23% less money',
            'Inelastic demand: price falls by more than quantity rises',
          ],
        },
      },
      {
        check: {
          ask: 'A big crop raises the amount sold by 20%, and the price falls 30%. What happens to total farm revenue?',
          replies: [
            'It rises about 20%',
            'It stays the same',
            'It falls about 16%',
            'It falls 30%',
          ],
          right: 2,
          why: 'Multiply the changes: 1.20 × 0.70 = 0.84. Revenue is 84% of what it was, a 16% drop. Quantity and price both matter, so you can’t read it from either alone.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A neighbor says a bigger crop always means a bigger farm income. Explain why it might not.',
          look: ['inelastic', 'price', 'revenue', 'supply'],
          model: 'Demand for farm products is inelastic, so when everyone grows more, the price falls by a larger share than the quantity rises. Total revenue for the industry can drop even though there is more grain.',
        },
      },
      { say: 'One catch: this is the whole industry. One farm with a good crop while its neighbors had a drought can do well. Next time: your own costs.' },
    ],
    recap: [
      'Equilibrium is the price where the quantity wanted equals the quantity offered. A shortage pushes the price up; a surplus pushes it down.',
      'A price change moves you along a curve. Weather, costs and technology shift the whole supply curve.',
      'Demand for staple farm products is inelastic, so a big crop can pull the price down enough to cut total revenue.',
    ],
    words: [
      { term: 'demand', means: 'how much buyers will take at each price' },
      { term: 'supply', means: 'how much sellers will offer at each price' },
      { term: 'equilibrium price', means: 'the price where the quantity demanded equals the quantity supplied' },
      { term: 'shortage', means: 'buyers want more than is offered at that price' },
      { term: 'surplus', means: 'sellers offer more than buyers want at that price' },
      { term: 'shift', means: 'a move of the whole curve, caused by something other than price' },
      { term: 'inelastic', means: 'buyers change the quantity they buy only a little when the price changes' },
    ],
    homework: {
      deed: 'Track one farm commodity’s price and explain its last move',
      how: 'Pick a crop or animal product (corn, soybeans, wheat, milk, eggs). Find today’s price and the price a year ago on USDA’s Market News or a news site. Write the change in percent and one reason from this lesson: supply shift, demand shift or both. Five lines.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ag201-2',
    title: 'Costs, returns and breakeven prices',
    minutes: 13,
    goals: [
      'Sort a farm’s costs into variable and fixed',
      'Calculate a breakeven price and a breakeven yield',
      'Decide when it still pays to plant at a price below total cost',
    ],
    steps: [
      {
        say: 'Last time the market set the price. Today we ask what the farmer can do about it. The answer starts with knowing what a bushel costs you.',
        board: {
          title: 'Lesson 2: Costs and Breakeven',
          lines: [
            'Variable costs and fixed costs',
            'Cost per acre → cost per bushel',
            'Breakeven price and breakeven yield',
            'Plant or sit out when the price is low?',
          ],
        },
      },
      { say: 'Nell here lends to farmers. She says the best borrowers know their cost of production to the penny. The weakest know only what they hope to sell for.' },
      {
        say: 'Every cost goes in one of two piles.',
        board: {
          title: 'Two piles of cost',
          lines: [
            'Variable: changes with what you grow (seed, fertilizer, fuel)',
            'Fixed: owed whatever you grow (rent, depreciation, taxes)',
            'Total cost = variable + fixed',
            'Opportunity cost: what your own time and money could earn',
          ],
        },
      },
      { say: '“Fixed” doesn’t mean cheap or optional. It means this year’s planting decision doesn’t change it. Cash rent comes due even if you plant nothing.' },
      {
        say: 'Here is one acre of soybeans, with made-up round numbers. Copy it down: it is the model for every budget you’ll see.',
        board: {
          title: 'Soybeans, cost per acre',
          lines: [
            'Seed 60 + fertilizer 45 + chemicals 50 + fuel/repairs 55',
            '+ insurance and interest 35 = variable $245',
            'Land rent 200 + machinery depreciation 50 + overhead 15',
            '= fixed $265.  Total cost $510 an acre',
          ],
        },
      },
      {
        say: 'Now turn cost per acre into cost per bushel. Divide by how many bushels the acre gives. At 60 bushels, $510 ÷ 60 = $8.50.',
        board: {
          title: 'Breakeven price and yield',
          lines: [
            'Breakeven price = total cost per acre ÷ expected yield',
            '$510 ÷ 60 bu = $8.50 a bushel',
            'Breakeven yield = total cost per acre ÷ price',
            'At $10: $510 ÷ $10 = 51 bushels an acre',
          ],
        },
      },
      { say: 'Why bother? Because the market won’t tell you whether you’re winning. Only your own sheet will. Price minus your breakeven is your profit per bushel.' },
      { say: 'Same $510, two questions. “What price do I need?” and “What yield do I need at today’s price?” A farmer should be able to answer both from memory.' },
      {
        check: {
          ask: 'A field costs $480 an acre to farm in total and is expected to yield 48 bushels. What is the breakeven price?',
          replies: ['$0.10 a bushel', '$10.00 a bushel', '$432 a bushel', '$23,040 a bushel'],
          right: 1,
          why: '$480 ÷ 48 = $10. Dividing bushels by dollars flips it upside down. Subtracting gives you dollars, not a price per bushel.',
        },
      },
      {
        lab: {
          title: 'Sorting a cost sheet',
          at: 0,
          intro: 'Come to the demonstration table. Nell left a farm’s bills here. Sort each one, then we’ll add up the sheet.',
          steps: [
            {
              do: 'Pick up the seed bill',
              ask: 'Seed for this year’s crop. Variable or fixed?',
              replies: ['Variable', 'Fixed'],
              right: 0,
              why: 'Plant more acres, buy more seed. Plant none, buy none. Costs that move with what you grow are variable.',
            },
            {
              do: 'Pick up the cash rent receipt',
              ask: '$200 an acre, due in the spring. Variable or fixed?',
              replies: ['Variable', 'Fixed'],
              right: 1,
              why: 'The rent is owed whether you plant soybeans, corn or nothing. This year’s crop choice doesn’t change it, so it is fixed.',
            },
            {
              do: 'Pick up the drying fuel bill',
              ask: 'Propane to dry grain, charged per point of moisture removed. Variable or fixed?',
              replies: ['Variable', 'Fixed'],
              right: 0,
              why: 'A wetter, bigger crop burns more propane. It scales with the crop, so it is variable.',
            },
            {
              do: 'Pick up your own unpaid labor',
              ask: 'You work 600 hours on the farm and pay yourself no wage. Is that a cost?',
              replies: [
                'No, you paid no one',
                'Yes, your time could earn a wage elsewhere',
              ],
              right: 1,
              why: 'That is opportunity cost. A farm that pays nothing for the owner’s labor can look profitable and still lose to a job in town.',
            },
            {
              do: 'Add up the sheet',
              see: 'Variable costs total $245 an acre and fixed costs $265, so $510 in all. At 60 bushels, the breakeven is $8.50. Nell circles it in red.',
            },
          ],
          record: 'In your own words: why do lenders care about your cost per bushel?',
          after: 'That sheet is a lender’s first question. A farmer who can’t produce it is guessing.',
        },
      },
      {
        say: 'Now the hard case. Soybeans have dropped to $8.00 and your breakeven is $8.50. Do you plant?',
        board: {
          title: 'Plant at $8.00?',
          lines: [
            'Revenue: 60 bu × $8.00 = $480',
            'Variable cost: $245 → left to cover fixed: $235',
            'Fixed $265 is owed anyway: if you plant, loss = $30',
            'If you don’t plant, loss = the whole $265',
          ],
        },
      },
      { say: 'Planting loses $30 an acre. Sitting out loses $265. So in the short run, you plant. A price above variable cost helps pay the fixed bills.' },
      { say: 'But that only loses less. A farm that can’t cover its full cost over several years is on its way out. In the long run, price must cover total cost.' },
      {
        check: {
          ask: 'Soybeans are $7.00, yield 60 bu: revenue $420. Variable cost $245, fixed $265. Short run, what is the better choice?',
          replies: [
            'Plant: revenue covers variable cost, with $175 left toward fixed',
            'Sit out: the price is below total cost',
            'Plant: any price is fine',
            'Sit out: it loses money either way, so it is a tie',
          ],
          right: 0,
          why: 'Planting loses $90 an acre (420 − 510). Sitting out loses all $265. It is never a tie, and a price under variable cost ($245 ÷ 60 = $4.08 here) is the only time to sit out.',
        },
      },
      {
        solve: {
          title: 'Corn breakeven price',
          prompt: 'Corn costs $510 an acre in variable costs and $330 in fixed costs. You expect 210 bushels an acre. What is the breakeven price per bushel?',
          answer: 4,
          unit: 'dollars a bushel',
          hints: [
            'First find total cost per acre: variable plus fixed.',
            '$510 + $330 = $840. Now divide by the yield.',
          ],
          solution: 'Total cost = $510 + $330 = $840 an acre. Breakeven price = $840 ÷ 210 bushels = $4.00 a bushel.',
          after: 'That $4.00 is your line in the sand. Sell above it and you profit; below it and you lose.',
        },
      },
      {
        solve: {
          title: 'Corn breakeven yield',
          prompt: 'Same corn, $840 an acre in total cost. Cash price now is $4.80 a bushel. What yield, in bushels an acre, do you need to break even?',
          answer: 175,
          unit: 'bushels an acre',
          hints: [
            'Breakeven yield = total cost per acre ÷ price.',
            '$840 ÷ $4.80. Try 840 ÷ 4.8 = 175.',
          ],
          solution: 'Breakeven yield = $840 ÷ $4.80 = 175 bushels an acre. If the farm normally makes 210, it has a 35-bushel cushion.',
          after: 'That cushion, 35 bushels, is your margin of safety. Lenders like to see one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write in your own words why a farmer might plant a crop one year at a price below breakeven.',
          example: 'Because rent and machinery are owed anyway, planting at a price above variable cost loses less than leaving the land idle.',
        },
      },
      { say: 'Costs tell you what you need. Next time, why the price you’re waiting for swings so much from year to year.' },
    ],
    recap: [
      'Variable costs move with what you grow; fixed costs are owed anyway. Count your own unpaid labor as an opportunity cost.',
      'Breakeven price = total cost per acre ÷ expected yield. Breakeven yield = total cost per acre ÷ price.',
      'In the short run, plant if the price covers variable cost; in the long run, the price must cover total cost.',
    ],
    words: [
      { term: 'variable cost', means: 'a cost that changes with how much you grow, such as seed or fuel' },
      { term: 'fixed cost', means: 'a cost owed whatever you grow this year, such as rent or depreciation' },
      { term: 'total cost', means: 'variable cost plus fixed cost' },
      { term: 'opportunity cost', means: 'what your time or money could have earned in its next-best use' },
      { term: 'breakeven price', means: 'the price at which revenue just covers total cost' },
      { term: 'breakeven yield', means: 'the yield at which revenue just covers total cost at a given price' },
      { term: 'depreciation', means: 'the yearly loss in value of machinery and buildings as they age' },
    ],
    homework: {
      deed: 'Build a cost per bushel (or per unit) for one real product',
      how: 'Pick a crop or livestock product. Find a university extension crop budget for it (search “[your state] crop budget”) and read its costs per acre. Sort them into variable and fixed, then divide the total by the yield to get a breakeven price. Compare it with today’s price.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ag201-3',
    title: 'Why farm prices swing: weather, trade, storage',
    minutes: 13,
    goals: [
      'Explain why small changes in supply cause big changes in farm prices',
      'Say what stocks and storage do to a price over the year',
      'Name how trade and the dollar move what a farmer is paid',
    ],
    steps: [
      {
        say: 'Why does a farmer sell at $4 one year and $7 the next, when the field and the work were the same? Today is about that.',
        board: {
          title: 'Lesson 3: Why Prices Swing',
          lines: [
            'Weather and inelastic demand',
            'Stocks: the cushion',
            'Storage: the price over a year',
            'Trade, the dollar, and farmers’ own reactions',
          ],
        },
      },
      { say: 'In the summer of 2012 a drought hit the U.S. Corn Belt, and corn prices climbed to record highs. Yields fell, and grain got very expensive.' },
      { say: 'Two things made it violent. Demand for corn is inelastic. And nobody can grow more corn in July: the crop is planted, so supply cannot respond.' },
      {
        say: 'Here is the math of it. A rough rule for a short crop.',
        board: {
          title: 'How big is the price swing?',
          lines: [
            '% change in price ≈ % change in quantity ÷ elasticity',
            'Say demand elasticity is −0.25 (a toy number)',
            'A crop 10% short: −10 ÷ −0.25 = +40% in price',
            'A crop 10% big: price falls about 40%',
            'Inelastic demand → small crop swings → big price swings',
          ],
        },
      },
      {
        check: {
          ask: 'Demand elasticity is −0.5 for some food. A 10% short crop pushes the price up about how much?',
          replies: ['5%', '10%', '20%', '40%'],
          right: 2,
          why: '−10% ÷ −0.5 = +20%. The less buyers react (the smaller the elasticity), the bigger the price move needed to use up a shortage.',
        },
      },
      { say: 'The cushion against all this is stocks: grain carried over in bins from one year to the next.' },
      {
        say: 'Analysts watch one number above all. A big carryover soaks up a bad harvest. A small one leaves nothing to soak.',
        board: {
          title: 'Stocks-to-use ratio',
          lines: [
            'Ending stocks ÷ total use in the year',
            'Toy example: 1.5 billion bu ÷ 15 billion bu = 10%',
            'High ratio: plenty in the bin, prices calm and low',
            'Low ratio: any shortfall sends prices sharply higher',
          ],
        },
      },
      { say: 'Stocks also create the pattern within a year. Right after harvest there’s more grain than anyone needs for now, so cash prices tend to be lowest.' },
      {
        say: 'To store grain, someone has to be paid. The price should rise through the year to cover the cost, a gap the trade calls the carry.',
        board: {
          title: 'The cost of storing a bushel',
          lines: [
            'Interest on the grain’s value: $4.00 × 6% ÷ 12 = 2¢ a month',
            'Bin or elevator charge: say 3¢ a month',
            'Total 5¢ a month → 30¢ for six months',
            'Store only if the market pays more than that',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the price board across months',
          at: 1,
          intro: 'Back to the price board. It shows prices for delivery in different months. Learn to read the gap between them.',
          steps: [
            {
              do: 'Read December and July',
              see: 'Corn for December delivery shows $4.40. March shows $4.58, May $4.69, and July $4.77. Each later month costs more than the one before.',
            },
            {
              do: 'Find the carry',
              ask: 'How much does July pay above December?',
              replies: ['37¢', '17¢', '4.77¢'],
              right: 0,
              why: '$4.77 − $4.40 = $0.37. That gap, 37¢ over seven months, is what the market pays you to hold grain.',
            },
            {
              do: 'Weigh it against your costs',
              ask: 'Storing costs 5¢ a month. Is waiting seven months for July worth it?',
              replies: [
                'Yes, it pays a lot more than it costs',
                'Barely: 37¢ against 35¢ of cost',
                'No, it loses 35¢',
              ],
              right: 1,
              why: '7 × 5¢ = 35¢. You gain 2¢ a bushel, and you took on price risk for it. The market was paying only about what storage costs.',
            },
            {
              do: 'Watch the board flip after bad news',
              see: 'December jumps to $5.10 and July slips to $4.95. Now the nearby price is higher: an inverted market. It says buyers want grain now, so storing is no longer paid.',
            },
          ],
          record: 'In your own words: what does an inverted market tell a farmer with grain in the bin?',
          after: 'When the market pays you to wait, store. When it pays you to sell now, listen.',
        },
      },
      {
        solve: {
          title: 'A weather shock on price',
          prompt: 'Corn sells for $4.50. A drought cuts the crop 8%. If demand elasticity is −0.25, by what rule of thumb does the price rise? What is the new price?',
          answer: 5.94,
          tolerance: 0.02,
          unit: 'dollars a bushel',
          hints: [
            'Percent change in price ≈ −8 ÷ −0.25.',
            '−8 ÷ −0.25 = +32%. So the price is 4.50 × 1.32.',
          ],
          solution: '% change in price ≈ −8% ÷ −0.25 = +32%. New price = $4.50 × 1.32 = $5.94 a bushel. An 8% short crop brought about a 32% rise.',
          after: 'It’s only a rule of thumb, but it shows why markets lurch. That is the weather’s power over a price.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Two more forces. Trade first: a large share of U.S. soybeans, and a good share of corn and wheat, are sold abroad. Foreign demand is your demand.',
        board: {
          title: 'Trade and the dollar',
          lines: [
            'Exports add buyers; losing a market takes buyers away',
            'Tariffs make a crop dearer to foreign buyers',
            'Strong dollar: U.S. grain costs more in foreign money',
            'Big crops elsewhere (Brazil, Black Sea) compete with ours',
          ],
        },
      },
      { say: 'A farmer in Iowa can’t see any of it, yet a tariff announced overseas or a bumper harvest in Brazil can move the bid at his own elevator.' },
      {
        check: {
          ask: 'The U.S. dollar gets much stronger against other currencies. What is the likely effect on U.S. grain exports?',
          replies: [
            'They get cheaper for foreign buyers, so exports rise',
            'They get dearer for foreign buyers, so exports tend to fall',
            'No effect, since grain is priced in dollars',
            'Exports rise because the dollar is worth more',
          ],
          right: 1,
          why: 'A foreign buyer must spend more of her own money to get each dollar, so U.S. grain costs her more. Buying drops and U.S. prices soften.',
        },
      },
      { say: 'Finally, farmers themselves. High prices bring more acres next year, a bigger crop, and low prices. Then acres shrink. That’s the cobweb cycle.' },
      {
        check: {
          ask: 'Hog prices have been high for a year. Many farmers expand their herds. What would you expect about 18 months later?',
          replies: [
            'Prices climb higher still',
            'Prices fall back as the bigger supply arrives',
            'Prices stay exactly the same',
            'Farmers all quit hog farming',
          ],
          right: 1,
          why: 'High prices invite more production. By the time the extra animals reach market, supply has grown and the price drops. The lag between decision and product makes the cycle.',
        },
      },
      {
        solve: {
          title: 'Is storing worth it?',
          prompt: 'Corn is $4.00 at harvest. You can store it in a bin for 4¢ a bushel a month, and your money costs 6% a year. What price must the market pay in 4 months for you to break even on storing?',
          answer: 4.24,
          tolerance: 0.005,
          unit: 'dollars a bushel',
          hints: [
            'Interest per month: $4.00 × 0.06 ÷ 12 = $0.02.',
            'Monthly cost is 2¢ + 4¢ = 6¢. Four months: 24¢. Add to $4.00.',
          ],
          solution: 'Interest = $4.00 × 6% ÷ 12 = 2¢ a month. Bin cost 4¢. Total 6¢ a month × 4 months = 24¢. Breakeven sale price = $4.00 + $0.24 = $4.24.',
          after: 'If the market will pay $4.24 or more in four months, store it. If not, selling now beats storing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did corn prices spike in a drought, and what part did inelastic demand play?',
          look: ['inelastic', 'supply', 'stocks', 'price'],
          model: 'The drought cut supply, and the crop was already planted so supply could not respond. Because demand is inelastic, buyers would not cut back much, so the price had to rise a great deal to ration what was left. Low stocks made it worse.',
        },
      },
      { say: 'Next time we pull it together: if a farmer can’t set the price and can’t control the weather, what can he do? Risk, and the price taker.' },
    ],
    recap: [
      'Demand is inelastic and supply can’t respond inside a season, so small changes in the crop cause big changes in price.',
      'Stocks are the cushion. After harvest prices are lowest and tend to rise to cover storage costs, unless the market is inverted.',
      'Exports, tariffs, the dollar and other countries’ crops move the price, and farmers’ own planting responses make a cycle.',
    ],
    words: [
      { term: 'stocks', means: 'grain carried over in storage from one marketing year to the next' },
      { term: 'stocks-to-use', means: 'ending stocks divided by a year’s use: how big the cushion is' },
      { term: 'carry', means: 'the gap in price that pays for storing grain from one month to a later one' },
      { term: 'inverted market', means: 'one where nearby prices are above later ones: the market wants grain now' },
      { term: 'cobweb cycle', means: 'high prices bring more production, which later brings low prices, and back' },
      { term: 'tariff', means: 'a tax a country puts on imports' },
    ],
    homework: {
      deed: 'Read a real crop report and write what it says about stocks',
      how: 'Open USDA’s latest WASDE report (World Agricultural Supply and Demand Estimates). Find U.S. corn or soybeans: ending stocks and total use. Compute the stocks-to-use ratio with a calculator. Write two sentences: is the cushion large or small, and what might that mean for prices?',
      link: 'https://www.usda.gov/oce/commodity-markets/wasde',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ag201-4',
    title: 'Risk and the farmer as a price taker',
    minutes: 13,
    goals: [
      'Explain why a typical farm is a price taker and what it can still control',
      'Name the five kinds of risk a farm faces',
      'Work out a simple crop insurance payment',
    ],
    steps: [
      {
        say: 'You know why prices swing, and you know your costs. Last question: with so little control, how does a farmer survive? Start with the price taker.',
        board: {
          title: 'Lesson 4: Risk and the Price Taker',
          lines: [
            'Price takers and price makers',
            'The technology treadmill',
            'Five kinds of farm risk',
            'Tools for managing risk, including crop insurance',
          ],
        },
      },
      { say: 'A steel mill posts a price and customers take it or leave it. A corn farmer takes whatever the market gives. One is a price maker, one a price taker.' },
      {
        say: 'Why is the farmer small? Look at how little one farm is.',
        board: {
          title: 'Why the farmer takes the price',
          lines: [
            'Thousands of sellers, each one tiny',
            'The product is the same: a bushel of No. 2 corn is a bushel',
            'A big farm: 400,000 bu of a crop near 15 billion bu',
            'That is about 0.003% of the market',
          ],
        },
      },
      { say: 'If you grew twice as much, or none, the price wouldn’t notice. Nobody pays you extra because your corn came from your farm. It’s a commodity.' },
      { say: 'So what is in your control? Your costs, your yields, when and how you sell, how big you are. Not the price. Good managers work on what they can reach.' },
      {
        say: 'Here is a trap economists call the technology treadmill.',
        board: {
          title: 'The technology treadmill',
          lines: [
            'A better seed or machine cuts one farm’s cost',
            'Early adopters profit, since price hasn’t moved',
            'Others copy; total supply rises; price falls',
            'Everyone has the new cost, and the extra profit is gone',
            'Those who don’t adopt are squeezed out',
          ],
        },
      },
      {
        check: {
          ask: 'Corn is a commodity and your farm is tiny. Which of these can you control to raise your profit per bushel?',
          replies: [
            'The price the elevator pays',
            'Your cost to grow each bushel',
            'The weather',
            'What other farms charge',
          ],
          right: 1,
          why: 'A price taker works on the side of the ledger that is his own: cost per bushel, yield and the timing and method of selling. The price is set by the whole market.',
        },
      },
      {
        say: 'Risk is not the same as bad luck. It means outcomes you can’t be sure of. Farms face five kinds, and it helps to name them.',
        board: {
          title: 'Five kinds of farm risk',
          lines: [
            'Production: weather, pests, disease, machinery breakdowns',
            'Price: the price falls before you sell',
            'Financial: interest rates rise, a lender calls a loan',
            'Institutional: laws, rules and programs change',
            'Human: illness, injury, family trouble, a key worker quits',
          ],
        },
      },
      {
        lab: {
          title: 'The loan officer’s risk list',
          at: 0,
          intro: 'Nell keeps a card file of troubles farmers brought her. Sort each into its kind of risk.',
          steps: [
            {
              do: 'Read the hailstorm card',
              ask: 'A hailstorm flattens half a soybean field in July. What kind of risk is it?',
              replies: ['Production', 'Price', 'Human', 'Financial'],
              right: 0,
              why: 'Weather hitting the crop is production risk: it changes how much you grow, not what it sells for.',
            },
            {
              do: 'Read the interest card',
              ask: 'The rate on a farm’s operating loan rises 2 points. Which kind?',
              replies: ['Production', 'Institutional', 'Financial', 'Price'],
              right: 2,
              why: 'The cost of borrowed money is financial risk. The more a farm borrows, the more it is exposed to it.',
            },
            {
              do: 'Read the broken-leg card',
              ask: 'The only operator breaks a leg at harvest. Which kind?',
              replies: ['Human', 'Price', 'Institutional', 'Production'],
              right: 0,
              why: 'People are part of the farm. Illness, injury or a death hits a small farm hard, which is why succession and backup plans matter.',
            },
            {
              do: 'Read the new-rule card',
              ask: 'A government program ends, and with it a payment the farm counted on. Which kind?',
              replies: ['Financial', 'Institutional', 'Price', 'Human'],
              right: 1,
              why: 'Changes in law, policy or programs are institutional risk. A farm can’t vote it away, only plan for it.',
            },
          ],
          record: 'In your own words: which of the five risks worries you most on a farm, and why?',
          after: 'Naming a risk is the first step toward managing it. A lender wants to hear which ones you’ve named.',
        },
      },
      { say: 'You can’t remove risk. You pick which risks to keep and which to pass on, and what you give up to pass them on.' },
      {
        say: 'Here is the toolbox. Each tool covers some risks and costs something.',
        board: {
          title: 'Tools to manage risk',
          lines: [
            'Diversify: grow different things that don’t fail together',
            'Insurance: pay a premium; get paid in a bad year',
            'Contracts: lock in a price or a buyer ahead of time',
            'Hedging with futures or options (AGBU 302)',
            'Reserves: cash on hand, and low fixed costs and debt',
          ],
        },
      },
      { say: 'U.S. crop insurance: USDA’s Risk Management Agency sets the rules, private agents sell the policies, and the government pays part of the premium.' },
      {
        say: 'Here is a simple one, called yield protection. Your farm’s average yield, the APH, sets the guarantee. Study the example.',
        board: {
          title: 'Yield protection, one acre',
          lines: [
            'Average yield (APH) 200 bu; coverage level 75%',
            'Guarantee: 200 × 0.75 = 150 bu an acre',
            'Price used: $4.50 (set before planting)',
            'Actual yield 120 bu → shortfall 150 − 120 = 30 bu',
            'Payment: 30 × $4.50 = $135 an acre',
          ],
        },
      },
      {
        solve: {
          title: 'An insurance payment',
          prompt: 'A farm’s average yield is 180 bushels an acre. It buys yield protection at 70% coverage with a price of $4.50. A drought leaves 110 bushels an acre. What does the policy pay per acre?',
          answer: 72,
          unit: 'dollars an acre',
          hints: [
            'The guarantee is 180 × 0.70.',
            'Guarantee 126 bu minus actual 110 bu = 16 bu short. Times $4.50.',
          ],
          solution: 'Guarantee = 180 × 0.70 = 126 bushels. Shortfall = 126 − 110 = 16 bushels. Payment = 16 × $4.50 = $72 an acre.',
          after: '$72 an acre is not a profit. Insurance sets a floor so one bad year doesn’t end the farm.',
        },
      },
      {
        check: {
          ask: 'A farm grows only corn. Another grows corn and soybeans. When does the second farm lower its risk?',
          replies: [
            'When both crops are hurt by the same weather at once',
            'Always, since two crops always means less risk',
            'When the crops’ results don’t move together',
            'Never, since the farm still faces price risk',
          ],
          right: 2,
          why: 'Diversifying helps when one enterprise’s bad year is another’s ordinary one. Two crops hurt by the same drought at the same time share the risk and lower it little.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is a price taker, and what can one still do to manage the money side of the farm?',
          look: ['price taker', 'cost', 'risk', 'insurance'],
          model: 'A price taker sells a commodity in a market so large that one farm can’t move the price. It can still control its costs, yields and how and when it sells, and it can manage risk by diversifying, insuring, contracting and keeping reserves.',
        },
      },
      { say: 'That’s AG 201: the market sets the price, you set your costs, and good management means knowing both. AGBU 301 and 302 build on it.' },
    ],
    recap: [
      'A typical farm sells a commodity in a huge market, so it is a price taker. It controls costs, yields, timing and size, not the price.',
      'The technology treadmill: a new technology helps early adopters, then falls to everyone as supply grows and the price drops.',
      'Farms face production, price, financial, institutional and human risk. Manage them with diversifying, insurance, contracts, hedging and reserves.',
    ],
    words: [
      { term: 'price taker', means: 'a seller too small to affect the market price, who must accept it' },
      { term: 'commodity', means: 'a product that is the same whoever grew it, such as No. 2 corn' },
      { term: 'technology treadmill', means: 'the cycle where a gain from new technology is lost as everyone adopts it and prices fall' },
      { term: 'production risk', means: 'the chance that yields or output turn out low or high' },
      { term: 'diversify', means: 'spread a farm across enterprises that do not fail together' },
      { term: 'APH', means: 'actual production history: a farm’s average yield, used to set an insurance guarantee' },
      { term: 'premium', means: 'the price paid for an insurance policy' },
    ],
    homework: {
      deed: 'Write a one-page risk list for a farm you know or a model farm',
      how: 'Pick a real farm (a relative’s, a neighbor’s, or a farm profile online). List one risk it faces in each of the five kinds, and one tool it uses, or could use, for each. A short table is fine: kind, risk, tool.',
      link: 'https://www.rma.usda.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ag201-5',
    title: 'Practice: shifts, new prices and elasticity',
    minutes: 13,
    goals: [
      'Work a market through a shock and find the new price and revenue',
      'Calculate an elasticity from two prices and two quantities',
      'Catch the common slips before you hand in an answer',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the tools. Now we use them until they feel like yours. Today: shocks, new prices and elasticity.',
        board: {
          title: 'AG 201 · Lesson 5: Practice with markets',
          lines: [
            'A worked shock, step by step',
            'Two of your own, then a check',
            'Elasticity from real-looking numbers',
            'The slips everyone makes, and how to catch them',
          ],
        },
      },
      { say: 'My rule for any problem: write down what you know, say what is asked, work it, then check it. Skip the last step and you will pay for it.' },
      {
        say: 'Worked case. Toy corn market: demand Qd = 140 − 10P, supply Qs = 20 + 10P. Find the starting price, then hit it with a drought.',
        board: {
          title: 'Worked case: before the drought',
          lines: [
            'Qd = Qs → 140 − 10P = 20 + 10P',
            '120 = 20P → P = $6',
            'Q = 140 − 60 = 80 million bushels',
            'Revenue = $6 × 80 = $480 million',
          ],
        },
      },
      {
        say: 'Now the drought cuts supply by 20 at every price. New supply: Qs = 0 + 10P. Same method, new equation.',
        board: {
          title: 'Worked case: after the drought',
          lines: [
            '140 − 10P = 10P → 140 = 20P → P = $7',
            'Q = 140 − 70 = 70 million bushels',
            'Check supply: 10 × 7 = 70 ✓',
            'Revenue = $7 × 70 = $490 million',
          ],
        },
      },
      { say: 'Look at the revenue. The crop got smaller and the industry made slightly more. In lesson one a big crop cut revenue. A short crop can do the opposite.' },
      { say: 'It is the same inelastic demand working both ways. Remember this when someone says a drought is only bad news for farmers. It depends who had a crop.' },
      { say: 'Your turn now. Same method as mine: write the two equations equal, solve, then put the price back in. Take your time.' },
      {
        solve: {
          title: 'Your turn: a bigger shock',
          prompt: 'Demand is Qd = 200 − 20P. Supply was Qs = 40 + 20P, but a drought changes it to Qs = −20 + 20P. Find the new equilibrium price.',
          answer: 5.5,
          unit: 'dollars',
          hints: [
            'Set the two equal: 200 − 20P = −20 + 20P.',
            'Add 20P and add 20: 220 = 40P. Divide by 40.',
          ],
          solution: '200 − 20P = −20 + 20P → 220 = 40P → P = $5.50. Check: demand 200 − 110 = 90; supply −20 + 110 = 90 ✓. The old price was $4.',
          after: 'Good. The check is the proof. If the two quantities match, you did it right.',
        },
      },
      {
        check: {
          ask: 'Export buyers want more U.S. corn at every price. What happens to the market?',
          replies: [
            'The demand curve shifts right: higher price and more sold',
            'The supply curve shifts right: lower price',
            'Nothing moves, since only price moves the curves',
            'Demand shifts left and the price falls',
          ],
          right: 0,
          why: 'More wanted at every price is a rightward shift of demand. With supply unchanged, the price rises and so does the amount sold.',
        },
      },
      {
        say: 'Now elasticity from numbers, the way an analyst gets it. Take percent changes, always from the starting point, then divide.',
        board: {
          title: 'Elasticity from two points',
          lines: [
            'Price $4.00 → $4.40: +10%',
            'Quantity 100 → 97: −3%',
            'Elasticity = −3 ÷ 10 = −0.3',
            'Size under 1: inelastic',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: find the elasticity',
          prompt: 'A food price rises from $5.00 to $5.50. Quantity bought falls from 200 to 190 units. Find the size of the elasticity (ignore the minus sign).',
          answer: 0.5,
          accept: ['-0.5', '−0.5'],
          hints: [
            'Price change: 0.50 ÷ 5.00 = 10%. Quantity change: 10 ÷ 200 = ?',
            'Quantity fell 5%. Divide 5 by 10.',
          ],
          solution: 'Price +10% (0.50 ÷ 5.00). Quantity −5% (10 ÷ 200). Elasticity = −5 ÷ 10 = −0.5, size 0.5. Under 1, so inelastic.',
          after: 'Half a percent of quantity for each percent of price. That is how staples behave.',
        },
      },
      { say: 'Here are the slips I see every year. Sliding along a curve when the question asks for a shift. Dividing by the wrong base.' },
      { say: 'Another one: forgetting which way a drought pushes supply. Less is offered at every price, so the curve moves left, and the price goes up.' },
      {
        say: 'Keep this list taped inside your notebook. Most lost marks in a farm economics course are on it.',
        board: {
          title: 'Five slips to catch',
          lines: [
            'Price change moves ALONG a curve; other things SHIFT it',
            'Percent change uses the STARTING number as base',
            'Put the price back into BOTH equations',
            'Revenue = price × quantity: check both moved',
            'Does the answer make sense for this crop?',
          ],
        },
      },
      {
        check: {
          ask: 'You solve for P and get $45 for a toy corn market whose prices have been near $5. What do you do?',
          replies: [
            'Report $45; the math is the math',
            'Recheck for a slip, such as a dropped decimal or a sign error',
            'Round it to $5 to be safe',
            'Assume the market is broken',
          ],
          right: 1,
          why: 'A wildly unreasonable answer is a signal, not a result. Retrace your algebra and put the price back into both equations before you trust it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own four-step routine for checking a market problem. Use your own words, in the order you will do them.',
          example: '1. Write what I know. 2. Say what is asked. 3. Work it. 4. Put the answer back and ask if it is reasonable.',
        },
      },
      { say: 'Homework asks you to hunt a real shock in the news and walk it through. Real markets are messier than a toy, but the same logic runs under them.' },
      { say: 'Next time: whole-farm budgets, where one wrong cell costs real money.' },
    ],
    recap: [
      'Set Qd equal to Qs, solve for P, then put P back into both equations to prove it.',
      'A shift of supply or demand moves the equilibrium. A short crop can raise industry revenue when demand is inelastic.',
      'Elasticity is the percent change in quantity divided by the percent change in price, using starting numbers as the base.',
    ],
    words: [
      { term: 'rightward shift', means: 'a change that makes buyers want or sellers offer more at every price' },
      { term: 'equilibrium', means: 'the price and quantity where the amount wanted equals the amount offered' },
      { term: 'elasticity', means: 'percent change in quantity divided by percent change in price' },
      { term: 'base', means: 'the starting number a percent change is figured against' },
      { term: 'sanity check', means: 'asking whether an answer is reasonable before you trust it' },
    ],
    homework: {
      deed: 'Walk one real farm-market news story through supply and demand',
      how: '1) Find a news story or USDA report about a crop or animal price moving (try USDA Market News or a farm news site). 2) Write the story’s main event in one line. 3) Say whether it shifted supply or demand, and which way. 4) Predict the price direction and compare with what happened. 5) Note one thing you could not explain. Keep it to half a page.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ag201-6',
    title: 'Practice: a whole-farm budget',
    minutes: 13,
    goals: [
      'Scale per-acre budgets up to a whole farm',
      'Show how one price change moves the farm’s total return',
      'Spot the cost mistakes that make a budget lie',
    ],
    steps: [
      {
        say: 'Lesson two gave you cost per acre. A farm is many acres and more than one crop. Today we build the whole farm’s numbers, and we get it right.',
        board: {
          title: 'AG 201 · Lesson 6: A whole-farm budget',
          lines: [
            'Per acre × acres = per farm',
            'Margin over total cost',
            'Pay for your own labor on paper',
            'Four mistakes that make a budget lie',
          ],
        },
      },
      { say: 'Meet the Brooks farm: 300 acres of rented ground, half corn, half soybeans. It is invented, but the shape is real. We use lesson two’s costs.' },
      {
        say: 'Corn costs $840 an acre in all and yields 210 bushels. Soybeans cost $510 and yield 60. Price assumptions: corn $4.50, soybeans $10.50.',
        board: {
          title: 'Margin per acre',
          lines: [
            'Corn: 210 × $4.50 = $945 − $840 = $105',
            'Soybeans: 60 × $10.50 = $630 − $510 = $120',
            'Margin = revenue − total cost',
            'Same method for every crop on the farm',
          ],
        },
      },
      {
        say: 'Now multiply by acres. This is where small errors turn into big ones.',
        board: {
          title: 'Margin for the farm',
          lines: [
            'Corn: 150 acres × $105 = $15,750',
            'Soybeans: 150 acres × $120 = $18,000',
            'Farm margin = $33,750',
            'Units: dollars an acre × acres = dollars',
          ],
        },
      },
      { say: 'Is $33,750 the farmer’s pay? Not quite. The family worked about 1,200 hours. If a job in town pays $20 an hour, that labor is worth $24,000.' },
      {
        say: 'This is the opportunity cost from lesson two, now with a number. Subtract it and see what the farm earns for the risk and the management.',
        board: {
          title: 'Return after paying yourself',
          lines: [
            'Farm margin $33,750',
            'Owner labor: 1,200 h × $20 = $24,000',
            'Left for management and risk: $9,750',
            'Positive, but thin',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the farm margin',
          prompt: 'A 200-acre farm is 120 acres of corn and 80 acres of soybeans. Margins are $105 an acre on corn and $120 on soybeans. What is the farm margin?',
          answer: 22200,
          unit: 'dollars',
          hints: [
            'Corn: 120 acres × $105. Soybeans: 80 acres × $120.',
            '120 × 105 = 12,600. 80 × 120 = 9,600. Add them.',
          ],
          solution: 'Corn: 120 × $105 = $12,600. Soybeans: 80 × $120 = $9,600. Total = $22,200.',
          after: 'Good. Same steps each time: margin per acre, times acres, then add.',
        },
      },
      { say: 'Now stress it. Corn falls from $4.50 to $4.00. How far does the Brooks farm’s margin fall? Do not guess. Work it.' },
      { say: 'Watch the units as you go: dollars an acre for each crop, then acres, then dollars. A budget that mixes them is the most common way to be wrong.' },
      {
        solve: {
          title: 'Your turn: corn falls to $4.00',
          prompt: 'On the Brooks farm (150 acres corn at 210 bu, 150 acres soybeans at $120 margin), corn drops to $4.00 with costs unchanged. What is the new farm margin?',
          answer: 18000,
          unit: 'dollars',
          hints: [
            'Corn revenue per acre: 210 × $4.00 = $840. Total cost is $840.',
            'Corn margin is now $0. Only soybeans earn: 150 × $120.',
          ],
          solution: 'Corn: 210 × $4.00 = $840 an acre, minus $840 cost = $0. Soybeans still earn 150 × $120 = $18,000. Farm margin = $18,000.',
          after: 'Fifty cents on corn wiped out $15,750. Price risk is not abstract. It is a line in the budget.',
        },
      },
      {
        check: {
          ask: 'A budget lists a $30,000 loan payment that includes $22,000 of principal. How much belongs in the cost of producing the crop?',
          replies: [
            'The full $30,000',
            'Only the $8,000 of interest',
            'Only the $22,000 of principal',
            'None, since loans are not costs',
          ],
          right: 1,
          why: 'Interest is a cost of doing business. Principal repays money already spent and is not an expense. It still matters for cash flow, but not for cost.',
        },
      },
      { say: 'Four mistakes I check first in any budget: a best-ever yield instead of an average one, missing overhead, unpaid labor, and principal counted as cost.' },
      { say: 'Lenders know these four. When Nell sees a budget with a perfect yield and no overhead, she doesn’t say no. She asks for the records behind it.' },
      {
        check: {
          ask: 'A neighbor budgets with his single best yield, 240 bushels, though his average is 205. What happens to his breakeven price?',
          replies: [
            'It looks lower than it really is',
            'It looks higher than it really is',
            'It is unaffected by yield',
            'It cancels out against costs',
          ],
          right: 0,
          why: 'Breakeven price is cost ÷ yield. A bigger yield in the denominator gives a lower, flattering price. Use an average, or say it is a best case.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should a farm budget include a wage for the owner’s own labor?',
          look: ['labor', 'opportunity', 'job', 'profit'],
          model: 'The owner’s time could earn a wage elsewhere, so it is a real cost. A budget that leaves it out can look profitable while the family would do better with a job in town.',
        },
      },
      { say: 'Your homework builds one of these in a spreadsheet. Use formulas, so that changing a price changes every number that depends on it.' },
      { say: 'Then you will have it. Next unit: how people paid to do this actually work, starting with the loan officer’s desk.' },
    ],
    recap: [
      'Whole-farm margin is margin per acre times acres, added over each crop. Keep the units straight: dollars an acre times acres is dollars.',
      'Put a wage on the owner’s labor to see what is left for management and risk.',
      'Check budgets for a best-case yield, missing overhead, unpaid labor and principal counted as cost.',
    ],
    words: [
      { term: 'margin', means: 'revenue minus total cost, per acre or for the whole farm' },
      { term: 'whole-farm budget', means: 'the budget for every enterprise on the farm added together' },
      { term: 'opportunity cost', means: 'what your own time or money could have earned elsewhere' },
      { term: 'overhead', means: 'general costs not tied to one crop, such as insurance and office' },
      { term: 'principal', means: 'the part of a loan payment that repays the amount borrowed' },
    ],
    homework: {
      deed: 'Build a two-crop whole-farm budget in a spreadsheet',
      how: '1) Open a spreadsheet (Excel or Google Sheets). 2) Make a row each for corn and soybeans: acres, yield, price, revenue, total cost per acre, margin per acre, margin for the farm. 3) Use lesson two’s costs and a 200-acre farm of your choosing. 4) Use formulas, not typed totals. 5) Change corn’s price by 50 cents and record what happens to the farm margin.',
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ag201-7',
    title: 'Practice: marginal thinking and partial budgets',
    minutes: 13,
    goals: [
      'Judge a change by what it adds and what it costs, not by averages',
      'Fill in a partial budget for a simple decision',
      'Find the yield gain a change must deliver just to pay for itself',
    ],
    steps: [
      {
        say: 'A whole budget tells you where you are. Most decisions ask something smaller: should I add one more thing? Today’s skill is thinking at the margin.',
        board: {
          title: 'AG 201 · Lesson 7: Thinking at the margin',
          lines: [
            'The next unit, not the average',
            'The partial budget: four boxes',
            'Break-even yield for a change',
            'Diminishing returns',
          ],
        },
      },
      { say: 'Say a farmer applies 120 pounds of nitrogen on corn. Should he apply 30 more? His average cost per bushel can’t tell him. Only the extra can.' },
      {
        say: 'Economists call it marginal: the extra cost and extra return of one more step. If the extra return beats the extra cost, take the step.',
        board: {
          title: 'The marginal rule',
          lines: [
            'Marginal cost: what the next step adds to cost',
            'Marginal return: what the next step adds to revenue',
            'Do it if marginal return > marginal cost',
            'Stop where they are about equal',
          ],
        },
      },
      {
        say: 'The farm’s tool for this is the partial budget. It looks only at what changes, in four boxes. Everything unchanged stays out.',
        board: {
          title: 'The partial budget',
          lines: [
            'Added returns: new income from the change',
            'Reduced costs: costs the change saves',
            'Added costs: new costs the change creates',
            'Reduced returns: income the change gives up',
            'Net = (added returns + reduced costs) − (the other two)',
          ],
        },
      },
      {
        say: 'Worked case. Extra nitrogen costs $0.60 a pound and corn sells at $4.20. A 30-pound step costs $18 an acre. It adds 5 bushels.',
        board: {
          title: 'First 30 pounds',
          lines: [
            'Added cost: 30 lb × $0.60 = $18',
            'Added return: 5 bu × $4.20 = $21',
            'Net = $21 − $18 = +$3 an acre',
            'Worth it, barely',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the next 30 pounds',
          prompt: 'The next 30 pounds costs the same $18 an acre but adds only 2 bushels, at $4.20. How many dollars an acre does this step LOSE?',
          answer: 9.6,
          unit: 'dollars an acre',
          hints: [
            'Added return: 2 bushels × $4.20.',
            '$8.40 earned, $18 spent. The difference is the loss.',
          ],
          solution: 'Added return = 2 × $4.20 = $8.40. Added cost = $18. Net = 8.40 − 18 = −$9.60, a loss of $9.60 an acre.',
          after: 'Each pound brings less than the last. That is diminishing returns, and it is why more is not always better.',
        },
      },
      { say: 'Land-grant universities publish nitrogen rate tools built on this idea. They find the rate where the next pound stops paying.' },
      {
        check: {
          ask: 'Fertilizer costs $0.60 a pound, corn $4.20 a bushel. What is the break-even gain for a $18 step?',
          replies: ['About 2.1 bushels', 'About 4.3 bushels', 'About 7.6 bushels', 'About 18 bushels'],
          right: 1,
          why: 'Break-even gain = added cost ÷ price = $18 ÷ $4.20 = 4.29 bushels. Below that, the step loses money. Above it, the step pays.',
        },
      },
      { say: 'That check gives you a clean tool. Cost of the change divided by the price is the extra output you need. Compare it with what you honestly expect.' },
      { say: 'Farmers use it all the time, in the shop or in the seed catalog. A change that needs a miracle to pay is probably not worth making.' },
      {
        solve: {
          title: 'Your turn: a new hybrid',
          prompt: 'A new soybean variety costs $12 an acre more for seed. Soybeans sell at $10. How many extra bushels an acre must it yield just to break even?',
          answer: 1.2,
          unit: 'bushels an acre',
          hints: [
            'Break-even gain = added cost ÷ price.',
            '$12 ÷ $10 = ?',
          ],
          solution: 'Break-even gain = $12 ÷ $10 = 1.2 bushels an acre. If you expect more than that, the seed pays.',
          after: 'Now the honest part: do you believe 1.2? Check university trial data before you decide.',
        },
      },
      {
        check: {
          ask: 'A partial budget for dropping a crop shows added returns $0, reduced costs $4,000, added costs $0, reduced returns $9,000. What is the net?',
          replies: ['+$13,000', '+$5,000', '−$5,000', '−$13,000'],
          right: 2,
          why: '(0 + 4,000) − (0 + 9,000) = −$5,000. Giving up $9,000 of income to save $4,000 of cost loses $5,000.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a choice in your own life, such as a class, a purchase or a habit. Write its marginal cost and marginal return in your own words.',
          example: 'An extra tutoring hour costs $20 and I expect about one more point on the test. Is that worth it to me?',
        },
      },
      { say: 'One warning. Marginal analysis only counts what you can put numbers on. A farmer’s soil, time and stress matter too. Use the math, then use judgment.' },
      { say: 'Another: use honest numbers. A seed company’s best trial is not your field’s average. Ask for several years and several places.' },
      { say: 'Homework is a partial budget on a decision you pick. Keep it small and use real prices.' },
      { say: 'Next lesson closes the unit with risk, the math of what happens in a bad year.' },
    ],
    recap: [
      'Decide at the margin: take a step if what it adds to revenue is more than what it adds to cost.',
      'A partial budget lists only what changes: added returns, reduced costs, added costs and reduced returns.',
      'Break-even gain is added cost divided by price. Compare it with the gain you honestly expect.',
    ],
    words: [
      { term: 'marginal', means: 'the extra cost or extra return from one more unit or step' },
      { term: 'partial budget', means: 'a budget of only what changes when a choice is made' },
      { term: 'diminishing returns', means: 'each extra unit of input adds less than the one before' },
      { term: 'break-even gain', means: 'the extra output a change must give just to pay for itself' },
    ],
    homework: {
      deed: 'Fill in a partial budget for one real farm decision',
      how: '1) Pick a decision: a pricier seed, an added fertilizer pass, or dropping one crop. 2) Look up two real numbers, such as a seed price and a crop price, from an extension budget or seed catalog. 3) Make a four-box partial budget in a spreadsheet or on paper. 4) Compute the net and the break-even gain. 5) Write one sentence saying what you would do and why.',
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ag201-8',
    title: 'Practice: risk math and checking your work',
    minutes: 13,
    goals: [
      'Work out a bad year with and without insurance',
      'Show with numbers why a mix of crops can cut a farm’s worst year',
      'Run a short checklist that catches errors in your own budget',
    ],
    steps: [
      {
        say: 'Last lesson of unit two. We turn risk into arithmetic and then practice hunting errors, because a risk number you can’t trust is worse than none.',
        board: {
          title: 'AG 201 · Lesson 8: Risk math and checks',
          lines: [
            'A bad year, worked three ways',
            'Insurance: what it pays and what it costs',
            'A mix of crops and the worst year',
            'The error hunt',
          ],
        },
      },
      { say: 'Take the Brooks farm’s corn, costing $840 an acre. A drought cuts the yield to 120 bushels, and corn is worth $4.50. Here is the damage.' },
      {
        say: 'First, with no insurance. Revenue is 120 × $4.50 = $540. Cost is $840. The farm loses $300 on every acre of corn.',
        board: {
          title: 'The bad year, no insurance',
          lines: [
            'Revenue: 120 bu × $4.50 = $540',
            'Cost: $840',
            'Loss: $540 − $840 = −$300 an acre',
            '150 acres: −$45,000',
          ],
        },
      },
      {
        say: 'Now add yield protection: an insurer’s record yield of 200, 75% coverage, price $4.50, and a farmer-paid premium of $12 an acre.',
        board: {
          title: 'The bad year, with insurance',
          lines: [
            'Guarantee: 200 × 0.75 = 150 bu',
            'Shortfall: 150 − 120 = 30 bu → pays $135',
            'Revenue $540 + payment $135 − premium $12',
            '= $663. Cost $840 → −$177 an acre',
          ],
        },
      },
      { say: 'Insurance cut the loss from $300 to $177. It did not erase it. It is a floor under the farm, not a profit. In a good year the premium is simply gone.' },
      {
        check: {
          ask: 'A year goes well: yield is above the guarantee and the policy pays nothing. What happened to the premium?',
          replies: ['It is refunded', 'It is spent, and that is the price of the floor', 'It becomes profit', 'It is added to next year’s guarantee'],
          right: 1,
          why: 'Insurance is paid for whether or not it is used, like car insurance in a year without a crash. The premium bought the protection, not a payout.',
        },
      },
      {
        solve: {
          title: 'Your turn: net result with insurance',
          prompt: 'Corn costs $840 an acre. Yield is 100 bushels at $4.50. Yield protection with a 150-bu guarantee pays for the shortfall at $4.50, and the premium is $12 an acre. What is the net result per acre? Give the loss as a positive number.',
          answer: 177,
          accept: ['-177', '−177'],
          unit: 'dollars lost an acre',
          hints: [
            'Revenue is 100 × $4.50. The payment covers (150 − 100) × $4.50.',
            '450 + 225 − 12 = 663. Compare with $840.',
          ],
          solution: 'Revenue = 100 × $4.50 = $450. Payment = 50 × $4.50 = $225. Premium $12. Net income = 450 + 225 − 12 = $663. Minus $840 cost = −$177.',
          after: 'Interesting. The loss is the same $177, because below the guarantee insurance pays back every missing bushel at the same price. Note why.',
        },
      },
      {
        check: {
          ask: 'In that problem, a worse yield (100 instead of 120) left the net loss the same. Why?',
          replies: [
            'The premium rose',
            'Each missing bushel was paid back at the same price, up to the guarantee',
            'The price changed',
            'The cost fell',
          ],
          right: 1,
          why: 'Below the guarantee, each lost bushel is replaced at the insured price, so revenue plus payment is fixed at 150 × $4.50 = $675. The farm’s loss is then locked at that floor, less premium.',
        },
      },
      {
        check: {
          ask: 'Farm A plants only corn. Farm B splits half corn and half soybeans. Both face a drought hurting corn most. Which has the smaller worst-year loss?',
          replies: ['Farm A', 'Farm B', 'They are the same', 'Cannot tell without prices'],
          right: 1,
          why: 'Farm B has half its ground in a crop hurt less, so its worst year is softer. The gain is larger the less the two crops move together.',
        },
      },
      { say: 'Now diversification, in numbers. A 200-acre farm. In a drought, corn loses $120 an acre. Soybeans, hit less, still earn $30.' },
      {
        solve: {
          title: 'Your turn: the mix and the worst year',
          prompt: 'In a drought year corn margin is −$120 an acre and soybean margin is +$30. A 200-acre farm plants 100 acres of each. By how many dollars does the farm lose in total? Give the loss as a positive number.',
          answer: 9000,
          accept: ['-9000', '−9000'],
          unit: 'dollars lost',
          hints: [
            'Corn: 100 × −$120. Soybeans: 100 × +$30.',
            '−12,000 + 3,000 = −9,000. All corn would be −24,000.',
          ],
          solution: 'Corn: 100 × (−$120) = −$12,000. Soybeans: 100 × $30 = +$3,000. Total = −$9,000, a loss of $9,000. All corn would have lost 200 × $120 = $24,000.',
          after: 'A mix of crops cut the worst year from $24,000 to $9,000. That is diversification at work, because the crops did not fail equally.',
        },
      },
      { say: 'To close, the error hunt. Here are the five checks I run on every budget before I trust it. I have caught real mistakes with each of them.' },
      { say: 'Real farms do not split in half on a whim. They also weigh rotations, machinery and which crop they know. Risk is one reason among several.' },
      { say: 'Most budget mistakes are small and boring: a dropped decimal, a total that skips a row, dollars added to dollars an acre. Careful beats clever.' },
      {
        say: 'Copy these into your notebook. They take two minutes, and they are cheaper than being wrong.',
        board: {
          title: 'The five-minute error check',
          lines: [
            'Units: dollars an acre vs. dollars vs. dollars a bushel',
            'Totals: re-add by hand or with a different formula',
            'Reasonable? Compare to an extension budget',
            'Sign: loss or gain? Does the story match?',
            'Assumptions written down: yield, price, acres',
          ],
        },
      },
      {
        lab: {
          title: 'Hunt the errors',
          at: 0,
          intro: 'Come to the demonstration table. Nell left a budget sheet with mistakes in it. Find them before the bank does.',
          steps: [
            {
              do: 'Read the corn line',
              ask: 'The sheet says corn yield 210 bu × $4.50 = $9,450 an acre. What is wrong?',
              replies: ['A dropped decimal: it should be $945', 'Nothing', 'The price is too low', 'The yield is too high'],
              right: 0,
              why: '210 × 4.50 = 945. Putting $9,450 on an acre of corn should look absurd, and the five-minute check catches it by asking if the answer is reasonable.',
            },
            {
              do: 'Read the cost total',
              ask: 'Costs listed: seed 110, fertilizer 150, rent 220. Total shown $470. Is the total right?',
              replies: ['Yes', 'No: it should be $480', 'No: it should be $380', 'No: it should be $580'],
              right: 1,
              why: '110 + 150 + 220 = 480. Re-adding by hand is the cheapest check there is.',
            },
            {
              do: 'Read the unit line',
              ask: 'The breakeven is shown as $4.00. The cost is $840 an acre and the yield 210 bushels. Is it right?',
              replies: ['Yes, $840 ÷ 210 = $4.00', 'No: it should be $5.00', 'No: it should be $0.25', 'No: it needs dividing by price'],
              right: 0,
              why: 'This one is right. Not every flagged number is an error, so do the arithmetic before you accuse.',
            },
            {
              do: 'Report back to Nell',
              see: 'You found one typing slip, one addition slip and one number that was fine. Nell says that ratio is about normal: most checking confirms things are right.',
            },
          ],
          record: 'In your own words: which of the five checks do you think you will skip, and why is that the one to do?',
          after: 'Good eye. Checking is a habit, and the best habit in a finance job.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does crop insurance do for a farm in a bad year, and what does it not do?',
          look: ['floor', 'loss', 'premium', 'guarantee'],
          model: 'It sets a floor under the farm’s revenue by paying for bushels lost below the guarantee. It does not erase the loss, it costs a premium every year, and it does not make a profit.',
        },
      },
      { say: 'Unit two is done. You have used the tools, and made your share of errors, which is how this is learned.' },
      { say: 'Now we go see how the people paid to use them do it. First stop, the loan officer’s desk.' },
    ],
    recap: [
      'Insurance sets a floor under revenue in a bad year. It cuts a loss, costs a premium every year, and does not make a profit.',
      'A mix of crops lowers the worst year when the crops are hurt by different things.',
      'Check budgets for units, totals, reasonableness, sign and written assumptions before you trust a number.',
    ],
    words: [
      { term: 'guarantee', means: 'the yield or revenue an insurance policy promises to protect' },
      { term: 'floor', means: 'a level below which a result cannot fall, as insurance sets for revenue' },
      { term: 'worst-year test', means: 'working the budget with a bad yield or price to see if the farm survives' },
      { term: 'assumption', means: 'a number, like a yield or price, that you chose rather than knew' },
    ],
    homework: {
      deed: 'Run a worst-year test on your own budget and write down the result',
      how: '1) Open the budget you built in lesson six (or build a one-crop budget). 2) Make a copy and set the yield 40% below average and the price 20% below. 3) Record the new margin per acre and for the farm. 4) Add a line saying what insurance at 75% coverage would add, using the formula from the lesson. 5) Run the five-minute error check and note anything you fixed.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ag201-9',
    title: 'On the job: the loan officer’s cash flow file',
    minutes: 14,
    goals: [
      'Build a simple projected cash flow for a farm and read the bottom line',
      'Tell cash flow from profit, and say why a lender asks for both',
      'Write a short, honest summary of a loan request for a committee',
    ],
    steps: [
      {
        say: 'Unit three is the working world. Today you sit in Nell’s chair. A farm family wants an operating loan, and her committee wants a page about it.',
        board: {
          title: 'AG 201 · Lesson 9: The loan officer’s file',
          lines: [
            'The request and the five C’s of credit',
            'The papers a lender asks for',
            'A projected cash flow, line by line',
            'The summary the committee reads',
          ],
        },
      },
      { say: 'The Brooks family farms 300 rented acres, half corn and half soybeans. They want a loan to cover seed, fertilizer and rent until harvest.' },
      {
        say: 'Nell works from five questions that lenders everywhere use. They are called the five C’s. None of them is only about land value.',
        board: {
          title: 'The five C’s of credit',
          lines: [
            'Character: do they keep their word and their records?',
            'Capacity: can the cash flow repay the loan?',
            'Capital: what do they own beyond the loan?',
            'Collateral: what backs the loan if it fails?',
            'Conditions: prices, weather, the loan’s purpose',
          ],
        },
      },
      {
        say: 'Here is the paper trail she asks for. A farmer who has these ready has already answered half the questions.',
        board: {
          title: 'What a farm lender asks to see',
          lines: [
            'Balance sheet: what is owned and what is owed',
            'Three years of tax returns, with Schedule F',
            'A projected cash flow for the coming year',
            'Production history and crop insurance',
            'Lease agreements for rented land',
          ],
        },
      },
      { say: 'Cash flow is not profit. Profit counts costs when they belong to the crop. Cash flow counts money when it moves.' },
      { say: 'A loan payment moves cash, so it is in the cash flow. It repays a debt rather than producing the crop, so it is not a cost of production.' },
      {
        say: 'The Brooks projection, using the numbers from lessons six and eight. Sales come from 150 acres of corn at 210 bushels and 150 of soybeans at 60.',
        board: {
          title: 'Cash coming in',
          lines: [
            'Corn: 31,500 bu × $4.50 = $141,750',
            'Soybeans: 9,000 bu × $10.50 = $94,500',
            'Off-farm job income: $24,000',
            'Total cash in: $260,250',
          ],
        },
      },
      {
        say: 'Now the money going out. Operating costs come from the variable column. Rent is cash, so it counts. Family living is real, and so is last year’s loan.',
        board: {
          title: 'Cash going out',
          lines: [
            'Variable costs: $76,500 corn + $36,750 soybeans',
            'Cash rent: 300 acres × $200 = $60,000',
            'Other cash costs: $15,000; family living: $40,000',
            'Payment on existing loan: $12,000',
            'Total cash out: $240,250',
          ],
        },
      },
      { say: 'Cash in $260,250 minus cash out $240,250 leaves $20,000. That is the margin of safety, the cushion between the plan and trouble.' },
      {
        solve: {
          title: 'Your turn: the bottom line',
          prompt: 'A farm projects cash in of $260,250 and cash out of $251,000. What is the projected cash left over, in dollars?',
          answer: 9250,
          unit: 'dollars',
          hints: [
            'Cash left = cash in − cash out.',
            '260,250 − 251,000.',
          ],
          solution: '260,250 − 251,000 = $9,250 left over.',
          after: 'Thin. Nell would ask what happens if prices fall. That brings us to the stress test.',
        },
      },
      { say: 'A lender always asks “what if.” Run the same sheet with corn at $4.00 and nothing else changed. Corn sales fall by 31,500 bushels × $0.50.' },
      {
        solve: {
          title: 'Your turn: the stress test',
          prompt: 'On the Brooks sheet (cash left $20,000 at $4.50 corn and 31,500 bushels), corn falls to $4.00 and nothing else changes. How much cash is left?',
          answer: 4250,
          unit: 'dollars',
          hints: [
            'Lost corn income: 31,500 × $0.50.',
            '31,500 × 0.50 = $15,750. Subtract from $20,000.',
          ],
          solution: 'Lost income = 31,500 × $0.50 = $15,750. Cash left = 20,000 − 15,750 = $4,250.',
          after: 'Barely positive. A real lender would want to see insurance and a plan to cut costs. This is a farm with little room for a bad year.',
        },
      },
      {
        check: {
          ask: 'A farm’s Schedule F shows a profit of $30,000, but its cash flow shows only $5,000 left. Which is a likely reason?',
          replies: [
            'The loan payments include principal, which is cash out but not a cost',
            'Schedule F is always wrong',
            'Cash flow ignores sales',
            'Profit includes family living',
          ],
          right: 0,
          why: 'Principal payments, family living and equipment bought for cash all use up cash without appearing as a crop cost. That is why lenders read both statements.',
        },
      },
      {
        check: {
          ask: 'The Brooks family hasn’t kept written records for two years. Which of the five C’s does that weaken most directly?',
          replies: ['Collateral', 'Capital', 'Character and capacity, since the numbers can’t be trusted', 'Conditions'],
          right: 2,
          why: 'Records show a borrower’s habits and make the cash flow believable. A lender can’t judge capacity from numbers no one can back up.',
        },
      },
      {
        say: 'Now the part people forget: telling it. The committee reads one page. Nell’s pattern: the request, the numbers, the risk, your view.',
        board: {
          title: 'The committee summary',
          lines: [
            'The request: how much, for what, for how long',
            'The numbers: cash in, cash out, cash left',
            'The risk: the stress test, in one sentence',
            'The view: your honest recommendation',
          ],
        },
      },
      {
        code: {
          title: 'Write the committee summary',
          kind: 'write',
          prompt: 'You are Nell’s analyst. Write a short summary for the loan committee on the Brooks farm’s operating loan request. State the request, the cash left ($20,000), the stress-test result ($4,250) and the corn price you tested, and give your recommendation.',
          starter: '',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives the projected $20,000', uses: '20,000' },
            { name: 'Gives the stress-test $4,250', uses: '4,250' },
            { name: 'Says what corn price was tested', uses: '\\$4(\\.00)?(?![\\d,.]\\d)' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|approve|propose|suggest|condition)', flags: 'i' },
          ],
          hints: [
            'Start with the request: the Brooks family asks for an operating loan for seed, fertilizer and rent.',
            'Then give the two cash-left numbers, the corn price you tested, and end with what you recommend.',
          ],
          solution: 'The Brooks family asks for an operating loan to cover seed, fertilizer and rent on 300 rented acres. Their projected cash left after all costs, family living and loan payments is $20,000. When corn falls from $4.50 to $4.00, that cushion shrinks to $4,250. The farm has little room for a bad year. I recommend approval on the condition that they carry crop insurance and keep monthly records.',
          review: 'The professor looks for a clear request, the two numbers, the price tested, one sentence of risk, and a recommendation an employer could act on.',
          after: 'Short, numeric and honest about the risk. That page is what a committee wants.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a lender look at cash flow and not only at what the land is worth?',
          look: ['cash', 'repay', 'land', 'bills'],
          model: 'Land value doesn’t pay the bills. A loan is repaid in cash, so the lender wants to see whether the farm brings in more cash than goes out, with a cushion for a bad year.',
        },
      },
      { say: 'In the U.S., farm loans often come through banks, the Farm Credit System or USDA’s Farm Service Agency. Same questions, different forms.' },
      { say: 'Whichever lender it is, the best preparation is what you do all year: keep records, know your costs, and run the what-if before they ask.' },
    ],
    recap: [
      'Lenders weigh character, capacity, capital, collateral and conditions, and read cash flow as well as profit.',
      'Cash left equals cash in minus cash out. Loan principal and family living use cash but are not crop costs.',
      'A good summary states the request, the numbers, the stress-test result and an honest recommendation.',
    ],
    words: [
      { term: 'cash flow', means: 'the money actually coming in and going out over a period' },
      { term: 'margin of safety', means: 'the cushion left between expected cash and trouble' },
      { term: 'collateral', means: 'property that backs a loan if it is not repaid' },
      { term: 'Schedule F', means: 'the tax form for farm profit or loss, filed with a U.S. income tax return' },
      { term: 'stress test', means: 'rerunning a plan with a bad price or yield to see if it still works' },
    ],
    homework: {
      deed: 'Build a one-year cash flow for a small farm or garden and write the summary',
      how: '1) Pick a model farm: use lesson nine’s numbers, or invent a small one with real prices from an extension budget. 2) In a spreadsheet, list cash in and cash out by line, with a total of each. 3) Find cash left. 4) Run one stress test with a lower crop price. 5) Write a five-sentence summary like the one in class and keep it with the sheet.',
      link: 'https://www.fsa.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ag201-10',
    title: 'On the job: the elevator desk, bids and basis',
    minutes: 14,
    goals: [
      'Read a cash bid as the futures price plus basis',
      'Compare selling at harvest with storing and selling later',
      'Answer a farmer’s phone call with a clear written offer',
    ],
    steps: [
      {
        say: 'Today you work the desk at a grain elevator. The phone rings all day, and every caller wants the same thing: what is the price, and should I sell?',
        board: {
          title: 'AG 201 · Lesson 10: The elevator desk',
          lines: [
            'What an elevator does',
            'Cash bid = futures price + basis',
            'Deliver now or store: the arithmetic',
            'Putting the answer in writing',
          ],
        },
      },
      { say: 'An elevator is a business that buys grain from farmers, stores it, and sells it on to mills, feed makers, exporters or ethanol plants.' },
      { say: 'It makes its living on the gap between what it pays and what it sells for, and on keeping grain in good condition until it moves.' },
      { say: 'A farmer drives in, the truck is weighed, and a sample is graded for moisture and damage. The elevator then pays the day’s bid, less any discounts.' },
      {
        say: 'The bid has two parts. The futures price comes from an exchange, the same price the whole country sees. The basis is the local part.',
        board: {
          title: 'Reading a cash bid',
          lines: [
            'Futures price: set at the exchange, all day long',
            'Basis = local cash price − futures price',
            'Cash bid = futures price + basis',
            'Basis is usually a negative number at harvest',
          ],
        },
      },
      { say: 'Why is basis negative? It covers the elevator’s costs: freight, storage, risk, and a margin. When grain is plentiful nearby, basis gets weaker.' },
      { say: 'When grain is scarce nearby or demand is strong, the basis narrows toward zero. Watching basis is half of marketing, and the next course goes deeper.' },
      {
        say: 'Worked case. December corn futures are $4.60. The elevator’s basis is 40 cents under. What do you quote?',
        board: {
          title: 'A harvest bid',
          lines: [
            'Futures: $4.60',
            'Basis: −$0.40',
            'Cash bid: $4.60 + (−$0.40) = $4.20',
            'A truck of 1,000 bushels → $4,200 before discounts',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the bid',
          prompt: 'Futures are $4.85 and the elevator’s basis is −$0.35. What is the cash bid per bushel?',
          answer: 4.5,
          unit: 'dollars a bushel',
          hints: [
            'Cash bid = futures + basis.',
            '4.85 + (−0.35) = ?',
          ],
          solution: 'Cash bid = $4.85 + (−$0.35) = $4.50 a bushel.',
          after: 'Right. Notice that the farmer can’t change the futures. He can shop for a better basis.',
        },
      },
      { say: 'Now Mr. Hale calls. He has 10,000 bushels of corn. He says, “Do I sell today at $4.30, or hold it in my bin and sell in the spring?” That is your job.' },
      {
        say: 'To answer, compare what he gets by waiting to what waiting costs him. Be honest that nobody knows where prices go.',
        board: {
          title: 'Sell now or store?',
          lines: [
            'Now: $4.30',
            'Spring bid for delivery: $4.75',
            'Storing 6 months costs 5¢ a month: $0.30',
            'Net gain from waiting: $4.75 − $4.30 − $0.30 = $0.15',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: store or sell',
          prompt: 'Corn bids $4.30 now and $4.75 for delivery in six months. Holding costs 5¢ a bushel a month. How many dollars a bushel does waiting gain over selling now?',
          answer: 0.15,
          unit: 'dollars a bushel',
          hints: [
            'Six months at 5¢ is $0.30.',
            '$4.75 − $4.30 = $0.45. Subtract $0.30.',
          ],
          solution: 'Cost of holding = 6 × $0.05 = $0.30. Price gain = $4.75 − $4.30 = $0.45. Net gain = $0.45 − $0.30 = $0.15 a bushel.',
          after: '15 cents on 10,000 bushels is $1,500, if the spring bid really can be had. Say so, and say it could change.',
        },
      },
      {
        check: {
          ask: 'Mr. Hale asks, “Will corn be higher in the spring?” What is the honest answer from the desk?',
          replies: [
            'Yes, always, after harvest',
            'No one knows; here is today’s bid for spring and what holding costs',
            'No, prices always fall in spring',
            'Ask the exchange',
          ],
          right: 1,
          why: 'An elevator can quote a real bid. It can’t promise a future cash price. Honest advisors give numbers and say what they can’t know.',
        },
      },
      {
        say: 'One more tool. A cash contract is a promise to deliver a set amount by a date at a set price. It locks the price. It also locks the farmer in.',
        board: {
          title: 'A cash contract',
          lines: [
            'Amount: 5,000 bushels',
            'Price: $4.55 delivered in March',
            'The farmer must deliver, even if his bin falls short',
            'The elevator must pay that price, even if the market rises',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer signs a contract to deliver 5,000 bushels, then a drought leaves him 3,000. What risk did the contract create?',
          replies: [
            'None; contracts remove all risk',
            'He might owe the shortfall, and may need to buy grain or settle at the market',
            'The elevator must forgive the rest',
            'The price will fall to zero',
          ],
          right: 1,
          why: 'A contract is a promise. If production falls short, the farmer can owe the difference. Know your contract’s default terms and talk to the elevator early.',
        },
      },
      {
        code: {
          title: 'Write the reply to Mr. Hale',
          kind: 'write',
          prompt: 'Write the elevator’s email reply to Mr. Hale. Quote the $4.30 bid now and the $4.75 spring bid, say holding costs about 30 cents, give the 15-cent difference, and say that no one can promise the spring price.',
          starter: '',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Quotes $4.30', uses: '4\\.30' },
            { name: 'Quotes $4.75', uses: '4\\.75' },
            { name: 'Gives the 15-cent gain', uses: '(15 cents|\\$0?\\.15|15¢)' },
            { name: 'Says the price is not promised', uses: '\\b(can.?t promise|can.?t guarantee|no one (knows|can)|cannot (promise|guarantee)|won.?t promise|not guaranteed|no guarantee|may change|could change|can change)', flags: 'i' },
          ],
          hints: [
            'Open with thanks, then give today’s bid and the spring bid.',
            'Say holding costs about 30 cents, so waiting gains about 15 cents, and be honest that the spring price could change.',
          ],
          solution: 'Hi Mr. Hale, thank you for calling. Today we are bidding $4.30 for your corn. For delivery in the spring, we can bid $4.75. Holding it in your bin for six months costs about 30 cents a bushel. That leaves a gain of about 15 cents a bushel for waiting. I can’t promise the spring price, since the market can change before then. Call me if you would like to lock in either one.',
          review: 'The professor looks for both bids, the holding cost, the 15-cent difference, and an honest line that the future price is not promised.',
          after: 'Clear numbers and no promises you can’t keep. That is how a desk earns trust.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, explain basis to a friend who has never heard the word. Use the numbers from the lesson if they help.',
          example: 'Basis is how far the local price sits above or below the exchange price. Our bid was 40 cents under.',
        },
      },
      { say: 'In all this the elevator’s word is its product. A farmer who feels cheated on a weight or a grade takes his grain somewhere else.' },
      { say: 'Ethics matter at this desk. Weigh and grade fairly, post the same bid to everyone, and never pretend to know the future.' },
    ],
    recap: [
      'A cash bid is the futures price plus basis. Basis is the local part, and it covers freight, storage, risk and margin.',
      'To compare selling now with storing, subtract the holding cost from the price gain. Say plainly that the future price is unknown.',
      'A cash contract fixes the price but also commits the farmer to deliver. Know the terms before signing.',
    ],
    words: [
      { term: 'cash bid', means: 'the price an elevator offers to buy grain today' },
      { term: 'futures price', means: 'a price set at an exchange for grain to be delivered later' },
      { term: 'basis', means: 'the local cash price minus the futures price' },
      { term: 'holding cost', means: 'what it costs to keep grain in storage, including interest' },
      { term: 'cash contract', means: 'a promise to deliver grain by a date at an agreed price' },
    ],
    homework: {
      deed: 'Find a real cash bid and work out its basis',
      how: '1) Find a local or regional cash bid for corn or soybeans. Many elevators post bids on their websites, or use a USDA market report. 2) Find the nearest futures price for the same day from a free quote page. 3) Subtract to find the basis. 4) Record it for three days. 5) Write two sentences about how the basis moved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ag201-11',
    title: 'On the job: reading a USDA report for a client',
    minutes: 14,
    goals: [
      'Name the main USDA reports and what each tells a farm business',
      'Calculate a stocks-to-use ratio and say what a change in it suggests',
      'Write a short, honest note to a client about a report',
    ],
    steps: [
      {
        say: 'Today you work as a market analyst for an ag lender. Each month a report lands, and your clients ask the same thing: does this change anything for me?',
        board: {
          title: 'AG 201 · Lesson 11: Reading a USDA report',
          lines: [
            'The reports an analyst reads',
            'Stocks-to-use from the table',
            'What a report can and cannot tell you',
            'The note to the client',
          ],
        },
      },
      { say: 'USDA publishes the numbers the whole trade watches, free, on a calendar. Learn the calendar and you are never surprised.' },
      {
        say: 'Five reports cover most of what an analyst needs. They come from different USDA agencies, and each answers a different question.',
        board: {
          title: 'The reports to know',
          lines: [
            'WASDE (monthly): supply and use, ending stocks, price',
            'Prospective Plantings (March): what farmers plan to plant',
            'Acreage (end of June): what they actually planted',
            'Crop Progress (weekly in season): planting and condition',
            'Grain Stocks (quarterly): what is in the bins',
          ],
        },
      },
      { say: 'WASDE stands for World Agricultural Supply and Demand Estimates. It is a balance sheet for each crop: supply, use, and what is left.' },
      {
        say: 'Here is a made-up corn table in the WASDE style. Learn the layout and every crop’s table will look familiar.',
        board: {
          title: 'A toy corn balance sheet (billion bushels)',
          lines: [
            'Beginning stocks: 1.5',
            'Production: 14.5 → total supply 16.0 (with imports 0)',
            'Use: feed, ethanol, food, exports = 14.5',
            'Ending stocks: 16.0 − 14.5 = 1.5',
            'Stocks-to-use = 1.5 ÷ 14.5 ≈ 10%',
          ],
        },
      },
      { say: 'Ending stocks become next year’s beginning stocks, so one year’s mistake carries into the next. That is why numbers are revised each month.' },
      {
        solve: {
          title: 'Your turn: stocks-to-use',
          prompt: 'A new report cuts corn production, so ending stocks fall to 1.2 billion bushels while total use stays at 15 billion. What is the stocks-to-use ratio, as a percent?',
          answer: 8,
          unit: 'percent',
          hints: [
            'Ratio = ending stocks ÷ use.',
            '1.2 ÷ 15 = 0.08.',
          ],
          solution: '1.2 ÷ 15 = 0.08, or 8%. Down from 10% in the toy table with 1.5 billion.',
          after: 'Tighter stocks leave less cushion. All else equal, that points toward higher or more volatile prices.',
        },
      },
      {
        check: {
          ask: 'A report raises the estimate of ending stocks but use is unchanged. Which way does the cushion move, and which way does the price tend to lean?',
          replies: [
            'Bigger cushion; price leans lower',
            'Bigger cushion; price leans higher',
            'Smaller cushion; price leans lower',
            'Smaller cushion; price leans higher',
          ],
          right: 0,
          why: 'More grain left over means a bigger cushion and less scarcity, so the price tends to lean lower. It is a lean, not a promise.',
        },
      },
      { say: 'Now the key to good analysis. A report is an estimate. Markets often move on the surprise: the gap between the report and what traders expected.' },
      {
        say: 'So an analyst states a number, its source, its date, and its limits. Never a forecast stated as fact.',
        board: {
          title: 'How an analyst writes about a report',
          lines: [
            'Name the report and its release date',
            'Give the one or two numbers that matter',
            'Say what changed from last month',
            'Say what the data cannot tell you',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the most honest way to write about a report?',
          replies: [
            'Corn will rise 30 cents by Friday.',
            'It cites the report, gives the numbers, and says prices also depend on weather',
            'The report proves farmers should sell now.',
            'USDA is probably wrong.',
          ],
          right: 1,
          why: 'It names the report, gives the numbers, says what they suggest and admits the limit. The others predict with certainty or give opinion with no evidence.',
        },
      },
      { say: 'The best analysts are the plainest. A farmer who understands your note in one reading is a client you keep.' },
      { say: 'Your client is Ms. Ortiz, who grows corn and keeps part of it for sale next spring. She reads the headline and calls to ask if she should worry.' },
      {
        code: {
          title: 'Write the note to Ms. Ortiz',
          kind: 'write',
          prompt: 'Write a short note to Ms. Ortiz. Say the report cut ending stocks from 1.5 to 1.2 billion bushels (stocks-to-use 10% to 8%), explain in plain words what that suggests, and say what the data cannot tell her.',
          starter: '',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Gives 1.2 billion', uses: '1\\.2' },
            { name: 'Gives the old 1.5 billion', uses: '1\\.5' },
            { name: 'Mentions the 8% or the ratio', uses: '(8%|8 percent|stocks.to.use)', flags: 'i' },
            { name: 'Says what is uncertain', uses: '\\b(cannot|can.?t|uncertain|estimate|depends|weather|not a promise|no one knows)', flags: 'i' },
          ],
          hints: [
            'Say what the report said and when, with both numbers.',
            'Explain a tighter cushion in plain words and finish with what the report cannot tell her.',
          ],
          solution: 'Hi Ms. Ortiz, thanks for asking. This month’s USDA report cut its estimate of ending corn stocks from 1.5 to 1.2 billion bushels. That drops the stocks-to-use ratio from 10% to 8%, a thinner cushion. A thinner cushion tends to support prices, and it makes them more sensitive to weather. It is an estimate, though, and it can be revised. It cannot tell us where prices will be in the spring. We can talk about when you would like to sell.',
          review: 'The professor looks for both numbers, the ratio, a plain-language meaning, and an honest limit stated in the note.',
          after: 'A client could act on that note. It informs without promising.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is stocks-to-use, and why do traders watch it?',
          look: ['stocks', 'use', 'cushion', 'price'],
          model: 'Stocks-to-use is the grain left at the end of the year divided by the grain used. It measures the cushion against a bad crop, so a low ratio means prices can jump and a high one means plenty.',
        },
      },
      { say: 'Those reports are free at the USDA’s sites. Pick one and read it once a month.' },
      { say: 'In a year you will speak this language like a professional, and your own farm decisions will be better for it.' },
    ],
    recap: [
      'USDA reports run on a calendar: WASDE monthly, Prospective Plantings in March, Acreage in June, Crop Progress weekly, Grain Stocks quarterly.',
      'Stocks-to-use is ending stocks divided by use. A lower ratio means a thinner cushion, and prices tend to lean higher.',
      'Write about a report with its name, date and numbers, and say plainly what the data cannot tell the reader.',
    ],
    words: [
      { term: 'WASDE', means: 'USDA’s monthly report on world agricultural supply and demand' },
      { term: 'ending stocks', means: 'grain left over at the end of the marketing year' },
      { term: 'stocks-to-use', means: 'ending stocks divided by total use, as a percent' },
      { term: 'estimate', means: 'a best guess that may be revised later' },
      { term: 'surprise', means: 'the gap between a report and what traders expected' },
    ],
    homework: {
      deed: 'Read one real USDA report and write a half-page client note about it',
      how: '1) Open the latest WASDE summary or a Crop Progress report from USDA’s sites. 2) Pick one crop. 3) Write down the date and two numbers that matter. 4) Compute or find its stocks-to-use if the table gives it. 5) Write a half-page note to an imaginary client in plain words, including one thing the data cannot tell them.',
      link: 'https://www.usda.gov/oce/commodity-markets/wasde',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ag201-12',
    title: 'On the job: farm records and Schedule F',
    minutes: 14,
    goals: [
      'Sort a farm’s receipts into categories a tax form and a lender both use',
      'Calculate net farm profit and an expense ratio from a year’s records',
      'Say what a good farm records habit looks like, and when to call a professional',
    ],
    steps: [
      {
        say: 'The last job lesson is the least glamorous and maybe the most useful. A farm business advisor spends much of her year helping clients keep records.',
        board: {
          title: 'AG 201 · Lesson 12: Farm records',
          lines: [
            'A client, a shoebox and a deadline',
            'Categories that match Schedule F',
            'Net farm profit and the expense ratio',
            'Habits that keep records honest',
          ],
        },
      },
      { say: 'Records are not busywork. They are how a farm learns what each crop really earned, and what to do differently next year.' },
      { say: 'Your client is Maria, who raises corn and soybeans on rented ground. She hands you a shoebox of receipts. Where do you start?' },
      { say: 'Start by separating farm from personal. A farm needs its own bank account and card. Mixed money makes records unreliable.' },
      {
        say: 'Next, sort every receipt into a category. Use the same categories each month, and they will line up with what a lender and the IRS expect.',
        board: {
          title: 'Common farm expense categories',
          lines: [
            'Seeds and plants · Fertilizer and lime · Chemicals',
            'Fuel and oil · Repairs and maintenance · Supplies',
            'Rent or lease · Hired labor · Insurance',
            'Interest paid · Taxes · Utilities',
            'Custom hire · Depreciation (talk to your tax preparer)',
          ],
        },
      },
      { say: 'In the U.S., farm profit or loss goes on Schedule F with Form 1040. Many small farms use the cash method: income when received, expenses when paid.' },
      { say: 'I am not a tax preparer, and this lesson won’t make you one. Rules change. Use these categories to prepare, then see a professional.' },
      {
        say: 'Here is Maria’s year in made-up round numbers. Net farm profit is simply income minus expenses.',
        board: {
          title: 'Maria’s year',
          lines: [
            'Crop sales: $96,000',
            'Custom work for a neighbor: $4,000',
            'Gross income: $100,000',
            'Total expenses: $83,500',
            'Net farm profit: $100,000 − $83,500 = $16,500',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: net farm profit',
          prompt: 'A farm sold $118,000 of crops and earned $2,000 from custom work. Its expenses were $104,200. What is its net farm profit?',
          answer: 15800,
          unit: 'dollars',
          hints: [
            'Gross income = $118,000 + $2,000.',
            '$120,000 − $104,200.',
          ],
          solution: 'Gross income = $118,000 + $2,000 = $120,000. Net farm profit = $120,000 − $104,200 = $15,800.',
          after: 'Good. Always add every income source before you subtract.',
        },
      },
      { say: 'Now the expense ratio, a number lenders love. It is total expenses divided by gross income: how much of each dollar the farm spends.' },
      {
        solve: {
          title: 'Your turn: the expense ratio',
          prompt: 'Maria’s gross income is $100,000 and her expenses are $83,500. What is her expense ratio, as a percent?',
          answer: 83.5,
          unit: 'percent',
          hints: [
            'Expense ratio = expenses ÷ gross income.',
            '83,500 ÷ 100,000 = 0.835.',
          ],
          solution: '83,500 ÷ 100,000 = 0.835, which is 83.5%. For each dollar she takes in, 83.5 cents goes out, leaving 16.5 cents.',
          after: 'Lower is better, and comparing it from year to year shows whether a farm is slipping.',
        },
      },
      {
        check: {
          ask: 'Maria’s records show a $20,000 tractor loan payment, of which $14,000 is principal. What goes in the expense category for interest?',
          replies: ['$20,000', '$14,000', '$6,000', 'Nothing; interest is never an expense'],
          right: 2,
          why: 'Only the $6,000 of interest is an expense. The $14,000 of principal repays a debt. It is cash out but not a cost of the year.',
        },
      },
      {
        check: {
          ask: 'Maria sells her soybeans on December 28, but the check arrives on January 4. Under the cash method, which year does it count in?',
          replies: [
            'The year the beans were grown',
            'The year she is paid, so the next one',
            'Whichever year she likes best',
            'Neither year',
          ],
          right: 1,
          why: 'The cash method counts income when you receive it. Timing a sale across the year end is a real planning tool, so talk to a tax preparer before you rely on it.',
        },
      },
      {
        say: 'The habits that keep records honest are small. Do them weekly, not yearly, and the shoebox never happens.',
        board: {
          title: 'Habits of good farm records',
          lines: [
            'Separate farm and personal money',
            'Keep every receipt (a phone photo is fine)',
            'Record each week, in the same categories',
            'Back up the file in a second place',
            'Reconcile the bank statement each month',
          ],
        },
      },
      {
        code: {
          title: 'Write Maria’s three habits',
          kind: 'write',
          prompt: 'Write a short note to Maria with three record-keeping habits for next year. For each, say what to do and why it helps. Also tell her to talk to a tax preparer about her return.',
          starter: '',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Mentions separate farm and personal money', uses: '(separate|farm account|business account|personal)', flags: 'i' },
            { name: 'Mentions receipts', uses: 'receipt', flags: 'i' },
            { name: 'Mentions a regular routine', uses: '\\b(weekly|each week|every week|monthly|each month|every month)', flags: 'i' },
            { name: 'Points to a tax preparer', uses: '(tax preparer|accountant|tax professional)', flags: 'i' },
          ],
          hints: [
            'Pick three: a separate farm account, photographing every receipt, and a weekly or monthly entry routine.',
            'Say why each helps, then end by suggesting she bring the records to a tax preparer.',
          ],
          solution: 'Hi Maria, here are three habits for next year. First, open a separate bank account for the farm. It keeps farm and personal money apart, so your totals are clear. Second, take a phone photo of every receipt the day you get it. That way nothing is lost in a shoebox. Third, enter your records each week in the same categories, because small steps stay easy. Please bring these to a tax preparer when you file, since the rules can change.',
          review: 'The professor looks for three clear habits with a reason each and a pointer to a tax professional.',
          after: 'Simple, kind and practical. That note is what an advisor’s clients remember.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one habit you will start for your own money or schoolwork records this week, and when you will do it.',
          example: 'Every Sunday evening I will log what I spent this week.',
        },
      },
      { say: 'It is yours to keep and to show. By the end you will have something real to point to.' },
      { say: 'That is unit three: the lender, the elevator, the analyst and the advisor. Next is your own project, built over four lessons.' },
    ],
    recap: [
      'Keep farm and personal money apart, record every receipt, and sort expenses into the same categories each time.',
      'Net farm profit is gross income minus expenses. The expense ratio is expenses divided by gross income.',
      'Only interest is an expense, not principal. For tax questions, bring organized records to a tax professional.',
    ],
    words: [
      { term: 'net farm profit', means: 'gross farm income minus farm expenses' },
      { term: 'expense ratio', means: 'total expenses divided by gross income' },
      { term: 'cash method', means: 'counting income when received and expenses when paid' },
      { term: 'reconcile', means: 'match your records to the bank statement and fix any difference' },
      { term: 'gross income', means: 'all the money a business takes in before expenses' },
    ],
    homework: {
      deed: 'Set up a simple income and expense log for a real or practice enterprise',
      how: '1) Choose a real small enterprise of yours, a garden, or a practice one. 2) In a spreadsheet, make columns: date, what, category, in, out. 3) Use the expense categories in this lesson. 4) Enter at least ten real or invented lines. 5) Add totals, net profit and the expense ratio, using formulas.',
      link: 'https://www.irs.gov/forms-pubs/about-schedule-f-form-1040',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ag201-13',
    title: 'Your project: choose a crop and gather real numbers',
    minutes: 13,
    goals: [
      'Choose one enterprise and write the question your project will answer',
      'Find a published cost budget and say who made it and when',
      'Record each number with its source so you can defend it',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one thing, and it is yours: a one-crop budget brief, with a breakeven price and a stress test.',
        board: {
          title: 'AG 201 · Your project: the budget brief',
          lines: [
            'Lesson 13: choose a crop and gather real numbers',
            'Lesson 14: build the budget sheet',
            'Lesson 15: stress-test and improve it',
            'Lesson 16: finish it, show it, use it',
          ],
        },
      },
      { say: 'Why this project? Every skill in AG 201 is in it: costs, breakeven, price swings and risk. A lender or farmer understands it at a glance.' },
      { say: 'You do it all on paper and on a screen. Nothing is planted and no money is at risk. You are the analyst, and the crop is your client.' },
      {
        say: 'Step one is a good question. A project with no question is a pile of numbers. Here is the form I like.',
        board: {
          title: 'A project question',
          lines: [
            'For [crop] in [place], what price and yield do I need',
            'to cover all my costs, and what could go wrong?',
            'Example: Corn in central Iowa on rented land',
            'Pick a crop you can find data for',
          ],
        },
      },
      { say: 'Choose something a source publishes numbers for: corn, soybeans, wheat, hay, or a vegetable. Pick a place too, since costs and yields depend on it.' },
      {
        say: 'Now the data. Do not guess your costs. Farm economists at universities publish budgets every year, for free. Start there.',
        board: {
          title: 'Where real budgets live',
          lines: [
            'Land-grant university extension: your state’s crop budgets',
            'Iowa State’s Ag Decision Maker, Purdue’s cost guide',
            'USDA Economic Research Service: costs and returns',
            'Always note the year and the place',
          ],
        },
      },
      { say: 'Find one for your crop and your region, or the nearest one. Download it. Look for a table of costs per acre and an expected yield.' },
      {
        check: {
          ask: 'You find a corn budget from 2019. Prices and costs have changed a lot since. What is the best way to use it?',
          replies: [
            'Ignore it and guess',
            'Use it, say it is old, and update the big costs like fertilizer and rent where you can',
            'Use it exactly with no note',
            'Throw out the project',
          ],
          right: 1,
          why: 'An old budget is a good template. Say its year, and replace the costs that moved most with newer figures from a source you name.',
        },
      },
      {
        say: 'Every number gets a source line: where, who, and when. When someone asks “where did that come from?”, you point to the line. That is credibility.',
        board: {
          title: 'The source log',
          lines: [
            'Number: seed $110 an acre',
            'Source: State University Extension crop budget',
            'Date: published 2025, downloaded this month',
            'Note: changed to match my region',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: sum the budget',
          prompt: 'A budget lists, per acre: seed 110, fertilizer 150, chemicals 55, insurance 25, fuel and repairs 60, drying and hauling 30, interest 15, land 220, machinery 110, labor 40, overhead 25. What is the total cost per acre?',
          answer: 840,
          unit: 'dollars an acre',
          hints: [
            'Add the first five: 110 + 150 + 55 + 25 + 60 = 400.',
            'Add the rest: 400 + 30 + 15 + 220 + 110 + 40 + 25.',
          ],
          solution: '110 + 150 + 55 + 25 + 60 = 400. Then 400 + 30 + 15 + 220 + 110 + 40 + 25 = $840 an acre.',
          after: 'Good. That $840 is the same corn cost we used before, so you can see where the lesson numbers came from.',
        },
      },
      {
        check: {
          ask: 'Your source budget gives a yield of 220 bushels, but your county’s average is about 190. Which yield do you use?',
          replies: [
            'The source’s 220, since it is published',
            'Your county’s 190, and note the difference',
            'Whichever gives the lowest breakeven',
            'An average of 0',
          ],
          right: 1,
          why: 'Use the yield that fits your place, and say so. A flattering yield makes the breakeven price look better than it is, the same mistake as using a best-ever year.',
        },
      },
      { say: 'Write your assumptions down now: crop, acres, yield, price, rent, year. You will change them later, and you need a starting point.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should every number in your project have a source line?',
          look: ['source', 'defend', 'trust', 'check'],
          model: 'A source line shows where a number came from, so someone can check it and trust it. It also helps you find your own mistakes and update the number later.',
        },
      },
      { say: 'If a number is missing, say so in your notes and use a clearly marked estimate. A labeled guess is honest. A hidden one is a trap.' },
      { say: 'Your homework this lesson is the first piece of the project. Take your time with it. Good data now saves rework later.' },
      { say: 'Next lesson we turn the numbers into a working sheet, with formulas that update when you change a price.' },
    ],
    recap: [
      'A good project starts with a question: for this crop in this place, what price and yield cover my costs, and what could go wrong?',
      'Use published extension or USDA budgets, note their year and place, and adjust the numbers that do not fit.',
      'Give every number a source line and write your assumptions down before building.',
    ],
    words: [
      { term: 'enterprise', means: 'one crop or animal business on a farm, budgeted on its own' },
      { term: 'extension', means: 'a university service that publishes practical farm information and budgets' },
      { term: 'source log', means: 'a list of each number with where and when it came from' },
      { term: 'assumption', means: 'a number you chose, such as a yield or price, rather than measured' },
    ],
    homework: {
      deed: 'Project step 1: write your question and gather a sourced cost table',
      how: '1) Pick one crop and one place. 2) Write your project question in one sentence. 3) Find a published cost budget for it from a university extension service or USDA. 4) Copy its per-acre costs and expected yield into a spreadsheet or a page. 5) Next to each number write its source and date. 6) List your assumptions: acres, yield, price, rent.',
      link: 'https://www.ers.usda.gov/data-products/commodity-costs-and-returns/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ag201-14',
    title: 'Your project: build the budget sheet',
    minutes: 13,
    goals: [
      'Lay out a budget sheet with inputs, costs and results kept apart',
      'Write formulas that update when a price or yield changes',
      'Check the sheet against your hand arithmetic',
    ],
    steps: [
      {
        say: 'Last time you gathered numbers. Today they become a working sheet. The goal is one where changing a price changes every result without you retyping.',
        board: {
          title: 'AG 201 · Project step 2: the sheet',
          lines: [
            'Inputs at the top, in one place',
            'Costs in the middle, with a total',
            'Results at the bottom, from formulas',
            'A check against your hand math',
          ],
        },
      },
      { say: 'The biggest beginner mistake is typing the answer into a cell. Then when a price changes, the answer is wrong and nobody notices.' },
      {
        say: 'Keep three zones, even in a small sheet. You can use Excel or Google Sheets. It does not matter which.',
        board: {
          title: 'A sheet in three zones',
          lines: [
            'Zone 1, inputs: yield, price, acres',
            'Zone 2, costs: each line per acre, then a total',
            'Zone 3, results: breakeven price, margin, farm margin',
            'Only inputs are typed; everything else is a formula',
          ],
        },
      },
      {
        say: 'Say the inputs sit in B2 (yield), B3 (price), B4 (acres) and the cost total is in B20. Here are the formulas that make the results.',
        board: {
          title: 'The result formulas',
          lines: [
            'Total cost: =SUM(B6:B19)',
            'Breakeven price: =B20/B2',
            'Margin per acre: =B2*B3-B20',
            'Margin for the farm: =B22*B4',
          ],
        },
      },
      { say: 'Label every row in plain words and put units in the label. “Seed ($ an acre)” beats “Seed.” A stranger should read your sheet without you in the room.' },
      {
        check: {
          ask: 'Yield is in B2 and total cost per acre in B20. Which formula gives the breakeven price?',
          replies: ['=B2/B20', '=B20/B2', '=B2*B20', '=B20-B2'],
          right: 1,
          why: 'Breakeven price is cost per acre divided by bushels an acre, so B20 over B2. Dividing the other way gives bushels per dollar, which is not a price.',
        },
      },
      { say: 'Before you trust the sheet, do one result by hand on paper, using the same inputs. If the sheet and your hand agree, you know it works.' },
      {
        solve: {
          title: 'Your turn: margin per acre',
          prompt: 'Your sheet has yield 200 bushels, price $4.60 and total cost $840 an acre. What margin per acre should it show?',
          answer: 80,
          unit: 'dollars an acre',
          hints: [
            'Revenue = 200 × $4.60.',
            '920 − 840.',
          ],
          solution: 'Revenue = 200 × $4.60 = $920. Margin = $920 − $840 = $80 an acre.',
          after: 'If your sheet shows anything else, find out why. The hand check just paid for itself.',
        },
      },
      {
        solve: {
          title: 'Your turn: the whole farm',
          prompt: 'Using that $80 an acre margin, what is the margin for a 400-acre farm?',
          answer: 32000,
          unit: 'dollars',
          hints: [
            'Margin for the farm = margin per acre × acres.',
            '80 × 400.',
          ],
          solution: '$80 × 400 acres = $32,000.',
          after: 'Now try $4.20, your breakeven. The margin should be zero. A good test: the breakeven is the price where margin vanishes.',
        },
      },
      {
        check: {
          ask: 'You set the price in your sheet equal to the breakeven price. What should the margin per acre be?',
          replies: ['Positive $80', 'Zero', 'Negative', 'Equal to total cost'],
          right: 1,
          why: 'At the breakeven price, revenue equals total cost, so margin is zero by definition. It is a built-in check that the formulas fit together.',
        },
      },
      {
        say: 'Add a notes block to the bottom of the sheet. It takes five minutes and it makes the sheet a document and not just a calculation.',
        board: {
          title: 'The notes block',
          lines: [
            'Crop, place and year of the budget',
            'Source of each cost, with the date',
            'What you changed from the source, and why',
            'Your name and today’s date',
          ],
        },
      },
      { say: 'Protect yourself from tiny errors. Format cells as dollars, round only at the end, and look for numbers that appear twice but disagree.' },
      { say: 'If a formula shows an error like #DIV/0!, a cell it divides by is empty. Fill the input rather than hiding the message.' },
      { say: 'Save two copies. One is your working copy and one is a dated backup. People lose projects the night before they are due, and it never has to be you.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, describe the three zones of your sheet and one formula in each place. Say why you keep inputs apart.',
          example: 'Inputs at the top, costs in the middle, results at the bottom. I keep inputs apart so one change flows everywhere.',
        },
      },
      { say: 'Homework is to build this sheet from your gathered data. It can be plain. A clear small sheet beats a fancy broken one.' },
      { say: 'Next lesson we put it under stress and learn what it can and cannot tell us.' },
    ],
    recap: [
      'Keep inputs, costs and results in separate zones, and make every result a formula that updates by itself.',
      'Breakeven price is total cost per acre divided by yield. At that price, margin per acre is zero.',
      'Check the sheet against hand arithmetic, label units in plain words, and keep a dated backup.',
    ],
    words: [
      { term: 'input', means: 'a number you type in, which formulas then use' },
      { term: 'formula', means: 'a cell that calculates from other cells and updates automatically' },
      { term: 'hand check', means: 'working one result on paper to confirm the sheet is right' },
      { term: 'backup', means: 'a second saved copy in case the first is lost' },
    ],
    homework: {
      deed: 'Project step 2: build the budget sheet with formulas and a hand check',
      how: '1) In Excel or Google Sheets, make three zones: inputs, costs, results. 2) Enter your sourced costs and your yield, price and acres. 3) Write formulas for total cost, breakeven price, margin per acre and margin for the farm. 4) Work one result by hand and compare. 5) Add a notes block with sources. 6) Save a dated backup copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ag201-15',
    title: 'Your project: stress-test and improve it',
    minutes: 13,
    goals: [
      'Build a small table showing how margin changes with price and yield',
      'Find the breakeven yield at several prices',
      'Get a real person to check the work and use the feedback',
    ],
    steps: [
      {
        say: 'Your sheet gives one answer for one price and one yield. Real farms live in a range. Today you test the sheet against what could go wrong.',
        board: {
          title: 'AG 201 · Project step 3: stress-test it',
          lines: [
            'Sensitivity: change one thing, watch the result',
            'A price-and-yield table',
            'The breakeven yield at each price',
            'A second pair of eyes',
          ],
        },
      },
      { say: 'In lesson eight you ran a worst-year test. This is the careful version. We vary price and yield together and lay the results in a table.' },
      {
        say: 'First, how much does each move matter? Using your numbers: at 200 bushels a 10 cent price change moves revenue by $20 an acre.',
        board: {
          title: 'Which matters more?',
          lines: [
            '10¢ on price × 200 bu = $20 an acre',
            '10 bu on yield × $4.40 = $44 an acre',
            'Both move margin, in different amounts',
            'Know which risk is bigger for your crop',
          ],
        },
      },
      {
        say: 'Now the table: yields down the side, prices across the top. Each cell is margin per acre at a total cost of $840.',
        board: {
          title: 'Margin per acre (cost $840)',
          lines: [
            '170 bu: $4.00 → −$160; $4.40 → −$92; $4.80 → −$24',
            '200 bu: $4.00 → −$40; $4.40 → $40; $4.80 → $120',
            '230 bu: $4.00 → $80; $4.40 → $172; $4.80 → $264',
            'Red where negative, so the eye finds trouble',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: one cell of the table',
          prompt: 'Total cost is $840 an acre. What is the margin per acre at 170 bushels and a price of $4.40? Give the loss as a positive number.',
          answer: 92,
          accept: ['-92', '−92'],
          unit: 'dollars lost an acre',
          hints: [
            'Revenue = 170 × $4.40.',
            '748 − 840.',
          ],
          solution: 'Revenue = 170 × $4.40 = $748. Margin = $748 − $840 = −$92, a loss of $92 an acre.',
          after: 'That cell is red in your table. Reading red cells honestly is the point of a stress test.',
        },
      },
      { say: 'In a spreadsheet, build each cell with one formula that points at the yield and price labels, then copy it across. Never type the answers.' },
      { say: 'A second view is the breakeven yield at several prices. It answers: if the price is only this, how many bushels must I grow to survive?' },
      {
        solve: {
          title: 'Your turn: breakeven yield at $4.00',
          prompt: 'Total cost is $840 an acre. What yield, in bushels an acre, breaks even at a price of $4.00?',
          answer: 210,
          unit: 'bushels an acre',
          hints: [
            'Breakeven yield = total cost ÷ price.',
            '840 ÷ 4.',
          ],
          solution: 'Breakeven yield = $840 ÷ $4.00 = 210 bushels an acre. At $5.00 it would be 168.',
          after: 'If your county’s yield is under 210, a $4 corn price loses money. That is a finding you can state.',
        },
      },
      {
        check: {
          ask: 'Suppose your table showed losses in all the low-price columns, even at a good yield. What does that tell you about the crop in this setup?',
          replies: [
            'The table is wrong',
            'The crop depends on price staying above a certain level, so price risk matters most',
            'Yield does not matter',
            'The cost is too small',
          ],
          right: 1,
          why: 'Reading the pattern is the analysis. Losses across a price column mean the project’s main risk is a falling price, which a marketing plan or insurance could address.',
        },
      },
      { say: 'Now a real check on the work. Show your sheet to one real person: a teacher, a farmer, an extension agent, a family member who keeps accounts.' },
      {
        say: 'Ask three plain questions. People help when the question is specific. Write down their answers, because they will remember less than you hope.',
        board: {
          title: 'Questions for a reviewer',
          lines: [
            'Do these costs look right for our area?',
            'Is this yield reasonable here?',
            'What risk would you worry about that I missed?',
            'Thank them, then change something because of it',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer tells you your rent figure is too low for your county. What is the best response?',
          replies: [
            'Defend your figure; it came from a source',
            'Ask for his number, check a second source, and update the sheet and log',
            'Delete the rent line',
            'Ignore him, since he is not an economist',
          ],
          right: 1,
          why: 'Local knowledge is data. Ask for the figure, check it against a second source, and change the sheet while noting where the new number came from.',
        },
      },
      { say: 'Be a good reviewee. Take notes, say thanks, and do not argue. You do not have to agree with everything, but you do have to weigh it.' },
      { say: 'Fix what the review found, and re-run the hand check. Then list your three biggest assumptions and say which one hurts you most if it is wrong.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does a price-and-yield table show that a single breakeven number does not?',
          look: ['range', 'price', 'yield', 'risk'],
          model: 'A single breakeven gives one answer. The table shows how margin changes across prices and yields, so you can see which combinations lose money and which risk matters most.',
        },
      },
      { say: 'Homework is the stress test on your own sheet, plus one real review.' },
      { say: 'Next lesson we finish the project and turn it into something you can show.' },
    ],
    recap: [
      'A sensitivity table shows margin across a range of prices and yields, so you see which combinations lose money.',
      'Breakeven yield at a price is total cost divided by that price. Compute it at a few prices.',
      'Ask one real person to check costs, yield and missed risks, then update the sheet and the source log.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'breakeven yield', means: 'the yield at which revenue equals total cost at a given price' },
      { term: 'reviewer', means: 'a real person who checks your work and gives feedback' },
      { term: 'biggest assumption', means: 'the guess your result depends on most' },
    ],
    homework: {
      deed: 'Project step 3: add a sensitivity table and get one real review',
      how: '1) On a new tab, make a table of margin per acre for three yields and three prices, using formulas that refer to your cost total. 2) Add a row of breakeven yields at each price. 3) Color negative cells red. 4) Show the sheet to one real person and ask the three questions. 5) Write what they said and what you changed. 6) Name your biggest assumption.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ag201-16',
    title: 'Your project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Write a one-page brief a lender or employer could read in two minutes',
      'Turn the project into a résumé line and a 60-second interview answer',
      'Name what to learn next',
    ],
    steps: [
      {
        say: 'You have a sourced sheet, a stress test and a reviewer’s feedback. Today you turn it into something you can show and say. It is the part people skip.',
        board: {
          title: 'AG 201 · Project step 4: show it',
          lines: [
            'The one-page brief',
            'One line for a résumé or portfolio',
            'A 60-second answer for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'This is the same habit as the loan officer’s summary and the analyst’s note. The reader is busy and has to act. Write for that reader.' },
      { say: 'A sheet is not a deliverable. A page is. Busy people read a page in two minutes, and they judge how well you think by how clearly you write it.' },
      {
        say: 'Here is the shape of a good brief. Four short parts, in this order. Keep each one to a few sentences.',
        board: {
          title: 'The one-page brief',
          lines: [
            'The question: the crop, the place, the year',
            'The findings: breakeven price, margin, the table’s lesson',
            'The risks: the biggest assumption and what could go wrong',
            'The next step: what you would do or watch next',
          ],
        },
      },
      { say: 'Lead with the finding, not the method. Say the number first: “Corn needs about $4.20 a bushel at 200 bushels.” Then explain how.' },
      {
        check: {
          ask: 'Which opening line is best for a one-page brief?',
          replies: [
            'I made a spreadsheet with a lot of columns.',
            'Corn here needs about $4.20 a bushel at 200 bu an acre; below that it loses money.',
            'This was a hard project.',
            'Here are my costs, in no order.',
          ],
          right: 1,
          why: 'It leads with the finding, a number, and says what it means. The other lines describe effort or list data without telling the reader what matters.',
        },
      },
      { say: 'Be honest about limits. Say which numbers are estimates and which assumption could change the answer. Honesty makes a brief believable.' },
      {
        solve: {
          title: 'Your turn: a number for the brief',
          prompt: 'Your sheet shows a margin of $80 an acre on total cost of $840. As a percent of cost, what is the cushion? Round to one decimal place.',
          answer: 9.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Percent of cost = margin ÷ cost × 100.',
            '80 ÷ 840 = 0.0952.',
          ],
          solution: '80 ÷ 840 = 0.0952, or about 9.5% of cost. A price drop of just under 10% would erase it.',
          after: 'A number like that makes a risk clear in one sentence. Briefs love them.',
        },
      },
      {
        say: 'Now put the project to work. For a résumé or a portfolio, one line is enough. Start with a strong verb and include a number you can defend.',
        board: {
          title: 'The résumé line',
          lines: [
            'Built an enterprise budget for corn using extension data',
            'Computed a $4.20 breakeven at 200 bu an acre',
            'Stress-tested price and yield; reviewed with a farmer',
            'Say only what you actually did',
          ],
        },
      },
      {
        say: 'And the interview. When someone asks about a project, they want a short story. Use this order: what, how, what you found, what you learned.',
        board: {
          title: 'The 60-second answer',
          lines: [
            'What: a budget brief for one crop',
            'How: sourced numbers, formulas, a stress test, a review',
            'Found: the breakeven and the biggest risk',
            'Learned: one honest lesson or change',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you learned. Which answer is the strongest?',
          replies: [
            'Nothing really, it was homework.',
            'That my yield was too high; a farmer said so, I fixed the sheet, and breakeven rose.',
            'That farming is hard.',
            'That spreadsheets are fun.',
          ],
          right: 1,
          why: 'It is specific, honest and shows you took feedback and changed the work. Interviewers look for exactly that habit.',
        },
      },
      {
        code: {
          title: 'Write your résumé line and answer',
          kind: 'write',
          prompt: 'Write a one-sentence résumé line for a budget project on corn (breakeven $4.20 at 200 bu), then two or three sentences you could say in an interview about what you learned. Use only what is true.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Gives the $4.20 breakeven', uses: '4\\.20' },
            { name: 'Uses a strong action verb', uses: '\\b(built|calculated|computed|analyzed|developed|tested|compared|prepared|created)', flags: 'i' },
            { name: 'Says something learned or changed', uses: '\\b(learned|found|changed|realized|updated|discovered)', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Built, Calculated, Analyzed. Include the crop, the breakeven and the stress test.',
            'Then add what you learned or changed, such as a number a reviewer corrected.',
          ],
          solution: 'Built a one-crop enterprise budget for corn from extension data and calculated a $4.20 breakeven at 200 bushels an acre. I stress-tested price and yield and had a farmer review the costs. I learned that my first rent figure was low. After I changed it, the breakeven rose, and I now check each cost against a second source.',
          review: 'The professor looks for a strong verb, the real number, a stress test mention, and a true, specific thing learned or changed.',
          after: 'That is a line any employer can read in seconds. Say it plainly and it will do its work.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the next course or skill you plan to take, and one real person or place that could use this project.',
          example: 'AGBU 302, marketing, because my table shows price is the main risk. I will show the brief to my county extension agent.',
        },
      },
      { say: 'Keep it honest. Never claim more than you did. If a source did the hard part and you adapted it, say so. That is what professionals do.' },
      { say: 'Where next? AGBU 301 is farm and ranch management. AGBU 302 is commodity markets and marketing. AGBU 303 is agricultural finance and credit.' },
      { say: 'Share it. A project in a drawer helps no one, and a reader’s comment is worth more than another hour of polishing.' },
      { say: 'That is AG 201. You can read a market, find a breakeven, name a risk, and show your work. Finish the project, and keep it. It is real.' },
    ],
    recap: [
      'A one-page brief has four parts: the question, the findings with numbers, the risks, and the next step. Lead with the finding.',
      'Turn the project into one résumé line with a strong verb and a defensible number, and a 60-second answer: what, how, found, learned.',
      'Keep the project, share it with a real reader, and take AGBU 301, 302 or 303 next.',
    ],
    words: [
      { term: 'brief', means: 'a short document that gives a reader the findings and next step' },
      { term: 'finding', means: 'the main result of an analysis, stated plainly with a number' },
      { term: 'portfolio', means: 'a collection of your work to show an employer or school' },
      { term: 'deliverable', means: 'the finished thing you hand to someone' },
    ],
    homework: {
      deed: 'Project step 4: finish the one-page brief and share it with one real person',
      how: '1) Write a one-page brief with four parts: question, findings, risks, next step. 2) Lead with the breakeven number. 3) Add your sensitivity table or a summary of it. 4) Write one résumé line and a 60-second spoken answer. 5) Save the sheet and brief together as a PDF or folder. 6) Send it to a teacher, a farmer or an extension agent and ask for one comment.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A market has demand Qd = 100 − 10P and supply Qs = 20 + 10P. What is the equilibrium price?',
    replies: ['$3', '$4', '$5', '$8'],
    right: 1,
    why: 'Set 100 − 10P = 20 + 10P, so 80 = 20P and P = $4. Check: 100 − 40 = 60 and 20 + 40 = 60.',
  },
  {
    ask: 'Why can a bumper crop for the whole industry cut total farm revenue?',
    replies: [
      'Demand is inelastic, so the price falls more than the quantity rises',
      'Farmers always sell below cost',
      'Bigger crops are always lower quality',
      'Demand for food is perfectly elastic',
    ],
    right: 0,
    why: 'When buyers don’t respond much to price, selling more bushels takes a big price cut. Price times quantity can fall even as quantity rises.',
  },
  {
    ask: 'Which of these shifts the supply curve for corn?',
    replies: [
      'A fall in the price of corn',
      'A rise in the price of corn',
      'A new seed that raises yields everywhere',
      'A shopper buying less cereal',
    ],
    right: 2,
    why: 'A change in technology changes how much farmers offer at every price: the whole curve shifts. Price changes only move along the curve.',
  },
  {
    ask: 'Farm costs: $400 an acre variable and $350 fixed. Yield 150 bushels. What is the breakeven price?',
    replies: ['$2.67', '$5.00', '$2.33', '$7.50'],
    right: 1,
    why: 'Total = $750. $750 ÷ 150 bushels = $5.00. $2.67 uses variable costs only and $2.33 uses fixed only.',
  },
  {
    ask: 'The price has fallen below total cost but is above variable cost. What should a farmer do in the short run?',
    replies: [
      'Sit out, since any loss is too much',
      'Plant, because the price covers variable cost and part of fixed',
      'Plant twice as much to make up the difference',
      'Sell the land at once',
    ],
    right: 1,
    why: 'Fixed costs are owed either way, so each dollar above variable cost helps pay them. Over many years, though, total cost must be covered.',
  },
  {
    ask: 'Demand elasticity for a staple is −0.25 and the crop is 4% short. About how much does the price rise?',
    replies: ['1%', '4%', '25%', '16%'],
    right: 3,
    why: '−4 ÷ −0.25 = +16%. Inelastic demand turns a small shortage into a big price rise.',
  },
  {
    ask: 'Corn is $4.00 at harvest. Holding it costs 5¢ a bushel a month in all. What price in 6 months breaks even?',
    replies: ['$4.05', '$4.20', '$4.50', '$4.30'],
    right: 3,
    why: '6 × 5¢ = 30¢. $4.00 + $0.30 = $4.30. Below that, selling at harvest would have been better.',
  },
  {
    ask: 'Which event is an example of institutional risk?',
    replies: [
      'A change in a government program a farm relied on',
      'A hailstorm',
      'A rise in interest rates',
      'A worker’s illness',
    ],
    right: 0,
    why: 'Institutional risk comes from laws, rules and programs. Hail is production risk, interest rates are financial risk, and illness is human risk.',
  },
  {
    ask: 'Yield protection: average yield 160 bu, 75% coverage, price $5, actual yield 100. What is the payment per acre?',
    replies: ['$100', '$150', '$200', '$300'],
    right: 0,
    why: 'Guarantee = 160 × 0.75 = 120 bu. Shortfall = 20 bu. 20 × $5 = $100 an acre.',
  },
  {
    ask: 'A single corn farm is a price taker mainly because…',
    replies: [
      'It sells a different product from everyone else',
      'The government fixes the price',
      'It sells an identical commodity and is a tiny part of a huge market',
      'Buyers refuse to bargain',
    ],
    right: 2,
    why: 'Thousands of sellers offer the same product, and one farm’s output is a speck of the total. Nobody has a reason to pay it more than the market price.',
  },
  {
    ask: 'Demand is Qd = 120 − 10P. Supply was Qs = 10P, but a drought changes it to Qs = −10 + 10P. What is the new equilibrium price?',
    replies: ['$5.50', '$6.00', '$6.50', '$7.00'],
    right: 2,
    why: 'Set 120 − 10P = −10 + 10P, so 130 = 20P and P = $6.50. Check: demand 120 − 65 = 55 and supply −10 + 65 = 55.',
  },
  {
    ask: 'A price rises 20% and the quantity bought falls 6%. What is the size of the elasticity, and is demand elastic or inelastic?',
    replies: ['0.3, inelastic', '3.3, elastic', '0.3, elastic', '1.2, elastic'],
    right: 0,
    why: '6 ÷ 20 = 0.3. A size under 1 is inelastic: buyers hardly change what they buy when the price moves.',
  },
  {
    ask: 'A farm has 100 acres of corn earning $80 an acre and 50 acres of soybeans earning $110 an acre. What is its whole-farm margin?',
    replies: ['$190', '$8,000', '$5,500', '$13,500'],
    right: 3,
    why: 'Corn: 100 × $80 = $8,000. Soybeans: 50 × $110 = $5,500. Total $13,500. Margin per acre times acres, then add.',
  },
  {
    ask: 'A new soybean seed costs $15 an acre more. Soybeans sell for $10 a bushel. How many extra bushels must it yield just to pay for itself?',
    replies: ['0.67 bushel', '1.5 bushels', '15 bushels', '150 bushels'],
    right: 1,
    why: 'Break-even gain = added cost ÷ price = $15 ÷ $10 = 1.5 bushels an acre. Above that the seed pays.',
  },
  {
    ask: 'December corn futures are $4.70 and the elevator’s basis is −$0.45. What is its cash bid?',
    replies: ['$4.25', '$4.70', '$5.15', '$0.45'],
    right: 0,
    why: 'Cash bid = futures + basis = $4.70 + (−$0.45) = $4.25. A negative basis is the local discount from the futures price.',
  },
  {
    ask: 'Corn bids $4.10 now and $4.50 for delivery in 5 months. Holding costs 5¢ a bushel a month. What does waiting gain per bushel?',
    replies: ['$0.40', '$0.25', '$0.15', '$0.65'],
    right: 2,
    why: 'Price gain is $0.40. Holding costs 5 × $0.05 = $0.25. Net gain = $0.15 a bushel, if the later bid can really be had.',
  },
  {
    ask: 'USDA’s table shows 0.9 billion bushels of ending corn stocks against 12 billion bushels of use. What is stocks-to-use?',
    replies: ['1.3%', '10.8%', '75%', '7.5%'],
    right: 3,
    why: '0.9 ÷ 12 = 0.075, or 7.5%. A lower ratio means a thinner cushion against a short crop.',
  },
  {
    ask: 'A farm’s $10,000 loan payment is $7,500 principal and $2,500 interest. How much is a farm expense for the year?',
    replies: ['$2,500', '$7,500', '$10,000', '$0'],
    right: 0,
    why: 'Only interest is an expense. Principal repays borrowed money, so it uses cash but isn’t a cost of production.',
  },
  {
    ask: 'Your extension budget assumes 220 bushels, but your county averages 190. What should your project do?',
    replies: [
      'Use 220, since it is published',
      'Use 190, and note the difference in your sources',
      'Use 250 to be optimistic',
      'Leave yield out',
    ],
    right: 1,
    why: 'A budget should fit your place. Use the local average and say so. A flattering yield makes breakeven look better than it is.',
  },
  {
    ask: 'In a brief for a lender, which should come first?',
    replies: [
      'How hard the project was',
      'A list of every formula used',
      'The main finding, such as the breakeven price, stated with a number',
      'Your favorite crop',
    ],
    right: 2,
    why: 'Busy readers want the finding first. Then the supporting numbers, the risks and the next step, with sources and limits stated honestly.',
  },
];
