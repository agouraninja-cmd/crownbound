// FOOD 302 — Product Development & Sensory Science. Professor Priya Nagarajan,
// the Test Kitchen (the Mill & Machine Shed). From idea to prototype to
// scale-up; sensory tests (triangle, ranking, preference); labels, nutrition
// facts and claims (U.S.); costing, shelf life and launching a product. Its
// stations: 0 the demonstration table (the label draft, the nutrition panel),
// 1 the canning bench (Joon, the storage chamber and its log), 2 the tasting
// table (Beatriz and her cookies, the coded cups, the score sheets). Builds on
// FOOD 202. FOOD 301 owns safety, HACCP and recalls; FOOD 201 owns processing and
// preservation. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'food302-1',
    title: 'From idea to prototype to scale-up',
    minutes: 13,
    goals: [
      'Turn an idea into a product brief and a first formula',
      'Change one variable at a time to improve a prototype',
      'Scale a bench recipe up to a plant batch, and say what does not scale',
    ],
    steps: [
      {
        say: "Welcome back. Every food on a shelf started as someone's idea. Today you follow one from a napkin sketch to a factory batch.",
        board: {
          title: 'FOOD 302 · Lesson 1: Idea to scale-up',
          lines: [
            'Idea → concept → bench prototype → pilot → plant',
            'Each stage has a gate: go, fix, or stop',
            'Most ideas stop. That is the system working',
            'Today: the brief, the formula, the scale-up',
          ],
        },
      },
      { say: 'Ideas come from a shopper complaint, a trend, a new ingredient, a gap on the shelf. The first job is not to cook. It is to decide who it is for.' },
      {
        say: 'That decision is written as a product brief. One page, so everyone on the team aims at the same target.',
        board: {
          title: 'The product brief',
          lines: [
            'Who: the target shopper',
            'Need: what job the food does for them',
            'Format: bar, sauce, snack, frozen meal',
            'Price: what they would pay, and the cost it must fit',
            'Limits: allergens, diet claims, equipment, shelf life',
          ],
        },
      },
      { say: 'Price is in the brief on purpose. A wonderful recipe that cannot be made for a price the shopper will pay is a failed product.' },
      { say: 'Test the idea cheaply first: show a concept card to a few shoppers before buying one ingredient. Dropping a bad idea on paper costs almost nothing.' },
      { say: 'Then comes the bench prototype: a small batch, often a kilogram or less, made by hand in the lab. This is where Beatriz works with her cookies.' },
      { say: 'A formula lists every ingredient as a percent of the batch weight. Weight, not cups, because weight is exact and the plant buys by the pound.' },
      { say: 'Formulas also carry a yield. Cooking drives off water, so 100 kg raw may leave 90 kg. Labels and costs use the finished weight.' },
      {
        say: 'Here is a formula for a tomato sauce. The percents add to 100. Change one, and another must move.',
        board: {
          title: 'A formula, in percent of batch weight',
          lines: [
            'Crushed tomato   70.0%',
            'Water            18.0%',
            'Onion             8.0%',
            'Olive oil         2.5%',
            'Salt 1.2%   Spice 0.3%      Total 100.0%',
          ],
        },
      },
      {
        check: {
          ask: 'In that sauce formula, you raise the tomato from 70% to 75% and change nothing else. What is wrong?',
          replies: ['The formula now adds to 105%, so something must come out', 'Nothing, formulas do not need to add to 100', 'The sauce gets a different name', 'Only the salt changes'],
          right: 0,
          why: 'A formula is shares of one whole batch, so it must add to 100%. If tomato goes up five points, other ingredients must go down five points in total.',
        },
      },
      {
        lab: {
          title: 'Beatriz tunes a cookie',
          at: 2,
          intro: 'Come to the tasting table. Beatriz has three trays of cookies. She wants less sugar. Watch how she improves a prototype, one change at a time.',
          steps: [
            {
              do: 'Look at the control cookie',
              see: 'Batch A is the original recipe: golden brown, spread wide, crisp edge and soft center. Everything else will be compared to it.',
            },
            {
              do: 'Taste batch B, with sugar cut by a quarter',
              see: 'Cookie B is paler and thicker, with less spread. It feels drier and a little cakey, and it is less sweet. It also keeps less moisture.',
            },
            {
              do: 'Taste batch C: she changed sugar AND flour brand',
              ask: 'Batch C is better than B. Why is it a mistake to change two things at once?',
              replies: ['You cannot tell which change caused the improvement', 'Two changes cost more money', 'The oven cannot bake two changes'],
              right: 0,
              why: 'With two changes, you cannot tell which one helped. Change one variable at a time, record it, and compare to the control. That is how developers learn what each ingredient does.',
            },
            {
              do: 'Pick the next move for batch B',
              ask: 'B is too dry and pale. Which single change would most likely fix both?',
              replies: ['Add a little corn syrup or honey to hold water and brown', 'Bake it twice as long', 'Cut the sugar again'],
              right: 0,
              why: 'Syrups hold moisture, and the sugars in them help browning. Baking longer dries it more, and cutting more sugar makes both problems worse.',
            },
          ],
          record: 'In your own words: why change one thing at a time, and keep a control?',
          after: 'Good. Beatriz keeps a notebook with every batch. A prototype with no records teaches you nothing.',
        },
      },
      { say: 'After the bench comes the pilot plant, a small version of the real line. Mixing, heating and cooling behave differently when the batch is big.' },
      {
        say: 'Scale-up multiplies every ingredient by one factor. But not everything scales smoothly. Test it, and adjust.',
        board: {
          title: 'Scale-up',
          lines: [
            'Factor = plant batch ÷ bench batch',
            'Ingredients scale by the factor',
            'Heating and cooling time do NOT scale',
            'Salt, spice, color: taste the pilot batch and adjust',
            'Equipment changes the product: mixer, pump, kettle',
          ],
        },
      },
      {
        solve: {
          title: 'Scale the salt',
          prompt: 'A 2 kg bench batch of sauce used 24 g of salt. The plant will make a 1,500 kg batch. How many kilograms of salt does the plant batch need, by straight scaling?',
          answer: 18,
          tolerance: 0.05,
          unit: 'kg',
          hints: ['Scale factor = 1,500 kg ÷ 2 kg = 750.', 'Multiply 24 g by 750, then convert grams to kilograms.'],
          solution: 'Factor = 1,500 ÷ 2 = 750. Salt = 24 g × 750 = 18,000 g = 18 kg. Check with percent: 24 g ÷ 2,000 g = 1.2%, and 1.2% of 1,500 kg is 18 kg.',
          after: 'Eighteen kilograms. Taste the pilot batch before you commit, since big batches rarely taste exactly like the bench.',
        },
      },
      { say: 'A big kettle heats and cools more slowly in the middle, so those times change. Cooling must still meet food safety limits, the subject of FOOD 301.' },
      {
        check: {
          ask: 'A 2 kg bench sauce simmers 20 minutes. The plant makes 1,500 kg. Should the simmer time scale up 750 times?',
          replies: ['Yes, everything scales by the same factor', 'No. Time depends on heat transfer, so it is tested at pilot scale', 'No, because big batches never need cooking', 'Yes, but only for the tomatoes'],
          right: 1,
          why: 'Only ingredient amounts scale by the factor. Heating, cooling and mixing time depend on how heat moves through a larger mass, so the pilot run sets them.',
        },
      },
      {
        note: {
          prompt: 'Write a mini product brief for a snack you would like to exist: who it is for, the need, the format, and a price.',
          example: 'Who: busy students. Need: a filling snack without a sugar crash. Format: a bar. Price: about $1.50.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A brief names the shopper, the need, the format, the price and the limits before any cooking.',
      'A formula is percents of batch weight that add to 100.',
      'Change one variable at a time against a control, and keep records.',
      'Scale ingredients by one factor, but test heating, cooling and seasoning at pilot scale.',
    ],
    words: [
      { term: 'product brief', means: 'a one-page statement of who a food is for and what it must be' },
      { term: 'formula', means: 'the ingredients as percents of batch weight' },
      { term: 'prototype', means: 'a first small version of a product' },
      { term: 'control', means: 'the unchanged version you compare changes against' },
      { term: 'pilot plant', means: 'a small-scale line used to test a recipe before the factory' },
      { term: 'scale-up', means: 'moving a recipe from a bench batch to a plant batch' },
    ],
    homework: {
      deed: 'Improve a recipe by changing one variable at a time',
      how: 'Choose a simple recipe, like pancakes or cookies. Make the original as your control, and write the weights. Make a second batch changing ONE thing, such as sugar down 20%. Taste both side by side and write what changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'food302-2',
    title: 'Sensory tests: triangle, ranking and preference',
    minutes: 14,
    goals: [
      'Say what each test answers: is there a difference, which ranks higher, which is liked',
      'Run a blind, fair test using coded samples and random order',
      'Judge whether a triangle test result is more than chance',
    ],
    steps: [
      {
        say: "Your tongue is an instrument, but a biased one. If you know the brand, you taste the brand. Sensory science is how we take the bias out.",
        board: {
          title: 'FOOD 302 · Lesson 2: Sensory science',
          lines: [
            'People are the measuring device',
            'Bias: brand, label, order, the person next to you',
            'Fix: blind samples, random codes, random order',
            'Match the test to the question',
          ],
        },
      },
      { say: 'Samples carry random three-digit codes and come in a different order for each person, with water and plain crackers between to clear the palate.' },
      { say: 'Codes matter because a letter like A looks like a grade, and the first sample looks like the standard. Random numbers carry no meaning.' },
      { say: 'A trained panel is different from consumers. Trained tasters are screened and taught a vocabulary, then score traits like sweetness and crispness.' },
      {
        say: 'Two families. Analytical tests ask if samples differ, with a small screened panel. Affective tests ask what people like, with many consumers.',
        board: {
          title: 'Two families of test',
          lines: [
            'Discrimination: can people tell A from B?',
            '   triangle test, 20 to 50 people',
            'Descriptive: how do they differ, and by how much?',
            'Affective: which do people like?',
            '   preference or 9-point scale, 50 to 100+ consumers',
          ],
        },
      },
      { say: 'Use the right one. To learn if anyone will notice a sugar cut, run a discrimination test. To learn if they will buy it, ask consumers.' },
      { say: 'Keep conditions equal: same temperature, portion and cups, in a quiet booth. Anything that differs besides the recipe may look like a difference.' },
      { say: 'Tasters tire. Keep a session to a few samples with breaks, because after many the tongue stops telling samples apart.' },
      {
        say: 'The triangle test is the classic. Each taster gets three cups. Two are the same and one is different. The task: pick the odd one out.',
        board: {
          title: 'The triangle test',
          lines: [
            'Three coded cups: two alike, one odd (AAB or ABB)',
            'All six orders (AAB ABA BAA ABB BAB BBA) shared out',
            'Guessing is right 1 time in 3 (33%)',
            'Count how many picked the odd one correctly',
          ],
        },
      },
      {
        lab: {
          title: 'Run a triangle test',
          at: 2,
          intro: 'Come to the tasting table. Coded cups of two cookie versions: the original, and Beatriz with less sugar. Twenty-four panelists have already tasted.',
          steps: [
            {
              do: 'Check the setup',
              see: 'Each panelist got three cups with random three-digit codes, order rotated across all six patterns, and water between. Nobody was told which version was which.',
            },
            {
              do: 'Think about chance',
              ask: 'If nobody could really tell the cookies apart, how many of 24 would pick the odd one by luck?',
              replies: ['About 8, since a guess is right 1 time in 3', 'About 12, since it is a coin flip', 'About 16, since the odd cup stands out'],
              right: 0,
              why: 'There are three cups, so a blind guess is right a third of the time. A third of 24 is 8. A coin flip would be a pair test, not a triangle.',
            },
            {
              do: 'Read the score sheets',
              see: 'Thirteen of the 24 picked the odd cup correctly. Eleven picked a wrong one.',
            },
            {
              do: 'Check the statistics table',
              ask: 'For 24 panelists, the standard table needs at least 13 correct to show a real difference at the 5% level. What does 13 mean?',
              replies: ['The difference is real enough that guessing alone is an unlikely explanation', 'The cookies are exactly the same', 'Most people prefer the new cookie'],
              right: 0,
              why: 'Thirteen just meets the threshold, so guessing alone would give a result this high less than 5% of the time. The test shows a difference exists. It does not say who likes which.',
            },
          ],
          record: 'In your own words: what does a significant triangle test tell you, and what does it not tell you?',
          after: 'Right. Beatriz now knows the sugar cut is detectable. Next she needs to know if it matters to shoppers.',
        },
      },
      {
        solve: {
          title: 'The chance count',
          prompt: 'In a triangle test with 30 panelists, how many would pick the odd cup correctly by blind guessing alone, on average?',
          answer: 10,
          tolerance: 0.01,
          hints: ['One cup in three is the odd one, so a guess is right 1 in 3.', 'Take one third of 30.'],
          solution: 'Chance of a correct guess is 1/3. Expected correct = 30 × 1/3 = 10. The panel needs a clearly higher count than that (the table says 15 of 30) to call the difference real.',
          after: 'Ten, by luck alone. The table sets the bar a little above it.',
        },
      },
      {
        say: 'A ranking test puts samples in order, from most to least liked. Add up each sample rank across the panel. The lowest total is the favorite.',
        board: {
          title: 'Ranking: rank sums (1 = most liked)',
          lines: [
            'Panelist   A   B   C',
            'P1         1   2   3',
            'P2         2   1   3',
            'P3         1   3   2',
            'P4         1   3   2    P5   2   3   1',
          ],
        },
      },
      {
        solve: {
          title: 'Add the ranks',
          prompt: 'Using the table (P1: A1 B2 C3; P2: A2 B1 C3; P3: A1 B3 C2; P4: A1 B3 C2; P5: A2 B3 C1), what is the rank sum of sample A?',
          answer: 7,
          tolerance: 0.01,
          hints: ['Add sample A in each of the five rows.', '1 + 2 + 1 + 1 + 2.'],
          solution: 'Sample A: 1 + 2 + 1 + 1 + 2 = 7. Sample B: 2 + 1 + 3 + 3 + 3 = 12. Sample C: 3 + 3 + 2 + 2 + 1 = 11. The lowest sum wins, so A is the favorite. With only five tasters, a statistics table says whether the gap is real.',
          after: 'Seven is lowest, so A wins this panel. A table of rank sums says how big a gap must be to count.',
        },
      },
      { say: 'The preference test is the simplest consumer test: two coded samples, "which do you prefer?" Chance is 50%. Use 50 to 100 or more real consumers.' },
      { say: 'With 50 consumers, about 33 must pick the same sample to call a preference real. Many tests add a 9-point liking scale, 1 to 9.' },
      {
        check: {
          ask: 'A company swapped a costly vanilla for a cheaper one and only wants to know whether shoppers can tell. Which test fits?',
          replies: ['A triangle test with a panel', 'A ranking test of five unrelated products', 'A test with labels showing the new vanilla price', 'A 9-point scale with the brand names visible'],
          right: 0,
          why: 'A triangle test answers whether a difference can be detected. Showing price or brand adds bias and answers different questions.',
        },
      },
      {
        check: {
          ask: 'A tester hands out cups labeled A and B, always in the order A first. Why is that a problem?',
          replies: ['Order and labels can bias the result, so codes and order should be random', 'None, since the order is easy to read', 'The cups should be bigger', 'Panelists should see the recipe first'],
          right: 0,
          why: 'People tend to favor the first sample, and letters imply meaning. Use random three-digit codes and rotate or randomize the order across tasters.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between a triangle test and a preference test, and when you would use each.',
          look: ['difference', 'detect', 'prefer', 'like', 'consumers', 'panel'],
          model: 'A triangle test asks whether people can tell two samples apart, so it suits checking a change like less sugar. A preference test asks which sample people like, so it needs many real consumers.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Blind, coded, randomized samples take bias out of tasting.',
      'A triangle test asks if a difference is detectable; guessing is right one time in three.',
      'A ranking test adds ranks, and the lowest total is the most liked.',
      'Preference tests need many real consumers, with chance at 50% for two samples.',
    ],
    words: [
      { term: 'triangle test', means: 'three cups, two alike: pick the odd one' },
      { term: 'palate cleanser', means: 'water or plain cracker used between samples' },
      { term: 'panel', means: 'the group of tasters in a test' },
      { term: 'rank sum', means: 'the total of a sample ranks across all tasters' },
      { term: 'hedonic scale', means: 'a liking scale such as the 9-point one' },
      { term: 'discrimination test', means: 'a test for whether people can tell samples apart' },
    ],
    homework: {
      deed: 'Run a blind triangle test on two foods with friends or family',
      how: 'Pick two similar products, like two brands of orange juice. Pour three cups for each person, two of one and one of the other, and mark the bottoms with random three-digit codes. Have each person pick the odd cup. Count how many were right.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'food302-3',
    title: 'Labels, nutrition facts and claims',
    minutes: 13,
    goals: [
      'Read a Nutrition Facts panel and its percent Daily Values',
      'Calculate calories from fat, carbohydrate and protein',
      'List the required parts of a U.S. label and check a claim',
    ],
    steps: [
      {
        say: "A food is not finished until its label is. The label is a legal document, a sales tool and a promise. In the U.S., the rules are exact.",
        board: {
          title: 'FOOD 302 · Lesson 3: Labels',
          lines: [
            'Required: name, net quantity, ingredients',
            'Required: maker and place, allergens',
            'Required: Nutrition Facts panel',
            'Optional but regulated: claims',
          ],
        },
      },
      { say: 'The front shows the statement of identity, the common name of the food, and the net quantity, the amount inside, in both U.S. and metric units.' },
      { say: 'The ingredient list goes in descending order by weight: whatever there is most of comes first. The label also names the maker and place.' },
      { say: 'Panel numbers are rounded by rule. Calories go to the nearest 5 up to 50 and the nearest 10 above that. Under 5 calories can read zero.' },
      {
        say: 'Allergens must be named plainly, in the list or a Contains line. In the U.S.: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame.',
        board: {
          title: 'Required parts of a label (U.S.)',
          lines: [
            'Name of the food, and net quantity',
            'Ingredients, heaviest first',
            'Contains: allergens, in plain words',
            'Name and place of the maker or distributor',
            'Nutrition Facts',
          ],
        },
      },
      { say: 'Now the panel. Serving size comes first, set by what people usually eat in one sitting, not by what the maker wishes. Everything below is per serving.' },
      {
        say: 'Calories come from three nutrients, and the rule of thumb is exact enough to learn: 4, 4 and 9.',
        board: {
          title: 'Calories per gram (Atwater factors)',
          lines: [
            'Carbohydrate: 4 per gram',
            'Protein: 4 per gram',
            'Fat: 9 per gram',
            'Alcohol: 7 per gram',
            'Serving: 12 g fat, 30 g carb, 5 g protein = ?',
          ],
        },
      },
      {
        solve: {
          title: 'Calories in one serving',
          prompt: 'One serving has 12 g fat, 30 g carbohydrate and 5 g protein. Using 9, 4 and 4 calories per gram, how many calories is that, before any rounding?',
          answer: 248,
          tolerance: 0.5,
          unit: 'calories',
          hints: ['Multiply each nutrient by its calories per gram.', 'Fat 12 × 9 = 108; carbohydrate 30 × 4 = 120; protein 5 × 4 = 20.'],
          solution: 'Fat: 12 × 9 = 108. Carbohydrate: 30 × 4 = 120. Protein: 5 × 4 = 20. Total = 108 + 120 + 20 = 248 calories. On the label, calories round to the nearest 10 above 50, so it would read 250.',
          after: 'Two hundred forty-eight, and 250 on the panel. Labels round by rule, so this is a calculation, then a rounding.',
        },
      },
      { say: 'Then the percent Daily Value tells how a serving fits a day of 2,000 calories. A handy rule: 5% or less is low, and 20% or more is high.' },
      { say: 'The panel also has a line for added sugars: sugar put in by the maker, as opposed to the sugar already in fruit or milk.' },
      {
        say: 'Here are daily values worth remembering. Sodium is 2,300 mg a day, added sugars 50 g, saturated fat 20 g, fiber 28 g.',
        board: {
          title: 'Daily Values (2,000 calorie diet)',
          lines: [
            'Sodium 2,300 mg    Added sugars 50 g',
            'Saturated fat 20 g    Total fat 78 g',
            'Carbohydrate 275 g    Fiber 28 g    Protein 50 g',
            '% DV = amount per serving ÷ daily value × 100',
            '5% or less: low.  20% or more: high',
          ],
        },
      },
      {
        solve: {
          title: 'Percent Daily Value',
          prompt: 'A soup has 460 mg of sodium per serving. The Daily Value for sodium is 2,300 mg. What is the percent Daily Value? Is it high, low, or in between?',
          answer: 20,
          tolerance: 0.1,
          unit: '%',
          hints: ['% DV = 460 ÷ 2,300 × 100.', '460 ÷ 2,300 = 0.2.'],
          solution: '460 ÷ 2,300 = 0.20, so 20% DV. By the 5/20 rule, 20% or more is high. One serving carries a fifth of the day sodium limit.',
          after: 'Twenty percent. That is the line where the label tells you it is high.',
        },
      },
      {
        lab: {
          title: 'Audit a cookie label',
          at: 0,
          intro: 'Come to the demonstration table. Beatriz drafted a label for her cookie. You are the reviewer. Find what would not pass.',
          steps: [
            {
              do: 'Read the formula by weight',
              see: 'Flour 40%, sugar 25%, butter 20%, chocolate chips 10%, eggs 4%, salt 1%. Her draft lists "sugar, flour, butter, chips, eggs, salt".',
            },
            {
              do: 'Check the ingredient order',
              ask: 'In what order should the ingredients appear?',
              replies: ['Flour, sugar, butter, chocolate chips, eggs, salt', 'Sugar, flour, butter, chips, eggs, salt', 'Alphabetical order'],
              right: 0,
              why: 'The list is in descending order by weight. Flour is the heaviest at 40%, so it goes first. Beatriz put sugar first and got the order wrong.',
            },
            {
              do: 'Check the allergen line',
              ask: 'The cookie has wheat flour, butter and eggs. What must the label say?',
              replies: ['Contains: wheat, milk, eggs', 'Nothing, since they are common foods', 'Contains: butter'],
              right: 0,
              why: 'Major allergens must be named by their common names. Butter is milk, and flour here is wheat, so the Contains line lists wheat, milk and eggs.',
            },
            {
              do: 'Read her front-of-pack claim: Low Sugar',
              see: 'FDA has no defined "low sugar" claim. The defined sugar claims are "sugar free," "no added sugars" and "reduced sugar," which means at least 25% less than a reference food.',
            },
          ],
          record: 'In your own words: what does a defined claim like "reduced sugar" require?',
          after: 'Good reviewing. Labels are checked by regulators and by competitors, so mistakes are costly.',
        },
      },
      {
        say: 'Claims come in groups. Nutrient content claims, such as "low fat" and "high in fiber," have strict definitions the U.S. sets by serving.',
        board: {
          title: 'Some defined nutrient claims (per serving)',
          lines: [
            'Free: very little (fat free: less than 0.5 g fat)',
            'Low fat: 3 g or less',
            'Reduced: at least 25% less than a reference food',
            'Good source: 10 to 19% DV.  High / excellent: 20% DV or more',
          ],
        },
      },
      { say: 'Some words are looser. "Natural" has no formal FDA definition. "Organic" is run by USDA. "Healthy" is defined and was updated, so check the rule.' },
      {
        check: {
          ask: 'A cereal has 6 g of fiber per serving, 21% of the Daily Value. Which claim is allowed for fiber?',
          replies: ['High in fiber, since 21% is at least 20%', 'Good source only, since it is under 25%', 'No claim is allowed', 'Fat free'],
          right: 0,
          why: '"High" or "excellent source" is allowed at 20% DV or more. "Good source" is 10 to 19%. At 21%, the cereal qualifies for "high in fiber."',
        },
      },
      {
        check: {
          ask: 'A granola lists ingredients in this order: oats, honey, almonds, salt. Which statement is correct?',
          replies: ['There is more oats than honey, and more honey than almonds', 'There is more salt than almonds', 'The list is in alphabetical order', 'The list is random by law'],
          right: 0,
          why: 'Ingredient lists run from most to least by weight. Oats weigh the most, then honey, almonds, then salt.',
        },
      },
      {
        note: {
          prompt: 'Pick a packaged snack at home. Write its first three ingredients, its sodium %DV, and one claim on the front.',
          example: 'Crackers: flour, oil, salt. Sodium 8% DV. Claim: "no artificial flavors."',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A U.S. label needs a name, net quantity, ingredients by weight, allergens, maker and Nutrition Facts.',
      'Calories = 4 per gram of carbohydrate and protein, 9 per gram of fat, rounded by rule.',
      'Percent Daily Value is the amount ÷ the daily value; 5% or less is low, 20% or more is high.',
      'Claims such as "low fat" and "good source" have exact definitions; "natural" does not.',
    ],
    words: [
      { term: 'statement of identity', means: 'the common name of the food on the front' },
      { term: 'serving size', means: 'the amount usually eaten at one time, set by rule' },
      { term: 'Daily Value', means: 'the reference amount of a nutrient per day, used for percent DV' },
      { term: 'nutrient content claim', means: 'a defined claim like low fat or high in fiber' },
      { term: 'net quantity', means: 'how much food is in the package' },
      { term: 'Contains statement', means: 'a line naming the major allergens in the food' },
    ],
    homework: {
      deed: 'Check a package: add up the calories and compare to the label',
      how: 'Pick a snack with a Nutrition Facts panel. Take its grams of fat, carbohydrate and protein per serving, multiply by 9, 4 and 4, and add. Compare to the printed calories. They should be close, within about 10 percent, because the label rounds both grams and calories.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'food302-4',
    title: 'Costing, shelf life and launching a product',
    minutes: 14,
    goals: [
      'Build a unit cost and work from cost to a shelf price',
      'Say how a shelf-life study is designed and how a date is set',
      'List the steps from a finished recipe to a first sale',
    ],
    steps: [
      {
        say: "The last piece. A delicious, safe, well labeled food still fails if it loses money or goes stale on the shelf. Cost and shelf life decide that.",
        board: {
          title: 'FOOD 302 · Lesson 4: Cost, shelf life, launch',
          lines: [
            'Cost: what it takes to make one unit',
            'Price: what the shopper pays at the shelf',
            'Shelf life: how long it stays good',
            'Launch: getting from recipe to first sale',
          ],
        },
      },
      {
        say: 'Start with cost of goods sold, COGS, per unit. It is what it costs to make one package, all in.',
        board: {
          title: 'Cost per unit (COGS)',
          lines: [
            'Ingredients (include losses and waste)',
            'Packaging: pouch, box, label, case',
            'Labor: people on the line',
            'Overhead: power, rent, equipment, sanitation',
            'Example: 0.40 + 0.15 + 0.20 + 0.15 = $0.90 per bar',
          ],
        },
      },
      { say: 'Ingredient cost comes from the formula: percent times batch weight gives pounds, and pounds times price per pound gives dollars. Add waste.' },
      { say: 'Then the price chain. The maker sells to a distributor or retailer at a wholesale price. The retailer adds a margin and sets the shelf price.' },
      {
        say: 'Margin is a share of the selling price, not of the cost. That difference trips up many new companies.',
        board: {
          title: 'Margin, and the price chain',
          lines: [
            'Gross margin = (price − cost) ÷ price',
            'Maker: cost $0.90, sells at $1.50 → margin 40%',
            'Retailer margin 35%: shelf price = cost ÷ (1 − 0.35)',
            'Shelf price = 1.50 ÷ 0.65',
          ],
        },
      },
      {
        solve: {
          title: 'From wholesale to the shelf',
          prompt: 'A retailer buys a bar at $1.50 and wants a 35% gross margin on the shelf price. What shelf price do they set, to the nearest cent?',
          answer: 2.31,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$2.31', '2.31'],
          hints: ['Margin is a share of the price: price = cost ÷ (1 − margin).', '1.50 ÷ 0.65 = 2.307…'],
          solution: 'Price = 1.50 ÷ (1 − 0.35) = 1.50 ÷ 0.65 = 2.3077, about $2.31. Check: margin = (2.31 − 1.50) ÷ 2.31 = 35%. Adding 35% to the cost would give only $2.03.',
          after: 'Two thirty-one. Work backward from the shelf price to see if your cost fits.',
        },
      },
      {
        check: {
          ask: 'A bar costs $0.90 to make. The maker wants a 40% margin on the selling price. What is the wholesale price?',
          replies: ['$1.50, since 0.90 ÷ 0.60 = 1.50', '$1.26, since 0.90 × 1.40 = 1.26', '$1.80, since doubling the cost covers a 40% margin', '$0.54'],
          right: 0,
          why: 'Margin is a share of price, so price = cost ÷ (1 − 0.40) = 0.90 ÷ 0.60 = $1.50. Adding 40% to the cost gives $1.26, which is only a 28.6% margin.',
        },
      },
      { say: 'Now shelf life: how long the food stays acceptable. The end is not only safety. It is when quality drops below what a typical shopper will accept.' },
      {
        say: 'Foods fail in three ways: microbes grow, chemistry turns them rancid or stale, or texture and flavor fade. Each has its own test.',
        board: {
          title: 'How a shelf-life study works',
          lines: [
            'Store samples in the real package at real conditions',
            'Pull samples at set times: week 0, 4, 8, 12 …',
            'Test: microbes, water activity, rancidity, sensory score',
            'Set a pass line, e.g. liking 6 on the 9-point scale',
            'Shelf life = last time that passes, with a safety margin',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a shelf-life log',
          at: 1,
          intro: 'Come over to the canning bench. Joon keeps the storage chamber at 77°F with cookies in the final pouch. Here is his log. What should the date say?',
          steps: [
            {
              do: 'Read the log',
              see: 'Average liking (9-point scale): week 0: 7.8. Week 4: 7.5. Week 8: 6.9. Week 12: 5.4. The pass line is 6.0. Microbial counts stayed low the whole time.',
            },
            {
              do: 'Find the end of shelf life',
              ask: 'Which is the last pull that still passed?',
              replies: ['Week 8', 'Week 12', 'Week 4'],
              right: 0,
              why: 'Week 8 scored 6.9, above the 6.0 line. Week 12 scored 5.4, below it. The product failed somewhere between weeks 8 and 12.',
            },
            {
              do: 'Choose a date for the label',
              ask: 'What date should the company print?',
              replies: ['No later than 8 weeks, ideally with a small margin', '12 weeks, since it was probably fine', '6 months, since cookies are dry'],
              right: 0,
              why: 'Only 8 weeks is supported by data, and a company often picks a little less to cover storage differences. 12 weeks already failed. Never print a date beyond your evidence.',
            },
            {
              do: 'Note what kind of date it is',
              see: 'It is a quality date, "best if used by." U.S. federal law does not require date labels on most foods, with infant formula as the main exception. Some states have rules of their own.',
            },
          ],
          record: 'In your own words: why is a shelf-life date based on a test, not a guess?',
          after: 'Good. A date is a promise about quality, and the study is how you earn it.',
        },
      },
      { say: 'Real-time studies take as long as the shelf life. So developers also run accelerated tests, storing samples warmer so they age faster.' },
      { say: 'A food that needs heat or acid control, like a canned sauce, needs a process set by a qualified expert. That is the ground of FOOD 201 and 301.' },
      {
        say: 'A common rule is Q10: each 10°C rise multiplies the aging rate by Q10, often 2 to 3. It is a rough guide, always confirmed in real time.',
        board: {
          title: 'Accelerated shelf life (Q10)',
          lines: [
            'Shelf life at lower T = shelf life at higher T × Q10^(ΔT ÷ 10)',
            'Example: Q10 = 2, test at 35°C, product at 25°C',
            'ΔT = 10°C, so the factor is 2^1 = 2',
            'Predict, then confirm with real-time storage',
          ],
        },
      },
      {
        solve: {
          title: 'Predict the shelf life',
          prompt: 'A snack lasts 12 weeks stored at 35°C. If Q10 is 2, predict its shelf life at 25°C in weeks.',
          answer: 24,
          tolerance: 0.01,
          unit: 'weeks',
          hints: ['25°C is 10°C cooler, so aging is half as fast.', 'Multiply 12 weeks by 2^(10 ÷ 10) = 2.'],
          solution: 'ΔT = 35 − 25 = 10°C. Factor = Q10^(10 ÷ 10) = 2. Shelf life at 25°C = 12 × 2 = 24 weeks. This is a prediction only, to be checked against real storage.',
          after: 'Twenty-four weeks, predicted. Accelerated tests save months, but they never replace a real check.',
        },
      },
      {
        say: 'Last, the launch. A first product usually moves through a handful of steps, and some depend on your state.',
        board: {
          title: 'From recipe to first sale',
          lines: [
            'Safe process: a food safety plan (see FOOD 301)',
            'Where: a licensed kitchen, a co-packer, or your own plant',
            'Rules: facility registration; cottage food laws vary by state',
            'Label, nutrition panel, barcode',
            'Pilot launch: a few stores, watch repeat sales',
          ],
        },
      },
      { say: 'A co-packer is a factory that makes your recipe for you. Cottage food laws let some low-risk foods be sold from a home kitchen, in some states.' },
      {
        check: {
          ask: 'A friend wants to sell home-canned salsa at a farmers market. What is the right first step?',
          replies: ['Check the state cottage food rules and whether acidified foods are allowed', 'Print a label and start selling', 'Sell it first and ask if anyone gets sick', 'Assume federal law covers every state alike'],
          right: 0,
          why: 'Cottage food laws differ by state, and acidified or canned foods often need extra approval and a tested process. Check first, before a single sale.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would decide the price and the date for a new snack, from what you learned in these lessons.',
          look: ['cost', 'margin', 'shelf life', 'study', 'sensory', 'label'],
          model: 'I would add up ingredient, packaging, labor and overhead cost per unit, then price it with the margin I need, working back from the shelf price. The date comes from a shelf-life study with sensory and microbial tests, with a safety margin.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Unit cost adds ingredients, packaging, labor and overhead.',
      'Margin is a share of price: price = cost ÷ (1 − margin).',
      'A shelf-life study stores real samples, pulls them on a schedule, and sets the date at the last passing time.',
      'Launching means a safe process, a place to make it, label and legal checks, and a small first launch.',
    ],
    words: [
      { term: 'COGS', means: 'cost of goods sold: what it costs to make one unit' },
      { term: 'gross margin', means: 'price minus cost, as a share of the price' },
      { term: 'shelf life', means: 'how long a food stays acceptable under set storage' },
      { term: 'accelerated test', means: 'storage at higher temperature to age food faster' },
      { term: 'Q10', means: 'the factor by which aging speeds up per 10°C rise' },
      { term: 'co-packer', means: 'a factory that makes your recipe for you' },
    ],
    homework: {
      deed: 'Cost a recipe: write its unit cost and a shelf price',
      how: 'Pick a recipe that makes 12 servings. Look up each ingredient price at a store, work out the cost of what you used, add a guess for packaging, then divide by 12. Choose a margin of 40%, and compute the price as cost ÷ 0.60. Write it down.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A developer changes the sugar and the flour brand in a cookie at once, and the cookie improves. What is the main problem?',
    replies: ['It is impossible to know which change helped', 'Two changes always cost twice as much', 'The oven temperature must change', 'The label needs a new name'],
    right: 0,
    why: 'Changing two things confounds the result. Change one variable at a time against a control, so you learn what each ingredient is doing.',
  },
  {
    ask: 'A bench recipe uses 30 g of spice in a 3 kg batch. A plant makes 900 kg. By straight scaling, how much spice is that?',
    replies: ['3 kg', '27 kg', '90 kg', '9 kg'],
    right: 3,
    why: 'Factor = 900 ÷ 3 = 300. Spice = 30 g × 300 = 9,000 g = 9 kg. A pilot taste then adjusts the seasoning.',
  },
  {
    ask: 'Which part of a recipe does NOT simply multiply by the scale-up factor?',
    replies: ['Amount of flour', 'Amount of tomato', 'Heating and cooling time', 'Amount of water'],
    right: 2,
    why: 'Ingredient amounts scale by the factor. Heating and cooling times depend on how heat moves through a larger mass, so the pilot run sets them.',
  },
  {
    ask: 'In a triangle test with 36 panelists, about how many would pick the odd cup correctly by guessing alone?',
    replies: ['12', '6', '18', '24'],
    right: 0,
    why: 'Blind guessing is right 1 time in 3. A third of 36 is 12. A significant result needs a clearly higher count than that.',
  },
  {
    ask: 'A company wants to know whether shoppers will like a new flavor better than the old one. Which test fits best?',
    replies: ['A triangle test with a trained panel', 'A preference test with many consumers', 'A ranking of colors by staff', 'A water taste test'],
    right: 1,
    why: 'Liking is an affective question and needs many real consumers. A triangle test only shows that a difference can be detected.',
  },
  {
    ask: 'In a ranking test (1 = most liked), sample X gets rank sums 9, sample Y gets 14 and sample Z gets 7, from five tasters. Which is the most liked?',
    replies: ['X', 'Y', 'Z', 'They tie'],
    right: 2,
    why: 'The lowest rank sum is the most liked. Z has the lowest total, 7. A statistics table says whether the gap is large enough to count.',
  },
  {
    ask: 'A serving has 10 g fat, 20 g carbohydrate and 10 g protein. How many calories before rounding?',
    replies: ['160', '200', '250', '210'],
    right: 3,
    why: 'Fat 10 × 9 = 90, carbohydrate 20 × 4 = 80, protein 10 × 4 = 40. The total is 90 + 80 + 40 = 210 calories. Using 9 for carbohydrate or 4 for fat gives the wrong totals.',
  },
  {
    ask: 'A soup has 690 mg sodium per serving, with a Daily Value of 2,300 mg. What is the percent Daily Value?',
    replies: ['3%', '15%', '69%', '30%'],
    right: 3,
    why: '690 ÷ 2,300 = 0.30, which is 30% DV. That is above the 20% line, so sodium counts as high.',
  },
  {
    ask: 'A bar costs $0.60 to make, and the maker wants a 40% gross margin on the selling price. What is the selling price?',
    replies: ['$0.84', '$1.00', '$1.10', '$1.50'],
    right: 1,
    why: 'Margin is a share of price, so price = 0.60 ÷ (1 − 0.40) = 0.60 ÷ 0.60 = $1.00. Adding 40% to the cost would give only $0.84.',
  },
  {
    ask: 'A snack lasts 8 weeks at 35°C. With Q10 of 2, what is the predicted shelf life at 25°C, to be confirmed in real time?',
    replies: ['16 weeks', '4 weeks', '8 weeks', '80 weeks'],
    right: 0,
    why: '25°C is 10°C cooler, so aging is half as fast. Shelf life doubles: 8 × 2 = 16 weeks. It is only a prediction until real-time storage confirms it.',
  },
];
