// FOOD 201 — Food Processing & Preservation. Professor Priya Nagarajan, the Test
// Kitchen (the Mill & Machine Shed). Why food spoils, heat (pasteurizing,
// canning, cooking), cold and drying, and fermenting, curing and packaging.
// Its stations: 0 the demonstration table (the cut apple; the drying
// rack's yield), 1 the canning bench (the pH meter and the pressure canner; the
// crock of cabbage), 2 the tasting table (the blind codes: frozen berries).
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
      { say: 'Water activity (aw) is the water free for microbes. Fresh meat is 0.99. Sugar and salt tie water up, so jam is near 0.8. Crackers: under 0.4.' },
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
          intro: 'Come to the tasting table. Beatriz has three coded plates of strawberries: fresh, flash-frozen and slow-frozen. You are not told which is which.',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'food201-5',
    title: 'Hurdles: judging a food by its pH and water',
    minutes: 12,
    goals: [
      'Name the hurdles that protect a food and count how many it has',
      'Decide whether a food needs time and temperature control',
      'Add up the minutes a food has spent out of the fridge',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the ideas. Now you use them, on foods you have never seen. Today: look at a food and say what protects it.',
        board: {
          title: 'FOOD 201 · Lesson 5: Hurdles',
          lines: [
            'One food, several small barriers',
            'Each barrier is a hurdle for microbes',
            'Count the hurdles, then judge the risk',
            'Measure pH and aw; never guess',
          ],
        },
      },
      { say: 'Almost no food is protected by one thing. Real foods stack small barriers. Food scientists call them hurdles, and a microbe must clear them all.' },
      {
        say: 'Here are the hurdles you already know. Notice that none of them has to be extreme if several are working together.',
        board: {
          title: 'The hurdles',
          lines: [
            'Cold or heat treatment',
            'Low pH (acid)',
            'Low water activity (dry, salty or sweet)',
            'Preservatives, salt, nitrite',
            'Packaging, and friendly microbes that crowd out others',
          ],
        },
      },
      { say: 'Dry salami is a good example. It is salted, cured, fermented to a lower pH and dried. No one hurdle is huge, but together they hold it on a shelf.' },
      {
        say: 'Inspectors use a term from the FDA Food Code: TCS food, for time and temperature control for safety. These foods need the fridge or a hot box.',
        board: {
          title: 'Is it TCS? A first screen',
          lines: [
            'Rule of thumb for a quick screen only:',
            'pH above 4.6 AND aw above about 0.85 → treat as TCS',
            'Examples: cooked rice, cut melon, milk, cooked beans, meat',
            'Fails the screen: honey, jam, crackers, pickles',
          ],
        },
      },
      { say: 'Cooked rice is a classic. Its spores survive cooking, grow if it is left warm, and make a toxin that reheating does not destroy. Chill rice fast.' },
      { say: 'Honey has very low water activity, so microbes cannot grow in it. But it can carry botulism spores, so it is never given to a baby under one year.' },
      {
        check: {
          ask: 'Which of these most clearly needs time and temperature control?',
          replies: ['Strawberry jam in a sealed jar', 'Sliced cooked chicken', 'Plain crackers', 'Beef jerky'],
          right: 1,
          why: 'Cooked chicken is moist (aw about 0.98) and low in acid (pH above 6), so bacteria grow quickly. Jam, crackers and jerky all fail the screen on water or acid.',
        },
      },
      {
        lab: {
          title: 'Four foods, four verdicts',
          at: 1,
          intro: 'Come to the canning bench. Joon has the pH meter and a water activity reading for four foods. You decide which hurdles hold each one.',
          steps: [
            {
              do: 'Read the dill pickle: pH 3.4, aw 0.97',
              ask: 'Which hurdle is protecting the pickle?',
              replies: ['Low water activity', 'Acid', 'Cold'],
              right: 1,
              why: 'Its water is plentiful (0.97), but pH 3.4 is far below 4.6. Acid is the hurdle. Pickles still keep better refrigerated after opening, for quality.',
            },
            {
              do: 'Read the cooked lentils: pH 6.4, aw 0.99',
              see: 'Both numbers sit in the growth range. This is a TCS food. It goes in the fridge within two hours and gets reheated to 165°F.',
            },
            {
              do: 'Read the strawberry jam: pH 3.3, aw 0.80',
              see: 'Two hurdles at once: acid and low free water. Sealed, it keeps on a shelf. Once opened, mold can still land on the surface, so the fridge helps.',
            },
            {
              do: 'Read the cooked beans left out four hours',
              ask: 'Cooked beans (pH 6.2, aw 0.99) sat on a counter for four hours. What now?',
              replies: ['Reheat them and serve', 'Throw them away', 'Smell them first'],
              right: 1,
              why: 'Heat does not undo every toxin, and smell tells you nothing about pathogens. A TCS food past two hours at room temperature is discarded.',
            },
          ],
          record: 'In your own words: how did you decide, for each food, whether it needed the fridge?',
          after: 'Two numbers, pH and aw, told you almost everything. That is why food labs own meters.',
        },
      },
      { say: 'Be careful how you measure. Pocket pH strips are rough, and a meter drifts unless you calibrate it with buffer solutions. Labs do this daily.' },
      { say: 'The commonest mistake is trusting one hurdle. "It is acidic, so it is safe" holds only if pH is below 4.6 all the way through, not just the surface.' },
      {
        say: 'Time is a hurdle too, and it adds up. The two-hour limit counts every minute a TCS food has spent between 40 and 140°F, across the whole day.',
        board: {
          title: 'Adding up the time',
          lines: [
            'Add every stretch out of temperature control',
            '2 hours total at room temperature, then discard',
            '1 hour total when the air is above 90°F',
            'A fridge trip in between does NOT reset the clock',
          ],
        },
      },
      {
        solve: {
          title: 'The cumulative clock',
          prompt: 'A pan of cooked pasta sat out 50 minutes during prep, went back to the fridge, then sat out 40 minutes at a buffet and 45 minutes at a second service. By how many minutes did it pass the two-hour limit?',
          answer: 15,
          unit: 'minutes',
          hints: [
            'Add all three stretches together first.',
            '50 + 40 + 45 = 135 minutes. Two hours is 120.',
          ],
          solution: '50 + 40 + 45 = 135 minutes out of the fridge. The limit is 2 hours, 120 minutes. 135 − 120 = 15 minutes over, so the pasta is discarded.',
          after: 'Going back in the fridge did not reset the clock. That is the part people get wrong.',
        },
      },
      {
        check: {
          ask: 'A soup has pH 5.8 and aw 0.99. You make it more acidic to pH 3.9 with lemon juice all through. What changed?',
          replies: ['Nothing; it is still TCS', 'It now passes the pH hurdle', 'Its water activity fell too'],
          right: 1,
          why: 'A pH of 3.9 is well below the 4.6 line, so the acid hurdle now works. Water activity is unchanged, and the soup may still need cold for quality.',
        },
      },
      {
        note: {
          prompt: 'Pick a food from your kitchen. List every hurdle that protects it. Does it pass the TCS screen?',
          example: 'Plain yogurt: acid (pH about 4.3), cold, live cultures. Fridge for quality and safety.',
        },
      },
      { say: 'Write the hurdles down for any food you eat today. Doing it a few times turns it into a habit, and the habit is what protects people.' },
      { pause: PAUSE },
      { say: 'Hurdle thinking is how you will judge every food from here on. Next, we do the heat math properly.' },
    ],
    recap: [
      'Foods are protected by several hurdles at once: heat or cold, acid, low water activity, preservatives, packaging.',
      'A quick screen for TCS foods: pH above 4.6 and water activity above about 0.85 means time and temperature control.',
      'Time out of temperature control adds up over the day, and a trip to the fridge does not reset it.',
      'Measure pH and aw with calibrated tools; one hurdle on the surface is not enough.',
    ],
    words: [
      { term: 'hurdle', means: 'one barrier to microbial growth; foods are kept safe by several together' },
      { term: 'TCS food', means: 'a food that needs time and temperature control for safety' },
      { term: 'water activity', means: 'a number from 0 to 1 for how much of a food\'s water is free for microbes' },
      { term: 'calibrate', means: 'check a meter against known standards and adjust it' },
    ],
    homework: {
      deed: 'Sort ten foods from your kitchen into TCS and not TCS',
      how: '1. Pick ten foods you have at home, with some from the fridge and some from the pantry. 2. For each, look up or guess its pH and moisture: acidic or not, wet or dry. 3. Make a two-column list: needs time and temperature control, or does not. 4. Beside each write the hurdle that protects it. 5. Save the list as a note or a photo.',
      link: 'https://www.foodsafety.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'food201-6',
    title: 'Heat math: log kills, cooling and altitude',
    minutes: 13,
    goals: [
      'Work out a heat time from a D-value and a z-value',
      'Cool a hot food fast enough to stay safe',
      'Explain why altitude changes a canning recipe',
    ],
    steps: [
      {
        say: 'You used D-values in Unit 1 with one temperature. Real processes change temperature, so today you get the second number that handles that.',
        board: {
          title: 'FOOD 201 · Lesson 6: Heat math',
          lines: [
            'D-value: minutes for a 10-fold kill at one temperature',
            'z-value: degrees of change that shifts D by 10 times',
            'Cooling is part of the process',
            'Altitude changes the boiling point',
          ],
        },
      },
      { say: 'The z-value answers: how much hotter do I have to go to make the kill ten times faster? It lets you compare two temperatures.' },
      {
        say: 'Here are the numbers we will use. They are textbook values for the spores that matter in canning, set up so the arithmetic is clean.',
        board: {
          title: 'Textbook values for botulinum spores',
          lines: [
            'D at 121°C (250°F): about 0.2 minutes',
            'z: about 10°C (18°F)',
            '10°C cooler → D is 10 times longer',
            '10°C hotter → D is 10 times shorter',
            'Low-acid canning aims for 12 log reductions',
          ],
        },
      },
      { say: 'Work one through. At 121°C, D is 0.2 minutes. Twelve logs is 12 times 0.2: 2.4 minutes of effective heat at that temperature.' },
      { say: 'Now drop 10°C. At 111°C, D is ten times longer: 2 minutes. Twelve logs would take 24 minutes. A small temperature drop, a huge time penalty.' },
      {
        solve: {
          title: 'A cooler retort',
          prompt: 'Use D = 0.2 minutes at 121°C and z = 10°C. A batch is held at 111°C. How many minutes give 12 log reductions? (At 111°C, D is ten times longer.)',
          answer: 24,
          unit: 'minutes',
          hints: [
            '111°C is one z-value below 121°C, so D is 10 times as long.',
            'D at 111°C is 2 minutes. Multiply by 12.',
          ],
          solution: '10°C below 121°C is one z-value, so D becomes 0.2 × 10 = 2 minutes. 12 logs × 2 minutes = 24 minutes.',
          after: 'Temperature matters far more than time. This is why the thermometer comes first.',
        },
      },
      {
        solve: {
          title: 'A hotter retort',
          prompt: 'Same spores: D = 0.2 minutes at 121°C, z = 10°C. At 131°C, how many minutes give 12 log reductions? (At 131°C, D is ten times shorter.)',
          answer: 0.24,
          tolerance: 0.01,
          unit: 'minutes',
          hints: [
            '131°C is 10°C above 121°C, one z-value.',
            'D becomes 0.02 minutes. Multiply by 12.',
          ],
          solution: '10°C above 121°C is one z-value, so D = 0.2 ÷ 10 = 0.02 minutes. 12 × 0.02 = 0.24 minutes, about 14 seconds.',
          after: 'Hot and short is how UHT milk works: the food spends little time hot, so the flavor survives.',
        },
      },
      {
        check: {
          ask: 'A canner runs 10°C cooler than planned (one z below). What happens to the time the batch needs?',
          replies: ['It stays the same', 'It is about ten times longer', 'It is half as long'],
          right: 1,
          why: 'One z-value cooler makes D ten times longer. A canner that does not reach its temperature leaves a batch badly underprocessed.',
        },
      },
      {
        say: 'Before altitude, check the three numbers side by side. Each step down in temperature multiplies the time, which is why canners are never run cool.',
        board: {
          title: 'Same 12 logs, three temperatures',
          lines: [
            '131°C: D = 0.02 min → about 0.24 minutes',
            '121°C: D = 0.2 min → about 2.4 minutes',
            '111°C: D = 2 min → about 24 minutes',
            'Ten degrees buys a ten-times change in time',
          ],
        },
      },
      { say: 'Lab techs plot these as a straight line on log paper. You can just remember: every z-value multiplies or divides the time by ten.' },
      { say: 'Next, altitude. Water boils below 212°F as you climb, because the air pressure is lower. A water bath at 5,000 feet is cooler than at sea level.' },
      { say: 'So tested recipes add time above 1,000 feet for a water bath and raise the pressure for a pressure canner. Use the chart that comes with your recipe.' },
      {
        say: 'Now what happens after heat. A pot of hot soup spends time in the danger zone on the way down. Cooling is a safety step with a clock.',
        board: {
          title: 'The cooling rule (FDA Food Code)',
          lines: [
            'From 135°F to 70°F within 2 hours',
            'Then from 70°F to 41°F within 4 more hours',
            'Six hours total, and the first two matter most',
            'Shallow pans, ice baths, stirring with a cold paddle',
          ],
        },
      },
      {
        lab: {
          title: 'Cooling a pot of chili',
          at: 0,
          intro: 'Come to the demonstration table. We have 10 quarts of hot chili at 135°F and a stopwatch. We will cool it three ways.',
          steps: [
            {
              do: 'Leave the stockpot in the fridge, lid on',
              see: 'After two hours the center still reads about 115°F. The big deep mass of chili insulates itself. That fails the first limit.',
            },
            {
              do: 'Split the chili into 2-inch deep shallow pans',
              see: 'After two hours the shallow pans read in the 60s °F. A thin layer loses heat quickly. That passes.',
            },
            {
              do: 'Set the stockpot in an ice bath and stir',
              see: 'Stirring every ten minutes with a cold paddle brings it under 70°F in about an hour and a half. This also passes.',
            },
            {
              do: 'Check the clock',
              ask: 'Chili starts at 135°F at 1:00 PM. By when must it be at 70°F or below?',
              replies: ['2:00 PM', '3:00 PM', '5:00 PM'],
              right: 1,
              why: 'The first limit is two hours from 135°F to 70°F, so 3:00 PM. Then the next four hours, until 7:00 PM, take it down to 41°F.',
            },
          ],
          record: 'In your own words: why did the shallow pans beat the stockpot?',
          after: 'Cooling works by surface area, not by time alone. Kitchens cool in shallow pans for exactly this reason.',
        },
      },
      { say: 'A common mistake is to put a hot full stockpot straight in the fridge. It barely cools, and it warms everything beside it.' },
      {
        check: {
          ask: 'Which cools a big pot of rice soup fastest and safest?',
          replies: ['Lid on, straight into the fridge', 'Shallow pans, with the soup stirred', 'Leave it on the counter overnight'],
          right: 1,
          why: 'Shallow pans give heat a large surface to leave from. A deep pot insulates its own center, and a counter overnight leaves it in the danger zone for hours.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a small drop in canner temperature cost so much more time than a small rise saves?',
          look: ['z', 'ten', 'D-value', 'log'],
          model: 'Each 10°C of change moves the D-value ten times. So a small drop makes the needed time many times longer, while heat above the target shortens it just as fast. The numbers are multiplied, not added.',
        },
      },
      { pause: PAUSE },
      { say: 'Heat is a number you can calculate. When you can, calculate it, and when you cannot, use a tested recipe.' },
    ],
    recap: [
      'The z-value is the temperature change that shifts the D-value by ten times: 10°C cooler means ten times longer.',
      'Low-acid canning aims for 12 log reductions; hotter processes are far shorter.',
      'Altitude lowers the boiling point, so tested recipes add time or pressure.',
      'Cool hot food from 135°F to 70°F in 2 hours, then to 41°F within 4 more, using shallow pans or ice baths.',
    ],
    words: [
      { term: 'z-value', means: 'degrees of temperature change that change the D-value by ten times' },
      { term: 'retort', means: 'a pressure vessel that heats sealed containers for commercial canning' },
      { term: 'underprocessed', means: 'heated too little or too cool to reach the safe kill' },
      { term: 'ice bath', means: 'a pot set in ice water to cool a food quickly' },
    ],
    homework: {
      deed: 'Cool a pot of food the right way and write down the temperatures',
      how: '1. Next time you cook soup, rice or chili, take its temperature with a probe at the start of cooling. 2. Divide it into shallow containers about two inches deep. 3. Probe the thickest part every 30 minutes and write the times and temperatures. 4. Note when it reached 70°F and then 41°F. 5. Keep the log as a photo or note.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'food201-7',
    title: 'Dry, freeze and weigh: yields and shelf life',
    minutes: 12,
    goals: [
      'Work out the weight of a food before and after drying',
      'Plan a freezer so older food is eaten first',
      'Condition and store dried food to keep it dry',
    ],
    steps: [
      {
        say: 'Cold and drying were the quiet lessons. Practice is mostly arithmetic and bookkeeping, and people who do it well waste far less food.',
        board: {
          title: 'FOOD 201 · Lesson 7: Yields and storage',
          lines: [
            'Solids stay; water leaves',
            'Yield = solids ÷ the new solid fraction',
            'FIFO: first in, first out',
            'Label everything with a name and a date',
          ],
        },
      },
      { say: 'Here is the rule from Unit 1 again, as a recipe. Water leaves, the solids stay, so you can predict the dried weight before you start.' },
      {
        say: 'Worked case: 2 kilograms of strawberries are 90 percent water. They dry until they are 15 percent water. How heavy are they now?',
        board: {
          title: 'Worked case: dried strawberries',
          lines: [
            'Fresh: 2,000 g, 90% water → solids are 10% = 200 g',
            'Dried: solids are now 85% of the weight (100% − 15%)',
            'Dried weight = 200 ÷ 0.85',
            '= about 235 g',
          ],
        },
      },
      {
        solve: {
          title: 'Dried apple rings',
          prompt: 'You slice 3,000 g of apples that are 85 percent water and dry them to 20 percent water. How many grams do the dried rings weigh? Round to the nearest gram.',
          answer: 563,
          tolerance: 1,
          unit: 'grams',
          hints: [
            'Solids are 15 percent of 3,000 g. How many grams?',
            '450 g of solids. In the dried food they are 80 percent of the weight, so divide 450 by 0.80.',
          ],
          solution: 'Solids: 0.15 × 3,000 = 450 g. Dried food is 80% solids, so weight = 450 ÷ 0.80 = 562.5, about 563 g.',
          after: 'About a fifth of the fresh weight. That is why dried fruit is so concentrated.',
        },
      },
      {
        solve: {
          title: 'Working backwards',
          prompt: 'You want 500 g of dried fruit at 20 percent water, and the fresh fruit is 88 percent water. About how many grams of fresh fruit do you need? Round to the nearest 10 g.',
          answer: 3330,
          tolerance: 10,
          unit: 'grams',
          hints: [
            'The dried fruit is 80 percent solids. How many grams of solids is 500 g?',
            '400 g of solids. In fresh fruit they are 12 percent of the weight, so divide 400 by 0.12.',
          ],
          solution: 'Solids in the dried fruit: 0.80 × 500 = 400 g. Fresh fruit is 12% solids, so fresh weight = 400 ÷ 0.12 = 3,333 g, about 3,330 g.',
          after: 'More than six times the dried weight. Plan the fresh fruit before you start slicing.',
        },
      },
      {
        check: {
          ask: 'Your jerky is done when it has lost the target weight, not when a timer rings. Why?',
          replies: ['Weight tracks how much water has left', 'Timers are always accurate', 'Weight shows the temperature'],
          right: 0,
          why: 'Humidity, thickness and the dryer all change drying time, so a timer misleads. The lost weight is a direct measure of water removed.',
        },
      },
      {
        lab: {
          title: 'The drying tray',
          at: 0,
          intro: 'Come to the demonstration table. A tray of apple slices has been in the dehydrator, and the lab tech weighed it at four stages.',
          steps: [
            {
              do: 'Read the fresh weight',
              see: 'The tray of slices reads 600 g, and a sample says they are 85 percent water. The solids are 90 g.',
            },
            {
              do: 'Read the four-hour weight',
              see: 'The tray reads 280 g. The slices are limp and sticky but still moist inside.',
            },
            {
              do: 'Read the eight-hour weight',
              ask: 'At eight hours the tray reads 112 g and is leathery. About what share of its weight is water?',
              replies: ['About 20%', 'About 5%', 'About 50%'],
              right: 0,
              why: 'Solids are 90 g, so water is 112 − 90 = 22 g. 22 ÷ 112 is about 20 percent. That is the usual target for dried fruit.',
            },
            {
              do: 'Pack the rings loosely in a jar',
              see: 'Over the next days the slices share moisture. A damp one dries a little, a dry one softens. This step is called conditioning.',
            },
          ],
          record: 'In your own words: how would you know the next batch was done without a scale?',
          after: 'The scale gave you proof; your hands learn the feel. Do both until you trust the feel.',
        },
      },
      { say: 'Dehydrators and low ovens both work. An oven at its lowest setting with the door cracked open will dry fruit, but watch it so nothing scorches.' },
      { say: 'One safety point. Home dehydrating is fine for fruit and vegetables. For meat, follow a tested recipe with the heat step from Unit 1.' },
      { say: 'Conditioning matters. Pack dried fruit loosely in a jar for several days and shake it daily. If you see moisture on the glass, it needs more drying.' },
      { say: 'Once it is done, store dried food in an airtight jar, in a cool dark cupboard. Warmth and light shorten its life, and so does air.' },
      {
        say: 'Now the freezer. A freezer holds food safe indefinitely at 0°F, but quality fades. Dating and rotating is what stops a freezer turning into a museum.',
        board: {
          title: 'Freezer discipline',
          lines: [
            'Label: name, date, and portion',
            'Wrap tightly; push out air to stop freezer burn',
            'Newest at the back, oldest at the front (FIFO)',
            'Ground meat about 3–4 months; roasts 4–12 months',
            'Quality, not safety, sets these times',
          ],
        },
      },
      {
        say: 'Labels are a skill too. A good label has three basics, plus a warning when one is needed, so a stranger could use the food safely a month from now.',
        board: {
          title: 'A good label',
          lines: [
            'What it is, in plain words',
            'The date it was made or frozen',
            'The portion or weight',
            'Any warning: raw, contains nuts, reheat to 165°F',
          ],
        },
      },
      { say: 'Food businesses are required to label for exactly this reason. At home you are the only auditor, so build the habit now.' },
      { say: 'FIFO is first in, first out. Every warehouse in the food business runs on it. Your freezer can too: a marker, masking tape and one shelf order.' },
      {
        check: {
          ask: 'A bag of ground beef has sat at 0°F for a year with no freezer burn. Is it unsafe?',
          replies: ['Yes, after six months it is unsafe', 'No, but its quality has probably dropped', 'Yes, freezing only works for a month'],
          right: 1,
          why: 'At 0°F, bacteria do not grow, so frozen food stays safe as long as it stays frozen. Flavor and texture fade, which is why the recommended times are about quality.',
        },
      },
      {
        note: {
          prompt: 'Describe your system for knowing what is in your freezer and how old it is. What would you change?',
          example: 'I never date anything. I will put tape and a marker on the freezer door and label each bag.',
        },
      },
      { pause: PAUSE },
      { say: 'Yield and rotation are boring, and they are where food businesses make or lose money. Next unit, you will see them at work.' },
    ],
    recap: [
      'Dried weight = solids ÷ the new solid fraction. Work from the solids, which do not change.',
      'Dry to a target weight rather than a timer, then condition the food in a loose jar for several days.',
      'Store dried food airtight, cool and dark; keep frozen food at 0°F, wrapped tight.',
      'FIFO with labels and dates keeps stock fresh; freezer times are about quality, not safety.',
    ],
    words: [
      { term: 'yield', means: 'the amount of finished food you get from a given amount of raw food' },
      { term: 'conditioning', means: 'storing dried food loosely so moisture evens out before final storage' },
      { term: 'FIFO', means: 'first in, first out: the oldest stock is used first' },
      { term: 'freezer burn', means: 'dry gray patches where ice has left the surface of frozen food' },
    ],
    homework: {
      deed: 'Date and sort your freezer, then plan one dish from the oldest bag',
      how: '1. Take everything out of your freezer or one shelf of it. 2. Label each item with what it is and the date, or your best guess. 3. Put the oldest at the front. 4. Write a short list of the three oldest items and one meal you can make from them this week. 5. Photograph the freezer before and after.',
      link: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'food201-8',
    title: 'Brines and ferments: the math and the fixes',
    minutes: 12,
    goals: [
      'Calculate the salt for a ferment or a brine by weight',
      'Tell harmless yeast film from dangerous mold',
      'Fix the common problems of a home ferment',
    ],
    steps: [
      {
        say: 'You made a crock of cabbage in Unit 1. Now we make it reliable. Ferments fail for the same few reasons, and each one is easy to avoid.',
        board: {
          title: 'FOOD 201 · Lesson 8: Brines and ferments',
          lines: [
            'Weigh the salt; never guess in cups',
            'Keep everything under the brine',
            'Know what is normal, and what is mold',
            'Temperature sets the speed',
          ],
        },
      },
      { say: 'First, salt by weight. Cup measures vary wildly, because fine salt packs denser than coarse. A kitchen scale takes the guessing out.' },
      {
        say: 'Two ways to say how much salt: a share of the vegetable weight for kraut, or a share of the liquid for a poured brine.',
        board: {
          title: 'Two ways to salt',
          lines: [
            'Dry salting (sauerkraut): 2–2.5% of the vegetable weight',
            '1,500 g cabbage × 0.02 = 30 g salt',
            'Brine (whole pickles): about 3.5% salt in the liquid',
            'Brine % = salt ÷ (salt + water) × 100',
          ],
        },
      },
      {
        solve: {
          title: 'Salt for the kraut',
          prompt: 'You weigh 1,800 g of shredded cabbage and salt it at 2.2 percent of its weight. How many grams of salt do you add?',
          answer: 39.6,
          tolerance: 0.5,
          unit: 'grams',
          hints: [
            'Turn 2.2 percent into a decimal: 0.022.',
            'Multiply 1,800 by 0.022.',
          ],
          solution: '2.2% = 0.022. 1,800 g × 0.022 = 39.6 g of salt, about 40 g.',
          after: 'A scale makes this one line of arithmetic instead of a guess.',
        },
      },
      {
        solve: {
          title: 'What strength is this brine?',
          prompt: 'You dissolve 50 g of salt in 950 g of water. What percent of the brine is salt?',
          answer: 5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Total brine weight is salt plus water: 50 + 950.',
            'The total is 1,000 g, so the share is 50 ÷ 1,000.',
          ],
          solution: '50 g salt + 950 g water = 1,000 g brine. 50 ÷ 1,000 = 0.05, which is 5%.',
          after: 'Heavier than a typical 3.5 percent pickling brine, but fine for a long cure.',
        },
      },
      {
        check: {
          ask: 'You want about 3.5 percent salt in a brine and you have 1,000 g of water. Roughly how much salt?',
          replies: ['About 3.5 g', 'About 35 g', 'About 350 g'],
          right: 1,
          why: '3.5% of 1,000 g is 35 g. Strictly, 35 ÷ 1,035 is a bit under 3.5 percent, close enough for a pickle brine.',
        },
      },
      { say: 'Now troubleshooting. Over a week your crock will bubble, cloud up and smell sour. All of that is normal. It is what a working ferment looks like.' },
      { say: 'Not normal: fuzzy mold in colors, blue, green, black or pink. Its threads can reach below the surface, so tested guidance says to discard the batch.' },
      {
        say: 'A flat, white, wrinkly film on top is usually kahm yeast. It is harmless but tastes bad. Skim it and check that the weight keeps things under.',
        board: {
          title: 'Read the surface',
          lines: [
            'Bubbles, cloud, sour smell: normal',
            'Flat white wrinkly film: kahm yeast, skim it',
            'Fuzzy, colored or hairy: mold, discard the batch',
            'Slimy, rotten smell: discard',
            'When in doubt, throw it out',
          ],
        },
      },
      { say: 'Mushy pickles have fixes too. The blossom end of a cucumber holds softening enzymes, so trim it off, and ferment cool, below about 75°F.' },
      {
        lab: {
          title: 'Four crocks, four calls',
          at: 1,
          intro: 'Come to the canning bench. Joon has four crocks on the shelf, each with something showing on top. You call each one.',
          steps: [
            {
              do: 'Open crock A: bubbles and cloudy brine',
              see: 'It smells sharp and sour in a clean way, and the brine is hazy. That is a healthy active ferment.',
            },
            {
              do: 'Open crock B: a flat white film',
              ask: 'Crock B has a flat white wrinkly film and no fuzz. What is the best call?',
              replies: ['Skim it off; likely kahm yeast', 'Throw out the batch at once', 'Stir the film into the brine'],
              right: 0,
              why: 'A flat film with no fuzz is usually kahm yeast: harmless but unpleasant. Skim it off and make sure the weight holds the vegetables under.',
            },
            {
              do: 'Open crock C: green fuzzy spots',
              ask: 'Crock C has green fuzzy spots above the brine. What do you do?',
              replies: ['Scrape the spots off', 'Discard the whole batch', 'Add more salt'],
              right: 1,
              why: 'Colored fuzz is mold. Its threads reach below the surface and some molds make toxins, so scraping is not enough. Discard the batch and wash the crock.',
            },
            {
              do: 'Open crock D: a rotten smell, slimy texture',
              see: 'It is soft and slimy, with a smell like something spoiled, nothing like a clean sour. Discard it without tasting.',
            },
          ],
          record: 'In your own words: what are the three signs of a healthy ferment, and what is the one sign of a failed one?',
          after: 'You read the surface, smelled and judged. That is the whole skill of fermenting safely.',
        },
      },
      { say: 'Temperature sets the pace. At 65 to 75°F kraut takes one to four weeks. Warmer is faster but softer and less complex; cooler is slower and gentler.' },
      { say: 'To check progress, taste with a clean spoon or use a pH meter. Finished sauerkraut sits near pH 3.5.' },
      { say: 'A pH still over 4.6 after a week means something is wrong. Check the salt weight and the temperature, and discard the batch if in doubt.' },
      {
        explain: {
          ask: 'In your own words: a friend\'s crock has a fuzzy green patch. What do you tell him and why?',
          look: ['mold', 'discard', 'threads', 'toxin'],
          model: 'Tell him to throw the batch out. Colored fuzzy growth is mold, its threads reach below the surface and some molds make toxins, so scraping it off does not make the rest safe.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'A crock smells clean and sour, is cloudy and bubbling, with a few shreds above the brine and no fuzz. Best fix?',
          replies: ['Throw it all out', 'Push the shreds under and weigh them down', 'Stir in more salt'],
          right: 1,
          why: 'It is working. Shreds above the brine can spoil, so push them under and keep the weight on. Nothing here is a sign of mold.',
        },
      },
      {
        say: 'Quick check on keeping records. A ferment log has four columns, and it turns a lucky batch into one you can repeat.',
        board: {
          title: 'A ferment log',
          lines: [
            'Date and day number',
            'Room temperature',
            'What you see and smell',
            'pH or taste, and what you did',
          ],
        },
      },
      { say: 'Food companies keep the same kind of log, with more columns. The habit is the same at any size.' },
      { say: 'Weigh, submerge, watch the surface. That is all of it. Next unit, you will see how people do this for a living.' },
    ],
    recap: [
      'Weigh the salt: 2 to 2.5 percent of vegetable weight for kraut, and a brine percent is salt ÷ (salt + water).',
      'Bubbles, cloud and a clean sour smell are normal; fuzzy colored mold means discard the batch.',
      'A flat white film is usually harmless kahm yeast: skim it.',
      'Cool temperatures ferment slowly and gently; warm ones ferment fast and soften the food.',
    ],
    words: [
      { term: 'brine', means: 'salt dissolved in water, used to preserve or ferment food' },
      { term: 'kahm yeast', means: 'a harmless flat white film that can grow on a ferment\'s surface' },
      { term: 'submerge', means: 'keep a food entirely under the liquid' },
      { term: 'active ferment', means: 'a ferment that is bubbling and souring as intended' },
    ],
    homework: {
      deed: 'Weigh, salt and start a small jar of fermented vegetables',
      how: '1. Weigh about 500 g of shredded cabbage or sliced carrots on a kitchen scale. 2. Multiply by 0.02 and weigh that much salt. 3. Massage the salt in until juice appears, then pack it tightly into a clean jar. 4. Keep it under the liquid with a weight, loosely covered, in a spot at 65 to 75°F. 5. Check at day 5 and day 10 and note what you see, smell and taste; discard it if you see fuzzy mold or slime.',
      link: 'https://nchfp.uga.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'food201-9',
    title: 'On the job: a jam stall and the cottage food rules',
    minutes: 13,
    goals: [
      'Say which home-made foods are usually allowed under cottage food rules',
      'Check a product label for the parts the law asks for',
      'Answer a client in a short, clear email',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Each lesson, a real person brings you a real problem. Today Dana makes raspberry jam and wants to sell it at the farmers market.',
        board: {
          title: 'FOOD 201 · Lesson 9: A jam stall',
          lines: [
            'The client: Dana, 40 jars a week of raspberry jam',
            'The question: can she sell it from her home kitchen?',
            'Tools: a cottage food law, a tested recipe, a label',
            'The result: an email she can act on',
          ],
        },
      },
      { say: 'Many U.S. states have cottage food laws. They let people sell low-risk foods made at home, usually with limits on sales and some labeling rules.' },
      { say: 'The key phrase is low-risk. States allow foods that do not need refrigeration to be safe: breads, cookies, candy, and often high-acid jams.' },
      { say: 'The laws differ by state: what is allowed, yearly sales caps, permits, food handler cards, kitchen inspections. Always check your own state.' },
      {
        say: 'Here is the quick screen I use first. It is the same hurdle thinking from Unit 2, applied to a business.',
        board: {
          title: 'First screen for a home food business',
          lines: [
            'Does it need refrigeration for safety (TCS)? Usually not allowed',
            'Is it acidic and sealed in a tested way? Often allowed',
            'Is it low-acid canned food? Almost never allowed at home',
            'Then: read your own state\'s rules before selling anything',
          ],
        },
      },
      { say: 'Raspberry jam is high in acid and sugar, with a pH well under 4.6 and low water activity. It passes the screen, a classic cottage food.' },
      { say: 'Dana also asks about two more products. Garlic in olive oil, and plain canned green beans. I will tell you what I told her.' },
      {
        check: {
          ask: 'Dana wants to sell garlic cloves stored in olive oil at room temperature. What do you tell her?',
          replies: ['Fine, oil preserves garlic', 'No; it is a low-acid, no-oxygen botulism risk', 'Fine if she adds salt', 'Fine if the jar is sealed tightly'],
          right: 1,
          why: 'Garlic is low in acid and oil shuts out oxygen, which is the botulism setup from Unit 1. Home-made garlic in oil must be kept refrigerated and used within days, and it cannot be sold this way.',
        },
      },
      {
        say: 'Plain green beans are low-acid, so they need a pressure canner and a tested schedule. Most states do not allow selling home-canned low-acid foods.',
      },
      {
        say: 'Now the label. Packaged food in the U.S. carries a few required items, and cottage food labels in most states copy them.',
        board: {
          title: 'What a label carries',
          lines: [
            'Name of the food, in plain words',
            'Net weight, in ounces and grams',
            'Ingredients, heaviest first',
            'Allergens: the nine majors, from milk to sesame',
            'Name and place of the business',
          ],
        },
      },
      {
        lab: {
          title: 'Proofread a label',
          at: 0,
          intro: 'Come to the demonstration table. Here is a draft label for a different product, a peanut butter cookie box. Find what is wrong with it.',
          steps: [
            {
              do: 'Read the name and weight',
              see: 'The front says "Grandma\'s Best" with a drawing of a cookie. There is no weight anywhere on the package.',
            },
            {
              do: 'Read the ingredients',
              see: 'It says: flour, sugar, butter, peanut butter, eggs, baking soda. There is no allergen statement and no name or address.',
            },
            {
              do: 'Find the biggest missing allergen warning',
              ask: 'Which warning must appear on this label?',
              replies: ['Contains: wheat, milk, egg, peanuts', 'Contains: sugar', 'May cause sleepiness'],
              right: 0,
              why: 'Wheat, milk, egg and peanut are all major allergens. The statement is "Contains" followed by those names, or the allergen named in the ingredient list itself.',
            },
            {
              do: 'Check the order of the ingredients',
              ask: 'Ingredients go in what order?',
              replies: ['Alphabetical', 'Heaviest first', 'Whatever looks best'],
              right: 1,
              why: 'The ingredient list is in descending order by weight. If flour is the biggest part, it comes first.',
            },
          ],
          record: 'In your own words: which three things would you add to this label first?',
          after: 'A label is a promise to a stranger. People with allergies read it as a safety document.',
        },
      },
      {
        say: 'Dana\'s batch log is the proof behind the label. If a customer calls, she can trace one jar back to one pot on one day.',
        board: {
          title: 'A batch log for a small maker',
          lines: [
            'Date, lot code and who made it',
            'Recipe name and version',
            'Ingredient amounts, weighed',
            'Final pH check, jars filled, jars sealed',
          ],
        },
      },
      { say: 'Allergens are the highest stakes on a label. A missing peanut warning can put someone in the hospital, and it is a top reason for U.S. food recalls.' },
      { say: 'Now the practical side. Dana needs a tested recipe, a scale, a calibrated thermometer, and a log of each batch with its date, weight and lot.' },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write a short email to Dana in two or three short paragraphs. Say jam is likely allowed but she must check her state\'s cottage food rules, that garlic in oil and canned green beans are not safe to sell from home, and that every jar needs a label with ingredients and allergens.',
          starter: 'Hi Dana,',
          tests: [
            { name: 'Between 80 and 200 words', words: [80, 200] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Mentions the jam', uses: '\\bjam\\b', flags: 'i' },
            { name: 'Mentions checking her state', uses: '\\bstate\\b', flags: 'i' },
            { name: 'Mentions garlic', uses: '\\bgarlic\\b', flags: 'i' },
            { name: 'Mentions the label', uses: '\\blabel', flags: 'i' },
          ],
          hints: [
            'Start with the good news: the jam is likely allowed. Then the rules differ by state, so she must check.',
            'Next paragraph: garlic in oil and canned green beans are low-acid and not safe to sell from home. Last: every jar needs a label.',
          ],
          solution: 'Hi Dana,\n\nGood news first. Raspberry jam is high in acid and sugar, so it is usually one of the foods allowed under cottage food rules. Those rules differ by state, so please check your state\'s requirements for permits, sales limits and training before you sell.\n\nI would not sell garlic in oil or canned green beans. Both are low in acid, and without refrigeration or a pressure-canning process they can grow botulism. That is a risk we should not take with customers.\n\nEvery jar needs a label with the name of the food, net weight, ingredients with the heaviest first, any allergens, and your name and address. Tell me which state you are in and I will help you find the rules.',
          review: 'Does the email give the answer first, stay accurate on the garlic and green beans, say the state decides, and list label basics?',
          after: 'A client could act on that. Good emails answer first and give the reason second.',
        },
      },
      {
        check: {
          ask: 'Dana\'s jam jars all sealed with a popping lid. She says that proves they are safe. What is the best reply?',
          replies: ['She is right', 'A seal shows a vacuum, not that the recipe or time was right', 'Only dented lids matter', 'Sealed jars never spoil'],
          right: 1,
          why: 'A seal only shows a vacuum formed. Safety comes from a tested recipe, correct pH and the full tested processing time, all recorded.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do cottage food laws allow jam but usually not refrigerated foods?',
          look: ['acid', 'refrigeration', 'risk', 'low'],
          model: 'Cottage food laws allow low-risk foods that stay safe without refrigeration. Jam is acidic and has little free water, so microbes cannot grow. Foods that need refrigeration can become dangerous if the temperature slips, so they need inspected kitchens.',
        },
      },
      { pause: PAUSE },
      { say: 'Notice what you did. You screened by hurdles, checked a label and wrote to a person. That is a food technologist\'s afternoon.' },
    ],
    recap: [
      'Many U.S. states have cottage food laws allowing low-risk foods such as high-acid jams; the rules differ, so check your state.',
      'Foods that need refrigeration, and low-acid canned foods or garlic in oil, are not safe to sell from a home kitchen.',
      'A label carries the food\'s name, net weight, ingredients heaviest first, allergens, and the business name and place.',
      'A sealed lid shows a vacuum; safety comes from a tested recipe, correct pH and recorded processing.',
    ],
    words: [
      { term: 'cottage food law', means: 'a state law allowing some low-risk foods to be sold from a home kitchen' },
      { term: 'net weight', means: 'the weight of the food itself, without the package' },
      { term: 'allergen', means: 'a food ingredient that can cause a dangerous reaction in some people' },
      { term: 'lot code', means: 'a mark that identifies the batch a package came from' },
    ],
    homework: {
      deed: 'Look up your state\'s cottage food rules and write a one-page summary',
      how: '1. Search for "cottage food law" and the name of your state, and open an official state page. 2. Write down what foods are allowed, the yearly sales limit, whether a permit or training is required, and the label rules. 3. List three foods you could make under those rules, and one you could not. 4. Keep the summary as a page or a note.',
      link: 'https://www.fda.gov/food/food-labeling-nutrition',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'food201-10',
    title: 'On the job: a pasteurizer log and a deviation',
    minutes: 13,
    goals: [
      'Read a process log against its critical limit',
      'Say what happens to product made during a deviation',
      'Write a clear handoff note to the next shift',
    ],
    steps: [
      {
        say: 'Today you are the new quality technician at a small dairy. It is 6 AM, the night shift is leaving, and the pasteurizer\'s chart is on your desk.',
        board: {
          title: 'FOOD 201 · Lesson 10: The pasteurizer log',
          lines: [
            'The job: read the log, judge the batch',
            'The limit: 161°F for at least 15 seconds',
            'Tools: a chart recorder, a log sheet, a thermometer',
            'The result: a handoff note',
          ],
        },
      },
      { say: 'Processing plants write down what happened, every batch, in ink. If it is not written down, an inspector treats it as if it did not happen.' },
      { say: 'The numbers that matter most are called critical limits. For milk pasteurized by the HTST method that is 161°F for 15 seconds.' },
      {
        say: 'A typical log has a few columns. You will meet this shape of record in every food plant, from yogurt to canned soup.',
        board: {
          title: 'A process log',
          lines: [
            'Date, time and who signed it',
            'Batch or lot code',
            'The reading at the critical point (°F)',
            'Pass or fail against the limit',
            'Corrective action, if there was one',
          ],
        },
      },
      {
        say: 'Before the numbers, who reads this log? Three readers, and each one wants something different from the same page.',
        board: {
          title: 'Who reads the log',
          lines: [
            'You, today: was the batch safe to release?',
            'Your manager: is the process under control?',
            'An inspector, later: can you prove it?',
            'A recall team, worst case: what went where?',
          ],
        },
      },
      { say: 'Write every entry as if a stranger will read it in a year. A stranger will not know what "tank 3, ok" means, so give numbers and times.' },
      { say: 'Modern pasteurizers also have a flow diversion valve. If the milk is below temperature, the valve sends it back for re-treatment automatically.' },
      { say: 'But machines fail, thermometers drift and people slip. So a technician checks the chart and the log each shift. That check is called verification.' },
      {
        solve: {
          title: 'Read the log',
          prompt: 'The log reads: 6:00 AM 162°F, 6:30 AM 163°F, 7:00 AM 159°F, 7:30 AM 161°F, 8:00 AM 158°F. The limit is 161°F or higher. How many readings fell below the limit?',
          answer: 2,
          hints: [
            'Compare each reading with 161. The limit is 161 or higher, so 161 passes.',
            '159°F and 158°F are below. The rest are at or above.',
          ],
          solution: '162 passes, 163 passes, 159 fails, 161 passes (at the limit), 158 fails. Two readings fell below the limit.',
          after: 'Two readings, at 7:00 and 8:00. Now the question is what to do about the milk made then.',
        },
      },
      {
        check: {
          ask: 'The 7:00 AM reading was 159°F, and nothing was recorded after it. What is the first step?',
          replies: ['Ship the milk, it was close', 'Hold the milk made then and tell your supervisor', 'Delete the reading and retake it later', 'Wait until a customer complains'],
          right: 1,
          why: 'Product made during a deviation is held until it can be evaluated. You never ship it, never erase the reading, and you report the problem at once.',
        },
      },
      {
        check: {
          ask: 'The chart paper is torn and one hour of readings is missing. What do you do?',
          replies: ['Fill the hour in from memory', 'Report the gap and hold that hour\'s product', 'Copy the hour before', 'Say nothing'],
          right: 1,
          why: 'A missing record means that hour cannot be proven safe. Report the gap and hold the product. Never invent readings.',
        },
      },
      {
        say: 'Here is the general pattern for a deviation. It is part of HACCP, which you will study in full in FOOD 301. Today you just use it.',
        board: {
          title: 'When a limit is missed',
          lines: [
            '1. Stop and hold the affected product',
            '2. Find the cause and fix it',
            '3. Decide: re-treat or discard, per the plan',
            '4. Write down what happened and what you did',
            '5. Check that it cannot happen the same way again',
          ],
        },
      },
      {
        lab: {
          title: 'Read a retort log',
          at: 1,
          intro: 'Come to the canning bench. Joon has the printout from the retort that cans low-acid corn. This plant\'s filed schedule says 250°F for 25 minutes.',
          steps: [
            {
              do: 'Read batch 1: 250°F held for 26 minutes',
              see: 'Temperature and time both meet the schedule. The batch is signed off and released after its checks.',
            },
            {
              do: 'Read batch 2: 250°F held for 19 minutes',
              ask: 'Batch 2 was held 19 minutes against a 25 minute schedule. What now?',
              replies: ['Release it', 'Hold it for evaluation', 'Wash the cans and release'],
              right: 1,
              why: 'It missed the filed schedule, so it is held. Low-acid canned food that is under-processed can grow botulism, so the decision is made by a qualified process authority, not the line.',
            },
            {
              do: 'Read batch 3: 246°F held for 25 minutes',
              see: 'The time is right, but the temperature is 4 degrees low. Cooler is not the same: per the z-value, it needs longer. Hold this one too.',
            },
            {
              do: 'Read the signature column',
              ask: 'Batch 4 reads right, but the operator has not signed it. What do you do?',
              replies: ['Sign for them', 'Get the operator to sign, and note it', 'Ignore it'],
              right: 1,
              why: 'A signature says who checked. You never sign for another person; you get it signed and note the gap.',
            },
          ],
          record: 'In your own words: which batch needed no action, and what made it different from the others?',
          after: 'A record that someone can read months later is the product of this job as much as the food.',
        },
      },
      { say: 'Two traps. One is rounding a number up to pass, and the other is writing a log from memory at the end of the shift. Both are honesty problems.' },
      { say: 'Real inspectors can tell. A log filled in all at once in the same pen, with perfect numbers, is one of the first things they distrust.' },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write a handoff note to the next shift in two short paragraphs. Say two readings fell below the 161°F limit at 7:00 and 8:00 AM, that the milk made then is on hold, and what you need them to do next.',
          starter: 'Team,',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Gives the 161 limit', uses: '161', flags: 'i' },
            { name: 'Names the held milk', uses: '\\b(hold|held)\\b', flags: 'i' },
            { name: 'Says what to do next', uses: '\\b(please|check|call|inspect|repair)\\b', flags: 'i' },
          ],
          hints: [
            'Say what happened first: two readings below 161°F at 7:00 and 8:00 AM.',
            'Then the milk made in that window is on hold, and ask for a specific next step such as checking the thermometer and calling the supervisor.',
          ],
          solution: 'Team,\n\nTwo readings on the pasteurizer fell below the 161°F limit, at 7:00 AM (159°F) and 8:00 AM (158°F). The milk made in that window is on hold in tank 3 and must not ship until it has been evaluated.\n\nPlease check the temperature probe against the reference thermometer, call the supervisor to decide whether to re-treat or discard the held milk, and write each step in the log with the time and your initials.',
          review: 'Is the note specific about numbers and times, clear that the milk is held, and does it ask for concrete next steps without blame?',
          after: 'That note could be read at 3 AM by someone half asleep and still be understood.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a missed temperature mean the batch is held, rather than just checked again at the end?',
          look: ['limit', 'hold', 'safe', 'record'],
          model: 'The critical limit is the line between safe and not proven safe. If it was missed, the product cannot be shown to be safe, so it is held until evaluated. Checking again later does not change what the milk went through.',
        },
      },
      { pause: PAUSE },
      { say: 'You read a log, held a batch and left a note. That is quality control in its plainest, most useful form.' },
    ],
    recap: [
      'HTST milk\'s critical limit is 161°F for 15 seconds; a log records each reading against it.',
      'A missed limit means hold the product, find the cause, decide to re-treat or discard, and write it all down.',
      'Never sign for someone else, round a number to pass, or write the log from memory.',
      'A clear handoff note gives the numbers, the status and the next step.',
    ],
    words: [
      { term: 'critical limit', means: 'the number a process must reach or stay within to be safe' },
      { term: 'deviation', means: 'a reading or step that falls outside the critical limit' },
      { term: 'verification', means: 'checking that records and equipment show the process worked' },
      { term: 'corrective action', means: 'what you do about a deviation: hold, fix, decide, record' },
    ],
    homework: {
      deed: 'Keep a one-day temperature log for your fridge and write a handoff note',
      how: '1. Put a thermometer in your fridge. 2. Write the reading at four times in one day, with the time, and mark each pass (41°F or below) or fail. 3. If any reading fails, write what you would do about the food. 4. Write a four-sentence note to a housemate or your future self. 5. Keep the log and the note.',
      link: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'food201-11',
    title: 'On the job: a stale granola complaint and a shelf-life test',
    minutes: 13,
    goals: [
      'Plan a simple shelf-life test with a pass-fail rule',
      'Use a warm storage test to estimate shelf life',
      'Write up a result in a table and a short summary',
    ],
    steps: [
      {
        say: 'A granola bar company gets a complaint: bars bought in August taste stale after two months. Your manager asks how long the bars really keep.',
        board: {
          title: 'FOOD 201 · Lesson 11: Shelf life',
          lines: [
            'The problem: bars are going stale',
            'The question: how long do they really keep?',
            'Tools: a spreadsheet, a score sheet, a warm room',
            'The result: a short report',
          ],
        },
      },
      { say: 'Shelf life is how long a food stays good enough to sell and eat. A food scientist decides it by testing, not by hoping.' },
      { say: 'First decide what counts as failure. For a dry bar that is a sensory rule: stale, off or soggy, or a measure like moisture rising too far.' },
      {
        say: 'Here is the plan I would write down before opening a single bar. It makes the test fair, and it makes the result believable.',
        board: {
          title: 'A shelf-life test plan',
          lines: [
            'Define failure: sensory score below 5 of 9, or any mold',
            'Samples of the same batch, in the real package',
            'Storage: shelf at 25°C and a warm room at 35°C',
            'Test on set days, the same way each time',
            'Record everything in a spreadsheet',
          ],
        },
      },
      { say: 'A common tool is a hedonic score, a rating from 1 to 9, where 9 is excellent. A panel scores blind samples with random codes, as in the tasting room.' },
      { say: 'Testing at room temperature takes as long as the shelf life itself. So labs also run an accelerated test: heat speeds the chemistry, and you scale.' },
      {
        say: 'A rule of thumb is the Q10: many food reactions run about twice as fast for every 10°C warmer. It is an estimate, and each food has its own value.',
        board: {
          title: 'The Q10 estimate',
          lines: [
            'Assume Q10 = 2 (reaction speed doubles per +10°C)',
            'Bars last 6 weeks at 35°C',
            '25°C is 10°C cooler: twice as long',
            'Estimate: about 12 weeks at 25°C',
          ],
        },
      },
      {
        solve: {
          title: 'Scale the test',
          prompt: 'Bars last 8 weeks when stored at 35°C. Assume Q10 = 2, so reactions run twice as fast for every 10°C warmer. About how many weeks would they last at 25°C?',
          answer: 16,
          unit: 'weeks',
          hints: [
            '25°C is 10°C cooler than 35°C. What happens to speed, and so to time?',
            'Half the speed means twice the time: 8 times 2.',
          ],
          solution: '35°C to 25°C is 10°C cooler, one Q10 step. The reaction runs half as fast, so the bars last twice as long: 8 × 2 = 16 weeks.',
          after: 'An estimate, so you confirm it with a real-time test. But it tells you what to expect.',
        },
      },
      {
        check: {
          ask: 'A friend says, "We stored one bar at 35°C and it was fine at 6 weeks, so it keeps a year." What is wrong with that?',
          replies: ['Nothing; one bar is enough', 'One bar is too few, and a hot test shows less time, not more', 'Bars cannot be tested', 'Six weeks is too short for any test'],
          right: 1,
          why: 'One sample cannot show variation, and the warm test shortens life, so fine at 35°C means longer than 6 weeks at 25°C, not a year. Use several samples and a plan.',
        },
      },
      {
        lab: {
          title: 'Blind scoring the aged bars',
          at: 2,
          intro: 'Come to the tasting table. The tech has set out four bars aged for different times, each with a random three-digit code, and a score sheet.',
          steps: [
            {
              do: 'Score code 417 (fresh)',
              see: 'Crisp, sweet, oat flavor. You score it an 8 of 9. Write the score before you see the code key.',
            },
            {
              do: 'Score code 682 (4 weeks at 35°C)',
              see: 'Still crunchy, a little less flavor, faint cardboard note. You give a 6.',
            },
            {
              do: 'Score code 903 (8 weeks at 35°C)',
              ask: 'Code 903 is soft with a stale taste; you score it a 4. Against the rule "below 5 fails", what is it?',
              replies: ['It passes', 'It fails', 'It cannot be judged'],
              right: 1,
              why: 'The rule was written first: below 5 is failure. A 4 fails, whatever you hoped. Fixing the rule after seeing the results is how tests get bent.',
            },
            {
              do: 'Check the water activity of 903',
              see: 'The meter reads aw 0.58, up from 0.35 when fresh. The wrapper let moisture in, which is what made the bar soft.',
            },
          ],
          record: 'In your own words: what failure did you find, and what in the package would you test next?',
          after: 'Score first, decode later. Blind codes keep your hopes out of the numbers.',
        },
      },
      {
        say: 'Pick the right measures for the food. Different foods fail in different ways, so each one gets its own failure list.',
        board: {
          title: 'How different foods fail',
          lines: [
            'Dry bar or cracker: soft, stale, rancid',
            'Milk or juice: sour, off taste, fizzing',
            'Fresh meat: color, smell, slime',
            'Frozen food: freezer burn, ice crystals',
          ],
        },
      },
      { say: 'Granola gets stale mostly by absorbing moisture and by fat going rancid. So the fixes are in the package: a better barrier film, or a drier bar.' },
      { say: 'A package date is the maker\'s estimate of peak quality. In the U.S., "best by" is about quality, not safety, and most foods need no date by law.' },
      {
        check: {
          ask: 'Why test three or more bars at each time point instead of one?',
          replies: ['It looks more official', 'To see how much bars vary from one to the next', 'One bar uses up the batch', 'Tasters get hungry'],
          right: 1,
          why: 'Individual bars differ. Several samples show whether a low score is a trend or a fluke, so the decision rests on more than one bite.',
        },
      },
      {
        code: {
          title: 'Report to your manager',
          kind: 'write',
          prompt: 'Write a short report in two paragraphs. Say the bars failed the 5 of 9 rule after 8 weeks at 35°C, estimate the room-temperature life using Q10 of 2, and suggest one packaging change to test next.',
          starter: 'Hi,',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Gives the 8 weeks', uses: '\\b8\\b', flags: 'i' },
            { name: 'Gives a 16 week estimate', uses: '\\b16\\b', flags: 'i' },
            { name: 'Suggests a package change', uses: '\\b(package|film|wrapper|barrier)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one: the test, the rule, the 8 week result at 35°C.',
            'Paragraph two: the estimate of about 16 weeks at 25°C and one package change, such as a higher-barrier film.',
          ],
          solution: 'Hi,\n\nWe stored sealed bars at 35°C and scored blind samples on a nine-point scale, with a score below 5 counted as failure. After 8 weeks the bars scored 4 and had picked up moisture, so they failed.\n\nUsing a Q10 of 2, that suggests about 16 weeks at 25°C. This is an estimate, so we should confirm it in real time. I suggest testing a higher-barrier wrapper film next, since the bars gained moisture through the current package.',
          review: 'Does the report give the rule, the result and the estimate with its limits, and propose one clear next test?',
          after: 'Short, honest about the estimate, and with a next step. That is a report a manager can use.',
        },
      },
      {
        note: {
          prompt: 'Think of a packaged food you have found stale or soggy. What failed, and what would you test to fix it?',
          example: 'Crackers go soft after a week open. Test a resealable bag against the box.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your raw numbers. A table you can reopen in a year is worth more than a conclusion you cannot check.' },
      { say: 'You planned a test, scaled it and reported it. Plain shelf-life work is just that, repeated carefully.' },
    ],
    recap: [
      'Decide what failure means before testing: a score below a set number, a moisture limit or any mold.',
      'Warm storage speeds spoilage; a Q10 of 2 means the life doubles for every 10°C cooler, as an estimate.',
      'Score blind samples with random codes, and never change the rule after seeing the results.',
      'A report states the rule, the result, the estimate and its limits, and one next test.',
    ],
    words: [
      { term: 'shelf life', means: 'how long a food stays good enough to sell and eat' },
      { term: 'accelerated test', means: 'storing food warm so spoilage speeds up and shelf life can be estimated' },
      { term: 'Q10', means: 'how many times faster a reaction runs for every 10°C of warming' },
      { term: 'hedonic score', means: 'a rating of how much a taster likes a food, such as 1 to 9' },
    ],
    homework: {
      deed: 'Run a small shelf-life test on bread or crackers and log it in a spreadsheet',
      how: '1. Buy one loaf or box. Split it into three portions: one in a sealed bag in the fridge, one in a sealed bag on the shelf and one open on the counter. 2. Decide your failure rule first, such as stale, soft or any mold. 3. On days 1, 3, 5 and 7 inspect each and score it 1 to 9. 4. Put the scores in a spreadsheet. 5. Write two sentences about what lasted longest. Throw out anything moldy, and never taste it.',
      link: 'https://www.fsis.usda.gov/food-safety',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'food201-12',
    title: 'On the job: receiving a delivery and keeping it cold',
    minutes: 12,
    goals: [
      'Accept or reject a delivery by its temperature and condition',
      'Convert between Fahrenheit and Celsius readings',
      'Write to a supplier about a rejected delivery',
    ],
    steps: [
      {
        say: 'It is 7 AM and you work a grocery store\'s receiving dock. A truck has just backed in. You have a thermometer, a clipboard and five minutes a pallet.',
        board: {
          title: 'FOOD 201 · Lesson 12: Receiving',
          lines: [
            'The job: accept or reject each delivery',
            'The tools: a calibrated probe, a receiving log',
            'The standard: cold foods at 41°F or below',
            'The result: a note to the supplier',
          ],
        },
      },
      { say: 'Receiving is the first control point. Bad food stopped at the dock never reaches a shelf. Everything you learned about the danger zone is used here.' },
      {
        say: 'These are the standards from the FDA Food Code that most U.S. retailers follow. Check the exact list your state and employer use.',
        board: {
          title: 'Receiving standards',
          lines: [
            'Cold TCS food (milk, meat, poultry): 41°F or below',
            'Frozen food: frozen solid, no sign of thawing',
            'Hot food: 135°F or above',
            'Shell eggs: air temperature 45°F or below',
          ],
        },
      },
      { say: 'Temperature is not the only test. You also look at the packaging, the dates and the smell and sight of the product.' },
      {
        say: 'Here is the checklist, in the order a good receiver works through it. It takes about a minute for each product.',
        board: {
          title: 'The receiving check',
          lines: [
            'Truck: clean, cold, no odor?',
            'Packages: intact, dry, no bulging or dents on seams?',
            'Dates: within use-by or best-by, and lot codes legible?',
            'Temperature: probe the product, not the air',
            'Frozen: no ice crystals or refreeze signs',
          ],
        },
      },
      {
        lab: {
          title: 'Four pallets at the dock',
          at: 0,
          intro: 'Come to the demonstration table. We have four deliveries from the morning truck, and your probe is calibrated. Decide on each.',
          steps: [
            {
              do: 'Probe the milk cases',
              see: 'The probe reads 38°F in the center of a carton. Clean packaging, dates fine. Accept.',
            },
            {
              do: 'Probe the chicken',
              ask: 'The chicken reads 46°F inside the package. What do you do?',
              replies: ['Accept, it is close to 41', 'Reject it', 'Accept and cook it first'],
              right: 1,
              why: '46°F is above the 41°F limit. The chicken has had time in the danger zone, and you cannot tell how long. Reject it and record the temperature.',
            },
            {
              do: 'Check the canned corn',
              ask: 'One can has a deep dent along the seam. What is the right call?',
              replies: ['Reject that can', 'Accept; cans are sealed', 'Sell it at a discount'],
              right: 0,
              why: 'A dented seam can let microbes in through a break you cannot see. Cans with seam dents, or that are bulging or leaking, are rejected.',
            },
            {
              do: 'Check the ice cream pallet',
              see: 'Cartons have a layer of ice crystals on the lids and look slightly collapsed. It has likely thawed and refrozen. Reject.',
            },
          ],
          record: 'In your own words: what was the single clue on each pallet that decided it?',
          after: 'Four pallets, four clues. Good receivers decide fast because the clues are always the same.',
        },
      },
      { say: 'Probe the product, not the air in the truck. And check your thermometer in ice water, which should read 32°F, before the first truck.' },
      {
        say: 'What happens to a rejected load? The answer is a short chain, and every link is written down so nobody argues later.',
        board: {
          title: 'After a rejection',
          lines: [
            'Tell the driver and a manager',
            'Note the product, temperature and lot code',
            'Keep it apart, marked "rejected", off the shelf',
            'Driver signs; supplier gets a message the same day',
          ],
        },
      },
      { say: 'Never taste a rejected product to decide. Tasting tells you nothing about pathogens, and it is not a test.' },
      { say: 'Some suppliers and many countries use Celsius. A receiver should convert quickly, and know the key numbers in both.' },
      {
        solve: {
          title: 'Celsius to Fahrenheit',
          prompt: 'A supplier\'s truck log shows milk at 3°C. What is that in degrees Fahrenheit? Use F = C × 9 ÷ 5 + 32, and round to one decimal place.',
          answer: 37.4,
          tolerance: 0.1,
          unit: '°F',
          hints: [
            'Multiply 3 by 9, then divide by 5.',
            '3 × 9 ÷ 5 = 5.4. Now add 32.',
          ],
          solution: '3 × 9 ÷ 5 = 5.4. 5.4 + 32 = 37.4°F, which is under the 41°F limit, so the milk is acceptable.',
          after: 'And 41°F is exactly 5°C. Good to memorize both.',
        },
      },
      {
        check: {
          ask: 'Frozen peas arrive hard as stone but the box is wet and the peas are stuck in one block. What does it suggest?',
          replies: ['Nothing; they are frozen', 'They may have thawed and refrozen', 'The peas are fresher', 'Peas always clump'],
          right: 1,
          why: 'One solid block with wet cartons is a sign of thawing and refreezing. Frozen food should arrive with no signs of thaw, so look closely and reject doubtful loads.',
        },
      },
      {
        check: {
          ask: 'A pallet of yogurt reads 44°F, is within its date and was just unloaded. Under a 41°F rule, what is the right call?',
          replies: ['Accept; yogurt is acidic', 'Reject or hold; it is above the limit', 'Accept after tasting it', 'Accept if the driver says it is fine'],
          right: 1,
          why: 'The standard is a number, 41°F, and 44°F exceeds it. Yogurt\'s acidity helps, but you apply the rule uniformly and let a manager decide on any exception.',
        },
      },
      { say: 'Records matter here too. Write the supplier, date, product, temperature, lot code and your initials. In a recall, lot codes show what you bought.' },
      {
        code: {
          title: 'Message to the supplier',
          kind: 'write',
          prompt: 'Write a short, polite email to the supplier in two paragraphs. Say the chicken delivered today measured 46°F inside the package, that you rejected it, and ask for a replacement and how they will prevent it.',
          starter: 'Hello,',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Gives 46°F', uses: '46', flags: 'i' },
            { name: 'Says it was rejected', uses: '\\brejected\\b', flags: 'i' },
            { name: 'Asks for a replacement', uses: '\\breplacement\\b', flags: 'i' },
          ],
          hints: [
            'Open with the facts: product, the temperature inside the package, and that you rejected it.',
            'Close with what you need: a replacement and what they will change so it does not happen again.',
          ],
          solution: 'Hello,\n\nThis morning\'s delivery of chicken measured 46°F inside the package at 7:10 AM, above our 41°F limit. I rejected the pallet, and the driver signed the receiving record with the temperature noted.\n\nPlease send a replacement delivery today if you can, and let me know what you will check on your truck so this does not happen again. I can send the lot codes and photos if that helps.',
          review: 'Is it polite, specific about the temperature and action, and does it ask for a replacement and a fix?',
          after: 'Facts first, request second, polite throughout. Suppliers answer messages like that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the dock the most important place to catch a temperature problem?',
          look: ['danger zone', 'shelf', 'catch', 'before'],
          model: 'The dock is the first control point. Food that has been in the danger zone cannot be made safe by what happens later, so stopping it before it reaches the shelf or kitchen is the cheapest and safest fix.',
        },
      },
      { pause: PAUSE },
      { say: 'If you are ever unsure, hold the product and ask. A held pallet costs a little time; a wrong accept can cost a customer their health.' },
      { say: 'Five minutes a pallet, one number, one decision. That is a real part of the food business, and you can do it now.' },
    ],
    recap: [
      'Receiving standards: cold TCS food at 41°F or below, frozen food frozen solid, hot food at 135°F or above.',
      'Probe the product with a calibrated thermometer, and check packaging, dates, dents on seams and signs of thawing.',
      'F = C × 9 ÷ 5 + 32; 41°F is 5°C.',
      'Record the supplier, product, temperature and lot code; tell the supplier clearly what you rejected and why.',
    ],
    words: [
      { term: 'receiving', means: 'checking and accepting or rejecting food as it arrives' },
      { term: 'lot code', means: 'a mark that identifies the batch a package came from' },
      { term: 'seam', means: 'the joined edge of a can, where a dent can break the seal' },
      { term: 'reject', means: 'refuse a delivery that does not meet the standard' },
    ],
    homework: {
      deed: 'Audit your own grocery pickup: probe, check and log what you bring home',
      how: '1. On your next grocery trip, bring a probe thermometer, and test it in ice water first. 2. At home, slide the probe between two cold packages before they go in the fridge (do not poke through sealed packaging), and note any package damage or dates. 3. Write a short log: store, date, item, temperature, pass or fail. 4. Convert one of the readings to Celsius. 5. Keep the log.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'food201-13',
    title: 'Project: plan a product and its test',
    minutes: 13,
    goals: [
      'Define a small food product with measurable targets',
      'Draw its steps and name the safety point in each',
      'Write a test plan with a failure rule set in advance',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. In four lessons you make a real product at home, test it like a food technologist, and finish with a one-page spec sheet.',
        board: {
          title: 'FOOD 201 · Lesson 13: Plan it',
          lines: [
            'The project: a batch of dried apple rings',
            'Make it, test how it keeps, taste it blind',
            'Finish: a spec sheet and a label',
            'Today: the plan, before you touch an apple',
          ],
        },
      },
      { say: 'Why dried apples? They are cheap, safe for a beginner, use the drying math from Unit 2, and give a clear before and after for storage.' },
      { say: 'You will work from one page that grows. Today it is a plan, then a record, then results, and in the end a spec sheet.' },
      { say: 'A pro starts with a product definition: a short page saying what the product is and what good looks like. Without it, success is just luck.' },
      {
        say: 'Here is the definition we will write. Each line is a number or a plain description, so someone else could check it.',
        board: {
          title: 'Product definition',
          lines: [
            'Product: dried apple rings, one ingredient plus a dip',
            'Target: leathery, no wet spots, about 20% water',
            'Target yield: about one fifth of the fresh weight',
            'Pack: airtight jar, cool dark cupboard',
            'Failure: any mold, sticky or wet spots, off smell',
          ],
        },
      },
      { say: 'Next the process. Food people call it a flow diagram: every step from the shop to the jar, showing where something could go wrong.' },
      {
        say: 'For each step, ask one question: what could go wrong here, and what do I do about it? That is hazard thinking, the heart of FOOD 301.',
        board: {
          title: 'Flow and the safety point in each step',
          lines: [
            'Buy firm apples → no rot or bruises',
            'Wash hands, tools, surface → clean',
            'Slice about 1/4 inch → even thickness dries evenly',
            'Dip in lemon water → stops browning',
            'Dry, weigh, condition, jar → dry enough, kept dry',
          ],
        },
      },
      {
        check: {
          ask: 'Why slice the apples to an even thickness?',
          replies: ['It looks neater in the jar', 'Thin pieces dry first and thick ones stay damp', 'Thick pieces do not brown', 'It saves knife wear'],
          right: 1,
          why: 'Thin slices dry fast and thick ones stay wet inside. Damp pieces in a jar can grow mold and spoil the whole batch.',
        },
      },
      { say: 'Now the test plan. A fair test changes one thing and keeps the rest the same, and it decides what failure means before the results come in.' },
      {
        say: 'We will test storage. Same batch, three ways of keeping it, checked on set days.',
        board: {
          title: 'Storage test plan',
          lines: [
            'A: airtight jar, cupboard (the real pack)',
            'B: open bowl on the counter (the stress case)',
            'C: sealed bag in the fridge (the other option)',
            'Weigh and look on days 0, 3, 7 and 14',
            'Fail: mold, sticky, or weight up more than 5%',
          ],
        },
      },
      { say: 'The open bowl is your control, a sample made to fail on purpose. If the open bowl does not change, your test cannot tell you anything.' },
      { say: 'Home safety: a sharp knife on a steady board, clean hands and tools, and take your time. Throw away anything that molds, and never taste it.' },
      {
        check: {
          ask: 'After 7 days a piece in the open bowl has a fuzzy green spot. What do you do?',
          replies: ['Cut the spot off and keep the piece', 'Discard that piece and note the failure', 'Move it to the jar', 'Taste a little to check'],
          right: 1,
          why: 'That is a failure in the stress case, which is exactly what the control is for. Discard it, record the day, and never taste mold.',
        },
      },
      {
        code: {
          title: 'Your plan page',
          kind: 'write',
          prompt: 'Write your plan in two to four short paragraphs. State the product and its target water level, list the steps in order, describe your three storage cases, and say what will count as failure.',
          starter: 'My project: ',
          tests: [
            { name: 'Between 90 and 220 words', words: [90, 220] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Names the apples', uses: '\\bapple', flags: 'i' },
            { name: 'Gives a target such as 20%', uses: '\\b\\d+\\s?(%|percent)', flags: 'i' },
            { name: 'Names the jar and the open bowl', uses: '\\bjar\\b[\\s\\S]*\\bbowl\\b|\\bbowl\\b[\\s\\S]*\\bjar\\b', flags: 'i' },
            { name: 'Says what failure is', uses: '\\b(mold|fail)', flags: 'i' },
          ],
          hints: [
            'First paragraph: the product, the target of about 20 percent water, and the yield you expect.',
            'Then the steps in order, the jar, the open bowl and the fridge bag, and what counts as failure: mold, stickiness or too much weight gain.',
          ],
          solution: 'My project: dried apple rings with one ingredient, apples, plus a lemon water dip. The target is leathery rings with no wet spots at about 20% water, roughly a fifth of the fresh weight.\n\nI will wash my hands and tools, slice firm apples to a quarter inch, dip them in lemon water, dry them, weigh them, condition them in a loose jar and then pack them. I will store samples three ways: an airtight jar in the cupboard, an open bowl on the counter, and a sealed bag in the fridge.\n\nI will weigh and inspect each on days 0, 3, 7 and 14. Failure means any mold, sticky or wet spots, an off smell, or a weight gain of more than 5%.',
          review: 'Does the plan define the product with numbers, list the process steps, describe three storage cases, and state the failure rule in advance?',
          after: 'That page is the contract with yourself. When the results come in, you hold them up against it.',
        },
      },
      {
        note: {
          prompt: 'List what you need to buy or find: apples, lemon, scale, jars, a way to dry. What do you already have?',
          example: 'Have: knife, jars, scale. Need: 4 apples, a lemon, a marker and tape for labels.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework today is this plan, on one page. Next lesson, we make the batch.' },
    ],
    recap: [
      'A product definition gives targets as numbers: the water level, the yield, the pack and the failure rule.',
      'A flow diagram lists each step and the safety point in it, from the shop to the jar.',
      'A fair test changes one thing, includes a control made to fail, and sets the failure rule before the results.',
      'Keep a safe setup: a sharp knife on a steady board, clean hands, and no tasting anything moldy.',
    ],
    words: [
      { term: 'product definition', means: 'a short page saying what a product is and what good looks like, in numbers' },
      { term: 'flow diagram', means: 'a list of every step in making a food, with its safety point' },
      { term: 'control', means: 'a sample set up to fail on purpose, to show the test can see a difference' },
      { term: 'failure rule', means: 'what will count as the product failing, set before testing' },
    ],
    homework: {
      deed: 'Project step 1: write your one-page plan for dried apple rings',
      how: '1. Write the product in one line with its target (leathery, about 20% water, about a fifth of the fresh weight). 2. List the process steps with a safety point beside each. 3. Describe the three storage cases: jar, open bowl and sealed bag in the fridge. 4. Write your failure rule. 5. List what you need to buy. 6. Keep the page: you will use it in every lesson of this unit.',
      link: 'https://nchfp.uga.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'food201-14',
    title: 'Project: make the batch and keep records',
    minutes: 13,
    goals: [
      'Prepare, dip and dry the apples safely',
      'Record weights and times as you work',
      'Work out your yield and judge when the batch is done',
    ],
    steps: [
      {
        say: 'Today is the kitchen. A professional follows the plan and writes down what really happened, including anything that went differently.',
        board: {
          title: 'FOOD 201 · Lesson 14: Make the batch',
          lines: [
            'Follow the plan; write down what you actually did',
            'Weigh before and after',
            'Check for done by feel AND by weight',
            'A record lets you repeat a good batch',
          ],
        },
      },
      { say: 'Start with the setup. Wash your hands and wipe the board. Keep raw and clean things apart, and put out everything before you begin.' },
      { say: 'Set a timer and a pen by the tray. Writing the time you start is a habit every food plant requires, and it costs you ten seconds.' },
      { say: 'Choose firm apples, a crisp variety works well. Wash them, core them and slice them about a quarter inch thick, with a steady board and a sharp knife.' },
      {
        say: 'The lemon dip keeps the rings pale. It is the same idea as the cut apple in Unit 1, acid slowing the browning enzyme.',
        board: {
          title: 'The dip and the tray',
          lines: [
            'Mix 1 part lemon juice to 4 parts water in a bowl',
            'Dip slices 2–3 minutes, then drain',
            'Lay on trays in one layer, not touching',
            'Weigh the sliced apples before drying: write it down',
          ],
        },
      },
      { say: 'Weigh the slices before they go to dry. That fresh weight is your starting number, and you need it to find your yield later.' },
      {
        say: 'To dry them, use a dehydrator at about 135°F, or an oven on its lowest setting with the door propped open. Ovens run hotter, so check them often.',
        board: {
          title: 'Drying notes',
          lines: [
            'Dehydrator at about 135°F: roughly 6–12 hours',
            'Oven, lowest setting, door cracked: check hourly',
            'Rotate trays and weigh a sample tray each hour or two',
            'Done: leathery, bends without snapping, no wet spots',
          ],
        },
      },
      {
        check: {
          ask: 'A ring looks dry on the outside but is damp when torn open. What should you do?',
          replies: ['Jar it; the outside is dry', 'Keep drying until the inside is leathery too', 'Add sugar', 'Freeze it wet'],
          right: 1,
          why: 'The middle must dry too. A damp center in a closed jar can grow mold, so tear a piece open and test the thickest ring.',
        },
      },
      {
        lab: {
          title: 'The batch on the bench',
          at: 0,
          intro: 'Come to the demonstration table. Here is a worked batch like yours: apple slices on a tray, a scale and a record sheet. Follow it through.',
          steps: [
            {
              do: 'Read the start weight',
              see: 'Sliced, dipped and drained, the apples weigh 800 g. Write it on the sheet at 9:00 AM, with the dehydrator at 135°F.',
            },
            {
              do: 'Read the weight at 4 hours',
              see: 'The tray reads 410 g. The rings are limp and sticky, and it is still too wet to jar.',
            },
            {
              do: 'Read the weight at 9 hours',
              ask: 'At 9 hours the batch weighs 150 g and is leathery. What share of the start weight is left?',
              replies: ['About 19%', 'About 50%', 'About 5%'],
              right: 0,
              why: '150 ÷ 800 is about 0.19, close to the one-fifth target. Apples run near 85 percent water, so dried to about 20 percent water they weigh near a fifth of the fresh weight.',
            },
            {
              do: 'Tear open the thickest ring',
              see: 'Leathery all the way through, with no moisture when squeezed. Weight and feel agree, so the batch is done.',
            },
          ],
          record: 'In your own words: which signs told you the batch was done, and which one would you trust most?',
          after: 'Weight gave a number, and feel confirmed it. Use both; either alone can fool you.',
        },
      },
      {
        check: {
          ask: 'Why weigh a sample tray every hour or two instead of trusting the clock?',
          replies: ['Weight shows how much water has left', 'It makes the dryer run faster', 'The scale warms the trays', 'Clocks are always wrong'],
          right: 0,
          why: 'Drying time varies with humidity, thickness and the dryer. The weight shows how much water has really gone, so you can tell when you are near the target.',
        },
      },
      {
        solve: {
          title: 'Your yield',
          prompt: 'Your sliced apples weighed 1,200 g before drying and the dried rings weigh 230 g. What percent of the start weight is left? Round to the nearest whole percent.',
          answer: 19,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Divide the dried weight by the start weight.',
            '230 ÷ 1,200 = 0.192. Convert to a percent.',
          ],
          solution: '230 ÷ 1,200 = 0.192, which is 19.2%, or about 19%.',
          after: 'A little under a fifth. That is on target for rings dried to about 20 percent water, and now you have your own yield number.',
        },
      },
      {
        say: 'Three numbers describe the whole run. Keep them together on your sheet, and the rest of the project falls into place.',
        board: {
          title: 'Your record sheet',
          lines: [
            'Start weight and time on the tray',
            'Weight at each check, and the hour',
            'Final weight, and yield = final ÷ start × 100',
            'Anything unusual: a thick slice, a tray swap',
          ],
        },
      },
      { say: 'When the rings are done, cool them completely before jarring. Warm fruit sweats inside a closed jar, and that moisture is what starts mold.' },
      { say: 'Then condition: pack the rings loosely in a jar, and shake it daily for a few days. If you see drops on the glass, they need more drying.' },
      { say: 'Label the jar with the product, the date and the batch weight. Set the three storage samples up as in your plan, and write down day 0.' },
      {
        explain: {
          ask: 'In your own words: why do you cool the rings and condition them before the final jar?',
          look: ['moisture', 'mold', 'even', 'warm'],
          model: 'Warm fruit gives off moisture, which condenses in a closed jar and can grow mold. Conditioning lets damp and dry pieces even out, and any leftover wet shows up as drops on the glass before it can spoil the batch.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep the record sheet with your batch. In a food plant that sheet is as important as the food.' },
    ],
    recap: [
      'Weigh the sliced apples before drying; that fresh weight is the base for your yield.',
      'A lemon-water dip slows browning, and slices dry best at an even thickness in one layer.',
      'Judge done by weight and by feel: leathery all the way through, no wet spots.',
      'Cool fully, condition in a loose jar, then label and set up the storage samples; keep a record sheet.',
    ],
    words: [
      { term: 'record sheet', means: 'a page where you write what you did, with times and weights' },
      { term: 'drained', means: 'left to let extra liquid run off before the next step' },
      { term: 'start weight', means: 'the weight of the food before processing, used to find yield' },
      { term: 'batch', means: 'one run of a product made together' },
    ],
    homework: {
      deed: 'Project step 2: make your batch of dried apples and keep a record sheet',
      how: '1. Wash hands and tools, then slice firm apples to about 1/4 inch. 2. Dip in lemon water for 2 to 3 minutes, drain, and weigh them. 3. Dry at about 135°F in a dehydrator, or in an oven on its lowest setting with the door propped open and checked often, weighing a sample tray each hour or two. 4. When leathery, cool, weigh, condition in a loose jar for a few days. 5. Set up your three storage samples and keep your record sheet.',
      link: 'https://nchfp.uga.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'food201-15',
    title: 'Project: test it, score it, improve it',
    minutes: 13,
    goals: [
      'Run the storage test and log weights on set days',
      'Score samples blind and read the results fairly',
      'Pick one change that would improve the next batch',
    ],
    steps: [
      {
        say: 'You have a batch and three storage samples. Today is the test: look, weigh, taste blind, and decide. This is where a project turns into evidence.',
        board: {
          title: 'FOOD 201 · Lesson 15: Test it',
          lines: [
            'Check on days 3, 7 and 14, the same way each time',
            'Weigh each sample; look and smell',
            'Taste blind, with codes, by a second person',
            'Compare to the failure rule you wrote first',
          ],
        },
      },
      { say: 'On each test day, do the same steps in the same order. Weigh, look, smell, write down. Change nothing mid-test, or you cannot trust the comparison.' },
      {
        say: 'The weight is the clearest measure. Dried fruit that picks up moisture gets heavier, so weight gain is a direct sign of storage failure.',
        board: {
          title: 'Weight gain',
          lines: [
            'Gain % = (new weight − day 0 weight) ÷ day 0 weight × 100',
            'Example: 100 g on day 0 and 107 g on day 7',
            '7 ÷ 100 × 100 = 7% gain',
            'Your rule: fail above 5% gain',
          ],
        },
      },
      {
        solve: {
          title: 'Weight gain',
          prompt: 'A 60 g sample of rings in the open bowl weighs 64.2 g on day 7. What is the weight gain as a percent of its day 0 weight?',
          answer: 7,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Find the gain in grams first: 64.2 minus 60.',
            'The gain is 4.2 g. Divide by 60 and multiply by 100.',
          ],
          solution: '64.2 − 60 = 4.2 g gained. 4.2 ÷ 60 = 0.07, which is 7%. Over the 5% rule, so the open bowl fails.',
          after: 'Seven percent, a clear failure in the stress case. The control did its job.',
        },
      },
      {
        check: {
          ask: 'The airtight jar sample gained 1% in 14 days and the open bowl gained 9%. What do you conclude?',
          replies: ['The test is broken', 'The jar protects the rings; the open bowl fails', 'Both are equally good', 'The fridge is better'],
          right: 1,
          why: 'A big gap between the jar and the open bowl shows the packaging matters, and that the test can tell a difference. The jar passes your 5% rule, the bowl fails.',
        },
      },
      { say: 'Now the tasting. Your own opinion is biased, because you made the batch and you know which sample is which. A blind test fixes that.' },
      {
        say: 'Ask a friend to set it up: each sample on a plate with a random three-digit code, and the key kept hidden. You score; then the key comes out.',
        board: {
          title: 'A blind tasting at home',
          lines: [
            'A helper writes codes (e.g. 417, 682, 903) on plates',
            'They keep the code key hidden from you',
            'Score each 1–9: look, smell, texture, flavor',
            'Write scores first; reveal the key afterwards',
          ],
        },
      },
      {
        lab: {
          title: 'Score three coded samples',
          at: 2,
          intro: 'Come to the tasting table. Three plates of dried apple rings with random codes, and a score sheet. The key stays hidden until you finish.',
          steps: [
            {
              do: 'Score code 417',
              see: 'Pale, leathery, sweet-tart with a clean apple smell. You score it an 8 of 9.',
            },
            {
              do: 'Score code 682',
              see: 'Slightly darker and a little tacky with a mild flat flavor. You score it a 6.',
            },
            {
              do: 'Score code 903',
              ask: 'Code 903 is sticky, limp and smells faintly musty. What do you score it?',
              replies: ['A 3, and flag it as failing', 'A 7, it is probably fine', 'Skip it'],
              right: 0,
              why: 'Sticky, limp and musty means moisture got in. Score it honestly low and flag it, but do not taste anything that might be moldy.',
            },
            {
              do: 'Reveal the key',
              see: '417 was the airtight jar, 682 the fridge bag, 903 the open bowl. Your scores line up with your weights, which is a good sign the test works.',
            },
          ],
          record: 'In your own words: which sample won, and which number backed the taste?',
          after: 'Taste and weight agreed. When two measures agree, you can trust the result.',
        },
      },
      { say: 'Why use a second person? Because even a fair taster sees what he expects. Codes remove the expectation, and that is why companies use them.' },
      { say: 'Be fair when you read the result. If your friend preferred the fridge bag but the jar passed your rule, report both. Do not hide anything.' },
      { say: 'Safety first at the table. Taste only samples that look and smell fine. If a sample is moldy or musty, score its look and smell and skip the taste.' },
      { say: 'A small test cannot prove a lot. Two weeks with one batch is a good start, and you should say plainly that it is one batch and one kitchen.' },
      {
        say: 'Now improve something. Pick one change, test it later, and write down why. Changing everything at once teaches you nothing.',
        board: {
          title: 'Choose one improvement',
          lines: [
            'Dry a little longer for a lower starting water level',
            'Slice thinner for faster, even drying',
            'Add an oxygen-limiting pack or a smaller jar',
            'Change one thing, keep the rest the same',
          ],
        },
      },
      {
        check: {
          ask: 'The jar sample passes, but the rings are slightly tacky at day 14. What is the best single change for next time?',
          replies: ['Dry longer before jarring', 'Add sugar', 'Use a bigger bowl', 'Skip conditioning'],
          right: 0,
          why: 'Tackiness shows a bit more water than ideal. Drying longer lowers the starting moisture. One change, then compare to this batch.',
        },
      },
      {
        note: {
          prompt: 'Write your result in three lines: what you measured, what you found, and the one change you would try next.',
          example: 'Jar gained 1%, bowl 9%. Jar won the blind taste. Next: dry two hours longer.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your table of weights, scores and notes. In the last lesson it becomes the heart of your spec sheet.' },
      { say: 'You tested, scored and decided from your own numbers. That is the method every product on a shelf went through.' },
    ],
    recap: [
      'Test on set days the same way each time: weigh, look, smell and write it down.',
      'Weight gain percent = gain ÷ day 0 weight × 100, and the control should fail while the real pack passes.',
      'Taste blind with random codes set up by a helper, and score before the key is revealed.',
      'Report results fairly, say it was one batch, and pick one change to test next.',
    ],
    words: [
      { term: 'blind tasting', means: 'tasting samples labeled only with random codes so the label cannot sway the score' },
      { term: 'weight gain', means: 'how much heavier a dried food got, a sign it took in moisture' },
      { term: 'stress case', means: 'a condition set up to push a product toward failure' },
      { term: 'tacky', means: 'slightly sticky, a sign of extra moisture' },
    ],
    homework: {
      deed: 'Project step 3: run the storage test, taste blind and write your results',
      how: '1. On days 3, 7 and 14 weigh each of your three samples and note how they look and smell. 2. Calculate the weight gain percent for each. 3. Ask a friend to code three plates and keep the key hidden, then score each 1 to 9 for look, smell, texture and flavor before they reveal it. Do not taste anything moldy or musty. 4. Put it all in a small table. 5. Write the one change you would try next.',
      link: 'https://www.fsis.usda.gov/food-safety',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'food201-16',
    title: 'Project: finish the spec sheet and show your work',
    minutes: 12,
    goals: [
      'Assemble a one-page spec sheet and a label for your product',
      'Describe the project on a résumé and in an interview',
      'Name the next steps for learning food science',
    ],
    steps: [
      {
        say: 'You have made a product, tested it and scored it blind. Now you finish it. A project is not done until someone else can read it.',
        board: {
          title: 'FOOD 201 · Lesson 16: Finish and show it',
          lines: [
            'A one-page spec sheet',
            'A label that follows the rules',
            'A line for your résumé or portfolio',
            'A 30-second story for an interview',
          ],
        },
      },
      { say: 'A spec sheet is how a food business describes a product to buyers, inspectors and its own factory. Yours should fit on one page.' },
      {
        say: 'Here are the sections. You already did the work for each one, so this is mostly putting your records in order.',
        board: {
          title: 'Spec sheet, one page',
          lines: [
            'Product name and what it is; the ingredients',
            'The process in numbered steps with the safety points',
            'Targets and results: water, yield, weight gain, scores',
            'Storage test: the three cases and what happened',
            'Shelf life you would claim, and why',
          ],
        },
      },
      { say: 'The shelf life you claim should be less than what you tested. If the jar passed at 14 days, say "tested to 14 days" and do not promise a year.' },
      { say: 'Be honest about the limits. One batch, one kitchen and one friend\'s scores are a start. Saying so makes your work more believable, not less.' },
      {
        say: 'Now the label. Use Unit 3: name, net weight, ingredients, allergens. Apples are no major allergen, but the lemon juice is listed.',
        board: {
          title: 'Your label',
          lines: [
            'Dried apple rings',
            'Net weight: weigh the jar contents, in oz and g',
            'Ingredients: apples, lemon juice',
            'Made on: date, and "best within: 14 days tested"',
            'Your name and town',
          ],
        },
      },
      { say: 'This label is practice for a jar you keep or share. Selling needs your state\'s rules from Unit 3.' },
      {
        check: {
          ask: 'Your best jar passed a 14-day test. What shelf life should the spec sheet claim?',
          replies: ['One year, since it is dried', 'Tested to 14 days, with a note that longer tests are needed', 'Forever', 'Two days to be safe'],
          right: 1,
          why: 'Claim only what you have shown. Say it was tested to 14 days. If you want a longer claim, run a longer test.',
        },
      },
      {
        check: {
          ask: 'Your open-bowl control did not change at all in 14 days. What does that mean for your test?',
          replies: ['The test worked perfectly', 'The test could not show a difference, so it proves little', 'The bowl is the best pack', 'Nothing; controls never matter'],
          right: 1,
          why: 'A control should fail on purpose. If it did not change, the conditions were too mild to test anything, so run it again with a harsher case.',
        },
      },
      {
        lab: {
          title: 'Read a finished spec sheet',
          at: 0,
          intro: 'Come to the demonstration table. A student left a finished spec sheet here. Read it like an inspector and find what is missing.',
          steps: [
            {
              do: 'Read the product section',
              see: 'It names the product and the ingredients, and lists a target of about 20 percent water and about a fifth of the fresh weight.',
            },
            {
              do: 'Read the results section',
              see: 'Jar gain 1%, fridge bag gain 2%, open bowl gain 9% at day 14. Blind scores 8, 6 and 3.',
            },
            {
              do: 'Read the claims section',
              ask: 'The sheet claims "keeps one year". Its test ran 14 days. What do you flag?',
              replies: ['Nothing, dried food keeps', 'The claim is longer than the evidence', 'The font'],
              right: 1,
              why: 'A claim must match the test behind it. A 14 day test supports a 14 day claim, or an estimate clearly labeled as one.',
            },
            {
              do: 'Check the limits note',
              see: 'It says: one batch, one kitchen, three tasters. Honest limits make the rest of the sheet easier to believe.',
            },
          ],
          record: 'In your own words: what is the first thing you would fix on this sheet?',
          after: 'An inspector reads claims against evidence. Yours should survive that read.',
        },
      },
      { say: 'Now how to show it. In a portfolio, put the spec sheet, a photo of the jar and your results table together. Hiring managers like real documents.' },
      {
        say: 'On a résumé, use one or two lines that start with a verb, name the method and give a number. Real numbers beat adjectives.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: Made dried fruit at home',
            'Better: Developed and tested a dried-apple product,',
            'measuring yield (19%) and moisture gain over 14 days;',
            'scored samples in a blind tasting (n = 3)',
            'Use only numbers you really measured',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one to three résumé lines about your project. Start each with a verb, name what you measured, and use at least one real number from your results.',
          starter: '',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Mentions the product', uses: '\\b(apple|dried)', flags: 'i' },
            { name: 'Uses a number', uses: '\\d', flags: 'i' },
            { name: 'Names a method such as test or blind', uses: '\\b(test|tested|blind|measured|scored)', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Developed, Tested or Measured, then name the dried apple product.',
            'Add a number you measured, such as the yield percent or the weight gain, and the days of testing.',
          ],
          solution: 'Developed and tested a dried-apple product, measuring a 19% yield and moisture gain of 1% in an airtight jar versus 9% in an open bowl over 14 days. Scored coded samples in a blind tasting and wrote a one-page spec sheet and label.',
          review: 'Does it start with a verb, name the method, and use real numbers from the project without overstating?',
          after: 'Specific, numbered and honest. A hiring manager can ask about every part of that line.',
        },
      },
      { say: 'For an interview, practice a 30-second story: the question, what you did, what you found, what you would change. Say what went wrong.' },
      {
        explain: {
          ask: 'In your own words: tell your project in four sentences, as you would to an interviewer.',
          look: ['tested', 'found', 'changed', 'measured'],
          model: 'I made dried apple rings and wanted to know how packaging affects shelf life. I stored the same batch three ways, weighed them over 14 days and tasted them blind. The jar gained 1 percent in weight and the open bowl 9, and the jar won the tasting. Next time I would dry longer to cut the tackiness.',
        },
      },
      { say: 'Where next? FOOD 202 covers the chemistry behind what you saw. FOOD 301 covers safety systems, and FOOD 302 covers product development.' },
      { say: 'To work in food, look at quality technician and food technologist roles. In the U.S., the FSPCA Preventive Controls course is a common credential.' },
      { pause: PAUSE },
      { say: 'You started this course asking why food goes bad. You can now stop it, measure it and show others. Well done.' },
    ],
    recap: [
      'A spec sheet puts the product, the process, the targets, the results and the claimed shelf life on one page.',
      'Claim only what your test supports: tested to 14 days means a 14 day claim, with honest limits stated.',
      'A résumé line starts with a verb, names the method and uses real numbers; a portfolio shows the real documents.',
      'FOOD 202, 301 and 302 are the next steps, and a Preventive Controls course is a common credential in the U.S.',
    ],
    words: [
      { term: 'spec sheet', means: 'a one-page description of a product, its process, targets and test results' },
      { term: 'shelf-life claim', means: 'the time a maker says a product will stay good, backed by testing' },
      { term: 'portfolio', means: 'a set of real work samples you can show' },
      { term: 'credential', means: 'a certificate or course that shows you have trained in a skill' },
    ],
    homework: {
      deed: 'Project step 4: finish your spec sheet, label and résumé line, and show someone',
      how: '1. Put your product, process, results table and shelf life claim on one page. 2. Make a label for the jar with name, net weight, ingredients, date and your name. 3. Write one to three résumé lines using your real numbers. 4. Take a photo of the jar and attach it. 5. Tell the project in 30 seconds to a friend or family member and ask what was unclear. Keep the page and the photo as your portfolio piece.',
      link: 'https://www.fda.gov/food/guidance-regulation-food-and-dietary-supplements/food-safety-modernization-act-fsma',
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
  {
    ask: 'A rice dish has pH 6.5 and water activity 0.99. Under a first screen for foods that need time and temperature control, how is it classed?',
    replies: ['Shelf-stable, since it is cooked', 'Needs time and temperature control', 'Safe because its aw is high', 'Safe if it smells fine'],
    right: 1,
    why: 'A pH above 4.6 with high water activity passes the screen as a TCS food. Cooking does not make it safe to leave out, and smell is not a safety test.',
  },
  {
    ask: 'A pot of soup is at 135°F at 2:00 PM. By what time should it be at 70°F or below?',
    replies: ['4:00 PM', '3:00 PM', '6:00 PM', '2:30 PM'],
    right: 0,
    why: 'The first cooling limit is two hours from 135°F to 70°F, so 4:00 PM. Then four more hours to reach 41°F.',
  },
  {
    ask: 'A canner runs 10°C cooler than the recipe assumes, which is one z-value. What happens to the time needed for the same kill?',
    replies: ['It halves', 'It stays the same', 'It becomes about ten times longer', 'It doubles'],
    right: 2,
    why: 'One z-value cooler multiplies the D-value, and so the time, by ten. A canner below temperature badly underprocesses a batch.',
  },
  {
    ask: 'You dry 3,000 g of berries that are 90% water until they are 10% water. About how heavy are the dried berries?',
    replies: ['300 g', '1,000 g', '2,700 g', '333 g'],
    right: 3,
    why: 'Solids are 10% of 3,000, which is 300 g. In the dried food they are 90% of the weight, so 300 ÷ 0.90 is about 333 g.',
  },
  {
    ask: 'You are salting 1,200 g of cabbage at 2.5% of its weight for sauerkraut. How much salt do you weigh out?',
    replies: ['3 g', '30 g', '300 g', '12 g'],
    right: 1,
    why: '2.5% is 0.025, and 1,200 × 0.025 is 30 g. Weighing salt beats using cups, which vary with the grind.',
  },
  {
    ask: 'A friend wants to sell home-canned green beans at a farmers market. What is the best advice?',
    replies: ['Fine if the lids sealed', 'Fine if she adds salt', 'Low-acid canned foods are almost never allowed; check state rules', 'Fine with a handwritten label'],
    right: 2,
    why: 'Green beans are low-acid and carry botulism risk if underprocessed. Most cottage food laws exclude them, and rules differ by state.',
  },
  {
    ask: 'A pasteurizer log shows 158°F against a limit of 161°F. What is the right first action?',
    replies: ['Hold the affected milk and report it', 'Ship it, since it is close', 'Retake the reading later and replace the first', 'Taste it and decide'],
    right: 0,
    why: 'Product made during a missed limit is held until evaluated. You never erase readings, and tasting cannot show safety.',
  },
  {
    ask: 'Bars last 5 weeks at 35°C. Assuming Q10 = 2, about how long might they last at 25°C?',
    replies: ['2.5 weeks', '5 weeks', '7 weeks', '10 weeks'],
    right: 3,
    why: '25°C is 10°C cooler, one Q10 step, so reactions run half as fast and the life doubles to about 10 weeks. It is an estimate to confirm.',
  },
  {
    ask: 'A cold delivery of chicken reads 46°F inside the package against a 41°F standard. What do you do?',
    replies: ['Accept it and cook it first', 'Reject it and record the reading', 'Accept it if it smells fine', 'Accept half the pallet'],
    right: 1,
    why: 'The reading is above the limit, and you cannot know how long it spent in the danger zone. Reject it, write down the temperature and tell the supplier.',
  },
  {
    ask: 'Your jar of dried apples shows drops of moisture on the glass after two days of conditioning. What is the best step?',
    replies: ['Seal it tighter and store it', 'Add a little sugar', 'Return the rings to the dryer for more drying', 'Move it to a warm window'],
    right: 2,
    why: 'Moisture on the glass means the rings still hold water. Dry them more, cool them and condition again, or mold can start in the closed jar.',
  },
];
