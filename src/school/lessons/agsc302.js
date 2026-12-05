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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agsc302-5',
    title: 'Practice: crop insurance through a whole season',
    minutes: 13,
    goals: [
      'Work a revenue protection payment when the price rises and when it falls',
      'Compare revenue protection with and without the harvest price',
      'Catch the four mistakes people make most with these sums',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You learned the crop insurance formulas in lesson 2. Today you run them on harder cases until they feel easy.',
        board: {
          title: 'Lesson 5: Crop Insurance, Practiced',
          lines: [
            'One worked case, one you do, one on your own',
            'Revenue protection with and without the harvest price',
            'The mistakes that cost real money',
          ],
        },
      },
      { say: 'A quick reminder, no re-teaching. Guaranteed bushels are APH times coverage. Revenue protection prices them at the higher of two prices.' },
      {
        say: 'Worked case: soybeans. APH 50 bushels, 75 percent coverage, projected price $11.00, harvest price $12.50. A dry August: actual yield 30.',
        board: {
          title: 'Worked: soybeans, the price rises',
          lines: [
            'Guaranteed bushels: 50 × 0.75 = 37.5',
            'RP guarantee: 37.5 × $12.50 (the higher) = $468.75',
            'Revenue to count: 30 × $12.50 = $375.00',
            'RP pays $93.75 an acre',
            'Yield protection: 7.5 bu × $11.00 = $82.50',
          ],
        },
      },
      { say: 'Why does revenue protection pay more here? He lost 7.5 bushels, and to replace them today they cost $12.50, not the spring’s $11.00.' },
      { say: 'That matters most for a farmer who sold grain ahead in spring. If drought cuts his crop, he must buy bushels back at the higher price to deliver.' },
      {
        check: {
          ask: 'Projected price $4.50, harvest price $4.10, revenue protection. Which price sets the dollar guarantee?',
          replies: ['$4.50, the higher of the two', '$4.10, the harvest price always', 'The average, $4.30'],
          right: 0,
          why: 'Revenue protection uses the higher of projected and harvest price for the guarantee. Here that is the spring price, $4.50.',
        },
      },
      {
        solve: {
          title: 'You do one: corn, the price falls',
          prompt: 'Corn: APH 170 bu/acre, 85% coverage, projected $4.50, harvest $4.10. Actual yield 140. Under revenue protection, what is the payment an acre?',
          answer: 76.25,
          tolerance: 0.05,
          unit: 'dollars an acre',
          accept: ['$76.25'],
          hints: [
            'Guaranteed bushels: 170 × 0.85 = 144.5.',
            'Guarantee: 144.5 × $4.50 = $650.25. Revenue to count uses the harvest price.',
            'Revenue to count: 140 × $4.10 = $574.00. Subtract it from $650.25.',
          ],
          solution: 'Guaranteed bushels 170 × 0.85 = 144.5. Guarantee at the higher price: 144.5 × $4.50 = $650.25. Revenue to count: 140 × $4.10 = $574.00. Payment: $650.25 − $574.00 = $76.25 an acre.',
          after: 'Right. Low yield and a lower price together made the loss.',
        },
      },
      {
        say: 'Some farmers buy revenue protection with the harvest price exclusion, RP-HPE. It is cheaper. The guarantee stays at the projected price.',
        board: {
          title: 'RP versus RP-HPE',
          lines: [
            'RP: guarantee at the HIGHER of projected and harvest',
            'RP-HPE: guarantee at the projected price only',
            'Both: revenue to count = actual yield × harvest price',
            'HPE costs less and covers less when prices climb',
          ],
        },
      },
      { say: 'Which should a farmer buy? If he often sells grain ahead of harvest, the harvest price is usually worth its extra premium.' },
      {
        solve: {
          title: 'On your own: what the exclusion gives up',
          prompt: 'Corn: APH 160, 75% coverage, projected $4.40, harvest $5.20, actual yield 100. How many dollars an acre MORE does RP pay than RP-HPE?',
          answer: 96,
          tolerance: 0.01,
          unit: 'dollars an acre',
          accept: ['$96', '96.00'],
          hints: [
            'Guaranteed bushels: 160 × 0.75 = 120. Revenue to count: 100 × $5.20 = $520.',
            'RP guarantee: 120 × $5.20 = $624. RP-HPE guarantee: 120 × $4.40 = $528.',
            'RP pays $104 and RP-HPE pays $8. Find the difference.',
          ],
          solution: 'Guaranteed bushels 120. Revenue to count 100 × $5.20 = $520. RP: 120 × $5.20 = $624, pays $104. RP-HPE: 120 × $4.40 = $528, pays $8. Difference: $104 − $8 = $96 an acre.',
          after: 'On 500 acres that gap is $48,000. That is what the cheaper premium gave up.',
        },
      },
      {
        say: 'Now the mistakes I saw every season as an agent. Learn them here, where they cost nothing.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Using the APH, not the guaranteed bushels',
            'Valuing revenue to count at the spring price',
            'Forgetting RP takes the HIGHER price for the guarantee',
            'Working per acre and forgetting to multiply by acres',
          ],
        },
      },
      { say: 'The first is the most common. With an APH of 50 at 75 percent, the policy protects 37.5 bushels, not 50. The rest is his deductible.' },
      { say: 'Real policies add rules: units, replant payments, quality losses. An agent and the policy itself have the final word. Our sums are the core.' },
      { say: 'To check your own work, ask two things. Is the payment ever bigger than the guarantee? It can’t be. And does a good year pay zero? It should.' },
      {
        check: {
          ask: 'A student gets an RP payment of $700 an acre on a $650 guarantee. What should he conclude?',
          replies: ['A mistake — a payment can never exceed the guarantee', 'Fine — drought years pay extra', 'Fine — RP adds a bonus when prices rise'],
          right: 0,
          why: 'The payment is the guarantee minus revenue to count, and revenue can’t go below zero. So the most it can be is the guarantee itself.',
        },
      },
      {
        note: {
          prompt: 'Write the RP payment formula in your own words, then one check you will run on every answer.',
          example: 'Guaranteed bushels times the higher price, minus actual bushels times the harvest price. Check: never more than the guarantee.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice the other safety net: choosing between PLC and ARC for a real farm.' },
    ],
    recap: [
      'RP prices the guarantee at the higher of projected and harvest price; revenue to count always uses the harvest price.',
      'RP-HPE is cheaper, keeps the guarantee at the projected price, and pays far less when prices climb in a short year.',
      'Check every answer: the payment is never above the guarantee, and a good year pays nothing.',
    ],
    words: [
      { term: 'harvest price', means: 'the fall futures price used for revenue to count and, under RP, the guarantee' },
      { term: 'revenue to count', means: 'actual yield times the harvest price: what the crop was worth' },
      { term: 'RP-HPE', means: 'revenue protection with the harvest price exclusion: the guarantee stays at the spring price' },
      { term: 'guaranteed bushels', means: 'APH times the coverage level: the bushels the policy protects' },
    ],
    homework: {
      deed: 'Work three crop insurance cases and check each one',
      how: 'Make a small table on paper or in a spreadsheet: APH, coverage, projected price, harvest price, actual yield. Invent three years: price up, price down, good yield. Work RP and RP-HPE for each and run the two checks from class. Keep the page.',
      link: 'https://www.rma.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agsc302-6',
    title: 'Practice: choosing between PLC and ARC-CO',
    minutes: 14,
    goals: [
      'Work an ARC-CO payment, including the cap',
      'Work a PLC payment from a reference price',
      'Compare the two for one farm and say what drives the choice',
    ],
    steps: [
      {
        say: 'Each year a farm with base acres chooses, crop by crop, between PLC and ARC-CO. Today you run both and compare them, the way an FSA office does.',
        board: {
          title: 'Lesson 6: PLC or ARC-CO?',
          lines: [
            'Work ARC-CO, with its cap',
            'Work PLC again on a new crop',
            'Compare, and know what drives the choice',
          ],
        },
      },
      { say: 'The numbers today are practice numbers. Guarantee levels, caps and reference prices have been changed by Congress. Check FSA for this year’s.' },
      {
        say: 'ARC-CO starts with a benchmark: recent county yields times recent prices, each a five-year average with the high and low years dropped.',
        board: {
          title: 'ARC-CO, step by step (practice rules)',
          lines: [
            'Benchmark revenue = benchmark yield × benchmark price',
            'Guarantee = 86% of benchmark revenue',
            'Actual = county yield × national average price (MYA)',
            'Rate = guarantee − actual, capped at 10% of benchmark',
            'Payment = rate × 85% of base acres',
          ],
        },
      },
      {
        say: 'Worked: benchmark yield 180, price $4.60, so benchmark $828. Guarantee 86 percent: $712.08. County made 170 bushels at $3.70: $629.',
        board: {
          title: 'Worked: ARC-CO corn',
          lines: [
            'Shortfall: $712.08 − $629.00 = $83.08',
            'Cap: 10% × $828 = $82.80, so the rate is $82.80',
            'Paid acres: 85% × 200 base = 170',
            'Payment: $82.80 × 170 = $14,076',
          ],
        },
      },
      { say: 'Notice the cap bit. The shortfall was $83.08, but ARC-CO can’t pay more than a set slice of the benchmark. Always compare with the cap.' },
      {
        solve: {
          title: 'You do one: ARC-CO soybeans',
          prompt: 'Practice rules: benchmark yield 50 bu, benchmark price $10.00, guarantee 86%, cap 10%. The county made 48 bu and the national average price was $8.80. The farm has 100 soybean base acres. What is the ARC-CO payment?',
          answer: 646,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$646'],
          hints: [
            'Benchmark: 50 × $10 = $500. Guarantee: 86% of $500 = $430.',
            'Actual: 48 × $8.80 = $422.40. Shortfall $7.60, well under the $50 cap.',
            'Paid acres: 85 × $7.60.',
          ],
          solution: 'Benchmark $500; guarantee $430; actual 48 × $8.80 = $422.40. Rate: $430 − $422.40 = $7.60, under the $50 cap. Paid acres: 85% × 100 = 85. Payment: 85 × $7.60 = $646.',
        },
      },
      {
        check: {
          ask: 'What does ARC-CO use for “actual” revenue?',
          replies: ['The farm’s own yield times its sale price', 'The county’s yield times the national average price', 'The farm’s APH times the projected price'],
          right: 1,
          why: 'ARC-CO is a county program. It uses the county’s yield and the national market year average price, not this farm’s own harvest.',
        },
      },
      { say: 'Now PLC. In its formula the market price used is the higher of the national average price and the loan rate. The loan rate is a floor.' },
      {
        solve: {
          title: 'On your own: PLC on the same farm',
          prompt: 'Practice numbers: soybean reference price $10.00, market year average price $9.40, loan rate $6.20. PLC yield 45 bu, 300 base acres, paid on 85%. What is the PLC payment?',
          answer: 6885,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$6,885'],
          hints: [
            'The rate uses the higher of the average price and the loan rate: $9.40.',
            'Rate: $10.00 − $9.40 = $0.60. Per base acre: 0.60 × 45 = $27.',
            'Paid acres: 0.85 × 300 = 255. Multiply 255 × $27.',
          ],
          solution: 'Rate: $10.00 − $9.40 = $0.60. Per base acre: $0.60 × 45 = $27. Paid acres: 0.85 × 300 = 255. Payment: 255 × $27 = $6,885.',
        },
      },
      {
        say: 'So which to choose? PLC guards against a long fall in national price. ARC-CO guards against a dip in county revenue, from price, yield or both.',
        board: {
          title: 'What drives the choice',
          lines: [
            'Prices expected well below the reference price: PLC',
            'Prices near the benchmark, county yield risk: ARC-CO',
            'Universities publish free decision tools each year',
            'Elect by crop at FSA; no new choice keeps last year’s',
          ],
        },
      },
      { say: 'Neither is a guess in the dark. Extension economists at land-grant universities publish projections and free calculators every winter.' },
      { say: 'Mistakes to catch: using planted acres for base acres, forgetting the 85 percent, using a local cash price for the national average, and the cap.' },
      { say: 'Both programs have a yearly payment limit per person and an income test. FSA checks both before it pays. Check the current limits.' },
      { say: 'One more fact farmers forget: these payments arrive about a year after harvest, after the marketing year ends. Plan cash flow around that.' },
      {
        check: {
          ask: 'A farmer expects national corn prices to sit far below the reference price for years. Which election fits that fear best?',
          replies: ['ARC-CO, because it uses the county', 'Crop insurance only', 'PLC, because it keeps paying while price stays low'],
          right: 2,
          why: 'ARC-CO’s benchmark falls as low prices enter its five-year average, so its protection shrinks. PLC pays against a fixed reference price.',
        },
      },
      {
        explain: {
          ask: 'Explain to a farmer, in plain words, why ARC-CO protection shrinks after several low-price years but PLC’s does not.',
          look: ['benchmark', 'average', 'reference price', 'fixed'],
          model: 'ARC-CO compares this year to a benchmark built from recent years. After several low-price years the benchmark itself is low, so the guarantee drops. PLC compares the price to a reference price set in law, which doesn’t fall with the market.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: trade and food price numbers, and the traps hidden in percentages.' },
    ],
    recap: [
      'ARC-CO pays when county revenue falls below a share of its benchmark, never more than its cap, on 85% of base acres.',
      'PLC pays the gap between the reference price and the higher of the national average price and the loan rate.',
      'Low prices for years shrink ARC-CO’s benchmark but not PLC’s reference price. Free university tools help with the yearly election.',
    ],
    words: [
      { term: 'ARC-CO', means: 'Agriculture Risk Coverage, county option: pays when county crop revenue falls below a guarantee' },
      { term: 'benchmark revenue', means: 'recent average county yield times recent average price, the base of ARC-CO' },
      { term: 'MYA price', means: 'market year average price: the national average price farmers received for a crop year' },
      { term: 'loan rate', means: 'the price per unit for a marketing assistance loan, a floor in the PLC formula' },
      { term: 'election', means: 'the farm’s yearly choice of PLC or ARC-CO for each crop, made at FSA' },
    ],
    homework: {
      deed: 'Run PLC and ARC-CO side by side for one crop',
      how: 'Find a free ARC/PLC decision tool from a land-grant university or the FSA program page. Pick a county and a crop, enter its numbers, and write down which program the tool expects to pay more this year and why, in three lines.',
      link: 'https://www.fsa.usda.gov/resources/programs/arc-plc',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agsc302-7',
    title: 'Practice: reading food price and trade numbers',
    minutes: 13,
    goals: [
      'Tell a percent change from a change in percentage points',
      'Put an old price into today’s dollars with the CPI',
      'Read the farm share of the food dollar and an exchange rate story',
    ],
    steps: [
      {
        say: 'Policy fights are full of numbers. Today you practice reading them right, because a wrong reading leads to a wrong argument.',
        board: {
          title: 'Lesson 7: Reading the Numbers',
          lines: [
            'Percent versus percentage points',
            'Nominal versus real prices',
            'The farm share of the food dollar',
            'Exchange rates and exports',
          ],
        },
      },
      {
        say: 'First trap. If a tax goes from 10 percent to 15 percent, it rose 5 percentage points. But it rose 50 percent. Both are true; say which.',
        board: {
          title: 'Points versus percent',
          lines: [
            '10% → 15%: up 5 percentage POINTS',
            '10% → 15%: up 50 PERCENT (5 ÷ 10)',
            'Headlines mix these up; always ask which',
          ],
        },
      },
      {
        check: {
          ask: 'A tariff goes from 20% to 25%. Which is right?',
          replies: ['It rose 5 percent', 'It rose 5 percentage points, which is 25 percent', 'It rose 25 percentage points'],
          right: 1,
          why: '25 − 20 = 5 points. As a share of the old rate, 5 ÷ 20 = 0.25, so it rose 25 percent.',
        },
      },
      { say: 'A good habit when you write about a rate: give both, and the start and end. “Up 5 points, from 10 to 15 percent.” No one can misread that.' },
      {
        say: 'Second trap: old prices. A dollar in 1990 bought more than a dollar today. To compare, we convert with the Consumer Price Index, the CPI.',
        board: {
          title: 'Real prices with the CPI',
          lines: [
            'Today’s dollars = old price × (CPI now ÷ CPI then)',
            'Wheat $5.00 when CPI was 200; CPI now 300',
            '$5.00 × 300 ÷ 200 = $7.50 in today’s dollars',
            'If wheat sells for $6.00 now, its REAL price fell',
          ],
        },
      },
      { say: 'This is why some say grain is cheap even when the sticker price is higher than years ago. After inflation, many crop prices have fallen.' },
      {
        solve: {
          title: 'You do one: an old corn price today',
          prompt: 'Corn sold for $3.00 a bushel in a year when the CPI was 180. The CPI now is 310. What is that $3.00 in today’s dollars? Round to the cent.',
          answer: 5.17,
          tolerance: 0.01,
          unit: 'dollars a bushel',
          accept: ['$5.17'],
          hints: [
            'Today’s dollars = old price × (CPI now ÷ CPI then).',
            '310 ÷ 180 = 1.722…',
            '$3.00 × 1.722 = about $5.17.',
          ],
          solution: '$3.00 × 310 ÷ 180 = $3.00 × 1.7222 = $5.1667, or $5.17 in today’s dollars.',
          after: 'So a $4.50 corn price today is lower, in real terms, than that old $3.00.',
        },
      },
      { say: 'Real dollars matter in policy too. A reference price written into law buys a little less every year that inflation runs.' },
      {
        say: 'Third: the farm share. USDA’s Economic Research Service tracks the food dollar. In recent years the farm share has been around 15 cents.',
        board: {
          title: 'The food dollar',
          lines: [
            'Farm share: roughly 15 cents of each dollar (check ERS)',
            'The rest: processing, packing, transport, retail, eating out',
            'So a farm price jump moves shelf prices only a little',
          ],
        },
      },
      { say: 'So when a story blames farmers for a dearer loaf, check the share. The wheat in a loaf is a small part of its price; wages and fuel are bigger.' },
      {
        solve: {
          title: 'On your own: a falling share',
          prompt: 'The farm share of a food falls from 16% to 12% of its retail price. By what percent did the farm share fall?',
          answer: 25,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['25%'],
          hints: [
            'It fell 4 percentage points. Now compare with where it started.',
            '4 ÷ 16 = ?',
          ],
          solution: '16 − 12 = 4 percentage points. As a share of the start: 4 ÷ 16 = 0.25, a 25 percent fall.',
        },
      },
      { say: 'Fourth: exchange rates. When the dollar gets stronger, U.S. grain costs more for a buyer paying in another currency, so exports tend to fall.' },
      { say: 'Tariffs and exchange rates stack. A buyer facing a tariff and a strong dollar at once will often turn to Brazil or Argentina for soybeans.' },
      {
        check: {
          ask: 'The dollar strengthens a lot against the currencies of grain buyers. What usually happens to U.S. grain exports?',
          replies: ['They tend to rise', 'They tend to fall', 'Nothing; prices are set in dollars'],
          right: 1,
          why: 'Buyers need more of their own money to buy each dollar of grain, so U.S. grain looks dearer next to other sellers’ and sales tend to fall.',
        },
      },
      { say: 'Checking your own reading: name the unit, the years, and whether it is real or nominal. Find the source and its date. Then say it in one line.' },
      {
        note: {
          prompt: 'Find one food or farm number in a news story this week. Is it points or percent, real or nominal? Write it in one plain line.',
          example: 'Egg prices rose 30 percent in a year, in nominal dollars, according to the CPI.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put all the programs to work: matching real cases to the right ones.' },
    ],
    recap: [
      'A change from 10% to 15% is 5 percentage points and a 50 percent increase. Say which you mean.',
      'Real prices adjust for inflation: old price × CPI now ÷ CPI then.',
      'The farm share of the food dollar is small, about 15 cents lately, and a strong dollar tends to cut exports.',
    ],
    words: [
      { term: 'percentage point', means: 'the plain difference between two percentages' },
      { term: 'CPI', means: 'Consumer Price Index: a measure of prices used to adjust for inflation' },
      { term: 'real price', means: 'a price adjusted for inflation, so years can be compared' },
      { term: 'nominal price', means: 'the price as it was written at the time, not adjusted' },
      { term: 'food dollar', means: 'ERS’s split of each food dollar among farms, processors, transport and retail' },
    ],
    homework: {
      deed: 'Put one food price into real dollars and write what it shows',
      how: 'Find the price of a staple (a dozen eggs, a pound of flour) for a past year and today, from a receipt, the BLS average price data or a news story. Find the CPI for both years at bls.gov. Convert, and write three lines on whether it really got dearer.',
      link: 'https://www.bls.gov/cpi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agsc302-8',
    title: 'Practice: matching cases to the right programs',
    minutes: 14,
    goals: [
      'Match a farm or household situation to a program that fits',
      'Work a SNAP estimate from gross earnings in simple steps',
      'Spot when a case needs a professional or the agency itself',
    ],
    steps: [
      {
        say: 'Last lesson of practice. Knowing the programs is one thing. Hearing a problem and naming the right program fast is the real skill.',
        board: {
          title: 'Lesson 8: Matching the Case',
          lines: [
            'Listen for the problem, not the program name',
            'Who runs it: FSA, NRCS, RMA, Rural Development, SNAP office',
            'Estimate, then send them to the agency to apply',
          ],
        },
      },
      { say: 'A simple habit: ask what went wrong or what they want, who owns the land or the risk, and what has to be true to qualify.' },
      {
        lab: {
          title: 'Four visitors at the farm map',
          at: 1,
          intro: 'Come to the farm map. Leilani pins four cases on it, one by one. Name a program for each.',
          steps: [
            {
              do: 'Read the first pin',
              ask: 'A rancher’s pasture dried up in a drought the government declared, and he had to buy hay. Which FSA program fits?',
              replies: ['LFP, the Livestock Forage Disaster Program', 'CRP', 'PLC'],
              right: 0,
              why: 'LFP pays livestock producers for grazing losses in a county with a qualifying drought. FSA runs it; he applies at the county office.',
            },
            {
              do: 'Read the second pin',
              ask: 'A young woman wants to start a small vegetable farm but has little credit history. What fits?',
              replies: ['ARC-CO', 'An FSA microloan for a beginning farmer', 'A tariff'],
              right: 1,
              why: 'FSA microloans are small, simple farm loans meant for beginning and small farmers. Ownership and operating loans exist too.',
            },
            {
              do: 'Read the third pin',
              ask: 'Cattle wade in a creek and its banks are crumbling. The owner wants a fence and a water trough. What fits?',
              replies: ['SNAP', 'Crop insurance', 'EQIP cost-share from NRCS'],
              right: 2,
              why: 'EQIP shares the cost of practices like fencing and watering facilities. NRCS plans the practice with the owner first.',
            },
            {
              do: 'Read the last pin',
              see: 'A family of three, one parent working part time, can’t stretch groceries to the month’s end. Leilani moves the pin off the farm, to town. “SNAP. Their state agency takes the application.”',
            },
          ],
          record: 'Which of the four cases was hardest to place, and what question would have made it easier?',
          after: 'Notice you never needed the program name from them. You listened for the problem.',
        },
      },
      { say: 'And notice who runs each: FSA the loans and disaster aid, NRCS the conservation help, the state the SNAP application. Name the door too.' },
      {
        say: 'Now a SNAP estimate, done more carefully than in lesson 4. Real rules have many deductions. Our practice version keeps two of them.',
        board: {
          title: 'SNAP, practice steps (check your state)',
          lines: [
            'Gross earnings, less 20% earned-income deduction',
            'Less the standard deduction (practice: $200)',
            '= net income (real rules: also shelter, child care…)',
            'Benefit = maximum for household − 30% of net income',
          ],
        },
      },
      {
        say: 'Worked: earnings $1,000. Less 20 percent: $800. Less $200: net $600. Thirty percent is $180. Practice maximum $780, so about $600.',
        board: {
          title: 'Worked: a SNAP estimate',
          lines: [
            'Earnings $1,000 − 20% = $800',
            '$800 − $200 standard deduction = $600 net',
            '30% × $600 = $180',
            '$780 maximum − $180 = about $600 a month',
          ],
        },
      },
      { say: 'Real SNAP has more steps: deductions for high rent, child care, and medical costs of older or disabled members. The state does the full sum.' },
      { say: 'Most households must also pass income tests first, the gross one around 130 percent of the poverty line. Check your state’s rules.' },
      {
        solve: {
          title: 'You do one: a SNAP estimate',
          prompt: 'Practice rules: gross earnings $1,500 a month, a 20% earned-income deduction, a $200 standard deduction, and a $780 maximum for the household. Benefit = maximum − 30% of net income. What is the estimated monthly benefit?',
          answer: 480,
          tolerance: 0.5,
          unit: 'dollars a month',
          accept: ['$480'],
          hints: [
            'Earnings less 20%: $1,500 × 0.80 = $1,200.',
            'Less $200: net income $1,000. Thirty percent of that is $300.',
            '$780 − $300.',
          ],
          solution: '$1,500 × 0.80 = $1,200. $1,200 − $200 = $1,000 net. 30% × $1,000 = $300. $780 − $300 = $480 a month. (Practice numbers: the real maximums and deductions change each October.)',
        },
      },
      {
        check: {
          ask: 'A student estimates SNAP using gross earnings instead of net income in the last step. What happens to his estimate?',
          replies: ['It comes out too high', 'It is still right', 'It comes out too low'],
          right: 2,
          why: 'Gross income is bigger than net income, so 30 percent of it takes away too much. The benefit estimate comes out too low.',
        },
      },
      {
        solve: {
          title: 'On your own: what CRP pays over a contract',
          prompt: 'A landowner enrolls 40 acres in CRP at a practice rent of $180 an acre a year, on a 10-year contract. What is the total rent over the contract?',
          answer: 72000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$72,000'],
          hints: [
            'One year: 40 × $180.',
            'That is $7,200 a year. Times 10 years.',
          ],
          solution: '40 acres × $180 = $7,200 a year. × 10 years = $72,000. The land stays in cover the whole time.',
        },
      },
      { say: 'CRP is a real contract. Leaving it early usually means paying back the rent, with interest. Such a decision deserves time and the FSA office.' },
      {
        say: 'Know your limits. An estimate is not an eligibility decision. The agency decides. And some cases need a pro.',
        board: {
          title: 'When to send them on',
          lines: [
            'Eligibility: only the agency decides',
            'Which insurance policy to buy: a licensed crop insurance agent',
            'Taxes or legal questions: a tax pro or an attorney',
            'Your job: a good first answer and the right door',
          ],
        },
      },
      { say: 'Mistakes people make with cases: naming a program before hearing the whole story, missing a deadline, and promising money that isn’t certain.' },
      {
        check: {
          ask: 'Your estimate says a family should get about $480 a month in SNAP. What do you tell them?',
          replies: ['They will get $480 for sure', 'It’s a rough estimate; the state agency decides when they apply', 'They shouldn’t apply unless it is over $500'],
          right: 1,
          why: 'Only the agency decides eligibility and amount, using its full rules. A rough estimate is useful only if you are honest that it is one.',
        },
      },
      { say: 'Write it down as you go: one line for the problem, one for the program, one for the office and its deadline. That page is your handoff.' },
      {
        explain: {
          ask: 'A neighbor asks, “Is there any help for my drought-hit pasture?” Walk through how you would find the answer.',
          look: ['FSA', 'county', 'drought', 'LFP', 'apply'],
          model: 'First I’d ask what kind of loss: grazing, a crop, or livestock. For pasture in a declared drought, FSA’s Livestock Forage Disaster Program may fit. I’d send him to the county FSA office to check eligibility and deadlines.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. In unit 3 you go to work: real offices, real forms, real people waiting on your answer.' },
    ],
    recap: [
      'Listen for the problem, then the agency: FSA, NRCS, RMA and agents, Rural Development, or the state SNAP office.',
      'A SNAP estimate subtracts deductions before taking 30% of net income from the maximum. Practice numbers; real ones change.',
      'An estimate is not a decision. Send people to the agency, and to a licensed professional where one is needed.',
    ],
    words: [
      { term: 'LFP', means: 'Livestock Forage Disaster Program: FSA payments for grazing losses from qualifying drought or fire' },
      { term: 'microloan', means: 'a small, simpler FSA farm loan meant for beginning and small farmers' },
      { term: 'earned-income deduction', means: 'the share of wages SNAP leaves out before figuring net income' },
      { term: 'net income', means: 'income after the allowed deductions, used in the SNAP benefit formula' },
    ],
    homework: {
      deed: 'Use a program finder on one real farm or family situation',
      how: 'Pick a situation you know (your own family’s, a neighbor’s farm, or a news story). Use farmers.gov’s tools or your state’s SNAP screener to see what might fit. Write the case in two lines, the program, and the office to contact. Don’t apply for anyone but yourself.',
      link: 'https://www.farmers.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agsc302-9',
    title: 'On the job: a morning at the FSA county office',
    minutes: 13,
    goals: [
      'Name the forms a new farmer signs at the FSA office and what each is for',
      'Explain base acres, payment shares and the acreage report to a client',
      'Write a clear email telling a client what to bring and by when',
    ],
    steps: [
      {
        say: 'Unit 3 is on the job. Today you are a program technician at a county FSA office. Your nine o’clock: Maria, a new farmer who just bought land.',
        board: {
          title: 'Lesson 9: The FSA Front Desk',
          lines: [
            'Client: Maria, first farm, 160 acres, 120 base acres',
            'She wants: to sign up for ARC or PLC, and loans later',
            'Your job: the right forms, the deadlines, a clear email',
          ],
        },
      },
      { say: 'Program technicians are the front desk of farm policy. They know the forms, the deadlines and, in a small county, most farmers by name.' },
      {
        say: 'A new farmer meets a stack of forms. Here are the common ones by their real names. Every office says them this way.',
        board: {
          title: 'The forms a new farmer meets',
          lines: [
            'AD-2047: customer data, who she is and how to reach her',
            'CCC-902: farm operating plan, who farms and shares risk',
            'CCC-941: income certification for payment limits',
            'AD-1026: conservation compliance certification',
            'FSA-578: the acreage report, what is planted where',
          ],
        },
      },
      { say: 'Form numbers change now and then. The office hands out the current versions, and many are on farmers.gov. Never fill in an old copy.' },
      { say: 'AD-1026 matters most. She agrees not to farm highly erodible land without a plan or drain wetlands. Most USDA benefits hinge on it.' },
      {
        check: {
          ask: 'Which form is Maria’s promise to follow the conservation compliance rules?',
          replies: ['FSA-578', 'AD-1026', 'AD-2047'],
          right: 1,
          why: 'AD-1026 certifies compliance with the highly erodible land and wetland rules. Without it she can lose most USDA program benefits.',
        },
      },
      {
        say: 'Base acres go with the land. When a farm is sold, its base acres stay with the farm, so Maria now holds 120 of them and must make her election.',
        board: {
          title: 'Base acres and shares',
          lines: [
            'Base acres stay with the farm when it is sold',
            'She elects ARC-CO or PLC by crop and signs the contract',
            'On a crop-share lease, payments split by share of the crop',
            'Cash rent: the tenant usually receives the payments',
          ],
        },
      },
      { say: 'She also rents a second farm from her uncle, on a crop share: two-thirds of the crop is hers, one-third his. The payment splits the same way.' },
      {
        solve: {
          title: 'Splitting a payment on a share lease',
          prompt: 'The rented farm earns a PLC payment of $12,600. Maria’s share of the crop is two-thirds and her uncle’s one-third. How much of the payment is Maria’s?',
          answer: 8400,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$8,400'],
          hints: [
            'Her share is 2/3 of the payment.',
            '$12,600 ÷ 3 = $4,200. Two of those.',
          ],
          solution: '$12,600 × 2/3 = $8,400 for Maria; $4,200 for her uncle. Each share is attributed to the person, which matters for payment limits.',
        },
      },
      {
        say: 'Next, the acreage report. Every farmer in a program reports each crop and field. For many spring crops the deadline is July 15. Check yours.',
        board: {
          title: 'The acreage report (FSA-578)',
          lines: [
            'Every crop, every field, planted and prevented-planted',
            'Deadline: often July 15 for spring crops; check the county',
            'Late or wrong reports can cost program benefits',
            'Report the same acres to the crop insurance agent',
          ],
        },
      },
      { say: 'Tell her to use the same field maps with FSA and her insurance agent. When the two acreage numbers don’t match, both offices call her.' },
      {
        check: {
          ask: 'A neighbor phones and asks you what Maria paid for her land and what she planted. What do you do?',
          replies: ['Tell him; it’s a small county', 'Tell him only the acres', 'Decline; her records are kept private'],
          right: 2,
          why: 'Producer records are confidential under federal law, and an office’s trust depends on it. You may point him to public data, never to hers.',
        },
      },
      { say: 'Honesty runs both ways. Never fill in a number for her. Explain each line, and let her sign what she knows is true. Her signature is her word.' },
      { say: 'Now the part most new staff skip: the follow-up email. She heard a lot this morning. Put what she must bring, and by when, in writing.' },
      {
        code: {
          title: 'Email to a new farmer',
          kind: 'write',
          prompt: 'Write Maria an email of 4 to 8 sentences. Tell her to bring her deed and lease, to sign the AD-1026, and to file her acreage report by July 15.',
          starter: 'Hi Maria. Come in sometime with your papers and we will sort it out.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Asks for her deed and her lease', uses: 'deed[\\s\\S]*lease|lease[\\s\\S]*deed', flags: 'i' },
            { name: 'Names the AD-1026', uses: 'AD-1026' },
            { name: 'Gives the July 15 deadline', uses: 'July 15' },
            { name: 'Mentions the acreage report', uses: 'acreage', flags: 'i' },
          ],
          hints: [
            'Open with thanks for coming in and the one thing she must do next.',
            'List what to bring (deed, lease), what to sign (AD-1026), and the date (July 15 for the acreage report). End with how to reach you.',
          ],
          solution: 'Hi Maria, thank you for coming in this morning. To finish setting up your farm records, please bring a copy of your deed and your lease with your uncle. We will also need you to sign the AD-1026, which keeps you eligible for most USDA programs. Your acreage report for this year’s spring crops is due by July 15, so bring your field maps when you plant. Please use the same maps with your crop insurance agent. Call me at the office if anything is unclear.',
          review: 'Clear next steps, the real form name, the deadline and a way to reach the office. Friendly and short; no jargon left unexplained.',
          after: 'That email saves her a second trip and saves you a phone call. Good offices live on notes like that.',
        },
      },
      {
        note: {
          prompt: 'List the five forms in your own words, one line each: what it is for, and what goes wrong if it is missing.',
          example: 'AD-1026: my promise on erodible land and wetlands. Missing it can cost most USDA benefits.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you move across the hall to the crop insurance agent, whose calendar runs the farmer’s whole year.' },
    ],
    recap: [
      'A new farmer signs AD-2047, CCC-902, CCC-941, AD-1026 and the FSA-578 acreage report; offices supply the current forms.',
      'Base acres stay with the land, and on a crop-share lease payments split by each person’s share.',
      'Records are confidential, the farmer signs only what is true, and a short follow-up email lists what to bring and by when.',
    ],
    words: [
      { term: 'program technician', means: 'FSA staff who sign farmers up for programs and keep their records' },
      { term: 'acreage report', means: 'a farmer’s report of every crop and field, filed with FSA by a set date' },
      { term: 'conservation compliance', means: 'the rules on erodible land and wetlands tied to most USDA benefits' },
      { term: 'crop-share lease', means: 'a rental where landlord and tenant split the crop, and its costs, by shares' },
      { term: 'farm operating plan', means: 'FSA’s record of who farms the land and shares in its risk, for payment eligibility' },
    ],
    homework: {
      deed: 'Find the real FSA forms and write a client checklist',
      how: 'Search farmers.gov or the USDA eForms site for AD-1026 and FSA-578. Open each and read its first page. Then write a one-page checklist a new farmer could carry into the county office: each form, what it is for, and what to bring.',
      link: 'https://www.farmers.gov/working-with-us/farm-loans/new-farmers',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agsc302-10',
    title: 'On the job: the crop insurance agent’s year',
    minutes: 13,
    goals: [
      'Lay out the crop insurance calendar from sales closing to claim',
      'Work a farmer’s premium after subsidy and a hail claim on a whole farm',
      'Say what an agent may and may not do for a client',
    ],
    steps: [
      {
        say: 'Today you work for a crop insurance agency. Your client: Tom, 500 acres of corn. He calls in March, and again in July after a hailstorm.',
        board: {
          title: 'Lesson 10: The Agent’s Year',
          lines: [
            'Client: Tom, 500 acres of corn, one county',
            'March: choose coverage before the deadline',
            'July: hail, a claim, and what comes next',
          ],
        },
      },
      { say: 'Agents are licensed by their state’s insurance department. They sell policies from private companies that RMA approves and backs.' },
      { say: 'One surprise for new agents: the premium for a policy is set by RMA’s rules, the same wherever it’s bought. Agents compete on service.' },
      {
        say: 'The calendar runs the job. These dates come from the policy’s actuarial documents for each crop and county. Always look them up.',
        board: {
          title: 'The crop insurance calendar',
          lines: [
            'Sales closing: buy or change coverage (often March 15)',
            'Final planting date, then a late-planting period',
            'Acreage report to the agent (often July 15)',
            'Damage: give notice within 72 hours of finding it',
            'After harvest: report production, settle any claim',
          ],
        },
      },
      { say: 'After the sales closing date nothing can be bought or changed for that year. Miss it, and the farm rides the season on last year’s choice or none.' },
      {
        say: 'Now the price. The government pays part of the premium. The share depends on coverage level and how the fields are grouped into units.',
        board: {
          title: 'Premium and subsidy (practice numbers)',
          lines: [
            'Farmer pays = total premium × (1 − subsidy rate)',
            'Enterprise units pool all fields of a crop in a county',
            'Pooled risk: a higher subsidy (e.g., 68% at 80% coverage)',
            'Check RMA’s current subsidy table',
          ],
        },
      },
      {
        solve: {
          title: 'What Tom pays',
          prompt: 'Practice numbers: Tom’s total premium is $40 an acre at 80% coverage, enterprise units, with a 68% subsidy. He has 500 acres. What does Tom pay in all?',
          answer: 6400,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$6,400'],
          hints: [
            'He pays 100% − 68% = 32% of the premium.',
            '0.32 × $40 = $12.80 an acre. Times 500 acres.',
          ],
          solution: 'Farmer share: 1 − 0.68 = 0.32. $40 × 0.32 = $12.80 an acre. × 500 acres = $6,400. The government pays the other $13,600.',
        },
      },
      { say: 'July. Hail shreds the corn. Tom calls you that evening. Your first job is the notice of damage, so the company sends an adjuster.' },
      {
        check: {
          ask: 'Tom finds hail damage on a Monday morning. By when should notice of damage be given?',
          replies: ['Within 72 hours of finding it', 'At harvest', 'Within 30 days'],
          right: 0,
          why: 'The policy asks for notice within 72 hours of discovering damage. Late notice can put the claim at risk.',
        },
      },
      {
        say: 'Then tell him what not to do until the adjuster says so: don’t replant, destroy or harvest the damaged acres. The crop is the evidence.',
        board: {
          title: 'After damage: the client’s list',
          lines: [
            'Give notice within 72 hours',
            'Don’t destroy, replant or harvest it before the adjuster',
            'Leave check strips if asked',
            'Keep records: sales, bin and scale tickets',
          ],
        },
      },
      { say: 'The adjuster appraises the field and may ask him to leave strips unharvested. Later the claim uses his harvested and appraised bushels.' },
      {
        solve: {
          title: 'The hail claim, whole farm',
          prompt: 'Tom has revenue protection: 144 guaranteed bushels an acre, projected price $4.50, harvest price $4.20. Hail cut the yield to 100 bushels an acre on all 500 acres. What is the total payment?',
          answer: 114000,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$114,000'],
          hints: [
            'The guarantee uses the higher price: 144 × $4.50 = $648 an acre.',
            'Revenue to count: 100 × $4.20 = $420. The gap is $228 an acre.',
            '$228 × 500 acres.',
          ],
          solution: 'Guarantee: 144 × $4.50 = $648. Revenue to count: 100 × $4.20 = $420. Per acre: $228. × 500 acres = $114,000.',
        },
      },
      { say: 'Once the company and Tom agree on the loss, he signs the claim, and the policy says payment follows within about 30 days.' },
      { say: 'Ethics. False claims, hidden bushels or a field reported twice are federal crimes. An agent who bends a fact for a friend can lose a license.' },
      { say: 'Your duty is the client’s interest inside the rules: explain the options, put the numbers on paper, and let him choose.' },
      {
        check: {
          ask: 'Tom asks you to report 20 fewer bushels than he harvested, “just this once.” What do you do?',
          replies: ['Agree, since the company is large', 'Refuse: it is a false claim and a federal crime', 'Report half the difference'],
          right: 1,
          why: 'A false production report is insurance fraud, a federal crime for him and for any agent who helps. Say no plainly, and explain why.',
        },
      },
      {
        explain: {
          ask: 'In June, Tom sees a drought coming and asks to raise his coverage now. Explain why he can’t, and what he can do next year.',
          look: ['sales closing', 'deadline', 'March', 'next year'],
          model: 'Coverage can only be bought or changed before the sales closing date, often in March. Otherwise people would insure only once they saw a loss coming. He keeps this year’s policy and can raise coverage before next year’s deadline.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the conservation planner, out in the field with a farmer and a creek.' },
    ],
    recap: [
      'The year runs on dates: sales closing, planting, the acreage report, 72-hour notice of damage, and the production report.',
      'The farmer pays the premium less a subsidy that grows with pooled units and lower coverage; check RMA’s table.',
      'After damage, leave the evidence for the adjuster. Never bend a fact: false claims are federal crimes.',
    ],
    words: [
      { term: 'sales closing date', means: 'the last day to buy or change crop insurance for the year' },
      { term: 'notice of damage', means: 'the farmer’s report of a loss to the insurer, due within 72 hours of finding it' },
      { term: 'adjuster', means: 'the person who inspects a damaged crop and works out the loss' },
      { term: 'enterprise unit', means: 'all a farmer’s fields of one crop in a county insured as one unit' },
      { term: 'premium subsidy', means: 'the share of a crop insurance premium the government pays' },
    ],
    homework: {
      deed: 'Build a crop insurance calendar for one crop in one county',
      how: 'Use the RMA Actuarial Information Browser or a state extension guide. Pick a crop and county and find the sales closing, final planting and acreage reporting dates. Put them in your own calendar or on one page with what a farmer must do on each.',
      link: 'https://www.rma.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agsc302-11',
    title: 'On the job: a conservation plan with NRCS',
    minutes: 14,
    goals: [
      'Follow how an NRCS conservationist builds a plan with a farmer',
      'Read a practice by its code and standard and size one',
      'Explain how an EQIP application is ranked and paid',
    ],
    steps: [
      {
        say: 'Today you ride along with an NRCS conservationist. The farm: a small dairy with a creek through the pasture and a corn field that washes.',
        board: {
          title: 'Lesson 11: Planning with NRCS',
          lines: [
            'Client: the Okafor dairy, 90 acres',
            'Problems: cows in the creek, gullies in the corn field',
            'Your job: a plan they choose, then an EQIP application',
          ],
        },
      },
      { say: 'Conservation planning is voluntary. NRCS offers technical help free, whether or not the farmer ever takes a dollar of cost-share.' },
      { say: 'Most planners start with a walk: boots on the field and the creek bank with the owner, asking what bothers them most.' },
      {
        say: 'The planner works in steps. NRCS lists nine; here they are, grouped. The order matters: problems first, practices last.',
        board: {
          title: 'How a conservation plan is built',
          lines: [
            'Find the problems and the owner’s goals',
            'Inventory: soil, water, plants, animals, air, energy',
            'Analyze, then lay out options',
            'The owner decides; then install and follow up',
          ],
        },
      },
      { say: 'The plan is the farmer’s. The planner writes options with costs and benefits. A plan forced on someone sits in a drawer.' },
      {
        check: {
          ask: 'Who decides which practices go into the Okafors’ conservation plan?',
          replies: ['The NRCS planner', 'The county commissioners', 'The Okafors, the owners'],
          right: 2,
          why: 'NRCS advises and designs, but the landowner or operator makes the decisions. It is their land and their plan.',
        },
      },
      {
        say: 'Every practice has a code and a standard, kept in the Field Office Technical Guide, the FOTG. Planners speak in these codes.',
        board: {
          title: 'Practices by code (examples)',
          lines: [
            '340 Cover Crop',
            '382 Fence',
            '391 Riparian Forest Buffer',
            '393 Filter Strip',
            '614 Watering Facility',
          ],
        },
      },
      { say: 'The standard says what makes a practice right: the width, the seed, the depth. A practice paid by EQIP must meet it, or the payment can be held.' },
      {
        lab: {
          title: 'Rain on the watershed model',
          at: 2,
          intro: 'Come to the watershed model. Leilani has shaped the Okafor farm in it. Let’s make it rain and watch where the soil goes.',
          steps: [
            {
              do: 'Pour a storm on the bare corn field',
              see: 'Brown water runs down the slope in rills and pours into the creek, carrying soil. The creek turns muddy at once.',
            },
            {
              do: 'Lay a grass strip along the field’s edge',
              ask: 'The muddy water now crosses a strip of grass before the creek. What do you expect?',
              replies: ['It slows and drops much of its soil', 'Nothing changes', 'It runs faster'],
              right: 0,
              why: 'A filter strip slows runoff so soil and some nutrients settle out before the water reaches the stream.',
            },
            {
              do: 'Fence the cows out of the creek',
              ask: 'Fencing them out of the creek, what else do the cows now need?',
              replies: ['A bigger barn', 'A water trough away from the creek', 'More corn'],
              right: 1,
              why: 'Fence (382) and a watering facility (614) go together. Cows still need to drink, so the trough comes with the fence.',
            },
            {
              do: 'Sow a cover crop and pour again',
              see: 'The cover crop’s roots and leaves hold the soil. Far less brown water leaves the field, and the creek stays clearer.',
            },
          ],
          record: 'Which practice made the biggest difference in the model, and why do you think so?',
          after: 'Three practices, each doing one job. That is a conservation plan in miniature.',
        },
      },
      {
        solve: {
          title: 'Sizing the filter strip',
          prompt: 'The filter strip runs 1,320 feet along the field edge and is 35 feet wide. One acre is 43,560 square feet. How many acres is the strip? Round to two decimals.',
          answer: 1.06,
          tolerance: 0.01,
          unit: 'acres',
          hints: [
            'Area: 1,320 × 35 square feet.',
            'That is 46,200 square feet. Divide by 43,560.',
          ],
          solution: '1,320 × 35 = 46,200 square feet. 46,200 ÷ 43,560 = 1.06 acres. Payments and seed are figured on acres, so this number goes in the plan.',
        },
      },
      {
        say: 'Now EQIP. The Okafors apply at the service center. Applications are ranked: more benefit for the money, higher rank. Then contracts are offered.',
        board: {
          title: 'EQIP, how it works',
          lines: [
            'Apply any time; ranking happens by set dates',
            'Ranked by the resource concern fixed for the cost',
            'Contract signed; the practice is installed to standard',
            'Payment after it is certified (some can get it in advance)',
          ],
        },
      },
      { say: 'Payment rates are set per practice in each state’s schedule. Beginning farmers and some others may get higher rates. Check your state.' },
      { say: 'Ethics again. Never promise funding before the ranking. And what you learn on a farm stays with the farm: plans and records are confidential.' },
      { say: 'Leilani’s rule is the planner’s real test. If a practice doesn’t pay or fit the family’s life, it won’t last, however good it looks.' },
      {
        check: {
          ask: 'The Okafors ask if their fence is “approved.” What is the honest answer before ranking?',
          replies: ['Yes, fences always win', 'It will be ranked with others; funding is not certain yet', 'No, dairies cannot apply'],
          right: 1,
          why: 'EQIP has limited money, so applications compete. A good planner explains the ranking and never promises a contract before it is offered.',
        },
      },
      {
        note: {
          prompt: 'Think of a piece of land you know. Name one resource problem on it and one practice, by name or code, that might help.',
          example: 'The school field floods and washes onto the road. A grassed waterway or a filter strip might slow it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: from the field to the capitol. How a policy analyst turns all this into one page a lawmaker will read.' },
    ],
    recap: [
      'NRCS planning is voluntary and the owner decides: problems and goals first, an inventory, options, then practices.',
      'Each practice has a code and a standard in the FOTG; EQIP pays only for work that meets the standard.',
      'EQIP applications are ranked by benefit for the cost; never promise funding before a contract is offered.',
    ],
    words: [
      { term: 'conservation plan', means: 'a farmer’s chosen set of practices to fix resource problems, written with NRCS' },
      { term: 'practice standard', means: 'NRCS’s rules for how a practice must be built to work and be paid for' },
      { term: 'FOTG', means: 'Field Office Technical Guide: NRCS’s book of standards and local data' },
      { term: 'filter strip', means: 'a strip of grass that slows runoff and catches soil before a stream' },
      { term: 'ranking', means: 'how EQIP scores applications to decide which are funded' },
      { term: 'resource concern', means: 'a problem with soil, water, plants, animals, air or energy that a plan addresses' },
    ],
    homework: {
      deed: 'Read one real NRCS practice standard and size it for a real spot',
      how: 'Find an NRCS conservation practice standard (filter strip, cover crop or fence) on the NRCS website. Read what it requires. Pick a real place you can see, measure it on a free online map, and write how big the practice would be and two rules it must meet.',
      link: 'https://www.nrcs.usda.gov/resources/guides-and-instructions/conservation-practice-standards',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agsc302-12',
    title: 'On the job: the policy brief and the public comment',
    minutes: 14,
    goals: [
      'Build a one-page policy brief that leads with the answer',
      'Put a cost on a policy option and say who gains and who pays',
      'Explain how anyone can comment on a proposed federal rule',
    ],
    steps: [
      {
        say: 'Today you are an analyst at a state farm organization. Your director asks: should we back raising the corn reference price? One page, by Friday.',
        board: {
          title: 'Lesson 12: The Policy Brief',
          lines: [
            'Client: your director, who has five minutes',
            'Question: raise the corn reference price?',
            'Your job: an honest page and a cost estimate',
          ],
        },
      },
      { say: 'Policy analysts work at USDA, in Congress’s offices, at universities, farm groups and food banks. Their product is a short, honest page.' },
      {
        say: 'A brief has a shape. Busy readers may stop after two lines, so the bottom line goes first, and everything else backs it up.',
        board: {
          title: 'A one-page brief',
          lines: [
            'The question, in one line',
            'Bottom line: the answer or the choice, first',
            'Background: three lines a newcomer can follow',
            'Options: cost, who gains, who pays, risks',
            'Sources, with dates',
          ],
        },
      },
      {
        say: 'Costing an option uses the formula you know. A rise in the reference price raises the PLC rate by the same amount when prices are low.',
        board: {
          title: 'Costing a reference price rise',
          lines: [
            'Extra rate × PLC yield × 85% × base acres in PLC',
            'Only in years when prices fall below the new level',
            'A real estimate uses many price scenarios (CBO)',
          ],
        },
      },
      {
        solve: {
          title: 'What the option might cost',
          prompt: 'Practice numbers: the reference price rises $0.20. 10 million corn base acres are in PLC with an average PLC yield of 150 bu, and prices stay below both levels. Payment is on 85% of base. What is the extra cost a year, in millions of dollars?',
          answer: 255,
          tolerance: 0.5,
          unit: 'million dollars',
          accept: ['$255 million', '255000000'],
          hints: [
            'Per base acre: $0.20 × 150 = $30.',
            'Paid acres: 0.85 × 10,000,000 = 8,500,000.',
            '8,500,000 × $30 = $255,000,000.',
          ],
          solution: '$0.20 × 150 = $30 a base acre. 0.85 × 10 million = 8.5 million paid acres. 8.5 million × $30 = $255 million a year, in a low-price year. In high-price years it would cost nothing.',
        },
      },
      {
        check: {
          ask: 'Which office gives Congress a nonpartisan estimate of what a bill will cost?',
          replies: ['The Congressional Budget Office (CBO)', 'The bill’s main sponsor', 'The commodity exchange'],
          right: 0,
          why: 'CBO scores bills’ costs, usually over ten years, for both parties. A brief that cites CBO’s numbers is harder to dismiss.',
        },
      },
      { say: 'Show who gains and who pays. Corn farmers in PLC gain. Taxpayers pay. And landowners may gain too, as payments get bid into rents.' },
      { say: 'Name the risks honestly, even the ones your director won’t like. A brief that hides the weak side loses trust the first time it’s caught.' },
      {
        check: {
          ask: 'Your director will read only the first two lines of your brief. What belongs there?',
          replies: ['The history of the reference price', 'A list of sources', 'The bottom line and its cost'],
          right: 2,
          why: 'Lead with the answer. Background and sources back it up below, for the reader who wants them.',
        },
      },
      {
        say: 'Laws are only half of policy. Agencies write rules to carry them out, and anyone may comment on a proposed rule before it is final.',
        board: {
          title: 'Commenting on a proposed rule',
          lines: [
            'Proposed rules appear in the Federal Register',
            'A comment period follows, often 30 to 60 days',
            'Comment at regulations.gov; anyone may',
            'Agencies weigh substance, not the count of letters',
          ],
        },
      },
      { say: 'A strong comment names the rule, says what you want changed, and gives your own facts: a farm, a number, a story. Form letters add little.' },
      { say: 'Ethics: cite your sources, say who you work for, and keep numbers honest. Groups that lobby Congress must register and report under federal law.' },
      { say: 'Before you write, read your sources’ dates. Prices, rules and limits change, and a brief built on last year’s numbers misleads.' },
      { say: 'Now write the top of the brief: the bottom line and the options. Keep it to the point.' },
      {
        code: {
          title: 'The bottom line of a brief',
          kind: 'write',
          prompt: 'Write the top of the brief in 4 to 8 sentences. Give your bottom line, the $255 million yearly cost in a low-price year, who gains and who pays, and name a source.',
          starter: 'Raising the price would be good for farmers and we should probably support it.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'States a bottom line', uses: 'bottom line|recommend', flags: 'i' },
            { name: 'Gives the $255 million cost', uses: '255' },
            { name: 'Says who pays', uses: 'taxpayer', flags: 'i' },
            { name: 'Names a source', uses: 'CBO|source', flags: 'i' },
          ],
          hints: [
            'Open with “Bottom line:” and your answer in one sentence.',
            'Then the cost, who gains (corn farmers in PLC, perhaps landowners), who pays (taxpayers), one risk, and where your numbers come from.',
          ],
          solution: 'Bottom line: we recommend supporting a modest rise in the corn reference price, with a review after three years. On our estimate it would cost about $255 million a year in a low-price year and nothing when prices are high. Corn farmers who chose PLC would gain the most, and some of it may pass to landowners through higher rents. Taxpayers pay the cost. The main risk is that it encourages planting for payments instead of markets. Our numbers use practice assumptions; the CBO score of the final bill should be the source we cite.',
          review: 'The answer comes first, the cost is stated with its condition, both gainers and payers are named, a risk is honest, and the source is clear.',
          after: 'A director can act on that in two minutes. That is the job.',
        },
      },
      {
        explain: {
          ask: 'Why should a policy brief name who pays and the risks, even when you support the option?',
          look: ['trust', 'cost', 'taxpayers', 'honest', 'decide'],
          model: 'The reader has to decide, and can’t if half the picture is missing. Naming who pays and the risks keeps your trust, because others will point them out anyway. An honest brief is one people come back to.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit 3. In unit 4 you choose one real project and carry it through four lessons: a program guide for a real place.' },
    ],
    recap: [
      'A brief leads with the bottom line, then background, options with costs, who gains and who pays, and dated sources.',
      'Cost a reference price rise as extra rate × PLC yield × 85% × base acres, and say it pays only when prices are low.',
      'Proposed rules are in the Federal Register; anyone may comment at regulations.gov, and specific, factual comments count most.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that gives a decision-maker the answer, the options and the facts' },
      { term: 'bottom line', means: 'the main answer or recommendation, stated first' },
      { term: 'Federal Register', means: 'the daily federal publication of proposed and final rules' },
      { term: 'public comment', means: 'anyone’s written input on a proposed rule during its comment period' },
      { term: 'score', means: 'CBO’s estimate of what a bill will cost over a period of years' },
    ],
    homework: {
      deed: 'Find an open farm or food rule and draft a real comment',
      how: 'Go to regulations.gov and search for USDA. Find one proposed rule open for comment and read its summary. Draft a comment of 150 to 250 words: the rule, what you want changed, and one fact of your own. Submit it only if you mean it.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agsc302-13',
    title: 'Your project: choosing a county and a reader',
    minutes: 12,
    goals: [
      'Choose a real county and a real reader for a program guide',
      'Write the one question your guide will answer',
      'List your sources and set dates for the next three steps',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. For four lessons you build one real thing: a two-page farm and food program guide for one real county and one real reader.',
        board: {
          title: 'Lesson 13: Plan Your Program Guide',
          lines: [
            'One county, one reader, one question',
            'Four to six programs that fit them',
            'Plan, do, check, show: lessons 13 to 16',
          ],
        },
      },
      { say: 'It is yours to keep and show. A guide a new farmer, a family or an extension office could actually use is worth more than any quiz.' },
      {
        say: 'Start with three choices. Write each one down as I say it.',
        board: {
          title: 'Three choices',
          lines: [
            'County: your own, or a farming county you can reach',
            'Reader: a new farmer, a family, a 4-H club, a teacher',
            'Question: what does that reader need to find out?',
          ],
        },
      },
      { say: 'Pick a reader you can really hand it to. A guide written for “everyone” helps no one, and you can’t test it in lesson 15.' },
      { say: 'Your question comes from the reader’s side. Not “What is the farm bill?” but “I just bought ten acres here. Where do I start?”' },
      {
        check: {
          ask: 'Which is the strongest question for a program guide?',
          replies: ['What is agricultural policy?', 'Which programs exist in America?', 'I’m starting a small vegetable farm in this county: what help is there, and where do I go?'],
          right: 2,
          why: 'It names the reader, the place and the need, so you know which programs belong and which don’t. The others are too broad to answer in two pages.',
        },
      },
      {
        say: 'Next, sources. Start with the county’s facts. USDA’s Census of Agriculture, taken every five years, has a profile of every county. The latest is 2022.',
        board: {
          title: 'Your sources',
          lines: [
            'Census of Agriculture county profile (NASS)',
            'NASS Quick Stats for more detail',
            'farmers.gov: the service center locator',
            'FSA, NRCS and RMA pages for your state',
            'Your state SNAP agency, if your reader is a family',
          ],
        },
      },
      {
        check: {
          ask: 'You need the number of farms in your county and their size. Where do you look first?',
          replies: ['The Census of Agriculture county profile', 'A crop insurance policy', 'The Federal Register'],
          right: 0,
          why: 'The Census of Agriculture counts farms, land, crops, livestock and sales for every county. NASS posts a one-page profile for each.',
        },
      },
      {
        solve: {
          title: 'How many farms are small?',
          prompt: 'For practice: a county profile lists 1,240 farms. Of them, 310 have fewer than 50 acres. What percent of the county’s farms are under 50 acres?',
          answer: 25,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['25%'],
          hints: [
            'Divide the small farms by all farms.',
            '310 ÷ 1,240 = 0.25.',
          ],
          solution: '310 ÷ 1,240 = 0.25, so 25 percent of the farms are under 50 acres.',
          after: 'A quarter small farms: microloans and EQIP may matter more there than PLC elections.',
        },
      },
      { say: 'Numbers like that steer the guide. A county of big grain farms and one of small vegetable farms need different programs up front.' },
      { say: 'Look at the profile’s top crops and livestock too. They tell you which agency and which programs your reader will meet most often.' },
      {
        say: 'Now the dates. Put four of them in your own calendar today, so the project moves.',
        board: {
          title: 'Plan, do, check, show',
          lines: [
            '13 Plan: county, reader, question, sources',
            '14 Do: gather the facts and draft',
            '15 Check: fact-check and test with your reader',
            '16 Show: finish, deliver, and name it on a résumé',
          ],
        },
      },
      { say: 'Keep the scope small. Two pages. If you find twelve programs, choose the four to six that fit your reader best and leave the rest.' },
      { say: 'One rule from the start: your guide points people to programs and offices. It never says they qualify. Only the agency decides that.' },
      {
        note: {
          prompt: 'Write your plan: the county, the reader, the one-line question, three sources, and your four dates.',
          example: 'Marion County. Reader: my cousin, starting a market garden. Question: what help is there for a new small farm here? Sources: census profile, farmers.gov, NRCS state page.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you gather the facts and write the first draft.' },
    ],
    recap: [
      'The project: a two-page program guide for one real county and one real reader, with one question from the reader’s side.',
      'Start with the Census of Agriculture county profile, then farmers.gov, the agencies’ state pages and the SNAP agency.',
      'Keep it to four to six programs, set four dates, and never say anyone qualifies: only the agency decides.',
    ],
    words: [
      { term: 'Census of Agriculture', means: 'USDA’s count of every U.S. farm and ranch, taken every five years' },
      { term: 'NASS', means: 'National Agricultural Statistics Service: the USDA agency that runs the census and surveys' },
      { term: 'county profile', means: 'a one-page summary of a county’s census numbers' },
      { term: 'scope', means: 'what a project covers, and what it leaves out on purpose' },
    ],
    homework: {
      deed: 'Write your program guide plan and find your county profile',
      how: 'Choose your county and reader and write the one-line question. Find your county’s 2022 Census of Agriculture profile on the NASS site and save it. Write a half-page plan: county, reader, question, sources and the four dates, and put the dates in your calendar.',
      link: 'https://www.nass.usda.gov/AgCensus/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agsc302-14',
    title: 'Your project: gathering the facts and the first draft',
    minutes: 14,
    goals: [
      'Build a data sheet where every number has a source and a date',
      'Match programs to your reader and the county',
      'Write a first draft in the guide’s shape',
    ],
    steps: [
      {
        say: 'Today you do the work: a data sheet of facts, the programs that fit, and a rough first draft. Rough is fine. A draft is for fixing.',
        board: {
          title: 'Lesson 14: Facts and First Draft',
          lines: [
            'A data sheet: every number with its source and date',
            'Programs matched to your reader',
            'A first draft in the guide’s shape',
          ],
        },
      },
      {
        say: 'Open a spreadsheet. One row per fact. That habit is what lets you check everything next lesson in minutes, not hours.',
        board: {
          title: 'Your data sheet',
          lines: [
            'Fact · Number · Unit',
            'Source · Date you read it · Link',
            'One row each; no number without a source',
          ],
        },
      },
      {
        say: 'From the county profile, pull five numbers: farms, land in farms, average size, the top crops or livestock, and the value of sales.',
        board: {
          title: 'The county in five numbers',
          lines: [
            'Number of farms',
            'Land in farms (acres)',
            'Average farm size',
            'Top crops or livestock',
            'Market value of products sold',
          ],
        },
      },
      { say: 'Then note the office. The service center locator gives the address, phone and hours of FSA and NRCS for the county.' },
      {
        solve: {
          title: 'Average farm size',
          prompt: 'For practice: the county has 362,000 acres in farms and 1,240 farms. What is the average farm size, in acres? Round to one decimal.',
          answer: 291.9,
          tolerance: 0.1,
          unit: 'acres',
          hints: [
            'Average = land in farms ÷ number of farms.',
            '362,000 ÷ 1,240 = ?',
          ],
          solution: '362,000 ÷ 1,240 = 291.9 acres. The census prints its own average too; if yours differs much, check the numbers you copied.',
        },
      },
      { say: 'Compare with the nation. The 2022 census put the U.S. average farm at about 460 acres. Saying how your county differs is a useful line.' },
      {
        lab: {
          title: 'Laying out your county on the farm map',
          at: 1,
          intro: 'Come to the farm map. Leilani lays a blank county over it. Let’s mark what your reader needs to see.',
          steps: [
            {
              do: 'Pin the USDA service center',
              see: 'One pin in the county seat. Leilani writes on the card: FSA and NRCS, the same building in most counties. Address and phone go in your guide.',
            },
            {
              do: 'Shade the main farming',
              see: 'Most of the county shades green for small vegetable and hay farms; a strip along the river shades gold for grain.',
            },
            {
              do: 'Match a program to a small vegetable grower',
              ask: 'Your reader is starting a small vegetable farm. Which program belongs near the top of the guide?',
              replies: ['PLC on corn base acres', 'An FSA microloan', 'CRP general signup'],
              right: 1,
              why: 'A new small farm most often needs startup money. Microloans are built for it; PLC needs base acres and CRP takes land out of crops.',
            },
            {
              do: 'Match one more',
              ask: 'Which would also fit a new vegetable grower who wants to protect soil and stretch the season?',
              replies: ['EQIP, for cover crops or a high tunnel', 'A tariff', 'ARC-CO'],
              right: 0,
              why: 'EQIP cost-shares practices like cover crops and, in many states, seasonal high tunnels for growing vegetables longer.',
            },
          ],
          record: 'Write the four to six programs you chose for your own reader, and one line on why each fits.',
          after: 'That list is the heart of your guide. Everything else frames it.',
        },
      },
      {
        say: 'Now the shape of the draft. Two pages, in this order.',
        board: {
          title: 'The guide’s shape',
          lines: [
            'Who this is for, and the question it answers',
            'The county in five numbers',
            'Programs: what it does · who it fits · how to start',
            'Where to go: office, address, phone, hours',
            'A note: a guide, not an eligibility decision',
          ],
        },
      },
      { say: 'Each program gets three short lines and a link. Readers scan. Bold the program name, then: what it does, who it fits, how to start.' },
      {
        check: {
          ask: 'Which program entry is best for your guide?',
          replies: ['A paragraph of the law’s history', 'EQIP: pays part of conservation costs; fits soil or water problems; start at NRCS', 'EQIP is a good program.'],
          right: 1,
          why: 'It says what it does, who it fits and how to start, in plain words. A reader can act on it.',
        },
      },
      { say: 'Spell out every acronym the first time: Farm Service Agency, FSA. Your reader didn’t sit through this class.' },
      { say: 'You may call the county office with general questions. Staff answer them every day. Say who you are and that it’s a guide for a class.' },
      { say: 'Don’t ask about a real person’s case without them there. Their records are theirs, and the office won’t share them anyway.' },
      { say: 'Copy deadlines with care. Sign-up dates change each year, so write “check the current date” where you aren’t sure.' },
      {
        check: {
          ask: 'You can’t find this year’s signup deadline for a program. What should the draft say?',
          replies: ['Guess last year’s date', 'Leave the program out', 'Give the office to call, and mark the date “check current deadline”'],
          right: 2,
          why: 'An honest gap beats a wrong date. Point the reader to whoever knows, and flag it so you check it again in lesson 15.',
        },
      },
      {
        explain: {
          ask: 'Why should every number in your guide have its source and the date you read it on your data sheet?',
          look: ['source', 'date', 'check', 'change', 'trust'],
          model: 'Numbers and rules change, and I will forget where I found them. With the source and date, I can check each one quickly, update it later, and show a reader where it came from, so they can trust it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: check every fact and test the draft on your real reader.' },
    ],
    recap: [
      'Keep a data sheet: one row per fact, with its source, the date read and a link.',
      'Choose four to six programs that fit the reader, each in three lines: what it does, who it fits, how to start.',
      'Spell out acronyms, give the office’s address and phone, flag any date you couldn’t confirm.',
    ],
    words: [
      { term: 'data sheet', means: 'a table of every fact used, with its source and date' },
      { term: 'first draft', means: 'a complete but rough version written to be fixed' },
      { term: 'service center', means: 'the local USDA office, often home to FSA and NRCS' },
      { term: 'high tunnel', means: 'an unheated plastic-covered hoop house that lengthens the growing season' },
    ],
    homework: {
      deed: 'Build your data sheet and write the first draft of your guide',
      how: 'In a spreadsheet, enter at least eight facts about your county with source, date and link. Pick four to six programs for your reader. Write a first draft of the two-page guide in the shape from class, in a document you can share.',
      link: 'https://quickstats.nass.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agsc302-15',
    title: 'Your project: checking facts and testing with a reader',
    minutes: 14,
    goals: [
      'Fact-check every number and program in your draft',
      'Rewrite official language in plain words',
      'Test the guide on a real reader and fix what they stumble on',
    ],
    steps: [
      {
        say: 'Today you check and improve. Professionals never show a first draft. Editors, auditors and analysts all check their work before anyone sees it.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Fact-check every number and program',
            'Plain language',
            'A reader test, then fix what you learned',
          ],
        },
      },
      {
        say: 'First, the facts. Go down your data sheet, row by row, and do four things to each.',
        board: {
          title: 'Fact-check each row',
          lines: [
            'Back to the source: does it say exactly this?',
            'Is it the latest? (census year, this year’s program)',
            'Units right: acres, dollars, percent?',
            'Redo any math yourself',
          ],
        },
      },
      {
        solve: {
          title: 'A change between censuses',
          prompt: 'Your county had 1,380 farms in the 2017 census and 1,240 in 2022. By what percent did the number of farms fall? Round to one decimal.',
          answer: 10.1,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['10.1%'],
          hints: [
            'The drop: 1,380 − 1,240 = 140 farms.',
            'Divide by where it started: 140 ÷ 1,380.',
          ],
          solution: '1,380 − 1,240 = 140. 140 ÷ 1,380 = 0.1014, a fall of about 10.1 percent. Divide by the OLD number, not the new one.',
          after: 'Dividing by 1,240 would give 11.3, a common slip. You caught it.',
        },
      },
      { say: 'The mistakes I see most: an old number labeled as current, a program that ended or was renamed, and a deadline copied from last year.' },
      {
        check: {
          ask: 'The program page you used was last updated years ago. What do you do?',
          replies: ['Use it; government pages are always right', 'Find a current page or call the office to confirm', 'Delete the program from the guide'],
          right: 1,
          why: 'Programs change with new laws. Confirm it still runs and what its rules are now. Only drop it if it has truly ended.',
        },
      },
      {
        say: 'Second, plain language. Official pages are written for lawyers. Your reader needs everyday words.',
        board: {
          title: 'Plain language',
          lines: [
            'Short sentences, one idea each',
            'Common words: “use,” not “utilize”',
            'Acronyms spelled out the first time',
            'Numbers with their units',
          ],
        },
      },
      { say: 'Federal agencies are asked to write plainly too, under the Plain Writing Act. You’re doing what the best of them do.' },
      { say: 'Read each sentence aloud. Where you run out of breath or stumble, the sentence is too long. Cut it in two.' },
      {
        code: {
          title: 'Rewrite it plainly',
          kind: 'write',
          prompt: 'Rewrite this for a new farmer, in 3 to 6 short sentences. Spell out the Farm Service Agency, and lose “pursuant” and “contingent.”',
          starter: 'Pursuant to the provisions of the farm bill, eligible producers with base acres may elect ARC-CO or PLC at the FSA, contingent upon compliance with AD-1026 and timely FSA-578 submission.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Spells out the Farm Service Agency', uses: 'Farm Service Agency' },
            { name: 'No “pursuant” or “contingent”', lacks: 'pursuant|contingent', flags: 'i' },
            { name: 'Explains base acres', uses: 'base acres', flags: 'i' },
          ],
          hints: [
            'Start with who this is for: if your land has base acres, which are an old record of crop acres.',
            'Then the choice (ARC-CO or PLC) at the Farm Service Agency, and the two things she must do: sign the conservation form and report her acres on time.',
          ],
          solution: 'If your farm has base acres, you can sign up for one of two payment programs. Base acres are an old record of the crops grown on the land. Each year you choose ARC-CO or PLC at your county Farm Service Agency office. To stay eligible, sign the conservation form, AD-1026. Then report your planted acres on time each summer.',
          review: 'Short sentences, every term explained, the two duties clear, and no legal words left in.',
          after: 'Same facts, and now a new farmer can act on them.',
        },
      },
      {
        say: 'Third, the reader test. Hand the draft to your real reader. Give them a task, then watch. Don’t explain; that’s the test.',
        board: {
          title: 'The reader test',
          lines: [
            'Task: “Find where you’d go first, and why.”',
            'Watch and time it; don’t help',
            'Ask: what is it for? what first? what confused you?',
            'Write their answers down, word for word',
          ],
        },
      },
      { say: 'Then fix in this order: wrong facts first, then what confused them, then how it looks. Looks matter least.' },
      { say: 'Five minutes of watching teaches more than an hour of guessing. People who design websites and forms test this way every day.' },
      {
        check: {
          ask: 'Your reader stopped at the words “base acres” and asked what they mean. What is the best fix?',
          replies: ['Add a short plain definition the first time it appears', 'Tell them in person and leave the page', 'Bold the words'],
          right: 0,
          why: 'Every reader who comes after will stall in the same place. Fix the page, not the person: define it in one plain line.',
        },
      },
      { say: 'Keep a change log: what you changed and why. It takes two minutes, and in an interview it proves you can take feedback.' },
      { say: 'If you can, test a second reader after the fixes. When they find what they need faster, you have a result you can name.' },
      {
        note: {
          prompt: 'Write two change-log lines: what your reader stumbled on, and what you changed because of it.',
          example: 'Reader didn’t know what NRCS was. Added “Natural Resources Conservation Service, the USDA office for soil and water help.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: finish it, hand it over, and learn to say what you did in one strong line.' },
    ],
    recap: [
      'Fact-check every row: back to the source, the latest version, the units, and the math redone yourself.',
      'Write plainly: short sentences, common words, acronyms spelled out, numbers with units.',
      'Test with a real reader, fix facts first, then confusion, then looks, and keep a change log.',
    ],
    words: [
      { term: 'fact-check', means: 'checking each claim against its source before publishing' },
      { term: 'plain language', means: 'writing the reader can understand the first time they read it' },
      { term: 'reader test', means: 'watching a real reader use a document to find where it fails' },
      { term: 'change log', means: 'a list of changes made and why' },
    ],
    homework: {
      deed: 'Fact-check your guide and test it with your real reader',
      how: 'Check every row of your data sheet against its source and fix what is wrong or old. Rewrite any official wording plainly. Give the draft to your reader with one task, watch without helping, write down where they stalled, and fix it. Keep a change log.',
      link: 'https://www.plainlanguage.gov/guidelines/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agsc302-16',
    title: 'Your project: finishing, sharing and what comes next',
    minutes: 13,
    goals: [
      'Finish the guide and deliver it to a real reader',
      'Name the project in a strong résumé line and an interview story',
      'Choose a next step in farm policy work or study',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the guide, put it in someone’s hands, and learn to say what you did so it counts for you.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The final pass',
            'Deliver it to a real reader',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The final pass is a checklist. Go down it once, slowly.',
        board: {
          title: 'Final checklist',
          lines: [
            'Title, your name, the date',
            'Every program: what, who, how to start, link',
            'Office address and phone checked this week',
            'Sources listed at the foot, with dates',
            '“A guide, not an eligibility decision or advice”',
          ],
        },
      },
      { say: 'Save it as a PDF too, so it looks the same on every screen and prints cleanly. Name the file so a stranger knows what it is.' },
      { say: 'Then deliver it. Hand it to your reader, email it to the extension office, or share it with a club. A guide nobody reads is still a draft.' },
      { say: 'Send it with a short note: who you are, what it is, and that they may share it. Ask for one line back if it helped.' },
      {
        check: {
          ask: 'Which shows your finished guide best to a future employer?',
          replies: ['Saying you did a class project', 'A PDF in your portfolio, with a line on who used it and what changed', 'Keeping it private until it’s perfect'],
          right: 1,
          why: 'A real document they can see, plus who used it and the result, is proof. A claim without the thing itself is easy to forget.',
        },
      },
      {
        say: 'On a résumé, one line: a strong verb, what you made, for whom, and a result with a number.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Verb: researched, wrote, built, tested',
            'What: a two-page USDA program guide',
            'For whom: new farmers in one real county',
            'Result: a number, e.g., time to find help cut 10 → 2 min',
          ],
        },
      },
      {
        solve: {
          title: 'Your result as a number',
          prompt: 'Before your fixes, your reader took 10 minutes to find the right office. After them, a second reader took 2 minutes. By what percent did the time fall?',
          answer: 80,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['80%'],
          hints: [
            'The drop: 10 − 2 = 8 minutes.',
            'Divide by where it started: 8 ÷ 10.',
          ],
          solution: '10 − 2 = 8 minutes saved. 8 ÷ 10 = 0.8, an 80 percent cut. A small test, honestly reported, is still a real result.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write the résumé entry for your guide: one or two lines, starting with a strong verb, naming the county and the reader, with a result in numbers.',
          starter: 'Responsible for doing a farm policy project for class.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Researched|Wrote|Built|Created|Designed|Tested|Produced)\\b' },
            { name: 'Names a county', uses: 'county', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'No “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Begin with “Researched and wrote” and say what the guide was and for whom.',
            'Finish with your result: how many programs, or how much faster readers found help.',
          ],
          solution: 'Researched and wrote a two-page guide to six USDA farm and food programs for new farmers in Marion County. Tested it with two readers and cut the time to find the right office from 10 minutes to 2.',
          review: 'A strong verb first, a concrete thing, a real reader and place, and a result in numbers, with nothing padded.',
          after: 'That line opens a conversation in an interview. Now be ready to tell the story behind it.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. People call it STAR. Two minutes, no more.' },
      { say: 'Say what went wrong, too, and what you fixed. “My first draft used jargon; my reader test caught it” shows judgment, not weakness.' },
      {
        say: 'And what next? Farm policy work is wide open, from county offices to Washington.',
        board: {
          title: 'Next steps',
          lines: [
            'AGSC 303: the capstone, a whole-farm plan',
            'USDA student jobs through the federal Pathways program',
            'Extension internships and volunteering, 4-H',
            'Follow the next farm bill and the 2027 census',
          ],
        },
      },
      { say: 'Keep your guide alive. Set a reminder for the next sign-up season to check its dates, and refresh its numbers when the 2027 census comes out.' },
      {
        check: {
          ask: 'You want paid, real experience in a USDA office while you study. What should you look for?',
          replies: ['A USDA student job through the Pathways program', 'A crop insurance policy', 'A CRP contract'],
          right: 0,
          why: 'The federal Pathways program hires students into agencies such as FSA and NRCS. Extension offices also take interns.',
        },
      },
      { say: 'You began this class thinking the farm bill was a farm law. Now you can read it, cost it, explain it, and help a real person find their door.' },
      {
        explain: {
          ask: 'An interviewer says, “Tell me about your program guide.” Answer in three or four sentences.',
          look: ['county', 'reader', 'programs', 'tested', 'result'],
          model: 'A friend was starting a small farm and didn’t know where to get help, so I wrote a two-page guide to USDA programs for our county. I pulled the census numbers, matched six programs, and checked every fact. My first reader got lost on jargon, so I rewrote it plainly, and the next reader found the right office in two minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'Thank you for this semester in the Hayloft. Go find someone who needs your guide, and hand it over.' },
    ],
    recap: [
      'Finish with a checklist: title, date, programs in three lines each, a checked office, dated sources and a not-advice note.',
      'Deliver it to a real reader; a guide nobody reads is still a draft.',
      'Name it in a résumé line with a strong verb and a number, tell the STAR story, and pick a next step such as AGSC 303 or Pathways.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of real work you can show an employer' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'Pathways program', means: 'the federal program that hires students and recent graduates into agencies' },
      { term: 'deliverable', means: 'the finished thing handed to the person it was made for' },
    ],
    homework: {
      deed: 'Finish your program guide, deliver it, and write your résumé line',
      how: 'Run the final checklist and save the guide as a PDF. Give or email it to your real reader, or to your county extension office with a short note. Write your résumé line and practice your two-minute STAR story aloud once, recorded on your phone.',
      link: 'https://www.usajobs.gov/help/working-in-government/unique-hiring-paths/students/',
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
  {
    ask: 'Under revenue protection, the harvest price is higher than the projected price. Which price sets the dollar guarantee?',
    replies: [
      'The projected price',
      'The harvest price, the higher of the two',
      'The average of the two',
      'Whichever the agent chooses',
    ],
    right: 1,
    why: 'Revenue protection uses the higher of projected and harvest price for the guarantee. With the harvest price exclusion it would stay at the projected price.',
  },
  {
    ask: 'Practice rules: ARC-CO benchmark revenue $500, guarantee 86%, cap 10%. Actual county revenue is $400 an acre. What is the payment rate per acre, before the 85% factor?',
    replies: [
      '$100',
      '$86',
      '$50',
      '$30',
    ],
    right: 3,
    why: 'Guarantee: 86% × $500 = $430. $430 − $400 = $30, which is under the $50 cap (10% of $500), so the rate is $30.',
  },
  {
    ask: 'A tariff rises from 10% to 15%. Which statement is correct?',
    replies: [
      'It rose 5 percentage points, a 50 percent increase',
      'It rose 5 percent',
      'It rose 50 percentage points',
      'It rose 15 percent',
    ],
    right: 0,
    why: '15 − 10 = 5 percentage points. As a share of the old rate, 5 ÷ 10 = 0.5, a 50 percent increase.',
  },
  {
    ask: 'Wheat sold for $4.00 when the CPI was 200. The CPI is now 300. What is that price in today’s dollars?',
    replies: [
      '$2.67',
      '$4.00',
      '$6.00',
      '$7.00',
    ],
    right: 2,
    why: '$4.00 × 300 ÷ 200 = $6.00. If wheat sells for less than $6.00 today, its real price has fallen.',
  },
  {
    ask: 'A rancher’s pasture was hurt by a qualifying drought and he had to buy hay. Which program should you point him to first?',
    replies: [
      'PLC, at the FSA office',
      'The Livestock Forage Disaster Program, at the FSA office',
      'SNAP, at the state agency',
      'CRP general signup',
    ],
    right: 1,
    why: 'LFP pays livestock producers for grazing losses from qualifying drought. He applies at his county FSA office, which decides eligibility.',
  },
  {
    ask: 'A new farmer’s form promises not to farm highly erodible land without a plan or drain wetlands. Most USDA benefits depend on it. Which form is it?',
    replies: [
      'FSA-578, the acreage report',
      'AD-2047, customer data',
      'CCC-941, income certification',
      'AD-1026, conservation compliance',
    ],
    right: 3,
    why: 'AD-1026 certifies compliance with the highly erodible land and wetland rules. Without it a farmer can lose most USDA program benefits.',
  },
  {
    ask: 'Hail damages a farmer’s insured corn. What should he do first?',
    replies: [
      'Replant the field right away',
      'Wait until harvest to tell anyone',
      'Give notice of damage within 72 hours and leave the crop for the adjuster',
      'Raise his coverage level for this year',
    ],
    right: 2,
    why: 'The policy asks for notice within 72 hours of finding damage, and the damaged crop must not be destroyed or replanted until the adjuster says so.',
  },
  {
    ask: 'An NRCS planner is writing a conservation plan with a farm family. Who decides which practices go into it?',
    replies: [
      'The family who own or run the farm',
      'The NRCS planner alone',
      'The county commissioners',
      'Whichever practice EQIP pays most for',
    ],
    right: 0,
    why: 'Conservation planning is voluntary. NRCS lays out options with costs and benefits, and the owner or operator decides.',
  },
  {
    ask: 'Where are proposed federal rules published, so that anyone can comment on them?',
    replies: [
      'In the Census of Agriculture',
      'In a crop insurance policy',
      'In the CBO score',
      'In the Federal Register, with comments taken at regulations.gov',
    ],
    right: 3,
    why: 'Agencies publish proposed rules in the Federal Register and take comments, often for 30 to 60 days, at regulations.gov.',
  },
  {
    ask: 'In your program guide, what should you say about whether a reader qualifies for a program?',
    replies: [
      'That they qualify, if your estimate says so',
      'That only the agency decides; the guide points them to the right office',
      'Nothing about offices, to keep it short',
      'That they should not apply unless sure',
    ],
    right: 1,
    why: 'A guide gives a good first answer and the right door. Eligibility and amounts are decided only by the agency, under its full rules.',
  },
];
