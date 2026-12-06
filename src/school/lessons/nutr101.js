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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nutr101-5',
    title: 'Estimating needs and setting targets',
    minutes: 13,
    goals: [
      'Estimate a person’s daily calories with the Mifflin-St Jeor equation',
      'Turn a calorie budget into gram targets for a day',
      'Say how far to trust an estimate, and how to check it',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the numbers. Now you use them. Today you turn one person’s facts into a day’s targets.',
        board: {
          title: 'NUTR 101 · Lesson 5: Setting Targets',
          lines: [
            'Resting energy: the Mifflin-St Jeor equation',
            'Activity factors: from rest to a full day',
            'From calories to grams',
            'How far to trust the answer',
          ],
        },
      },
      { say: 'Resting energy is what the body burns lying still: breathing, heartbeat, staying warm. For most people it is well over half of the day’s burn.' },
      {
        say: 'The Mifflin-St Jeor equation is a standard way to estimate it. You need weight in kilograms, height in centimeters and age in years.',
        board: {
          title: 'Mifflin-St Jeor (kcal a day at rest)',
          lines: [
            'Women: 10 × kg + 6.25 × cm − 5 × age − 161',
            'Men: 10 × kg + 6.25 × cm − 5 × age + 5',
            'Pounds ÷ 2.2 = kilograms',
            'Inches × 2.54 = centimeters',
          ],
        },
      },
      { say: 'A worked case. Rosa is 30, weighs 65 kg and is 165 cm tall. 650 plus 1,031 minus 150 minus 161 is about 1,370 calories at rest.' },
      {
        say: 'Then you multiply by an activity factor, because living costs more than lying still. Pick the one that matches a normal week, not your best week.',
        board: {
          title: 'Activity factors',
          lines: [
            'Sedentary (desk, little exercise): × 1.2',
            'Lightly active (light exercise 1–3 days): × 1.375',
            'Moderately active (3–5 days): × 1.55',
            'Very active (hard exercise most days): × 1.725',
          ],
        },
      },
      { say: 'Rosa walks to work and exercises lightly twice a week. That is lightly active: 1,370 × 1.375 is about 1,884 calories a day.' },
      {
        check: {
          ask: 'A man weighs 176 pounds. About how many kilograms is that, for the equation?',
          replies: ['About 387 kg', 'About 80 kg', 'About 176 kg', 'About 8 kg'],
          right: 1,
          why: 'Divide pounds by 2.2: 176 ÷ 2.2 = 80. Multiplying by 2.2 by mistake gives 387, a very common slip.',
        },
      },
      {
        solve: {
          title: 'Marcus at rest',
          prompt: 'Marcus is 25, weighs 80 kg and is 180 cm tall. Use the men’s equation. How many calories does he burn at rest?',
          answer: 1805,
          unit: 'kcal',
          tolerance: 3,
          hints: [
            'Men: 10 × kg + 6.25 × cm − 5 × age + 5.',
            '10 × 80 = 800. 6.25 × 180 = 1,125. 5 × 25 = 125.',
            '800 + 1,125 − 125 + 5.',
          ],
          solution: '10 × 80 = 800; 6.25 × 180 = 1,125; 5 × 25 = 125. 800 + 1,125 − 125 + 5 = 1,805 kcal at rest.',
          after: 'Good. Now give him a life to live.',
        },
      },
      {
        solve: {
          title: 'Marcus on a normal week',
          prompt: 'Marcus lifts or runs four days a week, so use moderately active, × 1.55, on his 1,805 at rest. About how many calories a day?',
          answer: 2798,
          unit: 'kcal',
          tolerance: 5,
          hints: [
            'Multiply the resting number by the activity factor.',
            '1,805 × 1.55.',
            '1,805 × 1.5 = 2,707.5, plus 1,805 × 0.05 = 90.25.',
          ],
          solution: '1,805 × 1.55 = 2,797.75, about 2,800 kcal a day. The estimate is a starting point, not a prescription.',
        },
      },
      { say: 'Those are estimates. Real needs can differ from the answer by ten percent or more.' },
      { say: 'The check is slow: eat near the estimate for two or three weeks and watch the trend in weight. Adjust by small steps.' },
      { say: 'Never use an equation to tell someone to eat far below their resting number. That is a job for a clinician.' },
      {
        say: 'Next, from calories to grams. Do the percent step first, then divide by 4 or 9. Here is a 1,800 calorie day.',
        board: {
          title: 'Targets for an 1,800 kcal day',
          lines: [
            'Carbohydrate 45–65%: 810–1,170 kcal = 203–293 g',
            'Fiber: 14 g per 1,000 kcal = about 25 g',
            'Saturated fat under 10%: 180 kcal ÷ 9 = 20 g',
            'Added sugars under 10%: 180 kcal ÷ 4 = 45 g',
            'Sodium under 2,300 mg',
          ],
        },
      },
      { say: 'The usual slip is dividing before taking the percent, or dividing fat by 4. Say the order out loud: percent, then calories, then grams.' },
      { say: 'Another slip is dropping the units. Write kcal, g or mg after every number, so a gram never gets added to a calorie.' },
      {
        check: {
          ask: 'You want the gram limit for saturated fat at 10% of 2,000 calories. Which steps are right?',
          replies: ['2,000 ÷ 9, then take 10%', '10% of 2,000 is 200 kcal; 200 ÷ 9 is about 22 g', '10% of 2,000 is 200 kcal; 200 ÷ 4 is 50 g', '2,000 × 9 × 0.10'],
          right: 1,
          why: 'Take the share of calories first, then convert with the right number: 9 per gram for fat. Using 4 per gram is the carbohydrate number.',
        },
      },
      {
        solve: {
          title: 'The sugar ceiling',
          prompt: 'At 1,800 calories a day, added sugars should stay under 10% of calories. What is that limit in grams? (4 kcal per gram)',
          answer: 45,
          unit: 'grams',
          hints: [
            'Ten percent of 1,800 is the calories you may spend on added sugars.',
            '0.10 × 1,800 = 180 kcal.',
            '180 ÷ 4.',
          ],
          solution: '10% of 1,800 = 180 kcal. 180 ÷ 4 kcal per gram = 45 g of added sugars.',
          after: 'That is a little more than one can of soda. Remember it when we read labels.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why is an equation’s answer a starting point, and how would you check whether it fits a person?',
          look: ['estimate', 'trend', 'weight', 'weeks'],
          model: 'The equation is an average built from many people, so it can miss by ten percent or more for one person. You eat near the estimate for a few weeks and watch the trend in weight, then adjust.',
        },
      },
    ],
    recap: [
      'Mifflin-St Jeor gives resting calories from weight, height and age; multiply by an activity factor.',
      'Convert pounds with ÷ 2.2 and inches with × 2.54 before using the equation.',
      'Percent of calories first, then divide by 4 for carbohydrate or protein and 9 for fat.',
      'An estimate is a starting point: check it against the trend over weeks.',
    ],
    words: [
      { term: 'resting energy', means: 'calories the body burns at rest' },
      { term: 'activity factor', means: 'a multiplier that adds the cost of daily movement' },
      { term: 'estimate', means: 'a calculated guess that is checked against real results' },
      { term: 'target', means: 'a number you aim for, such as grams or milligrams a day' },
    ],
    homework: {
      deed: 'Estimate your own daily calories and set your gram targets',
      how: '1. Write your weight, height and age, converted to kilograms and centimeters. 2. Use the Mifflin-St Jeor equation for your sex, then pick an honest activity factor. 3. Find 45–65% carbohydrate in grams, your protein at 0.8 g per kg, and fiber at 14 g per 1,000 calories. 4. Write the numbers on one page or in a spreadsheet and note that they are estimates. If counting numbers is hard for you, skip this and talk with a clinician instead.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nutr101-6',
    title: 'Label math: servings, percent and comparisons',
    minutes: 13,
    goals: [
      'Scale a label to the amount actually eaten',
      'Compute a percent Daily Value and compare products fairly',
      'Spot the label mistakes shoppers really make',
    ],
    steps: [
      {
        say: 'You read a label in Unit 1. Today you do arithmetic with it, because that is where people go wrong. Real shoppers make four mistakes.',
        board: {
          title: 'NUTR 101 · Lesson 6: Label Math',
          lines: [
            'Servings per container: multiply',
            'Percent Daily Value: compute it',
            'Compare per 100 g, not per serving',
            'Total sugars versus added sugars',
          ],
        },
      },
      { say: 'The first mistake you have met: one serving is not the whole package. Servings per container is printed just under the title. Multiply everything.' },
      {
        say: 'The second is the percent Daily Value. It is the amount divided by the Daily Value, and the Daily Values are based on a 2,000 calorie diet.',
        board: {
          title: 'Daily Values (2,000 kcal diet)',
          lines: [
            'Sodium 2,300 mg · Added sugars 50 g',
            'Saturated fat 20 g · Fiber 28 g',
            'Protein 50 g · Calcium 1,300 mg',
            'Iron 18 mg · Potassium 4,700 mg',
            '5% or less is low; 20% or more is high',
          ],
        },
      },
      { say: 'So 9 g of added sugars is 9 ÷ 50, which is 18% of the daily value. You can do this without trusting the printed percent, and sometimes you should.' },
      { say: 'Your own needs may differ from 2,000 calories, so the percent is a guide. It still tells you fast what is a lot and what is a little.' },
      {
        solve: {
          title: 'Percent of the daily value',
          prompt: 'A yogurt cup has 9 g of added sugars. What percent of the 50 g Daily Value is that?',
          answer: 18,
          unit: '%',
          hints: [
            'Divide the amount by the Daily Value, then turn it into a percent.',
            '9 ÷ 50 = 0.18.',
            '0.18 as a percent is 18.',
          ],
          solution: '9 ÷ 50 = 0.18, which is 18% of the Daily Value for added sugars.',
        },
      },
      {
        say: 'The third mistake is comparing products with different serving sizes. One cereal’s serving is 40 grams; another’s is 55. Scale them first.',
        board: {
          title: 'Compare fairly: scale to 100 g',
          lines: [
            'Cereal A: 12 g added sugar in a 40 g serving',
            'Cereal B: 6 g added sugar in a 55 g serving',
            'A: 12 ÷ 40 × 100 = 30 g per 100 g',
            'B: 6 ÷ 55 × 100 = about 11 g per 100 g',
          ],
        },
      },
      {
        solve: {
          title: 'Scale to 100 grams',
          prompt: 'Granola bars: 8 g of added sugar in a 25 g bar. How many grams of added sugar per 100 g of bar?',
          answer: 32,
          unit: 'grams',
          hints: [
            'Find how many 25 g pieces fit in 100 g, then multiply the sugar.',
            '100 ÷ 25 = 4.',
            '8 × 4.',
          ],
          solution: '100 ÷ 25 = 4 bars’ worth, so 8 × 4 = 32 g of added sugar per 100 g.',
          after: 'Now you can set that bar fairly beside the cereals.',
        },
      },
            { say: 'The fourth mistake is mixing up sugars. Total sugars include the natural ones in milk and fruit.' },
      { say: 'Added sugars are the ones put in during making. The sugar in a plain apple is not the problem.' },
            { say: 'On the ingredients list, sugar hides under many names: cane syrup, honey, dextrose, maltose, fruit juice concentrate.' },
      { say: 'The list runs from most by weight to least. Several sugars near the top add up to one big sugar.' },
      {
        check: {
          ask: 'A drink lists 27 g added sugars per serving and 2 servings in the bottle. About what percent of the 50 g Daily Value is the whole bottle?',
          replies: ['About 27%', 'About 54%', 'About 108%', 'About 2%'],
          right: 2,
          why: 'Whole bottle: 27 × 2 = 54 g. 54 ÷ 50 = 1.08, so 108%. The one-serving 54% is what the label shows, but few people stop halfway.',
        },
      },
      {
        say: 'One more habit: check the label against itself. Calories should be near grams times 4, 4 and 9. A small gap is rounding; a large gap is a misread.',
        board: {
          title: 'Check a label against itself',
          lines: [
            'Label: 22 g carbohydrate, 3 g protein, 8 g fat',
            '22 × 4 = 88 · 3 × 4 = 12 · 8 × 9 = 72',
            'Total 172 kcal; the label says 170',
            'Rounding explains the 2 kcal',
          ],
        },
      },
      {
        lab: {
          title: 'Two labels side by side',
          at: 0,
          intro: 'Come to the demonstration table. Dev has two yogurt tubs with their labels. We will decide fairly which has less added sugar.',
          steps: [
            {
              do: 'Read tub one',
              see: 'Tub one: 150 g serving, 6 g added sugars, 3 servings in the tub. Tub two: 100 g serving, 5 g added sugars, 4 servings.',
            },
            {
              do: 'Scale tub one to 100 g',
              ask: 'Tub one has 6 g added sugar in a 150 g serving. How much per 100 g?',
              replies: ['4 g', '6 g', '9 g'],
              right: 0,
              why: '6 ÷ 150 × 100 = 4 g per 100 g. The bigger serving made it look worse than it is.',
            },
            {
              do: 'Compare with tub two',
              ask: 'Tub two has 5 g in 100 g. Which tub has less added sugar for the same weight?',
              replies: ['Tub one, with 4 g per 100 g', 'Tub two, because 5 is bigger', 'They are equal'],
              right: 0,
              why: 'Per 100 g, tub one has 4 g and tub two has 5 g. The serving sizes differ, so only the scaled numbers can be compared.',
            },
          ],
          record: 'In your own words: why is the printed number per serving a poor way to compare two products?',
          after: 'Per 100 grams is the fair ruler. Use it every time the serving sizes differ.',
        },
      },
      { say: 'Some packages print two columns, one per serving and one per package. Read the column that matches what you will eat.' },
      {
        check: {
          ask: 'A label says 100 calories per serving, 2 servings per container. You eat half the container. How many calories?',
          replies: ['50', '100', '200', '25'],
          right: 1,
          why: 'Half the container is one serving, so 100 calories. Always convert what you ate into servings before multiplying.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own checklist of the four label mistakes, in your own words, so you can use it in a store.',
          example: '1. Multiply by servings per container. 2. Compute the percent. 3. Scale to 100 g. 4. Added sugars, not total.',
        },
      },
    ],
    recap: [
      'Multiply by servings per container when you eat the whole package.',
      'Percent Daily Value is the amount divided by the Daily Value; 5% or less is low, 20% or more is high.',
      'Compare products per 100 g when their serving sizes differ.',
      'Added sugars are the ones put in; check that calories roughly equal grams times 4, 4 and 9.',
    ],
    words: [
      { term: 'serving size', means: 'the amount the label uses for its numbers' },
      { term: 'Daily Value', means: 'the reference amount used to work out the percent on a label' },
      { term: 'added sugars', means: 'sugars put into food during making, not those found naturally' },
      { term: 'per 100 g', means: 'a fair way to compare products with different serving sizes' },
    ],
    homework: {
      deed: 'Compare two real products by label math',
      how: '1. Pick two similar foods at home, such as two cereals, yogurts or breads. 2. Copy each one’s serving size, servings per container, calories, added sugars and sodium. 3. Scale each number to 100 g and compute the percent Daily Value for sodium and added sugars. 4. Write two sentences saying which one is the better choice and why. Keep the page.',
      link: 'https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nutr101-7',
    title: 'Finding the gaps in a day of eating',
    minutes: 13,
    goals: [
      'Compare a day’s menu with the MyPlate food group amounts',
      'Name the nutrients a menu is likely to be short of',
      'Fix a gap by adding foods, not by reaching for a pill',
    ],
    steps: [
      {
        say: 'Professionals rarely invent a diet from nothing. They look at what someone eats and find the gaps. Today you practice that skill.',
        board: {
          title: 'NUTR 101 · Lesson 7: Finding the Gaps',
          lines: [
            'Food group amounts for a 2,000 kcal day',
            'Reading a menu for what is missing',
            'Fixing gaps by adding foods',
            'Fitting a vegetarian day',
          ],
        },
      },
      {
        say: 'Start with a yardstick. MyPlate gives daily amounts by food group. These are for a 2,000 calorie day, and amounts rise or fall with calories.',
        board: {
          title: 'MyPlate, 2,000 kcal a day',
          lines: [
            'Fruit: 2 cups · Vegetables: 2½ cups',
            'Grains: 6 ounce-equivalents, half of them whole',
            'Protein foods: 5½ ounce-equivalents',
            'Dairy or fortified soy: 3 cups',
          ],
        },
      },
      {
        say: 'Here is a real-looking day: toast and jam, a chicken sandwich with chips and soda, pasta with meat sauce, and cookies at night.',
        board: {
          title: 'One person’s Tuesday',
          lines: [
            'Breakfast: white toast, jam, coffee',
            'Lunch: chicken sandwich, chips, soda',
            'Dinner: pasta with meat sauce, garlic bread',
            'Snack: two cookies',
          ],
        },
      },
            { say: 'Go group by group. Fruit: none. Vegetables: a little tomato in the sauce. Dairy: nearly none.' },
      { say: 'Whole grains: none. Protein is fine, and calories are plenty. The day is full and still has gaps.' },
            { say: 'From the groups, predict the nutrients. Little fruit, vegetable or whole grain suggests low fiber and potassium.' },
      { say: 'Little dairy suggests low calcium and vitamin D. A gap in a group is a clue, not a diagnosis.' },
      {
        check: {
          ask: 'A menu has almost no dairy, fortified milk or leafy greens. Which nutrient is it most likely short of?',
          replies: ['Calcium', 'Protein', 'Saturated fat', 'Sodium'],
          right: 0,
          why: 'Dairy, fortified plant milks and leafy greens are the main calcium sources. The other three are usually plentiful in a day like Tuesday’s.',
        },
      },
      {
        solve: {
          title: 'How many cups of milk?',
          prompt: 'An adult needs 1,000 mg of calcium a day and got 250 mg from this menu. A cup of milk has about 300 mg. How many cups would close the gap?',
          answer: 2.5,
          unit: 'cups',
          tolerance: 0.2,
          hints: [
            'First find how much calcium is missing.',
            '1,000 − 250 = 750 mg.',
            '750 ÷ 300.',
          ],
          solution: '1,000 − 250 = 750 mg short. 750 ÷ 300 = 2.5 cups of milk, or the same calcium from yogurt, cheese or fortified soy milk.',
          after: 'Notice you fixed it with food. Foods bring other things along: protein, potassium, and often vitamin D.',
        },
      },
            { say: 'The rule of the work: fix a gap by adding foods first. Taking food away leaves another hole.' },
      { say: 'A supplement is for a clinician to advise, not the first move.' },
      { say: 'Three easy additions fix Tuesday: fruit with breakfast, a side of vegetables at dinner, and milk or yogurt in place of the soda. Swap, do not scold.' },
      {
        say: 'Iron and vitamin C work as a pair. Add vitamin C to a meal with beans or spinach and the body absorbs more of the plant iron.',
        board: {
          title: 'Easy pairings',
          lines: [
            'Beans or lentils + tomato or peppers (iron + vitamin C)',
            'Fortified cereal + orange slices',
            'Salmon or fortified milk for vitamin D',
            'Fortified soy milk for calcium and B12',
          ],
        },
      },
      {
        solve: {
          title: 'Half the grains whole',
          prompt: 'The goal is 6 ounce-equivalents of grain a day, at least half of them whole grain. How many ounce-equivalents must be whole?',
          answer: 3,
          unit: 'ounce-equivalents',
          hints: [
            'Half of six.',
            '6 ÷ 2.',
            'The answer is a whole number.',
          ],
          solution: 'Half of 6 is 3. Swapping white bread for whole wheat and white rice for brown covers it.',
        },
      },
      {
        lab: {
          title: 'Fix the plate',
          at: 0,
          intro: 'Come to the demonstration table. Dev has laid out a vegetarian day on food models. We will find what it lacks and fix it.',
          steps: [
            {
              do: 'Read the day’s menu',
              see: 'Oatmeal with raisins, a peanut butter sandwich, a bean burrito, rice, and a glass of orange juice. No milk, eggs or meat.',
            },
            {
              do: 'Spot the nutrient to watch',
              ask: 'Someone eating no animal products at all should most carefully watch which nutrient?',
              replies: ['Vitamin B12', 'Vitamin C', 'Fiber'],
              right: 0,
              why: 'B12 is found naturally only in animal foods. A fortified food or a supplement advised by a clinician is needed on a fully plant-based diet.',
            },
            {
              do: 'Pair iron with vitamin C',
              see: 'You add salsa and bell pepper strips to the burrito. The vitamin C in them helps the body take up the iron from the beans.',
            },
            {
              do: 'Choose a calcium source',
              ask: 'Which would best add calcium and vitamin D to this day?',
              replies: ['Fortified soy milk', 'More rice', 'A second glass of juice'],
              right: 0,
              why: 'Fortified soy milk carries added calcium, vitamin D and protein. Rice has almost no calcium, and juice is calcium-fortified only if the label says so.',
            },
          ],
          record: 'In your own words: how would you find the gaps in a day of eating, one step after another?',
          after: 'Groups first, nutrients second, add foods third. That is the whole method.',
        },
      },
      { say: 'Count your gaps in cups and ounces, not in feelings. A number is easy to fix. “I eat badly” is not.' },
      {
        check: {
          ask: 'A day has 1 cup of vegetables. The target is 2½ cups. How much is the gap?',
          replies: ['1 cup', '1½ cups', '2½ cups', '3½ cups'],
          right: 1,
          why: 'Target minus what was eaten: 2.5 − 1 = 1.5 cups short. Subtract the right way round, or the gap comes out backwards.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why do we fix a gap by adding foods before taking anything away or buying a supplement?',
          look: ['add', 'food', 'supplement', 'clinician'],
          model: 'Adding foods fixes the gap and brings other nutrients along. Taking things away can open a new gap, and supplements are for a clinician to advise when food cannot do the job.',
        },
      },
    ],
    recap: [
      'For 2,000 kcal: 2 cups fruit, 2½ cups vegetables, 6 oz grains (half whole), 5½ oz protein, 3 cups dairy.',
      'Missing food groups predict missing nutrients: low fruit and vegetables mean low fiber and potassium; low dairy means low calcium.',
      'Fix gaps by adding foods; pair iron with vitamin C; supplements are for a clinician to advise.',
      'A fully plant-based day needs a reliable source of vitamin B12.',
    ],
    words: [
      { term: 'ounce-equivalent', means: 'an amount of grain or protein food counted as one ounce' },
      { term: 'whole grain', means: 'a grain that keeps its bran and germ, such as oats or brown rice' },
      { term: 'fortified', means: 'having nutrients added during making' },
      { term: 'gap', means: 'a nutrient or food group a day of eating does not supply enough of' },
    ],
    homework: {
      deed: 'Find the gaps in one real day of your own eating',
      how: '1. Write down everything you ate and drank yesterday. 2. Sort it into fruit, vegetables, grains, protein foods and dairy, and estimate cups or ounces. 3. Compare with the MyPlate amounts and name the two biggest gaps. 4. Write three foods you could add, not remove, to close them. Keep the page.',
      link: 'https://www.myplate.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nutr101-8',
    title: 'Testing a nutrition claim',
    minutes: 13,
    goals: [
      'Turn a relative risk claim into an absolute one',
      'Know what common label claims legally mean',
      'Write a calm, fair reply to a claim you doubt',
    ],
    steps: [
      {
        say: 'Every week someone will show you a headline: a food that cures, a food that kills. Today you practice testing a claim in four steps.',
        board: {
          title: 'NUTR 101 · Lesson 8: Testing a Claim',
          lines: [
            'Who says it, and what do they sell?',
            'What kind of evidence is it?',
            'Relative or absolute change?',
            'What does the label wording mean?',
          ],
        },
      },
            { say: 'Step one: the source. A government agency, a university or a professional body has rules about what it says.' },
      { say: 'A seller of the product has a reason to say it works. That does not make it false, only a claim to check.' },
      {
        say: 'Step two: the evidence. A study that only watches people can find that two things go together. It cannot prove one causes the other.',
        board: {
          title: 'Kinds of evidence, roughly strongest to weakest',
          lines: [
            'Reviews of many trials',
            'A randomized trial of people',
            'Large studies that watch people over time',
            'Case reports, animal or test-tube studies',
            'Testimonials: stories, not evidence',
          ],
        },
      },
            { say: 'Say nut eaters live longer in a watching study. Maybe nuts help. Maybe nut eaters also exercise and smoke less.' },
      { say: 'A link is not a cause. Look for a trial that assigned people at random.' },
      {
        check: {
          ask: 'A study finds that people who drink green tea have fewer colds. What can you honestly say?',
          replies: ['Green tea prevents colds', 'Tea drinkers had fewer colds; a study that only watches cannot show cause', 'Green tea is dangerous', 'Colds cause tea drinking'],
          right: 1,
          why: 'A study that only watches shows a link. Something else about tea drinkers, such as sleep or hand-washing, could explain it.',
        },
      },
      {
        say: 'Step three: relative versus absolute. A claim of “cuts your risk in half” can be huge or tiny, depending on where you began.',
        board: {
          title: 'Same result, two ways',
          lines: [
            'Risk without the food: 4 in 1,000',
            'Risk with the food: 2 in 1,000',
            'Relative: risk cut by half (50%)',
            'Absolute: 2 fewer people in every 1,000',
          ],
        },
      },
      {
        solve: {
          title: 'Relative into absolute',
          prompt: 'A headline says a food “cuts heart-disease risk in half.” Without it, 6 in 1,000 people get the disease; with it, 3 in 1,000. How many fewer people per 1,000?',
          answer: 3,
          unit: 'people per 1,000',
          hints: [
            'Subtract the two risks.',
            '6 − 3.',
            'The answer is out of 1,000 people.',
          ],
          solution: '6 − 3 = 3 fewer people per 1,000. Half sounds large; three in a thousand is the absolute truth.',
          after: 'Both numbers are true. Only one is scary.',
        },
      },
      {
        say: 'Step four: the label wording. Some claims are defined by the FDA, with numbers you can check. Others are not defined at all.',
        board: {
          title: 'What the words mean per serving',
          lines: [
            'Low sodium: 140 mg or less',
            'Good source: 10–19% of the Daily Value',
            'High or excellent source: 20% or more',
            'Reduced: at least 25% less than the regular food',
            'Sugar free: under 0.5 g sugars',
          ],
        },
      },
            { say: 'The word “natural” on a food has no strict FDA definition. “Organic” is different: the USDA regulates it.' },
      {
        check: {
          ask: 'A cereal has 15% of the Daily Value for fiber per serving. Which claim fits the FDA’s definitions?',
          replies: ['Excellent source of fiber', 'Good source of fiber', 'Fiber free', 'Low fiber'],
          right: 1,
          why: 'Good source means 10–19% of the Daily Value. Excellent or high source needs 20% or more.',
        },
      },
            { say: 'Supplements follow different rules. In the U.S. the FDA does not approve a supplement before it is sold.' },
      { say: 'Wording like “supports immunity” must carry a small disclaimer saying the FDA has not evaluated it.' },
      { say: 'When you doubt a claim, say so kindly and give the reason. People keep listening to someone who is calm and fair. Nobody keeps listening to a lecture.' },
      {
        code: {
          title: 'Reply to a friend',
          kind: 'write',
          prompt: 'A friend sends: “Cereal X cuts disease risk by 50%, so buy it.” Write a kind reply of three to six sentences that asks for the absolute numbers and the source.',
          starter: 'Cereal X cuts disease by 50% so you should buy it.',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Asks about the absolute change', uses: 'absolute|out of|per 1,000|in 1,000|how many people', flags: 'i' },
            { name: 'Asks about the source or the study', uses: 'source|study|who paid|evidence', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'guarantee|miracle|always|proves', flags: 'i' },
          ],
          hints: [
            'Open with something friendly, then ask your questions.',
            'Ask: out of 1,000 people, how many fewer get sick? And who ran the study?',
          ],
          solution: 'Thanks for sending this, it sounds interesting. A fifty percent drop could be big or small, so can you tell me the absolute numbers? For example, out of 1,000 people, how many fewer get sick? I would also like to know who ran the study and whether the cereal’s maker paid for it. If the evidence holds up, I’ll gladly try it.',
          review: 'Kind in tone, asks for absolute numbers and the source, makes no claim of its own it cannot back.',
          after: 'Warm and specific. That is how you disagree and keep a friend.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why can “cuts your risk in half” be misleading, and what do you ask for instead?',
          look: ['absolute', 'relative', 'risk', '1,000'],
          model: 'A halving of risk can be a tiny change if the risk was small. I would ask for the absolute numbers, such as how many fewer people per 1,000, along with the source and kind of study.',
        },
      },
    ],
    recap: [
      'Test a claim by its source, its kind of evidence, relative versus absolute change, and the wording.',
      'A study that only watches people shows a link, not cause.',
      'Subtract the two risks to get the absolute change, such as “3 fewer per 1,000.”',
      'Low sodium means 140 mg or less; good source is 10–19% of the Daily Value; “natural” has no strict definition.',
    ],
    words: [
      { term: 'association', means: 'two things that go together, without proof one causes the other' },
      { term: 'relative risk', means: 'a change described as a percent of the starting risk' },
      { term: 'absolute risk', means: 'the actual difference in how many people are affected' },
      { term: 'testimonial', means: 'a personal story used as if it were evidence' },
    ],
    homework: {
      deed: 'Test one real nutrition claim in four steps and write it up',
      how: '1. Find one claim from an ad, a package or a social media post. 2. Write who is saying it and what they sell. 3. Find what kind of evidence stands behind it, or note that none is given. 4. If it gives a risk change, work out the absolute difference. 5. Write a short, fair verdict: believe, doubt or need more. Keep the page.',
      link: 'https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nutr101-9',
    title: 'The diet history interview',
    minutes: 13,
    goals: [
      'Run the five passes of a 24-hour recall without leading the client',
      'Total a recall and compare it with a client’s estimated needs',
      'Write a plain, factual intake summary for a supervisor',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now we work the way people who are paid for this do. Our case: Dana, a new client at a clinic, and you are the nutrition assistant.',
        board: {
          title: 'NUTR 101 · Lesson 9: The Diet History',
          lines: [
            'The case: Dana, a new client',
            'Three ways to record eating',
            'The five-pass 24-hour recall',
            'Facts for the dietitian, not verdicts',
          ],
        },
      },
      { say: 'Your supervisor is the registered dietitian, an RD or RDN. You collect what Dana ate. The dietitian decides what it means.' },
      {
        say: 'There are three common tools. Each one trades effort for accuracy, and a good clinic picks by the question being asked.',
        board: {
          title: 'Three ways to record eating',
          lines: [
            '24-hour recall: an interview about yesterday',
            'Food record: writing it down as it happens',
            'Food frequency questionnaire: how often, over months',
            'No tool is perfect; people forget and round',
          ],
        },
      },
      { say: 'The recall is quick and needs no homework, so it is the one you will do most. Its weakness is memory. People forget snacks, drinks and oils.' },
      { say: 'A good interview is a conversation. Sit beside her, not across a desk, put the form aside for a moment, and let her tell the day in her own order.' },
      {
        say: 'The standard way to jog memory is a multiple-pass method. You go over the same day five times, each time asking for something different.',
        board: {
          title: 'The five passes',
          lines: [
            '1. Quick list: everything she remembers',
            '2. Forgotten foods: drinks, sweets, snacks, extras',
            '3. Time and place of each meal',
            '4. Detail: type, brand, how made, how much',
            '5. Final review: anything else?',
          ],
        },
      },
      { say: 'Ask open questions. “What did you have after that?” beats “You didn’t eat breakfast, did you?” A leading question gets the answer you hinted at.' },
      { say: 'Never react to a food. No “good,” no “oh dear.” A face that judges teaches a client to hide things. You are collecting facts, like a scientist.' },
      {
        check: {
          ask: 'Dana says she skipped lunch. Which is the best reply during the recall?',
          replies: ['“Skipping lunch is bad for you.”', '“Was there anything to drink or a snack around then?”', '“So you must have been starving.”', '“Write it as no lunch and move on.”'],
          right: 1,
          why: 'It stays neutral and uses the forgotten-foods pass: drinks and snacks are what people forget. The other replies judge, assume or stop looking.',
        },
      },
      { say: 'For amounts, use models, measuring cups and spoons, or a plate and your hand as a guide. “A bowl” can mean one cup or three. Ask her to show you.' },
      {
        say: 'What Dana tells you is health information. Share it only with the team that needs it, as clinic rules require. Know your scope.',
        board: {
          title: 'Scope and flags',
          lines: [
            'Collect and report; the dietitian interprets',
            'Do not diagnose, and do not change a care plan',
            'Tell the dietitian at once about: fainting, chest pain,',
            'severe restriction or purging, pregnancy, swallowing trouble',
          ],
        },
      },
      { say: 'Once the recall is done, you total it. The software or a database does the adding, but you check that the total is believable.' },
      {
        solve: {
          title: 'Dana’s recall total',
          prompt: 'Dana’s recall: oatmeal 150 kcal, banana 105, turkey sandwich 450, soda 140, dinner 600. What is the day’s total in calories?',
          answer: 1445,
          unit: 'kcal',
          hints: [
            'Add all five numbers.',
            '150 + 105 + 450 = 705.',
            '705 + 140 + 600.',
          ],
          solution: '150 + 105 = 255; + 450 = 705; + 140 = 845; + 600 = 1,445 kcal.',
          after: 'The dietitian estimated her needs near 1,950. You will not judge that gap. You will report it.',
        },
      },
      {
        check: {
          ask: 'Dana’s recall totals 1,445 kcal; the dietitian estimates her needs at 1,950. Which sentence belongs in your summary?',
          replies: ['Dana eats too little and needs to eat more.', 'Recall totaled about 1,445 kcal; estimated needs are about 1,950.', 'Dana is probably lying about her portions.', 'Dana has an eating problem.'],
          right: 1,
          why: 'It states two facts with their source. The others are judgments or guesses about motives and conditions, which are not yours to make.',
        },
      },
      {
        say: 'The result goes to your supervisor, in writing, in plain words. Think of it as the first thing a busy dietitian reads before the visit.',
        board: {
          title: 'An intake summary, in five lines',
          lines: [
            'Who, and why she came',
            'Method: 24-hour recall, date, how reliable',
            'Facts: meals, calories, food groups, drinks',
            'Gaps or flags, stated plainly',
            'What you need from the dietitian',
          ],
        },
      },
      {
        code: {
          title: 'The intake summary',
          kind: 'write',
          prompt: 'Write four to eight sentences to your supervisor summarizing Dana’s recall: 1,445 kcal, no vegetables, two sodas, needs near 1,950. Facts only; no verdicts.',
          starter: 'Dana eats junk.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names the method', uses: 'recall', flags: 'i' },
            { name: 'Gives a number', uses: '1,445|1445|1,950|1950' },
            { name: 'Mentions a food group or drink', uses: 'vegetable|soda|fruit|drink', flags: 'i' },
            { name: 'No judging words', lacks: 'lazy|bad|junk|lying|diagnos|should', flags: 'i' },
            { name: 'Hands the next step to the dietitian', uses: 'please|review|dietitian|refer|assess', flags: 'i' },
          ],
          hints: [
            'Start with who and how: “I completed a 24-hour recall with Dana today.”',
            'State the numbers and the missing vegetables as facts, then ask the dietitian to review.',
          ],
          solution: 'I completed a 24-hour recall with Dana today. She was relaxed, and her portions were shown with models, so I think it is fairly reliable. Her intake totaled about 1,445 kcal against estimated needs of about 1,950. She reported no vegetables and two sodas. Her meals were breakfast, a late lunch and dinner. She raised no medical concerns. Please review before her visit.',
          review: 'Neutral, factual, names the method and the numbers, no diagnosis, ends by handing over to the dietitian.',
          after: 'That is a note a dietitian can use in thirty seconds.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why do we ask open questions and keep our face neutral during a diet recall?',
          look: ['open', 'neutral', 'honest', 'judge'],
          model: 'Leading questions and judging reactions make people hide or change what they say. Open, neutral questions get accurate facts, and the facts are what the dietitian needs.',
        },
      },
    ],
    recap: [
      'A 24-hour recall uses five passes: quick list, forgotten foods, time and place, detail, final review.',
      'Ask open questions and keep a neutral face; judgment teaches people to hide things.',
      'Collect and report; the dietitian interprets, and you flag red signs at once.',
      'An intake summary is short, factual, names the method and numbers, and hands over to the dietitian.',
    ],
    words: [
      { term: 'dietitian (RD/RDN)', means: 'a credentialed professional who assesses diets and plans nutrition care' },
      { term: '24-hour recall', means: 'an interview about everything eaten in the last day' },
      { term: 'food record', means: 'a written log of eating made as it happens' },
      { term: 'leading question', means: 'a question that hints at the answer wanted' },
      { term: 'scope of practice', means: 'the work a role is allowed to do' },
    ],
    homework: {
      deed: 'Run a five-pass 24-hour recall on yourself and write the summary',
      how: '1. Choose yesterday. 2. Do the five passes in order on paper: quick list, forgotten foods, time and place, detail with amounts, final review. 3. Look up each food in USDA FoodData Central and total the calories. 4. Write a five-line neutral summary as if for a supervisor. 5. Notice what you remembered only on the later passes. Keep the page. This is for practice on your own data, not advice. If counting food is hard for you, skip this and talk with a clinician instead.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nutr101-10',
    title: 'Planning a menu for a group',
    minutes: 13,
    goals: [
      'Scale a recipe from a few servings up to a group',
      'Build an allergen chart for a menu',
      'Check hot and cold holding temperatures against the safe ranges',
    ],
    steps: [
      {
        say: 'Our case: the cook at a senior center needs a Thursday lunch for forty. You will scale it, mark allergens and check food safety.',
        board: {
          title: 'NUTR 101 · Lesson 10: A Menu for Forty',
          lines: [
            'Scaling a recipe',
            'The nine major allergens',
            'Hot and cold holding temperatures',
            'The chart and the email to the manager',
          ],
        },
      },
      { say: 'Group menus are judged on four things at once: they taste good, fit the budget, follow nutrition goals and, above all, do not make anyone sick.' },
      { say: 'Older adults are at higher risk from foodborne illness, so a senior center is held to the strictest habits. Safety is part of nutrition here.' },
      { say: 'Tools first. Most kitchens plan in a spreadsheet, Excel or Google Sheets: one row a dish, columns for servings, cost, sodium and allergens.' },
      {
        say: 'Scaling is multiplication. Divide what you want by what the recipe makes, then multiply every ingredient by that same factor.',
        board: {
          title: 'Scaling a recipe',
          lines: [
            'Factor = servings wanted ÷ servings made',
            'Recipe serves 8; you need 40: factor 5',
            'Multiply every ingredient by 5',
            'Seasoning scales less: taste, then add',
          ],
        },
      },
      {
        solve: {
          title: 'Chicken for forty',
          prompt: 'A recipe serves 8 and uses 3 pounds of chicken. How many pounds for 40 servings?',
          answer: 15,
          unit: 'pounds',
          hints: [
            'Find the factor: 40 ÷ 8.',
            'The factor is 5.',
            '3 × 5.',
          ],
          solution: 'Factor = 40 ÷ 8 = 5. Chicken = 3 lb × 5 = 15 lb.',
          after: 'Buy a little extra for trim, and write the factor at the top of the sheet.',
        },
      },
      {
        say: 'Next, allergens. In the U.S. nine foods are the major allergens, and a menu must mark them clearly so a guest can choose safely.',
        board: {
          title: 'The nine major allergens (U.S.)',
          lines: [
            'Milk · eggs · fish · crustacean shellfish',
            'Tree nuts · peanuts',
            'Wheat · soybeans · sesame',
            'Read every label; recipes change',
          ],
        },
      },
      { say: 'Make a grid: dishes down the side, allergens across the top, an X where one is present. A guest with an allergy can then read the answer in seconds.' },
      { say: 'Never guess. If you are not sure whether a sauce holds soy or wheat, read the label of the product itself. Brands change recipes without notice.' },
      { say: 'Cross-contact matters too. A knife that cut a peanut butter sandwich cannot cut a safe one. Separate tools, clean hands, clean surfaces.' },
      {
        check: {
          ask: 'The menu has a creamy soup, a wheat roll and a peanut butter cookie. Which allergens go on the grid?',
          replies: ['Milk and peanuts only', 'Milk, wheat and peanuts', 'Wheat only', 'None, because they are common foods'],
          right: 1,
          why: 'Cream is milk, the roll is wheat, and the cookie is peanut. Common does not mean safe: common foods are where allergens hide.',
        },
      },
      {
        say: 'Now food safety. Bacteria grow fastest between 41 and 135 degrees Fahrenheit. Cold food stays at 41 or below; hot food stays at 135 or above.',
        board: {
          title: 'Temperatures (°F), per the FDA Food Code',
          lines: [
            'Cold holding: 41 or below',
            'Hot holding: 135 or above',
            'Danger zone: between 41 and 135',
            'Cook poultry to 165',
            'Two hours in the danger zone: throw it out',
          ],
        },
      },
      {
        check: {
          ask: 'A tray of cooked chicken has sat on the counter at room temperature for three hours. What is the safe action?',
          replies: ['Serve it right away', 'Reheat it and serve it', 'Throw it out', 'Put it in the cooler for tomorrow'],
          right: 2,
          why: 'Past two hours in the danger zone, bacteria may have grown and some make toxins that reheating does not destroy. Throw it out.',
        },
      },
      { say: 'Rules differ by place: some kitchens use a timed plan with written labels, but two hours is the safe default. The written plan comes first.' },
      {
        lab: {
          title: 'The temperature log',
          at: 0,
          intro: 'Come to the demonstration table. Dev has the kitchen’s temperature log for Thursday. We will read it the way an inspector would.',
          steps: [
            {
              do: 'Read the hot line',
              see: 'The soup on the steam table reads 130 °F. The chicken in the warmer reads 150 °F. The chicken salad in the cooler reads 46 °F.',
            },
            {
              do: 'Judge the soup',
              ask: 'The soup is at 130 °F. What is the problem?',
              replies: ['It is below 135 and in the danger zone', 'It is too hot', 'Nothing; 130 is fine'],
              right: 0,
              why: 'Hot food must be held at 135 or above. Reheat it quickly to 165, then hold it hot, and log what you did.',
            },
            {
              do: 'Judge the chicken salad',
              ask: 'The chicken salad is at 46 °F. What does the log show?',
              replies: ['Above the 41 limit; it needs action', 'Safe, because it is cold', 'Too cold'],
              right: 0,
              why: 'Cold food must be 41 or below. Fix the cooler, move the salad, and follow the kitchen’s plan for how long it has been warm.',
            },
          ],
          record: 'In your own words: what would you write in the log beside a bad reading?',
          after: 'Write the reading, the time, the action and your initials. A log is only useful if it is honest.',
        },
      },
      {
        solve: {
          title: 'Sodium for the lunch',
          prompt: 'Thursday’s lunch: soup 480 mg sodium, roll 200, chicken 350, green beans 120. What is the total sodium in milligrams?',
          answer: 1150,
          unit: 'mg',
          hints: [
            'Add the four items.',
            '480 + 200 = 680.',
            '680 + 350 + 120.',
          ],
          solution: '480 + 200 + 350 + 120 = 1,150 mg. One third of the 2,300 mg daily limit is about 770 mg, so this lunch runs high.',
          after: 'That is the kind of number a manager wants flagged, with a swap to suggest.',
        },
      },
      { say: 'When you write to the manager, lead with the decision you need, then the facts. Managers read on their feet, and short wins.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Draft the three-line email to the manager: the menu, the allergen grid attached, and the sodium problem with one swap.',
          example: 'Menu and grid attached. Lunch totals about 1,150 mg sodium. Swapping to low-sodium soup would bring it near 800 mg.',
        },
      },
    ],
    recap: [
      'To scale a recipe, divide servings wanted by servings made and multiply every ingredient by that factor.',
      'Mark the nine major U.S. allergens on a grid and read every label; never guess.',
      'Keep cold food at 41 °F or below and hot food at 135 °F or above; cook poultry to 165 °F.',
      'Send the manager the menu, the allergen grid and any flags in a short, plain email.',
    ],
    words: [
      { term: 'scaling factor', means: 'the number you multiply every ingredient by' },
      { term: 'major allergen', means: 'one of nine foods that cause most serious food allergic reactions' },
      { term: 'danger zone', means: 'temperatures from 41 to 135 °F where bacteria grow fast' },
      { term: 'holding temperature', means: 'the safe temperature at which prepared food is kept' },
    ],
    homework: {
      deed: 'Plan a real meal for six: scaled recipe, allergen grid and temperature card',
      how: '1. Pick a real meal you will cook for yourself and others, and a recipe that serves four. 2. In a spreadsheet, scale it to six and write the factor. 3. Make a grid of the nine major allergens for each dish, checking labels. 4. Write a small card: cold 41 °F or below, hot 135 °F or above, poultry 165 °F. 5. Email the plan to someone you are cooking for. Do not serve anyone with a known allergy without their say-so.',
      link: 'https://www.fda.gov/food/food-allergies',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nutr101-11',
    title: 'Teaching a lower-sodium plan',
    minutes: 13,
    goals: [
      'Turn a sodium goal into a daily budget a person can follow',
      'Explain a plan in plain language and check it with teach-back',
      'Stay inside the care plan and know when to refer',
    ],
    steps: [
      {
        say: 'Our case: Mr. Alvarez, 58, needs lower blood pressure. His dietitian’s care plan sets sodium at 2,000 milligrams a day. You help teach it.',
        board: {
          title: 'NUTR 101 · Lesson 11: Teaching the Plan',
          lines: [
            'The care plan sets the goal',
            'Turn it into a budget',
            'Plain language and teach-back',
            'Scope: when to refer',
          ],
        },
      },
      { say: 'Notice who owns what. The dietitian and doctor set the goal. You teach it and support it. You do not change it, and you never touch his medicines.' },
      {
        say: 'Start with where the salt really is. Most sodium is not from the shaker. It is already in packaged and restaurant food.',
        board: {
          title: 'The “salty six” (CDC)',
          lines: [
            'Breads and rolls · Pizza',
            'Sandwiches · Cold cuts and cured meats',
            'Soup · Burritos and tacos',
            'Read labels: sodium varies a lot between brands',
          ],
        },
      },
      { say: 'He has also told you something useful: he eats lunch out four days a week. A plan that ignores that will fail by Wednesday.' },
      { say: 'A budget helps more than a rule. “Eat less salt” is vague. “About 500 milligrams a meal” is something a person can count and plan.' },
      {
        solve: {
          title: 'The daily budget',
          prompt: 'The goal is 2,000 mg a day. Mr. Alvarez eats three meals at about 500 mg each. How many mg are left for snacks and drinks?',
          answer: 500,
          unit: 'mg',
          hints: [
            'Multiply 3 meals by 500.',
            '3 × 500 = 1,500.',
            '2,000 − 1,500.',
          ],
          solution: '3 × 500 = 1,500 mg for meals. 2,000 − 1,500 = 500 mg left for snacks and drinks.',
        },
      },
      { say: 'Offer swaps, not bans: low-sodium soup, rinsed canned beans, lemon, vinegar, garlic and herbs for flavor. People keep a plan that tastes good.' },
      {
        solve: {
          title: 'What a swap adds up to',
          prompt: 'Mr. Alvarez swaps a 900 mg lunch item for one with 300 mg every day. How many milligrams of sodium does he save in a week?',
          answer: 4200,
          unit: 'mg',
          hints: [
            'Find the daily saving first.',
            '900 − 300 = 600 mg a day.',
            '600 × 7.',
          ],
          solution: '900 − 300 = 600 mg a day. 600 × 7 = 4,200 mg a week from one swap.',
          after: 'Small, steady swaps beat big promises. Tell him that number; it motivates.',
        },
      },
      { say: 'One safety point: many salt substitutes use potassium chloride, unsafe with kidney disease or some blood pressure medicines. Ask a clinician first.' },
      {
        check: {
          ask: 'Mr. Alvarez asks, “Can I just use that potassium salt substitute?” What do you say?',
          replies: ['“Yes, it is always better than salt.”', '“Please ask your doctor or dietitian first, and I will note the question.”', '“No, never.”', '“Use as much as you like.”'],
          right: 1,
          why: 'Potassium chloride can be unsafe for some people and medicines. It is a medical question, so you refer it and write it down.',
        },
      },
      {
        say: 'How you teach matters as much as what. Aim for plain words at about a sixth-grade reading level, short sentences, and one or two actions at a time.',
        board: {
          title: 'Teaching well',
          lines: [
            'Ask permission: “May I share some ideas?”',
            'Use plain words; avoid medical jargon',
            'One or two actions, not ten',
            'Teach-back: “Tell me how you will do this”',
          ],
        },
      },
      {
        say: 'Meet him where he is. Motivational interviewing is a respectful way to talk about change, and its steps are easy to remember.',
        board: {
          title: 'OARS: talking about change',
          lines: [
            'Open questions: “What worries you about salt?”',
            'Affirm: “You already read labels. That is a start.”',
            'Reflect: “So lunch out is the hard part.”',
            'Summarize: pull together what he said',
          ],
        },
      },
      { say: 'Let him pick the first change. A goal he chooses is one he keeps. Your job is to ask, listen and offer, not to push.' },
      { say: 'Teach-back checks your teaching, not his memory. You say, “I want to be sure I explained it well. How will you shop for soup this week?”' },
      {
        check: {
          ask: 'After your talk, which question best checks that Mr. Alvarez understood?',
          replies: ['“Do you understand?”', '“Any questions?”', '“Can you tell me how you will choose a soup next time?”', '“You got all that, right?”'],
          right: 2,
          why: 'Teach-back asks him to say it in his own words. People answer “yes” to the others even when they are lost.',
        },
      },
      {
        code: {
          title: 'A plain-language handout line',
          kind: 'write',
          prompt: 'Rewrite this for a patient handout in plain words, two to four short sentences: “Sodium restriction is advised to reduce hypertension.” Include a number.',
          starter: 'Sodium restriction is advised to reduce hypertension.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Uses the word salt', uses: '\\bsalt\\b', flags: 'i' },
            { name: 'Gives a number in mg', uses: '2,000|2000|500', flags: 'i' },
            { name: 'No medical jargon', lacks: 'hypertension|restrict|sodium intake|adherence', flags: 'i' },
          ],
          hints: [
            'Say what to do, not what is advised: “Aim for less salt each day.”',
            'Give the goal: “Stay near 2,000 mg of sodium a day,” and one easy tip.',
          ],
          solution: 'Too much salt can raise your blood pressure. Your goal is about 2,000 mg of sodium a day. Check the label on soups, breads and deli meats, and pick the lower number.',
          review: 'Plain words, short sentences, a concrete number, one easy action; no jargon.',
          after: 'A sixth grader could follow that. That is the test.',
        },
      },
      { say: 'Write down what he agreed to, in his words, and give him a copy. A plan on paper survives a busy week better than a plan remembered.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why does a care plan give you a number and swaps, instead of just “eat less salt”?',
          look: ['budget', 'swap', 'number', 'plain'],
          model: 'A number lets a person count and plan, and swaps give them something to do instead of just giving up foods. Vague advice is hard to follow and easy to forget.',
        },
      },
    ],
    recap: [
      'The dietitian and doctor set the goal; you teach it and refer medical questions.',
      'Turn a daily goal into a meal-by-meal budget, and offer swaps rather than bans.',
      'Most sodium is in packaged and restaurant food: bread, pizza, cold cuts, soup, sandwiches, burritos.',
      'Teach in plain words, a few actions at a time, and check with teach-back.',
    ],
    words: [
      { term: 'care plan', means: 'the written plan of goals and steps for one patient' },
      { term: 'teach-back', means: 'asking a person to explain the plan in their own words' },
      { term: 'health literacy', means: 'how well a person can understand health information' },
      { term: 'referral', means: 'sending a question to the right professional' },
    ],
    homework: {
      deed: 'Make a one-page plain-language low-sodium handout and test it',
      how: '1. Write a one-page handout with a 2,000 mg daily goal, a three-meal budget, five swaps and one line about asking a clinician before salt substitutes. 2. Use short sentences and common words. 3. Ask a friend or family member to read it, then ask them to tell you back how they would shop. 4. Fix anything they stumbled on. Do not give anyone medical advice.',
      link: 'https://www.myplate.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nutr101-12',
    title: 'Writing it up: the note and the handoff',
    minutes: 13,
    goals: [
      'Name the four steps of the nutrition care process note',
      'Write a nutrition problem as a PES statement',
      'Hand a case to a colleague in a clear, short report',
    ],
    steps: [
      {
        say: 'Our case closes today: Mr. Alvarez’s visit is done, and the work must be written up and handed on. In health care, what is not written is not done.',
        board: {
          title: 'NUTR 101 · Lesson 12: Notes and Handoffs',
          lines: [
            'The note: ADIME',
            'The problem statement: PES',
            'The handoff: SBAR',
            'Rules of a good chart',
          ],
        },
      },
      {
        say: 'Dietitians chart in a standard pattern called ADIME. It comes from the nutrition care process, so any colleague can find what they need.',
        board: {
          title: 'ADIME',
          lines: [
            'A: Assessment: what the facts are',
            'D: Diagnosis: the nutrition problem',
            'I: Intervention: what will be done',
            'M: Monitoring and evaluation: how we will know',
          ],
        },
      },
      { say: 'The dietitian writes the diagnosis and the plan. You will often draft the facts and read the finished note, so you must know how every part is built.' },
      { say: 'Intervention is what will be done: teach a budget, offer swaps, give a handout. Monitoring says how we will know: a repeat recall in two weeks.' },
      { say: 'Assessment is facts only: his recall, his lab values as the chart shows them, his goal. If it is not measured or reported, it does not go in.' },
      {
        say: 'The nutrition diagnosis is written in one sentence, in a fixed pattern called PES: the problem, its cause, and the evidence for it.',
        board: {
          title: 'PES statement',
          lines: [
            'P: the Problem, in standard words',
            'E: related to the Etiology (the cause)',
            'S: as evidenced by the Signs and symptoms',
            'Example: Excessive mineral intake (sodium) related to frequent',
            'restaurant meals as evidenced by recall of 3,800 mg',
          ],
        },
      },
      { say: 'Standard terms exist for problems nutrition can fix, such as excessive mineral intake, with sodium named. The dietitian chooses the term.' },
      { say: 'A PES names a problem food can help with. “Noncompliant” is not a problem; it blames the patient. Say what is happening and why.' },
      {
        check: {
          ask: 'Which part of a PES statement is the evidence, such as “recall of 3,800 mg sodium”?',
          replies: ['The problem', 'The etiology', 'The signs and symptoms', 'The plan'],
          right: 2,
          why: 'S is the signs and symptoms: the measured or reported facts that back up the problem. E is the cause, and P names the problem.',
        },
      },
      {
        solve: {
          title: 'How far over the goal?',
          prompt: 'Mr. Alvarez’s recall shows 3,800 mg of sodium a day. His goal is 2,000 mg. His intake is what percent of the goal?',
          answer: 190,
          unit: '%',
          hints: [
            'Divide his intake by the goal.',
            '3,800 ÷ 2,000 = 1.9.',
            '1.9 as a percent.',
          ],
          solution: '3,800 ÷ 2,000 = 1.9, which is 190% of the goal, nearly double.',
        },
      },
      {
        code: {
          title: 'A PES statement',
          kind: 'write',
          prompt: 'Draft one PES sentence for Mr. Alvarez: sodium problem, cause (frequent restaurant and packaged meals), evidence (recall about 3,800 mg against a 2,000 mg goal).',
          starter: 'Mr. Alvarez is noncompliant with his salt.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Has the “related to” cause', uses: 'related to', flags: 'i' },
            { name: 'Has the “as evidenced by” evidence', uses: 'as evidenced by', flags: 'i' },
            { name: 'Names the numbers', uses: '3,800|3800' },
            { name: 'Does not blame him', lacks: 'noncompliant|non-compliant|lazy|refuses|fault', flags: 'i' },
          ],
          hints: [
            'Pattern: Problem related to cause as evidenced by evidence.',
            'Start “Excessive mineral intake (sodium) related to …”',
          ],
          solution: 'Excessive mineral intake (sodium) related to frequent restaurant and packaged meals as evidenced by a 24-hour recall of about 3,800 mg sodium against a care plan goal of 2,000 mg.',
          review: 'One sentence in P-E-S order, factual, numbers included, no blame.',
          after: 'Problem, cause, evidence. A dietitian can finish it from there.',
        },
      },
      {
        say: 'Last, the handoff. When a shift ends or a client moves to another clinician, you pass the case on in four short parts called SBAR.',
        board: {
          title: 'SBAR',
          lines: [
            'S: Situation: who, and what is happening now',
            'B: Background: the relevant facts',
            'A: Assessment: what you think is going on',
            'R: Recommendation: what you ask for next',
          ],
        },
      },
      { say: 'Example: “Mr. Alvarez, 58, finished sodium teaching. His recall is near 3,800 mg. I think swaps come next. Can he return in two weeks?”' },
      {
        say: 'Rules of a good chart: dated and signed, facts not opinions, no private jokes, only what is needed. Your supervisor signs what is outside your role.',
        board: {
          title: 'A good chart is',
          lines: [
            'Dated, timed and signed',
            'Factual and specific, not vague',
            'Free of blame and slang',
            'Limited to what the next reader needs',
          ],
        },
      },
      {
        check: {
          ask: 'Which handoff line is the Recommendation in an SBAR?',
          replies: ['“Mr. Alvarez, 58, is here for a sodium visit.”', '“His recall averages 3,800 mg of sodium.”', '“I think he is overwhelmed by the changes.”', '“Please book a two-week follow-up to check his swaps.”'],
          right: 3,
          why: 'R is what you ask for next. The first is the situation, the second the background, and the third your assessment.',
        },
      },
      { say: 'Last, close the loop. If you hand off, ask the other person to repeat the key point back. A handoff that is not confirmed may not have happened.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write a four-line SBAR for a case of your own, real or made up. Keep each line to one sentence.',
          example: 'S: Client new today. B: Recall shows no vegetables. A: Needs more fiber. R: Please review before the visit.',
        },
      },
    ],
    recap: [
      'ADIME has four parts: assessment, diagnosis, intervention, monitoring and evaluation.',
      'A PES statement is Problem related to Etiology as evidenced by Signs and symptoms, with no blame.',
      'SBAR hands a case on in four lines: situation, background, assessment, recommendation.',
      'A good chart is dated, signed, factual and limited to what the next reader needs.',
    ],
    words: [
      { term: 'ADIME', means: 'assessment, diagnosis, intervention, monitoring and evaluation' },
      { term: 'PES statement', means: 'problem, etiology and signs written as one sentence' },
      { term: 'SBAR', means: 'situation, background, assessment, recommendation: a short handoff' },
      { term: 'etiology', means: 'the cause of a problem' },
      { term: 'handoff', means: 'passing a case to another person' },
    ],
    homework: {
      deed: 'Write an ADIME note and an SBAR for a made-up case',
      how: '1. Invent a client or use your own lesson 9 recall as the data; use no real person’s details. 2. Write four short ADIME lines: assessment facts, one PES statement, one intervention, one way to monitor. 3. Write a four-line SBAR for handing the case on. 4. Check every line: facts only, no blame, no medical advice outside a dietitian’s role. Keep both pages.',
      link: 'https://www.eatright.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nutr101-13',
    title: 'Project: plan your three-day food report',
    minutes: 13,
    goals: [
      'Pick a clear question and two measures for your own eating',
      'Set targets from your own numbers',
      'Write a plan another person could follow',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you carry one real project, in your own life, and you keep it. It is a three-day food report on your own eating.',
        board: {
          title: 'NUTR 101 · Lesson 13: Plan the Report',
          lines: [
            'The project: a three-day food report',
            'Choose a question and two measures',
            'Set your targets',
            'Write the plan',
          ],
        },
      },
      {
        say: 'Here is the whole road. Plan it today. Log three days next. Then check the data and pick one change. Last, finish and show the report.',
        board: {
          title: 'The four steps',
          lines: [
            '13 Plan: question, measures, targets, schedule',
            '14 Do: log three days honestly',
            '15 Check: find the gap, choose one change',
            '16 Finish: one page, shown to someone',
          ],
        },
      },
      { say: 'Why three days and not one? One day is noise: a party, a flu, a rush. Three days shows a pattern. Make one a weekend day.' },
      { say: 'Start with a question you actually care about. “Am I getting enough fiber?” “Am I near the sodium limit?” “Do I eat vegetables on busy days?”' },
      { say: 'Then choose only two measures to answer it. Counting everything makes a report no one finishes. Two numbers, done well, beat ten done badly.' },
      {
        say: 'Good measures come straight from this class: calories, fiber, sodium, added sugars, protein, or cups of fruit and vegetables.',
        board: {
          title: 'Question → two measures',
          lines: [
            'Enough fiber? → grams of fiber, cups of vegetables',
            'Near the sodium limit? → mg sodium, restaurant meals',
            'Enough protein? → grams of protein, meals with protein',
            'Too much sugar? → grams of added sugars, sweet drinks',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question is clear enough to answer with a three-day log?',
          replies: ['“Am I healthy?”', '“Do I get enough fiber on busy days?”', '“What is the perfect diet?”', '“Why am I tired?”'],
          right: 1,
          why: 'It names a nutrient and a situation, so two measures can answer it. The others are too big, or are medical questions a log cannot settle.',
        },
      },
      { say: 'A word of care. If counting food stresses you, or eating has been hard for you, do a no-numbers food-group version, or talk with a clinician instead.' },
      { say: 'Next, targets. Use what Unit 2 taught: estimate your calories with Mifflin-St Jeor, then take your fiber, sodium and added sugars from it.' },
      {
        solve: {
          title: 'A sample calorie target',
          prompt: 'A woman is 22, weighs 60 kg and is 165 cm tall, and is lightly active (× 1.375). Using the women’s equation, about how many calories a day?',
          answer: 1870,
          unit: 'kcal',
          tolerance: 6,
          hints: [
            'Women: 10 × kg + 6.25 × cm − 5 × age − 161.',
            '600 + 1,031 − 110 − 161 = about 1,360 at rest.',
            '1,360 × 1.375.',
          ],
          solution: '600 + 1,031.25 − 110 − 161 = 1,360.25 at rest. × 1.375 = about 1,870 kcal a day.',
        },
      },
      {
        solve: {
          title: 'A sample fiber target',
          prompt: 'At about 1,870 calories, the fiber target is 14 g per 1,000 calories. About how many grams of fiber a day?',
          answer: 26,
          unit: 'grams',
          tolerance: 1,
          hints: [
            'Scale 14 g by how many thousands of calories.',
            '1,870 ÷ 1,000 = 1.87.',
            '14 × 1.87.',
          ],
          solution: '1,870 ÷ 1,000 = 1.87. 14 g × 1.87 = about 26 g of fiber a day.',
        },
      },
      { say: 'This is your project, not a test. Nobody grades what you eat. The goal is to learn how to look at eating with numbers and kindness.' },
      { say: 'Pick days that are ordinary for you. A week of travel or illness makes a poor sample, so move the dates if you need to.' },
      { say: 'Choose your tool now, so the three days are easy. A free database like USDA FoodData Central, a free app, or paper plus a spreadsheet all work.' },
      {
        say: 'Set up the sheet before the first meal. One row per food, with the same columns every time, makes the analysis almost automatic.',
        board: {
          title: 'The log sheet',
          lines: [
            'Day · Time · Food and brand · Amount',
            'Calories · Your two measures',
            'Notes: “guess,” “restaurant,” “shared”',
            'Totals row at the bottom of each day',
          ],
        },
      },
      {
        check: {
          ask: 'Why set up the sheet before you begin eating and logging?',
          replies: ['So you can edit past days later', 'So every entry has the same columns and the analysis is easy', 'Because apps require it', 'So you can skip the weekend'],
          right: 1,
          why: 'A consistent layout means every day can be added, averaged and compared without rework. Fixing a messy log afterwards is where projects die.',
        },
      },
      {
        code: {
          title: 'Write the plan',
          kind: 'write',
          prompt: 'Write four to eight sentences: your question, your two measures, your tool, and the three days you will log, including a weekend day.',
          starter: 'I will track my food.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Says three days', uses: 'three days|3 days|three-day', flags: 'i' },
            { name: 'Names a measure', uses: 'fiber|sodium|vegetable|protein|added sugar|calorie', flags: 'i' },
            { name: 'Names a tool', uses: 'spreadsheet|app|FoodData|notebook|paper', flags: 'i' },
            { name: 'Includes a weekend day', uses: 'weekend|saturday|sunday', flags: 'i' },
          ],
          hints: [
            'Open with the question in one sentence.',
            'Then give the two measures, the tool, and which days: two weekdays and one weekend day.',
          ],
          solution: 'My question is whether I get enough fiber on busy days. I will measure two things: grams of fiber and cups of vegetables. I will log in a spreadsheet, using USDA FoodData Central for the numbers. The three days are Wednesday, Thursday and Saturday, so one is a weekend day. My target is about 26 grams of fiber a day, from the equation. I will write a note beside any guess.',
          review: 'A clear question, two measures, a tool, three named days with a weekend, and a target from the class.',
          after: 'A plan a stranger could follow. That is the standard.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write what you expect the log to show, before you log. Later you will compare it with what you find.',
          example: 'I expect I get about 15 g of fiber, mostly low on weekdays when I skip breakfast.',
        },
      },
    ],
    recap: [
      'The project is a three-day food report on your own eating, in four steps: plan, do, check, finish.',
      'Choose one clear question and only two measures; log two weekdays and one weekend day.',
      'Targets come from Unit 2: calories from the equation, then fiber, sodium or added sugars from it.',
      'Set up one consistent sheet before the first meal, and use a food-group version if counting is stressful.',
    ],
    words: [
      { term: 'measure', means: 'a number you track to answer a question' },
      { term: 'target', means: 'the number you compare your log against' },
      { term: 'log', means: 'a record of what you ate, kept as you go' },
      { term: 'pattern', means: 'something that repeats across days' },
    ],
    homework: {
      deed: 'Write the plan for your three-day food report and set your targets',
      how: '1. Write your question and choose two measures. 2. Work out your calorie estimate and your targets for your two measures. 3. Choose your tool and set up a sheet with one row per food and a totals row per day. 4. Pick your three days, including one weekend day. 5. Write the plan in four to eight sentences and write what you expect to find. If counting numbers is stressful, plan a food-group version instead.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nutr101-14',
    title: 'Project: log three days honestly',
    minutes: 13,
    goals: [
      'Record food as you eat it, with real amounts',
      'Handle recipes, restaurant meals and guesses honestly',
      'Total and average your days',
    ],
    steps: [
      {
        say: 'Today you do the project: three days of logging. The skill is not clever. It is honesty and consistency, and I will show you where logs go wrong.',
        board: {
          title: 'NUTR 101 · Lesson 14: Log Honestly',
          lines: [
            'Log as you eat, not at night',
            'Measure instead of guessing',
            'Recipes, restaurants and guesses',
            'Total and average',
          ],
        },
      },
      { say: 'Before you start, check the data you will use. Different database entries for one food can differ a lot, so choose the one that matches your brand.' },
      { say: 'Rule one: log as you eat. Memory at ten at night forgets the handful of nuts at four, the splash of oil and the second cup of coffee with milk.' },
      { say: 'Rule two: record amounts, not impressions. “A bowl” could be 30 grams or 90. Measure for a day and you will learn your real portions.' },
      {
        say: 'Common places where numbers go missing or go wrong:',
        board: {
          title: 'Where logs go wrong',
          lines: [
            'Drinks, oils, spreads and sauces left out',
            'Cooked weight entered as raw, or the reverse',
            'The wrong database entry for the brand',
            'Bites, tastes and shared plates forgotten',
          ],
        },
      },
      {
        solve: {
          title: 'A bigger pour than the label',
          prompt: 'A cereal label says 110 calories per 30 g serving. You pour 60 g. How many calories is your bowl?',
          answer: 220,
          unit: 'kcal',
          hints: [
            'How many servings is 60 g, if a serving is 30 g?',
            '60 ÷ 30 = 2 servings.',
            '2 × 110.',
          ],
          solution: '60 ÷ 30 = 2 servings. 2 × 110 = 220 kcal. The label is true for the serving; you ate two.',
          after: 'This is the most common error in real food logs. Now you will not make it.',
        },
      },
      {
        say: 'For a home recipe, log each ingredient once, add them up and divide by the servings. Then log your serving, not the whole pot.',
        board: {
          title: 'Logging a recipe',
          lines: [
            'List every ingredient with its amount',
            'Add up the calories and your two measures',
            'Divide by the number of servings',
            'Log your serving; note “homemade”',
          ],
        },
      },
      { say: 'Be careful with cooking fats. A tablespoon of oil is about 120 calories and vanishes from memory the moment the pan is wiped.' },
      { say: 'For a restaurant meal, use the restaurant’s posted nutrition if it has one, and note “restaurant.” Otherwise pick a close entry and mark it a guess.' },
      {
        check: {
          ask: 'You cannot find the exact food in the database. What is the honest move?',
          replies: ['Skip it so the log stays clean', 'Pick a close entry, and write “guess” in the notes', 'Make up a number you like', 'Stop logging that day'],
          right: 1,
          why: 'A close entry marked as a guess keeps the day nearly complete and tells the reader how much to trust it. Skipped foods quietly lower your totals.',
        },
      },
      { say: 'Logging changes what you eat. People often eat a little better while watching. Note it. It is a limit of the method, not a failure.' },
      {
        say: 'Keep every entry in the same format. A day is a stack of lines you can add, so each line needs the same pieces.',
        board: {
          title: 'One good line',
          lines: [
            'Wed · 12:30 · Turkey sandwich, whole wheat · 1 sandwich',
            'Calories 380 · Fiber 5 g',
            'Note: “restaurant, guess”',
            'Day total goes at the bottom',
          ],
        },
      },
      {
        check: {
          ask: 'You made soup for four and ate one bowl. How do you log it?',
          replies: ['Log the whole pot as your food', 'Add up the ingredients, divide by four, and log one serving', 'Log nothing, since it is homemade', 'Log only the broth'],
          right: 1,
          why: 'Total the ingredients, divide by the number of servings, and log your serving. Logging the whole pot would multiply your day by four.',
        },
      },
      { say: 'Do not “save up” for the log, skip meals to look good, or tidy a day afterwards. The report is for you. A false log answers a question nobody asked.' },
      { say: 'At the end of each day, spend two minutes on a review. Add the totals and read the day once for anything missing.' },
      {
        lab: {
          title: 'Find what the log missed',
          at: 0,
          intro: 'Come to the demonstration table. Dev logged one day and thinks it is complete. Let us read it like a careful analyst.',
          steps: [
            {
              do: 'Read the day',
              see: 'Black coffee, toast with butter, a salad with dressing, pasta with sauce, an apple. Total logged: 1,100 calories. The estimated need is about 2,000.',
            },
            {
              do: 'Judge the total',
              ask: 'The log is 1,100 kcal against needs near 2,000. What is the most useful conclusion?',
              replies: ['Dev ate perfectly', 'Probably missed foods or amounts; check before trusting it', 'Dev must be fasting', 'The estimate is wrong'],
              right: 1,
              why: 'A day far under needs usually means missing items or small amounts. Re-check for oils, drinks, snacks and portions before drawing conclusions.',
            },
            {
              do: 'Find the likely holes',
              ask: 'Which foods are most likely to be missing from a log like this?',
              replies: ['Cooking oil, dressing amounts and snacks', 'Water', 'The apple'],
              right: 0,
              why: 'Oils and dressings are dense in calories and easily forgotten, and snacks are eaten without thinking.',
            },
          ],
          record: 'In your own words: how would you check your own log for missing foods?',
          after: 'Always sanity-check the total against your estimate. It is your best quality control.',
        },
      },
      {
        solve: {
          title: 'Average your three days',
          prompt: 'Three logged days came to 1,850, 2,100 and 1,700 calories. What is the average per day?',
          answer: 1883,
          unit: 'kcal',
          tolerance: 2,
          hints: [
            'Add the three days, then divide by three.',
            '1,850 + 2,100 + 1,700 = 5,650.',
            '5,650 ÷ 3.',
          ],
          solution: '1,850 + 2,100 + 1,700 = 5,650. 5,650 ÷ 3 = about 1,883 kcal a day.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why log as you eat and mark guesses, instead of tidying the log at the end of the day?',
          look: ['memory', 'honest', 'guess', 'accurate'],
          model: 'Memory fades and people forget small foods, so logging as you eat is more accurate. Marking guesses tells the reader how much to trust the numbers, and a tidied log answers a question about someone who did not exist.',
        },
      },
    ],
    recap: [
      'Log as you eat and record amounts; measure for a day to learn your real portions.',
      'Scale labels to what you ate: if you poured two servings, count two servings.',
      'Mark guesses, log recipes by ingredient and serving, and note restaurant meals.',
      'Compare each day’s total with your estimate: a big gap usually means missing foods.',
    ],
    words: [
      { term: 'logging', means: 'writing down food as it is eaten' },
      { term: 'portion', means: 'the amount of a food you actually eat' },
      { term: 'sanity check', means: 'a quick test of whether a number is believable' },
      { term: 'average', means: 'the total divided by the number of days' },
    ],
    homework: {
      deed: 'Log your three days and total each one',
      how: '1. Begin your three-day log today, or on the days you planned. 2. Log each food as you eat it, with amounts; measure for at least one day. 3. Mark any guess in the notes column. 4. At the end of each day, total your calories and your two measures. 5. Compare each day’s calories with your estimate and note any day that looks too low or too high. Keep the sheet. If counting food stresses you, log food groups instead, or stop and talk with a clinician.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nutr101-15',
    title: 'Project: find the gap and choose one change',
    minutes: 13,
    goals: [
      'Average your days and compare them with your targets',
      'Check your data for errors before trusting it',
      'Write one small, measurable change',
    ],
    steps: [
      {
        say: 'You have three days of data. Today you check it, find your biggest gap and choose one small change. Analysis is where a log becomes a decision.',
        board: {
          title: 'NUTR 101 · Lesson 15: Find the Gap',
          lines: [
            'Check the data first',
            'Average and compare with the target',
            'Find the biggest gap',
            'Choose one change you can measure',
          ],
        },
      },
      { say: 'First, check the data. Look at each day’s total. A day far under your estimate probably missed foods; a day far over may hold a double entry.' },
      { say: 'Also check units. Fiber in grams and sodium in milligrams get mixed up easily, and a thousand-fold slip ruins an average.' },
      { say: 'Look for outliers: one huge number on one line. A typo can turn 2 grams of fiber into 20. Read every big number against the food beside it.' },
      {
        say: 'Then average your measures across the three days and compare each average with its target. A percent of target makes unlike measures easy to compare.',
        board: {
          title: 'Average, then percent of target',
          lines: [
            'Fiber, three days: 15, 18, 12 grams',
            'Average: (15 + 18 + 12) ÷ 3 = 15 g',
            'Target: 25 g',
            'Percent of target: 15 ÷ 25 = 60%',
          ],
        },
      },
      {
        solve: {
          title: 'Average fiber',
          prompt: 'Your fiber over three days was 15, 18 and 12 grams. What is the average per day?',
          answer: 15,
          unit: 'grams',
          hints: [
            'Add the three days, then divide by 3.',
            '15 + 18 + 12 = 45.',
            '45 ÷ 3.',
          ],
          solution: '15 + 18 + 12 = 45. 45 ÷ 3 = 15 g a day.',
        },
      },
      {
        solve: {
          title: 'Percent of target',
          prompt: 'The average is 15 g of fiber and the target is 25 g. What percent of the target did you reach?',
          answer: 60,
          unit: '%',
          hints: [
            'Divide the average by the target.',
            '15 ÷ 25 = 0.6.',
            '0.6 as a percent.',
          ],
          solution: '15 ÷ 25 = 0.6, which is 60% of the fiber target.',
          after: 'Sixty percent is a gap. Now what do you do about it?',
        },
      },
      {
        check: {
          ask: 'Your sodium averages 130% of target and your fiber 60%. Which is the “biggest gap”?',
          replies: ['Sodium, because it is over', 'Fiber, because it is furthest from target by percent', 'Neither; both are fine', 'They are equal'],
          right: 1,
          why: 'Sodium is 30 points over and fiber is 40 points under. Both matter, but on this measure fiber is the farthest from its target.',
        },
      },
      { say: 'A gap can be good news. If your sodium sits at 80% of its limit, write that down and keep doing it. A report can celebrate too.' },
      { say: 'Do not try to fix everything. Pick one gap, and make it the one you most want to change, not only the largest.' },
      { say: 'Small is not weak. A change you keep for a year beats a big overhaul that ends in two weeks. Make it easy to do on your worst day.' },
      { say: 'Then make the change small, specific and countable. “Eat healthier” cannot be checked. “Add one cup of vegetables at lunch on five days” can.' },
      {
        say: 'A good change has a clear action, a number, and a way to check it a week later. Write it in one sentence.',
        board: {
          title: 'A change you can check',
          lines: [
            'Action: add a fruit and a vegetable to lunch',
            'Number: five days this week',
            'Check: log fiber on those days',
            'Not: “eat better” or “try to eat more fiber”',
          ],
        },
      },
      {
        check: {
          ask: 'Which change is the best-written for a fiber gap?',
          replies: ['I will try to eat better', 'I will have oatmeal with fruit for breakfast on five weekdays', 'I will cut all carbs', 'I will maybe add some beans'],
          right: 1,
          why: 'It has an action, a number and a time frame, so next week you can say whether it happened. The others are vague or extreme.',
        },
      },
      {
        say: 'Honesty about limits belongs in the analysis. Three days is a small sample, and you were watching yourself. Say so in your report.',
        board: {
          title: 'Limits to state',
          lines: [
            'Three days is a small sample',
            'Some amounts were guesses',
            'Logging can change what you eat',
            'Database numbers are averages',
          ],
        },
      },
      {
        code: {
          title: 'Write your change',
          kind: 'write',
          prompt: 'Write one to three sentences: the one change you will make this week, as an action, a number and a way to check it.',
          starter: 'I will try to eat better.',
          tests: [
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Starts with a commitment', uses: 'I will', flags: 'i' },
            { name: 'Gives a number', uses: '\\d|one|two|three|four|five|six|seven' , flags: 'i' },
            { name: 'Gives a time frame', uses: 'days|week|each|every|daily', flags: 'i' },
            { name: 'Says how it will be checked', uses: 'log|check|track|measure|count', flags: 'i' },
            { name: 'No vague wording', lacks: 'try to|maybe|healthier|eat better|more healthy', flags: 'i' },
          ],
          hints: [
            'Use the pattern: I will [action] on [number] days this week, and I will check it by logging.',
            'Say what, how many days, and how you will know.',
          ],
          solution: 'I will add a piece of fruit and a cup of vegetables to my lunch on five days this week. I will log my fiber on those days and check whether I reach about 25 grams.',
          review: 'One action, a number, a time frame and a check, with no vague wording.',
          after: 'That change can be proven or disproven in a week. That is what makes it real.',
        },
      },
      { say: 'When you pick the change, also pick the day you will re-check it. Put that date on your calendar now, so the report gets finished.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Compare what you expected to find (from lesson 13) with what the log showed. What surprised you?',
          example: 'I expected low fiber on weekdays; I did not expect the weekend to be lower still.',
        },
      },
    ],
    recap: [
      'Check data before trusting it: far-off days and huge single numbers are usually errors.',
      'Average each measure across the days and compare it with its target as a percent.',
      'Pick one gap and one small change with an action, a number and a way to check.',
      'State the limits: a small sample, guesses, and the effect of watching yourself.',
    ],
    words: [
      { term: 'outlier', means: 'a number far from the others, often a mistake' },
      { term: 'percent of target', means: 'an average divided by its target' },
      { term: 'gap', means: 'the distance between what you do and your target' },
      { term: 'sample', means: 'the small set of days that stands for the whole' },
    ],
    homework: {
      deed: 'Analyze your three days and write one measurable change',
      how: '1. Re-read each day for typos and missing foods; fix what you can and note the rest. 2. Average your two measures over the three days. 3. Compute each as a percent of its target. 4. Name your biggest gap. 5. Write one change as an action, a number and a way to check, and begin it. 6. Write two sentences about the limits of your data. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nutr101-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Assemble a clear one-page report with a result',
      'Turn the project into a résumé line and a thirty-second answer',
      'Name the next steps in learning and careers',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish the report, learn to show it, and look at where to go next. A project nobody sees is half done.',
        board: {
          title: 'NUTR 101 · Lesson 16: Finish and Show',
          lines: [
            'The one-page report',
            'Did the change work?',
            'The résumé line and the interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First, did the change work? After a week, re-check the same measure. Compare the number with the first average, and say plainly what happened.',
        board: {
          title: 'Before and after',
          lines: [
            'Before: fiber averaged 15 g a day',
            'After the change: 24 g a day over the week',
            'Change: 24 − 15 = 9 g',
            'Percent change: 9 ÷ 15 = 60%',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change',
          prompt: 'Fiber went from 15 g a day to 24 g a day. By what percent did it rise?',
          answer: 60,
          unit: '%',
          hints: [
            'Percent change is the change divided by the starting number.',
            '24 − 15 = 9.',
            '9 ÷ 15 = 0.6.',
          ],
          solution: '24 − 15 = 9. 9 ÷ 15 = 0.6, so fiber rose 60%.',
        },
      },
      { say: 'If it did not work, that is a result too. Say what got in the way and what you would change. An honest “no” beats a rosy “yes.”' },
      {
        say: 'Now the report. One page, in a fixed order, so a reader finds each answer in seconds.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and why you asked it',
            'Method: three days, tool, targets',
            'Results: a small table of averages versus targets',
            'The change, and what happened after a week',
            'Limits and your next step',
          ],
        },
      },
      { say: 'Put your name and the dates at the top. A report without dates cannot be compared with next year’s, and you may want that.' },
      { say: 'Make the table do the work. Three columns: measure, your average, the target. A reader should get the point without reading a single sentence.' },
      { say: 'Keep your words plain and your claims small. “My fiber averaged 60% of my target” is true. “I fixed my diet” is a claim your data cannot back.' },
      {
        check: {
          ask: 'Which sentence belongs in an honest report?',
          replies: ['“This proves the plan works for everyone.”', '“In three days my fiber averaged 15 g, 60% of my target; a small sample.”', '“I now eat perfectly.”', '“Everyone should do this.”'],
          right: 1,
          why: 'It states a result with its limit. A three-day record of one person cannot prove anything about everyone.',
        },
      },
      { say: 'Then show it to a real person: a friend, a family member, a teacher, a clinic volunteer coordinator. Ask one question: “What is unclear?”' },
      {
        say: 'This project can go on a résumé, honestly worded. Use a verb, a number and a result, and call it what it is: a personal project.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Responsible for nutrition project”',
            'Better: “Logged and analyzed a three-day food record against',
            'Dietary Guidelines targets; raised fiber from 15 g to 24 g',
            'a day in one week with a lunch change”',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for a résumé: a verb, a number and a result from a personal food-analysis project. Do not call yourself an expert or a nutritionist.',
          starter: 'Responsible for nutrition stuff.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Names the topic', uses: 'fiber|sodium|vegetable|protein|added sugar|calorie|nutrition', flags: 'i' },
            { name: 'Starts with an action', uses: 'logged|analyzed|tracked|compared|measured|raised|reduced', flags: 'i' },
            { name: 'No empty or inflated words', lacks: 'responsible for|helped with|nutritionist|expert|cured|diagnos', flags: 'i' },
          ],
          hints: [
            'Begin with a past-tense verb such as “Logged” or “Analyzed.”',
            'Include a before and after number, like 15 g to 24 g.',
          ],
          solution: 'Logged and analyzed a three-day food record against Dietary Guidelines targets, then raised daily fiber from 15 g to 24 g in one week by changing lunch.',
          review: 'Action verb, concrete numbers, a result, honest scope, no inflated titles.',
          after: 'A hiring manager can picture that. It is specific and true.',
        },
      },
      { say: 'For an interview, say it in thirty seconds: the situation, what you did, and what happened. Practice it aloud, once, before you need it.' },
      {
        say: 'Next steps. Titles matter: a registered dietitian is a protected credential, and rules for “nutritionist” differ by state.',
        board: {
          title: 'Where this can lead',
          lines: [
            'Registered dietitian (RD/RDN): a master’s degree, supervised',
            'practice, a national exam, and often a state license',
            'Dietetic technician and nutrition assistant roles',
            'School, hospital and community food service',
            'Check eatright.org and your state’s rules',
          ],
        },
      },
      { say: 'Here, the next class is NUTR 201 on nutrition across the life span, and the statistics class that teaches you to read studies.' },
      {
        check: {
          ask: 'Which is the most honest way to put this on a résumé?',
          replies: ['“Certified nutritionist”', '“Expert in diet and disease”', '“Personal project: analyzed a three-day food record; raised fiber 15 g to 24 g”', '“Helped with nutrition”'],
          right: 2,
          why: 'It names the work as a personal project and gives real numbers. The first two claim a credential or expertise you do not yet have.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: how would you describe this project aloud in thirty seconds to an interviewer?',
          look: ['logged', 'three days', 'result', 'change'],
          model: 'I logged three days of my own eating, compared it with targets, found a fiber gap, changed one habit for a week and raised my fiber from 15 to 24 grams, noting the small sample.',
        },
      },
    ],
    recap: [
      'Re-check the same measure after a week and report the before, after and percent change, even if the answer is no.',
      'The one-page report runs question, method, results table, change and outcome, limits and next step.',
      'Use a verb, a number and a result on a résumé, and call it a personal project.',
      'A registered dietitian is a protected credential; check your state’s rules for other titles.',
    ],
    words: [
      { term: 'percent change', means: 'the change divided by the starting number' },
      { term: 'portfolio', means: 'a small collection of work you can show' },
      { term: 'résumé line', means: 'one short, specific sentence about your work' },
      { term: 'credential', means: 'an earned qualification such as a degree or license' },
    ],
    homework: {
      deed: 'Finish your food report, show it to someone, and write a résumé line',
      how: '1. After a week of your change, re-log the same measure and compute the before, after and percent change. 2. Write the one-page report: question, method, a three-column table of averages versus targets, the change and what happened, limits and next step. 3. Show it to a real person and ask what is unclear; fix that. 4. Write one résumé line and a thirty-second spoken version. 5. Save the report where you will find it again.',
      link: 'https://www.eatright.org/',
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
  {
    ask: 'A 40-year-old woman weighs 60 kg and is 160 cm tall. By the women’s equation, about how many calories does she burn at rest?',
    replies: ['About 990 kcal', 'About 1,240 kcal', 'About 1,590 kcal', 'About 1,840 kcal'],
    right: 1,
    why: '10 × 60 = 600; 6.25 × 160 = 1,000; 5 × 40 = 200. 600 + 1,000 − 200 − 161 = 1,239. The activity factor is applied afterwards.',
  },
  {
    ask: 'Cereal A has 6 g added sugar in a 30 g serving. Cereal B has 8 g in a 50 g serving. Which has less added sugar for the same weight?',
    replies: ['Cereal A, because 6 g is less than 8 g', 'They are the same', 'It cannot be told without the calories', 'Cereal B, about 16 g per 100 g against 20 g'],
    right: 3,
    why: 'Scale to 100 g: A is 6 ÷ 30 × 100 = 20 g; B is 8 ÷ 50 × 100 = 16 g. The serving sizes differ, so only scaled numbers compare.',
  },
  {
    ask: 'A bottle lists 20 g added sugars per serving and 2.5 servings per bottle. About what percent of the 50 g Daily Value is the whole bottle?',
    replies: ['About 100%', 'About 40%', 'About 20%', 'About 250%'],
    right: 0,
    why: '20 × 2.5 = 50 g, and 50 ÷ 50 = 1, which is 100%. The 40% on the label is for one serving only.',
  },
  {
    ask: 'A day of eating is low in fruit, vegetables and dairy. What is the best first fix?',
    replies: ['Take a multivitamin and change nothing else', 'Remove the grains', 'Add fruit, vegetables and a dairy or fortified soy food', 'Drink more juice instead of eating fruit'],
    right: 2,
    why: 'Gaps are fixed by adding foods, which bring other nutrients along. A supplement is for a clinician to advise, and most fruit should be whole.',
  },
  {
    ask: 'A headline says a food cuts a disease risk by half. The risk goes from 2 in 1,000 to 1 in 1,000. What is the absolute change?',
    replies: ['50 fewer people per 1,000', '500 fewer people per 1,000', '2 fewer people per 1,000', '1 fewer person per 1,000'],
    right: 3,
    why: 'Subtract: 2 − 1 = 1 per 1,000. The relative change is 50%, but the absolute change is one person in a thousand.',
  },
  {
    ask: 'In a multiple-pass 24-hour recall, what is the second pass, the “forgotten foods” list, for?',
    replies: ['Checking brand names', 'Prompting for drinks, snacks and extras people forget', 'Weighing portions', 'Asking how the person feels about food'],
    right: 1,
    why: 'People leave out drinks, sweets, snacks and extras. A second, specific pass brings them back without leading the client.',
  },
  {
    ask: 'A tray of chicken salad in a kitchen cooler reads 48 °F. What is the problem?',
    replies: ['It is above the 41 °F limit for cold holding', 'It is below the safe range', 'It is within the safe range', 'It should be served hot'],
    right: 0,
    why: 'Cold food must be held at 41 °F or below. At 48 °F it is in the danger zone, so the kitchen must act on its written plan.',
  },
  {
    ask: 'After teaching a plan, which question is a teach-back?',
    replies: ['“Do you understand?”', '“Does that make sense?”', '“Can you tell me how you will choose a soup next time?”', '“Any questions?”'],
    right: 2,
    why: 'Teach-back asks the person to explain the plan in their own words. The others invite a polite “yes” even when the person is lost.',
  },
  {
    ask: 'A client asks you whether he can stop his blood pressure medicine now that his diet is better. What is the right response?',
    replies: ['Tell him he can stop if his diet is good', 'Say it is for his doctor to decide, and note the question for the team', 'Tell him to halve the dose', 'Look up a dose online and tell him'],
    right: 1,
    why: 'Medicines are outside a nutrition assistant’s scope. You refer the question to the doctor or dietitian and write it down.',
  },
  {
    ask: 'Why does the food report use three days, including a weekend day, instead of just one?',
    replies: ['Three days is a legal rule', 'Weekend days are always healthier', 'One day is noisy, and weekends often differ from weekdays', 'Apps accept only three days'],
    right: 2,
    why: 'One unusual day can mislead. Three days, with a weekend, shows a pattern, though it is still a small sample to state honestly.',
  },
];
