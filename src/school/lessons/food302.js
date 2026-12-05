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
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'food302-5',
    title: 'Practice: from a kitchen recipe to a formula',
    minutes: 13,
    goals: [
      'Turn a recipe in cups and spoons into a formula by weight',
      'Write the same recipe in batch percent and in baker’s percent',
      'Rebalance a formula and account for what baking takes out',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you met the formula. Now you build them from real recipes, with a scale and a pencil, until it is second nature.',
        board: {
          title: 'FOOD 302 · Lesson 5: Recipe to formula',
          lines: [
            'Unit 2 is practice: harder cases, your hands on them',
            'Today: cups and spoons become grams and percents',
            'Then: rebalance a formula, and count the yield',
            'A formula you cannot trust ruins every test after it',
          ],
        },
      },
      { say: 'Most recipes arrive in cups and spoons. A cup is a volume, and how much flour fits in one depends on how you fill it. Let me show you.' },
      {
        lab: {
          title: 'How much is a cup of flour?',
          at: 0,
          intro: 'Come to the demonstration table. Here is a bag of all-purpose flour, a measuring cup and a gram scale. Same cup, three ways to fill it.',
          steps: [
            {
              do: 'Scoop the cup straight from the bag',
              see: 'Packed by the scoop, the cup of flour weighs 142 g on the scale.',
            },
            {
              do: 'Spoon flour into the cup and level it',
              see: 'Spooned in loosely and leveled with a knife, the same cup weighs 121 g. That is about 15% less flour from the very same recipe line.',
            },
            {
              do: 'Weigh a tablespoon of two salts',
              see: 'A level tablespoon of fine table salt weighs about 18 g. A tablespoon of a flaky kosher salt weighs about 8 g. Same spoon, less than half the salt.',
            },
            {
              do: 'Decide how to write the formula',
              ask: 'A recipe says "2 cups flour, 1 tablespoon salt." What goes in the formula?',
              replies: ['The weight of each, measured in grams on a scale', 'The cups and spoons, exactly as written', 'An average cup, since everyone fills it the same'],
              right: 0,
              why: 'Cups and spoons change with the cook and the brand, as you just saw. Weigh each ingredient the way you will really make it, and write grams.',
            },
          ],
          record: 'In your own words: why does a product developer never write a formula in cups?',
          after: 'Right. The first job with any home recipe is to make it once, weigh everything, and write grams.',
        },
      },
      {
        say: 'Once you have grams, the formula is simple arithmetic. Add the weights, then divide each one by the total.',
        board: {
          title: 'Grams to batch percent',
          lines: [
            'Total = the sum of every ingredient weight',
            'Percent = ingredient weight ÷ total × 100',
            'The percents must add to 100',
            'Flour 360  Sugar 180  Butter 225',
            'Eggs 100  Chips 170  Salt 5   Total 1,040 g',
          ],
        },
      },
      {
        solve: {
          title: 'Butter as a percent of the batch',
          prompt: 'A cookie batch weighs: flour 360 g, sugar 180 g, butter 225 g, eggs 100 g, chocolate chips 170 g, salt 5 g. What percent of the batch is butter, to one decimal place?',
          answer: 21.6,
          tolerance: 0.1,
          unit: '%',
          hints: ['Add all six weights first: the total is 1,040 g.', '225 ÷ 1,040 × 100.'],
          solution: 'Total = 360 + 180 + 225 + 100 + 170 + 5 = 1,040 g. Butter = 225 ÷ 1,040 = 0.2163, so 21.6% of the batch.',
          after: 'Twenty-one point six. Check by adding all six percents: they should come back to 100.',
        },
      },
      { say: 'Bakers use a second system. In baker’s percent, flour is always 100%, and every other ingredient is a percent of the flour weight.' },
      {
        say: 'Baker’s percent makes recipes easy to compare and scale by flour. The numbers add to more than 100, and that is expected.',
        board: {
          title: 'Baker’s percent (flour = 100%)',
          lines: [
            'Ingredient ÷ flour weight × 100',
            'Flour 360 g = 100%',
            'Water 252 g = 70% (a fairly wet bread dough)',
            'Salt 7.2 g = 2%   Yeast 3.6 g = 1%',
            'Total = 173%, and that is fine',
          ],
        },
      },
      {
        check: {
          ask: 'In the cookie batch, flour is 360 g and sugar is 180 g. What is the sugar in baker’s percent?',
          replies: ['17.3%, its share of the whole batch', '50%, since 180 ÷ 360 = 0.5', '180%, its weight in grams', '200%, since flour is twice the sugar'],
          right: 1,
          why: 'Baker’s percent divides by the flour, not the batch. 180 ÷ 360 = 50%. The 17.3% figure is the same sugar as a share of the whole 1,040 g batch.',
        },
      },
      { say: 'Bread bakers think in baker’s percent. Packaged-food plants mostly use batch percent. Learn both, and label which one a sheet uses.' },
      { say: 'Now rebalancing. When one ingredient goes up, another must come down. Pick a balancing ingredient ahead of time, often water, so changes stay clean.' },
      {
        solve: {
          title: 'Rebalance a dressing',
          prompt: 'A dressing formula is oil 30%, vinegar 20%, water 44%, mustard 4%, salt 2%. You raise mustard to 5% and salt to 2.5%. Water is the balancing ingredient. What percent is water now?',
          answer: 42.5,
          tolerance: 0.05,
          unit: '%',
          hints: ['Mustard went up 1 point and salt went up 0.5 point.', 'Water must drop by the same 1.5 points: 44 − 1.5.'],
          solution: 'Mustard +1.0 and salt +0.5 add 1.5 points. Water absorbs it: 44 − 1.5 = 42.5%. Check: 30 + 20 + 42.5 + 5 + 2.5 = 100.',
          after: 'Forty-two and a half, and the total is still 100. Always add it back up after a change.',
        },
      },
      { say: 'Last, yield. Baking, frying and simmering drive off water. Weigh the batch before and after, every time, and write both numbers down.' },
      {
        say: 'Yield tells you how much product you really have to sell, and it raises every nutrient and cost per gram of finished food.',
        board: {
          title: 'Process yield',
          lines: [
            'Yield % = weight out ÷ weight in × 100',
            'Raw dough 1,040 g → baked cookies 936 g',
            'Yield = 936 ÷ 1,040 = 90%',
            'Water left; the sugar, fat and salt stayed',
            'Cost, nutrition and serving count use the OUT weight',
          ],
        },
      },
      {
        check: {
          ask: 'A 50 kg batch of granola mix weighs 42 kg after baking. What is the yield, and what was lost?',
          replies: ['84%, mostly water driven off by the oven', '119%, since baking adds weight', '42%, the baked weight in kilograms', '84%, mostly oats burned away'],
          right: 0,
          why: '42 ÷ 50 = 0.84, an 84% yield. What leaves in baking is mostly water. The oats, sugar and oil stay, so per gram the baked granola is richer than the raw mix.',
        },
      },
      { say: 'Yield also watches the process. If one batch comes out at 84% and the next at 90%, something changed: the oven, the time, or the scale.' },
      { say: 'The mistakes I see most: formulas in cups, percents that add to 98, raw weight used for cost, and changes that no one wrote down.' },
      { say: 'So check your own work the same way each time: add the percents to 100, weigh before and after, and date every version of the formula.' },
      {
        note: {
          prompt: 'Write the three checks you will do on every formula you write, in your own words.',
          example: '1 Every ingredient in grams. 2 Percents add to 100. 3 Weigh in and out, and write the yield.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Measure by weight: a cup of flour can differ by 15% with how it is filled.',
      'Batch percent divides by the whole batch; baker’s percent divides by the flour.',
      'Name a balancing ingredient, and add the formula back to 100 after any change.',
      'Weigh before and after the process: yield sets the real cost, nutrition and count.',
    ],
    words: [
      { term: 'batch percent', means: 'each ingredient as a share of the whole batch weight' },
      { term: 'baker’s percent', means: 'each ingredient as a share of the flour weight, flour being 100%' },
      { term: 'balancing ingredient', means: 'the ingredient that goes up or down so a formula still adds to 100' },
      { term: 'process yield', means: 'weight out of a process divided by weight in' },
      { term: 'formula version', means: 'a dated, numbered copy of a formula, kept so changes can be traced' },
    ],
    homework: {
      deed: 'Convert a family recipe to grams and batch percents',
      how: 'Pick a recipe you cook, written in cups and spoons. Make it once on a kitchen scale, weighing each ingredient in grams as you add it. Write the total, each ingredient as a percent of the total, and check they add to 100. Weigh the finished food and write the yield. Keep the page as Formula v1.',
      link: 'https://www.kingarthurbaking.com/learn/ingredient-weight-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'food302-6',
    title: 'Practice: designing a sensory test that holds up',
    minutes: 14,
    goals: [
      'Write a test plan: the question, the test, the panel and the ballot',
      'Balance serving orders and read a 9-point liking result',
      'Use a just-about-right scale to learn what to change',
    ],
    steps: [
      {
        say: 'In lesson 2 you met the tests. Today you design one from a blank page, so its answer would stand up in front of a manager who doubts it.',
        board: {
          title: 'FOOD 302 · Lesson 6: A test that holds up',
          lines: [
            'Plan on paper before anyone tastes',
            'Balance the orders, write a clean ballot',
            'Read liking scores, and just-about-right scores',
            'The mistakes that quietly ruin a test',
          ],
        },
      },
      {
        say: 'Every test starts with a one-page plan. If you cannot fill it in, you are not ready to pour a single cup.',
        board: {
          title: 'The test plan',
          lines: [
            'Question: what decision will this answer?',
            'Test: triangle, ranking, preference, 9-point, JAR',
            'Panel: who, how many, how screened',
            'Samples: codes, portion, temperature, order',
            'Pass rule: written BEFORE the results come in',
          ],
        },
      },
      { say: 'The question decides the test. "Can anyone tell?" is a triangle. "Which do they like?" is a preference or a 9-point test with consumers.' },
      { say: 'Write the pass rule first. If you decide what counts as success after seeing the data, you will talk yourself into whatever you hoped.' },
      { say: 'Balance the orders. A triangle test has six orders, so a panel in multiples of six lets each order be served the same number of times.' },
      {
        check: {
          ask: 'You plan a triangle test with 30 panelists, using all six serving orders. How many times should each order be served?',
          replies: ['Six times each', 'Five times each, since 30 ÷ 6 = 5', 'Once each, then repeat at random', 'It does not matter how often'],
          right: 1,
          why: 'Thirty panelists over six orders is five each. Balanced orders keep a position effect, like favoring the first cup, from leaning on one sample.',
        },
      },
      {
        say: 'A triangle ballot has one question and forces a choice. A taster who is unsure must still guess, because guesses are already in the statistics.',
        board: {
          title: 'A triangle ballot',
          lines: [
            'Panelist no. ____   Date ____',
            'Taste the samples from left to right: 483  716  259',
            'Two are the same. Circle the code of the odd sample',
            'If you are not sure, you must guess',
            'Rinse with water between samples',
          ],
        },
      },
      { say: 'Consumer tests use the 9-point hedonic scale, from 1, dislike extremely, through 5, neither, to 9, like extremely. Every point has words.' },
      {
        lab: {
          title: 'Score the liking ballots',
          at: 2,
          intro: 'Come to the tasting table. Ten consumers scored Beatriz’s less-sugar cookie on the 9-point scale. Here are their ballots. Let us read them.',
          steps: [
            {
              do: 'Read the ten scores',
              see: 'The ballots say: 7, 8, 6, 9, 7, 5, 8, 7, 6, 8. The original cookie, tested the same day, averaged 7.4.',
            },
            {
              do: 'Count the top two boxes',
              ask: 'Top-2-box is the share who scored 8 or 9. What is it here?',
              replies: ['40%, four of the ten', '30%, three of the ten', '70%, seven of the ten'],
              right: 0,
              why: 'Scores of 8 or 9: the 8, the 9, and two more 8s. That is four of ten, 40%. Managers often ask for top-2-box because it shows real fans.',
            },
            {
              do: 'Judge the panel size',
              ask: 'Is ten people enough to say the new cookie is liked less than the original?',
              replies: ['No. Ten is a pilot; a real consumer test uses 50 to 100 or more', 'Yes, any average below the original is proof', 'Yes, if the tasters were friends'],
              right: 0,
              why: 'Ten scores swing a lot by chance. Ten is a useful pilot to catch big problems, but a decision needs a full panel and a statistics test.',
            },
          ],
          record: 'In your own words: what can a ten-person pilot tell you, and what can it not?',
          after: 'Good. A pilot is for finding problems early. The full panel is for making the decision.',
        },
      },
      {
        solve: {
          title: 'The mean liking score',
          prompt: 'The ten 9-point scores were 7, 8, 6, 9, 7, 5, 8, 7, 6, 8. What is the mean liking score?',
          answer: 7.1,
          tolerance: 0.01,
          hints: ['Add the ten scores.', 'The sum is 71. Divide by 10.'],
          solution: '7 + 8 + 6 + 9 + 7 + 5 + 8 + 7 + 6 + 8 = 71. 71 ÷ 10 = 7.1, between "like moderately" (7) and "like very much" (8).',
          after: 'Seven point one, against 7.4 for the original. Close, and a full panel would say whether the gap is real.',
        },
      },
      {
        say: 'Liking tells you how much. A just-about-right scale tells you what to fix. Ask it about one trait at a time.',
        board: {
          title: 'Just-about-right (JAR) scale',
          lines: [
            '"The sweetness of this cookie is…"',
            'Much too little · too little · JUST ABOUT RIGHT',
            '· too much · much too much',
            'A common target: about 70% just about right',
            'Too little and too much split? The trait is fine',
          ],
        },
      },
      {
        solve: {
          title: 'Just about right?',
          prompt: 'On sweetness, 120 consumers answered: 30 not sweet enough (too little or much too little), 78 just about right, 12 too sweet. What percent found it just about right?',
          answer: 65,
          tolerance: 0.1,
          unit: '%',
          hints: ['Divide the just-about-right count by the whole panel.', '78 ÷ 120 × 100.'],
          solution: '78 ÷ 120 = 0.65, so 65% just about right. The misses lean one way: 30 not sweet enough against 12 too sweet. The sugar cut may have gone a little far.',
          after: 'Sixty-five, under a 70% target, and the misses lean to not sweet enough. That tells Beatriz which way to move.',
        },
      },
      { say: 'Read JAR results as a pair: how many are just about right, and which way the misses lean. A lopsided miss points to the change to make.' },
      { say: 'The quiet mistakes: a leading question, too many samples in a sitting, tasters who never eat the category, and nobody asked about allergies.' },
      {
        check: {
          ask: 'Which ballot question is fair to ask consumers?',
          replies: ['How much do you like our new, improved cookie?', 'Don’t you agree this cookie is less sweet?', 'Overall, how much do you like or dislike this sample?', 'Rate this healthier cookie from 1 to 9.'],
          right: 2,
          why: 'A fair question is neutral and names nothing good or bad about the sample. "New, improved," "healthier," and "don’t you agree" all lean the taster toward an answer.',
        },
      },
      { say: 'Tell tasters what is in the samples before they sign up. A screening question about allergies is part of every test, not an extra.' },
      { say: 'Check your own work before tasting day: no code used twice, orders balanced, allergens listed on the sign-up, and the pass rule written down.' },
      {
        note: {
          prompt: 'Write a one-line pass rule for a sugar-cut cookie test, decided before any results come in.',
          example: 'Pass if the new cookie’s mean liking is within 0.3 of the original and at least 70% rate sweetness just about right.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plan on one page: the question, the test, the panel, the samples and a pass rule set in advance.',
      'Balance serving orders; a triangle ballot is forced choice.',
      'Read 9-point results as a mean and a top-2-box share; a ten-person pilot only finds problems.',
      'Just-about-right scores show which way to change a trait.',
    ],
    words: [
      { term: 'test plan', means: 'the one-page design of a sensory test, written before tasting' },
      { term: 'pass rule', means: 'what result counts as success, decided in advance' },
      { term: 'balanced order', means: 'each serving order used equally often across the panel' },
      { term: 'top-2-box', means: 'the share of tasters scoring 8 or 9 on the 9-point scale' },
      { term: 'just-about-right scale', means: 'a scale asking whether a trait is too little, right, or too much' },
      { term: 'forced choice', means: 'a ballot where the taster must pick an answer even when unsure' },
    ],
    homework: {
      deed: 'Write a one-page sensory test plan for a food you could test at home',
      how: 'Choose two versions of a food you could make or buy, such as two salsas or two cereals. On one page write: the decision it answers, the test you would use and why, who would taste (and how you would ask about allergies), the codes and serving orders, the ballot question, and the pass rule. Keep it for your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'food302-7',
    title: 'Practice: building a Nutrition Facts panel',
    minutes: 14,
    goals: [
      'Compute a serving’s nutrients from a formula and its yield',
      'Round each line by the FDA rules',
      'Catch the common errors before a label is printed',
    ],
    steps: [
      {
        say: 'In lesson 3 you read a panel. Today you build one from a formula, the way a developer does before the label artwork is ordered.',
        board: {
          title: 'FOOD 302 · Lesson 7: Build the panel',
          lines: [
            'Each ingredient’s nutrients per 100 g',
            '× grams of it in the batch, then add them up',
            'Divide by the BAKED weight, × the serving size',
            'Round by rule, then figure % Daily Value',
          ],
        },
      },
      { say: 'Ingredient data comes from supplier spec sheets or from USDA FoodData Central, a free public database. Pick the right form: raw, dry, or cooked.' },
      { say: 'Write each ingredient’s grams, its nutrient per 100 g, and the product. A table you can read back is a table you can check.' },
      { say: 'Many companies use labeling software, or send the product to a lab. Either way, you must understand the math well enough to spot a wrong answer.' },
      {
        say: 'Baking drives off water but keeps the sodium, sugar and fat. So you divide the batch totals by the weight that comes out of the oven.',
        board: {
          title: 'Per serving, after baking',
          lines: [
            'Batch sodium = sum of each ingredient’s sodium',
            'Dough 1,000 g with 2,400 mg sodium',
            'Baked 900 g (yield 90%): water gone, sodium stays',
            'Sodium per gram = 2,400 ÷ 900',
            'Per 30 g serving = that × 30',
          ],
        },
      },
      {
        solve: {
          title: 'Sodium in a baked serving',
          prompt: 'A cracker dough of 1,000 g contains 2,400 mg of sodium in total. Baking leaves 900 g of crackers. A serving is 30 g. How many milligrams of sodium in one serving, before rounding?',
          answer: 80,
          tolerance: 0.5,
          unit: 'mg',
          hints: ['The sodium does not bake off. Divide it by the baked weight.', '2,400 ÷ 900 = 2.667 mg per gram; × 30 g.'],
          solution: 'Sodium per gram of crackers = 2,400 ÷ 900 = 2.667 mg. Per 30 g serving = 2.667 × 30 = 80 mg. Dividing by the raw 1,000 g would give 72 mg, too low by 10%.',
          after: 'Eighty milligrams. Using the raw weight is the classic mistake, and it always makes the panel too low.',
        },
      },
      { say: 'Serving size is not your choice. FDA sets reference amounts customarily consumed, called RACCs, for each kind of food.' },
      {
        say: 'The reference amount, then the household measure: the serving is written as both, like "3 cookies (30g)".',
        board: {
          title: 'Serving size',
          lines: [
            'Set from the FDA reference amount (RACC)',
            'About 30 g for cookies, 40 g for a granola bar',
            'Shown as a household measure: "3 cookies (30g)"',
            'Under 2× the RACC: the whole pack is one serving',
            '2× to 3×: a second column for the whole pack',
          ],
        },
      },
      { say: 'A package with less than twice the reference amount is labeled as one serving. Between two and three times, the panel shows two columns.' },
      {
        say: 'Then each line is rounded by its own rule. Here are the ones you will use most.',
        board: {
          title: 'FDA rounding, the common lines',
          lines: [
            'Calories: under 5 → 0; to 50 → nearest 5; above → 10',
            'Fat: under 0.5 g → 0; under 5 g → nearest 0.5 g',
            'Fat: 5 g or more → nearest 1 g',
            'Sodium: under 5 → 0; 5–140 mg → nearest 5; above → 10',
            'Carbs, sugars, protein: nearest 1 g (under 0.5 → 0)',
          ],
        },
      },
      {
        check: {
          ask: 'A serving has 83 mg of sodium. What does the panel say?',
          replies: ['83 mg', '80 mg', '85 mg', '90 mg'],
          right: 2,
          why: 'From 5 to 140 mg, sodium rounds to the nearest 5 mg. 83 is nearer 85 than 80. Above 140 mg it would round to the nearest 10.',
        },
      },
      {
        check: {
          ask: 'A serving has 4.3 g of total fat. What does the panel say?',
          replies: ['4.5 g, since under 5 g rounds to the nearest half gram', '4 g, to the nearest gram', '0 g', '4.3 g, exactly as measured'],
          right: 0,
          why: 'Under 5 g, fat rounds to the nearest 0.5 g, so 4.3 becomes 4.5. At 5 g or more it would round to the nearest whole gram. Under 0.5 g it can read 0.',
        },
      },
      {
        lab: {
          title: 'Finish a granola bar panel',
          at: 0,
          intro: 'Come to the demonstration table. The software gave raw numbers for one 40 g granola bar. Round them, and check the claim marketing wants.',
          steps: [
            {
              do: 'Read the raw numbers',
              see: 'Per 40 g bar: calories 183.6, total fat 7.4 g, saturated fat 1.2 g, sodium 96 mg, carbohydrate 26.3 g, added sugars 9.6 g, protein 3.8 g.',
            },
            {
              do: 'Round the calories',
              ask: 'What should the calorie line say?',
              replies: ['180', '185', '184'],
              right: 0,
              why: 'Above 50 calories, round to the nearest 10. 183.6 is nearer 180 than 190.',
            },
            {
              do: 'Work out added sugars % DV',
              ask: 'Added sugars round to 10 g. The Daily Value is 50 g. What is the % DV?',
              replies: ['20%', '10%', '5%'],
              right: 0,
              why: '10 ÷ 50 = 0.20, so 20% DV. Percent DV is figured from the rounded grams here and shown to the nearest whole percent. At 20%, added sugar counts as high.',
            },
            {
              do: 'Check the claim "good source of protein"',
              see: 'Protein rounds to 4 g. The Daily Value is 50 g, so 4 g is 8%, under the 10% needed for "good source." The claim cannot go on this bar.',
            },
          ],
          record: 'In your own words: why must claims be checked against the rounded, finished panel?',
          after: 'Good. Marketing hears no from a developer often. Better from you now than from a regulator later.',
        },
      },
      { say: 'Watch for these: raw weight used for baked food, the wrong food form in the database, and added sugars forgotten.' },
      { say: 'And never pick a serving size to make the numbers look small. The reference amount sets it, and a regulator will check.' },
      { say: 'Check your own panel: the calories from 4-4-9 should land near the printed calories, and the allergens in the formula must be in the Contains line.' },
      {
        explain: {
          ask: 'Explain in your own words why the nutrients per serving go up when a dough loses water in the oven.',
          look: ['water', 'weight', 'baked', 'per gram', 'same', 'serving'],
          model: 'Baking drives off water, but the sodium, sugar and fat stay. The same nutrients now sit in fewer grams, so each gram, and each 30 g serving, holds more of them.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Add each ingredient’s nutrients for the batch, then divide by the baked weight.',
      'Serving sizes come from FDA reference amounts, not from the maker’s choice.',
      'Each line rounds by its own rule; % DV follows the rounded grams.',
      'Check claims against the finished, rounded panel.',
    ],
    words: [
      { term: 'FoodData Central', means: 'the USDA free database of nutrients in foods' },
      { term: 'RACC', means: 'reference amount customarily consumed: FDA’s basis for a serving size' },
      { term: 'rounding rule', means: 'the FDA rule for how each panel line is rounded' },
      { term: 'dual-column label', means: 'a panel showing per serving and per package side by side' },
      { term: 'spec sheet', means: 'a supplier document giving an ingredient’s makeup and limits' },
    ],
    homework: {
      deed: 'Build a sodium and calorie line for a recipe from FoodData Central',
      how: 'Use your Formula v1 from lesson 5. Look up each ingredient in USDA FoodData Central (pick the right form, raw or dry). Multiply its sodium and calories per 100 g by the grams you used, add them, divide by the finished weight, and multiply by a serving size. Round by the FDA rules. Write it all on one page.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'food302-8',
    title: 'Practice: cost and shelf life, the harder cases',
    minutes: 14,
    goals: [
      'Cost a unit when baking and packing lose product',
      'Predict shelf life across a twenty-degree gap with Q10',
      'Name the way a product fails, and the test that shows it',
    ],
    steps: [
      {
        say: 'Last practice lesson. In lesson 4 the numbers were tidy. Real batches lose weight, break, spill and age in ways you must plan for.',
        board: {
          title: 'FOOD 302 · Lesson 8: The harder cases',
          lines: [
            'Cost on what you SELL, not what you mix',
            'Q10 across more than ten degrees',
            'How a food fails, and the test that catches it',
            'Accelerated tests can mislead',
          ],
        },
      },
      { say: 'Real batches also lose product after the oven: broken pieces, the first bags of a run used to set the filler, samples kept for testing.' },
      { say: 'Here is the trap. You spend money on the raw mix, but you only sell what comes out of the oven and into bags. Cost must follow the product.' },
      {
        say: 'Work it in a chain: raw cost, through the yield, to the number of packs, to the cost of one pack.',
        board: {
          title: 'Cost through the yield',
          lines: [
            'Ingredients for 20 kg raw mix: $54.00',
            'Baking yield 85% → 17 kg of granola',
            'Bags of 340 g → 17,000 ÷ 340 = 50 bags',
            'Ingredient cost per bag = 54 ÷ 50',
            'Then add packaging, labor and overhead',
          ],
        },
      },
      {
        solve: {
          title: 'Ingredient cost per bag',
          prompt: 'Ingredients for a 20 kg raw granola mix cost $54.00. Baking yield is 85%. The granola is packed in 340 g bags. What is the ingredient cost per bag, in dollars?',
          answer: 1.08,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['$1.08'],
          hints: ['Baked weight = 20 kg × 0.85 = 17 kg = 17,000 g.', '17,000 ÷ 340 = 50 bags; $54.00 ÷ 50.'],
          solution: 'Baked granola = 20 × 0.85 = 17 kg. Bags = 17,000 g ÷ 340 g = 50. Ingredient cost per bag = $54.00 ÷ 50 = $1.08. Costing on the raw 20 kg would give 58.8 bags and $0.92, which is 15% too low.',
          after: 'One dollar and eight cents. Costing on the raw weight would have hidden sixteen cents a bag.',
        },
      },
      {
        check: {
          ask: 'Your bag now costs $2.00 in all, and you need a 35% margin on your selling price. What do you charge the store?',
          replies: ['$2.70, since 2.00 × 1.35', '$3.08, since 2.00 ÷ 0.65', '$2.35, cost plus 35 cents', '$4.00, double the cost'],
          right: 1,
          why: 'Margin is a share of the price, so price = 2.00 ÷ (1 − 0.35) = $3.08. Marking up 35% gives $2.70, only a 26% margin. The same trap as lesson 4, in a new coat.',
        },
      },
      { say: 'Write those losses into the cost as a percent, from real runs. A plant that ignores a 3% loss has handed away its profit on every case.' },
      {
        say: 'Now shelf life. When the test runs more than ten degrees warmer than the store, Q10 is raised to a power: the gap in degrees divided by ten.',
        board: {
          title: 'Q10 across any gap',
          lines: [
            'Factor = Q10 ^ (ΔT ÷ 10)',
            'ΔT = 10°C → Q10 once.   ΔT = 20°C → Q10 squared',
            'Q10 = 2.5, ΔT = 20 → 2.5 × 2.5 = 6.25',
            'Shelf life cool = shelf life warm × factor',
          ],
        },
      },
      { say: 'Q10 is not the same for every food or every way it fails. Developers estimate it from two or more warm temperatures, not from a guess.' },
      {
        solve: {
          title: 'Q10 across twenty degrees',
          prompt: 'A snack reaches the end of its shelf life in 6 weeks at 40°C. Q10 is 2.5. Predict its shelf life at 20°C, in weeks.',
          answer: 37.5,
          tolerance: 0.1,
          unit: 'weeks',
          hints: ['The gap is 20°C, so the factor is Q10 to the power 20 ÷ 10 = 2.', '2.5 × 2.5 = 6.25; then 6 × 6.25.'],
          solution: 'ΔT = 40 − 20 = 20°C. Factor = 2.5^(20 ÷ 10) = 2.5² = 6.25. Shelf life at 20°C ≈ 6 × 6.25 = 37.5 weeks. A prediction only: confirm with real-time storage.',
          after: 'About thirty-seven weeks, predicted. Small errors in Q10 grow fast when you square them, so confirm in real time.',
        },
      },
      {
        say: 'Before you choose a test, ask how this food will die. Each kind of failure has its own measure.',
        board: {
          title: 'How foods fail, and what to measure',
          lines: [
            'Goes soft or stale: moisture, water activity, crunch',
            'Goes rancid: smell panel, peroxide value',
            'Grows mold or bacteria: microbial counts',
            'Loses color or flavor: color reading, sensory panel',
            'Package fails: seal strength, leaks, gas',
          ],
        },
      },
      {
        lab: {
          title: 'Why did the crackers go soft?',
          at: 1,
          intro: 'Come to the canning bench. Joon has crackers stored in two pouches for six weeks. One batch failed early. Let us find out why.',
          steps: [
            {
              do: 'Taste both crackers',
              see: 'Pouch A crackers still snap. Pouch B crackers bend and taste stale. Neither smells rancid, and both look clean, with no mold.',
            },
            {
              do: 'Read the water activity meter',
              see: 'Pouch A crackers read a water activity of 0.31. Pouch B crackers read 0.52. At packing, both read 0.28.',
            },
            {
              do: 'Name the failure',
              ask: 'What failed in pouch B?',
              replies: ['Moisture got in, and the crackers lost their crunch', 'Bacteria grew and spoiled them', 'The fat oxidized and went rancid'],
              right: 0,
              why: 'Water activity rose from 0.28 to 0.52 and the crunch went. Crisp crackers soften as water activity climbs toward about 0.5. No rancid smell, no mold: this is a moisture failure.',
            },
            {
              do: 'Choose the fix',
              ask: 'Pouch B was a cheaper film. What is the best next step?',
              replies: ['Use a film with a better moisture barrier, then retest', 'Print a shorter date and keep the cheap film', 'Add salt to the crackers'],
              right: 0,
              why: 'The film let water vapor through. A better moisture barrier fixes the cause. A shorter date only hides it, and salt does not stop moisture getting in.',
            },
          ],
          record: 'In your own words: how did the water activity reading point to the cause?',
          after: 'Good detective work. Measure the failure you expect, or you may test for the wrong thing for months.',
        },
      },
      { say: 'Water activity is not the same as moisture. It measures how free the water is to move, react and feed microbes, from 0 to 1.' },
      { say: 'One warning on accelerated tests. Heat can cause failures that never happen on a real shelf, like chocolate melting or fats changing form.' },
      {
        check: {
          ask: 'A chocolate-coated bar is stored at 45°C to speed up aging, and the coating melts and blooms in a week. What do you conclude?',
          replies: ['The bar has a one-week shelf life', 'Q10 must be very high', 'That heat causes a failure the real shelf would not; test cooler and in real time', 'Chocolate cannot be sold in bars'],
          right: 2,
          why: 'Above its melting range, chocolate fails in a way it never would at room temperature. Accelerated temperatures must not change HOW the food fails, or the prediction means nothing.',
        },
      },
      { say: 'Plan the study so it can fail early: pull samples often near the end you expect, and keep untested spares in case a result looks odd.' },
      { say: 'Check your own work: cost on bags sold, not raw mix; square Q10 for twenty degrees; and confirm any prediction with a real-time study.' },
      {
        note: {
          prompt: 'Pick a food in your kitchen. Write how you think it fails first, and which measure from today would catch it.',
          example: 'Tortilla chips: they go stale from moisture first, so I would measure water activity and crunch, then rancidity.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cost a unit on what is packed and sold, after yield and losses.',
      'Across a gap of ΔT degrees, the Q10 factor is Q10 to the power ΔT ÷ 10.',
      'Name how a food fails first, then measure that: water activity, rancidity, microbes, color.',
      'An accelerated test must not change how the food fails.',
    ],
    words: [
      { term: 'water activity', means: 'a measure, 0 to 1, of how free the water in a food is to move and react' },
      { term: 'moisture barrier', means: 'how well a package film keeps water vapor out' },
      { term: 'peroxide value', means: 'a lab measure of early fat oxidation' },
      { term: 'failure mode', means: 'the way a product first becomes unacceptable' },
      { term: 'real-time study', means: 'storage at true shelf conditions for the full shelf life' },
    ],
    homework: {
      deed: 'Cost a homemade batch per pack, using its real baked yield',
      how: 'Bake or make a batch of something you can pack, such as granola, crackers or cookies. Write what the ingredients cost, weigh the raw mix and the finished batch, and work out the yield. Decide a pack size, count the packs, and divide the cost by the packs. Compare that to dividing by the raw weight. Keep the page.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'food302-9',
    title: 'On the job: a retail buyer’s request',
    minutes: 14,
    goals: [
      'Turn a buyer’s request into a brief and a target cost',
      'Place a project in a stage-gate process and call a gate',
      'Check supplier documents against the promises on the pack',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the work as it is done for pay. Each lesson is one real case, with the papers, the people and a message at the end.',
        board: {
          title: 'FOOD 302 · Lesson 9: A buyer’s request',
          lines: [
            'Unit 3 is the job: a case, its papers, its people',
            'Today: a grocery chain wants a new store brand',
            'From request to brief to target cost',
            'Gates, supplier papers, and an honest reply',
          ],
        },
      },
      { say: 'The case. Maria is a buyer for a regional grocery chain. She emails your company, which makes granola for other brands.' },
      {
        say: 'She wants a store-brand, high-protein granola. Here is her request, boiled down to what matters.',
        board: {
          title: 'The buyer’s request',
          lines: [
            'Store brand, 340 g bag, shelf price $4.99',
            'Claim on the front: "High Protein"',
            'No peanuts or tree nuts: sold as nut-free',
            'Shelf life: 9 months',
            'On shelves in 9 months from today',
          ],
        },
      },
      { say: 'A store brand, or private label, carries the store’s name but is made by a manufacturer like you. The store sets the price and the promises.' },
      { say: 'Your first job is not the kitchen. It is to work backward from her shelf price to the most each bag may cost you to make.' },
      {
        say: 'Two margins sit between your cost and her shelf: hers, and yours. Peel them off one at a time.',
        board: {
          title: 'Working back from the shelf',
          lines: [
            'Shelf price $4.99, retailer margin 30%',
            'Wholesale = 4.99 × (1 − 0.30)',
            'Your margin 35% on wholesale',
            'Most your bag may cost = wholesale × (1 − 0.35)',
            'That number becomes your target COGS',
          ],
        },
      },
      {
        solve: {
          title: 'The target cost',
          prompt: 'The shelf price is $4.99. The retailer takes a 30% margin on the shelf price, and you need a 35% margin on your wholesale price. What is the most a bag may cost you to make, to the nearest cent?',
          answer: 2.27,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$2.27'],
          hints: ['Wholesale = 4.99 × 0.70 = 3.49.', 'Target cost = 3.49 × 0.65.'],
          solution: 'Wholesale = 4.99 × (1 − 0.30) = $3.49. Target cost = 3.49 × (1 − 0.35) = $2.27. Every ingredient, the bag, labor and overhead must fit in $2.27.',
          after: 'Two twenty-seven. Protein ingredients are costly, so that number will shape every choice you make.',
        },
      },
      { say: 'Next, the claim. "High protein" needs 20% of the Daily Value per serving, which is 10 g, and the U.S. counts protein quality for that.' },
      {
        say: 'Companies run projects through a stage-gate process. Between stages, a team meets and makes a call.',
        board: {
          title: 'Stage-gate',
          lines: [
            'Scope → business case → develop → test → launch',
            'A gate between each stage',
            'At each gate: Go, Kill, Hold, or Recycle',
            'Gates use evidence: cost, tests, timing, risk',
          ],
        },
      },
      {
        check: {
          ask: 'At the testing gate, the granola fits the cost, but consumers rate it 5.8 on the 9-point scale against a pass line of 6.5. What is the call?',
          replies: ['Go: the cost is right', 'Recycle: send it back to development to improve the flavor', 'Kill the whole project at once', 'Hold forever and say nothing'],
          right: 1,
          why: 'It missed the pass rule set in advance, but the cost works and the fault is fixable. Recycle sends it back with a clear target. Kill is for a project with no fixable path.',
        },
      },
      { say: 'Every ingredient comes with papers: a spec sheet with its makeup and limits, and a certificate of analysis, a COA, for each lot shipped.' },
      {
        lab: {
          title: 'Read the protein crisp spec sheet',
          at: 0,
          intro: 'Come to the demonstration table. Here is the spec sheet for the soy protein crisps you planned to use. Read it against Maria’s promises.',
          steps: [
            {
              do: 'Read the makeup',
              see: 'Protein 60%, made from soy protein isolate and rice flour. Allergen: soy. Shelf life 12 months in the sealed bag.',
            },
            {
              do: 'Read the bottom line of the sheet',
              see: 'In small print: "Produced in a facility that also processes tree nuts."',
            },
            {
              do: 'Compare it to the request',
              ask: 'What does that line mean for Maria’s granola?',
              replies: ['It conflicts with the nut-free promise; find another supplier or ask for proof of control', 'Nothing, since nuts are not on the ingredient list', 'Add "contains soy" and ship it'],
              right: 0,
              why: 'The crisp may carry tree nut traces from shared equipment. A pack sold as nut-free needs a supply chain that can prove it. Ask for their allergen controls, or choose a dedicated nut-free supplier.',
            },
            {
              do: 'Note the soy',
              see: 'Soy is a major allergen, so the granola’s label will need "Contains: soy" no matter which crisp you choose, unless you change the protein.',
            },
          ],
          record: 'In your own words: why does a developer read the small print of every supplier sheet?',
          after: 'Good catch. Small print on a supplier sheet becomes a recall if nobody reads it.',
        },
      },
      { say: '"May contain" lines are voluntary in the U.S. and have no set wording, but they must be truthful. They never replace real allergen control.' },
      {
        say: 'Developers keep an allergen matrix: every ingredient down the side, every major allergen across the top, and the supplier’s plant risk too.',
        board: {
          title: 'The allergen matrix',
          lines: [
            'Rows: each ingredient and its supplier',
            'Columns: milk, egg, fish, shellfish, tree nuts,',
            'peanuts, wheat, soy, sesame',
            'Mark: in the ingredient, or shared plant risk',
            'Any mark becomes a label line or a supplier question',
          ],
        },
      },
      {
        check: {
          ask: 'Your matrix shows oats from a mill that also handles wheat. The granola will be labeled nut-free, not gluten-free. What do you do with that mark?',
          replies: ['Ignore it, since only nuts were promised', 'Note it, ask the mill about its controls, and settle any wheat warning before the label', 'Put "gluten free" on the front anyway', 'Remove the oats from the matrix'],
          right: 1,
          why: 'Every mark gets an answer, even ones outside the main promise. Wheat is a major allergen, so the risk is weighed and a decision recorded before the label is final.',
        },
      },
      { say: 'Last, the reply to Maria. Say what you can do, what you need from her, and when she will hear next. Never promise what your data does not show yet.' },
      {
        note: {
          prompt: 'Write the three points of your reply to Maria: what you can do, what you need, and when she will hear next.',
          example: 'We can hit $2.27 a bag. We need to confirm the nut-free promise with suppliers. Concept samples in three weeks.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Work back from the shelf price through each margin to find the target cost.',
      'Stage-gate meetings call Go, Kill, Hold or Recycle on evidence.',
      'Read every supplier spec sheet and COA against the promises on the pack.',
      'An allergen matrix turns every risk into a label line or a supplier question.',
    ],
    words: [
      { term: 'private label', means: 'a product sold under a store’s brand but made by another company' },
      { term: 'target COGS', means: 'the most a unit may cost to make, worked back from the shelf price' },
      { term: 'stage-gate', means: 'a project process with a go, kill, hold or recycle decision between stages' },
      { term: 'certificate of analysis', means: 'a supplier’s test results for one lot of an ingredient (COA)' },
      { term: 'allergen matrix', means: 'a table of every ingredient against every major allergen' },
      { term: 'cross-contact', means: 'an allergen getting into a food by shared equipment or handling' },
    ],
    homework: {
      deed: 'Work back a target cost for a store-brand food you buy',
      how: 'Pick a store-brand food in your kitchen and write its shelf price. Assume the store keeps 30% and the maker keeps 35%. Work back to the most it can cost to make. Then read its label and list every allergen in it, and any "may contain" line. Write it on one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'food302-10',
    title: 'On the job: the consumer test before a launch',
    minutes: 14,
    goals: [
      'Plan a consumer test that answers a manager’s real question',
      'Screen and treat test participants fairly and safely',
      'Write a topline report that leads with the decision',
    ],
    steps: [
      {
        say: 'Today’s case comes from a marketing director. She has a deadline and a worry, and you have the tools to answer both.',
        board: {
          title: 'FOOD 302 · Lesson 10: The launch test',
          lines: [
            'The question: will shoppers notice, and still like it?',
            'Two tests, a screened panel, a pass rule',
            'Running the day, reading the results',
            'A one-page topline, decision first',
          ],
        },
      },
      { say: 'The case. Your company cut the sugar in its best-selling granola by 25%. The director asks: will shoppers notice, and will they still like it?' },
      { say: 'Two questions, so two tests. First a triangle test: can people tell? Then a consumer test: do they like it as well, and which do they prefer?' },
      {
        say: 'You write the plan before anything is poured, and she signs off on the pass rule.',
        board: {
          title: 'The test plan',
          lines: [
            'Triangle: 36 panelists, all six orders, 6 times each',
            'Consumer: 100 regular granola eaters, both versions',
            '9-point liking, sweetness JAR, then preference',
            'Pass: liking within 0.3 of the original',
            'and no clear preference for the original',
          ],
        },
      },
      { say: 'A central location test brings people to a room like this one. A home use test sends samples home for a week. Here a central test is enough.' },
      {
        say: 'Recruiting uses a screener: a short list of questions that lets the right people in and keeps the wrong ones out.',
        board: {
          title: 'The screener',
          lines: [
            'Age 18 or over',
            'Eats granola at least once a week',
            'Does not work in food, marketing or market research',
            'No allergy to oats, soy, milk or any ingredient listed',
            'Agrees to the consent form',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the screener turn away people who work in food marketing?',
          replies: ['They are too busy', 'They taste differently from everyone else', 'They may judge like insiders or know the products, which biases a consumer test', 'It is required by the FDA'],
          right: 2,
          why: 'A consumer test wants ordinary shoppers. Insiders think about products like professionals and may guess what is being tested, so their answers do not stand for the market.',
        },
      },
      { say: 'Treat participants fairly. They give informed consent, may stop at any time, and are told every ingredient before they taste.' },
      { say: 'They are paid as promised, even if they stop early, and their answers are kept private, filed under a number, not a name.' },
      { say: 'At a university, a taste test with people usually needs an ethics board review first. Companies follow their own written rules.' },
      {
        lab: {
          title: 'The test day and its numbers',
          at: 2,
          intro: 'Come to the tasting table. The test ran yesterday in the booths. Beatriz has the tallies. Let us read them against the plan.',
          steps: [
            {
              do: 'Check how it was run',
              see: 'Booths under the same light, samples at room temperature, random codes, balanced orders, water between samples. Two people stopped early and were paid in full.',
            },
            {
              do: 'Read the triangle result',
              ask: '15 of 36 picked the odd sample. The table needs 18 for 36. What does that show?',
              replies: ['No difference was shown at this panel size', 'Everyone could tell them apart', 'Most people prefer the new one'],
              right: 0,
              why: 'Fifteen is under the 18 needed, so guessing could explain it. That does not prove the two are identical, but no difference was shown with 36 people.',
            },
            {
              do: 'Read the consumer result',
              see: 'Mean liking: original 7.2, new 7.1. Preference: 54 chose the original, 46 the new. Sweetness: 71% just about right for the new version.',
            },
            {
              do: 'Judge the preference',
              ask: 'With 100 consumers, a preference needs 61 to be clear. Is 54 to 46 a clear preference?',
              replies: ['No, 54 is under 61, so no clear preference', 'Yes, 54 is more than half', 'Yes, any gap of 8 counts'],
              right: 0,
              why: 'With two samples, chance alone gives about 50 each. You need 61 of 100 to rule out chance at the usual 5% level. 54 does not get there.',
            },
          ],
          record: 'In your own words: does "no difference shown" prove the two granolas are the same?',
          after: 'Good reading. The pass rule was set before the test, and the new granola met it.',
        },
      },
      {
        solve: {
          title: 'Top-2-box for the new granola',
          prompt: 'Of the 100 consumers, 43 gave the new granola an 8 and 15 gave it a 9 on the 9-point scale. What is its top-2-box percent?',
          answer: 58,
          tolerance: 0.01,
          unit: '%',
          hints: ['Top-2-box counts the 8s and the 9s together.', '(43 + 15) ÷ 100 × 100.'],
          solution: '43 + 15 = 58 people scored 8 or 9. 58 ÷ 100 = 58% top-2-box.',
          after: 'Fifty-eight percent. Directors like that number because it counts the real fans.',
        },
      },
      {
        say: 'Now the report. A busy director reads the first two lines. So the decision goes first and the details after.',
        board: {
          title: 'The topline report',
          lines: [
            'Recommendation, in one sentence',
            'The question and the two tests, in one line',
            'Results with numbers: triangle, liking, preference',
            'Limits: what this test could not tell you',
            'Next step and its date',
          ],
        },
      },
      {
        code: {
          title: 'The topline email',
          kind: 'write',
          prompt: 'Write the topline email to the director. Lead with your recommendation, then give the triangle, liking and preference results with their numbers, one limit, and the next step.',
          starter: 'Subject: Reduced-sugar granola test results\n\n',
          tests: [
            { name: 'About 60 to 160 words', words: [60, 160] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Gives a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Reports the triangle test', uses: 'triangle', flags: 'i' },
            { name: 'Reports liking or preference', uses: 'lik|prefer', flags: 'i' },
            { name: 'Uses the real numbers', count: '\\d+', min: 3 },
          ],
          hints: ['Start with "We recommend…" in the first sentence.', 'Give 15 of 36, 7.1 against 7.2, and 54 to 46, then say what the test could not show.'],
          solution: 'Subject: Reduced-sugar granola test results\n\nWe recommend launching the reduced-sugar granola. In a triangle test, 15 of 36 panelists picked the odd sample, below the 18 needed, so no difference was shown. One hundred granola eaters rated liking at 7.1 for the new version and 7.2 for the original, within our 0.3 pass line. Preference was 54 to 46, not a clear preference for either. One limit: this was one tasting, not a week of eating at home. Next, we start the shelf-life study on Monday.',
          review: 'Recommendation first, real numbers, an honest limit, a dated next step.',
          after: 'That is a report a director can act on in thirty seconds.',
        },
      },
      { say: 'Keep everything: the plan, the ballots, the raw data and the analysis. A decision this size may be questioned months later.' },
      {
        check: {
          ask: 'The director wishes the new version had won the preference and asks you to rerun the test until it does. What do you say?',
          replies: ['Yes, and report only the run that wins', 'No: retesting until it wins makes the result meaningless; the planned test answered it', 'Yes, but with fewer people', 'Change the ballot to say "new, improved"'],
          right: 1,
          why: 'Running a test again and again until chance gives the hoped-for result is cherry-picking. The pass rule was set in advance and was met. That is your answer, and it is a good one.',
        },
      },
      { say: 'Notice the result is good news even without a win. The sugar came out and shoppers did not mind. That is exactly what she needed to know.' },
      {
        note: {
          prompt: 'Write the one limit of yesterday’s test you would want the director to know, and how a later test could cover it.',
          example: 'It was one tasting in a booth. A home use test over a week would show if the new granola still pleases with daily eating.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Match each question to a test: a triangle for "notice", a consumer test for "like".',
      'A screener picks real shoppers; consent, the right to stop and privacy protect them.',
      'Read results against the pass rule set before the test, not after.',
      'A topline report leads with the decision, then the numbers, a limit and the next step.',
    ],
    words: [
      { term: 'central location test', means: 'a consumer test run in one room, such as a booth area or a mall' },
      { term: 'home use test', means: 'a consumer test where people take samples home for days' },
      { term: 'screener', means: 'questions that decide who may take part in a test' },
      { term: 'informed consent', means: 'agreeing to take part after being told what the test involves' },
      { term: 'topline report', means: 'a short summary of results, decision first' },
    ],
    homework: {
      deed: 'Write a screener and a consent note for a taste test',
      how: 'For the test plan you wrote in lesson 6, write a five-question screener (age, how often they eat the food, allergies to any ingredient, whether they work in food) and a short consent note: what they will taste, every ingredient, that they can stop at any time, and how their answers are kept. Keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'food302-11',
    title: 'On the job: the label and claims review',
    minutes: 14,
    goals: [
      'Sort front-of-pack words into the kinds of claim the U.S. regulates',
      'Check a protein claim with protein quality and a gluten-free claim',
      'Write a review back to marketing that offers fixes, not just no',
    ],
    steps: [
      {
        say: 'Today you are the last pair of eyes before a package is printed. A printing plate costs money, and a wrong claim can cost a lawsuit or a recall.',
        board: {
          title: 'FOOD 302 · Lesson 11: The claims review',
          lines: [
            'The case: package art from marketing',
            'Sort each claim by kind',
            'Check each one against the rule and the data',
            'Write back: what passes, what fails, what instead',
          ],
        },
      },
      {
        say: 'The case. Marketing sends the front of the new granola bag, and wants it at the printer on Friday. Here is what it says.',
        board: {
          title: 'The front of the bag',
          lines: [
            '"HIGH PROTEIN"',
            '"All Natural"',
            '"Gluten Free"',
            '"Heart Healthy"',
            '"25% Less Sugar"',
          ],
        },
      },
      {
        say: 'Claims come in kinds, and each kind has its own rules in the U.S.',
        board: {
          title: 'Kinds of claim (U.S.)',
          lines: [
            'Nutrient content: "high protein", "less sugar"',
            '   defined amounts; relative claims name a reference',
            'Health claim: links a food to a disease; FDA-authorized',
            'Structure/function: "fiber supports regularity"',
            'Other terms: "natural" (no formal definition)',
          ],
        },
      },
      { say: 'Start with protein. For a protein claim, the %DV must be shown and figured with the protein’s quality score, called the PDCAAS.' },
      {
        solve: {
          title: 'Is it really high in protein?',
          prompt: 'A serving has 10 g of protein. Its protein quality score (PDCAAS) is 0.90. The Daily Value for protein is 50 g. What is the quality-corrected percent Daily Value?',
          answer: 18,
          tolerance: 0.1,
          unit: '%',
          hints: ['Corrected protein = 10 g × 0.90 = 9 g.', '% DV = 9 ÷ 50 × 100.'],
          solution: 'Corrected protein = 10 × 0.90 = 9 g. % DV = 9 ÷ 50 = 18%. "High" needs 20% DV or more; "good source" is 10 to 19%. So this granola may say "good source of protein," not "high protein."',
          after: 'Eighteen percent. Ten grams looked like enough, but quality brought it under the line.',
        },
      },
      { say: 'So "High Protein" fails as drawn. Two fixes: say "good source of protein," or change the formula to add better-quality protein. Both are real options.' },
      { say: '"Gluten free" has an FDA definition: under 20 parts per million of gluten. Oats are often mixed with wheat in fields and mills.' },
      {
        check: {
          ask: 'The granola is made from oats with no wheat in the formula. Can it say "Gluten Free"?',
          replies: ['Yes, since oats are not wheat', 'Only with oats kept away from wheat, and testing that shows under 20 ppm gluten', 'No food with oats can ever say gluten free', 'Yes, if it also says "natural"'],
          right: 1,
          why: 'Regular oats often carry wheat from shared fields and mills. Gluten-free oats are grown and handled to avoid that, and testing must show under 20 ppm. Without both, the claim is not safe.',
        },
      },
      { say: '"25% Less Sugar" is a relative claim. It must name what it is compared to, like "than our original granola," and show the amounts near the claim.' },
      { say: '"Heart Healthy" is the risky one. A link to heart disease is a health claim, allowed only in wording FDA has authorized.' },
      { say: 'And the food must meet that claim’s conditions too. Most granolas cannot, so the usual advice is to drop it unless an authorized claim fits.' },
      {
        check: {
          ask: 'Which words make "25% Less Sugar" a claim the bag can carry?',
          replies: ['"25% less sugar than our original granola," with both amounts shown near it', '"25% less sugar" alone, in larger type', '"25% less sugar, all natural"', '"Up to 25% less sugar"'],
          right: 0,
          why: 'A relative claim must name the food it is compared to and give the amounts, so a shopper can see what "less" means. Bigger type or extra words do not fix a missing reference.',
        },
      },
      { say: '"All Natural" has no formal FDA definition. FDA’s long-standing view is that nothing artificial or synthetic was added. It still draws lawsuits.' },
      {
        lab: {
          title: 'Review the back of the bag',
          at: 0,
          intro: 'Come to the demonstration table. The back panel is printed on a proof. The formula sheet is beside it. Check one against the other.',
          steps: [
            {
              do: 'Read the formula',
              see: 'Oats 52%, honey 14%, soy protein crisps 12%, sunflower oil 10%, sesame seeds 6%, dried cranberries 5%, salt 1%.',
            },
            {
              do: 'Read the Contains line on the proof',
              see: 'The proof says: "Contains: soy."',
            },
            {
              do: 'Find the problem',
              ask: 'What is wrong with the Contains line?',
              replies: ['Sesame is missing; it is a major allergen in the U.S. since 2023', 'Oats must be listed as an allergen', 'Honey must be listed as an allergen'],
              right: 0,
              why: 'Sesame became the ninth major food allergen in the U.S. on January 1, 2023. A granola with sesame seeds must name it, so the line reads "Contains: soy, sesame."',
            },
            {
              do: 'Check the ingredient order',
              see: 'The proof lists oats, honey, soy protein crisps, sunflower oil, sesame seeds, dried cranberries, salt: in descending order by weight, which matches the formula. That part passes.',
            },
          ],
          record: 'In your own words: why does the label reviewer work from the formula, not from the art alone?',
          after: 'Good. A missing allergen is the most common cause of food recalls in the U.S. You just stopped one.',
        },
      },
      {
        say: 'Reviewers work from a checklist, so nothing depends on memory on a busy Friday.',
        board: {
          title: 'The label review checklist',
          lines: [
            'Name, net quantity in U.S. and metric units',
            'Ingredients by weight, matching the formula',
            'Contains line: all nine major allergens checked',
            'Panel built from the final formula, rounded by rule',
            'Every claim: its rule, its data, on file',
          ],
        },
      },
      { say: 'Keep the evidence for every claim on file: the panel calculation, the lab test, the supplier letter. If anyone asks, you can show it.' },
      {
        code: {
          title: 'The review email to marketing',
          kind: 'write',
          prompt: 'Write to the marketing lead. Say which claims pass, which fail and why, and offer a fix for each one that fails. Keep it short and friendly.',
          starter: 'Hi Dana,\n\nThe claims on the granola bag are wrong.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Covers the protein claim', uses: 'protein', flags: 'i' },
            { name: 'Covers gluten free', uses: 'gluten', flags: 'i' },
            { name: 'Covers heart healthy', uses: 'heart', flags: 'i' },
            { name: 'Names the missing allergen', uses: 'sesame', flags: 'i' },
            { name: 'Offers a fix', uses: 'instead|could|suggest|fix', flags: 'i' },
          ],
          hints: ['Lead with what passes, then each fail with a reason and a fix.', 'Protein: "good source" instead of "high". Gluten free: only with tested gluten-free oats. Heart healthy: drop it. Add sesame to the Contains line.'],
          solution: 'Hi Dana,\n\nThanks for the art. Most of the bag is ready, and the ingredient list matches the formula. Four changes before Friday. First, the protein is 18% of the Daily Value after its quality score, so we could say "good source of protein" instead of "high protein." Second, "gluten free" needs tested gluten-free oats, which we do not use yet, so please drop it for now. Third, "heart healthy" would be a health claim we cannot support, so I suggest we remove it. Fourth, the Contains line must say soy and sesame. "25% less sugar" can stay if we add "than our original granola" with the amounts. Happy to look at the next proof today.',
          review: 'Friendly tone, each failed claim with a reason and a fix, the allergen caught, an offer to help.',
          after: 'Clear, kind and fixable. Marketing will come back to a reviewer like that.',
        },
      },
      { say: 'Rules change. The definition of "healthy" was updated in 2024. Before any review, check FDA’s current Food Labeling Guide and the latest rules.' },
      {
        note: {
          prompt: 'Find one front-of-pack claim on a food at home. Write what kind of claim it is and what rule or data it needs.',
          example: '"Excellent source of fiber": a nutrient content claim. It needs 20% DV of fiber per serving or more.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sort each claim: nutrient content, health, structure/function, or an undefined term.',
      'A protein claim is judged on quality-corrected protein; "gluten free" means under 20 ppm.',
      'Check the back panel against the formula: order by weight, all nine major allergens.',
      'Write back with a reason and a fix for every claim that fails, and keep the evidence on file.',
    ],
    words: [
      { term: 'health claim', means: 'a claim linking a food to a disease, allowed only as FDA authorizes' },
      { term: 'relative claim', means: 'a claim like "less" or "reduced" that compares to a named food' },
      { term: 'PDCAAS', means: 'a protein quality score used to correct protein for a %DV' },
      { term: 'structure/function claim', means: 'a claim about how a nutrient affects the body’s normal working' },
      { term: 'substantiation', means: 'the evidence kept on file that a claim is true' },
      { term: 'proof', means: 'a printed sample of the label art, checked before the real print run' },
    ],
    homework: {
      deed: 'Review three food labels against the U.S. claim rules',
      how: 'Pick three packaged foods. For each, write every front-of-pack claim, sort it by kind (nutrient content, health, structure/function, other), and check one nutrient claim against the panel. Note the Contains line. Write a one-line verdict per food. Use FDA’s Food Labeling Guide.',
      link: 'https://www.fda.gov/food/food-labeling-nutrition',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'food302-12',
    title: 'On the job: from test kitchen to the plant',
    minutes: 14,
    goals: [
      'Assemble the handoff packet that lets a plant make the product',
      'Check a plant trial against the finished product spec',
      'Work out a launch break-even and know what to watch after',
    ],
    steps: [
      {
        say: 'The granola passed every gate. Now it leaves your kitchen. Today is the handoff to the plant, and the launch that follows.',
        board: {
          title: 'FOOD 302 · Lesson 12: Kitchen to plant',
          lines: [
            'The handoff packet',
            'The spec: good turned into numbers',
            'The plant trial and the fill weight',
            'Break-even, and what to watch after launch',
          ],
        },
      },
      { say: 'The case. The co-manufacturer runs its first trial on the full-size line next week. They have never made your granola. Your papers must be enough.' },
      {
        say: 'Tech transfer is the packet that carries the product from you to the plant.',
        board: {
          title: 'The handoff packet',
          lines: [
            'Final formula, with version number and date',
            'Process spec: oven settings, times, critical steps',
            'Finished product spec: targets and limits',
            'Packaging spec and label files',
            'Shelf-life protocol, and who signs off',
          ],
        },
      },
      { say: 'The finished product spec turns "good" into numbers: moisture, water activity, color, cluster size, bag weight. Each one has a target and limits.' },
      {
        check: {
          ask: 'Why does the spec give limits, like water activity 0.30 to 0.45, instead of only a target of 0.38?',
          replies: ['Limits look more scientific', 'Every batch varies a little; limits say what is still acceptable and what must be held', 'The plant may choose any value it likes', 'Targets are not allowed by law'],
          right: 1,
          why: 'No two batches are exactly alike. Limits tell the plant what is in and what is out, so a batch outside them is held and checked, not shipped on a guess.',
        },
      },
      { say: 'A version number on every page matters. If the plant has version 6 and you meant version 7, the trial tests the wrong food.' },
      { say: 'At the trial you watch the line, taste the product, and check it against every number in the spec. Bag weight is the first one to go wrong.' },
      {
        say: 'In the U.S., packed goods follow NIST Handbook 133 for checking net contents. The core idea is simple.',
        board: {
          title: 'Fill weight',
          lines: [
            'The AVERAGE of a sample must meet the label',
            'Few packs may fall below, and none by too much',
            'So the filler aims a little ABOVE the label',
            'Every gram over the label is product given away',
          ],
        },
      },
      {
        lab: {
          title: 'Check the trial bags',
          at: 1,
          intro: 'Come to the canning bench. Joon brought twelve bags off the trial line, labeled 340 g. Here is the scale.',
          steps: [
            {
              do: 'Weigh the twelve bags',
              see: 'The net weights run from 331 g to 343 g. The average of the twelve is 337.5 g.',
            },
            {
              do: 'Judge the fill',
              ask: 'The label says 340 g and the sample averages 337.5 g. What do you conclude?',
              replies: ['The run is short-filled; raise the filler target and recheck', 'It is fine, since it is within 1%', 'Change the label to 335 g after printing'],
              right: 0,
              why: 'The average must meet the labeled amount. At 337.5 g the run is short. The filler target goes up a few grams, the bags are rechecked, and the short bags are held.',
            },
            {
              do: 'Read water activity on three bags',
              see: 'The meter reads 0.36, 0.39 and 0.41. The spec limits are 0.30 to 0.45. Water activity passes.',
            },
            {
              do: 'Taste against the approved sample',
              see: 'Color and crunch match the approved sample. The clusters are a little smaller, from the plant’s stronger mixer. You note it for the next run.',
            },
          ],
          record: 'In your own words: what happens to a trial run that misses its fill weight?',
          after: 'Good. A trial is for finding exactly this, before a full run fills a warehouse.',
        },
      },
      { say: 'The shelf-life study starts on product from the plant, not the kitchen. Its protocol is written and signed before the first bag goes into storage.' },
      {
        say: 'A retailer’s new item also costs money up front: setup, the first run, sometimes slotting fees paid to the retailer for shelf space.',
        board: {
          title: 'Launch break-even',
          lines: [
            'Contribution per bag = wholesale price − cost',
            '3.49 − 2.27 = $1.22 a bag',
            'Fixed launch costs: $30,000',
            'Break-even bags = fixed costs ÷ contribution',
            'Round UP: you cannot sell part of a bag',
          ],
        },
      },
      {
        solve: {
          title: 'How many bags to break even?',
          prompt: 'Your granola sells to the store at $3.49 a bag and costs $2.27 to make. Launch costs, including slotting fees and the first run setup, are $30,000. How many bags must you sell to break even? Round up to a whole bag.',
          answer: 24591,
          tolerance: 1,
          unit: 'bags',
          accept: ['24,591'],
          hints: ['Each bag contributes 3.49 − 2.27 = $1.22.', '30,000 ÷ 1.22 = 24,590.2, then round up.'],
          solution: 'Contribution = 3.49 − 2.27 = $1.22 a bag. Break-even = 30,000 ÷ 1.22 = 24,590.2, so 24,591 bags. Only after that does the launch start to earn.',
          after: 'About twenty-four and a half thousand bags. That is why launches are watched so closely.',
        },
      },
      { say: 'Slotting fees, free cases and opening promotions are common for new items. Ask the buyer for them early, so the business case is honest.' },
      { say: 'After launch, the numbers to watch are velocity, the bags sold per store per week, and repeat purchase. A food that sells once and never again fails.' },
      {
        check: {
          ask: 'The plant’s first full run has water activity of 0.49, over the 0.45 limit, and the truck leaves tonight. What is right?',
          replies: ['Ship it: the customer is waiting', 'Hold the lot, find the cause, and decide on evidence; tell the customer if it will be late', 'Change the spec to 0.50 after the fact', 'Ship it and say nothing'],
          right: 1,
          why: 'A lot outside spec is held, not shipped on hope. High water activity means early staling. Find the cause, fix it, record the deviation, and be honest about the date.',
        },
      },
      { say: 'Your work does not end at launch. Complaints, plant data and sales tell you what to improve, and the next idea is often a new flavor of this one.' },
      {
        explain: {
          ask: 'Explain in your own words what the plant needs from you to make the product right without you there.',
          look: ['formula', 'version', 'process', 'spec', 'limits', 'packaging'],
          model: 'The plant needs the final dated formula, the process settings, a finished product spec with targets and limits, the packaging and label files, and the shelf-life protocol, so they can make it and check it themselves.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The handoff packet carries the dated formula, process, spec, packaging and shelf-life protocol.',
      'A spec gives each measure a target and limits; out of limits means hold, not ship.',
      'The average fill must meet the label, so the filler aims a little above it.',
      'Break-even bags = fixed launch costs ÷ contribution per bag; then watch velocity and repeat sales.',
    ],
    words: [
      { term: 'tech transfer', means: 'handing a product from development to the plant that will make it' },
      { term: 'finished product spec', means: 'the targets and limits a finished product must meet' },
      { term: 'plant trial', means: 'a first test run of a product on the full-size line' },
      { term: 'slotting fee', means: 'a payment some retailers charge to place a new item on the shelf' },
      { term: 'break-even', means: 'the number of units sold at which income just covers costs' },
      { term: 'velocity', means: 'units sold per store per week' },
    ],
    homework: {
      deed: 'Write a finished product spec for a food you make',
      how: 'Choose a food you make often. Write a one-page spec: its name and pack size, then four to six measures with a target and limits (weight per piece or pack, color by eye, texture, thickness or size, taste notes). Make one batch and check it against your spec. Mark what passed and what did not.',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'food302-13',
    title: 'Your project: plan your product',
    minutes: 13,
    goals: [
      'Choose a dry snack to improve and write its product brief',
      'Set a control, one-change variants and a test plan with a pass rule',
      'Plan the project safely, with a schedule and a budget',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you run one real project, in your own kitchen: a product of your own, from brief to a finished product sheet.',
        board: {
          title: 'FOOD 302 · Lesson 13: Plan your product',
          lines: [
            '13 plan it · 14 make and test it',
            '15 check and improve it · 16 finish and show it',
            'Each lesson’s homework is that step, done for real',
            'At the end: a product sheet you can show anyone',
          ],
        },
      },
      { say: 'Your product: a better version of a dry snack you already eat. Granola, crackers, cookies, a snack mix or a spice blend all work well.' },
      {
        say: 'Why dry? It is safe to make at home, keeps without special processing, and is easy to share for tasting. Keep inside these lines.',
        board: {
          title: 'Project rules',
          lines: [
            'A dry, baked or no-cook snack',
            'No canning, no meat, no cream fillings, no oils with garlic',
            'Made for tasting with people who agreed, not for sale',
            'Tasters told every ingredient, and asked about allergies',
            'Records kept for every batch',
          ],
        },
      },
      { say: 'Those limits are about safety. Canned, low-acid and oil-infused foods need tested processes and, to sell, expert sign-off. A dry snack needs neither.' },
      { say: 'Start with the brief, as in lesson 1. Who is it for, what need does it meet, what format, what price, and what limits does it have?' },
      { say: 'Make the need specific. "Healthier granola" is a wish. "Granola with half the added sugar that still tastes sweet" is a target you can test.' },
      {
        code: {
          title: 'Your product brief',
          kind: 'write',
          prompt: 'Write the brief for your product in one paragraph: who it is for, the need, the format and pack size, a price, and its limits, including allergens.',
          starter: 'My product is a snack.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Says who it is for', uses: '\\bfor\\b', flags: 'i' },
            { name: 'Gives a price', uses: '\\$\\s?\\d' },
            { name: 'Names its allergens or says it has none', uses: 'allergen|contains|free of', flags: 'i' },
            { name: 'Gives a pack size or weight', uses: '\\d+\\s?(g|grams|oz|ounces)\\b', flags: 'i' },
          ],
          hints: ['Use the five parts of the brief from lesson 1: who, need, format, price, limits.', 'Write numbers: a pack such as 300 g, a price such as $5.50, and the allergens by name.'],
          solution: 'My product is a crunchy oat granola for college students who want breakfast with less sugar. The need: granola that still tastes sweet with half the added sugar of the one I buy now. The format is a 300 g resealable bag. The price should be about $5.50, the same as the brand I buy. Limits: it contains oats and sunflower seeds, no tree nuts or peanuts, and its allergens are named on the label: contains milk, from the butter. It must stay crunchy for two weeks in the bag.',
          review: 'A specific need that can be tested, real numbers, honest allergens.',
          after: 'Good. A brief with numbers in it is a brief you can test against.',
        },
      },
      { say: 'Next, the control. It is the recipe you make now, or the store product you want to beat, written by weight as Formula v1, as in lesson 5.' },
      {
        say: 'Then one or two variants, each with ONE change from the control. More than that, and a small home panel cannot tell you anything.',
        board: {
          title: 'Control and variants',
          lines: [
            'v1 control: the recipe as it is now, in grams',
            'v2: one change (added sugar down 50%)',
            'Optional v3: one other change, tested against v1',
            'Same oven, pan, time and portion for all',
            'Write every version down before you bake',
          ],
        },
      },
      {
        check: {
          ask: 'Your v2 cuts the honey in half. You also want to try a pinch of cinnamon to keep it tasting sweet. How should you test the cinnamon?',
          replies: ['Add it to v2 as well, so you get two changes in one batch', 'Make it a separate v3, or test it after v2’s result', 'Skip the control this time', 'Taste it yourself and decide'],
          right: 1,
          why: 'Two changes in one batch hide which one did what. Test cinnamon on its own, as v3 against the control, or in a later round once you know what the honey cut does.',
        },
      },
      { say: 'Now the test plan, from lesson 6. Ask your question first. "Can people notice?" calls for a triangle test.' },
      { say: '"Do they like it as much?" calls for a 9-point liking score and a preference question. You may run both, the triangle first.' },
      { say: 'Be honest about size. Eight to twelve friends make a pilot panel. It finds big problems and guides your next change. It does not prove a market.' },
      {
        solve: {
          title: 'How much to bake for tasting',
          prompt: 'Your test needs 18 cups of each version, 15 g in each cup. You want 25% extra for spills and second tastes. How many grams of each version should you make?',
          answer: 337.5,
          tolerance: 1,
          unit: 'g',
          hints: ['Cups × grams per cup: 18 × 15 = 270 g.', 'Add 25%: 270 × 1.25.'],
          solution: 'Needed: 18 × 15 = 270 g. With 25% extra: 270 × 1.25 = 337.5 g, so make about 340 g of each version, after baking. If baking yield is 85%, mix about 400 g raw.',
          after: 'About 340 g finished of each. Remember the yield: mix more raw than you need baked.',
        },
      },
      {
        say: 'Put dates on it. A project with no schedule drifts. Here is a simple plan for two weeks of evenings.',
        board: {
          title: 'Your project plan',
          lines: [
            'Day 1: brief, Formula v1, test plan (today)',
            'Day 3–4: make v1 and v2, run the tasting',
            'Day 5–14: read results, one improvement, label, cost',
            'Day 15: product sheet, and show it to someone',
            'Budget: ingredients for three small batches',
          ],
        },
      },
      { say: 'Safety at home: wash hands, clean the counter, keep raw flour and dough away from tasting cups, and cool a baked snack fully before you seal it.' },
      {
        check: {
          ask: 'One friend on your panel has a tree nut allergy, and your granola has almonds. What is the right plan?',
          replies: ['Serve a smaller cup to that friend', 'Pick a recipe without tree nuts, or thank that friend and leave them out of tasting', 'Tell them the almonds are tiny', 'Let them decide after tasting'],
          right: 1,
          why: 'An allergy can be serious from a trace. Either make the product nut-free for everyone, or keep that person out of the tasting. Never serve an allergen to someone allergic to it.',
        },
      },
      { say: 'Keep every page in one folder: brief, formulas, plans, results. In lesson 16 that folder becomes your portfolio piece.' },
      {
        note: {
          prompt: 'Write the question your test will answer, the test you will use, and your pass rule, before you bake anything.',
          example: 'Question: do people like v2 as much as v1? Test: 9-point liking and preference, 10 tasters. Pass: v2 within 0.5 of v1.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pick a dry snack: safe at home, stable, easy to share, and inside the project rules.',
      'Write a specific, testable brief with real numbers and its allergens.',
      'Make a control and one-change variants, with a test plan and pass rule set first.',
      'Plan the dates, the amounts to bake, and the tasters’ safety.',
    ],
    words: [
      { term: 'project brief', means: 'your product’s who, need, format, price and limits on one page' },
      { term: 'pilot panel', means: 'a small group of tasters used to find big problems early' },
      { term: 'variant', means: 'a version of a product with one planned change from the control' },
      { term: 'project plan', means: 'the steps of a project with dates and a budget' },
    ],
    homework: {
      deed: 'Plan your product: brief, Formula v1, variant and test plan',
      how: 'Pick your dry snack. Write the brief, then Formula v1 in grams (from lesson 5, or weigh a fresh batch). Write v2 with one change. Write the test plan: question, test, 8 to 12 tasters, how you will ask about allergies, codes, ballot, pass rule. Add dates for the next steps. Put all of it in one folder or document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'food302-14',
    title: 'Your project: make it and test it',
    minutes: 14,
    goals: [
      'Make the control and the variant by weight and record the yield',
      'Run a fair, coded home taste test',
      'Record the results and the tasters’ words honestly',
    ],
    steps: [
      {
        say: 'Today is making day. You bake both versions, keep a batch record, and run your tasting the way a lab would, with paper cups instead of booths.',
        board: {
          title: 'FOOD 302 · Lesson 14: Make it, test it',
          lines: [
            'Both versions, same day, same oven',
            'A batch record for each',
            'Coded cups, balanced order, one clear question',
            'Every number and comment written down',
          ],
        },
      },
      {
        say: 'Each batch gets its own record. Fill it in as you work, not from memory after.',
        board: {
          title: 'Batch record',
          lines: [
            'Date, version number, who made it',
            'Each ingredient: planned grams and actual grams',
            'Oven temperature, pan, time, any change',
            'Raw weight and finished weight: the yield',
            'Notes: color, smell, anything odd',
          ],
        },
      },
      { say: 'Weigh each ingredient into the bowl on the scale, and write the actual grams beside the planned ones. Small misses are normal; write them anyway.' },
      { say: 'Make the control first, then the variant, on the same pan and oven setting. If the oven runs hot on one, your test is about the oven, not the recipe.' },
      {
        solve: {
          title: 'Your batch yield',
          prompt: 'Your raw granola mix weighed 820 g. After baking and cooling it weighs 705 g. What is the yield, to one decimal place?',
          answer: 86,
          tolerance: 0.1,
          unit: '%',
          accept: ['86.0'],
          hints: ['Yield = finished weight ÷ raw weight × 100.', '705 ÷ 820 = 0.8598.'],
          solution: 'Yield = 705 ÷ 820 × 100 = 85.98, so 86.0%. About 115 g of water left in the oven.',
          after: 'Eighty-six percent. Write it on the batch record; your cost and label will use it.',
        },
      },
      { say: 'Cool both batches fully on the pan, then store them in clean, sealed jars labeled with version and date. Warm granola sealed in a jar steams soft.' },
      { say: 'Code your samples with random three-digit numbers. A free random number tool online will give them. Write the key on a page your tasters never see.' },
      {
        lab: {
          title: 'A home-sized tasting, run right',
          at: 2,
          intro: 'Come to the tasting table. Beatriz set up the test the way you will at home: paper cups, a marker, twelve tasters. Watch for what she does.',
          steps: [
            {
              do: 'Look at the setup',
              see: 'Each cup is marked underneath with a three-digit code. Portions are the same, about 15 g. Water stands ready. The key to the codes is folded in her pocket.',
            },
            {
              do: 'Watch her brief the tasters',
              see: 'She names every ingredient, asks about allergies, and says, "Taste left to right. Two of these are the same. Pick the odd one, and guess if you are not sure." She does not say which is new.',
            },
            {
              do: 'Read the result',
              ask: '9 of 12 picked the odd cup. A table for 12 tasters needs 8. What does this show?',
              replies: ['People could tell the two apart', 'People like the new one better', 'Nothing, since 12 people is too few to show anything'],
              right: 0,
              why: 'Nine meets the 8 needed for 12 tasters, so the difference is noticeable. A triangle test says nothing about which they like. That is the next question.',
            },
            {
              do: 'Ask the follow-up',
              see: 'She then gives each taster one cup of each version and asks which they prefer, and why. Seven of twelve choose the original. Five say the new one is "not sweet enough."',
            },
          ],
          record: 'In your own words: what did Beatriz never tell the tasters, and why?',
          after: 'Good. The tasters never learned which was new until the end. That is the whole trick of a fair test.',
        },
      },
      {
        say: 'Small panels need high scores to show a difference. Here are the triangle numbers to use at home, at the usual 5% level.',
        board: {
          title: 'Triangle test: correct answers needed',
          lines: [
            '12 tasters: 8 correct',
            '18 tasters: 10 correct',
            '24 tasters: 13 correct',
            '30 tasters: 15 correct',
            'Guessing alone: one in three',
          ],
        },
      },
      {
        check: {
          ask: 'At home, 7 of your 12 tasters pick the odd cup. What should you write?',
          replies: ['The difference is proven', 'No difference was shown with 12 tasters; 8 were needed', 'Everyone prefers the variant', 'The test failed and must be thrown out'],
          right: 1,
          why: 'Seven is under the 8 needed, so chance could explain it. Write exactly that: no difference shown at this size. It is a real result, and a useful one.',
        },
      },
      { say: 'A difference is not bad news. If people can tell, ask which they prefer and why. The variant might be the better one.' },
      { say: 'Write down what tasters say, word for word. "Too dry," "needs salt," "love the crunch" are clues to your next change. Do not argue with them.' },
      { say: 'The mistakes I see at home: telling tasters which is new, serving one version warm, a sibling joking about the cups, and numbers written down later.' },
      {
        say: 'Fill in a results sheet the same day.',
        board: {
          title: 'Results sheet',
          lines: [
            'Test, date, number of tasters',
            'Triangle: correct / total, and the number needed',
            'Preference or liking: the counts or the mean',
            'Comments, word for word',
            'Against the pass rule: pass, or not yet',
          ],
        },
      },
      { say: 'Keep a jar of each version, sealed and dated. Next lesson you start a simple home shelf check on them.' },
      {
        check: {
          ask: 'Your variant lost the preference, 7 to 5. Should those numbers go in your project folder?',
          replies: ['No, leave out results that look bad', 'Yes. A real result, good or bad, is what guides the next change and shows honest work', 'Only if you win next time', 'Change them to 6 to 6'],
          right: 1,
          why: 'Developers learn most from results that miss. Reporting them honestly is what makes your work trusted, and it is what an interviewer wants to hear about.',
        },
      },
      {
        note: {
          prompt: 'Write your tasters’ three most common comments, word for word, and what each one suggests changing.',
          example: '"Not sweet enough" (5 people): add cinnamon or a little more honey. "Love the crunch" (4): keep the bake time.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Make both versions the same day, the same way, with a batch record for each.',
      'Code the cups, brief the tasters without telling which is new, and ask one clear question.',
      'With 12 tasters, a triangle test needs 8 correct to show a difference.',
      'Record every number and comment the same day, including the disappointing ones.',
    ],
    words: [
      { term: 'batch record', means: 'the written log of how one batch was really made' },
      { term: 'code key', means: 'the private list matching each sample code to its version' },
      { term: 'results sheet', means: 'one page with a test’s numbers, comments and verdict' },
      { term: 'follow-up question', means: 'a second question after a test, such as which do you prefer and why' },
    ],
    homework: {
      deed: 'Make your control and variant, and run a coded taste test',
      how: 'Make v1 and v2 by weight on the same day, filling in a batch record for each, with the yield. Cool, jar and date them. Tell 8 to 12 willing tasters every ingredient and ask about allergies. Run your planned test with coded cups. Fill in the results sheet the same day, with comments word for word.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'food302-15',
    title: 'Your project: check it and improve it',
    minutes: 14,
    goals: [
      'Decide on evidence and make one improvement',
      'Draft a label and nutrition panel for the winning version',
      'Cost a serving and run a simple home shelf check',
    ],
    steps: [
      {
        say: 'You have results. Today you decide what they mean, make one improvement, and do the paperwork that turns a recipe into a product.',
        board: {
          title: 'FOOD 302 · Lesson 15: Check and improve',
          lines: [
            'Read the results against the pass rule',
            'One improvement: Formula v3',
            'A label and a nutrition panel',
            'A cost per serving, and a home shelf check',
          ],
        },
      },
      {
        say: 'Your pass rule decides, not your hopes. Here are the usual outcomes and what each one means.',
        board: {
          title: 'Reading your results',
          lines: [
            'No difference shown: the cheaper or healthier wins',
            'Difference, and the variant preferred: keep it',
            'Difference, and the control preferred: improve',
            'Comments tell you WHAT to improve',
          ],
        },
      },
      { say: 'Make one change, guided by the comments. If five people said "not sweet enough," try cinnamon or vanilla, which make a food taste sweeter.' },
      { say: 'That is Formula v3. Date it, note what changed and why, and taste it against v2 yourself. A second small tasting is a bonus, if you have time.' },
      {
        check: {
          ask: 'Your less-sugar granola lost the preference. Most comments said "less crunchy." Which change fits best?',
          replies: ['Cut the sugar even more', 'Bake a little longer or thinner, since sugar helps crunch', 'Add more oil and less oats', 'Change three things at once to be safe'],
          right: 1,
          why: 'Sugar helps granola crisp as it bakes and cools. With less of it, a longer or thinner bake can bring crunch back. One change, then taste again.',
        },
      },
      {
        say: 'Now the paperwork. Build the panel for your winning version as in lesson 7: FoodData Central, the batch totals, divided by the baked weight.',
        board: {
          title: 'Your label draft',
          lines: [
            'Name: plain and true ("Honey Oat Granola")',
            'Net weight in grams and ounces',
            'Ingredients by weight; Contains line',
            'Nutrition panel, rounded by rule',
            'No claim you cannot back up with numbers',
          ],
        },
      },
      { say: 'Use the RACC for your serving size: about 40 g for granola, 30 g for crackers or cookies. Then count servings from the baked weight.' },
      {
        lab: {
          title: 'Check a student’s label draft',
          at: 0,
          intro: 'Come to the demonstration table. Here is a label a student drafted for her granola. Find what to fix before she shows it.',
          steps: [
            {
              do: 'Read the formula',
              see: 'Oats 50%, honey 15%, almonds 12%, butter 10%, raisins 8%, sunflower seeds 4%, salt 1%. Baked weight 720 g. Serving 40 g.',
            },
            {
              do: 'Read the Contains line',
              ask: 'Her draft says "Contains: almonds." What should it say?',
              replies: ['Contains: milk, tree nuts (almonds)', 'Contains: oats, honey', 'Nothing more, since butter is not a nut'],
              right: 0,
              why: 'Almonds are a tree nut, named by type, and butter is milk. Oats and honey are not major allergens. So: "Contains: milk, tree nuts (almonds)."',
            },
            {
              do: 'Count her servings',
              ask: '720 g baked, 40 g a serving. How many servings in the batch?',
              replies: ['18', '20', '12'],
              right: 0,
              why: '720 ÷ 40 = 18 servings. Use the baked weight, not the raw mix, for servings, cost and nutrition alike.',
            },
            {
              do: 'Read her front claim',
              see: 'She wrote "Healthy Granola." "Healthy" is a defined claim in the U.S. with its own conditions. For a class project, a plain name like "Honey Almond Granola" is safer.',
            },
          ],
          record: 'In your own words: which three things on a label do you check first?',
          after: 'Good. Allergens, servings from the baked weight, and claims you can back up.',
        },
      },
      {
        solve: {
          title: 'Cost per serving',
          prompt: 'The batch cost $9.00 in ingredients. It weighs 720 g baked, and a serving is 40 g. What is the ingredient cost per serving, in dollars?',
          answer: 0.5,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['$0.50', '50 cents'],
          hints: ['Servings = 720 ÷ 40 = 18.', '$9.00 ÷ 18.'],
          solution: 'Servings = 720 ÷ 40 = 18. Cost per serving = 9.00 ÷ 18 = $0.50. A 300 g bag holds 7.5 servings, so its ingredients cost about $3.75 before the bag and your time.',
          after: 'Fifty cents a serving. Now you can compare honestly with the store bag.',
        },
      },
      { say: 'Add the bag or jar and a fair figure for your time. A home cook often forgets both, and they are most of the cost of a small batch.' },
      { say: 'Then price it as you learned: cost ÷ (1 − margin). Compare that with what the store charges. Is your idea affordable, or a luxury? Both can work.' },
      {
        say: 'Last, a home shelf check. It is a quality check only, for a dry snack in a sealed jar at room temperature.',
        board: {
          title: 'Home shelf check',
          lines: [
            'One sealed, dated jar of each version, room temperature',
            'Day 0, 7 and 14: open, taste, close',
            'Score crunch and flavor 1 to 9; smell for rancid notes',
            'Write the date it first drops below your pass line',
            'A quality check only, not a safety study',
          ],
        },
      },
      { say: 'Do not use it to print a date on anything you sell. A real shelf-life study, as in lesson 4, is needed for that. Here it tells you what fails first.' },
      {
        check: {
          ask: 'On day 14 your granola smells like old crayons or paint. What happened, and what would help?',
          replies: ['It got wet; add salt', 'The fats went rancid; use fresher nuts and oil, a tight jar, and a cool, dark shelf', 'Mold grew; it needs more sugar', 'Nothing; that is how granola smells'],
          right: 1,
          why: 'A paint or crayon smell is the sign of rancid fat. Fresher nuts and oil, less air, and a cool, dark place slow oxidation. Rancid food is not pleasant: throw it out.',
        },
      },
      { say: 'If your shelf check fails early, that is a finding too. Note what failed, crunch or smell, and what you would change in the jar or the recipe.' },
      { say: 'Keep your revision log tidy: each version, its date, what changed, and why. That log is the evidence of how you think, and employers love it.' },
      {
        explain: {
          ask: 'Explain in your own words what you changed between your first and your latest version, and what evidence made you change it.',
          look: ['version', 'changed', 'tasters', 'comments', 'result', 'because'],
          model: 'Version 2 cut the honey by half. Tasters could tell, and five said it was not sweet enough, so version 3 added cinnamon and baked five minutes longer to bring back sweetness and crunch.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Let the pass rule decide; let the comments say what to change; change one thing.',
      'Draft the label: ingredients by weight, every allergen named, no claim you cannot back up.',
      'Cost per serving uses the baked weight; price it with cost ÷ (1 − margin).',
      'A home shelf check shows what fails first; it is not a basis for a printed date.',
    ],
    words: [
      { term: 'revision log', means: 'a dated list of every version and why it changed' },
      { term: 'label draft', means: 'a first version of a label, checked before it is used' },
      { term: 'rancid', means: 'stale and sharp in smell from fats that have oxidized' },
      { term: 'shelf check', means: 'a simple quality look at a stored product over days or weeks' },
    ],
    homework: {
      deed: 'Improve your product once, and draft its label and cost',
      how: 'Read your results against your pass rule. Make Formula v3 with one change, and write why. Build a nutrition panel for the winning version from FoodData Central, write its ingredient list and Contains line, and work out its cost per serving. Start a home shelf check: a sealed, dated jar, tasted on days 0, 7 and 14.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'food302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Put your project on a one-page product sheet',
      'Present it in three minutes, and name it on a résumé and in an interview',
      'Know the rules if you ever want to sell it, and what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You have a product, a formula, real test results, a label, a cost and a shelf check. Today you make it something you can show.',
        board: {
          title: 'FOOD 302 · Lesson 16: Finish and show',
          lines: [
            'One page: the product sheet',
            'Three minutes: the pitch',
            'One line: the résumé; one story: the interview',
            'What to learn next, and the rules for selling',
          ],
        },
      },
      {
        say: 'The product sheet puts the whole project on one page. It is what you hand to a manager, a teacher or an interviewer.',
        board: {
          title: 'The product sheet',
          lines: [
            'Name, a photo, and the brief in two lines',
            'Final formula in percents, with its version',
            'Test results with numbers, and what changed',
            'Nutrition panel and label, cost and a price',
            'Shelf check result, and next steps',
          ],
        },
      },
      { say: 'Put the numbers in. "Tasters liked it" says little. "Liking 7.4 against 7.2 for the store brand, 10 tasters" says you know what you are doing.' },
      {
        say: 'Then the pitch, three minutes, five parts. Practice it out loud twice before you give it.',
        board: {
          title: 'The three-minute pitch',
          lines: [
            'Problem: the need, for whom',
            'Product: what you made, and one taste of it',
            'Proof: the test, the numbers, what you changed',
            'Price: cost per serving, and a shelf price',
            'Next: what you would test with more time',
          ],
        },
      },
      { say: 'If you can, hand out a coded sample while you talk. A product people can taste beats any slide.' },
      { say: 'On a résumé, a project line starts with a strong verb and carries a number. Put it under Projects, with the month and year.' },
      {
        check: {
          ask: 'Which résumé line is strongest for this project?',
          replies: ['Made granola at home for fun', 'Passionate about food and new flavors', 'Developed a reduced-sugar granola; cut added sugar 50% and ran coded tests with 12 tasters', 'Responsible for cooking and tasting'],
          right: 2,
          why: 'It starts with a verb, names what was made, and gives numbers: the sugar cut and the panel size. The others say nothing an employer can check or picture.',
        },
      },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'Write two or three résumé lines for your project. Start each with a verb, and include at least two real numbers from your work.',
          starter: 'Food project',
          tests: [
            { name: 'About 25 to 90 words', words: [25, 90] },
            { name: 'At least two numbers', count: '\\d+', min: 2 },
            { name: 'Names the testing', uses: 'test|taster|panel', flags: 'i' },
            { name: 'Starts with a strong verb', uses: '^\\s*(Developed|Designed|Created|Formulated|Built|Ran|Led|Improved|Reformulated)', flags: 'im' },
            { name: 'No empty brag words', lacks: 'passionate|hard-working|team player', flags: 'i' },
          ],
          hints: ['Use verbs like Developed, Ran, Built: one per line.', 'Pull your numbers from your folder: the sugar cut, the panel size, the cost per serving.'],
          solution: 'Developed a reduced-sugar granola, cutting added sugar 50% through three dated formula versions.\nRan a coded triangle test and preference test with 12 tasters, and used their comments to restore crunch.\nBuilt a nutrition panel from USDA data and costed the product at $0.50 a serving.',
          review: 'Verbs first, real numbers, the testing named, no empty adjectives.',
          after: 'Those lines would make a food company want to ask you about them.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. That shape is often called STAR.' },
      { say: 'The miss in your preference test is the best part of that story. It shows you test honestly and learn from what the data says.' },
      { say: 'Want to sell it one day? In the U.S., cottage food laws in many states allow some dry, low-risk foods made at home to be sold.' },
      { say: 'The rules differ by state. Many want a label saying it was made in a home kitchen, and some need a permit, a class, or a sales cap.' },
      {
        check: {
          ask: 'You want to sell your granola at a weekend market. What is the right first step?',
          replies: ['Look up your state’s cottage food rules and the market’s own requirements', 'Start selling and see if anyone complains', 'Print "FDA approved" on the bag', 'Use the date from your home shelf check'],
          right: 0,
          why: 'Cottage food rules are set by each state, and markets add their own. No food is "FDA approved" in that sense, and a home shelf check is not a basis for a printed date.',
        },
      },
      {
        say: 'Where to go next, if this work suits you. All of these are real, and several are open to students.',
        board: {
          title: 'What to learn next',
          lines: [
            'IFT: the Institute of Food Technologists, student rates',
            'A short course in sensory evaluation',
            'A food handler or ServSafe certificate',
            'Better Process Control School, for canning work',
            'Jobs: R&D tech, sensory analyst, QA, regulatory',
          ],
        },
      },
      { say: 'You started this class with an idea on a napkin. You end it with a product, real data and a page that proves you can do the work. Well done.' },
      {
        note: {
          prompt: 'Write the one thing you would test next on your product with more time and money, and which test you would use.',
          example: 'A home use test with 30 people for a week, to see if they still like the less-sugar granola after daily eating.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page product sheet carries the brief, formula, results, label, cost and next steps.',
      'Pitch in five parts: problem, product, proof, price, next.',
      'A résumé line starts with a verb and carries real numbers; an interview story includes the miss.',
      'Selling homemade food follows your state’s cottage food rules; check them first.',
    ],
    words: [
      { term: 'product sheet', means: 'a one-page summary of a product and the evidence behind it' },
      { term: 'pitch', means: 'a short spoken case for a product or idea' },
      { term: 'cottage food law', means: 'a state law letting some low-risk foods made at home be sold' },
      { term: 'portfolio', means: 'a collection of your work you can show an employer' },
    ],
    homework: {
      deed: 'Finish your product sheet and present it to one person',
      how: 'Put your project on one page: name and photo, brief, final formula in percents, test results with numbers, label and nutrition panel, cost and price, shelf check, next steps. Give the three-minute pitch to a friend, a family member or a teacher, with a sample if they are not allergic. Add the résumé lines to your résumé.',
      link: 'https://www.ift.org/',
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
  {
    ask: 'A cookie batch weighs 1,200 g in all, and 300 g of it is butter. What is the butter in batch percent?',
    replies: ['300%', '40%', '25%', '12%'],
    right: 2,
    why: 'Batch percent divides by the whole batch: 300 ÷ 1,200 = 25%. Baker’s percent would divide by the flour weight instead.',
  },
  {
    ask: 'A raw cracker dough holds 1,800 mg sodium in all and bakes from 1,000 g down to 900 g. How much sodium is in a 30 g serving?',
    replies: ['60 mg', '54 mg', '30 mg', '90 mg'],
    right: 0,
    why: 'The sodium stays when the water bakes off. 1,800 ÷ 900 = 2 mg per gram, × 30 g = 60 mg. Dividing by the raw 1,000 g gives 54 mg, too low.',
  },
  {
    ask: 'A serving has 132 mg of sodium. What does the Nutrition Facts panel say?',
    replies: ['132 mg', '140 mg', '130 mg', '135 mg'],
    right: 3,
    why: 'From 5 to 140 mg, sodium rounds to the nearest 5 mg. 132 is nearer 135 than 130. Above 140 mg it would round to the nearest 10 mg.',
  },
  {
    ask: 'Of 100 consumers rating a new snack’s saltiness, 48 say just about right, 45 too salty and 7 not salty enough. What does that suggest?',
    replies: ['The salt is fine as it is', 'Reduce the salt, since most misses say too salty', 'Add more salt', 'Run a triangle test instead'],
    right: 1,
    why: 'Only 48% just about right is well under a common 70% target, and the misses lean heavily to too salty. That points to less salt, then a retest.',
  },
  {
    ask: 'A snack lasts 5 weeks at 40°C. Q10 is 2. What shelf life does the rule predict at 20°C, before real-time confirmation?',
    replies: ['10 weeks', '40 weeks', '20 weeks', '7 weeks'],
    right: 2,
    why: 'A 20°C gap means Q10 squared: 2 × 2 = 4. 5 × 4 = 20 weeks. Using Q10 only once would give 10 weeks.',
  },
  {
    ask: 'A serving has 12 g of protein with a protein quality score (PDCAAS) of 0.75. The Daily Value is 50 g. Which protein claim fits?',
    replies: ['High in protein', 'Good source of protein', 'No protein claim', 'Excellent source of protein'],
    right: 1,
    why: 'Corrected protein is 12 × 0.75 = 9 g, which is 18% DV. That is in the 10 to 19% band for "good source." High or excellent needs 20% or more.',
  },
  {
    ask: 'Which statement about a U.S. "gluten-free" claim is correct?',
    replies: ['Any food with no wheat in its formula qualifies', 'Oats are always gluten-free', 'It means no wheat flour, but traces do not matter', 'The food must hold under 20 parts per million of gluten'],
    right: 3,
    why: 'FDA defines gluten-free as under 20 ppm gluten. Oats are often mixed with wheat in fields and mills, so a formula without wheat is not enough on its own.',
  },
  {
    ask: 'A retailer wants a $3.99 shelf price and takes a 30% margin. You need a 35% margin on your wholesale price. What is your target cost?',
    replies: ['About $1.82', 'About $2.79', 'About $2.59', 'About $1.40'],
    right: 0,
    why: 'Wholesale = 3.99 × 0.70 = $2.79. Target cost = 2.79 × 0.65 = $1.82. Every ingredient, the pack, labor and overhead must fit in that.',
  },
  {
    ask: 'A trial run of bags labeled 500 g averages 496 g in a sample. What is the right action?',
    replies: ['Ship it, since it is within 1%', 'Relabel the bags as 495 g by hand', 'Hold the short bags, raise the filler target and recheck', 'Lower the label claim on future runs only'],
    right: 2,
    why: 'Under NIST Handbook 133 the average of a sample must meet the labeled net quantity. The run is short, so it is held, the filler target goes up, and it is checked again.',
  },
  {
    ask: 'Launch costs are $24,000. Each unit sells to the store at $2.50 and costs $1.70 to make. How many units must sell to break even?',
    replies: ['9,600', '14,118', '20,000', '30,000'],
    right: 3,
    why: 'Each unit contributes 2.50 − 1.70 = $0.80. Break-even = 24,000 ÷ 0.80 = 30,000 units. Dividing by the price alone gives 9,600, which forgets the cost.',
  },
];
