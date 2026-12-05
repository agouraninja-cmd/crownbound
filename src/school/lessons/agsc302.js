// AGSC 302 — Agricultural Policy & Programs. Professor Kekoa Alapai, the
// Hayloft in the Great Barn (stations: the demonstration table, the farm map,
// the watershed model; Leilani the extension educator). U.S. farm policy as
// it is today: what a farm bill is and funds, crop insurance and the
// commodity programs (PLC and ARC), trade, subsidies and food prices, and the
// nutrition, conservation and rural programs. Rates, prices and limits that
// change are given as practice numbers and the student is told to check the
// current ones. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agsc302-1',
    title: 'The Farm Bill: what it is and what it funds',
    minutes: 12,
    goals: [
      'Say what a farm bill is and who writes it',
      'Name the main titles and what each one does',
      'Explain why nutrition is the biggest share of the money',
    ],
    steps: [
      {
        say: 'Welcome back to the Hayloft. AGSC 302 is about how government shapes farming. I watched this law up close as an extension agent.',
        board: {
          title: 'AGSC 302 · Lesson 1: The Farm Bill',
          lines: [
            'What a farm bill is, and who writes it',
            'The titles and what they fund',
            'Mandatory versus annual spending',
            'Why nutrition is the largest piece',
          ],
        },
      },
      { say: 'Here’s a surprise to start. The same law pays for crop insurance, soil conservation, rural broadband and food assistance for families in cities.' },
      {
        say: 'That law is the farm bill. It’s a large, multi-year package passed by Congress, usually meant to be renewed about every five years.',
        board: {
          title: 'The farm bill',
          lines: [
            'One big federal law covering food and farm programs',
            'Meant to be renewed about every five years',
            'Written by the House and Senate Agriculture Committees',
            'Signed by the President; run by USDA',
          ],
        },
      },
      { say: 'Why one bundle? Farm states don’t have enough votes alone. Nutrition programs bring in members from cities. Each side votes for the other’s part.' },
      { say: 'The last full farm bill I know of is the 2018 law. Congress has extended and changed parts of it since. Check congress.gov for where it stands.' },
      {
        say: 'A farm bill is organized into titles. In the 2018 law there were twelve. These are the ones you’ll meet most.',
        board: {
          title: 'The main titles',
          lines: [
            'Commodities: price and income support (Title I)',
            'Conservation: paying for soil and water practices (II)',
            'Nutrition: SNAP and food aid (IV)',
            'Credit and Rural Development: loans, grants, broadband',
            'Crop Insurance (XI), plus Trade, Research, Forestry…',
          ],
        },
      },
      { say: 'Most farm bill money is mandatory spending. The formulas are written in the law, so payments flow without a new vote each year.' },
      { say: 'Some other items need discretionary spending: money Congress must appropriate every year, such as many research grants and USDA staff.' },
      {
        check: {
          ask: 'A program’s payment rules are written into the farm bill, and anyone who qualifies is paid. What kind of spending is it?',
          replies: ['Mandatory spending', 'Discretionary spending voted on each year', 'A tax cut'],
          right: 0,
          why: 'Mandatory spending follows rules in the law. If more people qualify, the cost goes up with no new vote. Discretionary money is set each year.',
        },
      },
      { say: 'The Congressional Budget Office, CBO, scores a bill’s cost over ten years. It depends on prices: when crop prices fall, commodity payments rise.' },
      {
        say: 'Now the biggest surprise. In recent farm bills, three-quarters or more of the spending has gone to the nutrition title, mostly SNAP.',
        board: {
          title: 'Where the money goes (rough picture)',
          lines: [
            'Nutrition (mostly SNAP): three-quarters or more',
            'Crop insurance: a large share of the rest',
            'Commodities and conservation: smaller pieces',
            'Shares move with prices and rules; check the latest CBO score',
          ],
        },
      },
      { say: 'Why so big? SNAP pays anyone who qualifies, and it helps tens of millions of people a month. Farm programs reach far fewer people.' },
      {
        lab: {
          title: 'Filing programs under their titles',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has cards, each a real program. Your job is to file each under the right title.',
          steps: [
            {
              do: 'Pick up the first card: SNAP',
              ask: 'Where does SNAP, the food assistance program, belong?',
              replies: ['Nutrition title', 'Crop insurance title', 'Trade title'],
              right: 0,
              why: 'SNAP is the largest program in the Nutrition title. That’s why the farm bill is so big. Most of its money feeds families, not farms.',
            },
            {
              do: 'Pick up the second card: CRP',
              ask: 'The Conservation Reserve Program pays farmers to keep fragile land in grass or trees. Which title?',
              replies: ['Commodities', 'Conservation', 'Credit'],
              right: 1,
              why: 'CRP is a conservation program: land is taken out of crop production for a set number of years in return for an annual rental payment.',
            },
            {
              do: 'Pick up the third card: farm loans',
              ask: 'Government-backed loans for a young farmer buying her first land. Which title?',
              replies: ['Credit', 'Research', 'Forestry'],
              right: 0,
              why: 'The Credit title funds farm loans through the USDA Farm Service Agency, including programs for beginning farmers.',
            },
            {
              do: 'Pick up the fourth card: broadband',
              see: 'It says: loans and grants for high-speed internet in small towns. Leilani places it under Rural Development. “Not every farm bill dollar goes to a field,” she says.',
            },
            {
              do: 'Read the last card: school lunch',
              ask: 'The National School Lunch Program has its own law, not the farm bill. Which side of the table is it on?',
              replies: ['Farm bill', 'Not in the farm bill'],
              right: 1,
              why: 'School meals, and WIC, are part of the child nutrition laws, which Congress renews separately. They’re USDA programs but not in the farm bill.',
            },
          ],
          record: 'In your own words: why do you think nutrition and farm programs are in the same bill?',
          after: 'Now you’ll never be fooled by “it’s just a farm law.” It’s mostly a food law.',
        },
      },
      { say: 'The path of a farm bill: committees write it, both chambers pass versions, the two are reconciled, the President signs, then USDA writes the rules.' },
      { say: 'And it isn’t the only way programs change. In 2025, for example, Congress changed several farm programs in a budget law, not a stand-alone farm bill.' },
      {
        check: {
          ask: 'Which pair best describes who writes a farm bill and who runs its programs?',
          replies: ['USDA writes it, Congress runs it', 'The agriculture committees write it, USDA runs it', 'The Supreme Court writes it, states run it'],
          right: 1,
          why: 'Congress, through the House and Senate Agriculture Committees, writes the law. USDA agencies then carry it out and write the detailed rules.',
        },
      },
      {
        solve: {
          title: 'What is left for everything else?',
          prompt: 'For practice: a five-year farm bill is projected to cost $400 billion. Nutrition is $300 billion, conservation $30 billion and crop insurance $40 billion. What percent of the total is left for all other titles?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Add the three named amounts: 300 + 30 + 40.',
            'That is $370 billion. What remains of the $400 billion?',
            'Remaining $30 billion ÷ $400 billion = 0.075.',
          ],
          solution: '300 + 30 + 40 = $370 billion. $400 − $370 = $30 billion left. $30 ÷ $400 = 0.075 = 7.5 percent. (Practice numbers: check the latest CBO score for real shares.)',
        },
      },
      {
        explain: {
          ask: 'A friend says, “The farm bill is just money for farmers.” How would you answer?',
          look: ['nutrition', 'SNAP', 'titles', 'conservation', 'insurance'],
          model: 'It’s a package of many programs. Most of the money goes to nutrition, mostly SNAP. The rest funds crop insurance, price and income support, conservation, loans and rural development. Farmers get some of it, not most of it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the two safety nets farmers lean on most, crop insurance and the commodity programs.' },
    ],
    recap: [
      'A farm bill is a multi-year federal package covering commodities, conservation, nutrition, credit, rural development, crop insurance and more.',
      'Most of its spending is mandatory: formulas in the law, not a yearly vote. Nutrition, mostly SNAP, has been three-quarters or more of it.',
      'Programs also change through other laws, and some USDA programs, like school meals, are not in the farm bill at all.',
    ],
    words: [
      { term: 'farm bill', means: 'a multi-year federal law covering farm, food, conservation and rural programs' },
      { term: 'title', means: 'one section of a farm bill, covering one area such as conservation' },
      { term: 'mandatory spending', means: 'spending set by formulas in law, paid without a yearly vote' },
      { term: 'discretionary spending', means: 'money Congress must appropriate each year' },
      { term: 'CBO', means: 'Congressional Budget Office: scores what a bill will cost' },
      { term: 'SNAP', means: 'Supplemental Nutrition Assistance Program: monthly food benefits for low-income households' },
    ],
    homework: {
      deed: 'Look up the current status of the farm bill',
      how: 'Search congress.gov or the USDA website for “farm bill” and find the most recent version of it, or the extension now in effect. Write three lines: what is in force now, which titles it covers and whether a new bill is being debated.',
      link: 'https://www.usda.gov/farming-and-ranching/farm-bill',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agsc302-2',
    title: 'Crop insurance and commodity programs',
    minutes: 14,
    goals: [
      'Work out a crop insurance payment under yield and revenue plans',
      'Explain how PLC and ARC pay when prices or revenue fall',
      'Say how the two protections differ',
    ],
    steps: [
      {
        say: 'Farming is a bet placed in spring and settled in fall. Today, the two main safety nets: crop insurance, and the commodity programs, PLC and ARC.',
        board: {
          title: 'Lesson 2: Two Safety Nets',
          lines: [
            'Crop insurance: protects THIS year’s crop on THIS farm',
            'PLC and ARC: pay on a farm’s base acres, by price or revenue',
            'Worked numbers for both',
          ],
        },
      },
      { say: 'Crop insurance is sold by private companies. USDA’s Risk Management Agency sets the rules, and the government pays part of the farmer’s premium.' },
      { say: 'It covers losses from natural causes like drought, hail, flood and freeze. It doesn’t cover poor management. And the farmer picks how much to protect.' },
      {
        say: 'Two ideas set the guarantee. APH, the farm’s average yield over past years, and the coverage level, a percentage of it, like 70 to 85 percent.',
        board: {
          title: 'Building the guarantee',
          lines: [
            'APH: the farm’s average past yield (say 180 bu/acre)',
            'Coverage level: a percent of it (say 80%)',
            'Bushels guaranteed = 180 × 0.80 = 144 bu/acre',
            'The other 20% is the deductible the farmer absorbs',
          ],
        },
      },
      { say: 'Two kinds of plan. Yield protection pays for lost bushels at the spring price. Revenue protection also guards against a price drop.' },
      {
        say: 'For corn and soybeans, the projected price comes from February’s futures market, the harvest price from October’s. Revenue protection uses the higher.',
        board: {
          title: 'Revenue protection (RP), per acre',
          lines: [
            'Guarantee = APH × coverage × HIGHER of projected, harvest',
            'Revenue to count = actual yield × harvest price',
            'Payment (indemnity) = guarantee − revenue to count, if positive',
            'Yield protection: (guaranteed bu − actual bu) × projected',
          ],
        },
      },
      {
        say: 'Worked example, price drop. APH 180, 80 percent, projected $4.60, harvest $3.80, actual yield 150. Guarantee: 144 × $4.60 = $662.40.',
        board: {
          title: 'Worked: RP, price falls',
          lines: [
            'Guarantee: 144 bu × $4.60 = $662.40',
            'Revenue to count: 150 × $3.80 = $570.00',
            'Payment: $662.40 − $570.00 = $92.40 an acre',
            'Yield protection would pay $0: 150 bu beats 144 bu',
          ],
        },
      },
      { say: 'See the difference? Yield was above the 144-bushel guarantee, so yield protection pays nothing. Revenue protection paid because the price fell.' },
      { say: 'Farmers choose a coverage level, and the premium goes up with it. The government pays a bigger share of the premium at lower coverage levels.' },
      { say: 'Insurance is a business decision. Higher coverage costs more but leaves a smaller deductible. Lenders often ask for it before lending.' },
      {
        check: {
          ask: 'APH 200, coverage 75%, actual yield 160, no price change. Does yield protection pay?',
          replies: ['No — 160 is above the 150-bushel guarantee', 'Yes — 160 is less than the APH', 'Yes — it always pays something'],
          right: 0,
          why: 'Guarantee = 200 × 0.75 = 150 bushels. The farm made 160, above that, so there is no loss to pay. The deductible absorbs a shortfall up to 25%.',
        },
      },
      {
        solve: {
          title: 'A drought year under revenue protection',
          prompt: 'APH is 180 bu/acre, coverage 80%, projected price $4.60. Drought: actual yield 100 bu and harvest price $5.60. Revenue protection uses the higher price. What is the payment an acre?',
          answer: 246.4,
          tolerance: 0.5,
          unit: 'dollars an acre',
          accept: ['$246.40', '246.40'],
          hints: [
            'Guaranteed bushels: 180 × 0.80 = 144.',
            'Harvest price $5.60 is higher than $4.60, so use it: 144 × 5.60 = $806.40.',
            'Revenue to count: 100 × 5.60 = $560. Subtract.',
          ],
          solution: 'Guarantee: 144 × $5.60 = $806.40 (higher price). Revenue to count: 100 × $5.60 = $560.00. Payment: $806.40 − $560.00 = $246.40 an acre.',
          after: 'The higher harvest price lets him buy back lost bushels at today’s price. That’s why many farmers choose revenue protection.',
        },
      },
      {
        say: 'Now the commodity programs. They’re different: payments are tied to base acres, an old acreage history, not to what’s planted or harvested this year.',
        board: {
          title: 'PLC and ARC',
          lines: [
            'PLC pays: national average price below a reference price',
            'ARC-CO pays: county revenue below a set share of a benchmark',
            'Paid on base acres, not this year’s crop; limits apply',
            'The farmer elects one per crop; check the rates each year',
          ],
        },
      },
      { say: 'ARC-CO uses county revenue: county yield times national price. It pays when that falls below a set share, 86 to 90 percent, of a recent benchmark.' },
      {
        say: 'PLC’s formula: reference price minus the market year average price, times the PLC yield, times 85 percent of base acres.',
        board: {
          title: 'PLC payment',
          lines: [
            'Rate = reference price − higher of (average price, loan rate)',
            'Payment = rate × PLC yield × 85% of base acres',
            'Example: reference $4.00, average price $3.60 → rate $0.40',
            'Law may raise the “effective” reference price; check each year',
          ],
        },
      },
      {
        lab: {
          title: 'Hail on a hundred acres',
          at: 0,
          intro: 'Come to the demonstration table. Leilani set out a jar for each protection. A hailstorm just hit a farm. Who pays what?',
          steps: [
            {
              do: 'Count what hail took',
              see: 'The farm guaranteed 144 bushels an acre but harvested only 90. The price barely moved. Leilani lifts the lid of the insurance jar.',
            },
            {
              do: 'Check the insurance jar',
              ask: 'Does crop insurance pay?',
              replies: ['Yes — yield fell below the guarantee', 'No — insurance only covers price', 'No — hail is excluded'],
              right: 0,
              why: 'Hail is a covered natural cause, and 90 is below 144. The 54-bushel shortfall is paid, at about the spring price.',
            },
            {
              do: 'Check the PLC jar',
              ask: 'The national price stayed above the reference price. Does PLC pay?',
              replies: ['Yes — the farm lost its crop', 'No — PLC pays on price, not this farm’s yield', 'Yes — always'],
              right: 1,
              why: 'PLC looks at the national average price, not your fields. With prices above the reference price, the rate is zero.',
            },
            {
              do: 'Compare the jars',
              see: 'Insurance pays for what happened on this farm. PLC pays for what happened to the national price. Leilani nods. “Different tools for different risks.”',
            },
          ],
          record: 'In your own words: how do crop insurance and PLC differ?',
          after: 'One protects this year’s crop. The other pays out when national prices drop, whatever you grew.',
        },
      },
      {
        solve: {
          title: 'A PLC payment',
          prompt: 'For practice: reference price $4.00, market year average price $3.60, PLC yield 140 bu/acre, 200 base acres. PLC pays on 85% of base acres. What is the total PLC payment?',
          answer: 9520,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$9,520', '9520'],
          hints: [
            'Rate: $4.00 − $3.60 = $0.40 a bushel.',
            'Per base acre: 0.40 × 140 = $56.',
            'Paid acres: 0.85 × 200 = 170. Multiply 170 × $56.',
          ],
          solution: 'Rate: $0.40. Per base acre: $0.40 × 140 = $56. Paid acres: 0.85 × 200 = 170. Payment: 170 × $56 = $9,520. (Practice numbers; the real reference prices and limits are in the current law.)',
        },
      },
      {
        check: {
          ask: 'A farm’s base acres are corn base, but this year the farmer planted soybeans on them. Can PLC for corn still pay on those base acres?',
          replies: ['No — he didn’t plant corn', 'Yes — payments follow base acres, not planting', 'Only if he plants corn next year'],
          right: 1,
          why: 'Base acres are an old record, decoupled from today’s planting. Payment depends on the election and the price, not on what grew.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one risk crop insurance covers and one risk PLC or ARC covers, for a farm you know.',
          example: 'Insurance: a hailstorm. PLC: a drop in the national corn price.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what these programs do to trade and food prices, and why people argue about them.' },
    ],
    recap: [
      'Crop insurance guarantees a share of the farm’s average yield or revenue. It pays when this year’s result on this farm falls short.',
      'Revenue protection sets its guarantee at the higher of projected and harvest price; yield protection values lost bushels at the projected price.',
      'PLC and ARC pay on base acres when national prices or county revenue fall short, whatever is planted.',
    ],
    words: [
      { term: 'APH', means: 'actual production history: a farm’s average yield over past years, the base of its insurance' },
      { term: 'coverage level', means: 'the share of the APH or revenue a farmer chooses to insure, such as 80%' },
      { term: 'indemnity', means: 'the payment an insurer makes for a covered loss' },
      { term: 'projected price', means: 'the spring price used to set the insurance guarantee' },
      { term: 'base acres', means: 'a farm’s historic crop acres on which commodity program payments are made' },
      { term: 'reference price', means: 'the price in law below which PLC begins to pay' },
    ],
    homework: {
      deed: 'Run a crop insurance payment for a year of your choice',
      how: 'Pick a crop. Look up its current projected price on the USDA Risk Management Agency site and invent an APH and coverage level. Work out the guarantee, then the payment for one bad-yield year, as we did in class. Show each step.',
      link: 'https://www.rma.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agsc302-3',
    title: 'Trade, subsidies and food prices',
    minutes: 13,
    goals: [
      'Explain how a tariff works and who pays it',
      'Give the main arguments for and against farm subsidies',
      'Say how a farm price change reaches the grocery store price',
    ],
    steps: [
      {
        say: 'Farm policy doesn’t stop at the border. Much of U.S. soybeans and wheat is sold abroad. Today: trade, subsidies, and your grocery bill.',
        board: {
          title: 'Lesson 3: Trade, Subsidies and Food Prices',
          lines: [
            'Tariffs and trade conflicts',
            'Subsidies: the case for and against',
            'From farm price to grocery price',
          ],
        },
      },
      { say: 'Start with the tariff: a tax on a good as it crosses a border. The importer pays it to the importing country’s government.' },
      {
        say: 'Say a country puts a 25 percent tariff on imported soybeans. A buyer paying $10 a bushel now pays $12.50 at the border.',
        board: {
          title: 'A tariff, worked',
          lines: [
            'Soybeans $10.00 a bushel, tariff 25%',
            'Tariff: 0.25 × $10.00 = $2.50',
            'The buyer’s cost at the border: $12.50',
            'Buyers look elsewhere, or the seller cuts the price',
          ],
        },
      },
      { say: 'What happens next? The buyer wants cheaper beans from another country, or the seller lowers its price to keep the sale. Often some of both.' },
      { say: 'Tariffs are a tool of trade policy. They can protect a home industry, raise revenue or put pressure on another country. Each use has costs.' },
      { say: 'That’s why trade fights hit farmers. In 2018, retaliation cut U.S. soybean sales to one big buyer, and the government paid farmers aid.' },
      {
        check: {
          ask: 'A big foreign buyer stops buying U.S. soybeans. What is the likely first effect on the U.S. farm price?',
          replies: ['It rises', 'It falls, because there is more supply at home', 'It doesn’t change'],
          right: 1,
          why: 'Beans that were exported now have to be sold at home or stored. More supply for the same demand pushes the price down.',
        },
      },
      {
        lab: {
          title: 'The grain bin and the trade door',
          at: 0,
          intro: 'Come to the demonstration table. Leilani set up a bin of grain tokens and a door marked “export.” Let’s see what happens when the door closes.',
          steps: [
            {
              do: 'Count the bin',
              see: 'The bin holds 100 tokens. Sixty go through the home door, 40 through the export door. The price on the board reads $10.',
            },
            {
              do: 'Close the export door',
              see: 'Now 40 tokens have nowhere to go. Leilani slides the price card down: $8.50. “Same crop. Fewer buyers. Lower price.”',
            },
            {
              do: 'Predict the farmer’s income',
              ask: 'Farmers sell the same amount at a lower price. Their income from the crop…',
              replies: ['Falls', 'Rises', 'Doesn’t change'],
              right: 0,
              why: 'The same quantity at a lower price means less revenue. That’s why a lost export market can hurt even a good crop.',
            },
            {
              do: 'Ask who else is affected',
              see: 'Leilani points: “Grain buyers at home may be pleased by a lower price. Farmers, and rural towns that live on farm income, are not.”',
            },
          ],
          record: 'In your own words: why can closing an export market lower prices at home?',
          after: 'Trade policy changes who the buyers are. And buyers set prices.',
        },
      },
      {
        say: 'Subsidies. A subsidy is government money that supports an activity. For farms it takes many forms: payments, insurance premium support, loans.',
        board: {
          title: 'Arguments about farm subsidies',
          lines: [
            'For: stabilize income, keep a secure food supply,',
            '   support rural towns, offset other countries’ support',
            'Against: cost taxpayers, favor large farms,',
            '   raise land prices and rents, anger trade partners',
          ],
        },
      },
      { say: 'If a subsidy goes with the land, part of it is capitalized: bid into land prices and rents. The benefit leaks to landowners, not just farmers.' },
      { say: 'Trade rules limit this. In the World Trade Organization, countries agreed to cap trade-distorting support, which can flood world markets with surplus.' },
      { say: 'Every program has winners and losers. Sugar is an example: U.S. policy keeps its price above the world price. Growers gain, buyers pay more.' },
      {
        check: {
          ask: 'Which is an argument AGAINST farm subsidies?',
          replies: [
            'They help keep a steady food supply',
            'Part of the benefit gets bid into land prices and rents',
            'They protect rural towns',
          ],
          right: 1,
          why: 'Land prices rise to capture the payments, so landowners may gain more than farmers. The other two are arguments in favor.',
        },
      },
      {
        say: 'Now the grocery store. When corn or wheat costs more, how much does a loaf of bread or a box of cereal rise? Less than you’d think.',
        board: {
          title: 'Farm price to shelf price',
          lines: [
            'Farm ingredients are a small part of the shelf price',
            'Labor, processing, packaging, transport and profit are most',
            'Bread: a bushel of wheat makes about 42 lb flour',
            'A loaf uses about 0.7 lb flour (rounded numbers)',
          ],
        },
      },
      {
        solve: {
          title: 'A wheat price rise reaches the loaf',
          prompt: 'Wheat rises $1.00 a bushel. A bushel makes about 42 lb of flour, and a loaf uses about 0.7 lb of flour. By about how many cents does the wheat in one loaf cost more? (Rounded practice numbers.)',
          answer: 1.7,
          tolerance: 0.1,
          unit: 'cents per loaf',
          hints: [
            'Find the share of a bushel one loaf uses: 0.7 ÷ 42.',
            '0.7 ÷ 42 = 0.0167 of a bushel.',
            'Times $1.00 is about $0.0167. Convert to cents.',
          ],
          solution: '0.7 lb ÷ 42 lb = 1/60 of a bushel. 1/60 × $1.00 = $0.0167, about 1.7 cents a loaf. Bread rises more than that only if other costs do.',
          after: 'Under two cents. Most of what you pay for a loaf is not wheat.',
        },
      },
      {
        explain: {
          ask: 'In two or three sentences, explain who might gain and who might lose when a country puts a tariff on U.S. soybeans.',
          look: ['buyers', 'farmers', 'price', 'supply', 'aid'],
          model: 'Soybean farmers lose a buyer, so supply at home grows and prices fall. Foreign buyers pay more or switch suppliers. Home processors may get cheaper beans. Governments sometimes pay farmers aid to offset the loss.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the rest of the farm bill, nutrition, conservation and rural programs, and how to match a program to a real situation.' },
    ],
    recap: [
      'A tariff is a tax on imports, paid by the importer. It raises the buyer’s cost, so buyers switch or sellers cut prices.',
      'Closing an export market means more supply at home and lower prices, which hurts farmers and rural towns.',
      'Subsidies are argued: stability and food security versus cost, large-farm benefits and higher land prices. Farm prices move grocery prices little.',
    ],
    words: [
      { term: 'tariff', means: 'a tax on goods crossing a border, paid by the importer' },
      { term: 'subsidy', means: 'government money supporting an activity, such as farming' },
      { term: 'retaliation', means: 'a country answering a tariff with a tariff of its own' },
      { term: 'export market', means: 'buyers in other countries for a nation’s goods' },
      { term: 'World Trade Organization', means: 'the international body whose rules limit trade-distorting support' },
      { term: 'capitalized', means: 'built into the price of land, as a subsidy tied to land is' },
    ],
    homework: {
      deed: 'Trace one farm commodity’s trade story',
      how: 'Pick soybeans, corn, wheat or beef. Look up where U.S. exports go and what share of the crop is exported (USDA’s Foreign Agricultural Service or ERS). Write five lines: the top two buyers, the share exported and one way a trade dispute could hurt a farmer.',
      link: 'https://www.fas.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agsc302-4',
    title: 'Nutrition, conservation and rural programs',
    minutes: 14,
    goals: [
      'Work out a SNAP benefit and an EQIP cost-share',
      'Tell the main conservation programs apart',
      'Match a program to a real farm or family situation',
    ],
    steps: [
      {
        say: 'We’ve covered safety nets and trade. The last lesson is the rest of the bill: feeding families, protecting land and water, keeping rural places alive.',
        board: {
          title: 'Lesson 4: Nutrition, Conservation, Rural',
          lines: [
            'SNAP and the other food programs',
            'CRP, EQIP, CSP: paying for conservation',
            'Credit and rural development',
            'Matching a program to a situation',
          ],
        },
      },
      { say: 'Start with SNAP. States run it; the federal government has paid all benefits, though a 2025 law will make some states share. Benefits come on a card.' },
      {
        say: 'The benefit has a simple idea: a household is expected to spend about 30 percent of its net income on food. SNAP covers the rest, up to a maximum.',
        board: {
          title: 'SNAP benefit (simple form)',
          lines: [
            'Benefit = maximum allotment − 30% of net monthly income',
            'The maximum depends on household size, set each year',
            'Eligibility rules and amounts change: check your state',
            'Practice: max $700, net income $600 → 700 − 180 = $520',
          ],
        },
      },
      { say: 'Other food programs sit elsewhere. School meals and WIC have their own laws. TEFAP, which gives commodity foods to food banks, is in the farm bill.' },
      {
        check: {
          ask: 'For practice: a household of three has a maximum SNAP allotment of $600 and net income of $500 a month. Using the simple formula, the benefit is…',
          replies: ['$450', '$150', '$600', '$100'],
          right: 0,
          why: '30% of $500 is $150. $600 − $150 = $450. A household with no income would get the full maximum.',
        },
      },
      {
        say: 'Now conservation. Three programs do most of the work. They differ in what they pay for and for how long.',
        board: {
          title: 'Three conservation programs',
          lines: [
            'CRP: yearly rent to keep fragile land in cover, 10–15 years',
            'EQIP: shares the cost of a practice (buffer, waterway…)',
            'CSP: pays for good stewardship across the whole farm',
            'Easements: a long-term or permanent deal to protect land',
          ],
        },
      },
      { say: 'EQIP, run by NRCS, pays part of what a practice costs. It is often up to 75 percent, and more for some beginning farmers.' },
      { say: 'Conservation compliance ties it together: farm highly erodible land without a plan, or drain a wetland, and you can lose most USDA farm benefits.' },
      {
        lab: {
          title: 'Matching programs on the farm map',
          at: 1,
          intro: 'Come to the farm map. Leilani marked three trouble spots on a farm. Pick the program that fits each.',
          steps: [
            {
              do: 'Look at the steep, eroding field',
              ask: 'A farmer wants to retire a steep field that keeps washing, in return for steady annual rent. Which program?',
              replies: ['CRP', 'SNAP', 'PLC'],
              right: 0,
              why: 'CRP takes fragile land out of crops for 10–15 years and pays rent. It fits when a field is better kept in grass than farmed.',
            },
            {
              do: 'Look at the creek bank',
              ask: 'A farmer who wants to build a fence and a planted strip along the creek asks who can share the cost. Which program?',
              replies: ['EQIP', 'WIC', 'Crop insurance'],
              right: 0,
              why: 'EQIP shares the cost of practices like fencing and buffers. The farmer applies through the local NRCS office.',
            },
            {
              do: 'Look at the whole operation',
              ask: 'A farm already has cover crops, good rotations and buffers and wants to be paid for keeping and improving them. Which program?',
              replies: ['CSP', 'FSA beginning farmer loan', 'Broadband loan'],
              right: 0,
              why: 'CSP rewards stewardship already in place and adds new practices across the whole operation.',
            },
            {
              do: 'Look at the new farmer’s plan',
              ask: 'A first-time farmer needs a small loan to buy seed and equipment. Which program fits best?',
              replies: ['CRP', 'An FSA farm loan (a microloan, if small)', 'TEFAP'],
              right: 1,
              why: 'FSA lends to beginning farmers. A microloan, up to $50,000, has simpler paperwork. Check the current limit.',
            },
            {
              do: 'Tell Leilani what you found',
              see: 'You say: “Different programs for different jobs.” Leilani laughs. “I’ve said that to a hundred farmers. The hard part is the paperwork and the match.”',
            },
          ],
          record: 'In your own words: one farm situation and the program you would try first.',
          after: 'In real life, the first call is the county USDA office or your extension agent. They’ll help you find the match.',
        },
      },
      {
        solve: {
          title: 'An EQIP cost-share',
          prompt: 'A grass waterway costs $8,000 to build. EQIP will pay up to 75% of the cost. How much does the farmer pay?',
          answer: 2000,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$2,000', '2000'],
          hints: [
            'EQIP pays 75%. The farmer pays the rest. What percent is that?',
            'The farmer’s share is 25%.',
            '0.25 × $8,000.',
          ],
          solution: 'EQIP pays 0.75 × $8,000 = $6,000. The farmer pays the other 25%: 0.25 × $8,000 = $2,000. (Rates vary; some farmers qualify for more.)',
        },
      },
      {
        say: 'Last piece: rural development. USDA Rural Development lends and grants money for water, housing, broadband and small business in rural towns.',
        board: {
          title: 'Why the rural programs matter',
          lines: [
            'Farms need roads, water, broadband, schools, clinics',
            'USDA Rural Development: loans and grants for them',
            'Farm Service Agency: farm loans, including beginners',
            'Extension: research and advice (authorized in Title VII)',
          ],
        },
      },
      { say: 'It all fits together. A town with good internet and clean water keeps its young farmers. A farm with soil protected keeps producing.' },
      { say: 'Most of these programs share a pattern: you apply, a local office checks your situation, and money follows if you qualify. Deadlines matter.' },
      { say: 'The best first move is a call. Your county USDA service center, or your extension agent, can tell you what is open this year and what you need.' },
      {
        check: {
          ask: 'A rural town of 900 needs money to replace its failing water pipes. Which part of USDA lends and grants for that?',
          replies: ['Rural Development', 'Risk Management Agency', 'SNAP office'],
          right: 0,
          why: 'USDA Rural Development funds water and waste systems. RMA handles crop insurance, and SNAP is food assistance.',
        },
      },
      {
        explain: {
          ask: 'Pick a farm or family situation you know. Which farm bill program might help, and why?',
          look: ['program', 'because', 'apply', 'cost'],
          model: 'A good answer names one program, why it fits (for example, EQIP for a fence that protects a creek), and who to ask first, such as the county USDA service center.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s farm policy: not one program but a toolbox. Knowing which tool fits the job is the skill. Citizens and farmers alike can learn it.' },
    ],
    recap: [
      'SNAP pays the gap between a maximum for the household size and about 30 percent of its net income.',
      'CRP rents fragile land for cover, EQIP shares the cost of a practice, CSP pays for stewardship across the farm.',
      'FSA lends to farmers, including beginners, and Rural Development helps rural towns with water, housing and broadband.',
    ],
    words: [
      { term: 'CRP', means: 'Conservation Reserve Program: yearly rent for keeping fragile land in grass or trees' },
      { term: 'EQIP', means: 'Environmental Quality Incentives Program: shares the cost of conservation practices' },
      { term: 'CSP', means: 'Conservation Stewardship Program: pays for stewardship across the whole operation' },
      { term: 'cost-share', means: 'the program pays part of a cost and the farmer pays the rest' },
      { term: 'NRCS', means: 'Natural Resources Conservation Service: the USDA agency that runs most conservation programs' },
      { term: 'FSA', means: 'Farm Service Agency: the USDA agency that makes farm loans and runs commodity payments' },
    ],
    homework: {
      deed: 'Find your county’s USDA service center and one program that fits',
      how: 'Search “USDA service center locator” and find the office for your county or a farming county you know. Read the NRCS or FSA page for it and write three lines: the office’s address, one program available there, and who it helps.',
      link: 'https://www.farmers.gov/working-with-us/service-center-locator',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which best describes the farm bill?',
    replies: [
      'A multi-year package covering commodities, conservation, nutrition, credit, insurance and more',
      'A yearly budget for farm machinery',
      'A treaty on farm trade',
      'A state law on land use',
    ],
    right: 0,
    why: 'It is a large federal law renewed about every five years, with titles for many programs. Most of its money goes to nutrition.',
  },
  {
    ask: 'Which program is part of the farm bill’s Nutrition title?',
    replies: [
      'The National School Lunch Program',
      'SNAP',
      'WIC',
      'Medicare',
    ],
    right: 1,
    why: 'SNAP is the largest part of the Nutrition title. School lunch and WIC are USDA programs with their own laws.',
  },
  {
    ask: 'APH 150 bu/acre, coverage 70%, actual yield 90, projected price $5. Under YIELD protection, the payment an acre is…',
    replies: [
      '$300',
      '$0',
      '$75',
      '$225',
    ],
    right: 2,
    why: 'Guarantee: 150 × 0.70 = 105 bu. Shortfall: 105 − 90 = 15 bu. At the projected price: 15 × $5 = $75.',
  },
  {
    ask: 'In a year when the harvest price is HIGHER than the projected price, the revenue protection guarantee is based on…',
    replies: [
      'The projected price',
      'The average of the two',
      'The farmer’s own estimate',
      'The higher harvest price',
    ],
    right: 3,
    why: 'Revenue protection uses the higher of the two prices, so a farmer short on bushels can still cover them at the higher price.',
  },
  {
    ask: 'A farmer’s fields were drowned by flood, but the national corn price stayed above the reference price. What pays?',
    replies: [
      'PLC',
      'Both, in full',
      'Crop insurance, if the farmer has coverage',
      'Neither can pay',
    ],
    right: 2,
    why: 'Insurance covers losses on this farm from natural causes. PLC pays only when the national price falls below the reference price.',
  },
  {
    ask: 'A reference price is $4.00 and the market year average is $3.70. PLC yield is 100, base 100 acres, paid on 85% of base. The payment is about…',
    replies: [
      '$2,550',
      '$3,000',
      '$4,000',
      '$850',
    ],
    right: 0,
    why: 'Rate: $0.30. $0.30 × 100 bu = $30 per base acre. Paid acres: 85. $30 × 85 = $2,550.',
  },
  {
    ask: 'A country puts a 20% tariff on imported soybeans priced at $10 a bushel. The tariff added to the buyer’s cost is…',
    replies: [
      '$1.00',
      '$20.00',
      '$0.20',
      '$2.00',
    ],
    right: 3,
    why: '20% of $10 is $2.00 a bushel, collected from the importer. Buyers may then shop elsewhere.',
  },
  {
    ask: 'Which is a common argument against farm subsidies?',
    replies: [
      'They keep rural towns alive',
      'Part of the benefit goes into higher land prices and rents',
      'They help keep the food supply steady',
      'They offset other countries’ support',
    ],
    right: 1,
    why: 'When payments follow the land, they get bid into land values, so landowners may gain more than farmers. The others are arguments in favor.',
  },
  {
    ask: 'In a practice case, a household’s maximum SNAP allotment is $500 and its net monthly income is $400. With the simple formula, the benefit is…',
    replies: [
      '$380',
      '$100',
      '$500',
      '$120',
    ],
    right: 0,
    why: '30% of $400 is $120. $500 − $120 = $380.',
  },
  {
    ask: 'A farmer wants to be paid yearly rent to keep a steep, eroding field in grass for 10 years. Which program fits?',
    replies: [
      'PLC',
      'A crop insurance revenue plan',
      'CRP',
      'EQIP, for a single fence',
    ],
    right: 2,
    why: 'CRP pays yearly rent, under 10–15 year contracts, to keep fragile land in cover.',
  },
];
