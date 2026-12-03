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
                'A surplus builds, and sellers cut their price to move it',
                'Buyers pay $7 anyway',
                'Farmers offer even more',
              ],
              right: 0,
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
                'Barely: 37¢ against 35¢ of cost',
                'Yes, it pays a lot more than it costs',
                'No, it loses 35¢',
              ],
              right: 0,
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
];
