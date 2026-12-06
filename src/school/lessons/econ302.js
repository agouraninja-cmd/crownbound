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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'econ302-5',
    title: 'Comparative advantage from hours of work',
    minutes: 13,
    goals: [
      'Turn hours-per-unit data into opportunity costs',
      'Pick the comparative advantage and a price range where both sides gain',
      'Check your own answer with three quick tests',
    ],
    steps: [
      {
        say: 'Unit one taught the idea. This unit is practice, on messier numbers, until you can do it cold. Today: comparative advantage from hours of work.',
        board: {
          title: 'ECON 302 · Practice: Hours of Work',
          lines: [
            'Data as hours per unit, not output per worker',
            'Opportunity cost from hours',
            'Specialize, trade, count the gain',
            'Four mistakes, and three ways to check',
          ],
        },
      },
      { say: 'Real data rarely comes as “output per worker.” More often it is hours needed per unit. Same idea, flipped: now the cost is time.' },
      {
        say: 'Two countries, Penn and Quill. These are the labor hours to make one unit of each good.',
        board: {
          title: 'Hours to make one unit',
          lines: [
            'Penn: 2 hours per bushel of wheat, 6 hours per shirt',
            'Quill: 5 hours per bushel of wheat, 10 hours per shirt',
            'Penn needs fewer hours for both goods',
            'So Penn has the absolute advantage in both',
          ],
        },
      },
      { say: 'That settles nothing. Opportunity cost does. A shirt takes Penn 6 hours, and 6 hours could have made 3 bushels of wheat.' },
      {
        say: 'A shirt takes Quill 10 hours, which could have made 2 bushels. So a shirt costs Penn 3 bushels but Quill only 2.',
        board: {
          title: 'Opportunity costs from hours',
          lines: [
            'Shirt: Penn 6 ÷ 2 = 3 bushels; Quill 10 ÷ 5 = 2 bushels',
            'Bushel: Penn 2 ÷ 6 = 1/3 shirt; Quill 5 ÷ 10 = 1/2 shirt',
            'Quill: comparative advantage in shirts',
            'Penn: comparative advantage in wheat',
            'Check: the two costs of a country are reciprocals',
          ],
        },
      },
      { say: 'The rule: divide the hours for the good you are pricing by the hours for the good you give up. Say the units out loud: bushels per shirt.' },
      {
        check: {
          ask: 'R needs 4 hours for a shirt and 8 for a phone. S needs 3 hours for a shirt and 9 for a phone. Who has the comparative advantage in phones?',
          replies: ['S, since it needs fewer hours per shirt', 'R: a phone costs it 2 shirts, S 3 shirts', 'S, since 9 is more than 8', 'Neither: S is better at shirts'],
          right: 1,
          why: 'R gives up 8 ÷ 4 = 2 shirts per phone. S gives up 9 ÷ 3 = 3 shirts. R’s cost is lower, so R has the comparative advantage in phones, and S in shirts.',
        },
      },
      {
        say: 'Now the payoff. Each country has 600 hours. Before trade it spends 300 on each good.',
        board: {
          title: 'Without trade',
          lines: [
            'Penn: 300 ÷ 2 = 150 bushels; 300 ÷ 6 = 50 shirts',
            'Quill: 300 ÷ 5 = 60 bushels; 300 ÷ 10 = 30 shirts',
            'World: 210 bushels, 80 shirts',
          ],
        },
      },
      { say: 'Now specialize. Quill puts all 600 hours into shirts and makes 60. To keep the world at 80 shirts, Penn must make 20 more, and that takes 120 hours.' },
      {
        say: 'Penn’s other 480 hours make 240 bushels. Same 80 shirts, and 30 more bushels than before. Hours simply moved to their cheaper use.',
        board: {
          title: 'With specialization',
          lines: [
            'Penn: 240 bushels, 20 shirts',
            'Quill: 0 bushels, 60 shirts',
            'World: 240 bushels, 80 shirts',
            'Gain: 30 bushels, with the same shirts',
          ],
        },
      },
      {
        solve: {
          title: 'Hours to opportunity cost',
          prompt: 'In Tara, a pair of boots takes 8 hours and a coat takes 12 hours. What is the opportunity cost of one coat, in pairs of boots?',
          answer: 1.5,
          unit: 'pairs of boots',
          accept: ['3/2'],
          hints: [
            'Twelve hours on a coat could have made boots instead.',
            '12 hours ÷ 8 hours per pair.',
          ],
          solution: 'A coat takes 12 hours. In 12 hours Tara could make 12 ÷ 8 = 1.5 pairs of boots. So one coat costs 1.5 pairs. Reverse: one pair costs 8 ÷ 12 = 2/3 coat.',
          after: 'One and a half pairs. Divide the hours of what you make by the hours of what you give up.',
        },
      },
      { say: 'Trade happens at a price between the two opportunity costs, here between 2 and 3 bushels a shirt. Say the market settles on 2.5.' },
      {
        solve: {
          title: 'What does Quill receive?',
          prompt: 'Quill sells 20 shirts to Penn at 2.5 bushels of wheat per shirt. How many bushels does Quill receive?',
          answer: 50,
          unit: 'bushels',
          hints: [
            'The price is 2.5 bushels for each shirt.',
            '20 shirts × 2.5 bushels.',
          ],
          solution: '20 shirts × 2.5 bushels = 50 bushels. 20 shirts × 2.5 = 50. At home those 20 shirts cost Quill 40 bushels of forgone wheat, so 50 is a good price. Penn pays 50 for what would cost it 60.',
          after: 'Fifty bushels. Each side pays less than it would at home.',
        },
      },
      {
        check: {
          ask: 'After the trade Quill keeps 40 shirts and holds 50 bushels. Before, it had 30 shirts and 60 bushels. Is Quill better off?',
          replies: ['No: it lost 10 bushels', 'Yes: 10 more shirts, worth 20 bushels at its own cost, for 10 bushels', 'The same: one up, one down', 'Only if Penn is better off'],
          right: 1,
          why: 'Quill gave up 10 bushels and gained 10 shirts. At home a shirt costs it 2 bushels, so those shirts are worth 20 bushels. A net gain, and Penn gains too.',
        },
      },
      {
        say: 'Four mistakes catch most people. Learn to see each one before it costs you the answer.',
        board: {
          title: 'Four mistakes',
          lines: [
            'Comparing total hours or output, not opportunity costs',
            'Flipping the ratio: bushels per shirt vs. shirts per bushel',
            'A price outside the two costs, so one side loses',
            'Forgetting that some workers lose their jobs',
          ],
        },
      },
      { say: 'Check your work three ways. One country’s two costs are reciprocals. The price sits between the two countries’ costs. And total output went up.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the three checks you will run on a comparative advantage problem before you trust the answer.',
          example: 'Costs are reciprocals; the price is between the two countries’ costs; world output is higher after trade.',
        },
      },
      { say: 'Next time: the same exercise for tariffs, with percentages and a market where the tariff keeps rising.' },
    ],
    recap: [
      'From hours per unit, a good’s opportunity cost is its hours divided by the hours of the good given up.',
      'The country with the lower opportunity cost has the comparative advantage, even if it is worse at both goods in absolute terms.',
      'Both sides gain at any price between the two opportunity costs, and world output rises with specialization.',
      'Check: costs are reciprocals, the price sits between them, and total output rose.',
    ],
    words: [
      { term: 'labor hours', means: 'the time workers spend making one unit of a good' },
      { term: 'reciprocal', means: 'the flip of a number: the reciprocal of 3 is 1/3' },
      { term: 'price range', means: 'the span between two countries’ opportunity costs, where trade helps both' },
      { term: 'world output', means: 'the total made by all trading countries together' },
    ],
    homework: {
      deed: 'Find the comparative advantage in your own household or friend group',
      how: '1. Pick two people, which can be you and a friend or family member, and two tasks such as cooking a meal and cleaning a room. 2. Time each person on a small version of each task, or estimate honestly. 3. Work out each person’s opportunity cost of each task, using hours. 4. Write half a page: who should do which task, and the price range at which both gain. Keep the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'econ302-6',
    title: 'Tariffs in a tougher market',
    minutes: 14,
    goals: [
      'Convert a percentage tariff to dollars and work the full set of boxes',
      'Find the tariff that shuts imports out, and see why revenue can fall',
      'Check a tariff calculation with an identity',
    ],
    steps: [
      {
        say: 'In unit one you worked one tariff. Real policy comes as percentages, and the question is how high. Today: a new market and a tariff that keeps rising.',
        board: {
          title: 'ECON 302 · Practice: Tariffs Again',
          lines: [
            'Percent to dollars first',
            'Price, quantities, boxes, loss',
            'The prohibitive tariff',
            'Why more tariff is not always more revenue',
          ],
        },
      },
      {
        say: 'A new small country. The world price is $15 and it can buy all it wants there. Here is its market.',
        board: {
          title: 'A new small country',
          lines: [
            'Demand: Qd = 200 − 4P · Supply: Qs = 4P − 40',
            'World price: $15',
            'Free trade: Qd = 140, Qs = 20, imports = 120',
            'No trade: 200 − 4P = 4P − 40, so P = $30',
          ],
        },
      },
      { say: 'Policy talk uses percentages. A 40% tariff on a $15 import is 0.40 × 15 = $6. Convert to dollars first. That is where people slip.' },
      {
        say: 'At $15 plus $6, the home price is $21. Put it in both curves.',
        board: {
          title: 'A 40% tariff ($6)',
          lines: [
            'Home price: $21',
            'Qd = 200 − 84 = 116 · Qs = 84 − 40 = 44',
            'Imports = 116 − 44 = 72',
            'Revenue = $6 × 72 = $432',
          ],
        },
      },
      { say: 'Now the boxes. The price rose $6, so each box is $6 wide. Consumers lose a trapezoid, and producers gain a smaller one.' },
      {
        say: 'Here are all four numbers.',
        board: {
          title: 'The boxes for a $6 tariff',
          lines: [
            'Consumers lose: ½(140 + 116) × 6 = 768',
            'Producers gain: ½(20 + 44) × 6 = 192',
            'Government collects: 432',
            'Deadweight loss: ½(6)(24) + ½(6)(24) = 72 + 72 = 144',
          ],
        },
      },
      { say: 'Here is your check. What consumers lose must equal what producers gain, plus revenue, plus the deadweight loss. 192 + 432 + 144 = 768. It balances.' },
      {
        check: {
          ask: 'The world price is $15 and the tariff is 20%. What is the price at home?',
          replies: ['$3', '$18', '$35', '$16.50'],
          right: 1,
          why: '20% of $15 is $3. The home price is the world price plus the tariff: $15 + $3 = $18. Convert first, add second.',
        },
      },
      {
        solve: {
          title: 'The loss from a 20% tariff',
          prompt: 'Same market: Qd = 200 − 4P, Qs = 4P − 40, world price $15. A 20% tariff makes the home price $18. What is the deadweight loss, in dollars?',
          answer: 36,
          unit: 'dollars',
          hints: [
            'At $18: Qd = 128 and Qs = 32. Free trade had 140 and 20.',
            'Two triangles of ½ × 3 × 12.',
          ],
          solution: 'Production triangle: ½ × 3 × (32 − 20) = 18. Consumption triangle: ½ × 3 × (140 − 128) = 18. Total 36.',
          after: 'Thirty-six. Going from a $3 to a $6 tariff quadrupled the loss, from 36 to 144.',
        },
      },
      { say: 'Two traps to watch. Using the free-trade price in the formula instead of the tariff price. And forgetting to halve a triangle.' },
      { say: 'Now push the tariff up. Imports shrink with every dollar, and the home price rises toward the no-trade price of $30.' },
      {
        say: 'At $30 nobody imports. A tariff that big is prohibitive: it shuts the border.',
        board: {
          title: 'The prohibitive tariff',
          lines: [
            'Prohibitive: raises the home price to the no-trade price',
            'Here: $15 or more, which is 100% of the world price',
            'Imports = 120 − 8t, where t is the tariff in dollars',
            'Revenue = t × (120 − 8t)',
            'Revenue is highest near t = $7.50',
          ],
        },
      },
      {
        solve: {
          title: 'Revenue from a $9 tariff',
          prompt: 'In the same market, what revenue does a $9 tariff raise? Use imports = 120 − 8t.',
          answer: 432,
          unit: 'dollars',
          hints: [
            'Imports = 120 − 8 × 9.',
            'Revenue = $9 × imports.',
          ],
          solution: 'Imports = 120 − 8(9) = 48. Revenue = 9 × 48 = $432. The $6 tariff also raised $432.',
          after: 'The same 432 as the $6 tariff. A higher rate does not always bring in more money.',
        },
      },
      {
        check: {
          ask: 'A government raises this market’s tariff from $9 to $12, hoping for more revenue. What happens to revenue?',
          replies: ['It rises, since the rate is higher', 'It stays at $432', 'It falls, since imports shrink faster than the rate grows', 'It becomes zero'],
          right: 2,
          why: 'At $12, imports are 120 − 96 = 24 and revenue is 12 × 24 = $288, down from $432. Past the peak, a higher rate shrinks the tax base faster than it raises the rate.',
        },
      },
      { say: 'This model is a start. Real policy adds imported inputs and retaliation. A large country can even push the world price down a little.' },
      { say: 'Retaliation usually undoes that. The habit for the job: dollars first, then the new price, both quantities, the boxes, and then the identity check.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why can raising a tariff reduce the revenue it collects?',
          example: 'A higher tariff shrinks imports. Past a point the lost imports cost more revenue than the higher rate adds.',
        },
      },
    ],
    recap: [
      'Convert a percentage tariff to dollars first, add it to the world price, then find both quantities and the boxes.',
      'The consumer loss equals producer gain plus revenue plus deadweight loss. Use that identity to check your work.',
      'A prohibitive tariff pushes the home price up to the no-trade price and shuts imports out.',
      'Revenue peaks at a middle tariff and then falls, so a bigger tariff does not mean more money.',
    ],
    words: [
      { term: 'ad valorem tariff', means: 'a tariff set as a percentage of the import’s value' },
      { term: 'specific tariff', means: 'a tariff set as a fixed dollar amount per unit' },
      { term: 'prohibitive tariff', means: 'a tariff high enough that no imports come in' },
      { term: 'tariff revenue', means: 'the tariff per unit times the number of units imported' },
      { term: 'tax base', means: 'the amount a tax is charged on, here the imports' },
    ],
    homework: {
      deed: 'Build a tariff calculator in a spreadsheet and test it',
      how: '1. Open a spreadsheet in Excel or Google Sheets. 2. Put the market from this lesson in cells: demand intercept 200 and slope 4, supply intercept −40 and slope 4, world price 15, tariff as a percent. 3. Write formulas for home price, Qd, Qs, imports, revenue and deadweight loss. 4. Test it with 40% and check that it gives 432 in revenue and 144 in loss. Save the file.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'econ302-7',
    title: 'Quotas, rents and who holds the gap',
    minutes: 13,
    goals: [
      'Find the home price under a quota and the rent it creates',
      'Say who may hold the rent and why it matters',
      'Show that a quota and a tariff react differently when demand grows',
    ],
    steps: [
      {
        say: 'Governments often limit imports with a quota instead of a tariff. The home price rises the same way. The question for today is who keeps the money.',
        board: {
          title: 'ECON 302 · Practice: Quotas',
          lines: [
            'The home price under a quota',
            'Quota rent: who holds the gap',
            'Demand grows: quota vs. tariff',
            'Tariff-rate quotas',
          ],
        },
      },
      { say: 'We use last lesson’s market: Qd = 200 − 4P, Qs = 4P − 40, world price $15. The government lets in only 72 units a year.' },
      {
        say: 'There is no rate to add. Find the price where home demand equals home supply plus the 72 imports.',
        board: {
          title: 'Price under a quota of 72',
          lines: [
            'Qd = Qs + quota',
            '200 − 4P = (4P − 40) + 72',
            '200 − 4P = 4P + 32',
            '168 = 8P, so P = $21',
          ],
        },
      },
      { say: 'Same $21 and 72 imports as the $6 tariff. For consumers and home producers, the two feel identical. What differs is who gets the $432.' },
      { say: 'Each unit imported costs $15 abroad and sells at home for $21. That $6 gap on 72 units is $432. It is called the quota rent.' },
      {
        say: 'Someone holds that rent. Who depends on how the quota is run.',
        board: {
          title: 'Who gets the quota rent',
          lines: [
            'Importers given free licenses: a windfall',
            'The government, if it auctions the licenses',
            'Foreign exporters, under a “voluntary” export restraint',
            'Japan’s car export limits of 1981 worked this way',
            'Same rent, different pockets',
          ],
        },
      },
      {
        check: {
          ask: 'The government auctions 72 import licenses to the highest bidders, in a competitive auction. Where does the $432 rent mostly go?',
          replies: ['To importers, as a profit', 'To the government, as the winning bids', 'To foreign firms', 'It disappears'],
          right: 1,
          why: 'Bidders will pay up to the $6 gap per unit for a license. The auction hands that rent to the government, much like tariff revenue, so the quota then looks like a tariff.',
        },
      },
      {
        solve: {
          title: 'The price under a smaller quota',
          prompt: 'Same market, world price $15. The quota is cut to 48 units. Set Qd = Qs + 48 and find the home price, in dollars.',
          answer: 24,
          unit: 'dollars',
          hints: [
            '200 − 4P = (4P − 40) + 48.',
            '200 − 4P = 4P + 8, so 192 = 8P.',
          ],
          solution: '200 − 4P = 4P − 40 + 48 gives 200 − 4P = 4P + 8, so 192 = 8P and P = $24. Check: Qd = 104, Qs = 56, imports = 48. ✓',
          after: 'Twenty-four. A tighter quota, a higher price. Always check that supply plus quota equals demand.',
        },
      },
      {
        solve: {
          title: 'The rent from a tight quota',
          prompt: 'A still tighter quota of 24 units pushes the home price to $27. The world price is $15. What is the quota rent, in dollars?',
          answer: 288,
          unit: 'dollars',
          hints: [
            'Rent per unit = home price − world price.',
            '(27 − 15) × 24.',
          ],
          solution: 'The gap is $27 − $15 = $12 on each unit. Rent = 12 × 24 = $288. A smaller quota has a bigger gap but fewer units.',
          after: 'Two hundred eighty-eight. The rent is the gap times the units allowed in.',
        },
      },
      { say: 'Now the surprise. Demand grows to Qd = 220 − 4P. Under the $6 tariff the price stays $21 and imports rise. Under the quota, imports are stuck.' },
      {
        say: 'Where does the jolt go? With a quota, into the price. With a tariff, into imports.',
        board: {
          title: 'Demand grows: Qd = 220 − 4P',
          lines: [
            'Tariff $6: price stays $21, Qd = 136, Qs = 44, imports 92',
            'Quota 72: 220 − 4P = 4P + 32, so 188 = 8P',
            'Quota: price becomes $23.50',
            'Quota: the price takes the whole jolt',
            'Tariff: imports take it',
          ],
        },
      },
      {
        check: {
          ask: 'After demand grows, which limit lets the home price rise further?',
          replies: ['The tariff: it adds a tax', 'The quota: imports cannot rise to meet demand', 'Both equally', 'Neither: price is set abroad'],
          right: 1,
          why: 'A tariff leaves the home price pinned at the world price plus the tariff, and imports adjust. A fixed quota stops imports, so the price has to climb to balance the market.',
        },
      },
      { say: 'That is one reason a domestic firm may prefer a quota: it guarantees a fixed slice that growing demand cannot erode.' },
      { say: 'Two slips to avoid. Quoting the rent per unit as if it were the total. And forgetting that it is the quota, not the demand, that fixes imports.' },
      { say: 'A middle form is the tariff-rate quota: a low tariff up to a set amount, a high one beyond it. Some U.S. farm goods, sugar among them, work this way.' },
      { say: 'The habit for any import limit: What is the home price? How many units come in? And who holds the gap between the home price and the world price?' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how a quota and a tariff can leave prices the same, and still differ.',
          example: 'Same price and imports at first. But the quota’s gap may go to importers or foreigners, and when demand grows the quota raises the price instead of letting imports rise.',
        },
      },
    ],
    recap: [
      'Under a quota, find the price where home demand equals home supply plus the quota.',
      'The quota rent is the home-minus-world price gap times the units allowed in. Who holds it depends on how licenses are given out.',
      'A quota and a tariff can look identical until demand changes: the quota then takes the shock in the price.',
      'A tariff-rate quota charges a low tariff up to a set amount and a high one beyond it.',
    ],
    words: [
      { term: 'quota', means: 'a limit on how much of a good may be imported' },
      { term: 'quota rent', means: 'the profit from buying abroad at the world price and selling at the higher home price' },
      { term: 'import license', means: 'permission to bring in a set amount of a good under a quota' },
      { term: 'export restraint', means: 'a limit that an exporting country puts on its own sales, often under pressure' },
      { term: 'tariff-rate quota', means: 'a low tariff up to a set amount, and a higher one beyond it' },
    ],
    homework: {
      deed: 'Find a real quota or tariff-rate quota and note who gets its rent',
      how: '1. Search the U.S. Trade Representative or the USDA for “tariff-rate quota” and pick one product, such as sugar. 2. Write down the in-quota and over-quota tariff, as stated by the agency or the Harmonized Tariff Schedule. 3. Write three lines: who benefits, who pays, and who holds the gap between the home price and the world price. 4. Save the page with the web address of your source.',
      link: 'https://ustr.gov',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'econ302-8',
    title: 'Testing trade claims against the accounts',
    minutes: 14,
    goals: [
      'Use NX = S − I with a budget deficit to find the trade balance',
      'Tell a partner-by-partner balance from the overall balance',
      'Run a four-question test on any trade headline',
    ],
    steps: [
      {
        say: 'A speaker says, “We lose $200 billion a year to Country Z.” Today you practice testing claims like that against the accounts from unit one.',
        board: {
          title: 'ECON 302 · Practice: Testing Claims',
          lines: [
            'NX = S − I, with the budget deficit in it',
            'One partner versus all partners',
            'The exchange rate and prices',
            'Four questions for any headline',
          ],
        },
      },
      { say: 'Three tools. First, NX = S − I. Second, that a balance is matched by capital flows. Third, the price of one country’s money in another’s.' },
      {
        say: 'Start with the identity, with government in it. National saving is private saving plus the government’s saving, which is negative in a budget deficit.',
        board: {
          title: 'NX = S − I, with government',
          lines: [
            'S = private saving + (taxes − government spending)',
            'A budget deficit makes government saving negative',
            'NX = S − I',
            'Example: private saving 2,500; budget deficit 400',
            'Investment 2,300: NX = 2,500 − 400 − 2,300 = −200',
          ],
        },
      },
      { say: 'The budget deficit goes in with a minus sign. It lowers national saving. So a bigger deficit, other things equal, pushes net exports down.' },
      {
        solve: {
          title: 'Net exports with a deficit',
          prompt: 'Private saving is 1,900, the budget deficit is 300 and investment is 1,700 (billions). What are net exports, in billions?',
          answer: -100,
          unit: 'billion dollars',
          accept: ['−100', '-100', 'minus 100'],
          hints: [
            'National saving = 1,900 − 300.',
            'NX = national saving − investment.',
          ],
          solution: 'National saving S = 1,900 − 300 = 1,600. NX = S − I = 1,600 − 1,700 = −100. A trade deficit of 100.',
          after: 'Minus 100. Private saving is not the whole story. The government’s budget counts too.',
        },
      },
      {
        check: {
          ask: 'A budget deficit falls by 300. Private saving and investment are unchanged. What happens to net exports, other things equal?',
          replies: ['They fall by 300', 'They rise by 300', 'They do not change', 'They rise by 600'],
          right: 1,
          why: 'National saving rises by 300 and investment does not move, so NX = S − I rises by 300. Real economies adjust in other ways too, but this is the direct link.',
        },
      },
      {
        say: 'Now one partner against the whole. A country can run a deficit with one partner and a surplus with another. The identity sums them.',
        board: {
          title: 'One partner versus all',
          lines: [
            'Home buys 100 from Z, sells 40 to Z: balance −60',
            'Home sells 70 to Y, buys 10 from Y: balance +60',
            'Overall: −60 + 60 = 0',
            'The total follows saving and investment',
            'A deficit with one partner says little alone',
          ],
        },
      },
      {
        solve: {
          title: 'Add up the partners',
          prompt: 'Home buys 90 from A and sells A 30. It buys 20 from B and sells B 100. What is Home’s overall trade balance with A and B together?',
          answer: 20,
          unit: 'in total',
          hints: [
            'With A: 30 − 90. With B: 100 − 20.',
            '−60 + 80.',
          ],
          solution: 'With A: exports 30 minus imports 90 = −60. With B: 100 − 20 = +80. Overall = −60 + 80 = +20, a small surplus even with a deficit with A.',
          after: 'Plus 20. One partner’s deficit can hide inside a surplus overall.',
        },
      },
      { say: 'Now money. A European jacket costs €80. If one euro buys $1.25, it costs $100 here. If the euro rises to $1.40, the same jacket costs $112.' },
      {
        say: 'The exchange rate changes relative prices, so it changes what we buy.',
        board: {
          title: 'Exchange rates and prices',
          lines: [
            'Price in dollars = price in euros × dollars per euro',
            '€80 × $1.25 = $100',
            '€80 × $1.40 = $112',
            'Stronger euro: Europe’s goods cost us more',
            'Stronger dollar: U.S. goods cost Europeans more',
          ],
        },
      },
      {
        solve: {
          title: 'A price in dollars',
          prompt: 'A coat costs €60 in Paris. One euro buys $1.30. What does the coat cost in dollars?',
          answer: 78,
          unit: 'dollars',
          hints: [
            'Dollars = euros × dollars per euro.',
            '60 × 1.30.',
          ],
          solution: '€60 × $1.30 per euro = $78.',
          after: 'Seventy-eight dollars. Multiply by dollars per euro.',
        },
      },
      {
        check: {
          ask: 'The dollar gets stronger against other currencies. Other things equal, what is the most likely effect?',
          replies: ['Imports get cheaper for us and our exports pricier abroad', 'Imports get pricier and exports cheaper', 'Neither price changes', 'Both get cheaper'],
          right: 0,
          why: 'A stronger dollar buys more foreign goods, so imports cost us less. Foreigners need more of their own money to buy our goods, so exports get pricier.',
        },
      },
      { say: 'Those effects take months. A strong dollar often also reflects heavy foreign demand for U.S. assets, which pushes the deficit the same way.' },
      { say: 'So the exchange rate is not a lever you pull alone. It moves with saving, investment, interest rates and what investors expect.' },
      { say: 'Recessions matter too. When incomes fall, people buy fewer imports, so a deficit often narrows in a downturn. That is not a sign of good health.' },
      {
        say: 'Here is the test to run on any trade headline.',
        board: {
          title: 'Four questions for a headline',
          lines: [
            'What is measured: goods only, or goods and services?',
            'With whom: one partner or the whole world?',
            'Over what period, and adjusted or not?',
            'What is on the other side: borrowing, assets, saving?',
          ],
        },
      },
      {
        check: {
          ask: '“Our deficit with Country Z fell by 30% — the tariff worked!” Which question comes first?',
          replies: ['Is Z’s flag pretty?', 'Did the overall balance fall, or did buying shift to other countries?', 'How big is Z’s army?', 'None: the claim is proven'],
          right: 1,
          why: 'A smaller deficit with one partner can mean buying moved to other suppliers, leaving the overall balance unchanged. Check the total and saving and investment.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a friend why a deficit with one country does not show that country is cheating.',
          look: ['total', 'saving', 'investment', 'partners'],
          model: 'The overall trade balance equals national saving minus investment. A deficit with one partner can be offset by a surplus with another, so one pair of numbers says little. Cheating would need other evidence, such as subsidies.',
        },
      },
      { say: 'That is unit two. Next, you take these skills to work: a customs form, a memo, real data and a compliance checklist.' },
    ],
    recap: [
      'NX = S − I, and a budget deficit lowers national saving, so it pushes net exports down, other things equal.',
      'A deficit with one partner can sit inside a smaller deficit or a surplus overall, so partner-by-partner numbers mislead.',
      'A stronger currency makes a country’s imports cheaper and its exports dearer, over months.',
      'Test every headline: what is measured, with whom, over what period, and what is on the other side.',
    ],
    words: [
      { term: 'national saving', means: 'what is left of a country’s income after consumption and government spending' },
      { term: 'budget deficit', means: 'the government spending more than it collects in taxes in a year' },
      { term: 'bilateral balance', means: 'exports minus imports with a single trading partner' },
      { term: 'exchange rate', means: 'the price of one country’s money in another’s' },
      { term: 'strong dollar', means: 'a dollar that buys more foreign money than before' },
    ],
    homework: {
      deed: 'Test one real trade headline with the four questions',
      how: '1. Find a recent news story about a trade deficit or surplus, from a major newspaper or the Census Bureau’s monthly trade release. 2. Write down the four questions and answer each from the story, or write “not stated.” 3. Say whether the claim holds up, in three sentences. 4. Save your page with the link to the story.',
      link: 'https://www.census.gov/foreign-trade/index.html',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'econ302-9',
    title: 'Landed cost: the import quote',
    minutes: 14,
    goals: [
      'Find a product’s tariff code and duty rate in the U.S. tariff schedule',
      'Build a landed-cost figure from price, duty, freight and fees',
      'Report the number to an owner with what could change it',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today: a task thousands of people do every day, working out what an imported product really costs.',
        board: {
          title: 'ECON 302 · On the Job: The Import Quote',
          lines: [
            'The tariff code and the duty rate',
            'Landed cost: everything to get it to the door',
            'Honesty at the border',
            'The email that tells the owner',
          ],
        },
      },
      { say: 'The case. Maya runs a small online shop. She wants 1,000 knitted cotton T-shirts from a factory abroad. She asks, “What will each one really cost us?”' },
      { say: 'Your task: a landed cost per shirt, and a short email to Maya. Landed cost is every dollar to get the shirt to her door, not just the factory price.' },
      { say: 'Step one is classification. Every product has a code in the Harmonized Tariff Schedule of the U.S., the HTSUS. Knitted clothing is in chapter 61.' },
      {
        say: 'A knitted T-shirt falls under heading 6109. Here is how the code is built.',
        board: {
          title: 'Reading a tariff code',
          lines: [
            'First six digits: the international Harmonized System',
            'Digits seven and eight: the U.S. rate line, with the duty',
            'Digits nine and ten: statistical suffix. 6109 = knitted T-shirts',
            'Look it up free at hts.usitc.gov',
            'Columns: General, Special (free-trade partners), Column 2',
          ],
        },
      },
      { say: 'The General column is the normal rate. The Special column shows lower rates for goods that meet a free-trade deal’s rules of origin.' },
      {
        check: {
          ask: 'Who is legally responsible for the tariff code and value declared on an import?',
          replies: ['The foreign factory', 'The importer of record', 'The shipping line', 'The customs officer'],
          right: 1,
          why: 'The importer of record must use reasonable care to get the code, value and origin right. A licensed customs broker can help, but the responsibility stays with the importer.',
        },
      },
      { say: 'Step two is the value. Duty is charged on the transaction value, about what the importer paid the factory. International freight is normally left out.' },
      {
        say: 'Here is Maya’s quote. The 16.5% rate is only for this example. You will read the live rate.',
        board: {
          title: 'Landed cost: Maya’s 1,000 shirts',
          lines: [
            'Factory price: $5.00 × 1,000 = $5,000',
            'Duty: 16.5% of $5,000 = $825',
            'Ocean freight and insurance: $450',
            'Broker and port fees: $200',
            'Landed cost: $6,475, about $6.48 a shirt',
          ],
        },
      },
      { say: 'Always read the live rate. Rates change, and added duties can stack on top for some goods from some countries. The schedule’s notes say so.' },
      { say: 'Do not guess about added duties. Look at the notes, or ask a licensed customs broker. A wrong guess here becomes a bill with a penalty on it.' },
      {
        solve: {
          title: 'The duty on an order',
          prompt: 'A shop orders 2,000 shirts at a factory price of $4.20 each. The duty rate is 16.5% of the transaction value. What is the duty, in dollars?',
          answer: 1386,
          unit: 'dollars',
          hints: [
            'Value = 2,000 × $4.20.',
            'Duty = 0.165 × the value.',
          ],
          solution: 'Value = 2,000 × 4.20 = $8,400. Duty = 0.165 × 8,400 = $1,386.',
          after: 'Thirteen eighty-six. Value first, then the rate.',
        },
      },
      {
        solve: {
          title: 'Landed cost per hoodie',
          prompt: 'Maya also orders 500 hoodies at $12 each. Duty is 10% of the value. Ocean freight is $300 and broker fees are $150. What is the landed cost per hoodie, in dollars?',
          answer: 14.1,
          unit: 'dollars each',
          hints: [
            'Value = 500 × $12. Duty = 10% of that.',
            'Add value, duty, freight and fees, then divide by 500.',
          ],
          solution: 'Value = $6,000. Duty = $600. Total = 6,000 + 600 + 300 + 150 = $7,050. Per hoodie = 7,050 ÷ 500 = $14.10.',
          after: 'Fourteen ten. Duty looks small until freight and fees are counted in too.',
        },
      },
      { say: 'Do this in a spreadsheet. One row for each cost, a total, a per-unit line, and the duty rate in its own cell so you can change it.' },
      {
        check: {
          ask: 'A teammate charges duty on the factory price plus freight: $5.45 a shirt. What is wrong?',
          replies: ['Nothing: freight is part of value', 'Duty is normally on the transaction value, without international freight', 'Duty is charged on retail price', 'Duty is only charged on freight'],
          right: 1,
          why: 'U.S. duty is based on the transaction value, about the factory price. International freight and insurance are normally excluded, so the duty base here is $5.00.',
        },
      },
      { say: 'An ethics point. Declaring a lower price than you paid, to cut the duty, is customs fraud. Get value, code and origin right, even when it costs more.' },
      {
        say: 'Last step: tell someone. Give the number, what is in it, what could change it and what you did not know. A manager can act on that.',
        board: {
          title: 'The email to Maya',
          lines: [
            'Bottom line: about $6.48 a shirt landed',
            'What is in it: price, duty, freight, fees',
            'Rate source and the date you checked it',
            'What could change it: rate, freight, added duties',
            'Next step: a licensed customs broker confirms the code',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the five parts of a good email to an owner about a landed cost.',
          example: 'The number first, what is inside it, where the rate came from and when, what might change it, and what to do next.',
        },
      },
    ],
    recap: [
      'Every product has a code in the U.S. tariff schedule, and the code sets the duty rate. The importer is responsible for getting it right.',
      'Duty is normally charged on the transaction value, without international freight and insurance.',
      'Landed cost adds price, duty, freight and fees, and is best kept in a spreadsheet with the rate in its own cell.',
      'An honest quote names its sources and what could change it, and never understates a value.',
    ],
    words: [
      { term: 'landed cost', means: 'the full cost to bring a product to the buyer’s door' },
      { term: 'HTSUS', means: 'the Harmonized Tariff Schedule of the United States, the list of codes and duty rates' },
      { term: 'importer of record', means: 'the person or firm legally responsible for an import’s paperwork and duty' },
      { term: 'transaction value', means: 'about the price actually paid for the goods, the usual base for duty' },
      { term: 'customs broker', means: 'a person licensed by U.S. Customs to file import paperwork for others' },
    ],
    homework: {
      deed: 'Build a landed-cost sheet for one real product',
      how: '1. Pick a product you might import, such as a T-shirt, a mug or a backpack. 2. Look up its code and General duty rate at the U.S. tariff schedule, and write both down with today’s date. 3. In a spreadsheet, make up a 100-unit order with a factory price, freight and fees, and compute the landed cost per unit. 4. Write a five-line email to an imaginary owner using the five parts from the board. Save both.',
      link: 'https://hts.usitc.gov/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'econ302-10',
    title: 'The one-page memo on a tariff bill',
    minutes: 14,
    goals: [
      'Lay out a one-page policy memo with the answer first',
      'Put rough numbers on revenue and on cost per job saved',
      'Write the bottom line honestly, with a range and its limits',
    ],
    steps: [
      {
        say: 'Policy analysts write for people with five minutes. Today you write like one: a memo on a tariff bill, answer first, numbers traceable.',
        board: {
          title: 'ECON 302 · On the Job: The Memo',
          lines: [
            'The shape of a one-page memo',
            'Where the numbers come from',
            'Revenue and cost per job saved',
            'The bottom line, honestly stated',
          ],
        },
      },
      { say: 'The case. You are a junior analyst at a think tank. A senator’s aide, Dana, calls. A bill would put a 25% tariff on imported bolts and screws.' },
      {
        say: 'Dana will skim. So the memo goes in an order that works when read in thirty seconds.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Bottom line first: what the bill does and costs',
            'Who pays, who gains, who is not in the room',
            'The numbers, each with a source and a date',
            'What we do not know, and what would change the answer',
            'A recommendation, or a clear “it depends on”',
          ],
        },
      },
      { say: 'Where do numbers come from? Imports by product code: the Census Bureau. Industry jobs and prices: the Bureau of Labor Statistics.' },
      { say: 'Work in a spreadsheet and keep every source in its own column. A number nobody can trace will not survive the first hard question.' },
      {
        say: 'First pass: a back-of-envelope estimate. Do not wait for a perfect model. Do the rough numbers and say they are rough.',
        board: {
          title: 'Back-of-envelope: a 25% tariff',
          lines: [
            'Imports now: $1,000 million a year',
            'Tariff: 25%, passed in full to buyers (an upper bound)',
            'Imports fall 30%, to $700 million',
            'Duty collected: 25% × $700 million = $175 million',
            'Buyers also pay more on the home-made share',
          ],
        },
      },
      {
        solve: {
          title: 'Tariff revenue, rough',
          prompt: 'Imports are $800 million a year. A 20% tariff cuts imports by 25%. What revenue does the tariff raise, in millions of dollars?',
          answer: 120,
          unit: 'million dollars',
          hints: [
            'Imports after the tariff = 800 × 0.75.',
            'Revenue = 20% of that.',
          ],
          solution: 'Imports after = 800 × 0.75 = 600 million. Revenue = 0.20 × 600 = $120 million.',
          after: 'A hundred twenty million. Revenue falls with imports, so use the imports after the tariff.',
        },
      },
      { say: 'Notice what that number leaves out. It counts only the duty. It says nothing yet about buyers, jobs or retaliation.' },
      { say: 'Revenue is not the whole cost. Home producers raise their prices too, and that never shows up in the duty bill. The model’s triangles give a loss.' },
      {
        say: 'Now jobs. Supporters say the tariff saves jobs. The fair test is what each job costs buyers.',
        board: {
          title: 'Cost per job saved',
          lines: [
            'Extra cost to buyers per year ÷ jobs saved',
            'Use a range for the jobs, not a single number',
            'Compare with a typical wage in that industry',
            'Ask who would pay for retraining instead',
            'A high cost per job is a fact, not a verdict',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per job saved',
          prompt: 'The tariff costs buyers $60 million a year in higher prices. A study says it saves 150 jobs. What is the cost per job saved, in dollars?',
          answer: 400000,
          unit: 'dollars per job',
          accept: ['$400,000', '400,000'],
          hints: [
            '$60 million is 60,000,000.',
            '60,000,000 ÷ 150.',
          ],
          solution: '$60,000,000 ÷ 150 jobs = $400,000 per job per year.',
          after: 'Four hundred thousand a job. Say it plainly and let the reader judge.',
        },
      },
      {
        say: 'Do not forget the buyers. Bolts are inputs, so a tariff raises costs for firms that use them.',
        board: {
          title: 'Do not forget the buyers',
          lines: [
            'Bolts go into machines, vehicles and buildings',
            'A cost rise there can cost jobs elsewhere',
            'Give users of the product their own line',
            'Ask them: trade groups and local firms',
            'State what you could not measure',
          ],
        },
      },
      {
        check: {
          ask: 'Your estimate of jobs saved runs from 50 to 400, depending on assumptions. How should the memo say so?',
          replies: ['Report 225, the middle, as the answer', 'Report the range, with the assumptions behind each end', 'Report 400, to be safe', 'Leave jobs out, since it is uncertain'],
          right: 1,
          why: 'A range with its assumptions tells the reader how sure you are. A single number hides the uncertainty, and leaving jobs out hides the issue the debate is about.',
        },
      },
      { say: 'The ethics of the job: you may be wrong, but not selective. Show the number that hurts your side. State your assumptions. Mark what you do not know.' },
      {
        check: {
          ask: 'Which opening sentence is best for the memo?',
          replies: ['Tariffs are widely known to be harmful.', 'The bill would add about 25% to bolt prices and protect perhaps 50 to 400 jobs.', 'This is a very complicated issue.', 'Many experts have views on this bill.'],
          right: 1,
          why: 'The best opening gives the bill’s effect with numbers and a range. The others are empty claims or throat-clearing. Dana should know the answer in one sentence.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the bottom line',
          kind: 'write',
          prompt: 'Rewrite this opening as a bottom line for Dana: use numbers, a range, an honest word like “estimate,” and one thing you do not yet know. Keep it to a short paragraph.',
          starter: 'Tariffs are bad and will destroy the economy. Everyone agrees this bill is a disaster.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Uses at least one number', uses: '\\d' },
            { name: 'Says it is an estimate or a range', uses: 'estimate|roughly|about|range|between' },
            { name: 'Mentions jobs', uses: 'jobs?' },
            { name: 'No loaded words', lacks: 'disaster|destroy|everyone agrees|obviously', flags: 'i' },
          ],
          hints: [
            'Start with what the bill does: add 25% to the price of bolts and screws.',
            'Give the cost to buyers, and jobs as a range. Then say one thing you do not know yet.',
          ],
          solution: 'The bill would add 25% to the price of imported bolts and screws, which we estimate would cost buyers about $60 million a year. It might protect roughly 100 to 200 jobs, or $300,000 to $600,000 per job. We do not yet know how much home producers would raise their own prices.',
          review: 'Look for: the effect with numbers, a range or an estimate word, jobs named, one stated unknown, and no loaded words.',
          after: 'That is a bottom line a senator can use. Numbers, a range, and an honest limit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what a policy memo must show besides its conclusion.',
          example: 'Where the numbers came from, how sure they are, who is affected, and what would change the answer.',
        },
      },
      { say: 'Next time: where those numbers come from, and how to read real trade data without being fooled.' },
    ],
    recap: [
      'A one-page memo opens with the bottom line, then who pays, who gains, the numbers with sources, what is unknown, and a recommendation.',
      'Back-of-envelope estimates are fine if labeled rough: revenue is the tariff times the imports left after it.',
      'Cost per job saved is the yearly cost to buyers divided by jobs saved, best shown as a range.',
      'Honesty means reporting ranges, assumptions and the effects on buyers, even when they hurt your side.',
    ],
    words: [
      { term: 'memo', means: 'a short written note that gives a reader the answer and the evidence' },
      { term: 'bottom line', means: 'the answer, stated first before any explanation' },
      { term: 'back-of-envelope', means: 'a quick rough estimate that shows the size of an answer' },
      { term: 'cost per job saved', means: 'what a policy costs buyers each year for every job it protects' },
      { term: 'assumption', means: 'something taken as true in order to do the estimate' },
    ],
    homework: {
      deed: 'Write a one-page memo on a real tariff in the news',
      how: '1. Pick one tariff in the news today, from a major outlet. 2. Look up imports of the product in the Census Bureau’s trade data and note the number and year. 3. Do a back-of-envelope estimate of the revenue, with your assumptions listed. 4. Write one page: bottom line first, then who pays, who gains, the numbers with sources, what you do not know. Save the page.',
      link: 'https://www.census.gov/foreign-trade/index.html',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'econ302-11',
    title: 'Pulling and reading real trade data',
    minutes: 13,
    goals: [
      'Name the main public sources of U.S. trade data and what each is for',
      'Compute a supplier’s share and judge what a high share means',
      'Spot the common traps in trade statistics',
    ],
    steps: [
      {
        say: 'Every claim about trade rests on a table somewhere. Today you go and get the table, and learn to read it without being fooled.',
        board: {
          title: 'ECON 302 · On the Job: Trade Data',
          lines: [
            'Three sources, three jobs',
            'Shares and concentration',
            'The traps in trade statistics',
            'The email that reports it',
          ],
        },
      },
      { say: 'The case. Sam runs purchasing for a chain of bike shops. He asks you, “How much of our main input comes from one country, and should I worry?”' },
      {
        say: 'Know your sources. Each answers a different question.',
        board: {
          title: 'Where the data lives',
          lines: [
            'Census Bureau: trade by product and country, monthly',
            'BEA: goods and services, in the national accounts',
            'FRED: easy charts, from the Federal Reserve Bank of St. Louis',
            'USITC DataWeb: product detail by tariff code',
            'Always note the table, the date and the units',
          ],
        },
      },
      { say: 'Ask for the product at the six-digit code level. Those digits mean the same in many countries, so figures compare across countries and years.' },
      { say: 'U.S. import statistics are by country of origin, not country of shipment. A mug made in Vietnam and loaded onto a ship in Singapore counts as Vietnam.' },
      {
        say: 'Here is what you pulled for Sam’s input. The numbers are made up.',
        board: {
          title: 'Imports of Input X (made-up)',
          lines: [
            'Country A: $540 million',
            'Country B: $210 million',
            'Country C: $150 million',
            'All others: $100 million',
            'Total: $1,000 million',
          ],
        },
      },
      {
        solve: {
          title: 'The top supplier’s share',
          prompt: 'Using the table, what share of imports of Input X comes from Country A, the largest supplier, as a percent?',
          answer: 54,
          unit: 'percent',
          accept: ['54%', '0.54'],
          hints: [
            'Share = Country A ÷ total.',
            '540 ÷ 1,000.',
          ],
          solution: '540 ÷ 1,000 = 0.54, or 54%.',
          after: 'Fifty-four percent from one country. That is the headline number for Sam.',
        },
      },
      {
        solve: {
          title: 'The top three together',
          prompt: 'What share of imports of Input X comes from Countries A, B and C together, as a percent?',
          answer: 90,
          unit: 'percent',
          accept: ['90%', '0.9'],
          hints: [
            'Add the three: 540 + 210 + 150.',
            '900 ÷ 1,000.',
          ],
          solution: '540 + 210 + 150 = 900. 900 ÷ 1,000 = 90%.',
          after: 'Ninety percent from three. Both numbers belong in the email.',
        },
      },
      { say: 'A high share is a flag, not a verdict. Ask whether other sources could ramp up, how fast, and at what cost. It is a risk, not an emergency.' },
      {
        check: {
          ask: 'Imports were $1,000 million in 2023 and $1,100 million in 2024, both in current dollars. Prices rose 8%. What is the best reading?',
          replies: ['Imports grew 10% in real terms', 'Real growth is only about 2%', 'Imports fell', 'Nothing can be said'],
          right: 1,
          why: 'Trade statistics are in dollars, so prices move them. Real growth is about 1.10 ÷ 1.08 = 1.018, roughly 2%. Quantities matter more than dollars when prices move.',
        },
      },
      {
        say: 'Here are the traps that catch careful people.',
        board: {
          title: 'Traps in trade data',
          lines: [
            'Values are dollars, not units: prices move them',
            'Seasonal swings: compare the same month last year',
            'The latest months are revised later',
            'Imports include inputs later sold abroad again',
            'Goods only, or goods and services?',
          ],
        },
      },
      { say: 'A country can show big imports because it assembles goods and ships them on. Imports are not consumption. Read the table’s notes first.' },
      {
        check: {
          ask: 'You have unadjusted monthly data. Which comparison is fairest?',
          replies: ['December to January', 'January to the January before', 'This month to the best month', 'Summer to winter'],
          right: 1,
          why: 'Unadjusted data swings with the seasons. Comparing the same month in two years removes the seasonal pattern. Or use the seasonally adjusted series.',
        },
      },
      { say: 'A chart tip. One clear line or bar chart, labeled axes, the unit in the title, the source underneath. If it needs a paragraph to explain, simplify.' },
      {
        say: 'Now report it to Sam.',
        board: {
          title: 'The email to Sam',
          lines: [
            'Bottom line: Country A supplies 54%; the top three 90%',
            'Source: Census, product code, years, date pulled',
            'What it means: supply is concentrated',
            'What we do not know: other suppliers, lead times',
            'Next step: get quotes from two other suppliers',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: three traps to check before you trust a trade table.',
          example: 'Dollars are not units, so prices move them. Unadjusted months swing with the season. And the newest months get revised.',
        },
      },
      { say: 'Next time: the other side of the border. You ship something out, and the rules turn around.' },
    ],
    recap: [
      'The Census Bureau, the BEA, FRED and USITC DataWeb each give trade data for a different job. Always note the table, the date and the units.',
      'A supplier’s share is its imports divided by the total. A high share is a flag to ask about alternatives, not proof of danger.',
      'Trade values are in dollars, so prices move them. Compare the same month across years and expect revisions.',
      'Imports by country follow where a good was made, not where it was shipped from.',
    ],
    words: [
      { term: 'country of origin', means: 'the country where a good was made, as customs counts it' },
      { term: 'concentration', means: 'how much of a total comes from just a few sources' },
      { term: 'seasonally adjusted', means: 'with the regular swings of the calendar taken out' },
      { term: 'revision', means: 'a later correction to a number that was first published' },
      { term: 'six-digit code', means: 'the part of a product code that is shared by many countries' },
    ],
    homework: {
      deed: 'Pull imports of one product by country and compute the shares',
      how: '1. Pick one product you know, and find its six-digit code in the tariff schedule. 2. Use the Census Bureau’s trade data tools, or USITC DataWeb, to pull its U.S. imports by country for the last full year. 3. Put the top five countries in a spreadsheet and compute each share and the top-three total. 4. Write three lines on what the shares mean, and note the source and date. Save the file.',
      link: 'https://www.census.gov/foreign-trade/index.html',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'econ302-12',
    title: 'Shipping abroad: the compliance checklist',
    minutes: 14,
    goals: [
      'Walk the checklist for a small export: code, license, screening, papers',
      'Say who pays duty under common shipping terms',
      'Tell honest paperwork from fraud, and know when to hire a professional',
    ],
    steps: [
      {
        say: 'Exporting is not just a box and a label. Rules on both sides of the border decide what may go, to whom, and what the papers must say.',
        board: {
          title: 'ECON 302 · On the Job: Exporting',
          lines: [
            'The export checklist',
            'Screening the buyer',
            'The shipping papers and who pays',
            'Honest paperwork, and when to call a professional',
          ],
        },
      },
      { say: 'The case. Dana owns a small candle company in Vermont. A shop in Ontario wants 500 candles. Dana asks you to make the shipment legal and clear.' },
      { say: 'Exporters work from a checklist. Skipping a step can mean seized goods or fines. Walk it with me.' },
      {
        say: 'Five steps, in this order.',
        board: {
          title: 'The export checklist',
          lines: [
            '1. Classify the product with a code',
            '2. Is an export license needed? For most goods, no',
            '3. Screen the buyer against the restricted lists',
            '4. Prepare the papers: invoice, packing list, shipping document',
            '5. Settle who pays duties and taxes abroad',
          ],
        },
      },
      { say: 'U.S. exports use Schedule B codes, kept by the Census Bureau and close to the import codes. The code goes on the shipping papers.' },
      { say: 'Most consumer goods need no export license. The Commerce Department calls them EAR99. Items on its control list, like some electronics, can.' },
      { say: 'Screening: the U.S. government lists people and firms you may not sell to. The Consolidated Screening List at trade.gov searches them together.' },
      {
        check: {
          ask: 'Dana’s new Ontario buyer seems friendly and has paid on time before. What is the right step before shipping?',
          replies: ['Skip screening, since the buyer is friendly', 'Ask the buyer if it is on a list', 'Search the buyer’s name and address on the screening list', 'Ship and screen later'],
          right: 2,
          why: 'Screening is the seller’s job, every time, and a friendly manner proves nothing. A quick search before shipping is the check the rules expect.',
        },
      },
      {
        say: 'Now the papers.',
        board: {
          title: 'The shipping papers',
          lines: [
            'Commercial invoice: seller, buyer, goods, true value',
            'Packing list: boxes, weights, contents',
            'Bill of lading or air waybill: the carrier’s receipt',
            'A USMCA origin statement, if claiming the lower duty',
            'Keep copies: five years is the usual U.S. rule',
          ],
        },
      },
      { say: 'Standard shipping terms, called Incoterms, say who pays for what and when risk passes. FOB, EXW and DDP are common ones.' },
      {
        lab: {
          title: 'Check Dana’s shipment',
          at: 0,
          intro: 'Come to the demonstration table. Dana’s shipment is laid out in tokens: invoice, candles, a buyer’s card. We will walk it end to end.',
          steps: [
            {
              do: 'Read the invoice',
              ask: 'It says $2,000, but the buyer is paying $4,000. Dana says it will save duty. What do you do?',
              replies: ['Leave it as it is', 'Correct it to the true value', 'Split it into two invoices'],
              right: 1,
              why: 'Understating the value is fraud, and it can bring penalties and seizure. The invoice must show what was really paid, even when duty is higher.',
            },
            {
              do: 'Look at the origin',
              see: 'Dana makes the candles in Vermont from U.S. wax and wicks. With those facts, origin is easy to show. Dana keeps the supplier receipts as proof.',
            },
            {
              do: 'Read the shipping terms',
              ask: 'The buyer asks for delivered duty paid, DDP. What does that mean for Dana?',
              replies: ['The buyer pays all duties', 'Dana pays the duties and delivers to the door', 'No duty is due'],
              right: 1,
              why: 'Under DDP the seller carries the costs and risks all the way to the buyer’s door, duties and taxes included. Dana would need to know the foreign rules first.',
            },
            {
              do: 'Decide on help',
              ask: 'When should Dana hire a freight forwarder or customs broker?',
              replies: ['Never: the forms are simple', 'When shipments are new, valuable or regulated', 'Only after a fine'],
              right: 1,
              why: 'Professionals know the current forms and rules and catch errors early. A first shipment, or a larger or regulated one, is when their fee is worth it.',
            },
          ],
          record: 'In your own words: which step of the export checklist would you have been most likely to skip, and why?',
          after: 'That is a clean shipment: true value, true origin, a screened buyer and the right help.',
        },
      },
      {
        solve: {
          title: 'Duty at the destination',
          prompt: 'Suppose Dana shipped 500 candles at $8 each to a country with no trade deal with the U.S., where the duty is 6% of the invoice value. What is the duty, in dollars?',
          answer: 240,
          unit: 'dollars',
          hints: [
            'Invoice value = 500 × $8.',
            '6% of $4,000.',
          ],
          solution: 'Invoice value = 500 × 8 = $4,000. Duty = 0.06 × 4,000 = $240. Under DDP Dana would pay it.',
          after: 'Two hundred forty. Either Dana or the buyer pays it, and the terms say which.',
        },
      },
      { say: 'The ethics. True values, true origin, a true description. Claiming a false origin to dodge a duty, as by rerouting goods, is illegal.' },
      { say: 'Supply chains matter too. U.S. law keeps out goods made with forced labor, and customs can detain them. Know where your inputs come from.' },
      { say: 'You are not the licensed professional. A customs broker is licensed by U.S. Customs. A trade lawyer gives legal advice. You prepare and ask.' },
      {
        check: {
          ask: 'An invoice describes the product only as “goods.” Why is that a problem?',
          replies: ['It is fine: shorter is better', 'It is too vague to classify and can delay or flag the shipment', 'It makes the duty lower', 'It only matters for food'],
          right: 1,
          why: 'Customs and carriers need a clear description to classify the product and check controls. A vague line invites delays, questions and penalties.',
        },
      },
      {
        say: 'Finally, hand it off in a way that nobody has to guess.',
        board: {
          title: 'The handoff email to Dana',
          lines: [
            'Status: the shipment is ready, with these checks done',
            'Code, license check, screening result and dates',
            'Papers attached: invoice, packing list, origin statement',
            'Who pays duty, per the shipping terms',
            'Open items, and who you asked to confirm them',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the steps of an export checklist, and one that you would never skip.',
          example: 'Classify, check for a license, screen the buyer, prepare true papers, settle who pays duty. I would never skip screening the buyer.',
        },
      },
    ],
    recap: [
      'A small export follows a checklist: classify the product, check for a license, screen the buyer, prepare the papers, settle who pays duty.',
      'The commercial invoice must show the true value and a clear description. Understating either is fraud.',
      'Shipping terms such as DDP say who pays duties and who carries risk, so agree them before shipping.',
      'Hire a customs broker, freight forwarder or trade lawyer when a shipment is new, large or regulated.',
    ],
    words: [
      { term: 'Schedule B', means: 'the code list the U.S. uses to classify its exports' },
      { term: 'export license', means: 'government permission to ship certain controlled goods abroad' },
      { term: 'commercial invoice', means: 'the seller’s bill listing the goods and their true value' },
      { term: 'Incoterms', means: 'standard shipping terms that say who pays for what and who bears risk' },
      { term: 'freight forwarder', means: 'a firm that arranges the movement of goods across borders for a seller' },
    ],
    homework: {
      deed: 'Write an export checklist for a product you could really sell',
      how: '1. Pick a small product you could plausibly sell abroad and a country you would ship to. 2. Search the Consolidated Screening List with the names of two companies you know, to see how results look. 3. Write the five-step checklist for your product, with what you would need at each step and who you would ask. 4. Add one thing you would hire a professional for. Save the page.',
      link: 'https://www.trade.gov/consolidated-screening-list',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'econ302-13',
    title: 'Project plan: pick your product and questions',
    minutes: 13,
    goals: [
      'Choose one specific product and find its tariff code',
      'Turn curiosity into a question that data can answer',
      'Scope a project to fit four short sittings',
    ],
    steps: [
      {
        say: 'Unit four is one project, carried through four lessons: a trade briefing on one product you know. At the end you hold a two-page document to show.',
        board: {
          title: 'Your Project: A Trade Briefing',
          lines: [
            'One product and how the U.S. trades it',
            'What you find, compute and conclude',
            'Four sittings: plan, build, check, show',
            'Today: plan',
          ],
        },
      },
      {
        say: 'A trade briefing answers five questions about one product. Every lesson in this class has taught you a piece of one of them.',
        board: {
          title: 'The five questions',
          lines: [
            '1. Where does it come from, and how concentrated is that?',
            '2. What duty does it pay?',
            '3. What would a tariff do to its price, and to whom?',
            '4. Who pays first, who gains, and what is not known?',
            '5. What do you conclude, and how sure are you?',
          ],
        },
      },
      { say: 'Choose a product you know: one you buy, or see at work. Be specific. Not “electronics” but “backpacks.” Not “food” but “coffee.”' },
      {
        check: {
          ask: 'Which is the best product for a four-sitting project?',
          replies: ['Everything the U.S. imports', 'Electronics', 'Knitted cotton T-shirts', 'The whole economy'],
          right: 2,
          why: 'Knitted cotton T-shirts fit one tariff heading and one set of data tables. The others are too broad: they cover thousands of codes and would never finish.',
        },
      },
      { say: 'A product you already know helps: you will have a feel for whether a number is sensible, which is half of checking work.' },
      { say: 'Narrow it with a code. Find the six-digit code for your product in the tariff schedule, such as 6109.10. That code names it in every database.' },
      { say: 'Then pick one question you would like answered. “Could my shirt’s price rise much if the tariff goes up?” beats “Are tariffs good?” every time.' },
      {
        check: {
          ask: 'A plan’s question reads, “What does the world think about tariffs?” What is the main problem?',
          replies: ['Nothing: it is a fine question', 'It names no product and no number to find', 'It is too short', 'It mentions the world'],
          right: 1,
          why: 'A project question needs a product and something you can measure with data. “What the world thinks” cannot be pulled from a table, so you could never finish.',
        },
      },
      {
        say: 'Here is the template. Fill it in today and the next three sittings are easy.',
        board: {
          title: 'Plan template',
          lines: [
            'Product and code: ______',
            'My question: ______',
            'Data I will pull: imports by country, duty rate, a price',
            'Model I will use: duty and pass-through, in a spreadsheet',
            'I will deliver: a two-page briefing',
          ],
        },
      },
      { say: 'Scope it to fit four sittings of about thirty minutes. A project too big never ships. A small finished briefing beats a big half-done one.' },
      {
        solve: {
          title: 'Fit the plan to the time',
          prompt: 'Your plan lists tasks of 25 minutes each. You have four sittings of 30 minutes. How many whole tasks fit?',
          answer: 4,
          unit: 'tasks',
          hints: [
            'Total time = 4 × 30 minutes.',
            '120 ÷ 25 is 4.8. Only whole tasks count.',
          ],
          solution: '4 sittings × 30 minutes = 120 minutes. 120 ÷ 25 = 4.8, so only 4 whole tasks fit. Cut the rest, or save them for next time.',
          after: 'Four. Cut to what fits, and keep the rest as a “next time” list.',
        },
      },
      { say: 'So cut. Keep the tasks that answer your question. List the rest on a “next time” page. It is not a failure to leave things out. It is the plan.' },
      {
        say: 'Set up a folder before you start. It saves you hours later.',
        board: {
          title: 'Your project folder',
          lines: [
            'One folder, with the project’s name and the year',
            'One spreadsheet for data and the model',
            'One document for the briefing',
            'A sources page: link, table name, date pulled',
            'Save a dated copy each sitting',
          ],
        },
      },
      { say: 'It is yours to keep. Put it somewhere you will find it in a year. An employer or a school likes one finished piece more than ten started ones.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in a short paragraph: your product and its code, your question, what data you will pull and where, and what you will deliver.',
          starter: 'I will study trade and tariffs.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the product code or heading', uses: 'code|heading', flags: 'i' },
            { name: 'States a question', uses: 'question', flags: 'i' },
            { name: 'Names a data source', uses: 'Census|tariff schedule|USITC|HTS', flags: 'i' },
            { name: 'Mentions the spreadsheet', uses: 'spreadsheet', flags: 'i' },
          ],
          hints: [
            'Begin with the product and its heading in the tariff schedule.',
            'Then your question, your data sources, and the two-page briefing you will deliver.',
          ],
          solution: 'My product is knitted cotton T-shirts, code 6109.10 in the tariff schedule. My question is whether the price of a basic shirt at my local store could rise much if the tariff on imports went up. I will pull imports by country from the Census Bureau and the duty rate from the tariff schedule. I will build the tariff numbers in a spreadsheet and deliver a two-page briefing in four sittings.',
          review: 'Look for: a specific product and its code, one measurable question, named data sources, and a delivery that fits four sittings.',
          after: 'A plan like that can be finished. Keep it in the folder, at the top.',
        },
      },
      {
        note: {
          prompt: 'In your own words: your project question, and why it is small enough to answer in four sittings.',
          example: 'Could a basic shirt’s price rise much if the duty goes up? It needs one code, one duty rate and one price, all of which I can find.',
        },
      },
      { say: 'Next time you build: pull the data, find the rate, and run the numbers for your own product.' },
    ],
    recap: [
      'A trade briefing covers sources, the duty, what a tariff does to price, who pays and who gains, and your conclusion with how sure you are.',
      'Pick one specific product, find its six-digit code, and ask a question that data can answer.',
      'Scope to the time you have: cut tasks until they fit four sittings, and keep a “next time” list.',
      'Set up a folder with a data sheet, a document, a sources page and dated copies before you begin.',
    ],
    words: [
      { term: 'briefing', means: 'a short document that gives a reader the facts and the conclusion on one topic' },
      { term: 'scope', means: 'how much a project will cover, and what it leaves out' },
      { term: 'product code', means: 'the tariff-schedule heading that names a product in every database' },
      { term: 'source page', means: 'a list of where each figure came from, with link and date' },
    ],
    homework: {
      deed: 'Choose your product and write the one-paragraph plan',
      how: '1. Pick one specific product you buy or know. 2. Find its six-digit code in the tariff schedule and write it down. 3. Write one question about it that data can answer. 4. Make the project folder with a spreadsheet, a document and a sources page. 5. Write the plan paragraph from the template, and save it at the top of the folder.',
      link: 'https://hts.usitc.gov/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'econ302-14',
    title: 'Project build: gather the data and run the numbers',
    minutes: 14,
    goals: [
      'Pull import shares and the duty rate for your product',
      'Turn a duty into its effect on a shelf price',
      'Say only what your numbers support',
    ],
    steps: [
      {
        say: 'Today you build. Three tasks, each ending in a number you can put in the briefing. Your plan is the map. Open it.',
        board: {
          title: 'Your Project: Build It',
          lines: [
            'Task 1: imports by country, and the shares',
            'Task 2: the duty rate, General and Special',
            'Task 3: the duty as a share of the shelf price',
            'One plain sentence after every number',
          ],
        },
      },
      { say: 'Work in order. Task one feeds the sheet, task two feeds the model, and task three turns the model into a number a shopper can feel.' },
      { say: 'Task one. Pull your product’s imports by country for the last full year from the Census Bureau. Copy the top five countries into your spreadsheet.' },
      { say: 'Compute each country’s share and the top three together, as in the trade data lesson. Write the source and the date next to every figure as you go.' },
      { say: 'Task two. Look up the heading in the tariff schedule. Note the General rate, and the Special rate for free-trade partners if there is one.' },
      {
        say: 'Lay out the workbook now, so everything has a home.',
        board: {
          title: 'Your data sheet',
          lines: [
            'Sheet 1: imports by country, last full year',
            'Sheet 2: duty rates, General and Special',
            'Sheet 3: the model: price, duty, effect',
            'A source and a date beside every number',
            'One cell for each assumption',
          ],
        },
      },
      { say: 'Task three is the surprising one. A tariff is charged on the import’s customs value, not on the price on the shelf. The shelf price is much higher.' },
      {
        say: 'Take shirts. Customs value $5, shelf price $20, duty 16.5%.',
        board: {
          title: 'From duty to shelf price',
          lines: [
            'Customs value $5.00; shelf price $20.00',
            'Duty at 16.5%: $0.825 a shirt',
            'If passed through in full: +$0.83 on the shelf',
            'As a share of the shelf price: 0.825 ÷ 20 = 4.1%',
            'Stores may mark up the duty too, so test a range',
          ],
        },
      },
      {
        solve: {
          title: 'Duty against the shelf price',
          prompt: 'A backpack has a customs value of $15 and sells for $60. The duty rate is 10% of the customs value. The duty as a share of the shelf price is what percent?',
          answer: 2.5,
          unit: 'percent',
          accept: ['2.5%', '0.025'],
          hints: [
            'Duty = 10% of $15.',
            'Divide the duty by $60.',
          ],
          solution: 'Duty = 0.10 × 15 = $1.50. Share of the shelf price = 1.50 ÷ 60 = 0.025, or 2.5%.',
          after: 'Two and a half percent. A 10% duty adds far less than 10% at the shelf.',
        },
      },
      {
        solve: {
          title: 'A household’s year',
          prompt: 'A household buys 12 of the shirts each year. The duty is $0.825 a shirt, passed through in full. What is the extra cost a year, in dollars?',
          answer: 9.9,
          unit: 'dollars a year',
          accept: ['$9.90', '9.90'],
          hints: [
            'Extra cost per shirt is $0.825.',
            '12 × 0.825.',
          ],
          solution: '12 × $0.825 = $9.90 a year.',
          after: 'Nine ninety. A small number, and a fair one, which is why it belongs in your briefing.',
        },
      },
      {
        check: {
          ask: 'A friend says a 16.5% duty means shirts will cost 16.5% more. What is wrong?',
          replies: ['Nothing: that is how duties work', 'The duty applies to the customs value, a small part of the shelf price', 'Duties only apply to food', 'Duties never reach the shelf'],
          right: 1,
          why: 'The duty is a percent of the customs value, such as $5, not of the $20 shelf price. At full pass-through it adds about 4% at the shelf, not 16.5%.',
        },
      },
      { say: 'That is the point of the exercise: a small number you can defend. A scary number you cannot defend will fall apart under the first question.' },
      { say: 'You do not know the real curves for your product. Use the practice model to see the shape of the effect, not to claim exact numbers.' },
      {
        say: 'Know what you can claim, and what you cannot.',
        board: {
          title: 'What your data supports',
          lines: [
            'Can claim: the duty per unit, and its share of the price',
            'Can claim: where imports come from, with shares',
            'Can claim: who pays first: the importer, then buyers',
            'Cannot claim without a study: job counts',
            'Cannot claim without a study: the whole economy’s loss',
          ],
        },
      },
      { say: 'Write as you build. One plain sentence after each number says what it means. It saves hours at the end, and it stops you from drifting.' },
      {
        check: {
          ask: 'Which statement does your data sheet support on its own?',
          replies: ['The tariff will cost 10,000 jobs', 'The duty adds about $0.83 to a shirt with a $5 customs value', 'Everyone will stop buying shirts', 'Tariffs always help industry'],
          right: 1,
          why: 'The $0.83 comes straight from a rate and a customs value you looked up. The other claims need studies you have not done, or are too sweeping to prove.',
        },
      },
      {
        lab: {
          title: 'Assemble the data sheet',
          at: 0,
          intro: 'Come to the demonstration table. Lena has a sample workbook open. Let us put your project’s sheets together the way a professional would.',
          steps: [
            {
              do: 'Enter imports by country',
              ask: 'Where should each figure’s source go?',
              replies: ['Nowhere: memory is fine', 'In a source and date column beside it', 'At the end of the document only'],
              right: 1,
              why: 'A source and date beside every number lets anyone trace it, and lets you update it next year. A number without one cannot be defended.',
            },
            {
              do: 'Add the duty rate',
              ask: 'Your product comes from a country with no free-trade deal with the U.S. Which rate column applies?',
              replies: ['General', 'Special', 'Neither'],
              right: 0,
              why: 'The General rate is the normal one. The Special column is for free-trade partners whose goods meet the rules of origin.',
            },
            {
              do: 'Convert to the shelf price',
              see: 'The sheet divides the duty per unit by the shelf price and shows 4.1%. A range cell beside it shows 2% to 4%, for stores that absorb half the duty.',
            },
            {
              do: 'Write one line per number',
              ask: 'Which line is best for the briefing?',
              replies: ['Duty is a tax, which is bad', 'The duty is about $0.83 on a shirt that sells for $20, about 4%', 'Tariffs raise prices'],
              right: 1,
              why: 'The best line gives the number, its meaning and its size. The others are opinions or generalities that a reader cannot check.',
            },
          ],
          record: 'In your own words: which number in your sheet surprised you most so far, and why?',
          after: 'That is a sheet you can defend: sourced, labeled and in plain words.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the three numbers you now have for your product, and one sentence on what each means.',
          example: 'Top supplier share 54%: one country dominates. Duty $0.83 a shirt: about 4% of the shelf price. Household cost $9.90 a year: small but real.',
        },
      },
    ],
    recap: [
      'Pull imports by country and compute shares, find the General and Special duty rates, and keep a source and date beside every figure.',
      'A duty is charged on customs value, not the shelf price, so a 16.5% duty may add only about 4% at the shelf.',
      'At full pass-through the duty per unit times units bought gives a household’s yearly cost.',
      'Claim only what your numbers show. Job counts and total economic loss need studies you have not done.',
    ],
    words: [
      { term: 'customs value', means: 'the value of an import on which duty is charged' },
      { term: 'shelf price', means: 'the price a shopper pays in the store' },
      { term: 'pass-through', means: 'the share of a cost, such as a duty, that ends up in the buyer’s price' },
      { term: 'workbook', means: 'a spreadsheet file with several sheets of data and calculations' },
    ],
    homework: {
      deed: 'Build the data sheet for your project',
      how: '1. In your spreadsheet, pull the top five import countries for your product from the Census Bureau or USITC DataWeb and compute each share and the top three together. 2. Look up the General and Special duty rates in the tariff schedule. 3. Estimate a customs value for one unit (the Census import value divided by the quantity, when it gives one) and a shelf price from a store, and compute the duty as a share of the shelf price. 4. Put a source and a date beside every number, and write one plain sentence under each. Save a dated copy.',
      link: 'https://www.census.gov/foreign-trade/index.html',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'econ302-15',
    title: 'Project check: test and improve your briefing',
    minutes: 13,
    goals: [
      'Check your numbers, sources and units before anyone else does',
      'Show an answer as a range when you are unsure',
      'Rewrite overconfident claims so the data supports them',
    ],
    steps: [
      {
        say: 'Today you try to break your own briefing before someone else does. Four checks, then a rewrite. This is what makes work trustworthy.',
        board: {
          title: 'Your Project: Check It',
          lines: [
            'Four checks on your numbers and claims',
            'A range instead of a point',
            'Sound claims, rewritten',
            'A real reader, and the strongest objection',
          ],
        },
      },
      { say: 'Check one is arithmetic. Redo every number a second way. Shares must add to 100. A duty must equal its rate times its value.' },
      { say: 'Check two is sources and units. Each figure needs a source and a date. Years must match. Do not mix dollars and units, or millions and billions.' },
      {
        say: 'Here are the checks, in order.',
        board: {
          title: 'The four checks',
          lines: [
            'Arithmetic: redo each number a second way',
            'Sources and units: table, link, date, year, dollars or millions',
            'Sensitivity: a low case and a high case',
            'Claims: say only what the data shows',
          ],
        },
      },
      {
        solve: {
          title: 'Do the shares add up?',
          prompt: 'A draft table gives shares of 48%, 27%, 15% and 14% for four supplier groups. What do they sum to, in percent?',
          answer: 104,
          unit: 'percent',
          accept: ['104%'],
          hints: [
            'Add the four numbers.',
            '48 + 27 + 15 + 14.',
          ],
          solution: '48 + 27 = 75, + 15 = 90, + 14 = 104. Shares of one total must sum to 100, so something is wrong: a typo, a double count or a stale number.',
          after: 'A hundred and four. Four points too many. Find the typo before the reader does.',
        },
      },
      { say: 'Check three is sensitivity. You do not know exactly how much of a duty reaches the shelf. So compute the answer at 100% and at 50%, and report both.' },
      {
        say: 'A range is honest. A single number can sound surer than you are.',
        board: {
          title: 'Sensitivity',
          lines: [
            'Duty: $0.825 a shirt',
            'Pass-through 100%: +$0.83',
            'Pass-through 50%: +$0.41',
            'Report the range: $0.41 to $0.83',
            'A range is honest; one number can mislead',
          ],
        },
      },
      {
        solve: {
          title: 'Pass-through at 60%',
          prompt: 'The duty on a backpack is $1.50. Stores pass on 60% of it to shoppers. By how much does the shelf price rise, in dollars?',
          answer: 0.9,
          unit: 'dollars',
          accept: ['$0.90', '0.90', '90 cents'],
          hints: [
            'Shelf rise = pass-through × duty.',
            '0.60 × $1.50.',
          ],
          solution: '0.60 × $1.50 = $0.90.',
          after: 'Ninety cents. Run the 100% case too, and give the reader the range.',
        },
      },
      { say: 'Check four is claims. Underline each “will,” “causes” and “destroys.” Can your data show it? If not, soften it, or cut it.' },
      {
        say: 'Here is how to write a claim your numbers can carry.',
        board: {
          title: 'Sound claims',
          lines: [
            'Say what the data shows, and no more',
            'Use “about” and “could” where you are unsure',
            'Give a range, not a single number',
            'Name what you did not study',
            'Keep opinion apart from findings',
          ],
        },
      },
      {
        check: {
          ask: 'Which version of a claim is best supported by a duty and a customs value?',
          replies: ['The tariff will destroy our shirt industry', 'The duty could add about 2% to 4% at the shelf', 'Shirt prices will double', 'Nobody will notice'],
          right: 1,
          why: 'The second sentence gives a range from a rate you looked up and says “could.” The others claim more than the numbers can show.',
        },
      },
      {
        code: {
          title: 'Rewrite an overconfident claim',
          kind: 'write',
          prompt: 'Rewrite this claim so your data could support it. Use a number or a range, one soft word, a source, and say what you did not study.',
          starter: 'The tariff will destroy thousands of jobs and make everything cost more.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Uses a soft word', uses: 'about|roughly|could|may|estimate|range', flags: 'i' },
            { name: 'Names a source', uses: 'Census|data|schedule|source', flags: 'i' },
            { name: 'No sweeping words', lacks: 'will destroy|everything|always|never', flags: 'i' },
          ],
          hints: [
            'Start from a number you have: the duty, its share of a shelf price.',
            'Add a source, a soft word like “could,” and a sentence on what you did not study.',
          ],
          solution: 'Using Census data, a 16.5% duty adds about $0.83 to a shirt with a $5 customs value, so the shelf price could rise by roughly 2% to 4%. We cannot say how many jobs this affects without a separate study.',
          review: 'Look for: a number or range, a soft word, a named source, and an honest limit on what was not studied.',
          after: 'Now the claim is smaller, and it is true. That is better than a loud one that is wrong.',
        },
      },
      { say: 'Do the checks in order. Fixing a typo is cheap now and costly after you have sent the page to a teacher or an employer.' },
      { say: 'Find the strongest argument against your conclusion and answer it in a sentence. If you cannot, your conclusion is weaker than it looks.' },
      { say: 'Ask a real person to read it, with one question: “What is the main point?” If they get it wrong, the page is unclear. The reader is not at fault.' },
      {
        check: {
          ask: 'Your reader names a main point you did not intend. What is the best response?',
          replies: ['Tell them they misread it', 'Revise the page so the main point comes first', 'Ignore it, since one reader is not enough', 'Add more words'],
          right: 1,
          why: 'If a careful reader misses the point, other readers will too. Move the bottom line to the top and cut what hides it. Extra words usually make it worse.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the weakest part of your briefing right now, and what you will do about it.',
          example: 'My weakest part is the shelf price, which I guessed. I will check three stores and give a range.',
        },
      },
      { say: 'Save a dated copy before you change anything, and then make the fixes. Next time we finish it and show it to someone.' },
    ],
    recap: [
      'Check arithmetic, sources and units, sensitivity and claims, in that order, before anyone else sees your work.',
      'When you are unsure, compute a low and a high case and report the range.',
      'Rewrite claims so the data supports them: numbers, soft words, a source, and what you did not study.',
      'Ask a real reader for the main point, and answer the strongest objection in one sentence.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much an answer changes when an uncertain input changes' },
      { term: 'range', means: 'a low and a high figure that together show how unsure you are' },
      { term: 'objection', means: 'the strongest reason someone might disagree with your conclusion' },
      { term: 'overclaim', means: 'saying more than your evidence shows' },
    ],
    homework: {
      deed: 'Run the four checks on your briefing and fix what you find',
      how: '1. Recompute every number in your spreadsheet a second way, and note any mistakes. 2. Check that each figure has a source and date, and that years and units match. 3. Compute your main result at two pass-through rates and write the range. 4. Underline every strong claim and soften it, or cut it. 5. Ask one real person what the main point is. Save a dated copy with the fixes.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'econ302-16',
    title: 'Project finish: show it and put it on your résumé',
    minutes: 14,
    goals: [
      'Finish a two-page briefing and save it where you can show it',
      'Write a résumé line that names the work and the result',
      'Explain the project in sixty seconds, including its limits',
    ],
    steps: [
      {
        say: 'Last sitting. A project that sits in a folder helps no one. Today you finish it, name it and learn to talk about it.',
        board: {
          title: 'Your Project: Show It',
          lines: [
            'The two-page layout, and editing hard',
            'The résumé line',
            'The sixty-second interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'Two pages is plenty. Page one is for the reader in a hurry. Page two is for the reader who wants to check your work.' },
      {
        say: 'Here is the layout.',
        board: {
          title: 'The two-page layout',
          lines: [
            'Title: product, code, month and year',
            'One-sentence bottom line, at the top',
            'Table: imports by country, duty, shelf-price effect',
            'Page two: method, sources, and what you did not study',
            'Your name and the date',
          ],
        },
      },
      { say: 'Edit hard. Cut a third of the words. Swap jargon for plain words. Read it aloud. Wherever you stumble, the reader will too.' },
      { say: 'Save it as a PDF with a clear name, such as trade-briefing-t-shirts-2026. Keep the spreadsheet beside it so you can show your work if asked.' },
      { say: 'Now name it on paper. A résumé line starts with a strong verb, says what you did and with what, and ends with a result or a number.' },
      {
        say: 'Here is the pattern, built from your project.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: Analyzed, Built, Researched, Wrote',
            'What: U.S. imports of knitted T-shirts, by country',
            'How: Census data, the tariff schedule, a spreadsheet model',
            'Result: showed a 16.5% duty adds about 4% to a shelf price',
            'One or two lines, and never “responsible for”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did a school project on trade', 'Responsible for studying tariffs', 'Analyzed U.S. T-shirt imports with Census data and modeled a duty’s effect on shelf price', 'Good at economics and data'],
          right: 2,
          why: 'It opens with a verb, names the data and the method, and states the result. The others say nothing a reader could check or picture.',
        },
      },
      { say: 'In an interview, give it sixty seconds: the question, what you did, what you found and what you could not tell. Practice it out loud once.' },
      {
        say: 'Here is the shape of the sixty seconds.',
        board: {
          title: 'The sixty-second answer',
          lines: [
            'The question, in one sentence',
            'What you pulled and built',
            'What you found, with one number',
            'What you could not tell, and what you would do next',
            'Then stop, and let them ask',
          ],
        },
      },
      { say: 'Expect “What would change your answer?” Have two replies ready: a different pass-through rate, and a study of how buyers actually respond.' },
      {
        check: {
          ask: 'An interviewer asks, “What is the weakest part of your briefing?” What is the best answer?',
          replies: ['There are no weak parts', 'The shelf-price assumption: I gave a range and would check more stores', 'I would rather not say', 'The interviewer’s question'],
          right: 1,
          why: 'Naming a real weakness and how you would fix it shows judgment. Claiming perfection sounds careless, and dodging looks evasive.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project: start with a strong verb, say what data and method you used, and end with a result and a number.',
          starter: 'Responsible for doing a project about tariffs for class.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^(Analyzed|Built|Researched|Wrote|Compiled|Modeled|Estimated)' },
            { name: 'Names data or a method', uses: 'Census|tariff schedule|spreadsheet|model', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start with “Analyzed,” “Built” or “Modeled.”',
            'Then the data and method, and end with what you found, with one number.',
          ],
          solution: 'Analyzed U.S. imports of knitted T-shirts using Census data and the tariff schedule, and built a spreadsheet model showing a 16.5% duty adds about 4% to the shelf price.',
          review: 'Look for: a strong first verb, named data and method, a clear result with a number, and no vague phrases.',
          after: 'That line tells a reader what you did and what you found, in one breath.',
        },
      },
      { say: 'It can go on a résumé, a portfolio page, or in an email to a professor. Share it with one person this week. Their question is your next improvement.' },
      { say: 'Next courses: ECON 301 teaches you to test causal claims with data. ECON 303 covers taxes and cost-benefit. ECON 202 goes deeper on exchange rates.' },
      { say: 'To read: Krugman and Obstfeld’s International Economics is a standard textbook. Douglas Irwin’s Free Trade Under Fire covers the policy debates.' },
      {
        note: {
          prompt: 'Write the sixty-second version of your project, in your own words: question, work, finding, limit.',
          example: 'I asked how a tariff would change T-shirt prices. I pulled Census imports, found the duty, and modeled it. The duty adds about 4% at the shelf. I did not study jobs.',
        },
      },
    ],
    recap: [
      'Finish with a two-page briefing: bottom line and table up front, method, sources and limits behind, saved as a PDF beside its spreadsheet.',
      'A résumé line opens with a verb, names the data and method, and ends with a result and a number.',
      'The sixty-second answer is the question, the work, one finding and one limit, then you stop.',
      'Show it to a real person, and keep learning: econometrics, public economics and open-economy macro come next.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'bottom line', means: 'the single most important result, said first' },
      { term: 'résumé line', means: 'one short statement of work done and the result it produced' },
      { term: 'limits', means: 'what a piece of work did not cover or cannot show' },
    ],
    homework: {
      deed: 'Finish the briefing and show it to one real person',
      how: '1. Edit the briefing to two pages, cutting a third of the words. 2. Save it as a PDF with a clear name, with the spreadsheet beside it. 3. Write your résumé line and the sixty-second answer, and say the answer out loud once. 4. Send the PDF to one real person, such as a friend, a teacher or a mentor, with one question: “What is the main point?” 5. Save their reply.',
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
  {
    ask: 'Country P needs 2 hours per bushel and 8 hours per shirt. Country Q needs 3 hours per bushel and 6 hours per shirt. Which has the comparative advantage in shirts?',
    replies: ['P, since it needs fewer hours for both', 'P: a shirt costs it 4 bushels, Q only 2', 'Q: a shirt costs it 2 bushels, P 4', 'Neither: P is better at both'],
    right: 2,
    why: 'A shirt costs P 8 ÷ 2 = 4 bushels and Q 6 ÷ 3 = 2 bushels. Q has the lower opportunity cost, so Q has the comparative advantage in shirts, though P is better at both in absolute terms.',
  },
  {
    ask: 'A small country has Qd = 200 − 4P and Qs = 4P − 40. The world price is $15 and it adds a $6 tariff. How many units does it import?',
    replies: ['72', '56', '116', '44'],
    right: 0,
    why: 'The home price is $21. Qd = 200 − 84 = 116 and Qs = 84 − 40 = 44. Imports are 116 − 44 = 72. The 116 and 44 are the quantities, not the imports.',
  },
  {
    ask: 'Demand for an imported good grows. Compared with a tariff, what does a fixed import quota do?',
    replies: ['Lets imports rise with the price unchanged', 'Lowers the home price', 'Leaves imports and price both unchanged', 'Pushes the home price up, because imports cannot rise'],
    right: 3,
    why: 'A tariff pins the home price at the world price plus the duty, so imports rise. A fixed quota stops imports from rising, so the price has to climb to balance the market.',
  },
  {
    ask: 'Private saving is 2,200, the budget deficit is 500 and investment is 1,500 (billions). What are net exports?',
    replies: ['−200', '+200', '+700', '−700'],
    right: 1,
    why: 'National saving is 2,200 − 500 = 1,700. NX = S − I = 1,700 − 1,500 = +200, a surplus. Forgetting the budget deficit would give +700.',
  },
  {
    ask: 'An importer pays $8,000 to a factory, plus $600 for ocean freight and insurance. The duty is 10% of the transaction value. What is the duty?',
    replies: ['$860', '$80', '$800', '$600'],
    right: 2,
    why: 'Duty is normally charged on the transaction value, about the $8,000 price, without international freight. 10% of $8,000 is $800. Including freight would wrongly give $860.',
  },
  {
    ask: 'Which sentence best belongs at the top of a policy memo on a tariff?',
    replies: ['Experts agree this tariff is a mistake.', 'The tariff will save our industry.', 'Nobody can say what this tariff will do.', 'The tariff would cost buyers about $60 million a year and protect roughly 100 to 200 jobs.'],
    right: 3,
    why: 'A bottom line gives the effect in numbers, with a range and a soft word. The others are an appeal to authority, a flat prediction, or an empty shrug.',
  },
  {
    ask: 'Mugs made in Vietnam are loaded onto a ship in Singapore and sold in the U.S. Under which country do U.S. import statistics count them?',
    replies: ['Vietnam', 'Singapore', 'Both equally', 'Whichever has the larger port'],
    right: 0,
    why: 'U.S. import statistics are by country of origin, where a good was made, not the country it was shipped from. The mugs count as Vietnam’s.',
  },
  {
    ask: 'Before the first shipment to a new foreign buyer, which step is the seller’s job?',
    replies: ['Ask the carrier to screen the buyer', 'Search the buyer on the Consolidated Screening List', 'Wait for customs to object', 'Put a lower value on the invoice'],
    right: 1,
    why: 'The seller must make sure it is not selling to a listed party, and the Consolidated Screening List is where to look. A lower invoice value is fraud, and waiting for customs is too late.',
  },
  {
    ask: 'A shirt’s customs value is $5, the duty is 16.5% and its shelf price is $25. If the duty is passed through in full, about what share of the shelf price is the rise?',
    replies: ['16.5%', '8.25%', '0.8%', '3.3%'],
    right: 3,
    why: 'The duty is 0.165 × $5 = $0.825. Divided by the $25 shelf price, it is about 3.3%. The duty applies to customs value, not the shelf price, so it adds far less than 16.5%.',
  },
  {
    ask: 'Which check best tests a trade briefing before you share it?',
    replies: ['Recompute key numbers a second way and confirm each source, year and unit', 'Reread it once and trust it', 'Make the claims stronger so it persuades', 'Ask only people who already agree'],
    right: 0,
    why: 'Recomputing numbers a second way and checking sources, years and units catches the typos and mismatches that sink a briefing. Rereading, stronger claims and friendly readers do not.',
  },
];
