// NUTR 101 — Nutrition. Professor Ingrid Halvorsen, the Word Room in the Hall of
// Anatomy at Heartsease (stations: the demonstration table, the word wall; Dev
// the first-year student). Macronutrients and energy; vitamins, minerals and
// hydration; needs across the life span; diet, disease and reading labels and
// claims. Introductory level; U.S. figures (Dietary Guidelines, DRIs, FDA label
// rules). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nutr101-1',
    title: 'Macronutrients and energy',
    minutes: 13,
    goals: [
      'Say what carbohydrate, protein and fat each do for the body',
      'Convert grams of each into calories',
      'Use the recommended ranges to check a day of eating',
    ],
    steps: [
      {
        say: 'Welcome to NUTR 101. I’m Professor Halvorsen. Every patient you care for eats, and food shapes their health. Let’s start with what food is made of.',
        board: {
          title: 'NUTR 101 · Lesson 1: Macronutrients and Energy',
          lines: [
            'Carbohydrate, protein, fat: the macronutrients',
            'Energy: calories per gram',
            'What each one does',
            'Recommended ranges',
          ],
        },
      },
      { say: 'Food gives you two things: energy to run on, and raw material to build and repair with. Different nutrients do different jobs.' },
      { say: 'Macronutrients are the ones you need in large amounts, measured in grams. Macro means large. The three are carbohydrate, protein and fat.' },
      {
        say: 'Energy is measured in calories. On a food label “calories” means kilocalories, kcal. The body gets different amounts from each nutrient.',
        board: {
          title: 'Energy per gram',
          lines: [
            'Carbohydrate: 4 kcal per gram',
            'Protein: 4 kcal per gram',
            'Fat: 9 kcal per gram',
            'Alcohol: 7 kcal per gram (not a nutrient, but it counts)',
          ],
        },
      },
      { say: 'Fat is more than twice as dense in energy as the others. That is why a spoonful of oil carries so many calories.' },
      {
        check: {
          ask: 'Two foods weigh the same. One is mostly fat; one is mostly carbohydrate. Which has more calories?',
          replies: ['The carbohydrate food', 'The fat food', 'They are equal because the weight is equal', 'It depends on the color'],
          right: 1,
          why: 'Fat gives 9 kcal per gram; carbohydrate gives 4. At equal weight the fatty food has more than twice the calories.',
        },
      },
      {
        solve: {
          title: 'Calories in a snack',
          prompt: 'A snack bar has 30 g carbohydrate, 10 g protein and 12 g fat. Using 4, 4 and 9 kcal per gram, how many calories is that?',
          answer: 268,
          unit: 'kcal',
          hints: [
            'Multiply each nutrient’s grams by its calories per gram, then add.',
            'Carbohydrate 30 × 4 = 120. Protein 10 × 4 = 40.',
            'Fat 12 × 9 = 108. Now add 120 + 40 + 108.',
          ],
          solution: 'Carbohydrate: 30 × 4 = 120 kcal. Protein: 10 × 4 = 40 kcal. Fat: 12 × 9 = 108 kcal. Total 120 + 40 + 108 = 268 kcal.',
          after: 'Labels are rounded, so a real bar may print 270. You just did the same math the manufacturer did.',
        },
      },
      {
        say: 'Now jobs. Carbohydrate is the body’s main fuel. The brain runs mostly on glucose, the simple sugar that carbohydrates break down into.',
        board: {
          title: 'What each macronutrient does',
          lines: [
            'Carbohydrate: main fuel; fiber helps digestion',
            'Protein: builds and repairs tissue, enzymes, antibodies',
            'Fat: stored energy, cell membranes, absorbs vitamins A, D, E, K',
            'Fiber: a carbohydrate we cannot digest; helps bowels and heart',
          ],
        },
      },
      { say: 'Protein is built of amino acids. Nine of them are essential: the body cannot make them, so food must supply them. Animal foods and soy have all nine.' },
      { say: 'Beans, grains and nuts each lack some. Eaten across a day, they add up. You do not need to combine them at every meal.' },
      { say: 'Some fats are essential too. Linoleic and alpha-linolenic acids cannot be made, so food must supply them: walnuts, flaxseed and vegetable oils.' },
      {
        check: {
          ask: 'Which choice supplies all nine essential amino acids in a single food?',
          replies: ['Plain white rice', 'Eggs', 'Apple slices', 'Olive oil'],
          right: 1,
          why: 'Eggs, like meat, fish, dairy and soy, are complete proteins. Rice and fruit lack some essential amino acids, and olive oil has no protein.',
        },
      },
      {
        say: 'How much of each should you eat? There are ranges, called the Acceptable Macronutrient Distribution Ranges, for the share of daily calories from each.',
        board: {
          title: 'Ranges for adults (share of calories)',
          lines: [
            'Carbohydrate: 45–65%',
            'Fat: 20–35%',
            'Protein: 10–35%',
            'Protein RDA: 0.8 g per kg of body weight a day',
            'Example: 70 kg × 0.8 = 56 g protein',
          ],
        },
      },
      { say: 'Notice the wide ranges. There is no single right split. Many eating patterns are healthy if the foods inside them are sound.' },
      {
        lab: {
          title: 'The plate, in grams',
          at: 0,
          intro: 'Come to the demonstration table. Dev has set out a plate of food models with the label of each beside it. Let’s total a lunch.',
          steps: [
            {
              do: 'Read the sandwich label',
              see: 'Two slices of bread, turkey and cheese: 42 g carbohydrate, 22 g protein, 14 g fat. You write the three numbers on the pad.',
            },
            {
              do: 'Count its calories',
              ask: '42 g carbohydrate, 22 g protein, 14 g fat. How many calories is that?',
              replies: ['About 380', 'About 80', 'About 3,200'],
              right: 0,
              why: '42 × 4 = 168; 22 × 4 = 88; 14 × 9 = 126. Total 382 kcal, about 380.',
            },
            {
              do: 'Find the share from fat',
              ask: 'Fat gave 126 of the 382 calories. About what share of the sandwich’s energy is fat?',
              replies: ['14%', '33%', '66%'],
              right: 1,
              why: '126 ÷ 382 is about 0.33, so one third. The grams of fat are small, but each gram carries 9 calories.',
            },
            {
              do: 'Check against the range',
              see: 'The accepted range for fat is 20 to 35 percent of daily calories. A third sits at the top of that range for this meal, which is fine; the whole day is what counts.',
            },
          ],
          record: 'In your own words: why do the grams of fat on a label look small next to carbohydrate?',
          after: 'Grams and calories tell different stories. Learn to move between them quickly.',
        },
      },
      {
        solve: {
          title: 'Carbohydrate in grams',
          prompt: 'A 2,000 kcal day with 55% of calories from carbohydrate. How many grams of carbohydrate is that? (4 kcal per gram)',
          answer: 275,
          unit: 'grams',
          hints: [
            'First find the calories from carbohydrate: 55% of 2,000.',
            '0.55 × 2,000 = 1,100 kcal.',
            'Divide by 4 kcal per gram: 1,100 ÷ 4.',
          ],
          solution: 'Calories from carbohydrate = 0.55 × 2,000 = 1,100 kcal. Grams = 1,100 ÷ 4 = 275 g.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “Fat makes you fat, so I’ll cut it all out.” In your own words, what do fats do, and what would you say to them?',
          look: ['energy', 'vitamins', 'essential', 'dense'],
          model: 'Fat is the densest source of calories, so too much adds up. But we need some: it carries vitamins A, D, E and K and supplies essential fatty acids. The type and amount matter more than none at all.',
        },
      },
      { say: 'Next time: the micronutrients, which you need in tiny amounts but cannot do without.' },
    ],
    recap: [
      'Carbohydrate and protein give 4 kcal per gram, fat 9, alcohol 7.',
      'Carbohydrate is the main fuel, protein builds and repairs, fat stores energy and carries vitamins A, D, E and K.',
      'Nine amino acids and two fatty acids are essential: food must supply them.',
      'For adults: carbohydrate 45–65%, fat 20–35%, protein 10–35% of calories; protein RDA 0.8 g per kg.',
    ],
    words: [
      { term: 'macronutrient', means: 'a nutrient needed in large amounts: carbohydrate, protein or fat' },
      { term: 'kilocalorie', means: 'the unit of food energy, written “calories” on labels' },
      { term: 'glucose', means: 'the simple sugar the body’s cells use for fuel' },
      { term: 'fiber', means: 'carbohydrate the body cannot digest' },
      { term: 'amino acid', means: 'a building block of protein; nine are essential' },
      { term: 'essential', means: 'a nutrient the body cannot make, so it must come from food' },
      { term: 'AMDR', means: 'Acceptable Macronutrient Distribution Range: the healthy share of calories from each macronutrient' },
    ],
    homework: {
      deed: 'Work out the macronutrient split of one real meal',
      how: 'Pick one meal you ate today. From the labels or a free database such as USDA FoodData Central, write the grams of carbohydrate, protein and fat. Convert to calories with 4, 4 and 9, and find each share. About fifteen minutes.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nutr101-2',
    title: 'Vitamins, minerals and hydration',
    minutes: 13,
    goals: [
      'Tell fat-soluble from water-soluble vitamins and name key sources',
      'Match a missing nutrient to the problem it causes',
      'Explain why sodium and fluids matter, and how to check hydration',
    ],
    steps: [
      {
        say: 'Last time: nutrients you need in grams. Today: those you need in milligrams or less. They give no energy, but without them the body breaks down.',
        board: {
          title: 'NUTR 101 · Lesson 2: Micronutrients and Water',
          lines: [
            'Vitamins: fat-soluble and water-soluble',
            'Minerals: calcium, iron, sodium, potassium, iodine',
            'What a shortage looks like',
            'Water and hydration',
          ],
        },
      },
      { say: 'Vitamins are organic compounds the body needs in small amounts. There are thirteen. Minerals are elements, like calcium and iron.' },
      {
        say: 'Vitamins split into two groups by what dissolves them. This matters, because it decides how the body stores them.',
        board: {
          title: 'Two kinds of vitamin',
          lines: [
            'Fat-soluble: A, D, E, K — stored in body fat and the liver',
            'Water-soluble: C and the B vitamins — mostly not stored',
            'Fat-soluble ones can build up: too much is harmful',
            'Water-soluble ones need steady intake from food',
          ],
        },
      },
      { say: 'Stored does not mean safe in any amount. High doses of vitamin A can damage the liver and cause birth defects in pregnancy.' },
      {
        check: {
          ask: 'Why are very high doses of vitamin A a bigger worry than very high doses of vitamin C?',
          replies: ['Vitamin A is water-soluble', 'Vitamin A is fat-soluble, so excess is stored and can build up', 'Vitamin C is never absorbed', 'Vitamin A has no function'],
          right: 1,
          why: 'Fat-soluble vitamins are stored in the liver and fat tissue. Excess of a water-soluble vitamin is mostly passed out in urine.',
        },
      },
      {
        say: 'A shortage of one nutrient causes a recognizable problem. These classic ones are worth knowing by heart.',
        board: {
          title: 'Shortage → what happens',
          lines: [
            'Vitamin C → scurvy (bleeding gums, poor healing)',
            'Vitamin D → rickets in children, soft bones in adults',
            'Vitamin A → night blindness',
            'Iron → anemia; B12 or folate → another kind of anemia',
            'Iodine → goiter, an enlarged thyroid',
          ],
        },
      },
      { say: 'Iron comes in two forms. Heme iron, in meat and fish, absorbs well. Non-heme iron, in beans and spinach, absorbs less, but vitamin C helps.' },
      { say: 'B12 is found only in animal foods and in fortified foods. Someone eating no animal products needs a fortified source or a supplement.' },
      { say: 'Calcium builds bone and helps muscles and nerves work. Dairy, fortified plant milks and leafy greens supply it. Vitamin D helps you absorb it.' },
      { say: 'Potassium is the partner of sodium. It helps lower blood pressure. Bananas, potatoes, beans, yogurt and many vegetables are good sources.' },
      {
        lab: {
          title: 'Which nutrient is missing?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has four patient cards, each describing a diet and a problem. Name the missing nutrient for each.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'A sailor on a long voyage with no fresh fruit or vegetables has bleeding gums and old wounds that will not heal. Which vitamin is lacking?',
              replies: ['Vitamin D', 'Vitamin C', 'Vitamin A'],
              right: 1,
              why: 'Scurvy is vitamin C deficiency. It is needed to make collagen, which holds skin and gums together. It is why sailors once carried citrus.',
            },
            {
              do: 'Read the second card',
              ask: 'A woman eating no meat, pale and tired, has low red cells. What should you check first for?',
              replies: ['Iron (and B12)', 'Vitamin A', 'Sodium'],
              right: 0,
              why: 'Anemia in someone who eats no meat points to low iron, and B12 too if she eats no animal products. A blood test settles which.',
            },
            {
              do: 'Read the third card',
              see: 'A child raised indoors, with no vitamin D source, has bowed legs and soft bones. This is rickets, from a shortage of vitamin D (and sometimes calcium).',
            },
            {
              do: 'Read the fourth card',
              ask: 'In regions far from the sea with iodine-poor soil, people develop swollen necks. What is added to table salt in the U.S. to prevent this?',
              replies: ['Iodine', 'Iron', 'Vitamin C'],
              right: 0,
              why: 'Iodine makes thyroid hormone. Iodized salt prevents goiter. Many table salts sold in the U.S. are iodized.',
            },
          ],
          record: 'In your own words: why is “eat a variety of foods” a better rule than relying on one nutrient?',
          after: 'Each of those shortages is rare in the U.S. because of food variety and fortified foods. Notice that rare is not never.',
        },
      },
      {
        say: 'Now sodium and water. Sodium balances fluid and lets nerves and muscles fire. Most Americans eat too much, mainly from packaged and restaurant food.',
        board: {
          title: 'Sodium and water',
          lines: [
            'Adults: stay under 2,300 mg sodium a day (Dietary Guidelines)',
            'Most sodium comes from processed and restaurant food',
            'Water: about 50–60% of an adult’s body weight',
            'Thirst and urine color: simple hydration checks',
            'Dark urine and little of it: drink more',
          ],
        },
      },
      {
        solve: {
          title: 'The can of soup',
          prompt: 'A can of soup lists 480 mg sodium per serving and 2.5 servings per can. If you eat the whole can, how many mg of sodium is that?',
          answer: 1200,
          unit: 'mg',
          hints: [
            'Whole can = servings per can × sodium per serving.',
            '480 × 2.5.',
            '480 × 2 = 960, plus half of 480, which is 240.',
          ],
          solution: '480 mg × 2.5 servings = 1,200 mg. Against the 2,300 mg limit, one can is more than half the day’s sodium.',
          after: 'Labels are for one serving, but people eat the container. Always multiply.',
        },
      },
      { say: 'Water is not a luxury. Total fluid needs, from drinks and food, are about 2.7 liters a day for women and 3.7 for men, and more in heat or exercise.' },
      { say: 'Do not wait for strong thirst. Check your urine: pale yellow is a good sign. Very dark means drink more, unless a clinician has limited your fluids.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A runner finishes a hot race, feels dizzy and has dark, scant urine. What does this most suggest?',
          replies: ['Overhydration', 'Dehydration, so fluids are needed', 'Too much calcium', 'Vitamin D shortage'],
          right: 1,
          why: 'Dark, small amounts of urine and dizziness after heavy sweating point to fluid loss. Pale yellow urine is the usual sign of good hydration.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why can taking big doses of supplements be riskier than eating a varied diet?',
          look: ['fat-soluble', 'toxic', 'food', 'store'],
          model: 'Food gives nutrients in small, balanced amounts. Supplements can reach doses that build up, especially fat-soluble vitamins like A, and can cause harm. Needs are best met from food unless a clinician advises otherwise.',
        },
      },
      { say: 'Next time: how needs change as a person goes from a baby to an older adult.' },
    ],
    recap: [
      'Vitamins A, D, E and K are fat-soluble and can build up; C and the B vitamins are water-soluble.',
      'Classic shortages: C scurvy, D rickets, A night blindness, iron or B12 anemia, iodine goiter.',
      'Heme iron absorbs better than non-heme; B12 comes only from animal and fortified foods.',
      'Keep sodium under 2,300 mg a day; pale yellow urine is a simple sign of good hydration.',
    ],
    words: [
      { term: 'micronutrient', means: 'a nutrient needed in small amounts, such as a vitamin or mineral' },
      { term: 'fat-soluble', means: 'dissolving in fat; vitamins A, D, E and K, which the body stores' },
      { term: 'water-soluble', means: 'dissolving in water; vitamin C and the B vitamins' },
      { term: 'deficiency', means: 'too little of a nutrient to meet the body’s needs' },
      { term: 'anemia', means: 'too few red blood cells or too little hemoglobin' },
      { term: 'fortified', means: 'having a nutrient added to a food, like iodine in salt' },
      { term: 'sodium', means: 'the mineral in salt that regulates fluid balance and nerve function' },
      { term: 'dehydration', means: 'too little water in the body' },
    ],
    homework: {
      deed: 'Check the sodium in three foods you eat',
      how: 'Pick three packaged foods from your kitchen. Write the sodium per serving, the servings per container and the amount if you ate it all. Compare each with 2,300 mg. About ten minutes.',
      link: 'https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nutr101-3',
    title: 'Nutrition across the life span',
    minutes: 13,
    goals: [
      'Say how nutrition needs change from infancy to older age',
      'Name the key nutrients to watch in pregnancy and in later life',
      'Plan a simple calcium day for a teenager',
    ],
    steps: [
      {
        say: 'Welcome back. A baby, a teenager, a pregnant woman and an eighty-year-old do not need the same plate. Let’s walk through a life.',
        board: {
          title: 'NUTR 101 · Lesson 3: Across the Life Span',
          lines: [
            'Infants: milk first, solids around 6 months',
            'Children and teens: growth and bone',
            'Pregnancy: folate and a little extra energy',
            'Older adults: fewer calories, same nutrients',
          ],
        },
      },
      { say: 'Infants grow faster than at any later time. The American Academy of Pediatrics advises breast milk, or formula, as the only food for about six months.' },
      { say: 'Around six months, when a baby can sit and show interest, solid foods begin. Iron-rich foods come first, since stores from birth run low.' },
      {
        say: 'A few infant rules are firm, because they prevent real harm.',
        board: {
          title: 'Infant safety rules',
          lines: [
            'No honey before 12 months: it can cause infant botulism',
            'No cow’s milk as the main drink before 12 months',
            'Breastfed babies get vitamin D drops (400 IU a day)',
            'Cut foods small; avoid whole nuts, hard raw chunks',
          ],
        },
      },
      {
        check: {
          ask: 'A parent wants to sweeten a 9-month-old’s cereal with a little honey. What do you tell them?',
          replies: ['Fine, honey is natural', 'No, wait until after the first birthday because of botulism', 'Only if it is raw honey', 'Only a teaspoon'],
          right: 1,
          why: 'Honey can carry spores that cause infant botulism in babies under 12 months. Natural and raw honey carry the same risk.',
        },
      },
      { say: 'Children eat small amounts, so each bite should count. They need growth foods: protein, calcium, iron, and plenty of fruit and vegetables.' },
      { say: 'In the teen years growth speeds up again, and bone is laid down fast. Most people reach their peak bone mass by their late twenties.' },
      {
        say: 'That is why teens need the most calcium of any age. Calcium missed now can be hard to make up later.',
        board: {
          title: 'Calcium needs (RDA)',
          lines: [
            'Ages 9–18: 1,300 mg a day',
            'Adults 19–50: 1,000 mg',
            'Women 51 and over, and men 71 and over: 1,200 mg',
            'A cup of milk: about 300 mg',
          ],
        },
      },
      {
        solve: {
          title: 'A teenager’s calcium',
          prompt: 'A 14-year-old needs 1,300 mg of calcium a day. Food other than milk gives her 400 mg. If a cup of milk has 300 mg, how many cups must she drink to reach her goal?',
          answer: 3,
          unit: 'cups',
          hints: [
            'First find how much calcium she still needs.',
            '1,300 − 400 = 900 mg.',
            '900 ÷ 300.',
          ],
          solution: 'She needs 1,300 − 400 = 900 mg more. Each cup gives 300 mg, so 900 ÷ 300 = 3 cups. Fortified soy milk, yogurt and cheese count too.',
        },
      },
      {
        say: 'Pregnancy raises some needs a lot and others only a little. Energy needs rise only slightly, and not at all in the first trimester.',
        board: {
          title: 'Pregnancy',
          lines: [
            'Extra calories: none in trimester 1, about 340 in 2, 450 in 3',
            'Folate: 400 mcg folic acid daily before and early in pregnancy',
            'Iron and protein needs rise',
            'No alcohol. Avoid high-mercury fish. Follow food-safety rules',
          ],
        },
      },
      { say: 'Folate matters most in the first weeks, often before a woman knows she is pregnant. It lowers the risk of neural tube defects, like spina bifida.' },
      { say: 'That is why guidance says anyone who could become pregnant should take 400 micrograms of folic acid every day, in a supplement or fortified foods.' },
      {
        lab: {
          title: 'Three plates, three ages',
          at: 0,
          intro: 'Come to the demonstration table. Dev has laid out three plates of food models. Say who each plate is built for.',
          steps: [
            {
              do: 'Look at plate one',
              see: 'Small pieces of soft cooked carrot, iron-fortified cereal, mashed beans, a spoon of yogurt. No honey, no whole nuts.',
            },
            {
              do: 'Name the age',
              ask: 'Who is plate one for?',
              replies: ['A 7-month-old', 'A 15-year-old', 'An 80-year-old'],
              right: 0,
              why: 'Soft pieces, iron-fortified cereal and no honey or whole nuts: this is a baby just starting solids.',
            },
            {
              do: 'Look at plate two',
              see: 'Fortified milk, a yogurt, cheese, a salad with leafy greens and a small portion of lean meat. About 1,300 mg of calcium across the day.',
            },
            {
              do: 'Name the age',
              ask: 'Who is plate two for?',
              replies: ['A teenager building bone', 'An infant under 6 months', 'A man over 71 only'],
              right: 0,
              why: 'The calcium target of 1,300 mg a day belongs to ages 9 through 18, when bone mass is built up.',
            },
            {
              do: 'Look at plate three',
              ask: 'A smaller portion, but rich in protein and B12 and fortified with vitamin D. Who needs a plate like this?',
              replies: ['A healthy toddler', 'An older adult eating less overall', 'A pregnant woman in week 4'],
              right: 1,
              why: 'Older adults often eat less but need as much protein, B12 and vitamin D. They need nutrient-dense food: much nutrition per calorie.',
            },
          ],
          record: 'In your own words: why do older adults need “nutrient-dense” food?',
          after: 'Same nutrients, different shapes of plate. That is the heart of life-stage nutrition.',
        },
      },
      {
        say: 'Older adults need fewer calories, because muscle mass and activity decline. But their need for most nutrients does not fall, and some rise.',
        board: {
          title: 'Older adults',
          lines: [
            'Calories fall; protein and most vitamins do not',
            'B12: absorption from food drops with age',
            'Vitamin D: 800 IU (20 mcg) a day after age 70',
            'Calcium: 1,200 mg for women 51+, men 71+',
            'Thirst fades; offer fluids on a schedule',
          ],
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'An 82-year-old eats little and loses weight. Which plan best fits what you learned?',
          replies: ['Cut calories further; she is old', 'Small, frequent, nutrient-dense foods with enough protein', 'Only fluids', 'Large meals twice a day'],
          right: 1,
          why: 'Smaller appetite means each bite must carry more: protein, B12, vitamin D and calcium. Small frequent meals are easier to finish.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a pregnant woman need folic acid even before she knows she is pregnant?',
          look: ['neural tube', 'early', 'before', 'folic acid'],
          model: 'The neural tube forms in the first weeks, often before pregnancy is known. Folic acid lowers the risk of neural tube defects, so women who could become pregnant should take it every day.',
        },
      },
      { say: 'Next time: diet and disease, and how to read the label on the box.' },
    ],
    recap: [
      'Infants: breast milk or formula for about six months, then solids; no honey before 12 months.',
      'Teens need the most calcium (1,300 mg a day) because they are building bone.',
      'Pregnancy: no extra calories in trimester 1, about 340 then 450 later; 400 mcg folic acid daily.',
      'Older adults need fewer calories but the same or more of most nutrients, so choose nutrient-dense foods.',
    ],
    words: [
      { term: 'infant botulism', means: 'a serious illness in babies under one year, linked to honey spores' },
      { term: 'peak bone mass', means: 'the most bone a person will build, reached in the late twenties' },
      { term: 'folate', means: 'a B vitamin; folic acid is its form in supplements and fortified foods' },
      { term: 'neural tube defect', means: 'a birth defect of the spine or brain, such as spina bifida' },
      { term: 'trimester', means: 'one of three three-month parts of a pregnancy' },
      { term: 'nutrient-dense', means: 'packing a lot of nutrients into few calories' },
      { term: 'RDA', means: 'Recommended Dietary Allowance: the daily intake that meets almost everyone’s needs' },
    ],
    homework: {
      deed: 'Interview a relative about eating at a different age',
      how: 'Talk to a person at least 20 years older or younger than you. Ask what a normal day of eating looks like, any foods they avoid, and whether a clinician gave advice. Match what you hear to this lesson. Ten to fifteen minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nutr101-4',
    title: 'Diet, disease and reading food labels',
    minutes: 13,
    goals: [
      'Link diet patterns to blood pressure, heart disease and diabetes',
      'Read a Nutrition Facts label, including servings and % Daily Value',
      'Judge a nutrition claim on a package',
    ],
    steps: [
      {
        say: 'Final lesson. Food does not cure disease, but patterns of eating change your risk for the common ones. Then we will read the box.',
        board: {
          title: 'NUTR 101 · Lesson 4: Diet, Disease, Labels',
          lines: [
            'Diet and chronic disease',
            'The Dietary Guidelines in brief',
            'The Nutrition Facts label',
            'Claims on the front of the package',
          ],
        },
      },
      { say: 'A chronic disease is one that lasts. Heart disease, high blood pressure and type 2 diabetes are the big ones, and diet is part of each.' },
      {
        say: 'Here is how eating links to each. Notice these are risks, not guarantees.',
        board: {
          title: 'Diet and disease',
          lines: [
            'High blood pressure: less sodium; more potassium (DASH diet)',
            'Heart disease: less saturated and trans fat; more fiber',
            'Type 2 diabetes: healthy weight, whole grains, less sugary drink',
            'Bone loss: enough calcium and vitamin D with exercise',
          ],
        },
      },
      { say: 'DASH stands for Dietary Approaches to Stop Hypertension. It is rich in fruit, vegetables and whole grains, low in sodium. It lowers blood pressure.' },
      {
        say: 'The Dietary Guidelines for Americans put it as a few simple limits. Keep these in mind when you read a label.',
        board: {
          title: 'Dietary Guidelines: limits for adults',
          lines: [
            'Added sugars: under 10% of calories (50 g on 2,000 kcal)',
            'Saturated fat: under 10% of calories',
            'Sodium: under 2,300 mg a day',
            'Eat a variety: vegetables, fruit, grains, protein, dairy',
          ],
        },
      },
      {
        say: 'To plan a balanced day, picture a plate. The government’s MyPlate shows the proportions. Aim for these at each meal, and add variety across the day.',
        board: {
          title: 'A balanced plate (MyPlate)',
          lines: [
            'Half the plate: fruits and vegetables, in many colors',
            'About a quarter: grains, at least half of them whole',
            'About a quarter: protein, such as fish, beans, eggs, poultry',
            'Dairy or a fortified alternative alongside',
          ],
        },
      },
      {
        solve: {
          title: 'The sugar limit',
          prompt: 'Added sugars should stay under 10% of calories. For a 2,000 kcal day, how many grams of added sugar is that limit? (4 kcal per gram)',
          answer: 50,
          unit: 'grams',
          hints: [
            'Find 10% of 2,000 calories.',
            '10% of 2,000 is 200 kcal.',
            '200 kcal ÷ 4 kcal per gram.',
          ],
          solution: '10% of 2,000 = 200 kcal. Sugar gives 4 kcal per gram, so 200 ÷ 4 = 50 g. A can of regular soda has about 39 g, most of that limit in one drink.',
        },
      },
      {
        say: 'Now the Nutrition Facts label. Read it from the top down, and start with the one thing people skip: the serving size.',
        board: {
          title: 'Reading the label, top to bottom',
          lines: [
            '1. Serving size and servings per container',
            '2. Calories (per serving, not per package)',
            '3. Nutrients to limit: sat fat, sodium, added sugars',
            '4. Nutrients to get: fiber, vitamin D, calcium, iron, potassium',
            '5. % Daily Value: 5% or less is low, 20% or more is high',
          ],
        },
      },
      { say: 'Every number on the label is for ONE serving. A bag with 2.5 servings and 150 calories a serving is 375 calories if you finish it.' },
      {
        check: {
          ask: 'A label lists 110 mg sodium per serving, 5% DV. Is that high or low in sodium?',
          replies: ['High, because 110 is a big number', 'Low, because 5% DV or less counts as low', 'Neither; DV does not apply to sodium', 'It cannot be told'],
          right: 1,
          why: '% Daily Value tells you if a serving is a lot or a little of a day’s amount. 5% or less is low; 20% or more is high.',
        },
      },
      { say: 'Fiber, vitamin D, calcium, iron and potassium are nutrients most people need more of. The label now lists them so you can check.' },
      {
        lab: {
          title: 'Two boxes of cereal',
          at: 0,
          intro: 'Come to the demonstration table. Dev has two cereal boxes and their labels. Let’s compare them the way a shopper should.',
          steps: [
            {
              do: 'Read Box A’s label',
              see: 'Serving: 1 cup (40 g). 150 calories. Fiber 2 g (7% DV). Added sugars 14 g (28% DV). Sodium 190 mg (8% DV). Ingredients: sugar, corn flour, oats, …',
            },
            {
              do: 'Read Box B’s label',
              see: 'Serving: ¾ cup (30 g). 110 calories. Fiber 5 g (18% DV). Added sugars 3 g (6% DV). Sodium 140 mg (6% DV). Ingredients: whole grain oats, wheat bran, …',
            },
            {
              do: 'Check the ingredient list',
              ask: 'Ingredients are listed from most to least by weight. What does “sugar” first on Box A tell you?',
              replies: ['There is more sugar than any other ingredient', 'It contains no sugar', 'Sugar is the smallest ingredient'],
              right: 0,
              why: 'Ingredients are listed by weight, heaviest first. Sugar leading the list means there is more sugar by weight than any other single ingredient.',
            },
            {
              do: 'Compare per serving',
              ask: 'Which box is better on added sugars and fiber?',
              replies: ['Box A', 'Box B', 'They are the same'],
              right: 1,
              why: 'Box B has 3 g added sugars (6% DV) against A’s 14 g (28% DV), and 5 g fiber (18% DV) against 2 g (7% DV).',
            },
          ],
          record: 'In your own words: which two lines on a label would you check first, and why?',
          after: 'Notice also that the serving sizes differ. Compare per 100 g or per the amount you really eat, not per box.',
        },
      },
      {
        say: 'Last: the claims on the front. Many have legal meanings set by the FDA. Some do not.',
        board: {
          title: 'Front-of-package claims',
          lines: [
            '“Low fat”: 3 g of fat or less per serving',
            '“Good source”: 10–19% DV; “high” or “excellent”: 20% DV or more',
            '“Sugar free”: under 0.5 g sugars per serving',
            '“Natural”, “superfood”: no strict meaning to rely on',
          ],
        },
      },
      { say: '“Low fat” cookies can be loaded with sugar and calories. A claim answers one narrow question. The label answers the rest.' },
      { say: 'Words like “natural” and “superfood” are marketing. They are not a reason to buy or to avoid something. Go to the label.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A package says “Made with real fruit!” in big letters. What is the best next step?',
          replies: ['Buy it; fruit is healthy', 'Check the Nutrition Facts and the ingredient list', 'Trust it, because claims are checked for you', 'Check the price only'],
          right: 1,
          why: '“Made with real fruit” may mean a little fruit juice among a lot of sugar. The Nutrition Facts and ingredients tell the real story.',
        },
      },
      {
        code: {
          title: 'Judge a claim',
          kind: 'write',
          prompt: 'A box of granola says “Natural! Low fat!” on the front. In 3 to 5 sentences, say what you would check on the back and what each claim does or does not tell you.',
          starter: 'The granola says natural and low fat, so it is healthy.',
          tests: [
            { name: 'Between 3 and 5 sentences', sentences: [3, 5] },
            { name: 'Mentions the Nutrition Facts or ingredient list', uses: 'nutrition facts|ingredient|label', flags: 'i' },
            { name: 'Mentions sugar or calories', uses: 'sugar|calorie', flags: 'i' },
            { name: 'Says what “natural” or “low fat” does or does not mean', uses: 'natural|low fat', flags: 'i' },
            { name: 'Does not call it healthy just from the front', lacks: 'so it is healthy|definitely healthy', flags: 'i' },
          ],
          hints: [
            'Start with where the truth is: the back of the box, not the front.',
            'Name one line you would read: added sugars, calories per serving or serving size.',
            '“Low fat” means 3 g or less per serving, and says nothing about sugar. “Natural” has no strict meaning.',
          ],
          solution: 'I would turn the box over and read the Nutrition Facts and the ingredient list. “Low fat” only means 3 grams of fat or less per serving; the granola could still be high in sugar and calories. “Natural” has no strict legal meaning, so it tells me little. I would check the serving size and the added sugars before buying it.',
          review: 'Look for: reading the back, the serving size, sugar or calories, and an accurate account of what the claims do and do not guarantee.',
          after: 'That is label literacy. You can now answer the question every patient asks: “Is this good for me?”',
        },
      },
      {
        explain: {
          ask: 'In your own words, how would you teach a patient with high blood pressure to shop?',
          look: ['sodium', 'label', 'DV', 'potassium'],
          model: 'Check the sodium per serving and the servings per container, choosing foods at 5% DV or less when possible and avoiding those at 20% or more. Choose fresh fruit, vegetables and whole grains, which supply potassium, and watch processed foods.',
        },
      },
      { say: 'That is NUTR 101. You know what food is made of, what the body needs at each age, and how to read the claims. Now go eat well, and help others do it.' },
    ],
    recap: [
      'Diet shapes risk for high blood pressure, heart disease and type 2 diabetes. DASH is a proven pattern for blood pressure.',
      'Limit added sugars (under 10% of calories), saturated fat (under 10%) and sodium (under 2,300 mg).',
      'On a label start with serving size; 5% DV or less is low and 20% or more is high.',
      'Ingredients are listed by weight, and front-of-package claims answer only a narrow question.',
    ],
    words: [
      { term: 'chronic disease', means: 'a long-lasting condition such as heart disease or type 2 diabetes' },
      { term: 'DASH diet', means: 'an eating pattern rich in fruit, vegetables and whole grains that lowers blood pressure' },
      { term: 'saturated fat', means: 'fat mostly from animal foods and tropical oils; raises LDL cholesterol' },
      { term: 'added sugars', means: 'sugars put in during processing or at the table, not found naturally in the food' },
      { term: 'serving size', means: 'the amount the label’s numbers are based on' },
      { term: '% Daily Value', means: 'how much of a day’s recommended amount one serving gives' },
      { term: 'nutrient claim', means: 'a statement on a package, like “low fat”, some defined by the FDA' },
    ],
    homework: {
      deed: 'Compare two similar foods using their labels',
      how: 'In a store or at home, pick two versions of the same food (two cereals, two yogurts). Compare serving size, calories, added sugars, sodium and fiber. Decide which you would choose and write two sentences of why. About fifteen minutes.',
      link: 'https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label',
    },
  },
];

