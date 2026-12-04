// ECON 302 — International Trade & Policy. Professor Priya Selvaratnam, the
// Curve Room, in the Goldmark Exchange (stations: the demonstration table, the
// supply and demand board; Lena the graduate assistant stands at the board). Four
// lessons and the final test; the shape is written at the top of ./index.js.
// Comparative advantage and the gains from trade; tariffs, quotas and trade wars
// (a small-country model, worked in numbers); trade agreements and the WTO; trade
// balances (NX = S − I) and what a deficit does and does not mean. American
// institutions as they are today. Numbers in the worked examples are made up.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'econ302-1',
    title: 'Comparative advantage and gains from trade',
    minutes: 13,
    goals: [
      'Tell absolute advantage from comparative advantage using opportunity cost',
      'Show with numbers that specialization and trade leave both countries better off',
      'Say who gains and who loses inside a country when it trades',
    ],
    steps: [
      {
        say: 'Welcome to ECON 302. Trade is in the news every week, and most of what is said skips the evidence. We start with the oldest idea in the subject.',
        board: {
          title: 'ECON 302 · Lesson 1: Gains from Trade',
          lines: [
            'Absolute and comparative advantage',
            'Opportunity cost, country by country',
            'Specialize, then trade',
            'Who gains and who loses inside a country',
          ],
        },
      },
      { say: 'Picture the best lawyer in town. She also types faster than her assistant. Should she type her own briefs? Almost never. Why?' },
      { say: 'Because her hour is worth more in court. Typing costs her more in lost legal work than it costs her assistant to type. The lawyer should do law.' },
      { say: 'Absolute advantage: making more with the same resources. Comparative advantage: a lower opportunity cost. Only the second decides who should do what.' },
      { say: 'Now two countries, Home and Foreign, each with six workers, each making wheat and shirts. Here is what one worker makes in a day.' },
      {
        say: 'Look at the opportunity costs, the thing given up.',
        board: {
          title: 'Output per worker per day',
          lines: [
            'Home: 12 bushels of wheat OR 3 shirts',
            'Foreign: 4 bushels of wheat OR 2 shirts',
            'Home is better at both: absolute advantage in both',
            'Opportunity cost of a shirt: Home 4 bushels, Foreign 2',
            'Opportunity cost of a bushel: Home 1/4 shirt, Foreign 1/2',
          ],
        },
      },
      { say: 'Home gives up four bushels for every shirt. Foreign gives up only two. So Foreign is the cheap shirt-maker, and Home is the cheap wheat-grower.' },
      {
        check: {
          ask: 'With a month’s labor, Country A makes 10 cars or 20 tons of steel. Country B makes 6 cars or 18 tons. Who has the comparative advantage in cars?',
          replies: ['B, since steel is its strength', 'A: a car costs it 2 tons, B 3 tons', 'Neither: A is better at both', 'B, since it makes fewer cars'],
          right: 1,
          why: 'A gives up 20 ÷ 10 = 2 tons of steel per car. B gives up 18 ÷ 6 = 3 tons. A’s cost is lower, so A has the comparative advantage in cars, even though it is also better at steel.',
        },
      },
      {
        say: 'First, no trade. Each country puts half its workers on each good.',
        board: {
          title: 'Without trade (3 workers on each good)',
          lines: [
            'Home: 36 bushels, 9 shirts',
            'Foreign: 12 bushels, 6 shirts',
            'World total: 48 bushels, 15 shirts',
          ],
        },
      },
      { say: 'Now specialize. Foreign puts all six on shirts: 12. Home needs 3 more shirts to keep the world’s total at 15. That is one worker. Five grow wheat.' },
      {
        say: 'Same shirts. More wheat. Nothing but moving workers to their cheaper job.',
        board: {
          title: 'With specialization',
          lines: [
            'Foreign: 12 shirts, 0 bushels',
            'Home: 60 bushels, 3 shirts',
            'World total: 60 bushels, 15 shirts',
            'Same shirts, 12 more bushels from the same workers',
            'The gain is real output, before anyone trades a thing',
          ],
        },
      },
      {
        lab: {
          title: 'Settle the terms of trade',
          at: 0,
          intro: 'Come over to the demonstration table. Brass tokens stand for bushels and shirts. We will trade at 3 bushels a shirt and see who comes out ahead.',
          steps: [
            {
              do: 'Foreign sells 9 shirts at 3 bushels each',
              ask: 'How many bushels does Foreign receive?',
              replies: ['9', '27', '36'],
              right: 1,
              why: '9 shirts × 3 bushels = 27 bushels. The price of a shirt, 3 bushels, is the terms of trade.',
            },
            {
              do: 'Count Foreign’s pile',
              see: 'Foreign has 3 shirts and 27 bushels. Before trade it had 6 shirts and 12 bushels: 3 fewer shirts, 15 more bushels. At its own price of 2 bushels a shirt, it is clearly ahead.',
            },
            {
              do: 'Count Home’s pile',
              ask: 'Home has 33 bushels and 12 shirts. Before trade it had 36 bushels and 9 shirts. How is Home doing?',
              replies: ['Better: three more shirts for three fewer bushels', 'Worse off', 'The same'],
              right: 0,
              why: 'Home gave up 3 bushels and gained 3 shirts. Making 3 shirts itself would have cost it 12 bushels.',
            },
            {
              do: 'Try a price of 5 bushels a shirt',
              ask: 'Home can make a shirt for 4 bushels. Would Home buy shirts at 5?',
              replies: ['Yes: it is cheaper than making them', 'No: it can make a shirt for 4 bushels', 'Only if Foreign pays a tariff'],
              right: 1,
              why: 'Trade happens only at a price between the two opportunity costs, here 2 and 4. Outside that range one side does better at home.',
            },
          ],
          record: 'In your own words: why does a country that is better at everything still gain from trade?',
          after: 'Both ended up with more than they began. That is the whole idea of gains from trade, in four counters.',
        },
      },
      { say: 'The price must land between the two opportunity costs: here between 2 and 4 bushels a shirt. Where it lands depends on bargaining and on world demand.' },
      {
        solve: {
          title: 'Opportunity cost',
          prompt: 'In Country X, one worker makes either 8 laptops or 24 phones in a week. What is X’s opportunity cost of one laptop, in phones?',
          answer: 3,
          unit: 'phones',
          hints: [
            'Giving up all the laptops gives 24 phones, so compare the two totals.',
            '24 phones ÷ 8 laptops.',
          ],
          solution: 'A worker can make 24 phones or 8 laptops, so one laptop costs 24 ÷ 8 = 3 phones. Reverse: one phone costs 8 ÷ 24 = 1/3 laptop.',
          after: 'Three phones. Always compare what is given up. That is the number that decides comparative advantage.',
        },
      },
      {
        solve: {
          title: 'A trade',
          prompt: 'Country Y makes 5 laptops or 10 phones a worker-week, so a laptop costs it 2 phones; X’s costs 3. At 2.5 phones per laptop, Y sells 10 laptops. How many phones does Y get?',
          answer: 25,
          unit: 'phones',
          hints: [
            'Price: 2.5 phones for each laptop.',
            '10 laptops × 2.5 phones.',
          ],
          solution: '10 laptops × 2.5 phones = 25 phones. Y would only make 20 phones with the same labor, and X would pay 30 phones to make 10 laptops itself, so 25 is a good deal for both.',
          after: 'Twenty-five. Y gets 25 phones for what would cost it 20 at home. X pays 25 for what would cost it 30.',
        },
      },
      {
        say: 'But gains for the country as a whole do not mean gains for every person in it. Home’s shirt-makers lose their jobs. Its wheat farmers gain.',
        board: {
          title: 'Winners and losers inside a country',
          lines: [
            'Gains in total: more output and lower prices',
            'Export industries gain; import-competing ones lose',
            'In theory winners could compensate losers',
            'In practice they often do not',
            'Studies of the “China shock” found job losses in some towns',
          ],
        },
      },
      { say: 'Studies of the 2000s “China shock” found import competition cost jobs in particular towns and industries, and many workers did not easily move on.' },
      { say: 'Trade also brings variety, lower prices through competition, and bigger markets. Advantages come from technology, climate and skills.' },
      {
        check: {
          ask: 'A commentator says, “Trade makes the country as a whole better off, so no worker is hurt.” What is wrong with that?',
          replies: ['Nothing: that is what the theory says', 'Comparative advantage is false', 'Total gains can hide real losers in particular industries', 'Trade only helps big firms'],
          right: 2,
          why: 'The theory says total gains exceed total losses. It never says every person gains. Good policy asks about the losers too, and what could help them.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the difference between absolute and comparative advantage, with a small example of your own.',
          example: 'A doctor who is also the fastest typist still hires a typist: her time is worth more as a doctor. Comparative advantage is about what you give up, not who is best.',
        },
      },
      { say: 'Next time: what governments do to limit trade, and what it costs. Tariffs, quotas and trade wars.' },
    ],
    recap: [
      'Absolute advantage is making more with the same resources. Comparative advantage is a lower opportunity cost, and it decides who should make what.',
      'A country better at everything still gains by specializing where its opportunity cost is lower and trading at a price between the two costs.',
      'Both countries can consume more than before, because specialization raises total output.',
      'Gains are not spread evenly: import-competing workers can lose, and the losses can be concentrated in certain places.',
    ],
    words: [
      { term: 'absolute advantage', means: 'the ability to make more of a good with the same resources' },
      { term: 'comparative advantage', means: 'the ability to make a good at a lower opportunity cost than someone else' },
      { term: 'opportunity cost', means: 'what you give up to get something' },
      { term: 'specialization', means: 'concentrating on making the goods you make at the lowest opportunity cost' },
      { term: 'terms of trade', means: 'the price at which one good trades for another between countries' },
      { term: 'gains from trade', means: 'the extra goods and services countries enjoy by specializing and trading' },
      { term: 'autarky', means: 'having no trade with the outside world' },
    ],
    homework: {
      deed: 'Look up your state’s top exports and name the likely advantage',
      how: 'Search “Census foreign trade [your state] exports” and find your state’s top three export products and its top destinations. For one, write two lines: why might your state have a lower opportunity cost of making it than others?',
      link: 'https://www.census.gov/foreign-trade/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'econ302-2',
    title: 'Tariffs, quotas and trade wars',
    minutes: 14,
    goals: [
      'Work out who gains and who loses from a tariff, in numbers',
      'Tell a tariff from a quota and say who gets the money',
      'Explain why retaliation turns a tariff into a trade war',
    ],
    steps: [
      {
        say: 'In 2018 the U.S. put tariffs on imported steel and aluminum, and the price of steel at home went up. Who paid, who gained, and who got the money?',
        board: {
          title: 'ECON 302 · Lesson 2: Tariffs and Quotas',
          lines: [
            'A small country’s market and a tariff',
            'Winners, losers and the deadweight loss',
            'Tariff vs. quota',
            'Retaliation and trade wars',
          ],
        },
      },
      { say: 'A tariff is a tax on an imported good, collected at the border. A quota is a limit on how much may come in. Both raise the price at home.' },
      { say: 'We start with a small country. It is too small to change the world price, so it can buy any amount at $20 a unit. Here is its home market.' },
      {
        say: 'First, how the market looks with no trade, then with free trade.',
        board: {
          title: 'A small country’s market',
          lines: [
            'Demand: Qd = 120 − 2P · Supply: Qs = 2P − 20',
            'No trade: P = 35, Q = 50',
            'Free trade at the world price $20: Qd = 80, Qs = 20',
            'Imports = 80 − 20 = 60 units',
            'Home producers sell 20; foreigners fill the rest',
          ],
        },
      },
      { say: 'Now add a $5 tariff. Imports cost $25 at the border, so the home price rises to $25. Home producers can charge that too.' },
      {
        say: 'At $25 everything shifts. Work out the new quantities and the boxes.',
        board: {
          title: 'A $5 tariff',
          lines: [
            'Domestic price: $25',
            'Qd = 70, Qs = 30, imports = 40',
            'Government revenue = $5 × 40 = $200',
            'Consumers lose: ½(80 + 70) × 5 = 375',
            'Producers gain: ½(20 + 30) × 5 = 125',
          ],
        },
      },
      { say: 'Consumers lose 375. Producers gain 125 and the government collects 200. That is 325 that lands in someone’s pocket. The other 50 is gone.' },
      {
        say: 'That lost 50 is the deadweight loss, in two triangles.',
        board: {
          title: 'The deadweight loss',
          lines: [
            'Net loss = 375 − 125 − 200 = 50',
            'Two triangles: ½(5)(10) + ½(5)(10) = 25 + 25',
            'One: units made at home that cost more than $20',
            'Other: units consumers gave up that were worth over $20',
            'Protection moves money, and wastes some on the way',
          ],
        },
      },
      {
        lab: {
          title: 'Draw the tariff on the board',
          at: 1,
          intro: 'Come over to the supply and demand board. Lena has the home market drawn, with the $20 world price as a flat line. Add the tariff and read the boxes.',
          steps: [
            {
              do: 'Mark free trade',
              see: 'Demand meets the $20 line at 80 units. Supply meets it at 20 units. The gap, 60 units, is imported.',
            },
            {
              do: 'Raise the line by the $5 tariff',
              ask: 'At the $25 line, how many units do consumers buy?',
              replies: ['70', '75', '80'],
              right: 0,
              why: 'Qd = 120 − 2(25) = 70. Higher price, less bought: 10 units fewer than under free trade.',
            },
            {
              do: 'Read the imports',
              ask: 'Home supply at $25 is 30 units. How many units are imported?',
              replies: ['30', '40', '70'],
              right: 1,
              why: 'Imports = what consumers buy minus what home firms make = 70 − 30 = 40 units.',
            },
            {
              do: 'Shade the revenue box',
              ask: 'How much does the government collect?',
              replies: ['$125', '$375', '$200'],
              right: 2,
              why: 'Revenue = tariff × imports = $5 × 40 = $200. It is a transfer from consumers to the government.',
            },
            {
              do: 'Shade the two triangles',
              ask: 'What is the deadweight loss?',
              replies: ['$50', '$25', '$200'],
              right: 0,
              why: 'Each triangle is ½ × 5 × 10 = 25, so the loss is $50. Nobody gets it. It is the waste from distorted production and lost purchases.',
            },
          ],
          record: 'In your own words: who gains, who loses and who collects when a small country adds a tariff?',
          after: 'Consumers lose, producers and the treasury gain, and society as a whole loses a bit. That is nearly every tariff in a model.',
        },
      },
      {
        check: {
          ask: 'A tariff on steel helps steelmakers. Who else is most directly affected?',
          replies: ['Carmakers and builders, who pay more for steel', 'Nobody else', 'Only foreign governments', 'Farmers, who pay less for steel'],
          right: 0,
          why: 'Steel is an input. Industries that buy it face higher costs, which can cost them sales or jobs. Tariffs on inputs often hurt more workers than they help.',
        },
      },
      {
        solve: {
          title: 'A bigger tariff',
          prompt: 'Same market, world price $20. The tariff doubles to $10. Home price becomes $30. Qd = 120 − 2P, Qs = 2P − 20. What is the deadweight loss, in dollars?',
          answer: 200,
          unit: 'dollars',
          hints: [
            'At $30: Qd = 60 and Qs = 40. Free trade had Qd = 80 and Qs = 20.',
            'Two triangles of ½ × 10 × 20 each.',
          ],
          solution: 'Production triangle: ½ × 10 × (40 − 20) = 100. Consumption triangle: ½ × 10 × (80 − 60) = 100. Total 200.',
          after: 'Two hundred. The tariff doubled but the loss quadrupled, from 50 to 200. Big tariffs do far more damage than small ones.',
        },
      },
      {
        check: {
          ask: 'The tariff rises from $5 to $10 in this market. What happens to government revenue?',
          replies: ['It doubles, to $400, as the tariff doubles', 'It stays at $200, since imports shrink', 'It falls to zero, since imports stop', 'It rises, but by less than double'],
          right: 1,
          why: 'At $5: 40 imports × $5 = $200. At $10: 20 imports × $10 = $200. A higher tariff shrinks the imports it taxes, so revenue does not simply double.',
        },
      },
      { say: 'Now a quota. Say the country allows only 40 units in. Home price rises until the gap is 40, which is exactly $25. Same price, same loss to consumers.' },
      { say: 'The difference is the $200 box. With a tariff the government collects it. With a quota it goes to whoever holds the import licenses.' },
      {
        check: {
          ask: 'A quota limits imports to 40 units. The government gives import licenses free to importers. Who gets the $200?',
          replies: ['The government', 'Consumers', 'Nobody: it disappears', 'Whoever holds the licenses'],
          right: 3,
          why: 'A license holder can buy at $20 and sell at $25. That gap is quota rent. Auctioning the licenses would hand it to the government, making the quota act like a tariff.',
        },
      },
      { say: 'Why do it? To protect jobs, young industries or security, to bargain, or for revenue. In the 1800s tariffs were the U.S. government’s main income.' },
      { say: 'A big country’s tariff can push the world price down and shift some cost abroad. But others retaliate, and everyone loses. That is the “war.”' },
      { say: 'In 1930 the Smoot-Hawley Tariff raised U.S. duties on thousands of goods. Over 1,000 economists urged a veto. Partners retaliated and trade shrank.' },
      { say: 'In 2018 the U.S. taxed steel, aluminum and many Chinese goods. Studies found U.S. buyers paid nearly all of it. China hit U.S. farm goods in return.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “A tariff makes the foreign country pay.” Explain why, in our model, the home market pays instead.',
          look: ['world price', 'consumers', 'domestic price', 'tax'],
          model: 'A small country faces a fixed world price. The foreign seller still gets $20. The tariff only raises the price at home, so home consumers pay more and the home government and producers gain a part.',
        },
      },
      { say: 'Next time: how countries bind themselves not to do this, through trade agreements and the WTO.' },
    ],
    recap: [
      'A tariff raises the home price to world price plus tariff. Consumers lose, home producers and the government gain, and there is a deadweight loss.',
      'In our model a $5 tariff gives revenue 200, consumer loss 375, producer gain 125 and a deadweight loss of 50. A $10 tariff quadruples the loss.',
      'A quota that fills the same gap gives the same home price. The tariff’s revenue goes instead to whoever holds the licenses.',
      'Retaliation turns one tariff into a trade war, as with Smoot-Hawley in 1930. Studies of the 2018 tariffs found U.S. buyers paid nearly all the cost.',
    ],
    words: [
      { term: 'tariff', means: 'a tax on an imported good, collected at the border' },
      { term: 'quota', means: 'a legal limit on the quantity of a good that may be imported' },
      { term: 'deadweight loss', means: 'the value lost to everyone when a tax or limit stops beneficial trades' },
      { term: 'world price', means: 'the price at which a small country can buy or sell any amount abroad' },
      { term: 'quota rent', means: 'the profit earned by whoever holds the right to import under a quota' },
      { term: 'retaliation', means: 'a country’s own tariffs in answer to another’s' },
      { term: 'protection', means: 'policies that shield domestic producers from foreign competition' },
    ],
    homework: {
      deed: 'Work a tariff problem of your own, and find a real tariff rate',
      how: 'Take Qd = 90 − P, Qs = P − 10, world price $30, tariff $10. Find the new price, quantities, imports, revenue and deadweight loss (you should get revenue 200 and loss 100). Then look up the real U.S. tariff on one product you buy, in the tariff schedule.',
      link: 'https://hts.usitc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'econ302-3',
    title: 'Trade agreements and the WTO',
    minutes: 13,
    goals: [
      'Explain why countries bind themselves with trade agreements, and the WTO’s core rules',
      'Tell a free-trade area from a customs union, and trade creation from trade diversion',
      'Say what dumping is and how disputes are settled',
    ],
    steps: [
      {
        say: 'Why would any country use tariffs, if they cost it? Each gains by taxing others’ goods, yet all lose together. Agreements break that trap.',
        board: {
          title: 'ECON 302 · Lesson 3: Trade Agreements',
          lines: [
            'The GATT and the WTO: the core rules',
            'Free-trade areas and customs unions',
            'Trade creation and trade diversion',
            'Dumping, safeguards and disputes',
          ],
        },
      },
      { say: 'After World War II, 23 countries signed the General Agreement on Tariffs and Trade, the GATT, in 1947. Rounds of talks cut tariffs sharply.' },
      { say: 'In 1995 its work moved into a permanent body, the World Trade Organization, in Geneva. It has more than 160 members.' },
      {
        say: 'Here are its core rules.',
        board: {
          title: 'Core WTO rules',
          lines: [
            'Most-favored-nation: same tariff for every member',
            'National treatment: imports treated like local goods',
            'Bound tariffs: a ceiling a member promises not to pass',
            'Exceptions: free-trade areas, safety, security',
            'Disputes go to a panel, not to retaliation',
          ],
        },
      },
      { say: 'Most-favored nation sounds like a favorite but means the opposite. Whatever tariff you give your best-treated partner, you must give every member.' },
      { say: 'National treatment: once a French cheese clears customs, the state cannot tax it more than a local cheese. A hidden tax inside is not allowed.' },
      {
        check: {
          ask: 'A WTO member charges 5% on cars from Japan and wants 20% on cars from Mexico, both members, no special deals. Allowed?',
          replies: ['Yes, each country sets its own', 'Yes, if Mexico is poorer', 'No: it breaks most-favored-nation treatment', 'Yes, if temporary'],
          right: 2,
          why: 'MFN requires the same tariff on like goods from every member, unless a free-trade area or another exception applies. Singling out one partner is what it forbids.',
        },
      },
      { say: 'One big exception: a group may cut tariffs among themselves faster than for outsiders, if the deal covers substantially all trade between them.' },
      {
        say: 'Deals come in levels.',
        board: {
          title: 'Levels of integration',
          lines: [
            'Free-trade area: no tariffs inside; each sets its own outside',
            'Customs union: no tariffs inside, one common outside tariff',
            'Common market: also free movement of labor and capital',
            'Economic union: also shared policies (the EU goes furthest)',
            'USMCA: free-trade area. EU and Mercosur: customs unions',
          ],
        },
      },
      { say: 'The U.S., Mexico and Canada trade under the USMCA, in force since July 2020. It replaced NAFTA (1994). Rules of origin say what counts as made there.' },
      { say: 'Trade creation: cheaper partner goods replace costly home-made ones. Trade diversion: partner goods replace even cheaper goods from outside.' },
      {
        say: 'Jacob Viner saw this in 1950. A numbers case shows why diversion is a cost.',
        board: {
          title: 'Diversion: an example',
          lines: [
            'Tariff 25% on all. Asia sells shirts at $10, partner at $12',
            'Before: Asia’s shirt costs $12.50 here ($10 + $2.50 duty)',
            'After the deal: partner’s shirt costs $12, duty free',
            'Buyers switch and pay less: $12 instead of $12.50',
            'But the country now pays $12 to foreigners, not $10',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of diversion',
          prompt: 'Using the board: before the deal shirts came from Asia at $10 plus a 25% tariff. After, from the partner at $12, duty free. How much worse off is the country as a whole, per shirt, in dollars?',
          answer: 2,
          unit: 'dollars',
          hints: [
            'Compare what the country pays to foreign sellers, before and after.',
            'The $2.50 duty before was paid to its own government, so it was not a loss to the country.',
          ],
          solution: 'Before: the country paid foreigners $10 a shirt; the $2.50 duty went to its own treasury. After: it pays foreigners $12. So the country as a whole is worse off by $12 − $10 = $2 a shirt, even though buyers saved 50 cents.',
          after: 'Two dollars. Buyers saved 50 cents, but the government lost $2.50 of revenue. That is trade diversion.',
        },
      },
      {
        lab: {
          title: 'Reading a tariff schedule',
          at: 0,
          intro: 'Come over to the table. Lena has printed a line from a tariff schedule, made-up numbers in the real layout. Let us read it like a customs broker.',
          steps: [
            {
              do: 'Read the General column',
              see: 'It reads 6%. This is the most-favored-nation rate: what members without a special deal pay on this shirt.',
            },
            {
              do: 'Read the Special column',
              ask: 'It says “Free” for partner A, a free-trade partner. What does a shirt from A pay?',
              replies: ['6%', 'Nothing', 'Half of 6%'],
              right: 1,
              why: 'The Special column lists lower rates for countries with a trade agreement. A’s shirt enters duty free, if it meets the rules of origin.',
            },
            {
              do: 'Read the Column 2 rate',
              see: 'Column 2 lists a much higher rate, 35%. It applies only to a few countries that do not get normal trade relations with the U.S.',
            },
            {
              do: 'Check a shirt from country B',
              ask: 'B is a WTO member with no free-trade deal with the U.S. What do its shirts pay?',
              replies: ['6%', 'Free', '35%'],
              right: 0,
              why: 'Members without a deal get the General (MFN) rate: 6%. The Special rate needs an agreement, and Column 2 is for countries outside normal relations.',
            },
            {
              do: 'Ask about rules of origin',
              ask: 'A shirt is sewn in B from cloth made in A. For the Special rate, what must the importer show?',
              replies: ['Nothing', 'That A’s government approved it', 'That it meets the agreement’s rules of origin'],
              right: 2,
              why: 'Rules of origin say how much of a good must come from partner countries to get the lower rate. Without them, outsiders could route goods through a partner.',
            },
          ],
          record: 'In your own words: why does a free-trade area need rules of origin?',
          after: 'That is how it looks on a real tariff schedule. Three columns, three kinds of treatment.',
        },
      },
      {
        check: {
          ask: 'Country H pays $14 for home-made shirts. After a free-trade deal it buys partner shirts at $11, also the cheapest in the world. What happened?',
          replies: ['Trade diversion', 'No effect', 'A quota', 'Trade creation'],
          right: 3,
          why: 'Cheaper partner goods replaced costlier home production, and the partner is also the lowest-cost source. That is trade creation: pure gain.',
        },
      },
      { say: 'Dumping is selling abroad below the home price or below cost. WTO rules allow an anti-dumping duty if it injures local makers.' },
      { say: 'Safeguards allow temporary tariffs on an import surge, and countervailing duties answer subsidies. Critics say they can be hidden protection.' },
      {
        check: {
          ask: 'A foreign firm sells shirts at $8 in the U.S. and $12 at home. Local makers say they are being hurt. What is this?',
          replies: ['Dumping: it may draw a duty if injury is shown', 'A safeguard: a temporary tariff on a surge of imports', 'Most-favored-nation treatment of a trading partner', 'A quota on the number of shirts that may enter'],
          right: 0,
          why: 'Selling abroad below the home price is dumping. Duties require two findings: dumping and injury to local producers. Low prices alone are not illegal.',
        },
      },
      { say: 'Disputes go to a WTO panel. Since December 2019 the appeals body has not worked, since members have not agreed on its judges. Reform talks continue.' },
      { say: 'The Doha round, launched in 2001, stalled. Since then, countries have turned to regional deals. The WTO’s rules still matter, but progress is slow.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the difference between a free-trade area and a customs union, with one real example of each.',
          example: 'A free-trade area drops tariffs inside, and each member keeps its own tariffs on outsiders (USMCA). A customs union also has one common outside tariff (the EU).',
        },
      },
      { say: 'Next time: trade balances. What a deficit is, what causes it, and what it does not mean.' },
    ],
    recap: [
      'The GATT (1947) became the WTO (1995). Core rules: most-favored-nation, national treatment, bound tariffs, and disputes decided by panels.',
      'Free-trade areas and customs unions are the big exception to MFN. A customs union adds one common tariff on outsiders.',
      'Trade creation swaps costly home goods for cheaper partner goods. Trade diversion swaps cheaper outside goods for partner ones, at a cost.',
      'Dumping plus injury can justify duties. The WTO’s appeals body has not worked since December 2019.',
    ],
    words: [
      { term: 'most-favored-nation', means: 'the rule that a tariff given to one member must be given to all' },
      { term: 'national treatment', means: 'imports must be treated like local goods once they are in' },
      { term: 'free-trade area', means: 'a group with no tariffs inside, each member keeping its own outside tariff' },
      { term: 'customs union', means: 'a free-trade area with one common tariff on outsiders' },
      { term: 'rules of origin', means: 'the rules saying which goods count as made in the partner region' },
      { term: 'trade diversion', means: 'a deal that shifts buying from a cheaper outsider to a partner' },
      { term: 'dumping', means: 'selling abroad below the home price or below cost' },
      { term: 'safeguard', means: 'a temporary tariff against a surge of imports' },
    ],
    homework: {
      deed: 'Look up one real tariff line in the U.S. tariff schedule',
      how: 'Open the Harmonized Tariff Schedule and search a product you own, such as “sneakers” or “backpacks”. Find its General rate and whether the Special column lists any free partners. Write the rate, one country with a lower rate, and one thing you learned.',
      link: 'https://hts.usitc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'econ302-4',
    title: 'Trade balances and what they mean',
    minutes: 14,
    goals: [
      'Define the trade balance and the current account, and match them to capital flows',
      'Use NX = S − I to say what drives a deficit',
      'Judge a headline about trade deficits against the evidence',
    ],
    steps: [
      {
        say: 'A headline reads, “U.S. posts record trade deficit.” Is that good, bad or neither? Most people answer from the gut. We will answer from the accounts.',
        board: {
          title: 'ECON 302 · Lesson 4: Trade Balances',
          lines: [
            'Trade balance and current account',
            'Two sides of one ledger',
            'Net exports = saving − investment',
            'What a deficit does and does not mean',
          ],
        },
      },
      { say: 'The trade balance is exports minus imports. When imports are larger, that is a trade deficit. When exports are larger, it is a surplus.' },
      { say: 'The current account is wider: goods, services, income earned on foreign investments, and transfers. For the U.S. the two usually move together.' },
      { say: 'Money does not vanish. If we buy more than we sell, the difference is paid in IOUs and assets: foreigners buy U.S. bonds, stocks, land and companies.' },
      {
        say: 'So every deficit has a matching flow the other way.',
        board: {
          title: 'Two sides of one ledger',
          lines: [
            'Current account deficit: money sent abroad on net',
            'Net capital inflow: foreign money invested here, on net',
            'The two match exactly (apart from measurement error)',
            'A deficit means borrowing from, or selling assets to, foreigners',
            'A surplus means lending to, or buying assets from, them',
          ],
        },
      },
      {
        lab: {
          title: 'Two ledgers, one balance',
          at: 0,
          intro: 'Come to the table. Lena has laid out a made-up country’s year, in billions: goods on one page, assets on the other. Ignore income and gifts.',
          steps: [
            {
              do: 'Add up goods and services',
              see: 'Exports are 2,900. Imports are 3,500. The trade balance is −600: a deficit of 600.',
            },
            {
              do: 'Look at the asset page',
              ask: 'Its residents bought 700 of foreign assets. Foreigners bought 1,300 of its assets. What is the net inflow of foreign capital?',
              replies: ['2,000', '600', '700'],
              right: 1,
              why: '1,300 − 700 = 600. Net, foreigners put 600 more into this country than it put into theirs.',
            },
            {
              do: 'Match the two pages',
              see: 'A deficit of 600 on the current account, a net capital inflow of 600. The same number, seen from two sides. It had to match.',
            },
            {
              do: 'Ask what the foreigners now hold',
              ask: 'What do foreigners hold that they did not before?',
              replies: ['Its gold', 'Nothing: the money was a gift', 'Claims on the country: bonds, stocks, property'],
              right: 2,
              why: 'The deficit is paid for with assets. Foreigners hold more claims on this country’s future income. Whether that is fine depends on what the money was used for.',
            },
          ],
          record: 'In your own words: why must a current account deficit be matched by a capital inflow?',
          after: 'Two views of one transaction. A deficit is not a hole in the bucket; the money comes back as investment.',
        },
      },
      { say: 'Now the deeper link. Output goes to consumption, investment, government, or abroad: Y = C + I + G + NX. (We ignore income earned abroad.)' },
      {
        say: 'Saving is what is left of income after consumption and government spending. Rearrange.',
        board: {
          title: 'Net exports = saving − investment',
          lines: [
            'Y = C + I + G + NX',
            'National saving S = Y − C − G',
            'So S = I + NX, which means NX = S − I',
            'Saves less than it invests: NX < 0, a trade deficit',
            'A deficit is a gap between saving and investment',
          ],
        },
      },
      {
        solve: {
          title: 'Net exports from saving',
          prompt: 'A country’s national saving is 3,000 and its investment is 3,600 (billions). What are its net exports, in billions?',
          answer: -600,
          unit: 'billion dollars',
          accept: ['−600', '-600', 'minus 600'],
          hints: [
            'NX = S − I.',
            '3,000 − 3,600.',
          ],
          solution: 'NX = S − I = 3,000 − 3,600 = −600. The country invests 600 more than it saves, and the gap is filled with foreign money, shown as a trade deficit of 600.',
          after: 'Minus 600. Matches the lab: the deficit is the saving-investment gap.',
        },
      },
      {
        check: {
          ask: 'A country saves 800 and invests 700 (billions). What does its trade balance look like?',
          replies: ['A surplus of 100', 'A deficit of 100', 'Balanced', 'A deficit of 1,500'],
          right: 0,
          why: 'NX = S − I = 800 − 700 = +100. It saves more than it invests at home, so the extra saving is lent abroad. A surplus.',
        },
      },
      { say: 'This is an identity: it always holds. The causes lie in what moves S and I. A large budget deficit lowers national saving. Strong investment raises I.' },
      {
        solve: {
          title: 'A bigger budget deficit',
          prompt: 'NX is −600. The government’s budget deficit rises by 200 and nothing else changes: private saving and investment stay the same. What is the new NX, in billions?',
          answer: -800,
          unit: 'billion dollars',
          accept: ['−800', '-800', 'minus 800'],
          hints: [
            'A larger budget deficit lowers national saving by 200.',
            'NX = S − I falls by the same 200.',
          ],
          solution: 'National saving = private saving + government saving. A 200 larger budget deficit lowers S by 200. With I unchanged, NX = −600 − 200 = −800. If households save more in response, the effect is smaller.',
          after: 'Minus 800. In practice households may save more when the deficit rises, so the link is looser. But the direction is the same.',
        },
      },
      { say: 'Foreign money comes here partly because U.S. assets seem safe and the dollar is a reserve currency. That raises the dollar and lowers net exports.' },
      {
        say: 'Put the causes and the common mistakes side by side.',
        board: {
          title: 'Where deficits come from',
          lines: [
            'Less national saving: for example a bigger budget deficit',
            'More investment demand at home',
            'Strong demand for safe U.S. assets: dollar up, NX down',
            'A deficit with one country says little: look at the total',
            'U.S. runs a services surplus and a larger goods deficit',
          ],
        },
      },
      { say: 'You run a deficit with your grocery store and a surplus with your employer. What matters is the country’s balance with the whole world.' },
      { say: 'Does a tariff fix the deficit? Economists expect little change in the total, since saving and investment decide it, and the exchange rate adjusts.' },
      {
        check: {
          ask: 'A story says, “We have a $50 billion deficit with Country Z, so Z is cheating.” What is the best reply?',
          replies: ['Agree: a deficit with one country proves unfair play', 'A bilateral gap says little; look at the total balance and saving', 'Raise tariffs on Z until the bilateral deficit is gone', 'Ignore deficits altogether, since they never matter'],
          right: 1,
          why: 'The total balance reflects national saving and investment. A deficit with one country can be offset by surpluses with others. Cheating needs separate evidence, such as subsidies or dumping.',
        },
      },
      {
        say: 'Is a deficit bad? It depends on what the borrowing buys.',
        board: {
          title: 'Reading a deficit',
          lines: [
            'Borrow to invest: the asset raises future output',
            'The U.S. borrowed from Britain in the 1800s for railroads',
            'Borrow to consume: later you have only the debt',
            'Watch the trend against GDP, not the dollar figure alone',
            'And ask who holds the claims, and in what currency',
          ],
        },
      },
      {
        check: {
          ask: 'Which fact would make a trade deficit more worrying?',
          replies: ['It is large in dollars, in a very big economy', 'Foreigners hold some of its bonds and stocks', 'It is concentrated in trade with just one country', 'It funds consumption, not investment, and rises against GDP'],
          right: 3,
          why: 'Size alone says little, since GDP is large too. Trouble comes when borrowing pays for consumption, not growth, and the debt rises faster than income, so lenders may grow wary.',
        },
      },
      {
        code: {
          title: 'Answer the headline',
          kind: 'write',
          prompt: 'A headline says, “A trade deficit means we are losing.” In three or four sentences, reply: what does a deficit really measure, and what does it depend on? Mention saving or investment.',
          starter: 'A trade deficit means we are losing.',
          tests: [
            { name: 'About 40 to 130 words', words: [40, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Mentions saving or investment', uses: 'saving|saves|invest', flags: 'i' },
            { name: 'Mentions borrowing, capital or assets', uses: 'borrow|capital|asset|financ', flags: 'i' },
          ],
          hints: [
            'Start with what a deficit equals: the gap between what a country saves and what it invests.',
            'Then name the other side of the ledger: foreigners buy our bonds, stocks and companies. Say what decides whether that is good.',
          ],
          solution: 'A trade deficit is not a scoreboard. It equals the gap between what a country saves and what it invests, so heavy investment or a big budget deficit can cause it as easily as foreign cheating. The other side of the ledger is foreign capital flowing in: foreigners buy our bonds, stocks and companies. Whether that is good depends on whether the money builds something that pays for itself.',
          review: 'The professor looks for: a deficit as the gap between saving and investment, the matching capital inflow, and the point that it depends on what the borrowing is used for.',
          after: 'That is a reply an economist would sign. Short, accurate, and aimed at the evidence rather than the mood.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the identity linking net exports, saving and investment, and one thing that would push a country toward a deficit.',
          example: 'NX = S − I. A bigger budget deficit lowers national saving, so net exports fall.',
        },
      },
      { say: 'That completes ECON 302. Next time you read a headline about trade, look for the evidence: whose gains, what it costs, and what the accounts say.' },
    ],
    recap: [
      'The trade balance is exports minus imports. The current account adds income and transfers. A deficit is matched by a capital inflow.',
      'NX = S − I. A deficit is the gap between national saving and investment. A bigger budget deficit lowers saving.',
      'A deficit with one country says little. What counts is the overall balance, which depends on saving and investment.',
      'A deficit that funds investment can pay for itself. One that funds consumption and keeps rising against GDP is more worrying.',
    ],
    words: [
      { term: 'trade balance', means: 'exports minus imports of goods and services' },
      { term: 'trade deficit', means: 'a trade balance below zero: imports larger than exports' },
      { term: 'current account', means: 'the trade balance plus income from abroad and transfers' },
      { term: 'financial account', means: 'the record of assets bought and sold across borders (official tables show net borrowing as a negative)' },
      { term: 'national saving', means: 'income left after consumption and government spending' },
      { term: 'reserve currency', means: 'a currency that many countries hold for trade and savings, such as the dollar' },
      { term: 'bilateral balance', means: 'the trade balance between just two countries' },
    ],
    homework: {
      deed: 'Read the latest U.S. trade report and write three lines on it',
      how: 'Find the latest monthly “U.S. International Trade in Goods and Services” release from the Census Bureau and BEA. Write the total goods and services balance, whether goods or services run the deficit, and the top partner. Then say what NX = S − I tells you about it.',
      link: 'https://www.census.gov/foreign-trade/index.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'Country A makes 12 bushels or 6 shirts per worker-day. Country B makes 4 bushels or 4 shirts. Which has the comparative advantage in wheat?',
    replies: ['B, since it makes fewer shirts', 'A: a bushel costs it 1/2 shirt, B 1 shirt', 'Neither: A is better at both', 'B, since its shirts are cheaper'],
    right: 1,
    why: 'A gives up 6 ÷ 12 = 0.5 shirt per bushel. B gives up 4 ÷ 4 = 1 shirt. A’s opportunity cost is lower. Being better at both does not matter.',
  },
  {
    ask: 'X trades with Y. A laptop costs X 3 phones to make and Y 2 phones. At which price in phones per laptop could both gain?',
    replies: ['1.5', '2.5', '3.5', '4'],
    right: 1,
    why: 'Trade must happen between the two opportunity costs, 2 and 3. At 2.5 each side does better than at home. Outside the range, one side loses.',
  },
  {
    ask: 'Why can free trade leave some workers worse off even if the country gains overall?',
    replies: ['It cannot: if the total gains, nobody can lose', 'Trade lowers every worker’s wage by the same amount', 'Import-competing industries shrink, so their workers may lose jobs or pay', 'Exports always fall when a country opens to trade'],
    right: 2,
    why: 'Total gains exceed total losses, but losses fall on particular industries and places. Whether winners compensate losers is a policy choice.',
  },
  {
    ask: 'A small country with Qd = 120 − 2P and Qs = 2P − 20 faces a world price of $20 and adds a $5 tariff. How many units does it import?',
    replies: ['60', '30', '40', '70'],
    right: 2,
    why: 'Home price is $25. Qd = 70, Qs = 30. Imports = 70 − 30 = 40 units. Under free trade imports were 60.',
  },
  {
    ask: 'In the same market with a $5 tariff, the government revenue is what?',
    replies: ['$375', '$125', '$50', '$200'],
    right: 3,
    why: 'Revenue = tariff × imports = $5 × 40 = $200. The consumer loss was 375, the producer gain 125, and the deadweight loss 50.',
  },
  {
    ask: 'A quota limits imports to the same 40 units, with free licenses given to importers. Compared with the tariff, who gets the $200?',
    replies: ['The license holders', 'The government', 'Consumers', 'Home producers'],
    right: 0,
    why: 'License holders buy at the world price and sell at the higher home price. The gap is quota rent. Auctioning the licenses would turn it into revenue.',
  },
  {
    ask: 'A WTO member gives one trading partner a lower tariff than it gives other members, outside any free-trade area. Which core rule does this break?',
    replies: ['National treatment', 'Rules of origin', 'Most-favored-nation', 'Bound tariffs'],
    right: 2,
    why: 'MFN says whatever tariff is given to one member must be given to all, unless an exception such as a free-trade area applies.',
  },
  {
    ask: 'After a free-trade deal, a country buys from a partner at $12 instead of from the world’s cheapest source at $10 plus a 25% tariff ($12.50). What is this?',
    replies: ['Trade creation', 'Trade diversion', 'Dumping', 'A safeguard'],
    right: 1,
    why: 'Buying shifts from a cheaper outside source to a partner. Consumers pay less but the country pays foreigners more and loses tariff revenue: trade diversion.',
  },
  {
    ask: 'A country saves 2,000 and invests 2,300 (billions). What are its net exports?',
    replies: ['+300', '−4,300', '+4,300', '−300'],
    right: 3,
    why: 'NX = S − I = 2,000 − 2,300 = −300. It invests 300 more than it saves, and foreign capital fills the gap.',
  },
  {
    ask: 'Which is the best response to “We run a trade deficit, so we are being cheated”?',
    replies: ['A deficit reflects saving and investment; cheating needs other evidence', 'It is correct: any deficit means a partner is cheating us', 'Deficits never matter, whatever they are used to pay for', 'A tariff will remove it, since tariffs set the total balance'],
    right: 0,
    why: 'The balance equals S − I and is matched by a capital inflow. Whether it is a problem depends on what the borrowing is for. Cheating needs evidence such as subsidies or dumping.',
  },
];
