// FOOD 201 — Food Processing & Preservation. Professor Priya Nagarajan, the Test
// Kitchen (the Mill & Machine Shed). Why food spoils, heat (pasteurizing,
// canning, cooking), cold and drying, and fermenting, curing and packaging.
// Its stations: 0 the demonstration table (the cut apple; the drying
// rack's yield), 1 the canning bench (the pH meter and the pressure canner; the
// crock of cabbage), 2 the tasting table (Joon's blind codes: frozen berries).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'food201-1',
    title: 'Why food spoils and how to slow it',
    minutes: 12,
    goals: [
      'Name the main causes of spoilage and tell spoilage from danger',
      'Say which conditions let microbes grow: temperature, water, acid, oxygen',
      'Estimate how fast microbes multiply and what a preservation method takes away',
    ],
    steps: [
      {
        say: "Welcome to the Test Kitchen. I'm Professor Nagarajan. Wash up, tie on an apron, and pick up a spoon. First question: why does food go bad?",
        board: {
          title: 'FOOD 201 · Lesson 1: Why food spoils',
          lines: [
            'Spoilage: food that has become unpleasant',
            'Danger: food that can make you sick',
            'Four causes: microbes, enzymes, chemistry, damage',
            'Today: what each needs, and how to take it away',
          ],
        },
      },
      { say: 'I spent years making snack foods. A bag of chips has to taste right months after we fill it. That is a spoilage problem, and so is your fridge.' },
      {
        say: 'Spoilage has four causes. The biggest is microbes: bacteria, yeasts and molds, too small to see, eating your food.',
        board: {
          title: 'Four causes of spoilage',
          lines: [
            '1. Microbes: bacteria, yeasts, molds (sour milk, fuzz)',
            '2. Enzymes: the food\'s own (a cut apple browns)',
            '3. Chemistry: oxygen turns fats rancid, fades color',
            '4. Physical: bruising, drying out, freezer burn',
          ],
        },
      },
      { say: 'Enzymes are proteins that speed up reactions. A living plant uses them to ripen. After harvest they keep going and soften the fruit past ripe.' },
      { say: 'Oxygen slowly attacks fats, and the oil turns rancid. Physical damage matters too: a bruise lets microbes in, and a dry wind dries bread to a brick.' },
      { say: 'Now an important split. Spoilage microbes make food smell and taste bad. Pathogens are the ones that make you sick. They are not the same.' },
      { say: 'Many pathogens give no warning at all: no smell, no slime. That is why we use time, temperature and acid, never our noses, to judge safety.' },
      {
        check: {
          ask: 'Leftover chicken sat out all afternoon but smells fine. What is the best conclusion?',
          replies: ['It is safe, since it smells fine', 'It may be unsafe: pathogens often give no smell', 'It is unsafe only if it feels slimy'],
          right: 1,
          why: 'Pathogens can grow with no change in smell, look or feel. After a long time in the danger zone, the food is a risk no matter how it smells.',
        },
      },
      {
        say: 'What do microbes need? Warmth, water, a friendly pH, and for many, oxygen. Take one away and growth slows or stops. That is all of preservation.',
        board: {
          title: 'What microbes need',
          lines: [
            'Temperature: danger zone 40°F to 140°F (4°C to 60°C)',
            'Water: measured as water activity, aw (1.0 = pure water)',
            'Acid: below pH 4.6, botulism cannot grow; most others slow too',
            'Oxygen: molds need it; some bacteria do not',
            'Time: growth is exponential',
          ],
        },
      },
      { say: 'USDA calls 40 to 140°F the danger zone. Cold keeps food below it, and cooking and hot holding keep it above. In between, bacteria multiply fast.' },
      { say: 'The rule of thumb: perishable food left out more than two hours is out. In a hot car or a summer picnic, over 90°F, that drops to one hour.' },
      { say: 'Water activity, aw, is how much water is free for microbes. Fresh meat is about 0.99. Sugar and salt tie water up, so jam is near 0.8. Crackers: below 0.4.' },
      { say: 'Most bacteria want aw above about 0.9. Many molds will grow down to about 0.8. Below 0.6, nothing grows at all, which is why a dry cracker lasts.' },
      {
        lab: {
          title: 'The cut apple',
          at: 0,
          intro: 'Come over to the demonstration table. I have cut one apple into slices and set them out on four plates. We will watch the browning for twenty minutes.',
          steps: [
            {
              do: 'Plate A: leave the slices in the open air',
              see: 'Within minutes the cut faces go beige, and after twenty minutes they are a rusty brown. The skin is still bright.',
            },
            {
              do: 'Plate B: brush slices with lemon juice',
              see: 'Much slower. After twenty minutes they have only a faint tan. Lemon juice is acidic and also carries vitamin C, which fights browning.',
            },
            {
              do: 'Plate C: dip slices in boiling water for one minute',
              see: 'They go soft at the edges, but they stay pale white, even after twenty minutes in open air.',
            },
            {
              do: 'Plate C: explain why it stayed pale',
              ask: 'Why did the boiled slices stay pale?',
              replies: ['Heat destroyed the browning enzyme', 'Heat killed all the bacteria', 'Hot water washed the sugar out'],
              right: 0,
              why: 'Browning is an enzyme at work with oxygen. Heat changes the enzyme\'s shape so it stops working. Food companies blanch vegetables for the same reason.',
            },
            {
              do: 'Plate D: wrap slices tightly and chill them',
              see: 'Little oxygen reaches them and the cold slows the reaction. After twenty minutes they are still mostly pale.',
            },
          ],
          record: 'In your own words: what did lemon juice, boiling water and wrapping each take away from the browning reaction?',
          after: 'Four plates, four tools: acid, heat, no oxygen, cold. Real preservation is a mix of these, applied to each food.',
        },
      },
      {
        say: 'Now the part that surprises everyone: how fast microbes multiply. One bacterium splits into two, those into four, and so on.',
        board: {
          title: 'Doubling',
          lines: [
            'Ideal conditions: some bacteria double in about 20 min',
            'cells after n doublings = start × 2ⁿ',
            '1 cell → 1 hour: 2³ = 8 → 3 hours: 2⁹ = 512',
            'A real food slows this, but never to zero in the danger zone',
          ],
        },
      },
      {
        solve: {
          title: 'How many after two hours',
          prompt: 'A food starts with 100 bacteria in the danger zone. Ideal conditions: they double every 20 minutes. About how many are there after 2 hours? Use start × 2ⁿ, where n is the number of doublings.',
          answer: 6400,
          tolerance: 1,
          hints: [
            'Two hours is 120 minutes. How many 20-minute doublings fit in it?',
            'That is 6 doublings. Multiply 100 by 2 six times: 2⁶ = 64.',
          ],
          solution: '120 min ÷ 20 min = 6 doublings. 2⁶ = 64. 100 × 64 = 6,400 bacteria. A real food does not hit the ideal rate, but the climb is the lesson.',
          after: 'Sixty-four times more in two hours. That is why the two-hour rule exists.',
        },
      },
      {
        check: {
          ask: 'Which keeps a plain dried cracker from spoiling for months?',
          replies: ['Its water activity is too low for microbes to grow', 'The oven killed every germ for good', 'It is cold inside the box'],
          right: 0,
          why: 'Baking drives the water out, so aw falls below what microbes need. A sealed box that is later opened can still let moisture in, and then the cracker spoils.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an apple pie left on the counter all night less risky than leftover cooked rice, even though both are still warm?',
          look: ['acid', 'sugar', 'water', 'pH'],
          model: 'Apple pie is acidic and sugary, so its pH and water activity are against microbes. Cooked rice is low in acid with a lot of free water, so bacteria grow easily, and rice is a known risk when left out warm.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: every preservation method takes one thing away. Next time we begin with heat.' },
    ],
    recap: [
      'Food spoils by microbes, its own enzymes, chemistry such as oxidation, and physical damage.',
      'Spoilage is unpleasant; pathogens are dangerous, and many give no smell or look. Use time and temperature, not your nose.',
      'Microbes need warmth, free water, a friendly pH and time. The danger zone is 40 to 140°F.',
      'Every preservation method removes one of those needs; most real foods use several at once.',
    ],
    words: [
      { term: 'spoilage', means: 'a change that makes food unpleasant to eat' },
      { term: 'pathogen', means: 'a microbe that can make people sick' },
      { term: 'enzyme', means: 'a protein that speeds a reaction; the food\'s own ones cause browning and softening' },
      { term: 'danger zone', means: '40 to 140°F, the range in which bacteria multiply quickly' },
      { term: 'water activity (aw)', means: 'how much of a food\'s water is free for microbes; pure water is 1.0' },
      { term: 'oxidation', means: 'a reaction with oxygen, such as rancid fat or a browned apple' },
    ],
    homework: {
      deed: 'Audit your fridge: thermometer, shelf order, and a dated leftover',
      how: 'Put a cheap appliance thermometer in your fridge for a day. It should read 40°F or below, and your freezer 0°F. Check that raw meat sits on the lowest shelf. Write today\'s date on any leftovers and note how many days each has sat.',
      link: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'food201-2',
    title: 'Heat: pasteurizing, canning and cooking',
    minutes: 13,
    goals: [
      'Say what pasteurization does, and what it does not',
      'Choose water-bath or pressure canning by a food\'s pH',
      'Use the D-value to work out how long a heat treatment takes',
    ],
    steps: [
      {
        say: "Look at the canner on the bench. It looks like a pot with a lid. It is also the reason a jar of green beans can sit in a pantry for a year.",
        board: {
          title: 'FOOD 201 · Lesson 2: Heat',
          lines: [
            'Heat kills microbes: the hotter, the faster',
            'Pasteurizing: kills pathogens, keeps the food fresh',
            'Canning: heat + a sealed jar',
            'Cooking: safe internal temperatures',
          ],
        },
      },
      { say: 'Heat is the oldest tool. Give microbes enough of it for long enough, and they die. The skill is in the numbers: how hot, and how long.' },
      {
        say: 'Pasteurization was named for Louis Pasteur, who used mild heat to stop wine spoiling in the 1860s. Today it is mostly known from milk.',
        board: {
          title: 'Pasteurizing milk',
          lines: [
            'HTST: 161°F (72°C) for 15 seconds, then chilled',
            'Batch: 145°F (63°C) for 30 minutes',
            'UHT: 280°F (138°C) for 2 seconds',
            'Kills pathogens, not every microbe: still keep it cold',
          ],
        },
      },
      { say: 'Pasteurization targets the pathogens. Some harmless microbes survive, so pasteurized milk still sours. The fridge handles those.' },
      { say: 'UHT milk, heated much hotter and packed in sterile boxes, lasts months on a shelf. Once you open the box, it needs the fridge like any milk.' },
      {
        check: {
          ask: 'A carton of pasteurized milk goes sour in the fridge after three weeks. Did pasteurization fail?',
          replies: ['Yes, it should have sterilized the milk', 'No, it targets pathogens; survivors still grow slowly', 'Yes, the fridge should have stopped all growth'],
          right: 1,
          why: 'Pasteurization is not sterilization. Harmless microbes that survive grow slowly even in the cold, until the milk sours.',
        },
      },
      { say: 'Canning is stronger than pasteurizing. You heat the food in the sealed jar, and as it cools a vacuum pulls the lid down tight. Nothing new gets in.' },
      {
        say: 'The danger in a sealed jar is Clostridium botulinum. Its spores survive boiling and grow with no oxygen, making a toxin. Acid stops it.',
        board: {
          title: 'Which canner?',
          lines: [
            'pH 4.6 or below (high acid): fruit, pickles, jam',
            '   boiling-water bath, 212°F at sea level',
            'pH above 4.6 (low acid): beans, corn, meat, soup',
            '   pressure canner, 240°F (at 10 psi, sea level)',
            'Use a tested recipe; adjust time for altitude',
          ],
        },
      },
      { say: 'Boiling water tops out at 212°F at sea level, too cool to kill botulinum spores in a jar of beans. A pressure canner reaches 240°F.' },
      { say: 'Tomatoes sit close to the line, so tested recipes add bottled lemon juice or citric acid. Do not skip it, and do not trust a recipe from memory.' },
      { say: 'The tested sources are the USDA and the National Center for Home Food Preservation. Old family recipes may be unsafe, even if nobody ever got sick.' },
      {
        check: {
          ask: 'You want to can plain green beans, which are low in acid. Which method is right?',
          replies: ['A boiling-water bath, for a long time', 'A pressure canner at 240°F', 'No heat; the jar\'s seal is enough'],
          right: 1,
          why: 'Low-acid food needs 240°F to destroy botulinum spores. A longer boil is still 212°F, and a seal with no heat traps living spores in an oxygen-free jar.',
        },
      },
      {
        lab: {
          title: 'Which canner for which jar?',
          at: 1,
          intro: 'Come to the canning bench. Joon has the pH meter calibrated and four foods in cups. You pick the method for each.',
          steps: [
            {
              do: 'Probe the sliced peaches in syrup',
              see: 'The meter settles near pH 3.8, well under 4.6. Peaches are a high-acid food.',
            },
            {
              do: 'Probe the dill pickle brine',
              see: 'It reads about pH 3.4. Vinegar made it acidic, so this is an acidified food, safe in a water bath when the recipe is followed exactly.',
            },
            {
              do: 'Probe the green beans',
              ask: 'The green beans read around pH 5.5. Which canner?',
              replies: ['Boiling-water bath', 'Pressure canner', 'Either one'],
              right: 1,
              why: 'pH 5.5 is above 4.6, so botulinum spores could grow in a sealed jar. Only a pressure canner reaches the temperature needed.',
            },
            {
              do: 'Probe the chicken broth',
              see: 'About pH 6.5, barely acidic. It is low-acid, so a pressure canner again, and it must be held for the full tested time.',
            },
            {
              do: 'Press the center of a cooled lid',
              ask: 'A cooled lid clicks down and does not flex when pressed. What does that tell you?',
              replies: ['The jar has sealed', 'The food inside is safe', 'The jar was underprocessed'],
              right: 0,
              why: 'A concave lid that does not flex means a vacuum formed. The seal says nothing about whether the food was heated enough, which is why the tested time matters.',
            },
          ],
          record: 'In your own words: why did pH decide the method for each jar?',
          after: 'Acid first, then heat. A tested recipe tells you both. A jar that did not seal goes to the fridge, and you eat it soon.',
        },
      },
      { say: 'Now a way to work out how long. Each microbe has a D-value: the minutes at one temperature to kill 90 percent, one tenth of them left.' },
      {
        say: 'Kill 90 percent, then 90 percent of what is left, and so on. Each D-value of time cuts the count to a tenth. This is a "log reduction".',
        board: {
          title: 'The D-value',
          lines: [
            'D = minutes at one temperature to kill 90% (1 log)',
            'Start 1,000,000 → after 1 D: 100,000 → after 2 D: 10,000',
            'minutes = D × number of log reductions',
            'Canning low-acid food aims for 12 logs of botulinum',
          ],
        },
      },
      {
        solve: {
          title: 'How long to hold it',
          prompt: 'A food has 1,000,000 spores per jar. At the canner\'s temperature their D-value is 2 minutes. How many minutes of heat bring the count down to 10 spores?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'How many times do you divide by 10 to get from 1,000,000 down to 10?',
            'From 10⁶ to 10¹ is 5 log reductions. Each takes 2 minutes.',
          ],
          solution: '1,000,000 to 10 is a factor of 100,000, or 10⁵: 5 log reductions. 5 × 2 minutes = 10 minutes.',
          after: 'Real processes build in a large safety margin on top of this, which is why you follow the tested time exactly.',
        },
      },
      { say: 'Last, plain cooking. Heat is the kill step for raw meat, and it is measured with a thermometer, not by color. Here are the numbers to memorize.' },
      {
        say: 'These are USDA minimum safe internal temperatures, taken in the thickest part with a probe.',
        board: {
          title: 'Safe internal temperatures (USDA)',
          lines: [
            'Poultry, leftovers, casseroles: 165°F',
            'Ground beef, pork, lamb: 160°F',
            'Steaks, roasts, chops, fish: 145°F (rest 3 min for meat)',
            'Eggs: cook until yolk and white are firm',
          ],
        },
      },
      {
        note: {
          prompt: 'Write down the three temperatures and the dish you would check at each. Which have you probably guessed at before?',
          example: '165°F: roast chicken. 160°F: hamburgers. 145°F: pork chops.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pasteurization uses mild heat to kill pathogens, not every microbe: HTST milk is 161°F for 15 seconds, and it still needs the fridge.',
      'pH 4.6 is the line: acidic foods can be water-bath canned, and low-acid foods need a pressure canner at 240°F.',
      'D-value: minutes to kill 90 percent. Time needed equals D times the log reductions wanted.',
      'Cook to temperature, measured with a probe: 165°F for poultry, 160°F for ground meat, 145°F for steaks and fish.',
    ],
    words: [
      { term: 'pasteurization', means: 'mild heat that kills pathogens in a food without making it sterile' },
      { term: 'botulism', means: 'poisoning from a toxin made by Clostridium botulinum in low-acid, oxygen-free food' },
      { term: 'low-acid food', means: 'food with a pH above 4.6; needs a pressure canner' },
      { term: 'D-value', means: 'the time at a temperature to kill 90 percent of a microbe' },
      { term: 'log reduction', means: 'a tenfold drop in the number of microbes' },
      { term: 'internal temperature', means: 'the temperature measured in the thickest part of food with a probe' },
    ],
    homework: {
      deed: 'Calibrate a food thermometer and cook one meal to temperature',
      how: 'Test a probe thermometer in ice water, which should read 32°F. Then cook a chicken breast or hamburger and probe the thickest part. Check against the USDA\'s chart: 165°F for chicken, 160°F for hamburger. Note what the meat looked like when it hit the number.',
      link: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperature-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'food201-3',
    title: 'Cold and drying: freezing, chilling, dehydrating',
    minutes: 12,
    goals: [
      'Explain what chilling, freezing and drying do to microbes',
      'Say why fast freezing keeps food better than slow freezing',
      'Work out how much a food weighs after drying',
    ],
    steps: [
      {
        say: "Heat was the loud lesson. Today is the quiet one: cold and dryness. They do not kill much. They simply pause the microbes.",
        board: {
          title: 'FOOD 201 · Lesson 3: Cold and drying',
          lines: [
            'Chilling: 40°F or below',
            'Freezing: 0°F (−18°C)',
            'Drying: take the water out',
            'These pause microbes; they do not clean food',
          ],
        },
      },
      {
        say: 'In the fridge, cold slows bacteria. Slows, not stops: a few, like Listeria, still grow slowly at fridge temperature. So a fridge buys days, not weeks.',
        board: {
          title: 'Cold: what it does',
          lines: [
            'Chilled, 40°F: growth slows; days of life',
            'Frozen, 0°F: growth stops; months of life',
            'Neither one kills most microbes',
            'Listeria can still creep along at fridge temperature',
          ],
        },
      },
      { say: 'Freezing stops growth, since there is no liquid water for microbes to use. But most microbes survive the freezer and wake up when the food thaws.' },
      { say: 'So freezing does not clean food. It holds it as it was. A package that goes in risky comes out risky.' },
      {
        say: 'Quality is the other side. Food is mostly water, and water turns into ice crystals. Their size makes the difference.',
        board: {
          title: 'Ice crystals and texture',
          lines: [
            'Fast freezing: many tiny crystals, cells stay whole',
            'Slow freezing: few large crystals pierce cell walls',
            'On thawing, damaged cells leak: mushy, watery',
            'Commercial freezers can freeze small pieces in minutes',
          ],
        },
      },
      { say: 'That is why a factory-frozen pea holds up better than a home-frozen one. The factory blast freezes in minutes, and your freezer takes hours.' },
      { say: 'Freezer burn is the gray, dry patch on old frozen food. Ice slowly turns to vapor at the surface and is carried off. It is safe, just dry.' },
      { say: 'Vegetables are blanched, briefly scalded, before freezing. That stops the enzymes that would otherwise keep changing flavor and color in the freezer.' },
      {
        check: {
          ask: 'Why does a block of home-frozen strawberries go mushy when thawed, but factory-frozen ones hold up better?',
          replies: ['Home freezing is faster, so crystals are larger', 'Slow freezing makes large ice crystals that rupture cells', 'Factories add preservatives that firm the fruit'],
          right: 1,
          why: 'Slow freezing lets ice grow into big crystals that tear cell walls. Fast freezing makes tiny crystals that do far less damage.',
        },
      },
      {
        lab: {
          title: 'The blind strawberry tasting',
          at: 2,
          intro: 'Come to the tasting table. Beatriz has set out three coded plates of strawberries: fresh, flash-frozen and slow-frozen. You will not be told which is which.',
          steps: [
            {
              do: 'Let all three reach room temperature; weigh the leaked juice',
              see: 'Plate 417 leaks almost nothing. Plate 903 leaks a little. Plate 288 sits in a pool of red juice.',
            },
            {
              do: 'Press each berry with a finger',
              ask: 'Plate 288 collapses under your finger. Which sample is it most likely?',
              replies: ['The fresh strawberries', 'The slow-frozen strawberries', 'The flash-frozen strawberries'],
              right: 1,
              why: 'Large crystals from slow freezing burst the cells, so the thawed berry collapses and leaks juice. The codes are revealed after you score.',
            },
            {
              do: 'Score flavor, then texture, on the sheet',
              see: 'Flavor is close across all three. Texture is where they separate: 417 firm, 903 a bit soft, 288 mushy.',
            },
            {
              do: 'Open the answer sheet',
              ask: 'Which plate was fresh?',
              replies: ['417', '903', '288'],
              right: 0,
              why: 'Fresh berries have intact cells and no ice damage, so they leaked nothing. 903 was the flash-frozen berries and 288 the slow-frozen.',
            },
          ],
          record: 'In your own words: what did the blind scoring show you that looking at the labels might have hidden?',
          after: 'Codes keep your expectations out of it. Food companies run exactly this kind of test every week.',
        },
      },
      {
        say: 'Now drying. Take out the water, and aw falls. The food shrinks and its flavor concentrates. Sun drying is thousands of years old.',
        board: {
          title: 'Drying',
          lines: [
            'Goal: lower water activity below what microbes need',
            'Fruit: dry at about 135°F in a dehydrator',
            'Jerky: heat the meat to 160°F, then dry (poultry 165°F)',
            'Freeze-drying: freeze, then ice turns to vapor in a vacuum',
          ],
        },
      },
      { say: 'Dried food is not sterile, and the microbes wait. Fruit has to be dried until it is leathery, with no wet spots, and it has to stay dry in its jar.' },
      { say: 'Jerky is a special case. Raw meat dried only warm can carry pathogens, so USDA says to heat the meat first, to 160°F for beef and 165°F for poultry.' },
      { say: 'Freeze-drying freezes the food and then pulls the ice out as vapor under a vacuum. It keeps shape and flavor well, which is why astronauts eat it.' },
      {
        solve: {
          title: 'How much will it weigh dried',
          prompt: '10 lb of fresh apple slices are 85% water. You dry them until they are 20% water. What do they weigh when done? The solids stay the same and only water leaves. Answer in pounds.',
          answer: 1.875,
          tolerance: 0.02,
          unit: 'lb',
          hints: [
            'The solids are the part that stays: 15% of 10 lb. How many pounds is that?',
            'That is 1.5 lb. In the dried apple, 1.5 lb is 80% of the weight (100% minus 20% water). Divide 1.5 by 0.80.',
          ],
          solution: 'Solids = 0.15 × 10 = 1.5 lb. After drying, solids are 80% of the weight, so weight = 1.5 ÷ 0.80 = 1.875 lb. About 8.1 lb of water left the apples.',
          after: 'Ten pounds became under two. That is also why dried food is cheap to ship and easy to carry.',
        },
      },
      {
        check: {
          ask: 'Dried mango stored in an open bowl in a humid kitchen turns sticky and later grows mold. What happened?',
          replies: ['Drying killed the microbes, then new ones arrived', 'It absorbed moisture, so water activity rose again', 'Sugar in the mango fermented into mold'],
          right: 1,
          why: 'Dried food pulls water from humid air. Once its aw rises above about 0.8, molds can grow. Drying works only while the food stays dry.',
        },
      },
      {
        note: {
          prompt: 'Name one food in your kitchen kept by cold and one kept by dryness. What is it protecting against, and what happens if the protection fails?',
          example: 'Frozen peas: cold keeps microbes from growing. Rice: dryness. If rice gets wet, mold.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Chilling slows microbes and freezing stops their growth, but neither kills most of them; a thawed food is as risky as it went in.',
      'Fast freezing makes small ice crystals and a better texture; slow freezing makes large ones that burst cells.',
      'Drying lowers water activity. It works only while the food stays dry, and jerky must be heated to a safe temperature.',
      'When water leaves, the solids stay: new weight = solids ÷ the new solid fraction.',
    ],
    words: [
      { term: 'blanching', means: 'a short scald in boiling water or steam that stops enzymes before freezing or drying' },
      { term: 'ice crystal', means: 'frozen water in a food; small ones keep texture, large ones damage it' },
      { term: 'freezer burn', means: 'dry gray patches where ice has left a frozen food\'s surface; safe but poor in quality' },
      { term: 'dehydrating', means: 'removing water from food by warm air to lower its water activity' },
      { term: 'freeze-drying', means: 'freezing food, then removing the ice as vapor under a vacuum' },
      { term: 'sublimation', means: 'a solid turning straight to a gas, as ice does in a freezer or a freeze-dryer' },
    ],
    homework: {
      deed: 'Freeze one thing the right way and dry one thing',
      how: 'Freeze berries on a tray in a single layer for two hours, then bag them with the air squeezed out and a date. Also dry something at 135°F (an oven on its lowest setting with the door cracked works): apple rings 6–12 hours. Weigh before and after and compute how much weight left as water.',
      link: 'https://nchfp.uga.edu/how/dry.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'food201-4',
    title: 'Fermenting, curing and packaging',
    minutes: 13,
    goals: [
      'Explain how fermentation and curing preserve food',
      'Make a simple salt brine by weight',
      'Match a package to what a food needs protection from',
    ],
    steps: [
      {
        say: "Sauerkraut, yogurt, bread, salami, cheese: each is kept by something alive or something salty. Today we finish with the oldest food technology.",
        board: {
          title: 'FOOD 201 · Lesson 4: Fermenting, curing, packaging',
          lines: [
            'Fermenting: friendly microbes make acid or alcohol',
            'Curing: salt, and sometimes nitrite, hold spoilage back',
            'Packaging: the last barrier',
            'Match each food to what it needs',
          ],
        },
      },
      { say: 'Fermenting means letting chosen microbes eat a food\'s sugars and make something useful. Lactic bacteria make acid; yeasts make alcohol and gas.' },
      {
        say: 'The acid does the preserving. Pickling in vinegar adds acid from the outside. Fermenting makes it on the inside.',
        board: {
          title: 'Two fermentations',
          lines: [
            'Lactic: sugar → lactic acid (sauerkraut, yogurt, kimchi)',
            'Yeast: sugar → alcohol + CO₂ (beer, wine, bread)',
            'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂',
            'Falling pH keeps spoilers and pathogens out',
          ],
        },
      },
      {
        say: 'Sauerkraut is just cabbage and salt. Salt pulls juice out of the cabbage, makes a brine, and lets the salt-tolerant lactic bacteria win.',
        board: {
          title: 'Sauerkraut',
          lines: [
            'Shred cabbage; weigh it',
            'Salt: about 2 to 2.5% of its weight',
            'Squeeze until it makes its own brine',
            'Keep every shred under the brine; wait 1–4 weeks',
          ],
        },
      },
      { say: 'The brine has to cover the cabbage. Under it there is no oxygen, so molds cannot grow and the lactic bacteria can. Above it, mold can find a home.' },
      { say: 'Over days the pH falls to about 3.5. That is acidic enough to keep out most things, and no vinegar is needed, because the process makes its own acid.' },
      {
        lab: {
          title: 'A crock of cabbage',
          at: 1,
          intro: 'Come to the canning bench. Joon has a crock of shredded cabbage and a bag of salt. We will salt it, then watch it over three weeks.',
          steps: [
            {
              do: 'Weigh the cabbage and salt it at about 2%',
              see: 'You weigh 1,000 g of cabbage and mix in 20 g of salt, squeezing with your hands. Within ten minutes the cabbage turns wet and glassy and juice pools in the bowl.',
            },
            {
              do: 'Pack it down and hold it under the brine with a weight',
              ask: 'Why must every shred stay below the brine?',
              replies: ['It looks neater that way', 'No oxygen below, so mold cannot grow', 'The salt cannot reach above it'],
              right: 1,
              why: 'Lactic bacteria grow without oxygen, but molds need it. A weight keeps the cabbage under the liquid, out of the air.',
            },
            {
              do: 'Check the crock on day 3',
              see: 'Bubbles rise in the brine and there is a sour, clean smell. The pH meter reads about 4.3, down from near 6 on day 0.',
            },
            {
              do: 'Check it on day 21',
              see: 'The cabbage tastes tangy and crisp, and the pH is around 3.5. You can pack it in jars and refrigerate it.',
            },
            {
              do: 'Spot trouble on the surface',
              ask: 'A fuzzy blue-green patch grows on the top of another crock. What do you do?',
              replies: ['Skim it off and eat the rest', 'Throw the batch away', 'Add more salt and wait'],
              right: 1,
              why: 'Tested guidance says to discard a ferment with fuzzy mold: its threads can reach below the surface, and some molds make toxins. A flat white film is usually harmless yeast.',
            },
          ],
          record: 'In your own words: which of the three preserving effects, salt, acid or no oxygen, mattered most to the first day, and which to the last?',
          after: 'Salt starts it, acid finishes it. Every fermented food you eat went through some version of this.',
        },
      },
      {
        solve: {
          title: 'Salt for a crock',
          prompt: 'A recipe says to salt shredded cabbage at 2.25% of its weight. How many grams of salt do you need for 1,500 g of cabbage?',
          answer: 33.75,
          tolerance: 0.3,
          unit: 'g',
          hints: [
            'Turn 2.25% into a decimal: 2.25 ÷ 100 = 0.0225.',
            'Multiply 1,500 g by 0.0225.',
          ],
          solution: '2.25% = 0.0225. 1,500 g × 0.0225 = 33.75 g of salt. Weigh it. Do not go by spoons, since grain size changes how much salt fits in one.',
          after: 'Salt by weight is the one precise part of fermenting, and the reason a scale lives in every kitchen.',
        },
      },
      {
        say: 'Curing is the other salty method. Salt pulls water from the meat and from any microbe on it. Add time and drying and you get ham or salami.',
        board: {
          title: 'Curing',
          lines: [
            'Salt draws water out by osmosis: lower aw',
            'Nitrite: holds back botulinum, keeps the pink color',
            'Curing salt is dyed pink: weigh it, follow a recipe',
            'Then time, drying or smoke: ham, bacon, salami',
          ],
        },
      },
      { say: 'Many cures also use sodium nitrite. It holds back Clostridium botulinum, keeps cured meat pink, and adds its own flavor. It is why bacon is not gray.' },
      { say: 'Curing salt is dyed pink so nobody mistakes it for table salt. Nitrite is toxic in large amounts, so you weigh it exactly and follow a recipe.' },
      {
        check: {
          ask: 'A package says "uncured" and "no nitrites added", but lists celery powder. What is the best reading?',
          replies: ['It has no nitrite in any form', 'Celery powder is a natural nitrate source that becomes nitrite, so it is still cured', 'Celery makes it spoil faster'],
          right: 1,
          why: 'Celery powder is rich in natural nitrate that bacteria turn into nitrite. The meat is cured with a natural source, not uncured.',
        },
      },
      {
        say: 'Last, the package. It is what keeps the preserved food preserved. A package has jobs: stop oxygen, stop water, stop light, and stop the outside.',
        board: {
          title: 'Package to need',
          lines: [
            'Potato chips (fat, crisp): moisture, oxygen and light barrier',
            '   metallized film, flushed with nitrogen',
            'Fresh salad: a film that lets it breathe',
            'Deli meat: vacuum pack, kept cold',
            'Milk: opaque; light spoils flavor',
          ],
        },
      },
      { say: 'A chip bag is mostly nitrogen, an inert gas. It pushes out oxygen so the oil stays fresh, and it cushions the chips. That is not wasted air.' },
      { say: 'Salad needs a little oxygen because the leaves are still alive and breathing. Seal them tight and they rot. So their film is a controlled leak.' },
      { say: 'Vacuum packing removes oxygen, which slows molds and rancidity. But remember botulism: low-acid foods sealed without oxygen must still stay cold.' },
      {
        check: {
          ask: 'You want a package for roasted nuts, which are fatty and can go rancid. Which is the best choice?',
          replies: ['A clear bag, since customers like to see them', 'A paper bag that breathes', 'An opaque, airtight bag with an oxygen barrier'],
          right: 2,
          why: 'Rancidity needs oxygen, and light speeds it. An opaque, airtight bag blocks both. Clear or breathable bags let the fat go stale quickly.',
        },
      },
      {
        explain: {
          ask: 'In your own words: pick a food at home and say how it is preserved. Name what is taken away from microbes, and what its package adds.',
          look: ['acid', 'water', 'oxygen', 'temperature', 'package'],
          model: 'Yogurt: lactic acid bacteria drop the pH, which stops spoilers. The sealed cup keeps out air and dirt, and the fridge slows what is left. Each layer takes away something microbes need.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fermentation uses chosen microbes to make acid or alcohol; the falling pH is the preservation, and brine keeps oxygen away from the cabbage.',
      'Salt for fermenting is measured by weight: about 2 to 2.5 percent of the weight of the vegetables.',
      'Curing uses salt, and often nitrite, to hold back spoilage and botulism; curing salt must be weighed and used exactly.',
      'A package keeps out oxygen, water, light and microbes. Match it to the food: chips need a barrier, salad needs to breathe.',
    ],
    words: [
      { term: 'fermentation', means: 'chosen microbes turning a food\'s sugars into acid, alcohol or gas' },
      { term: 'lactic acid bacteria', means: 'the bacteria that make lactic acid in yogurt, sauerkraut and kimchi' },
      { term: 'brine', means: 'salt dissolved in water, used for pickling and fermenting' },
      { term: 'curing', means: 'preserving meat with salt, and often nitrite, plus time and drying' },
      { term: 'nitrite', means: 'a salt that holds back botulism and keeps cured meat pink' },
      { term: 'modified atmosphere', means: 'a package filled with a chosen gas mix, such as nitrogen, instead of air' },
    ],
    homework: {
      deed: 'Start a jar of sauerkraut and read three package labels',
      how: 'Shred half a head of cabbage, weigh it, and mix in 2% of its weight in salt (20 g for 1,000 g). Squeeze, pack it in a clean jar, weigh it under the brine, and leave it at room temperature for 1–3 weeks, tasting every few days. Also look at three food packages at home and note what each package keeps out.',
      link: 'https://nchfp.uga.edu/how/can_06/sauerkraut.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A sliced pear turns brown in an hour, even in a clean kitchen. What is the most likely cause?',
    replies: ['Bacteria spreading through the flesh', 'Light making the sugar caramelize', 'The pear\'s own enzymes reacting with oxygen', 'A mold growing on the cut surface'],
    right: 2,
    why: 'Browning is a quick reaction between the fruit\'s own enzymes and oxygen. It needs no microbes at all, and it can be slowed by acid, heat or removing air.',
  },
  {
    ask: 'A bacterium doubles every 30 minutes. A food starts with 10 of them. About how many after 3 hours of ideal growth?',
    replies: ['640', '60', '180', '1,280'],
    right: 0,
    why: '3 hours is 6 doublings of 30 minutes. 2⁶ = 64, and 10 × 64 = 640. Real foods slow it, but the climb is steep.',
  },
  {
    ask: 'You have corn kernels with a pH of about 6.3 and want to can them for the pantry. What is the right choice?',
    replies: ['A boiling-water bath for 3 hours', 'Add a pinch of salt and use a bath', 'Skip heat: the lid seal is enough', 'A pressure canner using a tested recipe'],
    right: 3,
    why: 'Corn is low-acid, above pH 4.6, so botulinum spores could survive a water bath. A pressure canner reaches 240°F, and a tested recipe gives the time.',
  },
  {
    ask: 'At a given temperature a spore\'s D-value is 3 minutes. How long gives 4 log reductions (a 10,000-fold drop)?',
    replies: ['4 minutes', '12 minutes', '30 minutes', '3 minutes'],
    right: 1,
    why: 'Time equals D × log reductions: 3 × 4 = 12 minutes. Each 3 minutes cuts the count by a factor of ten.',
  },
  {
    ask: 'HTST-pasteurized milk was heated to 161°F for 15 seconds. Why does it still sour in the fridge after a couple of weeks?',
    replies: ['Pasteurizing does not kill every microbe, only the pathogens it targets', 'The heat made the lactose turn into acid', 'Pasteurized milk has no protection against spoilage at all', 'The milk was heated to the wrong temperature'],
    right: 0,
    why: 'Pasteurization is not sterilization. Surviving harmless microbes slowly multiply, even in the cold, until the milk turns sour.',
  },
  {
    ask: 'Why does strawberry jam resist mold far better than the same strawberries simply mashed, even before the jar is sealed?',
    replies: ['It is full of vinegar', 'Jam is full of beneficial bacteria', 'Sugar binds water and lowers water activity', 'Jam is frozen in the pantry'],
    right: 2,
    why: 'Jam is about 65 percent sugar. The sugar ties up water, so the water activity is too low for most microbes. Acid and heat help too.',
  },
  {
    ask: 'Two batches of the same ice cream are frozen: one in 5 minutes and one in 5 hours. How do they differ?',
    replies: ['The slow batch kills more bacteria', 'The fast batch has bigger ice crystals', 'Slow freezing removes the sugar', 'The fast batch has smaller crystals and a smoother texture'],
    right: 3,
    why: 'Fast freezing leaves many tiny crystals, which feel smooth. Slow freezing grows large crystals, which feel coarse and icy.',
  },
  {
    ask: 'A cabbage ferment grows a thick blue-green fuzz on the exposed shreds at the top, above the brine. What is the right call?',
    replies: ['Skim it and keep going', 'Discard it: fuzzy mold means the batch is out', 'Stir it in; it is part of fermenting', 'Add water to wash it off'],
    right: 1,
    why: 'Shreds above the brine meet oxygen, and mold grows there. Fuzzy growth of any color means throw the batch away.',
  },
  {
    ask: 'What does sodium nitrite do in a cured sausage?',
    replies: ['Helps hold back botulinum and keeps the meat pink', 'Makes the sausage ferment faster', 'Adds sweetness and moisture', 'Replaces the need for any salt'],
    right: 0,
    why: 'Nitrite holds back Clostridium botulinum, makes the typical pink color and adds cured flavor. It is measured exactly because large amounts are toxic.',
  },
  {
    ask: 'Which package best fits a bag of fried potato chips?',
    replies: ['A clear, breathable film so they stay crisp', 'A foil-like film with a moisture and oxygen barrier, flushed with nitrogen', 'A paper sleeve with no seal', 'A jar sealed with a vacuum, like canning'],
    right: 1,
    why: 'Chips must keep out moisture, which makes them soft, and oxygen and light, which make the oil rancid. A metallized film flushed with nitrogen does all three.',
  },
];