export const EXAM = [
  {
    ask: 'A snack has 20 g carbohydrate, 5 g protein and 10 g fat. About how many calories does it have?',
    replies: ['190', '150', '250', '35'],
    right: 0,
    why: 'Carbohydrate 20 × 4 = 80, protein 5 × 4 = 20, fat 10 × 9 = 90. The sum is 190 kcal.',
  },
  {
    ask: 'Which of these vitamins is fat-soluble, and so can be stored in the body and build up?',
    replies: ['Vitamin C', 'Vitamin D', 'Thiamin (B1)', 'Folate'],
    right: 1,
    why: 'The fat-soluble vitamins are A, D, E and K. Vitamin C and the B vitamins, including thiamin and folate, are water-soluble and mostly not stored.',
  },
  {
    ask: 'A nutrition book calls an amino acid “essential.” What does that mean?',
    replies: ['It is the most common one in food', 'It gives the most calories', 'The body cannot make it, so food must supply it', 'It is needed only by athletes'],
    right: 2,
    why: 'Essential means the body cannot make it in enough quantity. Nine amino acids qualify, so they must come from food.',
  },
  {
    ask: 'Using the RDA of 0.8 g of protein per kilogram, about how much protein does a 70 kg adult need a day?',
    replies: ['7 g', '28 g', '80 g', '56 g'],
    right: 3,
    why: '70 kg × 0.8 g per kg = 56 g a day.',
  },
  {
    ask: 'Which group has the highest calcium RDA, at 1,300 mg a day, because bone is being built so fast?',
    replies: ['Ages 9 to 18', 'Adults 19 to 50', 'Men over 71', 'Infants under 6 months'],
    right: 0,
    why: 'The teenage years, ages 9 through 18, are when peak bone mass is built. Calcium needs are highest then.',
  },
  {
    ask: 'After a hot soccer game, a player feels dizzy and passes a small amount of dark urine. What is the likeliest cause?',
    replies: ['Too much vitamin C', 'Dehydration', 'Too little calcium', 'Eating too much fiber'],
    right: 1,
    why: 'Dark, scant urine and dizziness after heavy sweating point to fluid loss. The fix is fluids, and pale yellow urine is a sign of recovery.',
  },
  {
    ask: 'During the first trimester of a healthy pregnancy, how many extra calories a day are typically needed?',
    replies: ['About 450', 'About 340', 'None, or almost none', 'About 1,000'],
    right: 2,
    why: 'Energy needs rise little at first. Extra calories begin in the second trimester, about 340, and rise to about 450 in the third.',
  },
  {
    ask: 'Which of these is NOT safe for a healthy 8-month-old baby?',
    replies: ['Iron-fortified infant cereal', 'Mashed beans', 'Soft cooked carrot', 'Honey stirred into porridge'],
    right: 3,
    why: 'Honey can carry spores that cause infant botulism, so it is avoided before 12 months. The other foods are appropriate for a baby that has started solids.',
  },
  {
    ask: 'A bag lists 150 calories per serving and 2.5 servings per container. About how many calories are in the whole bag?',
    replies: ['150', '375', '250', '60'],
    right: 1,
    why: 'Label numbers are for one serving. 150 × 2.5 = 375 calories if you eat the whole bag.',
  },
  {
    ask: 'On a Nutrition Facts label, which sodium amount per serving counts as HIGH?',
    replies: ['5% Daily Value', '10% Daily Value', '25% Daily Value', '0% Daily Value'],
    right: 2,
    why: '% Daily Value of 5% or less is low; 20% or more is high. So 25% DV is a high-sodium serving.',
  },
];
