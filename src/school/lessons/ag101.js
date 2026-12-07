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
      { say: 'FFA and 4-H are youth programs where students raise animals and grow crops in real life. Judges, records and public speaking come with the ribbons.' },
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ag101-5',
    title: 'Reading a farm budget, line by line',
    minutes: 12,
    goals: [
      'Split a farm budget into income, variable costs and fixed costs',
      'Work out profit per acre and for the whole farm',
      'Find the price a crop must reach just to break even',
    ],
    steps: [
      {
        say: 'Unit one taught what a farm is. Unit two is arithmetic: the numbers farmers really run. First, the page every decision starts on: the budget.',
        board: {
          title: 'AG 101 · Lesson 5: The farm budget',
          lines: [
            'Income: what the crop sells for',
            'Variable costs: rise and fall with the crop',
            'Fixed costs: owed whatever the crop does',
            'Profit = income − all costs',
          ],
        },
      },
      { say: 'A budget is not a prediction. It is a list of what you expect to earn and spend, so you can see trouble in March instead of in October.' },
      { say: 'Farmers budget one crop at a time and one acre at a time. Then they multiply by the acres. Here is an example, with made-up round numbers.' },
      {
        say: 'First the income, then the costs that move with the crop. Seed, fertilizer and fuel are all variable: plant more acres and you spend more.',
        board: {
          title: 'One acre of corn: income and variable costs',
          lines: [
            'Income: 190 bushels × $4.40 = $836',
            'Seed $120 · Fertilizer $150 · Spray $60',
            'Fuel and repairs $55 · Insurance $25',
            'Drying and hauling the grain $40',
            'Variable total: $450 per acre',
          ],
        },
      },
      { say: 'Now fixed costs. These are owed even if the crop fails. The two big ones are land, as rent or a loan payment, and the machinery you own.' },
      {
        say: 'Add them up and subtract. This is the whole budget for one acre.',
        board: {
          title: 'Fixed costs, then profit',
          lines: [
            'Land rent $200 · Machinery ownership $90',
            'Fixed total: $290 per acre',
            'All costs: $450 + $290 = $740',
            'Income $836 − costs $740 = $96 profit per acre',
          ],
        },
      },
      {
        check: {
          ask: 'A hailstorm cuts the crop in half. Which cost is still owed in full?',
          replies: ['Drying and hauling the grain', 'Fuel for harvest', 'The rent on the land'],
          right: 2,
          why: 'Rent is a fixed cost. It is owed whatever the crop does. Drying, hauling and harvest fuel shrink along with the bushels.',
        },
      },
      {
        say: 'Farmers think in two scales. Per acre tells you how good the crop is. The whole-farm figure tells you whether the family eats.',
        board: {
          title: 'Per acre, then the whole farm',
          lines: [
            'Per acre × number of acres = whole-farm figure',
            '80 acres × $96 = $7,680 profit',
            'Always say which one: per acre, or total?',
            'A $96 profit sounds small; $7,680 does not',
          ],
        },
      },
      { say: 'Costs hide in small places: a repair bill, a flat tire, a fence post. Good farmers pad the budget a little, because there are always surprises.' },
      { say: 'Notice how thin the margin is. A few dollars a bushel either way and the profit disappears. That is why farmers watch the market every day.' },
      {
        check: {
          ask: 'A budget says $96 profit per acre. The farmer plants 50 acres. What is the whole-farm profit?',
          replies: ['$96', '$146', '$4,800'],
          right: 2,
          why: 'Per-acre figures get multiplied by the acres: 96 × 50 = $4,800. Mixing up per acre and total is the most common budget slip.',
        },
      },
      {
        solve: {
          title: 'A bad yield',
          prompt: 'Use the budget on the board: costs $740 an acre, price $4.40 a bushel, 80 acres. A dry summer cuts the yield to 160 bushels an acre. Assume costs stay the same. How many dollars does the farm LOSE in total?',
          answer: 2880,
          tolerance: 10,
          unit: 'dollars lost',
          hints: [
            'Income per acre is now 160 × 4.40. Subtract the $740 cost.',
            '160 × 4.40 = $704. 704 − 740 = −$36 an acre. Now multiply by 80 acres.',
          ],
          solution: 'Income = 160 bu × $4.40 = $704 per acre. Costs are $740, so the result is −$36 per acre. × 80 acres = −$2,880. The farm loses $2,880.',
          after: 'Thirty bushels short and a profitable year turned into a loss. Real budgets always get a bad-year test like that.',
        },
      },
      { say: 'Now flip it around. Instead of asking for the profit, ask what price the crop needs just to cover its costs. That is the breakeven price.' },
      { say: 'That is a stress test. Before you plant, run the budget at a low yield and a low price. If you can survive that year, plant. If not, change the plan.' },
      {
        solve: {
          title: 'Breakeven price',
          prompt: 'Costs are $740 an acre and the yield is 190 bushels an acre. At what price per bushel does the farmer exactly break even? Round to the nearest cent.',
          answer: 3.89,
          tolerance: 0.02,
          unit: 'dollars a bushel',
          hints: [
            'Breakeven price = total cost per acre ÷ bushels per acre.',
            'Divide 740 by 190. It comes to a little under 3.90.',
          ],
          solution: 'Breakeven = $740 ÷ 190 bushels = $3.89 per bushel. Sell above $3.89 and the acre makes money. Sell below it and the acre loses money.',
          after: 'Know your breakeven and you know how far the market can fall before you are in trouble. AG 201 takes this much further.',
        },
      },
      {
        check: {
          ask: 'A farmer owns his land debt-free and leaves rent out of his budget. What is wrong with that?',
          replies: ['He hides what the land could earn if he rented it out', 'Nothing: he pays no rent, so there is no cost', 'The budget comes out too low'],
          right: 0,
          why: 'Owned land still has a cost: the rent he could be collecting. Leaving it out makes a weak crop look better than it is.',
        },
      },
      { say: 'A lender or a landlord will ask to see this page. A budget with honest numbers is also how a farm earns trust.' },
      {
        note: {
          prompt: 'Pick a small enterprise you know (a garden bed, a lawn job, a bake sale). List its income, its variable costs and its fixed costs, with rough numbers.',
          example: 'Mowing: income $25 a lawn; gas and trimmer line are variable; the mower I already own is fixed.',
        },
      },
      { pause: PAUSE },
      { say: 'Last rule: budget with the yield you usually get, not the best year you ever had. Hopeful numbers are how farms get into trouble.' },
    ],
    recap: [
      'A budget lists income, variable costs and fixed costs; profit is income minus all costs.',
      'Per-acre figures times the acres give the whole-farm figure, so always say which one you mean.',
      'Breakeven price is the cost per acre divided by the yield per acre.',
      'Owned land and owned machines still have costs, and honest budgets use usual yields.',
    ],
    words: [
      { term: 'budget', means: 'a plan listing the income and costs you expect from a crop or a farm' },
      { term: 'variable cost', means: 'a cost that rises and falls with the size of the crop, like seed or fuel' },
      { term: 'fixed cost', means: 'a cost owed whatever the crop does, like land rent or a machinery payment' },
      { term: 'profit', means: 'income minus all costs' },
      { term: 'breakeven price', means: 'the selling price at which income just covers all costs' },
    ],
    homework: {
      deed: 'Copy a real crop budget into a spreadsheet and test a bad year',
      how: '1. Search for a free crop budget from a land-grant university (try corn, soybeans or a vegetable). 2. Copy about eight lines into a Google Sheet or Excel: income, each cost, profit. 3. Make profit a formula. 4. Lower the yield by 15% and write down the new profit. 5. Save the file with your name and the date.',
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ag101-6',
    title: 'Acres, bushels and the units of the farm',
    minutes: 11,
    goals: [
      'Find the acres in a field from its length and width',
      'Change pounds to bushels with the right weight for each crop',
      'Catch unit mistakes before they cost money',
    ],
    steps: [
      {
        say: 'Farm numbers go wrong in one place more than any other: the units. Today you practice them until they are automatic.',
        board: {
          title: 'AG 101 · Lesson 6: Units of the farm',
          lines: [
            'Acres: how big is the field?',
            'Bushels and pounds: how much grain?',
            'Per acre or total? Always label it',
            'Check every answer for sense',
          ],
        },
      },
      { say: 'On my family dairy, a feed order written in the wrong unit once sent us home with a truckload we could not use. Units are not a small thing.' },
      {
        say: 'Start with land. An acre is 43,560 square feet. Nobody carries that number around, so farmers find area first, then divide.',
        board: {
          title: 'Acres from feet',
          lines: [
            '1 acre = 43,560 square feet',
            'Area = length × width, in feet',
            '660 ft × 1,320 ft = 871,200 sq ft',
            '871,200 ÷ 43,560 = 20 acres',
          ],
        },
      },
      { say: 'Today a farmer might measure with a phone map or a GPS on the tractor. But the arithmetic underneath is just this: multiply, then divide by 43,560.' },
      { say: 'Fields are rarely perfect rectangles. A farmer splits an odd shape into rectangles and triangles, finds each area, and adds them up.' },
      {
        solve: {
          title: 'How many acres?',
          prompt: 'A rectangular field is 1,320 feet long and 990 feet wide. There are 43,560 square feet in an acre. How many acres is the field?',
          answer: 30,
          tolerance: 0.2,
          unit: 'acres',
          hints: [
            'Multiply length by width to get square feet.',
            '1,320 × 990 = 1,306,800 square feet. Now divide by 43,560.',
          ],
          solution: '1,320 × 990 = 1,306,800 sq ft. 1,306,800 ÷ 43,560 = 30 acres.',
          after: 'Thirty acres. A farmer sizes up a field like that before he buys seed.',
        },
      },
      {
        check: {
          ask: 'A garden is 100 feet by 100 feet. About how big is it in acres?',
          replies: ['1 acre', 'About 0.23 acre', 'About 4 acres'],
          right: 1,
          why: '100 × 100 = 10,000 square feet, and 10,000 ÷ 43,560 is about 0.23. A common mistake is to treat 100 by 100 as an acre; an acre is a bigger square, about 209 feet on a side.',
        },
      },
      { say: 'A football field with its end zones is about 1.3 acres. So 30 acres is more than twenty of them. Check an answer against a picture like that.' },
      {
        say: 'Now grain. A bushel is a volume, but grain is sold by weight, so each crop has a standard weight per bushel. They are not all the same.',
        board: {
          title: 'Pounds in a bushel',
          lines: [
            'Corn: 56 lb',
            'Soybeans: 60 lb',
            'Wheat: 60 lb',
            'Oats: 32 lb',
            'Using the wrong one is a common error',
          ],
        },
      },
      { say: 'A scale ticket at the elevator shows pounds. The sale is counted in bushels. So the farmer divides, and picking the right number matters.' },
      {
        solve: {
          title: 'Corn off the scale',
          prompt: 'A truck of shelled corn weighs 28,000 pounds on the elevator scale. Corn is 56 pounds a bushel. How many bushels is that?',
          answer: 500,
          unit: 'bushels',
          hints: [
            'Bushels = pounds ÷ pounds per bushel.',
            'Corn is 56, not 60. 28,000 ÷ 56 = ?',
          ],
          solution: '28,000 lb ÷ 56 lb per bushel = 500 bushels. Using 60 by mistake gives 467 bushels and shorts the farmer 33.',
          after: 'Five hundred bushels. Pick the wrong weight and you are off by thirty-three, which is real money.',
        },
      },
      { say: 'Elevators also adjust for moisture. Wet corn is docked, because it has to be dried or it spoils. The bushel weights here are for dry, standard grain.' },
      {
        say: 'Yield is bushels per acre. Multiply by the acres for the total, then by the price for the income. Each step changes the unit, so write them down.',
        board: {
          title: 'Chain the units',
          lines: [
            'Soybeans: 55 bu/acre × 30 acres = 1,650 bu',
            '1,650 bu × 60 lb = 99,000 lb',
            '1,650 bu × $11 = $18,150',
            'The units cancel as you go',
          ],
        },
      },
      { say: 'Writing the unit beside every number feels slow for about a week. After that it is faster than fixing the mistakes.' },
      {
        check: {
          ask: 'A farmer says "my yield was 180." What is missing?',
          replies: ['A decimal point', 'Nothing: everyone knows it means bushels', 'The unit: bushels per acre, or total bushels?'],
          right: 2,
          why: '180 bushels per acre is a fine crop. 180 bushels total is a tiny one. A number with no unit can mean either, so always write it.',
        },
      },
      {
        check: {
          ask: 'You work out 1,000 bushels of soybeans weigh 6,000 pounds. What should you do?',
          replies: ['Check it: 1,000 × 60 is 60,000 pounds', 'Trust it, since the math was quick', 'Divide by 56 to be safe'],
          right: 0,
          why: 'A sense check catches slips. 1,000 bushels at 60 pounds each is 60,000 pounds. The answer was off by a factor of ten, a typical slip.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn a scale ticket in pounds into bushels, and why does the crop matter?',
          look: ['divide', 'pounds', 'bushel', 'weight'],
          model: 'Divide the pounds by the standard weight of a bushel for that crop: 56 for corn, 60 for soybeans and wheat, 32 for oats. The crop matters because each has a different weight per bushel.',
        },
      },
      { pause: PAUSE },
      { say: 'On a dairy it is the same with feed and medicine: pounds, tons, scoops, milliliters. Mix the units up and an animal pays for it.' },
      { say: 'The habit that saves you: write the unit beside every number, and ask whether the answer makes sense before you trust it.' },
    ],
    recap: [
      'Area in square feet divided by 43,560 gives acres.',
      'Pounds divided by the crop’s bushel weight gives bushels: corn 56, soybeans and wheat 60, oats 32.',
      'Yield per acre times acres gives total bushels, and every figure needs its unit.',
      'A quick sense check catches most unit mistakes before they cost money.',
    ],
    words: [
      { term: 'acre', means: 'a measure of land, 43,560 square feet' },
      { term: 'yield', means: 'how much a crop produces, usually bushels per acre' },
      { term: 'scale ticket', means: 'the weight slip an elevator gives for a delivered load' },
      { term: 'bushel weight', means: 'the standard number of pounds in a bushel of a grain' },
    ],
    homework: {
      deed: 'Measure a real area and turn it into acres and a food estimate',
      how: '1. Pick a yard, park lawn, lot or garden you can walk. 2. Pace or tape off its length and width (a pace is about 2.5 feet; check yours on a tape). 3. Multiply to get square feet, then divide by 43,560 for acres. 4. Write the numbers with units in a short table. 5. Add one sentence: would it make a farm? Why or why not?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ag101-7',
    title: 'Planning a crop around frost, rain and irrigation',
    minutes: 12,
    goals: [
      'Count days from planting to maturity and compare them with the frost date',
      'Work out how much irrigation a crop needs after the rain',
      'Use real weather tools to plan, not just guess',
    ],
    steps: [
      {
        say: 'You learned that weather limits a farm. Now you use it. A farmer plans a season with a calendar and a rain gauge, not with hope.',
        board: {
          title: 'AG 101 · Lesson 7: Planning with weather',
          lines: [
            'Frost dates give the length of the season',
            'A crop needs a number of days to mature',
            'Rain and irrigation together must meet the crop’s need',
            'Use forecasts and records, not feelings',
          ],
        },
      },
      { say: 'My uncle planted by the oak leaves. He was right more often than not. But he also lost a field to a late frost, and he kept notes after that.' },
      {
        say: 'Every seed bag lists days to maturity. Count forward from planting and compare it with your average first fall frost.',
        board: {
          title: 'Do the days fit?',
          lines: [
            'Average first fall frost: October 10',
            'A 115-day corn planted June 15',
            'June 15 + 115 days = October 8',
            'Only 2 days to spare: too risky',
          ],
        },
      },
      { say: 'The last spring frost matters at the other end. Set tender seedlings out before it, and one cold night can kill a whole field.' },
      { say: 'Frost dates are averages. Some years the frost comes two weeks early. A careful farmer wants a cushion, not a coin flip.' },
      {
        solve: {
          title: 'A safer planting date',
          prompt: 'A 115-day corn is planted May 10. It reaches maturity on September 2. The average first fall frost is October 10. How many days of cushion are there between maturity and the frost?',
          answer: 38,
          unit: 'days',
          hints: [
            'Count from September 2 to September 30, then add the days in October.',
            'Sept 2 to Sept 30 is 28 days. Add 10 more for October 10.',
          ],
          solution: 'September 2 to September 30 is 28 days. October 1 to October 10 adds 10. 28 + 10 = 38 days of cushion.',
          after: 'Thirty-eight days. That corn can survive an early frost, and that is the point of planning.',
        },
      },
      {
        check: {
          ask: 'A hybrid needs 110 days to mature. The first frost is expected 95 days after planting. What is the best move?',
          replies: ['Plant it and hope the frost is late', 'Add extra irrigation to speed it up', 'Pick a hybrid that matures in fewer days'],
          right: 2,
          why: 'Water does not speed up maturity. A shorter-season variety is the fix. Planting a crop that cannot finish before frost is a gamble.',
        },
      },
      {
        say: 'Now water. Say a crop needs about 20 inches over the season. Rain supplies part of it. Irrigation fills the gap.',
        board: {
          title: 'The water gap',
          lines: [
            'Crop need: 20 inches for the season',
            'Rain that soaks in: 14 inches',
            'Gap to irrigate: 20 − 14 = 6 inches',
            '1 acre-inch ≈ 27,154 gallons',
          ],
        },
      },
      { say: 'Be careful with the word effective. A hard two-inch downpour on baked ground can run off. The rain that counts is the rain that soaks in.' },
      { say: 'So a farmer uses a rain gauge in the field, soil moisture checks, and the forecast. Averages tell you what is normal, not what this year will do.' },
      {
        solve: {
          title: 'Gallons for the gap',
          prompt: 'A 40-acre field needs 6 inches of irrigation to fill the gap. One acre-inch is about 27,154 gallons. About how many gallons does the whole field need? Round to the nearest thousand.',
          answer: 6517000,
          tolerance: 60000,
          unit: 'gallons',
          hints: [
            'First find acre-inches: 40 acres × 6 inches.',
            '40 × 6 = 240 acre-inches. Now multiply by 27,154.',
          ],
          solution: '40 acres × 6 inches = 240 acre-inches. 240 × 27,154 = about 6,517,000 gallons, a little over six and a half million.',
          after: 'Over six million gallons. Water is a cost, so a farmer plans it as carefully as seed.',
        },
      },
      { say: 'Many farms put flow meters on the pump to measure how much water each field really got. You manage what you measure.' },
      {
        check: {
          ask: 'A two-inch rain falls in one hour on dry, hard ground and much of it runs into the ditch. How should you count it?',
          replies: ['As a full two inches that soaked in', 'Less than two inches, because only the part that soaked in counts', 'As nothing at all'],
          right: 1,
          why: 'Only the rain that soaks in helps the crop. Hard, fast rain on dry ground runs off, so the usable part is less than what the gauge shows.',
        },
      },
      {
        say: 'Two free tools every farmer should know. The USDA plant hardiness zone map shows winter lows. The U.S. Drought Monitor maps dryness every week.',
        board: {
          title: 'Free planning tools',
          lines: [
            'Hardiness zone map: coldest winter nights, by area',
            'U.S. Drought Monitor: weekly map of dryness',
            'National Weather Service: local forecast and radar',
            'Your own rain gauge and a notebook',
          ],
        },
      },
      { say: 'A forecast is a tool, not a promise. A seven-day forecast is a good guide. A thirty-day outlook only tells you the odds.' },
      {
        check: {
          ask: 'Which tool gives a weekly map of how dry it is across the U.S.?',
          replies: ['The U.S. Drought Monitor', 'The plant hardiness zone map', 'A scale ticket'],
          right: 0,
          why: 'The Drought Monitor is updated weekly. The hardiness map is about winter cold, which is not the same as dryness.',
        },
      },
      { say: 'The soil matters too. Sand lets water drain away and clay holds it, so the same rain does different work in different fields. AG 102 covers soil.' },
      {
        explain: {
          ask: 'In your own words: why is a days-to-maturity number not enough on its own to pick a planting date?',
          look: ['frost', 'days', 'maturity', 'cushion'],
          model: 'You have to compare it with your frost date. Count the days from planting and see whether the crop finishes before the average first frost, with some days of cushion because frost dates are only averages.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Count the days to maturity forward from planting and leave a cushion before the average first frost.',
      'A shorter-season variety fixes a crop that will not finish; water does not.',
      'Irrigation fills the gap between the crop’s need and the rain that actually soaks in.',
      'The hardiness zone map, the Drought Monitor, a forecast and a rain gauge make a plan.',
    ],
    words: [
      { term: 'days to maturity', means: 'how many days a variety takes from planting to ready for harvest' },
      { term: 'first fall frost', means: 'the date of the first freezing night in autumn' },
      { term: 'effective rainfall', means: 'the rain that soaks in and helps the crop, not the part that runs off' },
      { term: 'acre-inch', means: 'water covering one acre one inch deep, about 27,154 gallons' },
      { term: 'drought', means: 'a long spell of too little rain' },
    ],
    homework: {
      deed: 'Make a one-page season card for a crop in your own area',
      how: '1. Look up your area’s USDA hardiness zone, and find your average last spring and first fall frost dates from your state extension service or the National Weather Service. 2. Pick one crop and find its days to maturity on a seed company page. 3. Count the days from a planting date and check the cushion before first frost. 4. Look at this week’s U.S. Drought Monitor map for your state and write one line about it. 5. Put it all on one page.',
      link: 'https://planthardiness.ars.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ag101-8',
    title: 'Herd records: catching the problem early',
    minutes: 13,
    goals: [
      'Read a daily record and spot a trend before it becomes a crisis',
      'Work out income over feed cost and feed efficiency for a cow',
      'Keep records that others can trust',
    ],
    steps: [
      {
        say: 'Back to the feed bench. Lorne told you good herds are run on numbers. Today you read them, and learn what to do when they turn.',
        board: {
          title: 'AG 101 · Lesson 8: Herd records',
          lines: [
            'A record: date, who, what, and your initials',
            'Look for a trend, not one odd day',
            'Income over feed cost',
            'Feed efficiency: milk per pound of feed',
          ],
        },
      },
      { say: 'A cow cannot tell you she is sick, but she can tell the notebook. Milk, feed and temperature slip first, often days before she looks ill.' },
      { say: 'Three habits make a record usable by someone else: the same time every day, the same units every day, and initials on every line.' },
      { say: 'That is why Lorne weighs every scoop and writes it down. A record is only worth keeping if it is quick, regular and honest.' },
      {
        say: 'Two money numbers come straight out of the records. Income over feed cost is milk income minus feed cost. Feed is the biggest cost on a dairy.',
        board: {
          title: 'Income over feed cost, one cow, one day',
          lines: [
            'Milk price $22 per hundredweight (100 lb) = $0.22 a lb',
            '70 lb milk × $0.22 = $15.40',
            'Feed: 48 lb × $0.11 = $5.28',
            '$15.40 − $5.28 = $10.12 over feed cost',
          ],
        },
      },
      {
        solve: {
          title: 'Income over feed cost',
          prompt: 'Cow 14 gave 62 lb of milk today. Milk sells at $22 per hundredweight, which is $0.22 a pound. She ate 46 lb of feed at $0.11 a pound. What is her income over feed cost for the day?',
          answer: 8.58,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Milk income: 62 × 0.22. Feed cost: 46 × 0.11.',
            '62 × 0.22 = $13.64. 46 × 0.11 = $5.06. Subtract.',
          ],
          solution: 'Milk income = 62 × $0.22 = $13.64. Feed cost = 46 × $0.11 = $5.06. $13.64 − $5.06 = $8.58 over feed cost.',
          after: 'Eight fifty-eight a day. Multiply by the herd and by 305 days and you can see why records matter.',
        },
      },
      { say: 'Feed is the biggest cost on a dairy, so a small gain in efficiency is worth a lot. A tenth of a point across a whole herd is real money.' },
      {
        say: 'The second number is feed efficiency. How many pounds of milk does she make from each pound of feed? Higher is better, if the cow stays healthy.',
        board: {
          title: 'Feed efficiency',
          lines: [
            'Efficiency = pounds of milk ÷ pounds of feed',
            '70 lb milk ÷ 48 lb feed = 1.46',
            'Compare a cow with her own past, and with the herd',
            'A sudden drop is a warning',
          ],
        },
      },
      {
        solve: {
          title: 'Feed efficiency',
          prompt: 'Cow 14 gave 62 lb of milk and ate 46 lb of feed. How many pounds of milk did she make for each pound of feed? Round to two decimal places.',
          answer: 1.35,
          tolerance: 0.02,
          unit: 'lb milk per lb feed',
          hints: [
            'Efficiency is milk divided by feed.',
            '62 ÷ 46 comes to a little under 1.4.',
          ],
          solution: '62 lb of milk ÷ 46 lb of feed = 1.348, which rounds to 1.35 pounds of milk for each pound of feed.',
          after: '1.35. Yesterday she was higher. That slow slide is exactly what a record is for.',
        },
      },
      {
        say: 'Now the hard part: knowing when a number is a warning. One low day is a blip. Several days in one direction is a trend.',
        board: {
          title: 'Trend or blip?',
          lines: [
            'One day off: note it and watch',
            'Three or more days the same way: act',
            'Check the cow first, the paperwork second',
            'Write down what you did and what happened',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the sheets at the feed bench',
          at: 2,
          intro: 'Come over to the feed bench. Lorne has two sheets pinned up. One shows a trend and the other shows a mistake. Your job is to tell which is which.',
          steps: [
            {
              do: 'Read the sheet for cow 14',
              see: 'Her milk for six days, in pounds, reads: 74, 73, 72, 69, 66, 62. Her feed eaten has stayed level. Every other cow is steady.',
            },
            {
              do: 'Work out the drop',
              ask: 'How many pounds has her daily milk fallen from the first day to the last?',
              replies: ['8 lb', '12 lb', '62 lb'],
              right: 1,
              why: '74 minus 62 is 12 pounds, a drop of about a sixth. One day would be a blip. Six days in the same direction is a trend.',
            },
            {
              do: 'Decide what Lorne does first',
              ask: 'Cow 14 is slipping while the herd is steady. What is the best first step?',
              replies: ['Change the feed for the whole herd', 'Look her over: appetite, temperature, udder, then call the vet if needed', 'Wait another week to see'],
              right: 1,
              why: 'The trouble is with one cow, so you look at one cow. Changing the whole herd muddies the picture, and waiting costs her comfort and the farm money.',
            },
            {
              do: 'Read the sheet for cow 31',
              see: 'Her day-four entry reads 910 pounds. No cow gives that. Lorne asks who wrote it and finds a missed decimal point: it was 91.0. He fixes it and writes his initials beside it.',
            },
            {
              do: 'Judge the record',
              ask: 'Why does Lorne initial every correction instead of erasing it?',
              replies: ['So everyone can see what changed and who changed it', 'Because initials are the law', 'To make the page look neat'],
              right: 0,
              why: 'A record you cannot trust is worse than none. A clear, initialed correction keeps the trail honest, and the next person knows what to believe.',
            },
          ],
          record: 'In your own words: how can you tell a trend in a record from one bad day, and what do you do first?',
          after: 'Trend, check one cow, fix mistakes openly. That is the whole job of a herd technician in a paragraph.',
        },
      },
      { say: 'Not every note is a number. Write what you saw too: slow to the stall, ears down, off her feed. Numbers say how much, and notes say why.' },
      {
        check: {
          ask: 'A farmer changes the feed AND the milking time on the same day, then sees milk go up. What can he say?',
          replies: ['The new feed worked', 'The new milking time worked', 'He cannot tell which one caused it'],
          right: 2,
          why: 'Two changes at once hide the cause. Change one thing, record it, and wait. Then you can say what worked.',
        },
      },
      {
        check: {
          ask: 'A technician writes down yesterday’s milk from memory at the end of the week. What is the main risk?',
          replies: ['The numbers may be wrong, so the trend cannot be trusted', 'The cow will give less milk', 'Nothing: memory is accurate'],
          right: 0,
          why: 'Records are only as good as they are fresh. Writing at the time keeps the numbers honest. Late entries are guesses.',
        },
      },
      {
        note: {
          prompt: 'Pick one thing in your own life you could track for a week with a number (water, sleep, food thrown away). What would you write down each day?',
          example: 'Gallons of milk I buy and how much I pour out when it spoils.',
        },
      },
      { pause: PAUSE },
      { say: 'Many herds now use sensors that log milk at every milking. A person still has to look at the cow and decide what the numbers mean.' },
      { say: 'A dairy also tracks the days between calvings, because a cow only gives milk after a calf. Missed dates show up in the records months later.' },
      { say: 'Whatever the farm, the rule is the same. Write it down when it happens, look for the trend, and change one thing at a time.' },
    ],
    recap: [
      'Records record date, who, what and initials, written when it happens.',
      'A trend is several days in one direction; one odd day is a blip.',
      'Income over feed cost is milk income minus feed cost; feed efficiency is milk per pound of feed.',
      'Change one thing at a time and correct mistakes in the open.',
    ],
    words: [
      { term: 'trend', means: 'a change that keeps going in the same direction over several days' },
      { term: 'hundredweight', means: 'a unit of 100 pounds, written cwt, used for milk and cattle prices' },
      { term: 'income over feed cost', means: 'milk income minus the cost of the feed the cow ate' },
      { term: 'feed efficiency', means: 'how much milk a cow makes for each pound of feed' },
    ],
    homework: {
      deed: 'Track one week of food your household buys, uses and throws away',
      how: '1. Choose one item (milk, bread, a fruit or a vegetable). 2. For seven days, write down in a notebook or phone note how much you buy, how much you eat and how much you throw out. Write it the day it happens. 3. At the end, work out the share thrown out (thrown out ÷ bought × 100). 4. Write one sentence about what you would change.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ag101-9',
    title: 'A farm hand’s first week: safety and the shift handoff',
    minutes: 13,
    goals: [
      'Name the four big hazards of farm work and one rule for each',
      'Find a product’s first-aid steps on its label and safety data sheet',
      'Write a clear handoff note for the next shift',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. You are the new hand at a dairy, it is Monday, and Dessa will show you around. First lesson: go home in one piece.',
        board: {
          title: 'AG 101 · Lesson 9: The first week on a farm',
          lines: [
            'Animals · Machines · Tight spaces · Chemicals',
            'Ask before you touch anything new',
            'Read the label, then use the product',
            'Hand the next shift a clear note',
          ],
        },
      },
      { say: 'Farm work is one of the more dangerous kinds of work in the country. Many injuries come from a rushed person, a machine or an animal.' },
      {
        say: 'There are four big hazards. Learn one rule for each and you are ahead of most newcomers.',
        board: {
          title: 'The four big hazards',
          lines: [
            'Animals: they are big and they startle',
            'Machines: tractors, shafts, augers',
            'Tight spaces: grain bins, manure pits',
            'Chemicals: cleaners, sprays, fuel',
          ],
        },
      },
      { say: 'Animals first. A cow is about a thousand pounds and cannot see straight behind her. Speak as you come near, so she knows where you are.' },
      { say: 'A mother with a new calf is the most protective animal on the farm. Never come between a cow and her calf, even a cow you know well.' },
      {
        say: 'Machines. Tractors roll over, especially on slopes and ditches. A rollover protective structure, a ROPS, and a seat belt save drivers.',
        board: {
          title: 'Machines: three rules',
          lines: [
            'ROPS frame up, seat belt on, every time',
            'Shields stay on every spinning shaft (PTO)',
            'Shut it off and wait for it to stop before you clear a jam',
            'No loose sleeves, laces or long hair near moving parts',
          ],
        },
      },
      {
        check: {
          ask: 'A tractor starts to tip on a slope. What protects the driver best?',
          replies: ['A rollover frame and a fastened seat belt', 'Jumping off to the downhill side', 'Opening the cab door'],
          right: 0,
          why: 'The frame makes a safe space around the driver, and the belt keeps him inside it. Jumping off is how people get crushed.',
        },
      },
      { say: 'Tight spaces. A grain bin looks like a big pile of harmless corn. Flowing grain can bury a grown man in seconds, and he cannot pull himself out.' },
      { say: 'The rule: never walk on grain that is moving or crusted, and never go in alone. Shut off and lock out the power first, and have a trained rescue plan.' },
      { say: 'Manure pits give off gases that can drop a person in a breath. Nobody climbs in after a coworker. You call for trained help.' },
      {
        say: 'Chemicals. Everything on a farm that is not water has a label. The label is the first place to look, and it is also the law for sprays and cleaners.',
        board: {
          title: 'Reading a product',
          lines: [
            'Label: signal word, hazards, first aid, how to use',
            'SDS: the safety data sheet, kept where you can reach it',
            'Wear what the label says: gloves, glasses, boots',
            'Never move a chemical into an unmarked bottle',
          ],
        },
      },
      {
        lab: {
          title: 'A safety walk with Dessa',
          at: 1,
          intro: 'Come over to the stalls. Dessa does a safety walk every morning without thinking. Come along and see what she looks at.',
          steps: [
            {
              do: 'Walk the aisle with Dessa',
              see: 'Dessa speaks before she enters each stall. She keeps a clear way out behind her. The calf’s mother is in the next pen, watching you.',
            },
            {
              do: 'Pass a cow in a narrow stall',
              ask: 'You must get past a cow in a tight stall. What is the safest way?',
              replies: ['Slip behind her quickly', 'Speak to her, then pass close along her side with a hand on her', 'Wait until she is asleep'],
              right: 1,
              why: 'A cow cannot see directly behind her. Letting her know where you are and staying close keeps her from being startled and leaves less room for a kick.',
            },
            {
              do: 'Read the label on the udder wash',
              see: 'The label has a signal word, a list of hazards and first-aid steps. A binder beside it holds the product’s safety data sheet, the SDS, with more detail.',
            },
            {
              do: 'Plan for a splash',
              ask: 'Cleaner splashes in a coworker’s eye. Where do you look first for what to do?',
              replies: ['A coworker’s best guess', 'The feed bag', 'The product label and its SDS'],
              right: 2,
              why: 'The label and the SDS give first-aid steps for that exact product. Guessing can make a chemical burn worse.',
            },
            {
              do: 'Check the gate and the aisle light',
              see: 'A gate latch hangs loose and one aisle light is out. Dessa ties a tag on the gate, tells the owner, and writes both in the shift log. Fixing a hazard and telling the next person are two jobs.',
            },
          ],
          record: 'In your own words: name the four hazards and one rule for each.',
          after: 'Animals, machines, tight spaces, chemicals. Dessa could walk that list in her sleep, and that is the goal.',
        },
      },
      {
        say: 'Standards. In the U.S. farm safety rules come mainly from OSHA, but some small farms are exempt from some. Check the rules where you work.',
      },
      {
        say: 'Rules or not, a good employer shows you each machine before you run it. Asking to be shown is not weakness. It is what the careful ones do.',
      },
      {
        check: {
          ask: 'Grain is flowing from a bin and a coworker wants to step in and break a clump. What do you say?',
          replies: ['Go ahead, but be quick', 'No. Shut off and lock out the power, and get help', 'Only if you wear boots'],
          right: 1,
          why: 'Flowing grain can trap a person in seconds. Power off and locked out, a trained plan, and a helper outside are the rule.',
        },
      },
      {
        say: 'Last piece: the handoff. At the end of a shift you hand the farm to the next person. A good note takes two minutes and prevents most mistakes.',
        board: {
          title: 'A shift handoff note',
          lines: [
            'What got done: feeding, milking, checks, with times',
            'What is wrong: the sick calf, the loose latch',
            'What is due next: the vet at 4, the feed truck',
            'Who you told, and your name',
          ],
        },
      },
      {
        code: {
          title: 'Write the afternoon handoff',
          kind: 'write',
          prompt: 'You are leaving the dairy at noon. Write the handoff note for the afternoon hand: what you did, one problem to watch, and one thing due this afternoon. Use the real details you have from this lesson.',
          starter: '',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 45 and 140 words', words: [45, 140] },
            { name: 'Gives at least one time or number', uses: '\\d' },
            { name: 'Names something to watch or fix', uses: '\\b(loose|broken|low|late|sick|off|slow|needs|watch|check|problem|tag|latch)\\b' },
            { name: 'Says who was told or signed', uses: '\\b(told|called|let|signed|texted|left a note|reported|\\- ?[A-Z][a-z]+)\\b' },
          ],
          hints: [
            'Start with what got done, with a time: "I fed the calves at 7 and milked at 8."',
            'Then the problem to watch and who you told, and end with what is due this afternoon.',
          ],
          solution: 'I fed the calves at 7 and finished milking at 9:30. The latch on the end gate is loose, so I tied a tag on it and told the owner. Watch cow 14: she ate less today, and I called the vet at 10. The vet is due at 3, so please have her in the near stall. The feed truck comes around 2 and the grain needs to be written in the log. Dessa',
          review: 'The professor looks for what was done with times, one specific problem, who was told, and what is due next, in plain words someone could act on.',
          after: 'Specific, short, and signed. That note could be handed to any employer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a worker tell the next shift about a problem, even a small one?',
          look: ['next', 'problem', 'safe', 'tell'],
          model: 'The next person cannot fix or avoid what they do not know about. A small problem, like a loose latch or a cow off her feed, can become an injury or an illness if it is not passed on.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Four hazards, four rules: animals (speak, stay beside), machines (ROPS, shields, shut off), tight spaces (never alone), chemicals (read the label).',
      'The label and the safety data sheet give first aid and the right way to use a product.',
      'Ask to be shown a machine before you run it, and check which safety rules apply where you work.',
      'A handoff note says what got done, what is wrong, what is due and who was told.',
    ],
    words: [
      { term: 'ROPS', means: 'a rollover protective structure: a frame that protects a tractor driver in a rollover' },
      { term: 'PTO', means: 'power take-off, a spinning shaft on a tractor that drives other machines' },
      { term: 'SDS', means: 'safety data sheet, a document listing a product’s hazards and first aid' },
      { term: 'lockout', means: 'cutting off and locking the power so a machine cannot start while someone works on it' },
      { term: 'handoff', means: 'passing the work and what you know to the next person' },
    ],
    homework: {
      deed: 'Do a 15-minute safety walk of a shed, garage or yard and write it up',
      how: '1. Pick a garage, shed, yard or garden at home. 2. Walk it with a notepad and note eight things: where chemicals are kept, whether labels are readable, what is within a child’s or pet’s reach, and any loose or broken things. 3. Fix only the simple ones (put things up high, close a latch). 4. Write a short handoff note to the next person who will use the space. 5. Save a photo of the list.',
      link: 'https://www.osha.gov/agricultural-operations',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ag101-10',
    title: 'The extension desk: answering a grower’s question',
    minutes: 13,
    goals: [
      'Ask the questions that turn a vague problem into something solvable',
      'Use a soil test report and a fertilizer label to work out an amount',
      'Write a reply a grower can act on',
    ],
    steps: [
      {
        say: 'Today you sit at an extension agent’s desk. An email just came in, and your job is to help without guessing. That is harder than it sounds.',
        board: {
          title: 'AG 101 · Lesson 10: The extension desk',
          lines: [
            'Case: "My tomato leaves are turning yellow."',
            'Ask questions before you answer',
            'Use the soil test and the label',
            'Reply with clear next steps',
          ],
        },
      },
      { say: 'Cooperative Extension is the land-grant universities’ outreach. An agent answers questions from farmers and home gardeners, and mostly it is free.' },
      { say: 'The email says: my tomato leaves are turning yellow, what do I spray? The sender is Priya, who has a backyard garden. The question has no answer yet.' },
      { say: 'Yellow leaves can come from too little water, too much water, a shortage of nutrients, a disease, or just old leaves aging. One symptom, many causes.' },
      {
        say: 'So the agent does not guess. The agent asks. A good set of questions narrows the cause faster than any spray.',
        board: {
          title: 'Questions before answers',
          lines: [
            'Which leaves: the old ones low down, or the new ones?',
            'How often does it get water, and does it drain?',
            'Any spots, holes or webbing? A photo helps',
            'Has the soil ever been tested?',
            'What has she already put on it?',
          ],
        },
      },
      {
        check: {
          ask: 'The grower says her leaves are yellow and asks what to spray. What should the agent do first?',
          replies: ['Name a spray', 'Say it is a virus', 'Ask questions and request a photo'],
          right: 2,
          why: 'Many causes look the same, and a spray for the wrong one wastes money and can harm the plant. Questions and a photo come first.',
        },
      },
      { say: 'One of the best answers is a soil test. For a modest fee, a university lab tells you the soil’s pH and its supply of main nutrients.' },
      {
        say: 'A soil test report comes with the lab’s own advice on how much nutrient to add. The agent helps read it. The agent does not replace it.',
        board: {
          title: 'A soil test report, in short',
          lines: [
            'pH: how acid or alkaline the soil is',
            'Nutrients: nitrogen, phosphorus, potassium levels',
            'Organic matter: the soil’s living, rotting part',
            'The lab’s advice: how much to add, in pounds',
          ],
        },
      },
      { say: 'Say the lab’s advice reads: one pound of nitrogen per 1,000 square feet. The grower’s fertilizer bag says 10-10-10. What does that mean?' },
      {
        say: 'The three numbers are the percent, by weight, of nitrogen, phosphorus and potassium in the bag. So a 10-10-10 bag is ten percent nitrogen.',
        board: {
          title: 'Fertilizer math',
          lines: [
            'Lab says: 1 lb of N per 1,000 sq ft',
            'Garden: 500 sq ft needs 0.5 lb of N',
            '10-10-10 is 10% N, so 0.10 of each pound',
            '0.5 ÷ 0.10 = 5 lb of fertilizer',
          ],
        },
      },
      {
        solve: {
          title: 'How much fertilizer?',
          prompt: 'The lab report says to apply 1.5 lb of nitrogen per 1,000 square feet. A grower has a 400-square-foot garden and a bag of 10-10-10 (10% nitrogen). How many pounds of fertilizer should she spread?',
          answer: 6,
          tolerance: 0.1,
          unit: 'lb of fertilizer',
          hints: [
            'First find the nitrogen needed: 1.5 lb × (400 ÷ 1,000).',
            'That is 0.6 lb of N. The bag is 10% N, so divide 0.6 by 0.10.',
          ],
          solution: 'Nitrogen needed = 1.5 × 0.4 = 0.6 lb. The bag is 10% nitrogen, so 0.6 ÷ 0.10 = 6 lb of 10-10-10.',
          after: 'Six pounds. Always read the amount off the report, and read the bag. Do not trust the picture on the front.',
        },
      },
      {
        check: {
          ask: 'Where should the numbers in a fertilizer recommendation come from?',
          replies: ['The lab report and the university’s published guidelines', 'A neighbor’s habit', 'The sale rack at the store'],
          right: 0,
          why: 'A recommendation is only worth following if it rests on tested soil and research. A habit or a sales sign knows nothing about this garden.',
        },
      },
      { say: 'If she asks about a spray, the label is the law. Use a product only on the plants and in the way the label says.' },
      { say: 'And be honest about limits. If the agent cannot tell from an email, the right line is: here is what it could be, and here is how to find out.' },
      {
        check: {
          ask: 'A product label does not list the plant you want to treat. May you use it on that plant?',
          replies: ['Yes, if it works on a similar plant', 'No. Use it only as the label directs', 'Yes, at half strength'],
          right: 1,
          why: 'The label is a legal document for sprays. Using a product on a plant it is not approved for can harm the plant and the person.',
        },
      },
      {
        say: 'A good reply has four parts: a thank-you, what it could be, what to do first, and where to learn more.',
        board: {
          title: 'A reply a grower can use',
          lines: [
            'Thank her and say what you understood',
            'Say what it could be, not what it is',
            'Give one or two steps she can do this week',
            'Point to a source and offer to look again',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Priya',
          kind: 'write',
          prompt: 'Write the agent’s reply to Priya, who says her tomato leaves are turning yellow and asks what to spray. Thank her, ask at least one question, suggest a soil test, and do not promise a cure.',
          starter: '',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Greets her', uses: '\\b(hi|hello|dear|thank\\w*)\\b', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Suggests a soil test', uses: 'soil test', flags: 'i' },
            { name: 'Does not promise a cure', lacks: '\\b(guarantee|definitely|for sure|will fix)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks. Then say that yellow leaves have several causes, so you need to ask a few things.',
            'Ask which leaves are yellow and how often she waters. Then suggest a soil test and say where to send it.',
          ],
          solution: 'Hi Priya, thank you for writing. Yellow leaves can come from watering, nutrients or disease, so I do not want to guess at a spray. Are the older leaves near the bottom yellow, or the new ones at the top? How often do you water, and does the bed drain well? A photo of a leaf would help me a lot. I would also send in a soil test, which your county extension office can explain, because it shows what the soil is short of. Please do not spray anything until we know more. Write back with your answers and I will look again.',
          review: 'The professor looks for a warm opening, at least one real diagnostic question, a soil test, no promised cure, and a clear next step.',
          after: 'Warm, curious, honest, with a next step. That reply is what an extension agent is paid for.',
        },
      },
      {
        note: {
          prompt: 'Think of a plant problem you have seen (a houseplant, a lawn, a yard tree). Write three questions an agent would want answered first.',
          example: 'Which part of the plant? How often is it watered? When did it start?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Many causes look the same, so a good agent asks questions and asks for a photo before answering.',
      'A soil test report gives the lab’s own advice, and a fertilizer bag’s three numbers are percents by weight.',
      'Pounds of fertilizer = pounds of nutrient needed ÷ the nutrient’s share in the bag.',
      'The label is the law for sprays, and a good reply names a next step and a source.',
    ],
    words: [
      { term: 'extension agent', means: 'a university employee who answers farm and garden questions for the public' },
      { term: 'soil test', means: 'a lab analysis of a soil sample that shows pH and nutrient levels' },
      { term: 'pH', means: 'a scale of how acid or alkaline a soil is' },
      { term: 'N-P-K', means: 'the nitrogen, phosphorus and potassium percentages on a fertilizer bag' },
      { term: 'label', means: 'the legal instructions on a spray or chemical: where and how it may be used' },
    ],
    homework: {
      deed: 'Find your county extension office and ask it one real plant question',
      how: '1. Search the web for your county or state extension office. 2. Find its "Ask an expert" page or a phone number. 3. Choose a real question about a plant, lawn or garden near you. 4. Write the question with the details an agent would ask for, and take a photo. 5. Send it, or save it as a draft, and keep the answer or a note of the page you used.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ag101-11',
    title: 'The farm office: cash flow, net worth and a loan request',
    minutes: 13,
    goals: [
      'Read a simple balance sheet and a cash-flow plan',
      'Explain why a farm borrows in spring and repays in the fall',
      'Tell a lender what you need, what for and how you will repay',
    ],
    steps: [
      {
        say: 'Farms live and die at the desk as much as in the field. Today you sit with a young farmer named Tomás as he asks a lender for an operating loan.',
        board: {
          title: 'AG 101 · Lesson 11: The farm office',
          lines: [
            'Case: Tomás needs spring money for his crop',
            'Balance sheet: what he owns and owes',
            'Cash-flow plan: money in and out by season',
            'The ask: how much, what for, how repaid',
          ],
        },
      },
      { say: 'Tomás has a problem every farmer knows. He spends money in spring on seed, fuel and fertilizer, and the crop does not pay until fall.' },
      { say: 'The gap between spending and selling is why farms borrow. An operating loan covers the months in between, and it is repaid when the crop sells.' },
      {
        say: 'A lender wants three things. First, what you own and owe. Second, a plan for the cash. Third, a budget that shows the crop can pay it back.',
        board: {
          title: 'What a lender looks at',
          lines: [
            'Balance sheet: assets − liabilities = net worth',
            'Cash-flow plan: money in, money out, by month',
            'Enterprise budget: can the crop pay it back?',
            'Records: last year’s real numbers',
          ],
        },
      },
      { say: 'Assets are what you own: equipment, animals, stored grain, cash. Liabilities are what you owe: loans and bills. The difference is your net worth.' },
      {
        solve: {
          title: 'Net worth',
          prompt: 'Tomás’s farm now owns $205,000 in assets and owes $150,000 in liabilities. What is his net worth? (Last year it was $65,000.)',
          answer: 55000,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'Net worth = assets − liabilities.',
            '205,000 − 150,000 = ?',
          ],
          solution: 'Net worth = $205,000 − $150,000 = $55,000. That is $10,000 less than last year, so his net worth fell.',
          after: 'Bigger is not always better. A lender watches whether net worth is rising or falling.',
        },
      },
      {
        check: {
          ask: 'Which of these is a liability on a farm’s balance sheet?',
          replies: ['A tractor', 'Grain in the bin', 'The balance of a bank loan'],
          right: 2,
          why: 'A liability is something owed. The tractor and the grain are assets. The part of the loan not yet repaid is a liability.',
        },
      },
      {
        say: 'Now the cash-flow plan. It follows the cash through the year. Spring is the squeeze: lots going out, nothing coming in.',
        board: {
          title: 'Spring cash flow (example)',
          lines: [
            'Cash on hand in March: $6,000',
            'Operating loan received: + $35,000',
            'Seed, fertilizer, fuel, rent: − $38,000',
            'Cash in the bank in September: $3,000',
          ],
        },
      },
      { say: 'Tomás’s lender also asks about last year. A farm that keeps real records of last year’s yields and costs is a safer bet than one working from memory.' },
      { say: 'Without the loan he would be $32,000 short before planting even finished. That is a plan for borrowing, not a sign of weakness.' },
      {
        solve: {
          title: 'Year-end cash',
          prompt: 'In September Tomás has $3,000. The harvest sells for $62,000. He repays the $35,000 loan plus $1,500 interest and pays $9,000 in fall costs. How much cash does he have at the end of the year?',
          answer: 19500,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'Add what comes in: 3,000 + 62,000.',
            'Subtract the loan (35,000), the interest (1,500) and the fall costs (9,000).',
          ],
          solution: 'Cash in: $3,000 + $62,000 = $65,000. Cash out: $35,000 + $1,500 + $9,000 = $45,500. $65,000 − $45,500 = $19,500.',
          after: 'Nineteen thousand five hundred. That is what he has to live on and start next year with.',
        },
      },
      { say: 'Two honesty rules. Use usual yields and prices, not the best year. And never pad a number. Lying on a loan application is fraud, and it ends careers.' },
      { say: 'On taxes: farms report income and costs to the IRS on Schedule F, Profit or Loss From Farming. Save every receipt and ask a tax preparer.' },
      {
        check: {
          ask: 'Who should Tomás ask about how to report his farm income and costs on his taxes?',
          replies: ['A friend who also farms', 'A licensed tax preparer who knows farms', 'The seed dealer'],
          right: 1,
          why: 'Tax rules are detailed and change. A tax professional keeps you legal and may save you money. A friend or a seed dealer is not accountable for your return.',
        },
      },
      {
        say: 'Finally, the ask. A lender hears dozens of requests. Be brief and specific. Say how much, what for, when, and how you will repay it.',
        board: {
          title: 'The loan request in four sentences',
          lines: [
            'How much: $35,000 operating loan',
            'What for: seed, fertilizer, fuel for 80 acres',
            'When repaid: from the fall harvest, by December',
            'Backup: crop insurance and a second sales plan',
          ],
        },
      },
      { say: 'Notice the backup. A lender knows weather can go wrong. A plan that says what happens if it does is more trusted than one that says it will not.' },
      {
        check: {
          ask: 'Which opening for a loan request is best?',
          replies: ['I need money soon and will pay back someday', 'Please help, my farm is in trouble', 'I am asking for $35,000 for seed and fuel, repaid from the fall harvest by December'],
          right: 2,
          why: 'A lender needs an amount, a purpose and a repayment source. The first two leave out what the lender must know to say yes.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences you would say to a lender: how much you need, what for, and how you will repay. Use a real or imagined small project.',
          example: 'I am asking for $2,000 to buy seed and tools for a market garden, repaid from sales by October.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A balance sheet shows assets minus liabilities equals net worth; a cash-flow plan follows money in and out by season.',
      'Farms borrow in spring and repay in the fall because costs come before the crop sells.',
      'A good loan request gives the amount, the use, the repayment source and a backup.',
      'Use honest numbers, keep receipts, and ask a tax preparer about farm taxes.',
    ],
    words: [
      { term: 'asset', means: 'something a farm owns that has value, like equipment, animals or stored grain' },
      { term: 'liability', means: 'money a farm owes, like a loan balance or an unpaid bill' },
      { term: 'net worth', means: 'assets minus liabilities' },
      { term: 'operating loan', means: 'short-term borrowing to pay costs until the crop sells' },
      { term: 'cash flow', means: 'the money coming in and going out over time' },
      { term: 'Schedule F', means: 'the IRS form for reporting farm profit or loss' },
    ],
    homework: {
      deed: 'Build your own net worth statement and a 3-month cash-flow plan',
      how: '1. Open a Google Sheet or Excel file for your own use, kept private. 2. List what you own (cash, a phone, a bike, savings) and what you owe (loans, bills) with rough dollar figures. 3. Subtract to get your net worth. 4. For the next three months, make a table of money in and money out and the balance at the end of each month. 5. Write one sentence on the month with the least cash.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ag101-12',
    title: 'Food safety and traceability: working a recall',
    minutes: 13,
    goals: [
      'Use a lot code to trace a food back through the chain',
      'Name the temperatures that keep food safe',
      'Write a short trace report a manager can act on',
    ],
    steps: [
      {
        say: 'Today a store manager calls. One carton of milk smells off. In the plant’s quality office, your job is to find out how far the trouble goes.',
        board: {
          title: 'AG 101 · Lesson 12: Working a recall',
          lines: [
            'Case: one bad carton, one lot code',
            'Trace back to the farm, forward to the store',
            'Check the cold chain records',
            'Report in one clear page',
          ],
        },
      },
      { say: 'Back in lesson one you followed milk down the chain. Now you walk it backward, from the carton to the cow, using the records each link kept.' },
      {
        say: 'Every package carries a code. It tells you the plant, the date and the lot, which is everything made from one batch on one run.',
        board: {
          title: 'The code on the carton',
          lines: [
            'Plant code: which plant made it',
            'Date: when it was made, and a use-by date',
            'Lot number: the batch it came from',
            'One lot can fill thousands of cartons',
          ],
        },
      },
      { say: 'The basic idea of tracing is one step back, one step forward. Each link knows who sent it the food and who it sent the food to.' },
      { say: 'So the plant can tell which farms filled a lot and which stores got it. With no code, there is no trace, and everything comes off the shelf.' },
      {
        lab: {
          title: 'Trace a carton',
          at: 0,
          intro: 'Come to the demonstration table. I have the carton the store sent back, the plant log and the truck chart. Let us trace it step by step.',
          steps: [
            {
              do: 'Read the lot code',
              see: 'The carton reads: plant 31, date 03-14, lot L-4417. The lot is every carton filled from the same batch of milk on one run.',
            },
            {
              do: 'Open the plant log',
              see: 'Lot L-4417 held milk from three farm pickups and was sent to nine stores. The log lists each store and how many cases it received.',
            },
            {
              do: 'Decide how much to pull',
              ask: 'One carton from L-4417 smells off. What does the plant do?',
              replies: ['Pull every carton of the lot, from every store', 'Pull only that store’s cartons', 'Wait for more complaints'],
              right: 0,
              why: 'Anything from the same lot may share the problem. Pulling the whole lot is the safe move, and the code is what makes that possible.',
            },
            {
              do: 'Check the truck chart',
              see: 'The delivery truck’s temperature chart shows 52°F in the trailer for about three hours on Tuesday. Cold food is held at 41°F or colder.',
            },
            {
              do: 'Read the chart',
              ask: 'What does that chart tell you?',
              replies: ['The milk was fine', 'The cold chain broke, which could explain the smell', 'The cow was sick'],
              right: 1,
              why: 'Milk held at 52°F for hours lets bacteria grow. The chart is a lead, not a proof. The next step is to check the other stores on that truck.',
            },
          ],
          record: 'In your own words: how does a lot code let a plant find every carton that might be affected?',
          after: 'Code to lot, lot to farms, lot to stores, truck to temperature. You just ran a real trace.',
        },
      },
      { say: 'The store, the truck driver and the plant each keep a log. A trace is only as good as the weakest log. One missing page can break the chain.' },
      { say: 'Two temperatures to know. Cold food is kept at 41°F or colder, and hot food at 135°F or hotter. In between is the danger zone, where germs grow fast.' },
      {
        say: 'In the danger zone, a food business is racing the clock. The longer food sits there, the more germs multiply, and cooking may not undo the harm.',
        board: {
          title: 'Temperatures that matter',
          lines: [
            'Cold: 41°F or colder',
            'Hot: 135°F or hotter',
            '41–135°F: the danger zone, where germs multiply',
            'Home fridge: 40°F or colder; check with a thermometer',
          ],
        },
      },
      {
        check: {
          ask: 'Which temperature falls in the danger zone for food?',
          replies: ['38°F', '70°F', '150°F'],
          right: 1,
          why: 'Between 41°F and 135°F germs grow fast. 38°F is cold enough and 150°F is hot enough. A warm kitchen at 70°F sits right in the zone.',
        },
      },
      { say: 'On the crop side, produce farms follow safety rules on water, worker hygiene and animals near the field. Some small farms are partly exempt.' },
      { say: 'A farm worker’s part is simple: wash your hands, keep sick people out of food, keep records, and write down every pickup and delivery.' },
      {
        check: {
          ask: 'What does "one step back, one step forward" mean in food tracing?',
          replies: ['Each link keeps records of who sent it food and who it sent food to', 'Workers should walk backward in the plant', 'Recalls always have two stages'],
          right: 0,
          why: 'Each link in the chain knows its supplier and its customers. Put those records together and you can trace in both directions.',
        },
      },
      { say: 'A recall has levels, from a quiet pull of one lot to a public warning. The plant works with regulators such as the FDA or USDA to decide which.' },
      {
        say: 'Last step: the report. The plant manager has two minutes. Your report must say what you found, how big it is, and what you recommend.',
        board: {
          title: 'A trace report has',
          lines: [
            'The lot, the dates and how many cases',
            'Which farms and which stores are involved',
            'What the records show: temperatures, times',
            'What you recommend, and who has been told',
          ],
        },
      },
      {
        code: {
          title: 'Write the trace report',
          kind: 'write',
          prompt: 'Write a short report to the plant manager about lot L-4417: the carton that smelled off, the three farms and nine stores in the lot, the truck that held 52°F for three hours, and what you recommend.',
          starter: '',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Names the lot', uses: 'L-?4417' },
            { name: 'Gives the temperature or time found', uses: '52|three hours', flags: 'i' },
            { name: 'Recommends an action', uses: '\\b(recommend|pull|remove|hold|recall|check|call|notify)\\w*', flags: 'i' },
          ],
          hints: [
            'Open with the lot number and what was reported: one carton that smelled off.',
            'Give the facts from the records, then end with what you recommend: pull the lot and check the other stores on that truck.',
          ],
          solution: 'Lot L-4417 is under review after one carton smelled off at a store. The lot held milk from three farm pickups and went to nine stores. The delivery truck chart shows the trailer at 52°F for about three hours on Tuesday, which is above the 41°F limit. I recommend that we pull every carton from the lot at all nine stores today. I also recommend checking the other loads that were on that truck. I have told the store manager and will report again when the stores confirm.',
          review: 'The professor looks for the lot, the facts from the records, a clear recommendation and who was told.',
          after: 'Facts, size, action. That is a report a manager can read in one minute and act on.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a food company put a lot code on every package?',
          look: ['lot', 'trace', 'recall', 'batch'],
          model: 'The lot code ties each package to a batch, so if something goes wrong the company can find every package from that batch and the farms and stores involved, instead of pulling everything.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A lot code ties a package to a batch, so a recall can pull exactly what is affected.',
      'Tracing works one step back, one step forward, through records each link keeps.',
      'Cold food is held at 41°F or colder and hot food at 135°F or hotter; between is the danger zone.',
      'A trace report says what the records show, how big the problem is and what to do.',
    ],
    words: [
      { term: 'lot code', means: 'a number on a package that identifies the batch it was made in' },
      { term: 'traceability', means: 'being able to follow a food back to its source and forward to where it went' },
      { term: 'recall', means: 'taking a product off the market because it may be unsafe' },
      { term: 'danger zone', means: 'the temperatures from 41°F to 135°F where germs grow fast' },
      { term: 'cold chain', means: 'keeping a food cold at every step from the farm to the table' },
    ],
    homework: {
      deed: 'Check your fridge temperature and trace one packaged food in your kitchen',
      how: '1. Put an appliance thermometer in a glass of water on the middle shelf for several hours or overnight, then write down the temperature (it should be 40°F or colder). 2. Pick one packaged food and copy its lot or date code, the company and the use-by date. 3. Check the current recalls page to see whether it appears. 4. Write a five-line trace sheet: product, code, source, where you bought it, what you found.',
      link: 'https://www.foodsafety.gov/recalls-and-outbreaks',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ag101-13',
    title: 'Project: plan a small grow-out trial',
    minutes: 13,
    goals: [
      'Choose a fast crop and a container that fit your space and season',
      'Work out the growing area and a budget for the trial',
      'Write a one-page plan with a question, dates and what you will measure',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will run one real project in your own home: grow a small crop, track it honestly, and show what you learned.',
        board: {
          title: 'AG 101 · Lesson 13: Plan the trial',
          lines: [
            'The project: one tray, one crop, one honest record',
            'Plan it · Grow it · Check it · Show it',
            'Today: choose, measure, budget, write the plan',
            'Cost: under about $15 and a sunny spot',
          ],
        },
      },
      { say: 'This is the same work a farm does every spring on a bigger scale: pick a crop, budget it, plan the dates, and decide what you will measure.' },
      { say: 'A trial also teaches what a textbook cannot. You will meet the limiting factor face to face, and you will have the numbers to prove it.' },
      {
        say: 'First pick a crop that finishes fast. You should see a result within a few weeks, not a season. There are three good choices.',
        board: {
          title: 'Three fast crops for a tray or pot',
          lines: [
            'Microgreens: ready in about 7 to 14 days',
            'Radishes: about 25 to 30 days to a small root',
            'Baby lettuce leaves: about a month to cut',
            'Pick the one you will really eat and enjoy',
          ],
        },
      },
      { say: 'Microgreens are the easiest in winter. Radishes and lettuce like cool weather and plenty of light. Whatever you choose, read the seed packet.' },
      { say: 'One safety point. Buy seed meant for food. Seed that is dyed pink or blue has been treated with a fungicide and is not for eating.' },
      {
        check: {
          ask: 'You find a packet of bright pink seed at a hardware store. What should you do?',
          replies: ['Eat the sprouts anyway, since they are only seed', 'Skip it: dyed seed is treated and not for eating', 'Rinse the seed well and use it'],
          right: 1,
          why: 'Dye marks seed treated with a fungicide, meant for planting in fields. Buy untreated seed sold for food or sprouting instead.',
        },
      },
      {
        say: 'Now the setup. You need light, a container, a growing mix, and water. None of it has to be fancy, and most of it can be recycled.',
        board: {
          title: 'What you need',
          lines: [
            'Light: a sunny window, or a cheap grow light',
            'A tray or pot with drainage holes and a saucer',
            'Potting mix from a bag, not soil from outside',
            'Seed meant for food, and room-temperature water',
          ],
        },
      },
      { say: 'Why bag mix and not yard soil? Yard soil carries weeds, pests and germs, and it packs down hard in a pot. Potting mix is light and clean.' },
      {
        say: 'Next, size. Farmers measure everything per acre. You will measure per square foot. Square inches divided by 144 gives square feet.',
        board: {
          title: 'The growing area',
          lines: [
            'Tray: 10 in × 20 in = 200 square inches',
            '200 ÷ 144 = about 1.4 square feet',
            'Your result per square foot is what matters',
            'Same tray next time means a fair comparison',
          ],
        },
      },
      {
        solve: {
          title: 'The tray budget',
          prompt: 'Your trial needs potting mix at $6.40, a packet of seed at $3.10, and a saucer at $1.50. You already own the tray. What is the total cost of the trial, in dollars?',
          answer: 11,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Add the three costs.',
            '6.40 + 3.10 = 9.50, and then add 1.50.',
          ],
          solution: '$6.40 + $3.10 + $1.50 = $11.00. The tray costs nothing because you already own it. Write down even small costs, since cost per ounce is one of your results.',
          after: 'Eleven dollars. Real farm budgets have the same lines: seed, growing mix, equipment.',
        },
      },
      { say: 'Now ask a question you can answer with numbers. Not "will it grow?" but "how many ounces will one tray give in 14 days?" A number can be checked.' },
      {
        say: 'Then decide what you will record. Keep it short, so you really do it every day.',
        board: {
          title: 'What to record',
          lines: [
            'Planting date and the seed amount',
            'Each day: watered or not, height, notes',
            'The day the first seeds sprout',
            'Harvest weight and the total cost',
          ],
        },
      },
      { say: 'Last, pick your dates. Count back from when you want to harvest, using the days on the seed packet, and write both dates in your plan.' },
      {
        check: {
          ask: 'Which is the best question for the trial?',
          replies: ['Will my tray be the best one ever?', 'How many ounces will my tray give in 14 days?', 'Is gardening fun?'],
          right: 1,
          why: 'A good question has a number you can measure. "Best ever" and "fun" cannot be checked. Ounces in 14 days can.',
        },
      },
      {
        note: {
          prompt: 'What is the "shortest stave" most likely to be for your setup: light, water, warmth or something else? Write why you think so.',
          example: 'Light. My window faces north and gets only a few hours of sun in winter.',
        },
      },
      {
        code: {
          title: 'Write your one-page plan',
          kind: 'write',
          prompt: 'Write your plan in four to eight sentences: which crop, where it will grow, the date you will plant, what you will measure, and the question you want answered.',
          starter: '',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Names a crop', uses: '\\b(microgreens?|radish(es)?|lettuce|greens|peas|sunflower|arugula|basil|cress|kale)\\b', flags: 'i' },
            { name: 'Gives a date or a number of days', uses: '\\d' },
            { name: 'Says what you will measure', uses: '\\b(measure|weigh|count|record|track|log)\\w*', flags: 'i' },
          ],
          hints: [
            'Start with the crop and the spot: "I will grow radishes in a tray on my kitchen windowsill."',
            'Then add the planting date, what you will weigh or measure, and the question, such as how many ounces in 14 days.',
          ],
          solution: 'I will grow microgreens in a 10 by 20 inch tray on my kitchen windowsill, which gets sun in the morning. I plan to sow the seed on Saturday and harvest about 12 days later. Each day I will log whether I watered and how tall the plants are. When I harvest, I will weigh the greens in ounces and add up my costs. My question is how many ounces one tray gives in 12 days, and whether light or water limits it.',
          review: 'The professor looks for a named crop and place, a date, a concrete measurement and a question that numbers can answer.',
          after: 'That is a plan: a crop, a date, a measurement and a question. Many projects never get that far.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a fast, food-safe crop (microgreens, radishes or baby lettuce) and untreated seed meant for food.',
      'Square inches divided by 144 gives square feet, the unit you will judge your yield in.',
      'Budget every cost, even small ones, because cost per ounce is one of your results.',
      'A good plan names the crop, the date, what you will measure and a question numbers can answer.',
    ],
    words: [
      { term: 'grow-out trial', means: 'a small test of how a crop performs, measured and recorded' },
      { term: 'treated seed', means: 'seed coated with a fungicide and usually dyed, not for eating' },
      { term: 'potting mix', means: 'a light, clean bagged growing mix for containers' },
      { term: 'drainage holes', means: 'holes in a container that let extra water out so roots do not rot' },
    ],
    homework: {
      deed: 'Write your one-page trial plan and gather the supplies',
      how: '1. Choose your crop and your spot, and check how many hours of light it gets. 2. Measure your tray or pot and work out square feet (square inches ÷ 144). 3. Write down the budget: mix, seed, saucer, anything else. Keep it under about $15. 4. Write the plan page: crop, planting date, what you will record, your question. 5. Buy or gather what you need and photograph the setup before planting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ag101-14',
    title: 'Project: sow it and keep the grow log',
    minutes: 13,
    goals: [
      'Sow a tray correctly and label it',
      'Keep a daily log with the same measures each day',
      'Work out a germination rate and spot early trouble',
    ],
    steps: [
      {
        say: 'Today is planting day. You will sow the tray, start the log, and learn what early trouble looks like, so you can catch it in time.',
        board: {
          title: 'AG 101 · Lesson 14: Sow it and log it',
          lines: [
            'Sow it: wet mix, even seed, a label',
            'Log it: the same measures at the same time',
            'Germination rate: sprouted ÷ planted',
            'Watch for the signs of trouble',
          ],
        },
      },
      { say: 'Sowing is simple, and a few small habits make the difference. Wet the mix first so it is damp like a wrung-out sponge, not soggy.' },
      {
        say: 'Spread the seed evenly. Crowding makes weak plants that share too little light and air. Then cover as the packet says, and label it.',
        board: {
          title: 'Sowing day',
          lines: [
            'Damp mix, level, about an inch below the rim',
            'Spread seed evenly; cover as the packet says',
            'Label: crop, date sown, seed amount',
            'Water gently with a mister or a slow pour',
          ],
        },
      },
      { say: 'Cover depth matters. Big seeds like radish go in about half an inch down. Microgreen seeds are usually pressed on the surface and covered lightly.' },
      { say: 'Keep it warm, around a normal room temperature, and out of a cold draft. Seeds need damp and warmth to wake up, and light comes after they sprout.' },
      {
        lab: {
          title: 'Dessa’s calf chart',
          at: 1,
          intro: 'Come over to the stalls. Dessa keeps a chart on the calf, and it shows the log habit better than I can. Let us read it together.',
          steps: [
            {
              do: 'Read the calf’s chart',
              see: 'The chart lists date, time, bottle taken, temperature and a note. For three mornings in a row the calf drank her full bottle.',
            },
            {
              do: 'Find the odd day',
              ask: 'On day four the calf left a third of her bottle. What does Dessa do?',
              replies: ['Writes it down and checks her again in a few hours', 'Throws the chart away', 'Feeds her double next time'],
              right: 0,
              why: 'One odd entry is a note to watch, not a crisis. Dessa records it and looks again soon. A trend would be a reason to call the vet.',
            },
            {
              do: 'Compare with the card above the pen',
              see: 'A card pinned above the pen lists the bottle size, the times and what counts as normal. A record only means something when you know what normal looks like.',
            },
            {
              do: 'Ask about the times',
              ask: 'Why does Dessa check at the same times every day?',
              replies: ['The calf likes company', 'So the numbers can be compared from day to day', 'It is a rule for the whole county'],
              right: 1,
              why: 'The same time and the same measure make the days comparable. If the times change, the numbers can change for no real reason.',
            },
          ],
          record: 'In your own words: what makes a daily log useful when something goes wrong?',
          after: 'Same time, same measure, write it down, know what normal looks like. Your tray log works exactly like that chart.',
        },
      },
      { say: 'Do not hover. Looking at the tray ten times a day does not help it. One careful check at the same time each day is worth more.' },
      {
        say: 'Here is your log. One row a day takes two minutes. If you can, take a photo at the same spot each day.',
        board: {
          title: 'The grow log: one row a day',
          lines: [
            'Date and day number since sowing',
            'Watered? Yes or no',
            'Height in inches, same spot each time',
            'Temperature and light notes',
            'What I saw: anything odd',
          ],
        },
      },
      { say: 'A farm does the same with a field. A scout walks it each week, notes what he sees and where, and compares it with the last visit.' },
      { say: 'Write what you see, not what you hope. If half the seeds did not sprout, write that. A log full of good news is not a log.' },
      {
        say: 'A key number to compute: the germination rate. It tells you how many of the seeds you planted really sprouted.',
        board: {
          title: 'Germination rate',
          lines: [
            'Rate = seeds that sprouted ÷ seeds planted × 100',
            'Count 40 planted, 34 sprouted: 34 ÷ 40 = 0.85',
            '0.85 × 100 = 85 percent',
            'Count a small patch if the tray is crowded',
          ],
        },
      },
      {
        solve: {
          title: 'Germination rate',
          prompt: 'You planted 40 radish seeds in a test patch and 34 sprouted. What is the germination rate, as a percent?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Divide sprouted by planted: 34 ÷ 40.',
            '34 ÷ 40 = 0.85. Multiply by 100 to get a percent.',
          ],
          solution: '34 sprouted ÷ 40 planted = 0.85. 0.85 × 100 = 85 percent.',
          after: 'Eighty-five percent is good. Old seed or cold soil would have given much less.',
        },
      },
      {
        solve: {
          title: 'Growth rate',
          prompt: 'On day 6 your seedlings are 1.5 inches tall. On day 9 they are 3.0 inches tall. How many inches a day did they grow between day 6 and day 9?',
          answer: 0.5,
          tolerance: 0.02,
          unit: 'inches a day',
          hints: [
            'Subtract the first height from the second.',
            '3.0 − 1.5 = 1.5 inches over 3 days. Divide by 3.',
          ],
          solution: 'Growth = 3.0 − 1.5 = 1.5 inches. Over 9 − 6 = 3 days, that is 1.5 ÷ 3 = 0.5 inches a day.',
          after: 'A half inch a day. If it stops climbing, the log will show it, and you will know to look.',
        },
      },
      {
        say: 'Early trouble has signs. Seedlings that fall over at the base are usually in too-wet mix, and the cure is less water and more air.',
        board: {
          title: 'Early signs of trouble',
          lines: [
            'Tall, thin and pale: not enough light',
            'Falling over at the base: mix too wet',
            'Fuzz with a musty smell: wet, still air (mold)',
            'Slow and yellow: cold, or short of light',
          ],
        },
      },
      { say: 'Water is the thing beginners get wrong most. Plants need damp mix, not wet mix. Roots need air as well as water, so soggy mix can kill them.' },
      {
        check: {
          ask: 'Your seedlings are tall, thin and pale, leaning toward the window. What is the most likely cause?',
          replies: ['Too much water', 'Too little light', 'Too much seed'],
          right: 1,
          why: 'Seedlings stretch toward light when they do not get enough. More light, not more water, is the fix. Light is the short stave here.',
        },
      },
      {
        check: {
          ask: 'Your tray is damp, smells musty and has white fuzz. What should you change?',
          replies: ['Water it twice as often', 'Cover it to keep the damp in', 'Water less and add airflow, then log the change'],
          right: 2,
          why: 'A musty smell with fuzz means mold (smell-free fuzz on roots can be harmless root hairs). Water less, add air, and log the change.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the log have the same measures at the same time every day?',
          look: ['compare', 'same', 'trend', 'day'],
          model: 'The same measures at the same time make each day comparable, so you can see a real trend, like slow growth, instead of noise from changing how you measured.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sow into damp (not soggy) mix, spread the seed evenly, and label the tray with the date and seed amount.',
      'A good log has one row a day with the same measures at the same time, and records what you see, not what you hope.',
      'Germination rate is sprouted divided by planted, times 100.',
      'Tall and pale means too little light; falling at the base or white fuzz means too wet.',
    ],
    words: [
      { term: 'germination', means: 'a seed waking up and starting to grow' },
      { term: 'germination rate', means: 'the share of planted seeds that sprout' },
      { term: 'grow log', means: 'a daily record of a crop’s care and growth' },
      { term: 'legginess', means: 'tall, thin, pale growth from too little light' },
      { term: 'damping off', means: 'seedlings collapsing at the base in mix that is too wet' },
    ],
    homework: {
      deed: 'Sow your tray and write the first three days of your log',
      how: '1. Wet the mix until it is damp, not soggy, and level it in the tray. 2. Spread the seed evenly and cover as the packet says. 3. Label it with the crop, the date and how much seed you used, and set it in your spot. 4. Make a log with columns for date, watered, height, temperature and notes. Fill in day 1. 5. Log days 2 and 3 as well, with a photo each day. Keep the log going until harvest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ag101-15',
    title: 'Project: harvest, measure and find what limited you',
    minutes: 13,
    goals: [
      'Turn your harvest into yield per square foot and cost per ounce',
      'Name the limiting factor from your own log',
      'Decide the one change to try next',
    ],
    steps: [
      {
        say: 'Your tray has had its time. Today you harvest, weigh it, and work out what the numbers say. Whether it did well or badly, you have data.',
        board: {
          title: 'AG 101 · Lesson 15: Check and improve',
          lines: [
            'Harvest and weigh it',
            'Yield per square foot and cost per ounce',
            'Find the shortest stave',
            'Change one thing, not three',
          ],
        },
      },
      { say: 'Harvest clean. Cut microgreens just above the soil with clean scissors, or pull and trim radishes. Weigh it all before you eat any.' },
      { say: 'Food safety first: rinse what you harvest, and eat only a crop from food seed. If anything looks or smells wrong, do not eat it. Compost it.' },
      {
        say: 'Two numbers tell the story. Yield per square foot says how well the tray grew. Cost per ounce says whether it was worth the money.',
        board: {
          title: 'Your two results',
          lines: [
            'Yield per sq ft = ounces harvested ÷ square feet',
            'Cost per ounce = total cost ÷ ounces harvested',
            'Example: 2.8 oz from 1.4 sq ft is 2.0 oz per sq ft',
            'Example: $8.40 for 2.8 oz is $3.00 an ounce',
          ],
        },
      },
      {
        solve: {
          title: 'Yield per square foot',
          prompt: 'A tray of about 1.4 square feet gave 2.8 ounces of microgreens. What is the yield in ounces per square foot?',
          answer: 2,
          tolerance: 0.05,
          unit: 'oz per sq ft',
          hints: [
            'Yield per square foot = ounces ÷ square feet.',
            '2.8 ÷ 1.4 = ?',
          ],
          solution: '2.8 oz ÷ 1.4 sq ft = 2.0 ounces per square foot.',
          after: 'Two ounces a square foot. Now compare your own number with that, and with your next trial.',
        },
      },
      {
        solve: {
          title: 'Cost per ounce',
          prompt: 'The same trial cost $8.40 in seed, mix and a saucer, and gave 2.8 ounces. What did each ounce cost, in dollars?',
          answer: 3,
          tolerance: 0.05,
          unit: 'dollars per ounce',
          hints: [
            'Cost per ounce = total cost ÷ ounces.',
            '8.40 ÷ 2.8 = ?',
          ],
          solution: '$8.40 ÷ 2.8 oz = $3.00 per ounce. Equipment you use again (the tray) is spread over later trials, so the second round costs less per ounce.',
          after: 'Three dollars an ounce. The first trial is always the expensive one. A second tray costs far less, because the saucer and tray are already paid for.',
        },
      },
      { say: 'Weigh in the same unit you planned in. Ounces are fine, and so are grams. Just use one unit everywhere, so the arithmetic stays simple.' },
      { say: 'Count the cost honestly, too. Include the seed, the mix, the saucer, even a bit of the light or the water if you want. Leave nothing out to look good.' },
      { say: 'Remember the barrel with the short stave. Now you find yours. Read your log from the top and ask: where did growth slow or stop?' },
      {
        say: 'Use the log like a detective. Each sign in it points to one of the staves: light, water, warmth, seed quality or space.',
        board: {
          title: 'Find your short stave',
          lines: [
            'Leggy and pale: light',
            'Wilting or crispy edges: too little water',
            'Rot, fuzz or collapse: too much water, no air',
            'Slow from day one: cold, or old seed (germination)',
          ],
        },
      },
      {
        check: {
          ask: 'Your germination rate was only 40 percent and the plants that came up grew fine. What was the likely limit?',
          replies: ['Too much water', 'Seed quality or sowing', 'Too many seedlings'],
          right: 1,
          why: 'Healthy growth in the plants that sprouted rules out most care problems. Poor sprouting points to old seed, bad sowing or a cold start.',
        },
      },
      { say: 'Compare with a fair yardstick. Your own next trial is the best one. Store prices differ by size and season, so use them only as a rough guide.' },
      { say: 'If your trial failed, that is still a result. Write what happened, what you think caused it, and what you would change. That is how research works.' },
      {
        say: 'Now change one thing. Not three. If you change light, water and mix at once and it improves, you will not know which one mattered.',
        board: {
          title: 'The one-change rule',
          lines: [
            'Pick the shortest stave from your log',
            'Change only that: more light, less water',
            'Keep everything else the same',
            'Run a second tray and compare the numbers',
          ],
        },
      },
      { say: 'A farm does this every season. The record of this year decides what to change next year, and the farmers who write it down get better faster.' },
      {
        check: {
          ask: 'A grower moves her tray to a brighter window, waters less and swaps the mix, and yield jumps. What can she say?',
          replies: ['The new window is what worked', 'Less water is what worked', 'It improved, but she cannot tell which change did it'],
          right: 2,
          why: 'Three changes at once hide the cause. Change one thing at a time to learn which change really matters.',
        },
      },
      {
        check: {
          ask: 'Your best plant was twice the size of the others. Which number should you report for your tray?',
          replies: ['The best plant, since it shows what is possible', 'The weight of the whole harvest, divided by the area', 'Whichever looks most impressive'],
          right: 1,
          why: 'Report the whole tray, not the best part. Cherry-picking the best plant makes the results look better than they were, and you cannot compare it fairly.',
        },
      },
      {
        explain: {
          ask: 'In your own words: which factor limited your tray, and what in your log shows it?',
          look: ['light', 'water', 'limit', 'log'],
          model: 'Name the factor, such as light or water, and point to an entry that shows it: pale and leaning plants for light, or fuzz and collapse for too much water. A limit you can show in your own data is the one to fix first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Yield per square foot is ounces divided by square feet, and cost per ounce is total cost divided by ounces.',
      'The log points to the limiting factor: light, water, warmth, seed or space.',
      'A failed trial is still a result: write what happened, why, and what to change.',
      'Change one thing at a time, and report the whole tray, never the best plant.',
    ],
    words: [
      { term: 'yield per square foot', means: 'how much a crop produced for each square foot of growing area' },
      { term: 'cost per ounce', means: 'total cost divided by the ounces harvested' },
      { term: 'one-change rule', means: 'changing only one thing between trials so you can tell what worked' },
      { term: 'cherry-picking', means: 'reporting only the best result and leaving out the rest' },
    ],
    homework: {
      deed: 'Harvest, weigh your tray and work out your two results',
      how: '1. Harvest cleanly and weigh it on a kitchen scale in ounces (or grams). 2. Work out yield per square foot: ounces ÷ square feet. 3. Add up every cost and work out cost per ounce. 4. Read your log and name the one factor that limited you, with the entry that shows it. 5. Write one sentence on the one change you would try in a second tray. Take a photo of the harvest on the scale.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ag101-16',
    title: 'Project: finish it, show it and name it on a résumé',
    minutes: 13,
    goals: [
      'Put your trial on one clear page with a table and a photo',
      'Write a résumé line and an interview answer that use real numbers',
      'Choose the next step in agriculture',
    ],
    steps: [
      {
        say: 'You grew something, measured it and learned from it. Today you turn that into something an employer, a teacher or a friend can see in two minutes.',
        board: {
          title: 'AG 101 · Lesson 16: Finish and show it',
          lines: [
            'One page that tells the whole story',
            'A résumé line with real numbers',
            'An interview answer in four parts',
            'What to learn next',
          ],
        },
      },
      { say: 'A project nobody sees might as well not exist. A good page makes it easy for someone to see what you did and why it matters.' },
      {
        say: 'Your one page has six parts. Keep each to a line or two. A photo of the finished trial goes at the top.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and a photo',
            'The question and your plan, in two lines',
            'A small table: planted, harvested, ounces, cost',
            'Your two numbers: yield and cost per ounce',
            'What limited it, and the one change you would try',
          ],
        },
      },
      { say: 'Be honest about the results. A report that says "light limited my yield, and here is the log entry" is stronger than one that claims a perfect crop.' },
      {
        say: 'Now the résumé line. It has a pattern: a strong verb, what you did, a number, and what came of it.',
        board: {
          title: 'A résumé line, built from your numbers',
          lines: [
            'Verb: Ran, Designed, Tracked, Measured',
            'What: a three-week container grow-out trial',
            'Number: yield 2.0 oz per sq ft, cost $3 per oz',
            'Result: found light limited growth; planned a fix',
          ],
        },
      },
      { say: 'Only write what is true. Your numbers are your own, and an interviewer may ask about every one. A modest true line beats a big false one.' },
      {
        check: {
          ask: 'Which résumé line is strongest for a student who ran the trial?',
          replies: ['Interested in agriculture and gardening', 'Ran a 3-week grow trial; logged daily and measured 2.0 oz per sq ft', 'Grew some plants for fun'],
          right: 1,
          why: 'A strong line has a verb, a specific thing done and a real number. The other two say nothing an employer can check.',
        },
      },
      { say: 'Now the interview. Someone asks: tell me about a project you did. Use four parts: the situation, the task, what you did, and the result.' },
      {
        say: 'This pattern is called STAR: situation, task, action, result. It keeps an answer short, in order, and about what you actually did.',
        board: {
          title: 'Answering with STAR',
          lines: [
            'Situation: I wanted to learn how crops grow',
            'Task: grow a tray and measure it honestly',
            'Action: logged daily, found the limit, changed one thing',
            'Result: yield, cost, and what I learned',
          ],
        },
      },
      {
        code: {
          title: 'Say it in an interview',
          kind: 'write',
          prompt: 'Write your answer to "Tell me about a project you did," in five to eight sentences. Cover the situation, the task, your actions and the result, and use at least two real numbers from your trial (or sensible ones if your trial is still running).',
          starter: '',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Uses at least two numbers', count: '\\d+(\\.\\d+)?', min: 2 },
            { name: 'Says what you learned or changed', uses: '\\b(learned|changed|found|realized|improved|next time|would)\\b', flags: 'i' },
            { name: 'Mentions the log or measuring', uses: '\\b(log|measured|weighed|recorded|tracked)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the situation and task: why you ran the trial and what you set out to measure.',
            'Then say what you did (a daily log), the result with two numbers, and what you learned or would change.',
          ],
          solution: 'I wanted to learn how a crop really grows, so I set up a grow-out trial with microgreens in one tray at home. My task was to measure it honestly and find what limited it. I sowed the seed, logged the height and watering every day, and weighed the harvest. The tray gave 2.8 ounces from about 1.4 square feet, which is 2.0 ounces per square foot, at a cost of about $3 an ounce. My log showed the plants leaning toward the window, so I found that light limited me. Next time I would add a cheap grow light and change nothing else, to see if it helps.',
          review: 'The professor looks for the four parts (situation, task, action, result), real numbers, and a clear lesson learned.',
          after: 'Situation, task, action, result, with numbers. That answer works in an interview for any job.',
        },
      },
      {
        say: 'Where do you show it? A portfolio can be a single shared folder or a short web page: your one page, your log, a few photos. Keep it neat and dated.',
      },
      {
        say: 'Also tell people. Show an extension agent, a community garden, a teacher or a local farmer. Feedback from someone in the field beats praise.',
      },
      {
        say: 'Now what next? Every path from here builds on what you just did. The close ones are soil, plants, and money.',
        board: {
          title: 'What to learn next',
          lines: [
            'AG 102 Soil Science: the mix your plants grew in',
            'AG 103 Plant Science: why light and water limited you',
            'AG 201 Agricultural Economics: the price side',
            'Join 4-H or FFA, a community garden or an extension class',
          ],
        },
      },
      {
        check: {
          ask: 'Your seedlings stretched toward the window. Which class explains how a plant uses light to grow?',
          replies: ['AG 201 Agricultural Economics', 'AG 102 Soil Science', 'AG 103 Plant Science'],
          right: 2,
          why: 'Plant Science covers photosynthesis, growth and what plants need. Soil Science is about the mix and Agricultural Economics is about prices and costs.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for this trial, using a verb, what you did, and one real number. Keep it to one sentence.',
          example: 'Ran a three-week container grow trial, logged growth daily and measured a yield of 2.0 oz per square foot.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class not knowing where food comes from. You now have a number from your own tray. That is the beginning of working in agriculture.' },
    ],
    recap: [
      'A one-page report has a photo, the question, a small table, your two numbers, and what limited it.',
      'A résumé line is a strong verb, what you did, a real number and a result, and it must be true.',
      'The STAR pattern (situation, task, action, result) keeps an interview answer short and clear.',
      'Show your work to someone in the field, and build next with AG 102, AG 103 and AG 201.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work you can show to an employer or school' },
      { term: 'résumé line', means: 'one short statement of what you did, with a number and a result' },
      { term: 'STAR', means: 'situation, task, action, result: a way to answer a project question' },
      { term: 'one-page report', means: 'a short write-up with a photo, a table, results and lessons' },
    ],
    homework: {
      deed: 'Finish your one-page report, show it to someone and add a résumé line',
      how: '1. Make a one-page report with a photo, your question, a small table, your yield and cost per ounce, what limited it and your one change. 2. Write a résumé line using a verb, what you did, a real number and a result. 3. Show the page to one real person (a relative, a teacher, a neighbor who gardens) and ask for one piece of feedback. 4. Save the page, the log and the photos in one folder with the date.',
      link: 'https://4-h.org/',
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
  {
    ask: 'A crop costs $720 an acre to grow and yields 180 bushels an acre. What price per bushel is the breakeven?',
    replies: ['$3.60', '$4.00', '$4.50', '$540'],
    right: 1,
    why: 'Breakeven price is cost per acre divided by yield per acre: 720 ÷ 180 = $4.00. Sell above it and the acre makes money.',
  },
  {
    ask: 'A truck of shelled corn weighs 33,600 pounds on the scale. Corn is 56 pounds a bushel. How many bushels is that?',
    replies: ['560', '1,880', '600', '5,600'],
    right: 2,
    why: '33,600 ÷ 56 = 600 bushels. Dividing by 60 gives 560, a slip that comes from using the wrong weight per bushel.',
  },
  {
    ask: 'A field is 660 feet by 660 feet. An acre is 43,560 square feet. About how many acres is the field?',
    replies: ['1 acre', '4 acres', '5 acres', '10 acres'],
    right: 3,
    why: '660 × 660 = 435,600 square feet, and 435,600 ÷ 43,560 = 10 acres. Always find area first, then divide by 43,560.',
  },
  {
    ask: 'A hybrid needs 110 days to mature, and the first frost is expected 95 days after planting. What is the best move?',
    replies: ['Pick a hybrid that matures in fewer days', 'Plant it deeper', 'Irrigate more to speed it up', 'Hope the frost comes late'],
    right: 0,
    why: 'Water does not shorten the days to maturity. A shorter-season variety fits the season, and planting one that cannot finish is a gamble.',
  },
  {
    ask: 'A cow gives 66 pounds of milk and eats 44 pounds of feed. What is her feed efficiency, in pounds of milk per pound of feed?',
    replies: ['0.67', '1.5', '22', '110'],
    right: 1,
    why: 'Feed efficiency is milk divided by feed: 66 ÷ 44 = 1.5. Flipping the numbers gives 0.67, a common slip.',
  },
  {
    ask: 'A coworker is about to climb into a bin of flowing grain to break up a clump. What is the right response?',
    replies: ['Hold the ladder for him', 'Tell him to be quick', 'Toss him a rope', 'Shut off and lock out the power and get trained help; no one enters flowing grain'],
    right: 3,
    why: 'Flowing grain can bury a person in seconds. The only safe course is power off and locked out, a helper outside and a trained rescue plan.',
  },
  {
    ask: 'A soil test report says to apply 2 pounds of nitrogen per 1,000 square feet. A garden is 250 square feet and the bag is 10-10-10. How much fertilizer?',
    replies: ['0.5 lb', '2 lb', '5 lb', '20 lb'],
    right: 2,
    why: 'Nitrogen needed is 2 × 0.25 = 0.5 lb. The bag is 10% nitrogen, so 0.5 ÷ 0.10 = 5 lb of fertilizer. Forgetting the bag’s percent gives 0.5.',
  },
  {
    ask: 'A farm owns $90,000 in assets and owes $60,000 in liabilities. What is its net worth?',
    replies: ['$30,000', '$60,000', '$90,000', '$150,000'],
    right: 0,
    why: 'Net worth is assets minus liabilities: 90,000 − 60,000 = $30,000. Adding them is a common mistake.',
  },
  {
    ask: 'The plant’s quality office learns that a carton from lot L-4417 smells off, and the delivery truck’s chart shows 52°F for hours. What should the plant do?',
    replies: ['Pull only that one carton', 'Wait for more complaints', 'Pull the whole lot at every store it went to', 'Reheat the milk at the store'],
    right: 2,
    why: 'Cartons from the same lot may share the problem, and milk held at 52°F is above the 41°F limit for cold food. The lot code makes a targeted recall possible.',
  },
  {
    ask: 'A grower moves her tray to a brighter window, waters less and swaps the mix, and yield jumps. What can she honestly say?',
    replies: ['It improved, but she cannot tell which change did it', 'The bright window caused it', 'Less water caused it', 'The new mix caused it'],
    right: 0,
    why: 'Three changes at once hide the cause. Changing one thing at a time, and logging it, is how you learn what really mattered.',
  },
];
