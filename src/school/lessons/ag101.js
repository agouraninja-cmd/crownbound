// AG 101 — Intro to Agriculture. Professor Tobias Brannock, the Calving Stalls (the
// Great Barn, Greenmantle). The farm-to-plate chain, the kinds of crop and livestock
// farm, what limits a farm (weather, land, water, money), and the careers and paths
// into agriculture. Its stations: 0 the demonstration table, 1 the stalls (Dessa, the
// stable hand: a calf and two ewes), 2 the feed bench (Lorne, the herd technician: his
// records). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ag101-1',
    title: 'Where food comes from: the farm-to-plate chain',
    minutes: 12,
    goals: [
      'Name the links of the chain that carries a food from field to plate',
      'Explain why a farmer keeps only a small part of what you pay at the store',
      'Work out how much finished product a raw crop makes',
    ],
    steps: [
      {
        say: "Welcome to the Calving Stalls. I'm Professor Brannock. Mind the straw. There's a calf in the end stall, and she's the real teacher here.",
        board: {
          title: 'AG 101 · Lesson 1: The farm-to-plate chain',
          lines: [
            'Every food has a journey',
            'Inputs → farm → storage → processing → store → plate',
            'Each link adds cost and takes a share',
            'Today: follow milk and wheat, link by link',
          ],
        },
      },
      { say: 'I grew up on a dairy. Every morning of my life, milk left our farm in a truck. For years I had no idea where it went next.' },
      { say: 'Most people never find out. They see the carton in the cooler. Today you learn everything that happened before the carton.' },
      {
        say: 'Start with a glass of milk. A cow eats feed and makes milk. The milk is cooled right away and picked up by a tanker truck.',
        board: {
          title: 'A glass of milk: the chain',
          lines: [
            '1. Farm: cow is milked, milk cooled in a bulk tank',
            '2. Truck: a refrigerated tanker collects it every day or two',
            '3. Plant: tested, pasteurized, bottled',
            '4. Store: delivered cold to the shelf',
            '5. Plate: you pour it',
          ],
        },
      },
      { say: 'Pasteurizing means heating milk to kill disease germs. The usual way is 161°F for 15 seconds. Then it is chilled again fast.' },
      { say: "Notice the cold. From the cow to your fridge, milk is kept cold the whole way. That's called the cold chain, and one warm hour can spoil a load." },
      {
        lab: {
          title: 'Follow a glass of milk',
          at: 0,
          intro: 'Come over to the demonstration table. I have a glass of milk and four tags, one for each stop on its trip. We will lay them in order.',
          steps: [
            {
              do: 'Pick up the first tag',
              see: 'It reads "Bulk tank, 38°F." Dessa filled it this morning. The milk was chilled within minutes of leaving the cow, and it stays that cold.',
            },
            {
              do: 'Pick up the second tag',
              ask: 'The second tag reads "Tanker truck." What does the truck have to do to protect the milk?',
              replies: ['Keep it cold the whole trip', 'Keep it warm so it stays liquid', 'Drive it only at night'],
              right: 0,
              why: 'Warm milk lets bacteria multiply fast. The truck is refrigerated, and the plant tests every load before it is accepted.',
            },
            {
              do: 'Pick up the third tag',
              see: 'It reads "Plant: 161°F for 15 seconds." The milk is pasteurized, then chilled, then poured into jugs. A cow made it on Monday and it can be on a shelf by Wednesday.',
            },
            {
              do: 'Pick up the last tag',
              ask: 'Where do the farmer, the trucker, the plant and the store each get paid?',
              replies: ['The government pays all of them', 'Only the store is paid', 'From the price you pay at the register'],
              right: 2,
              why: 'Everything paid along the chain comes out of what the shopper pays. Each link keeps a share, so the farmer gets only part of it.',
            },
          ],
          record: 'In your own words: name each stop a glass of milk makes, from the cow to your fridge.',
          after: 'Four tags, four stops. Every food you eat has a chain like this, and some are much longer.',
        },
      },
      {
        check: {
          ask: 'A truck of milk sits in the sun for several hours before reaching the plant. What is the main danger?',
          replies: ['The milk turns into butter', 'Bacteria multiply in the warm milk', 'The cow stops making milk'],
          right: 1,
          why: 'Warm milk is a perfect home for bacteria. That is why the cold chain never breaks, from the farm tank all the way to your fridge.',
        },
      },
      {
        say: "Now a food that grows in a field: wheat. It's a seed, so the chain starts with the seed and with everything the farmer has to buy first.",
        board: {
          title: 'A loaf of bread: the chain',
          lines: [
            'Inputs: seed, fertilizer, fuel, labor, land',
            'Farm: plant in fall or spring, harvest in summer',
            'Elevator: grain is stored dry until it is sold',
            'Mill: grain becomes flour',
            'Bakery → store → plate',
          ],
        },
      },
      { say: 'Inputs are what a farm buys before it can sell anything. Seed, fertilizer, fuel, feed, and rent or loan payments on the land.' },
      { say: 'A grain elevator is the tall concrete tower you see by the railroad. Farmers bring grain there, it is stored dry, and it ships out by rail or truck.' },
      { say: 'A mill rolls and sifts the grain into flour. Bakers buy the flour, make the loaf, and a truck carries it to the store.' },
      {
        check: {
          ask: 'Which of these is an INPUT, not a product, on a wheat farm?',
          replies: ['Fertilizer', 'Flour', 'A loaf of bread'],
          right: 0,
          why: 'Inputs go into growing the crop: seed, fertilizer, fuel. Flour and bread are what the crop turns into further down the chain.',
        },
      },
      {
        say: 'Here is a hard truth. Of each dollar spent on food in the U.S., the farm gets well under a quarter. The rest pays for the other links.',
        board: {
          title: 'Who gets the food dollar',
          lines: [
            'Farm: a small share',
            'Processing, packaging, transport',
            'Wholesale, retail, restaurants',
            'The more steps, the smaller the farm share',
            'Fresh apple: few steps. Boxed cereal: many',
          ],
        },
      },
      { say: 'That is why a farmer can lose money in the same year a shopper complains of high prices. The two are far apart on the chain.' },
      {
        say: 'Now some arithmetic. A bushel of wheat weighs 60 pounds. If a mill turns 70 percent of the grain, by weight, into white flour, how much flour is that?',
        board: {
          title: 'Yield through the chain',
          lines: [
            '1 bushel of wheat = 60 lb',
            'White flour: about 70% of the grain by weight',
            '60 × 0.70 = 42 lb of flour',
            'The rest, the bran and germ, is not wasted',
            'It goes on to feed animals and other products',
          ],
        },
      },
      {
        solve: {
          title: 'Flour from a truckload',
          prompt: 'A farmer hauls 500 bushels of wheat to the elevator. A bushel weighs 60 lb, and a mill turns 70% of the grain by weight into white flour. How many pounds of flour is that?',
          answer: 21000,
          tolerance: 100,
          unit: 'lb of flour',
          hints: [
            'First turn bushels into pounds: 500 × 60 = ?',
            'That is 30,000 lb of wheat. Now take 70% of it: 30,000 × 0.70.',
          ],
          solution: '500 bushels × 60 lb = 30,000 lb of wheat. 30,000 × 0.70 = 21,000 lb of white flour. The other 9,000 lb is bran and germ, which go to other uses.',
          after: 'Twenty-one thousand pounds of flour from one truckload. That is a lot of bread.',
        },
      },
      {
        note: {
          prompt: 'Pick a food you ate today and write out its chain, from the farm to your plate. How many links can you name?',
          example: 'Cereal: farm grows oats and corn, the elevator stores them, a plant cooks and boxes them, a truck brings the box to the store.',
        },
      },
      { pause: PAUSE },
      { say: 'So when you eat, you are at the end of a long line of people. The farm is only the first link, and the one everything else depends on.' },
    ],
    recap: [
      'Food travels a chain: inputs, farm, storage, processing, transport, store, plate.',
      'Milk and other fresh foods depend on the cold chain: kept cold from farm to fridge.',
      'The farmer gets a small share of the food dollar, because every link takes part of it.',
      'Yield math carries a crop through the chain: bushels to pounds to flour.',
    ],
    words: [
      { term: 'input', means: 'what a farm buys to grow a crop or raise animals: seed, feed, fertilizer, fuel' },
      { term: 'cold chain', means: 'keeping a food cold at every step from the farm to your kitchen' },
      { term: 'pasteurization', means: 'heating milk briefly to kill disease germs, then chilling it' },
      { term: 'grain elevator', means: 'a tall storage building where farmers deliver and sell grain' },
      { term: 'processing', means: 'turning a raw farm product into food, such as grain into flour' },
      { term: 'bushel', means: 'a measure of grain by volume, equal to 60 pounds of wheat' },
    ],
    homework: {
      deed: 'Trace one food in your kitchen back to its farm',
      how: 'Pick one food from your fridge or pantry. Read the label for the company, then search its website or the food itself (a carton of milk shows a plant code, a bag of rice names a mill). Write down every link you can find from the farm to your plate. Then add the one link you could not find.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ag101-2',
    title: 'Crops, livestock and the many kinds of farm',
    minutes: 12,
    goals: [
      'Sort farm products into crops and livestock and name the main kinds of each',
      'Tell a commodity farm from a specialty farm',
      'Compare two crops by what they earn per acre',
    ],
    steps: [
      {
        say: "Last time we followed food down the chain. Today we go back to the first link and ask: what kind of farm is that, exactly?",
        board: {
          title: 'AG 101 · Lesson 2: Kinds of farm',
          lines: [
            'Crops: row crops, forage, fruits and vegetables',
            'Livestock: beef, dairy, hogs, poultry, sheep',
            'Commodity or specialty',
            'Mixed farms and who owns them',
          ],
        },
      },
      { say: 'There is no one farm. There are nearly two million in the U.S., and a corn farm in Iowa has little in common with a dairy in Vermont.' },
      {
        say: 'Start with crops. Farmers split them into groups by how they are grown and used.',
        board: {
          title: 'The main crop groups',
          lines: [
            'Row crops: corn, soybeans, cotton, sorghum',
            'Small grains: wheat, oats, barley',
            'Forage: hay, alfalfa, pasture grass for animals',
            'Specialty crops: fruits, vegetables, nuts, flowers',
          ],
        },
      },
      { say: 'Row crops are planted in rows wide enough for machines. Corn and soybeans cover more U.S. acres than anything else, and much of it feeds animals.' },
      { say: 'Forage is the quiet giant. Hay and pasture feed every cow, sheep and horse. Without forage, there is no beef or milk.' },
      {
        say: 'Now livestock: animals raised for food and fiber. Each has its own kind of farm.',
        board: {
          title: 'Livestock farms',
          lines: [
            'Beef cattle: cows and calves on pasture, then feedlots',
            'Dairy: cows milked once, twice or three times a day',
            'Hogs: pork, raised mostly in barns',
            'Poultry: broilers for meat, hens for eggs',
            'Sheep and goats: meat, wool, milk',
          ],
        },
      },
      {
        check: {
          ask: 'A farm grows alfalfa, cut and baled for cattle. What kind of crop is it?',
          replies: ['A specialty crop', 'A small grain', 'Forage'],
          right: 2,
          why: 'Alfalfa is grown for animals to eat, which makes it forage. Specialty crops are foods like berries and almonds, and small grains are wheat and oats.',
        },
      },
      { say: 'A commodity is a product farmers sell that is the same no matter who grew it. A bushel of corn is a bushel of corn, and the market sets one price.' },
      { say: 'Commodity farmers cannot charge more because theirs is nicer. They win by growing more per acre and by keeping costs low.' },
      { say: 'A specialty farm is different. A farmer who sells heirloom tomatoes at a market sets a price on quality and a face the customer knows.' },
      {
        say: 'Neither is better. Commodity farms feed people cheaply. Specialty farms earn more per acre, but need customers, time and often hand labor.',
        board: {
          title: 'Commodity vs specialty',
          lines: [
            'Commodity: same product, market price, large scale',
            'Specialty: a product with a story or a quality',
            'Commodity wins on cost and volume',
            'Specialty wins on price per unit and customers',
          ],
        },
      },
      { say: 'And who owns these farms? The large majority, the USDA says, are family farms: owned by a family that runs them.' },
      { say: 'Some are small and some are huge. The USDA counts a farm as any place that sells at least a thousand dollars of products a year, so the range is wide.' },
      { say: 'Many farms are mixed: crops and animals together. Grain feeds the animals and manure goes back on the fields.' },
      {
        say: 'Now a choice every row-crop farmer makes each spring: corn or soybeans? Compare what each earns after costs. Prices here are made up, not this year\'s.',
        board: {
          title: 'Corn vs soybeans, per acre (example)',
          lines: [
            'Corn: 180 bu × $4.50 = $810 income, $650 cost',
            'Soybeans: 55 bu × $11.00 = $605 income, $450 cost',
            'Profit = income − cost',
            'Corn: $160 · Soybeans: ?',
          ],
        },
      },
      {
        solve: {
          title: 'Which crop pays more per acre?',
          prompt: 'Using the board: corn earns $810 per acre and costs $650. Soybeans earn 55 bushels × $11.00 an acre and cost $450. How many dollars more per acre does corn earn than soybeans?',
          answer: 5,
          tolerance: 0.5,
          unit: 'dollars per acre',
          hints: [
            'Soybean income is 55 × 11 = $605. Subtract their $450 cost to get soybean profit.',
            'Soybeans: 605 − 450 = $155. Corn: 810 − 650 = $160. Take the difference.',
          ],
          solution: 'Corn profit = 810 − 650 = $160 per acre. Soybean income = 55 × 11 = $605, profit = 605 − 450 = $155. Corn earns $160 − $155 = $5 more per acre.',
          after: 'A five-dollar gap is nothing. That is why farmers watch prices closely and rotate between the two crops.',
        },
      },
      {
        check: {
          ask: 'Next spring, soybean prices jump and corn prices stay the same. What would a farmer weighing the two most likely do?',
          replies: ['Plant more corn', 'Plant more soybeans', 'Plant neither'],
          right: 1,
          why: 'Soybean profit per acre rose while corn stayed put, so soybeans win on the numbers. Farmers shift acres toward whatever pays better.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a commodity farm and a specialty farm?',
          look: ['commodity', 'specialty', 'price', 'market'],
          model: 'A commodity farm sells a product that is the same as everyone else\'s, so the market sets the price and the farm wins on volume and low cost. A specialty farm sells something distinct, so it can set a price on quality.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Crops fall into groups: row crops, small grains, forage and specialty crops.',
      'Livestock farms are beef, dairy, hog, poultry, and sheep or goat farms.',
      'A commodity is the same whoever grew it, so farms win on cost. Specialty farms win on quality and customers.',
      'Profit per acre is income minus cost, and farmers shift acres toward the better one.',
    ],
    words: [
      { term: 'row crop', means: 'a crop planted in rows for machines to work, such as corn or soybeans' },
      { term: 'forage', means: 'plants grown for animals to graze or eat as hay' },
      { term: 'commodity', means: 'a product that is the same no matter who grew it, sold at a market price' },
      { term: 'specialty crop', means: 'fruits, vegetables, nuts and similar crops grown for people' },
      { term: 'mixed farm', means: 'a farm that raises both crops and animals' },
      { term: 'family farm', means: 'a farm owned and run by a family' },
    ],
    homework: {
      deed: 'Visit a farmers market or a grocery produce aisle and sort what you see',
      how: 'Go to a farmers market, or a grocery store if no market is open. List ten farm products you see. Mark each as a crop or an animal product, and as a commodity or a specialty item. Ask one seller or read one label about where it was grown.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ag101-3',
    title: 'Weather, land and water: what limits a farm',
    minutes: 12,
    goals: [
      'Explain the idea of a limiting factor with a farm example',
      'Name how weather, land, water and money each limit what a farm can do',
      'Convert acres and inches of irrigation into gallons',
    ],
    steps: [
      {
        say: "A farmer's year is a long argument with things no one controls. Today we meet the four big limits: weather, land, water and money.",
        board: {
          title: 'AG 101 · Lesson 3: What limits a farm',
          lines: [
            'Weather: heat, cold, frost, rain, drought',
            'Land: how much, how good, how it lies',
            'Water: rain and irrigation',
            'Money: loans, costs, the cash to survive a bad year',
          ],
        },
      },
      { say: 'My uncle used to say a farmer is the only businessperson who buys everything retail, sells everything wholesale, and bets the year on the sky.' },
      {
        say: "Let's start with weather. Every crop has a growing season, the stretch between the last spring frost and the first fall frost.",
        board: {
          title: 'Weather and the season',
          lines: [
            'Growing season: last spring frost to first fall frost',
            'Frost kills tender plants',
            'Too much rain: floods, disease, late planting',
            'Too little rain: drought',
            'Hail, wind and heat can ruin a crop in an hour',
          ],
        },
      },
      { say: 'That is why corn grows in Iowa and oranges in Florida. A long warm season suits one, and a frost-free winter suits the other.' },
      { say: 'The USDA publishes a plant hardiness zone map, based on each area\'s average coldest winter night. Gardeners use it to choose plants that will survive.' },
      {
        say: 'Weather is the one limit a farmer can never buy off. Next: land. How much of it, and how good?',
      },
      { say: 'An acre is 43,560 square feet, a bit smaller than a football field. Farms are counted in acres, and land is often the biggest cost of starting.' },
      { say: 'Land also varies in quality. Deep, level, well-drained soil grows far more than a thin, stony hillside. Soil gets its own class next term.' },
      {
        lab: {
          title: 'The barrel with the short stave',
          at: 0,
          intro: 'Come over to the demonstration table. This barrel is built of staves, and each stave is a different height. Fill it and watch where it leaks.',
          steps: [
            {
              do: 'Read the label on each stave',
              see: 'The staves read Water, Sunlight, Nitrogen, Phosphorus and Warmth. Nitrogen is cut about half as high as the rest, and Phosphorus is a little shorter than the other three.',
            },
            {
              do: 'Pour water into the barrel',
              see: 'The water climbs fast, then pours out over the top of the Nitrogen stave. The tall staves never matter. The level stops where the shortest one ends.',
            },
            {
              do: 'Predict a fix',
              ask: 'A farmer adds more water to a nitrogen-starved field. What happens to the yield?',
              replies: ['Almost nothing: nitrogen is still the limit', 'It doubles', 'It falls to zero'],
              right: 0,
              why: 'The crop can only use water as far as the scarcest thing allows. Fix the shortest stave, nitrogen, and the whole barrel holds more.',
            },
            {
              do: 'Lengthen the Nitrogen stave',
              see: 'Now the barrel fills until the next shortest stave, Phosphorus, is reached. Fix one limit and the next one shows up. Farming is that game forever.',
            },
          ],
          record: 'In your own words: what is a limiting factor, and what does fixing one do?',
          after: 'A German chemist, Justus von Liebig, taught this in the 1800s. Farmers still use it every day.',
        },
      },
      { say: 'The barrel is a picture of any farm. Whatever is scarcest sets the harvest, and adding more of everything else changes little.' },
      {
        check: {
          ask: 'A field has plenty of sun, nutrients and warmth, but it gets only half the rain the crop needs. What limits the yield?',
          replies: ['Sunlight', 'Nitrogen', 'Water'],
          right: 2,
          why: 'Water is the scarce stave in this field. Add fertilizer or sunlight and the crop still cannot grow past what the rain allows.',
        },
      },
      {
        say: 'Water has two sources: rain and irrigation. Irrigating means adding water to the field by pump, pipe, sprinkler or ditch.',
        board: {
          title: 'Measuring irrigation',
          lines: [
            '1 acre-inch = one acre covered one inch deep',
            '1 acre-inch ≈ 27,154 gallons',
            '40 acres × 1 inch = 40 acre-inches',
            '40 × 27,154 ≈ 1,086,000 gallons',
            'Water is heavy, costly to pump, and shared',
          ],
        },
      },
      {
        solve: {
          title: 'Watering a field',
          prompt: 'A farmer irrigates 40 acres with 2 inches of water. One acre-inch is about 27,154 gallons. About how many gallons does that take?',
          answer: 2172320,
          tolerance: 20000,
          unit: 'gallons',
          hints: [
            'Acre-inches = acres × inches of water. 40 × 2 = ?',
            'That is 80 acre-inches. Multiply 80 by 27,154 gallons.',
          ],
          solution: '40 acres × 2 inches = 80 acre-inches. 80 × 27,154 = 2,172,320 gallons, a little over two million. That is why pumping water is a big cost.',
          after: 'Two million gallons for one watering. Now you see why water is the limit in dry country.',
        },
      },
      {
        say: 'And money is the fourth limit. A crop costs money for months before it earns any, so most farms borrow each spring and repay at harvest.',
        board: {
          title: 'Money limits the farm',
          lines: [
            'Costs come first: seed, fuel, labor, rent',
            'Income comes at harvest or sale',
            'Operating loans bridge the gap',
            'One bad year can wipe out the cushion',
          ],
        },
      },
      { say: 'Farmers have tools to manage the risks. Irrigation guards against dry spells, and crop insurance pays out when a disaster cuts a harvest.' },
      { say: 'Many also spread the risk: a few different crops, or crops plus animals, so one bad season does not take everything.' },
      {
        check: {
          ask: 'A farmer plants three different crops instead of one. Which risk does that mainly protect against?',
          replies: ['Frost', 'One crop failing and losing everything', 'Paying too much for seed'],
          right: 1,
          why: 'Different crops respond to weather and prices differently. If one fails or sells low, the others can carry the year.',
        },
      },
      {
        note: {
          prompt: 'Think of a farm near you, or one you have seen. Which of the four limits, weather, land, water or money, matters most for it, and why?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A limiting factor is the scarcest thing a crop needs. It sets the yield no matter how much else is plentiful.',
      'Weather sets the growing season and can ruin a crop; nobody can buy it off.',
      'Water is measured in acre-inches: 1 acre-inch is about 27,154 gallons.',
      'Money limits a farm too: costs come first, income later, so loans and insurance matter.',
    ],
    words: [
      { term: 'limiting factor', means: 'the scarcest resource, which sets how much a crop can grow' },
      { term: 'growing season', means: 'the time between the last spring frost and the first fall frost' },
      { term: 'drought', means: 'a long stretch with too little rain for crops' },
      { term: 'irrigation', means: 'adding water to a field by pump, pipe or sprinkler' },
      { term: 'acre-inch', means: 'one acre covered an inch deep in water; about 27,154 gallons' },
      { term: 'crop insurance', means: 'a policy that pays a farmer when weather or disaster cuts the harvest' },
    ],
    homework: {
      deed: 'Look up your area\'s growing season and hardiness zone',
      how: 'Search the USDA Plant Hardiness Zone Map and enter your ZIP code to find your zone. Then find your area\'s average last spring frost and first fall frost dates (your state extension service posts them). Write the length of your growing season in days, and one crop that fits it.',
      link: 'https://planthardiness.ars.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ag101-4',
    title: 'Careers and paths in agriculture',
    minutes: 12,
    goals: [
      'Name several kinds of agricultural work beyond running a farm',
      'Describe the routes in: school, hands-on programs and starting small',
      'Make a first plan for your own next step',
    ],
    steps: [
      {
        say: "Most people think a job in agriculture means a tractor. Today I'll show you how wide the field really is, and the roads in.",
        board: {
          title: 'AG 101 · Lesson 4: Careers and paths',
          lines: [
            'On the farm and around it',
            'Science, business, technology, service',
            'Ways in: school, programs, hands-on work',
            'Your first step',
          ],
        },
      },
      { say: 'Farming itself is a small slice of agricultural work. For every farmer, many more people work in what feeds, supplies and studies the farm.' },
      {
        say: 'Think of it as five neighborhoods.',
        board: {
          title: 'Five neighborhoods of agriculture',
          lines: [
            'Production: farmers, ranchers, farm managers, hands',
            'Science: agronomists, animal scientists, food scientists',
            'Business: lenders, buyers, sellers, marketers',
            'Technology: engineers, drone and equipment techs',
            'Service: veterinarians, extension agents, teachers',
          ],
        },
      },
      { say: 'An agronomist advises farmers on crops and soil. A veterinarian keeps herds healthy. An ag lender finances the whole operation.' },
      { say: 'A food scientist works on safety and quality in the plant. A diesel technician fixes the machines. All of these are agriculture.' },
      {
        say: 'That is the point of a degree like the ones on this campus. You do not choose between "farmer" and "something else". You choose a neighborhood.',
      },
      {
        check: {
          ask: 'A person tests soil samples and tells farmers how much fertilizer each field needs. Which job is that closest to?',
          replies: ['Agronomist', 'Ag lender', 'Food scientist'],
          right: 0,
          why: 'An agronomist advises on crops and soil. A lender handles loans, and a food scientist works on the food after it leaves the farm.',
        },
      },
      {
        lab: {
          title: "Lorne's herd records",
          at: 2,
          intro: "Walk over to the feed bench. Lorne keeps a record of every cow on a clipboard. Let's see what jobs hide in those numbers.",
          steps: [
            {
              do: 'Read the milk sheet',
              see: 'Lorne has a column for each cow: date, pounds of milk, feed eaten. One cow, number 14, has given a little less each day for four days.',
            },
            {
              do: 'Decide who to call',
              ask: 'Cow 14 is slipping and Lorne is worried. Which job would he call first?',
              replies: ['The ag lender', 'The seed salesman', 'The veterinarian'],
              right: 2,
              why: 'A drop in milk and feed is a sign she may be sick, and a veterinarian is the person to find out why. Lorne spotted it only because he keeps records.',
            },
            {
              do: 'Check the feed bill',
              see: 'The feed tally for the month is higher than the milk check. Lorne circles it. A farm can look busy and still lose money, and the numbers show it.',
            },
            {
              do: 'Think about who reads these numbers',
              ask: 'Which job reads records like these across hundreds of farms, to help farms make a profit?',
              replies: ['A cattle hauler', 'A farm business consultant', 'A hay baler'],
              right: 1,
              why: 'A farm consultant compares numbers from many farms and spots where costs can come down. Farms use more data every year.',
            },
          ],
          record: 'In your own words: how do records change a farm job from guesswork to a decision?',
          after: 'Records are everywhere in modern farming. Math and data skills open a lot of doors.',
        },
      },
      {
        say: 'Now the roads in. The first is school.',
        board: {
          title: 'Ways in',
          lines: [
            'Community college: two-year degrees, certificates',
            'Land-grant university: four-year degrees',
            'FFA and 4-H: youth programs, hands-on projects',
            'Work: farm jobs, internships, apprenticeships',
          ],
        },
      },
      { say: 'Land-grant universities were created by Congress in 1862 to teach agriculture. Every state has at least one, and many have a research farm.' },
      { say: 'FFA and 4-H are youth programs where students raise animals and grow crops for real. Judges, records and public speaking come with the ribbons.' },
      { say: 'Cooperative Extension is the land-grant schools\' outreach arm. A county extension agent answers questions and teaches classes, mostly free.' },
      {
        note: {
          prompt: 'Which of the five neighborhoods, production, science, business, technology or service, pulls at you most? Write why in a sentence or two.',
        },
      },
      { say: 'And you can come in through work. Many farm managers started as hired hands. Internships on farms and at companies are the best way to test a path.' },
      {
        say: 'What if you want your own farm but have no family land? That is hard, but it happens. People start small, rent land, or work for a farm first.',
        board: {
          title: 'Starting your own farm',
          lines: [
            'Work on a farm first and learn the whole year',
            'Start small: rent land, grow one thing well',
            'Ask your extension office about beginner programs',
            'USDA offers loans for beginning farmers (FSA)',
          ],
        },
      },
      {
        check: {
          ask: 'You want to know about farming near you but know nobody in it. Who is the best first free resource?',
          replies: ['Your county Cooperative Extension office', 'A TV news anchor', 'A bank teller'],
          right: 0,
          why: 'Extension offices are staffed to help the public with farm and garden questions, and they know the local programs and growers.',
        },
      },
      {
        code: {
          title: 'A first step in agriculture',
          kind: 'write',
          prompt: 'Write three to six sentences. Name one career in agriculture that interests you, say what the person does, and name one thing you could do this year to get closer to it.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 140 words', words: [35, 140] },
            { name: 'Names something you could do (try, visit, study, ask, join, learn, apply)', uses: '\\b(try|visit|study|ask|join|learn|apply|volunteer|take|shadow|call|read)\\b' },
          ],
          hints: [
            'Sentence one: the career. Sentence two: what that person does on a normal day.',
            'End with an action you could take this year, such as visiting a farm, joining a club, or asking an extension agent.',
          ],
          solution: 'I am interested in being an agronomist. An agronomist visits farms, tests soil, and tells farmers what to plant and how to fertilize. It mixes science with time outdoors. This year I could ask my county extension office if I can shadow someone, and I could take a soil science class next term.',
          review: 'The professor looks for one named career, a concrete picture of the work, and a realistic first step the student could actually do.',
          after: 'A named job and a first step is a plan. Most people never write one.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Agriculture is production, science, business, technology and service, far more than farming alone.',
      'Ways in include community college, land-grant universities, FFA and 4-H, and hands-on work.',
      'Cooperative Extension offers free local help; USDA\'s Farm Service Agency lends to beginning farmers.',
      'A named career and one concrete next step turn an interest into a plan.',
    ],
    words: [
      { term: 'agronomist', means: 'a crop and soil specialist who advises farmers' },
      { term: 'land-grant university', means: 'a state university founded to teach agriculture and share research with farmers' },
      { term: 'Cooperative Extension', means: 'the land-grant universities\' outreach service, with an office in nearly every county' },
      { term: 'FFA', means: 'a national youth organization for students in agriculture classes' },
      { term: '4-H', means: 'a youth program where members learn by doing projects, often with animals or crops' },
      { term: 'internship', means: 'a short job to learn a field and test it as a career' },
    ],
    homework: {
      deed: 'Find one agriculture job and one person who does it',
      how: 'Choose one job from today that interests you. Search for two real job postings for it and note the pay range and the schooling asked for. Then find one person who does that job (a campus professor, extension agent or local business) and write a short note asking them one question about it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why does a wheat farmer receive only a small part of the price of a loaf of bread?',
    replies: ['Bread is mostly made of other ingredients', 'Many links in the chain each take a share', 'Wheat has no value as a raw crop', 'The government takes most of the price'],
    right: 1,
    why: 'Storage, milling, baking, transport and the store each cost money and keep a share. The more steps between the field and the plate, the smaller the farm share.',
  },
  {
    ask: 'Milk is picked up at the farm by a refrigerated tanker. What is that tanker part of?',
    replies: ['The pasteurization process', 'The inputs of a dairy farm', 'The cold chain', 'The grain elevator'],
    right: 2,
    why: 'The cold chain keeps milk cold from the farm tank to your fridge. Pasteurization happens later at the plant, and inputs are what the farm buys.',
  },
  {
    ask: 'A farmer sells a product that is identical to every other farmer\'s and takes whatever price the market sets. What is it?',
    replies: ['A specialty crop', 'A forage crop', 'A mixed farm', 'A commodity'],
    right: 3,
    why: 'A commodity is the same whoever grew it, so the price is set by the market. Commodity farms compete on volume and cost.',
  },
  {
    ask: 'Soybean income is $605 an acre with $450 in costs. Corn earns $810 an acre with $650 in costs. Which has the higher profit per acre?',
    replies: ['Corn, by $5', 'Soybeans, by $5', 'Corn, by $205', 'They are exactly equal'],
    right: 0,
    why: 'Corn profit is 810 − 650 = $160. Soybean profit is 605 − 450 = $155. Corn is ahead by $5 an acre. Always subtract costs before comparing.',
  },
  {
    ask: 'A field has plenty of sunshine, rain and warmth, but the soil is badly short of phosphorus. What happens if the farmer adds more water?',
    replies: ['Yield jumps, since water always helps', 'The crop dies', 'Yield barely changes, since phosphorus still limits it', 'The soil makes its own phosphorus'],
    right: 2,
    why: 'The scarcest input sets the yield. Adding more of something already plentiful changes little, while fixing the limiting factor lifts the whole crop.',
  },
  {
    ask: 'A mill turns 70% of a 60-pound bushel of wheat into white flour. About how much flour comes from 10 bushels?',
    replies: ['42 lb', '420 lb', '600 lb', '180 lb'],
    right: 1,
    why: 'One bushel gives 60 × 0.70 = 42 lb of flour. Ten bushels give 420 lb. The mistake is to forget the bushels.',
  },
  {
    ask: 'A farmer waters 10 acres with 3 inches. How many acre-inches is that?',
    replies: ['13', '0.3', '3', '30'],
    right: 3,
    why: 'Acre-inches are acres times inches: 10 × 3 = 30. At about 27,154 gallons an acre-inch, that is over 800,000 gallons.',
  },
  {
    ask: 'Why do many farms borrow money each spring?',
    replies: ['Costs come months before the harvest pays', 'Banks require every farm to borrow', 'Crops cost nothing to grow', 'Farms cannot sell what they grow'],
    right: 0,
    why: 'Seed, fuel and labor are paid long before harvest income arrives. An operating loan bridges the gap and is repaid when the crop is sold.',
  },
  {
    ask: 'A young person wants a career in agriculture but has no family farm. Which is a realistic first step?',
    replies: ['Buy a large farm right away', 'Wait until age 40 to begin', 'Give up, because it needs family land', 'Work on a farm, join FFA or 4-H, or visit the county extension office'],
    right: 3,
    why: 'Hands-on work and local programs build skills and contacts. Agriculture also has many careers beyond owning land: science, business, technology and service.',
  },
  {
    ask: 'A farmer plants corn, soybeans and hay, and also keeps a small herd. Mainly, what does that protect against?',
    replies: ['One failure, price drop or bad season taking everything', 'Having to buy any seed or fuel', 'Frost in spring', 'Needing a loan'],
    right: 0,
    why: 'Different crops and animals respond differently to weather and prices, so a loss in one may be covered by another. That is spreading the risk.',
  },
];
