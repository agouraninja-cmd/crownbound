// KIN 205 — Sports Nutrition. Professor Dominic Tuilagi, the Strength Room
// (the Fieldhouse, Laurelcrest). Carbohydrate, protein and fat for athletes
// and how to set targets in grams per kilogram; what to eat before, during and
// after training; fluid, sweat, sodium and heat illness; and supplements,
// body weight and the warning signs of disordered eating. Its stations: 0 the
// demonstration table (a food label, a supplement tub), 1 the lifting
// platforms (Mele and two lifters: a heavy pre-training meal, a long session
// with no fuel, a double day), 2 the sled track (a weigh-in for sweat).
// Needs KIN 101. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin205-1',
    title: 'Carbs, protein and fat for performance',
    minutes: 13,
    goals: [
      'Say what each of the three macronutrients does for an athlete, and its calories per gram',
      'Set a daily carbohydrate and protein target in grams from body weight',
      'Turn grams of food into calories and read a food label like a coach',
    ],
    steps: [
      {
        say: "Welcome to the Strength Room. I'm Professor Tuilagi. Today we talk about the plate, because training only works if you can recover from it.",
        board: {
          title: 'KIN 205 · Lesson 1: Carbs, protein and fat',
          lines: [
            'Three macronutrients: carbohydrate, protein, fat',
            'What each one does for an athlete',
            'Targets in grams per kilogram of body weight',
            "Today's skill: read a label, set a target",
          ],
        },
      },
      { say: 'I played rugby and I ate like a prop: a lot, and badly. I got strong anyway. I would have recovered faster if I had known what you will know today.' },
      {
        say: 'Macronutrients are the nutrients we eat in large amounts. Each one carries energy, which we count in kilocalories. Everyone just says calories.',
        board: {
          title: 'Energy in food',
          lines: [
            'Carbohydrate: 4 kcal per gram',
            'Protein: 4 kcal per gram',
            'Fat: 9 kcal per gram',
            'Alcohol: 7 kcal per gram (not a nutrient, no use in training)',
            'Fat has more than twice the energy of the others',
          ],
        },
      },
      { say: 'Carbohydrate first. Your body stores it as glycogen, a chain of glucose, in muscle and in the liver. Hard training runs on it.' },
      { say: 'The store is limited. Hard effort lasting around ninety minutes or more can run it low. Then pace drops, and runners call it hitting the wall.' },
      { say: 'Protein is the repair crew. It supplies amino acids to rebuild muscle after training. It is a poor first choice of fuel, so do not eat it to burn it.' },
      { say: 'Fat is the slow fuel for easy effort and everyday life. It also carries vitamins A, D, E and K and helps make hormones. Cutting it very low backfires.' },
      {
        check: {
          ask: 'A snack bar lists 30 g carbohydrate, 10 g protein and 8 g fat. About how many calories is that?',
          replies: ['48', '232', '316', '120'],
          right: 1,
          why: 'Carbohydrate 30 × 4 = 120, protein 10 × 4 = 40, fat 8 × 9 = 72. The total is 232 kcal. Adding grams alone gives 48, which is not energy.',
        },
      },
      {
        say: 'Now targets. Athletes use grams per kilogram of body weight per day. Carbohydrate is matched to how much you train. These are the standard ranges.',
        board: {
          title: 'Daily carbohydrate, g per kg of body weight',
          lines: [
            'Light training (low intensity or skill work): 3–5',
            'Moderate, about 1 hour a day: 5–7',
            'Endurance, 1 to 3 hours a day: 6–10',
            'Very heavy, 4 to 5 hours or more: 8–12',
            'Weight in kg = pounds ÷ 2.2',
          ],
        },
      },
      { say: 'Protein works differently. Most athletes do well on 1.2 to 2.0 g per kilogram a day. The 0.8 you may know is the minimum for ordinary adults.' },
      { say: 'Spread it out. About 0.25 to 0.3 g per kilogram at each meal, so roughly 20 to 40 grams, repeated through the day, is a good plan for most people.' },
      {
        say: "Let's do one. A 70 kilogram athlete trains an hour a day. Carbohydrate: 5 to 7 g per kg, so 350 to 490 g. Protein at 1.6 g per kg: 112 g a day.",
        board: {
          title: 'Worked example: 70 kg athlete, 1 hour a day',
          lines: [
            'Carbs: 70 kg × 5 = 350 g, up to 70 × 7 = 490 g',
            'Protein: 70 kg × 1.6 = 112 g',
            'Per meal: 70 kg × 0.3 = 21 g, over 4 or 5 feedings',
            'Fat: about 20–35% of total calories',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a label and a plate',
          at: 0,
          intro: 'Come over to the demonstration table. I have a box of oats and a cooked chicken breast. Let us turn the label into a plan.',
          steps: [
            {
              do: 'Read the oatmeal label',
              see: 'One serving is 40 g of dry rolled oats. The label shows 27 g carbohydrate, 5 g protein and 3 g fat, and lists 150 calories.',
            },
            {
              do: 'Check the label with the grams',
              ask: 'Use 4, 4 and 9 kcal per gram. What do the grams add up to?',
              replies: ['About 155 kcal, close to the label', 'About 35 kcal', 'About 300 kcal'],
              right: 0,
              why: '27 × 4 = 108, 5 × 4 = 20, 3 × 9 = 27. The total is 155. The label says 150 because makers round and use measured values.',
            },
            {
              do: 'Weigh the cooked chicken breast',
              see: 'The scale reads 100 g of cooked, skinless chicken breast. Food tables list about 31 g of protein in it. Sizes and cuts vary a little.',
            },
            {
              do: 'Match it to a meal target',
              ask: 'A 70 kg athlete wants 0.3 g/kg protein at this meal. About how much cooked chicken is that?',
              replies: ['20 g', '70 g', '300 g'],
              right: 1,
              why: 'The target is 70 × 0.3 = 21 g. At about 31 g per 100 g, that is roughly 70 g of chicken, a piece about the size of a deck of cards.',
            },
          ],
          record: 'In your own words: pick one meal you ate today and estimate its carbohydrate and protein in grams.',
          after: 'A label is a recipe card, and a target is a goal. Coaches do this arithmetic every week.',
        },
      },
      {
        check: {
          ask: 'A teammate eats 100 g of protein in one huge dinner and little else all day. What is the best advice?',
          replies: [
            'It is fine, the body stores extra protein for later',
            'Split it into 4 or 5 feedings of about 20 to 40 g',
            'Eat it all at dinner, since extra protein turns into muscle',
            'Cut carbohydrate to make room for it',
          ],
          right: 1,
          why: 'The body does not store protein for later, and a steady supply suits muscle repair better than one big dose. Cutting carbohydrate hurts the training that the protein is meant to support.',
        },
      },
      {
        solve: {
          title: 'A swimmer’s carbohydrate floor',
          prompt: 'A 60 kg swimmer trains about 2 hours a day, the endurance range of 6 to 10 g per kg. What is the lowest daily carbohydrate target, in grams?',
          answer: 360,
          tolerance: 1,
          unit: 'g',
          hints: [
            'The lowest end of the range is 6 g per kg.',
            'Multiply the weight by 6: 60 × 6.',
          ],
          solution: 'The low end of the endurance range is 6 g per kg. 60 kg × 6 g/kg = 360 g a day. The high end would be 60 × 10 = 600 g.',
          after: 'That is a lot of rice, fruit and bread. Many athletes under-eat carbohydrate.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is carbohydrate set by how hard you train, while protein is set mostly by body weight?',
          look: ['glycogen', 'fuel', 'repair', 'train'],
          model: 'Carbohydrate is the main fuel for hard effort and stores run low, so more training needs more of it. Protein repairs and builds tissue, and that need follows body size more than hours of training.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the pattern: carbohydrate fuels the work, protein rebuilds, fat keeps the engine running. Next time we put those on a clock.' },
    ],
    recap: [
      'Carbohydrate and protein give 4 kcal per gram, fat 9. Glycogen, the stored carbohydrate, fuels hard training.',
      'Carbohydrate targets run from 3 to 12 g per kg a day, set by how much and how hard you train.',
      'Athletes do well on 1.2 to 2.0 g per kg of protein a day, spread over meals at about 0.25 to 0.3 g per kg.',
      'To read a label, multiply grams by 4, 4 and 9. Small differences come from rounding.',
    ],
    words: [
      { term: 'macronutrient', means: 'a nutrient eaten in large amounts: carbohydrate, protein or fat' },
      { term: 'kilocalorie (kcal)', means: 'the unit for food energy; the "calorie" on a label' },
      { term: 'glycogen', means: 'carbohydrate stored in muscle and liver as a ready fuel' },
      { term: 'amino acid', means: 'a building block of protein, used to repair and build muscle' },
      { term: 'g/kg', means: 'grams per kilogram of body weight, how athlete targets are set' },
    ],
    homework: {
      deed: 'Log one day of food and total your carbs and protein',
      how: 'Write down everything you eat for one day. For each item, look up the carbohydrate and protein in grams on its label or in USDA FoodData Central. Add the totals. Divide each by your weight in kilograms (pounds ÷ 2.2) and compare with the ranges on the board. Note where you land.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin205-2',
    title: 'Fueling before, during and after training',
    minutes: 13,
    goals: [
      'Plan a meal and a snack before a session, and say what to avoid',
      'Set carbohydrate intake per hour for sessions of different lengths',
      'Plan recovery food when the next session is close',
    ],
    steps: [
      {
        say: 'Welcome back. Last time we set daily totals. Today we put the food on a clock: before, during and after the session.',
        board: {
          title: 'KIN 205 · Lesson 2: Fueling on a clock',
          lines: [
            'Before: top up glycogen, keep the stomach calm',
            'During: carbohydrate, sized to the session',
            'After: refuel and repair',
            'Nothing new on competition day',
          ],
        },
      },
      { say: 'Think of a car on a long drive. You fill the tank before you leave, stop for fuel on a long trip, and fill it again at the end.' },
      { say: 'Before training, aim for a meal three or four hours ahead that is high in carbohydrate, moderate in protein and low in fat and fiber.' },
      { say: 'Fat and fiber digest slowly and can sit in the stomach. That is fine at dinner and a poor choice an hour before a heavy lift or a run.' },
      {
        say: 'The standard guidance is 1 to 4 g of carbohydrate per kilogram in the one to four hours before. The closer to the start, the smaller the amount.',
        board: {
          title: 'Before: 1 to 4 hours out',
          lines: [
            '4 h before: up to 4 g/kg, full meal (rice, pasta, oats)',
            '2 h before: about 2 g/kg, lighter',
            '30–60 min before: a small snack, 30–60 g (banana, toast)',
            'Low fat, low fiber. Add fluid.',
            'Example: 70 kg × 2 g/kg = 140 g carbs',
          ],
        },
      },
      {
        check: {
          ask: 'Which pre-training meal, two hours before a hard run, fits the guidance best?',
          replies: [
            'A burger and fries',
            'Rice, a banana and a little chicken',
            'A large raw-salad bowl with beans',
            'Nothing, to train on an empty stomach',
          ],
          right: 1,
          why: 'Rice and a banana are carbohydrate with little fat or fiber, and a little chicken adds protein. Fries, beans and raw salad are heavy and slow, and starting empty leaves glycogen short on a hard run.',
        },
      },
      { say: 'Now the middle of the session. Eating while you train is not for everyone, and it matters only when the effort is long enough to drain you.' },
      { say: 'During training, the answer depends on how long you go. Under about 45 minutes, water is usually enough. Past an hour, the muscles want fuel.' },
      {
        say: 'For efforts of 1 to 2.5 hours: 30 to 60 g of carbohydrate an hour. Beyond that, up to 90 g an hour, from drinks and gels with more than one sugar.',
        board: {
          title: 'During: carbohydrate per hour',
          lines: [
            'Under 45 min: water is enough',
            '1 to 2.5 h: 30–60 g per hour',
            'Over 2.5 h: up to 90 g per hour (glucose + fructose)',
            'Start early and sip steadily, do not wait to feel flat',
            'Practice it in training: the gut learns too',
          ],
        },
      },
      {
        lab: {
          title: 'Two athletes, two mistakes',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele is coaching two lifters, and each made a mistake with food. Let us find them.',
          steps: [
            {
              do: 'Ask Dev about his breakfast',
              see: 'Dev ate a bacon, egg and cheese breakfast burrito forty minutes ago. In his warm-up he says his stomach feels heavy and his legs feel flat.',
            },
            {
              do: 'Work out the problem',
              ask: 'What is the most likely reason he feels this way?',
              replies: [
                'Fat and fiber digest slowly, so the meal is still in his stomach',
                'He needs more protein before lifting',
                'He drank too much water',
              ],
              right: 0,
              why: 'A fatty meal this close to training stays in the stomach for hours. A smaller carbohydrate snack an hour out would have been better, and the burrito is fine at dinner.',
            },
            {
              do: 'Watch Rosa at the end of a long session',
              see: 'Rosa has trained for two and a half hours with one bottle of water. In the last half hour she turns pale and shaky and her bar speed has dropped.',
            },
            {
              do: 'Name what was missing',
              ask: 'Rosa has drunk water. What did she most likely lack?',
              replies: ['Carbohydrate during the session', 'A bigger breakfast of fat', 'More protein powder'],
              right: 0,
              why: 'In a session past an hour and a half, glycogen runs low. Rosa needed 30 to 60 g of carbohydrate an hour, from a sports drink or a banana, and she took none.',
            },
          ],
          record: 'In your own words: what would you change in your own pre-training food after seeing Dev and Rosa?',
          after: 'Both mistakes are common, and both are easy to fix. A coach who spots them saves a lot of bad workouts.',
        },
      },
      { say: 'After training comes the refuel. First priority: carbohydrate to rebuild glycogen. Second: protein to repair the muscle you just broke down.' },
      {
        say: 'If you train again within about eight hours, take about 1.0 to 1.2 g/kg of carbohydrate each hour for the first four, plus 20 to 40 g of protein.',
        board: {
          title: 'After: refuel and repair',
          lines: [
            'Next session within 8 h: 1.0–1.2 g/kg carbs per hour, 4 h',
            'Protein: about 0.25–0.3 g/kg (20–40 g) in the first meal',
            'Next session a day away: regular meals will do the job',
            'Chocolate milk: about 3 g carbs to 1 g protein, easy and cheap',
            'Add fluid and a little sodium',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete lifts at 8 AM and plays a match at 4 PM. What is the right recovery move at 9 AM?',
          replies: [
            'Skip food to stay light for the match',
            'Take only protein, no carbohydrate',
            'Eat a meal rich in carbohydrate with 20 to 40 g of protein',
            'Wait until after the match, so he feels hungry',
          ],
          right: 2,
          why: 'The next session is only seven hours off, so glycogen has to be rebuilt fast. Carbohydrate refills it and protein repairs the muscle. Protein alone leaves the tank low.',
        },
      },
      {
        solve: {
          title: 'Fueling a 2-hour ride',
          prompt: 'Maya rides 2 hours and wants 60 g of carbohydrate per hour. She will drink two 500 mL bottles of sports drink with 30 g each. How many grams must come from gels?',
          answer: 60,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'First find her total need: 60 g per hour for 2 hours.',
            'Total is 120 g. The two bottles give 2 × 30 = 60 g. Gels cover the rest.',
          ],
          solution: 'Total need: 60 g/h × 2 h = 120 g. Two bottles give 2 × 30 = 60 g. The gels supply 120 − 60 = 60 g, which is about two and a half 25 g gels.',
          after: 'Now you can write the fueling plan, and Maya can test it on her next long ride.',
        },
      },
      {
        note: {
          prompt: 'Write what you eat and drink on a normal training day, and mark one thing to change after what you learned.',
          example: '3 PM class, practice at 5. I eat at 2 PM: rice, chicken. After: chocolate milk, then dinner.',
        },
      },
      { pause: PAUSE },
      { say: 'The rule for game day: nothing new. Try every food and drink in training first, so your stomach already knows the plan.' },
      { say: 'For events past ninety minutes, some athletes load carbohydrate a day or two ahead. Do it with a tested plan, and ask a dietitian to help.' },
    ],
    recap: [
      'Eat 1 to 4 g/kg of carbohydrate one to four hours before, low in fat and fiber, closer to the start in smaller amounts.',
      'During: water for short efforts, 30 to 60 g of carbohydrate an hour for 1 to 2.5 hours, up to 90 g beyond that.',
      'After: carbohydrate to refill glycogen and 20 to 40 g of protein, fast when the next session is within eight hours.',
      'Nothing new on competition day. Practice every plan in training.',
    ],
    words: [
      { term: 'pre-training meal', means: 'carbohydrate-rich, low-fat food eaten one to four hours before a session' },
      { term: 'carbohydrate loading', means: 'raising carbohydrate for a day or two before a long event to fill glycogen' },
      { term: 'recovery nutrition', means: 'food and fluid after training to refill glycogen and repair muscle' },
      { term: 'glucose and fructose', means: 'two sugars absorbed by different routes, so together they allow higher intake per hour' },
      { term: 'gut training', means: 'practicing eating and drinking during exercise so the stomach adapts' },
    ],
    homework: {
      deed: 'Plan a pre-training snack and test it at one workout',
      how: 'Pick one workout this week. Plan a snack for 60 to 90 minutes before it, mostly carbohydrate and low in fat and fiber (a banana and toast, or oats). Eat it, train, then write one line on how your stomach and energy felt. Plan a recovery snack for afterward too.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin205-3',
    title: 'Hydration, electrolytes and heat',
    minutes: 13,
    goals: [
      'Measure a sweat rate from body weight before and after exercise',
      'Say how much fluid to replace and what electrolytes add',
      'Recognize heat illness and know the first response',
    ],
    steps: [
      {
        say: 'Welcome back. Today we talk about water, salt and heat. A body that is a little dry works worse, and a body that is too hot can be in real danger.',
        board: {
          title: 'KIN 205 · Lesson 3: Hydration and heat',
          lines: [
            'Sweat cools you down, and costs fluid and salt',
            'Weigh yourself to measure the loss',
            'Replace it, but do not overdrink',
            'Know the signs of heat illness',
          ],
        },
      },
      { say: 'Working muscles make heat. Sweat evaporating is how your body gets rid of it, and that sweat comes from your blood and your body water.' },
      {
        say: 'Lose about 2% of your body weight in sweat without replacing it, and performance and thinking both start to fall. Heat makes it worse.',
        board: {
          title: 'Dehydration and performance',
          lines: [
            '2% of body weight lost as sweat: performance drops',
            'Example: 2% of 70 kg is 1.4 kg, about 1.4 L of fluid',
            'Signs: thirst, dark urine, headache, fast pulse',
            'Sweat rates range from under half a liter to 2+ L an hour',
          ],
        },
      },
      { say: 'Sweat rate varies hugely between people. It depends on size, fitness, heat and humidity. Do not copy a number off a bottle. Measure your own.' },
      {
        say: 'Here is the weigh-in method. Weigh before, weigh after, and add what you drank. Each kilogram lost is about one liter of sweat.',
        board: {
          title: 'Sweat rate: the weigh-in',
          lines: [
            '1. Weigh before and after (dry, minimal clothing, after peeing)',
            '2. Weight lost (kg) + fluid drunk (L) = sweat lost (L)',
            '3. Divide by hours trained = sweat rate in L per hour',
            '4. % dehydrated = weight lost ÷ starting weight × 100',
          ],
        },
      },
      { say: 'Why add the fluid you drank? Because you drank some of it back. The scale shows only the difference between what you lost and what you took in.' },
      {
        check: {
          ask: 'An athlete weighs 60.0 kg before and 59.0 kg after an hour. She drank nothing. What is her sweat rate?',
          replies: ['0.5 L per hour', '1.0 L per hour', '1.5 L per hour', '59 L per hour'],
          right: 1,
          why: 'She lost 1.0 kg, and with no fluid taken in that is about 1.0 L of sweat in one hour. If she had drunk 0.5 L, her sweat would have been 1.5 L.',
        },
      },
      { say: 'Now what to drink. Start the session hydrated: urine the color of pale lemonade is a rough guide. Drink during to avoid losing more than about 2%.' },
      { say: 'Afterward, drink about 125 to 150% of what you lost, since some leaves as urine. That is 1.25 to 1.5 L per kilogram lost.' },
      {
        say: 'Sweat is also salty. Sodium is the main electrolyte you lose, and it helps your body hold the fluid you drink. The amount varies a lot.',
        board: {
          title: 'Electrolytes',
          lines: [
            'Sweat is mostly water, with sodium and a little potassium',
            'Average near 900 mg sodium per liter; half or double is common',
            'Salty sweaters leave white crust on clothes and caps',
            'Long, hot sessions or salty sweaters: add sodium to fluids',
          ],
        },
      },
      {
        lab: {
          title: 'The weigh-in on the sled track',
          at: 2,
          intro: 'Come over to the sled track. Jo is pushing a sled for an hour in a warm room, and Mele has the scale. Let us read it.',
          steps: [
            {
              do: 'Read the weight before',
              see: 'Before the session, Jo weighed 80.0 kg. He pushes a loaded sled up and down the track for an hour. Mele notes he drank 0.4 L and did not use the bathroom.',
            },
            {
              do: 'Read the weight after',
              ask: 'After the hour, Jo weighs 78.4 kg. What percent of his body weight did he lose?',
              replies: ['1.6%', '2.0%', '4.0%'],
              right: 1,
              why: 'He lost 80.0 − 78.4 = 1.6 kg. 1.6 ÷ 80.0 = 0.02, or 2.0%. That is right at the point where performance begins to fall.',
            },
            {
              do: 'Check his urine color',
              see: 'Jo gives a sample for the color chart. It is dark, like apple juice, and a deeper shade than the pale yellow he should be.',
            },
            {
              do: 'Suggest what Jo should do next',
              ask: 'He sweated 2.0 L and drank 0.4 L back, so he is 1.6 kg down. By the 125 to 150% rule, how much should he drink?',
              replies: ['About 1 L', 'About 2.0 to 2.4 L, spread over the hours after', 'As much as he can, quickly'],
              right: 1,
              why: 'At 125 to 150% of his 1.6 kg loss, the target is 2.0 to 2.4 L, taken steadily and with some sodium from food. Chugging it all at once mostly leaves as urine.',
            },
          ],
          record: 'In your own words: how would you measure your own sweat rate in a hot practice?',
          after: 'Two scales and a stopwatch will tell an athlete more than any chart on a bottle.',
        },
      },
      { say: 'Drinking too much is a risk too. Over several hours, drinking far more than you sweat dilutes the sodium in your blood. That is called hyponatremia.' },
      { say: 'Symptoms look like dehydration: headache, nausea, confusion. It mostly strikes long, slow events. Drink to match your losses, not beyond them.' },
      {
        say: 'Now the dangerous end of heat. Heat exhaustion is heavy sweating, weakness, dizziness and nausea. Heat stroke is an emergency and it can kill.',
        board: {
          title: 'Heat illness',
          lines: [
            'Heat exhaustion: sweating, weak, dizzy, nauseous, headache',
            'Exertional heat stroke: core temp above 40°C (104°F)',
            'Plus confusion, stumbling, collapse, odd behavior',
            'First response: cool first (cold water immersion), call 911',
            'Cool first, transport second',
          ],
        },
      },
      {
        check: {
          ask: 'At a hot practice a player stumbles, speaks nonsense and feels very hot, yet is still sweating. What do you do first?',
          replies: [
            'Sit him in the shade and offer a drink',
            'Call 911 and cool him quickly, ideally in a tub of cold water',
            'Send him home to rest and watch him tonight',
            'Give him salt tablets and walk him around',
          ],
          right: 1,
          why: 'Confusion with a hot body is heat stroke. Cooling in cold water within minutes, and calling 911, saves lives. A sweating skin does not rule it out.',
        },
      },
      {
        solve: {
          title: 'Sweat rate for a single practice',
          prompt: 'A midfielder weighs 70.0 kg before an hour of practice and 68.8 kg after. She drank 0.6 L and did not use the bathroom. What is her sweat rate, in liters per hour?',
          answer: 1.8,
          tolerance: 0.05,
          unit: 'L per hour',
          hints: [
            'Weight lost is 70.0 − 68.8 = 1.2 kg, so about 1.2 L.',
            'Add the 0.6 L she drank: 1.2 + 0.6 = 1.8 L in one hour.',
          ],
          solution: 'Weight lost = 70.0 − 68.8 = 1.2 kg, about 1.2 L. Sweat lost = 1.2 L + 0.6 L drunk = 1.8 L. In one hour, her sweat rate is 1.8 L per hour. Percent dehydrated = 1.2 ÷ 70 = 1.7%.',
          after: 'Now she can plan: about 1.8 L an hour is more than she drank, so she needs to bring more fluid.',
        },
      },
      {
        note: {
          prompt: 'Write how you would decide how much to drink at a hot practice, using what you learned today.',
          example: 'Weigh before and after, add what I drank, aim to lose under 2%, replace 125–150%.',
        },
      },
      { pause: PAUSE },
      { say: 'Heat adaptation takes about ten to fourteen days of regular training in the heat. Build it gradually. An athlete new to a heat wave is at risk.' },
    ],
    recap: [
      'Sweat rate = (weight lost + fluid drunk) ÷ hours. Losing about 2% of body weight starts to hurt performance.',
      'Replace roughly 125 to 150% of the loss after training. Add sodium for long, hot sessions, since the amount in sweat varies a lot.',
      'Drinking far more than you sweat can cause hyponatremia. Drink to your losses, not beyond them.',
      'Confusion plus a hot body is heat stroke: cool first, with cold water, and call 911.',
    ],
    words: [
      { term: 'sweat rate', means: 'liters of sweat lost per hour of exercise, worked out from a weigh-in' },
      { term: 'electrolyte', means: 'a mineral in body fluid, such as sodium, that helps hold water and carry signals' },
      { term: 'hyponatremia', means: 'low sodium in the blood, from drinking far more than is lost' },
      { term: 'heat exhaustion', means: 'heavy sweating with weakness, dizziness and nausea' },
      { term: 'exertional heat stroke', means: 'dangerous overheating with confusion; needs rapid cooling and 911' },
      { term: 'acclimatization', means: 'the body adapting to heat over ten to fourteen days' },
    ],
    homework: {
      deed: 'Measure your own sweat rate at one workout',
      how: 'Weigh yourself in minimal clothing after peeing, before a workout of about an hour. Note any fluid you drink. Weigh again after drying off. Compute: weight lost (kg) + fluid drunk (L), divided by hours, then your percent dehydrated. Write the numbers down.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin205-4',
    title: 'Supplements, body weight and red flags',
    minutes: 14,
    goals: [
      'Judge a supplement claim against evidence, and name the few that work',
      'Explain energy balance and a safe pace of body-weight change',
      'Recognize the warning signs of disordered eating and refer well',
    ],
    steps: [
      {
        say: 'Welcome back. Our last lesson has three parts: supplements, body weight and the quiet problems. Please listen to the third part twice.',
        board: {
          title: 'KIN 205 · Lesson 4: Supplements, weight, red flags',
          lines: [
            'Food first. Supplements second.',
            'Few supplements work, and fewer are safe to trust',
            'Body weight is energy in versus energy out',
            'A coach notices, and refers',
          ],
        },
      },
      { say: 'Supplements are a huge business. In the U.S., the FDA does not approve a supplement before it is sold. The maker answers for the label.' },
      { say: 'So ask what a scientist would ask. Is there a real study in athletes like mine? Is the amount listed? Was it tested for banned drugs?' },
      {
        say: 'A few supplements have good evidence. Most of the rest have little. Creatine and caffeine are the ones I would put first.',
        board: {
          title: 'The short list with good evidence',
          lines: [
            'Creatine monohydrate: 3–5 g a day, for short, intense work',
            'Caffeine: 3–6 mg per kg about an hour before',
            'Protein powder: a convenient food, not magic',
            'Vitamin D or iron: only if a blood test shows a need',
            'Most "fat burners" and "testosterone boosters": poor evidence',
          ],
        },
      },
      { say: 'Creatine helps you repeat short, hard efforts like sprints and heavy sets. It is among the most studied, and plain monohydrate works.' },
      { say: 'Caffeine helps endurance and power. It can also wreck sleep, raise anxiety and upset the stomach. Start low, and do not use it late in the day.' },
      {
        say: 'Next, contamination. Some tubs hold banned drugs the label never lists, and a tested athlete can fail because of one. Look for a third-party seal.',
        board: {
          title: 'Reading a supplement label',
          lines: [
            '"Proprietary blend": amounts hidden, so no way to judge the dose',
            'Third-party seal (NSF Certified for Sport, Informed Sport):',
            '  a lab tested that lot for banned substances',
            'Claims like "clinically proven", "melts fat": ask for the study',
            'A seal says it is clean. It does not say it works.',
          ],
        },
      },
      {
        check: {
          ask: 'A tub says "Proprietary blend, 12 g" and lists no amounts for each ingredient. What is the main problem for a coach?',
          replies: [
            'It is too expensive to be real',
            'The blend is too small to work',
            'You cannot tell the dose of anything, so you cannot judge it',
            'Blends are always banned in sport',
          ],
          right: 2,
          why: 'With hidden amounts you cannot compare against doses used in studies or know if a banned ingredient is hiding in there. Price and size are not the issue.',
        },
      },
      {
        lab: {
          title: 'Two tubs on the table',
          at: 0,
          intro: 'Come over to the demonstration table. I have two tubs. Read each label the way you would for an athlete you coach.',
          steps: [
            {
              do: 'Read the first tub, "Muscle Surge"',
              see: 'The front says "clinically proven, builds muscle fast". The back lists a 14 g "proprietary blend" of seven ingredients with no individual amounts. There is no seal.',
            },
            {
              do: 'Judge the first tub',
              ask: 'What would you tell an athlete who is drug-tested?',
              replies: ['Fine to use, since it says clinically proven', 'Avoid it: hidden amounts and no testing seal', 'Use half a scoop to be careful'],
              right: 1,
              why: 'Hidden amounts, big claims and no third-party testing add up to a product you cannot trust. A half scoop does not fix that.',
            },
            {
              do: 'Read the second tub',
              see: 'It lists one ingredient: creatine monohydrate, 5 g per serving. On the back is a third-party testing seal with a lot number.',
            },
            {
              do: 'Judge the second tub',
              ask: 'What does the testing seal tell you?',
              replies: ['That the supplement will improve performance', 'That a lab tested this lot for banned substances', 'That the FDA approved it'],
              right: 1,
              why: 'The seal speaks only to purity and banned substances. Whether creatine works comes from studies, which are good for creatine. The FDA does not approve supplements before sale.',
            },
          ],
          record: 'In your own words: list three questions you would ask before an athlete takes any supplement.',
          after: 'Food first, a short list second, and a seal always. That is the rule I teach and the one I follow.',
        },
      },
      {
        say: 'Now body weight. Weight changes with energy balance: calories in versus calories burned. Eat less than you burn, lose weight. Eat more, gain.',
        board: {
          title: 'Energy balance and pace',
          lines: [
            'Rough rule: 500 kcal a day below needs ≈ 1 lb (0.45 kg) a week',
            'It is a guide, not a law. Bodies adapt.',
            'Safe pace in season: about 0.5–1% of body weight a week',
            'To gain muscle: small surplus, protein, and heavy training',
            'Never cut weight fast for a weigh-in',
          ],
        },
      },
      { say: 'Cutting hard in season costs strength, speed and health. If an athlete needs to lose weight, do it slowly, in the off-season, with a dietitian.' },
      { say: 'Here is the quiet danger: eating too little for the training you do. The measure is energy availability, what is left for the body after training.' },
      {
        say: 'Energy availability is intake minus exercise energy, per kg of lean mass. About 45 a day is healthy. Below about 30, the body starts shutting down.',
        board: {
          title: 'Energy availability (EA)',
          lines: [
            'EA = (intake − exercise energy) ÷ fat-free mass in kg',
            'About 45 kcal/kg a day or more: healthy',
            'Below about 30: low. The body cuts bone, hormones, immunity.',
            'It can lead to RED-S: relative energy deficiency in sport',
            'It happens to men and women, in any sport',
          ],
        },
      },
      {
        say: 'Watch for these: constant talk of weight or food, skipped meals, rigid rules, eating alone, extra workouts, stress fractures, missed periods, illness.',
        board: {
          title: 'Red flags in an athlete',
          lines: [
            'Talks about weight or "bad" food all the time',
            'Skips meals, hides eating, rigid food rules',
            'Adds workouts when rest is planned',
            'Repeated stress fractures, frequent illness, missed periods',
            'Fatigue, mood drops, dizziness',
          ],
        },
      },
      {
        check: {
          ask: 'A runner you coach has lost weight, runs extra after practice and eats alone. What is the right first step?',
          replies: [
            'Tell her in front of the team to eat more',
            'Weigh her every week and post the numbers',
            'Talk privately about what you saw, and bring in the trainer or a dietitian',
            'Say nothing, because it is not your business',
          ],
          right: 2,
          why: 'Talk privately about behavior you saw, without judging her body, and connect her with trained people. A coach does not diagnose or police food. Public comments and weigh-ins can make it worse.',
        },
      },
      {
        solve: {
          title: 'Energy availability for one athlete',
          prompt: 'A distance runner has 50 kg of fat-free mass. She eats 2,000 kcal today and her training burned 700 kcal. What is her energy availability in kcal per kg of fat-free mass?',
          answer: 26,
          tolerance: 0.5,
          unit: 'kcal/kg',
          hints: [
            'Subtract the training energy from the intake: 2,000 − 700.',
            'That is 1,300 kcal. Divide by 50 kg of fat-free mass.',
          ],
          solution: 'EA = (intake − exercise energy) ÷ fat-free mass = (2,000 − 700) ÷ 50 = 1,300 ÷ 50 = 26 kcal per kg. That is below the roughly 30 line, so it is low.',
          after: 'A number like that, held for weeks, is a reason to refer her. Check with a sports dietitian.',
        },
      },
      {
        explain: {
          ask: 'In your own words: a teammate skips meals and trains extra. What do you do, and what do you not do?',
          look: ['private', 'refer', 'dietitian', 'diagnose'],
          model: 'I speak privately and kindly about what I saw, not about their body, and I bring in the athletic trainer, a doctor or a dietitian. I do not diagnose, weigh them, comment on food in front of others, or promise to keep a danger secret.',
        },
      },
      { pause: PAUSE },
      { say: 'If an athlete is in danger or talks of self-harm, get help right away: the athletic trainer, a trusted adult, or in the U.S. call or text 988.' },
    ],
    recap: [
      'Food first. The best-supported supplements are creatine monohydrate and caffeine; most others have weak evidence.',
      'Look for amounts, real studies and a third-party testing seal. A seal shows purity, not benefit.',
      'Body weight follows energy balance. Change it slowly, about 0.5 to 1% a week, and never cut fast.',
      'Below roughly 30 kcal/kg of energy availability the body suffers. Notice the red flags and refer privately to professionals.',
    ],
    words: [
      { term: 'energy balance', means: 'calories eaten compared with calories used' },
      { term: 'creatine', means: 'a well-studied supplement for short, intense efforts; 3 to 5 g a day' },
      { term: 'energy availability', means: 'intake minus exercise energy, per kg of fat-free mass' },
      { term: 'RED-S', means: 'relative energy deficiency in sport: health losses from too little energy' },
      { term: 'third-party testing', means: 'an outside lab checks a lot for banned substances' },
      { term: 'referral', means: 'sending an athlete to a person trained to help, such as a dietitian' },
    ],
    homework: {
      deed: 'Audit one supplement label against the checklist',
      how: 'Pick any supplement you own or see in a store. Write down: are the amounts of every ingredient listed, is there a third-party testing seal, what does it claim, and is there a study in athletes behind the claim? Then find your school or city sports dietitian and note how to book them.',
      link: 'https://www.eatright.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin205-5',
    title: 'Setting targets for real athletes',
    minutes: 13,
    goals: [
      'Turn a body weight in pounds and a training load into daily gram targets',
      'Adjust targets for a hard day, a rest day and a real athlete’s results',
      'Catch the common arithmetic and judgment mistakes in a target',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the rules. This unit is practice: harder cases until the arithmetic is automatic and you can trust your own numbers.',
        board: {
          title: 'KIN 205 · Lesson 5: Targets for real athletes',
          lines: [
            'Convert, pick the load, pick a point, then check it',
            'Hard days and rest days are different days',
            'The mistakes that make a target wrong',
            'You will set three targets today',
          ],
        },
      },
      { say: 'Coaches never get a tidy athlete. You get a 165 pound sophomore who trains five days a week and skips breakfast. We will work that one.' },
      {
        say: 'Step one is units. Every target in this class is per kilogram, and most Americans know their weight in pounds. Divide pounds by 2.2 first.',
        board: {
          title: 'Step 1: convert to kilograms',
          lines: [
            'Pounds ÷ 2.2 = kilograms',
            '165 lb ÷ 2.2 = 75 kg',
            'Do it first. Every later number depends on it.',
          ],
        },
      },
      { say: 'The most common slip is multiplying by pounds. A 165 pound athlete is not a 165 kilogram athlete. That target comes out 2.2 times too big.' },
      { say: 'Step two is the training load. Be honest about hours and intensity. Ninety minutes of drills with long waits in between is light work, not hard work.' },
      {
        say: 'Step three is choosing a point inside the range. Go lower on easy weeks, and higher for double days, long sessions and big training weeks.',
        board: {
          title: 'Step 3: pick a point in the range',
          lines: [
            'Light or short day: low end of the range',
            'Long, hard or double day: high end',
            'Rest day: drop carbohydrate a step, keep protein',
            'A range is a starting guess, not a rule',
          ],
        },
      },
      { say: 'Step four is the check. If weight is steady over a few weeks, energy is good and training quality holds, the plan is about right.' },
      { say: 'If an athlete is dragging or losing weight without meaning to, eat more first. Change one thing at a time, in small steps, and look again in a week.' },
      {
        say: 'Here is the whole method on our sophomore: soccer, 75 kilograms, ninety minutes a day. Carbs and protein first, then fat gets what is left.',
        board: {
          title: 'Worked example: 75 kg, 90 min a day',
          lines: [
            'Carbs: 6 g/kg × 75 = 450 g, that is 1,800 kcal',
            'Protein: 1.6 g/kg × 75 = 120 g, that is 480 kcal',
            'Fat: 1.0 g/kg × 75 = 75 g, that is 675 kcal',
            'Total about 2,955 kcal. Fat is 23% of it.',
            'Rest day: carbs drop to 4 g/kg = 300 g',
          ],
        },
      },
      { say: 'Always check the fat share. 23% sits inside the usual 20 to 35%. If your fat came out at 10%, the target needs another look.' },
      { say: 'Watch the rest day too. Athletes who eat hard-day carbohydrate on an easy day often gain weight they did not plan on, and then blame the plan.' },
      {
        check: {
          ask: 'A 66 kg athlete’s plan says 6 g/kg of carbohydrate. What is the daily target?',
          replies: ['About 11 g', 'About 110 g', 'About 396 g', 'About 726 g'],
          right: 2,
          why: '66 × 6 = 396 g. 726 g comes from multiplying by 11, and the smaller answers divide instead of multiply. Per kilogram means multiply by the weight in kilograms.',
        },
      },
      {
        solve: {
          title: 'Pounds to a protein target',
          prompt: 'A 165 pound athlete wants 1.6 g/kg of protein a day. What is the daily target in grams? Convert pounds to kilograms first.',
          answer: 120,
          tolerance: 1,
          unit: 'g',
          hints: [
            'First convert: 165 ÷ 2.2 is 75 kg.',
            'Then multiply: 75 × 1.6.',
          ],
          solution: '165 lb ÷ 2.2 = 75 kg. 75 kg × 1.6 g/kg = 120 g of protein a day. Using 165 as kilograms would have given 264 g, far too high.',
          after: 'Convert first, multiply second. It takes ten seconds and prevents the biggest error.',
        },
      },
      {
        check: {
          ask: 'A 140 lb distance runner trains hard on Saturday and rests on Sunday. What is the most sensible plan for her carbohydrate?',
          replies: [
            'The same number every day, so it is simple',
            'Higher on the hard day, a step lower on the rest day',
            'Lowest on Saturday, to save carbs for Sunday',
            'Zero on Sunday, because she did nothing',
          ],
          right: 1,
          why: 'Carbohydrate follows the work. A hard day needs the high end and a rest day can come down a step, though not to zero. Protein stays much the same on both.',
        },
      },
      {
        lab: {
          title: 'Two day plans on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Two athletes handed me their day plans. Check each one against the method, the way a coach would.',
          steps: [
            {
              do: 'Read the first plan',
              see: 'Ana is 132 lb and plays volleyball for an hour a day. Her plan lists 1.6 g/kg of protein and 5 g per pound of carbohydrate.',
            },
            {
              do: 'Find what is wrong',
              ask: 'What is the mistake in Ana’s carbohydrate target?',
              replies: ['Per pound, not per kilogram: it is far too high', 'It is too low for volleyball', 'There is no mistake'],
              right: 0,
              why: 'Targets are per kilogram. Ana is 60 kg, so 5 g/kg is 300 g. Five grams per pound would be 660 g, which is the carbohydrate of an all-day endurance event, not of an hour of volleyball.',
            },
            {
              do: 'Read the second plan',
              see: 'Ben is 80 kg and lifts for 45 minutes. His plan has 400 g of carbohydrate, 130 g of protein and 20 g of fat.',
            },
            {
              do: 'Check his fat',
              ask: 'Adding it up, what share of Ben’s calories is fat, and is that fine?',
              replies: [
                'About 8%, which is too low',
                'About 25%, which is fine',
                'About 50%, which is too high',
              ],
              right: 0,
              why: '400 × 4 = 1,600, 130 × 4 = 520, 20 × 9 = 180. The total is 2,300 kcal and fat is 180 ÷ 2,300 = 8%. Fat that low backfires. Aim for 20 to 35%.',
            },
          ],
          record: 'In your own words: what are the first two things you check in any plan someone hands you?',
          after: 'Units, then fat and total. Two quick checks catch most bad plans before the athlete ever sees them.',
        },
      },
      {
        solve: {
          title: 'Total calories of a target',
          prompt: 'An 80 kg athlete’s targets are 480 g of carbohydrate, 128 g of protein and 80 g of fat. What is the total in kilocalories?',
          answer: 3152,
          tolerance: 5,
          unit: 'kcal',
          hints: [
            'Use 4, 4 and 9 kcal per gram. Do each nutrient on its own.',
            'Carbs 480 × 4 = 1,920. Protein 128 × 4 = 512. Fat 80 × 9 = 720. Add them.',
          ],
          solution: 'Carbohydrate 480 × 4 = 1,920 kcal. Protein 128 × 4 = 512 kcal. Fat 80 × 9 = 720 kcal. Total = 1,920 + 512 + 720 = 3,152 kcal.',
          after: 'Now you can tell a coach what a plan costs in food, and whether it is a believable day.',
        },
      },
      {
        note: {
          prompt: 'Write your own weight in kilograms and one training day. Pick a carbohydrate and protein target and show your arithmetic.',
          example: '150 lb ÷ 2.2 = 68 kg. Moderate day: 5 × 68 = 340 g carbs, 1.6 × 68 = 109 g protein.',
        },
      },
      { pause: PAUSE },
      { say: 'Targets are a starting guess. The athlete’s results correct it. Next, we turn a target into a day of real meals.' },
    ],
    recap: [
      'Convert pounds to kilograms first (divide by 2.2), then set carbohydrate and protein per kilogram for the day’s load.',
      'Pick a point in the range by the day: high for long or double days, a step lower for rest days.',
      'Check the plan: add the calories, make sure fat is near 20 to 35%, and watch weight and energy.',
      'The usual errors are pounds used as kilograms, one number every day and a fat target that is too low.',
    ],
    words: [
      { term: 'load', means: 'how much and how hard an athlete trains, which sets the carbohydrate target' },
      { term: 'rest day', means: 'a day with no hard training; carbohydrate comes down, protein stays' },
      { term: 'range', means: 'the low and high ends of a guideline; the athlete picks a point inside it' },
      { term: 'sanity check', means: 'a quick test that a number is believable, such as adding the calories' },
    ],
    homework: {
      deed: 'Set your own carb and protein targets for a hard day and a rest day',
      how: '1. Write your weight in pounds and divide by 2.2 for kilograms. 2. Describe a hard training day and a rest day in your week. 3. Pick a carbohydrate and a protein target for each, in g per kg, and multiply. 4. Add the calories and find the fat share. 5. Save the page for later.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin205-6',
    title: 'A full day around two sessions',
    minutes: 13,
    goals: [
      'Lay out a timeline of meals and snacks around a double day',
      'Add up the carbohydrate and protein in real foods against a plan',
      'Find the gaps and mistakes in an athlete’s schedule',
    ],
    steps: [
      {
        say: 'Welcome back. Last time we made a target. Now we spend it. A target is only useful when it becomes foods at the right times of the day.',
        board: {
          title: 'KIN 205 · Lesson 6: A day around two sessions',
          lines: [
            'Start from the clock, not from the menu',
            'Meal, snack, session, recovery, repeat',
            'Add up real foods against the target',
            'Find the gap before the athlete does',
          ],
        },
      },
      { say: 'The hardest day is the double day: practice in the morning and training again in the evening. The gap between them is where most athletes lose.' },
      { say: 'So start with the clock. Write the two sessions on a line, then place food around them using the rules from lesson two.' },
      {
        say: 'Our athlete is 70 kilograms, with practice at 10 AM and a lift at 4 PM. His carbohydrate target is 6 g/kg, so 420 g. His protein target is 112 g.',
        board: {
          title: 'The timeline: practice 10 AM, lift 4 PM',
          lines: [
            '7:00 Breakfast: about 2 g/kg carbs (140 g), low fat',
            '9:15 Snack: 30–60 g carbs, such as a banana and toast',
            '12:00 Recovery meal: 70+ g carbs, 25–30 g protein',
            '3:00 Snack: 30–60 g carbs. Then dinner and a night snack.',
          ],
        },
      },
      { say: 'Breakfast sits three hours before practice, so it can be a real meal. The 9:15 snack is small, because a big one that close would sit heavy.' },
      { say: 'Practice ends around 11:30. I want the recovery meal within the hour. Four hours to the lift sounds like plenty, but the lift depends on that meal.' },
      { say: 'Fluid belongs on the timeline too. A glass or two with each meal and sips through the morning, so he starts the lift already drinking well.' },
      { say: 'Why the 3 PM snack? Lunch was three hours ago. A small carbohydrate top-up means he is not lifting on an empty tank, and he is not stuffed either.' },
      {
        say: 'Now check the plan against real foods. These are typical amounts from labels and food tables. Always check your own labels, since brands differ.',
        board: {
          title: 'Typical amounts, to check against labels',
          lines: [
            '1 cup cooked white rice: about 45 g carbs, 4 g protein',
            '1 medium banana: about 27 g carbs',
            '1 cup low-fat chocolate milk: about 26 g carbs, 8 g protein',
            '1 large egg: about 6 g protein',
            '100 g cooked chicken breast: about 31 g protein',
          ],
        },
      },
      {
        check: {
          ask: 'At the 12:00 meal he eats 2 cups of rice and 100 g of chicken. About how much carbohydrate and protein is that?',
          replies: ['About 45 g carbs and 31 g protein', 'About 90 g carbs and 39 g protein', 'About 90 g carbs and 8 g protein', 'About 135 g carbs and 62 g protein'],
          right: 1,
          why: 'Rice: 2 × 45 = 90 g carbohydrate and 2 × 4 = 8 g protein. The chicken adds about 31 g, so protein is 39 g. That meets the target of 70+ g carbs and 25 to 30 g protein.',
        },
      },
      { say: 'Do not stop at one meal. Add up the whole day and compare it with the target. That is how you find a missing hundred grams of carbohydrate.' },
      {
        say: 'Before the arithmetic, the usual ways a schedule fails. Most are timing mistakes, and almost none are about the food itself.',
        board: {
          title: 'How a double-day plan fails',
          lines: [
            'No fuel before the first session',
            'Protein shake only, no carbohydrate, after it',
            'A big, fatty meal in the hour before the second session',
            'Skipping lunch because there was no time',
            'Never writing the plan down',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete finishes practice at 11:30 and lifts again at 4 PM. Which recovery choice at noon is best?',
          replies: [
            'A protein shake, nothing else',
            'Wait until dinner to eat so lunch does not slow him',
            'A rice and chicken meal with some fruit',
            'A large fried meal, since he has hours to digest it',
          ],
          right: 2,
          why: 'Carbohydrate refills glycogen and protein repairs muscle, and rice, chicken and fruit digest well in four hours. A shake alone leaves glycogen low, and fried food is slow and heavy.',
        },
      },
      {
        solve: {
          title: 'Adding up a day',
          prompt: 'Breakfast has 140 g of carbohydrate, snack one 45 g, the 12:00 meal 90 g, snack two 45 g and dinner 80 g. What is the day’s total, in grams?',
          answer: 400,
          tolerance: 1,
          unit: 'g',
          hints: [
            'Add the five amounts one at a time.',
            '140 + 45 = 185, then 90 more is 275, then 45 more is 320, then 80 more.',
          ],
          solution: '140 + 45 + 90 + 45 + 80 = 400 g. The target was 420 g, so the day is 20 g short, close enough that he can add a piece of fruit at the night snack.',
          after: 'Close is fine. A day does not have to hit the target to the gram.',
        },
      },
      {
        lab: {
          title: 'A double day with holes in it',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele has an athlete’s double-day schedule on a clipboard, and I think there are holes in it. Let us find them.',
          steps: [
            {
              do: 'Read the morning',
              see: 'Kai is 75 kg. He eats nothing before a 6 AM run, trains 90 minutes, and has black coffee and a protein shake afterward. He has a lift at 5 PM.',
            },
            {
              do: 'Find the first hole',
              ask: 'What is the biggest problem with his morning?',
              replies: [
                'No carbohydrate before or after the run',
                'He drinks coffee',
                'Protein shake is too small',
              ],
              right: 0,
              why: 'A hard session with no fuel before it, and a recovery of protein only, leaves glycogen low for the evening lift. Coffee is not the problem here.',
            },
            {
              do: 'Read the afternoon',
              see: 'Kai eats a huge burger and fries meal at 4:15 PM, forty-five minutes before the lift. He says he feels sick and cannot finish his warm-up.',
            },
            {
              do: 'Fix the schedule',
              ask: 'What is the best change for the afternoon?',
              replies: [
                'A carbohydrate meal at lunch and a small snack at 4, with the burger as dinner',
                'Skip food altogether before the lift',
                'Eat the burger an hour earlier',
              ],
              right: 0,
              why: 'Real food at lunch, a light carbohydrate snack an hour before, and the heavy, fatty meal after the lift. Moving the burger only one hour earlier still leaves it in his stomach.',
            },
          ],
          record: 'In your own words: write the fixed schedule for Kai’s day in five lines, with times.',
          after: 'A schedule with times beats a menu without them. Most of coaching nutrition is moving the same food to a better hour.',
        },
      },
      {
        note: {
          prompt: 'Sketch your own heaviest day as a timeline: the sessions, then a meal or snack at each hour you would eat.',
          example: '8 AM class, 4 PM practice. 1 PM rice bowl, 3 PM banana, 6 PM recovery meal.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, the night. Dinner and a snack with some protein finish the day, and a bedtime snack is fine if you are hungry. Sleep is part of recovery too.' },
    ],
    recap: [
      'Plan from the clock: place the sessions first, then a meal, a snack and a recovery meal around them.',
      'A meal three hours before, a small snack an hour before and a recovery meal within an hour of finishing.',
      'Add up real foods from labels and tables and compare the total with the target. Close is good enough.',
      'The common holes are no fuel before a hard session, protein-only recovery and a heavy meal too close to the start.',
    ],
    words: [
      { term: 'double day', means: 'a day with two training sessions, where the time between them matters' },
      { term: 'timeline', means: 'a day laid out by the clock, with sessions and meals placed on it' },
      { term: 'top-up snack', means: 'a small carbohydrate snack an hour or so before training' },
      { term: 'food table', means: 'a reference listing nutrients in foods, such as USDA FoodData Central' },
    ],
    homework: {
      deed: 'Plan one full training day by the clock with real foods',
      how: '1. Pick a day you train. Write each session and its time on a line. 2. Place a meal, snack and recovery food around each one. 3. Look up the carbohydrate and protein of each food on its label or in USDA FoodData Central. 4. Add up the day and compare with your targets. 5. Eat the plan if you can, and note what changed.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin205-7',
    title: 'Hydration plans for heat and long efforts',
    minutes: 13,
    goals: [
      'Build a drinking plan from a measured sweat rate',
      'Estimate sodium lost and choose how to replace it',
      'Spot the errors that spoil a sweat test and a heat plan',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson three you measured sweat. Today you use the number: a plan for how much to drink, and what to put in it.',
        board: {
          title: 'KIN 205 · Lesson 7: Hydration plans',
          lines: [
            'Sweat rate in, a drinking plan out',
            'Limit the loss to about 2% of body weight',
            'Sodium: estimate it, then replace it',
            'Keep the test clean, and respect the heat',
          ],
        },
      },
      { say: 'The goal is not to match every drop. The goal is to finish without losing more than about 2% of your body weight, and without drinking too much.' },
      {
        say: 'Here is the plan method with a 75 kilogram runner who sweats 1.5 liters an hour and runs two hours. Work from the loss you allow.',
        board: {
          title: 'Plan: 75 kg, sweats 1.5 L/h, runs 2 h',
          lines: [
            'Sweat in 2 h: 1.5 × 2 = 3.0 L',
            'Allowed loss, 2%: 75 × 0.02 = 1.5 kg, about 1.5 L',
            'Drink: 3.0 − 1.5 = 1.5 L over the run',
            'Per hour: 1.5 ÷ 2 = 0.75 L, about 1 bottle of 750 mL',
          ],
        },
      },
      { say: 'Notice she does not replace it all. Three liters in two hours is hard on the stomach and risks overdrinking. So the plan leaves her a little down.' },
      { say: 'Most people drink less than a liter an hour comfortably. If a plan asks for far more, cool the setting and add sodium. Do not force it down.' },
      { say: 'In training, you can practice your plan. Sip every ten or fifteen minutes. A little often works better than a lot at once.' },
      {
        say: 'Now sodium. Sweat averages near 900 milligrams of sodium per liter, but it varies a lot between people. That is a rough guide, not a measurement.',
        board: {
          title: 'Estimating sodium lost',
          lines: [
            'Sodium lost = sweat (L) × about 900 mg per L',
            '1.5 L × 900 = 1,350 mg an hour',
            'Typical sports drink: roughly 400–500 mg per L (check label)',
            'Salty sweaters: white crust, stinging eyes, cramping',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate sweats 2 L in a 2-hour match and drinks 1 L of a drink with 450 mg sodium per liter. About how much sodium did she lose and replace?',
          replies: [
            'Lost about 1,800 mg, replaced about 450 mg',
            'Lost about 900 mg, replaced about 900 mg',
            'Lost about 450 mg, replaced about 1,800 mg',
            'Lost about 1,800 mg, replaced about 1,800 mg',
          ],
          right: 0,
          why: 'Lost: 2 L × 900 = 1,800 mg. Replaced: 1 L × 450 = 450 mg. She is well behind on sodium, so salty food or a stronger drink would help. Individual sweat sodium varies a lot.',
        },
      },
      { say: 'To close the gap, add salty food, such as pretzels, broth or salted potatoes, or use a drink or tablet with more sodium. Do not overdo it either.' },
      { say: 'And one caution. People with high blood pressure or kidney disease have to ask a doctor before adding sodium. A coach cannot make that call.' },
      {
        say: 'Next, how a sweat test goes wrong. The scale is honest, but the setup can mislead. These are the errors I see most.',
        board: {
          title: 'How a sweat test goes wrong',
          lines: [
            'Sweaty clothes weighed after (they add weight)',
            'A bathroom stop that was not counted',
            'Fluid drunk not measured (guess the bottle)',
            'Only one test, in one kind of weather',
            'Weighing on different scales',
          ],
        },
      },
      { say: 'Before you trust a number, look at how it was gathered. A tidy answer from a messy test is worse than no answer at all.' },
      {
        check: {
          ask: 'Which sweat test gives the most trustworthy number?',
          replies: [
            'Weighed in a wet shirt, after a bathroom stop',
            'Dry minimal clothing, every drink counted, no bathroom stop',
            'Guessing how much was drunk from the size of the bottle',
            'One test in a cool gym, used for every season',
          ],
          right: 1,
          why: 'A clean test uses dry minimal clothing, counts every drink and every bathroom stop, and is repeated in other weather. The other three each add an error you cannot see afterward.',
        },
      },
      {
        lab: {
          title: 'A second weigh-in on the sled track',
          at: 2,
          intro: 'Come over to the sled track. Dana did a sweat test this morning and her numbers look odd. Check her work with Mele.',
          steps: [
            {
              do: 'Read her numbers',
              see: 'Dana weighed 62.0 kg before a one-hour hot session and 60.6 kg after. She drank 0.5 L. She also used the bathroom once and weighed after in a soaked shirt.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is the most likely problem with her result?',
              replies: [
                'The wet shirt and bathroom stop make her sweat look off',
                'She drank too little',
                'The session was too long',
              ],
              right: 0,
              why: 'A soaked shirt makes her loss look smaller, and an uncounted bathroom stop makes it look larger. The errors pull opposite ways, so you cannot fix them afterward. A clean test counts everything.',
            },
            {
              do: 'Run it again, clean',
              see: 'Next day: 62.0 kg before, 60.8 kg after in dry shorts. She drank 0.6 L, with no bathroom stop, in one hour of the same session.',
            },
            {
              do: 'Compute the sweat rate',
              ask: 'What is her sweat rate and her percent loss?',
              replies: [
                '1.8 L per hour, loss about 1.9%',
                '1.2 L per hour, loss about 1.9%',
                '1.8 L per hour, loss about 3%',
              ],
              right: 0,
              why: 'Lost 62.0 − 60.8 = 1.2 kg. Sweat = 1.2 + 0.6 = 1.8 L in one hour. Percent loss = 1.2 ÷ 62.0 = 1.9%, right at the line.',
            },
          ],
          record: 'In your own words: list the rules you would follow to run a clean sweat test.',
          after: 'A clean test beats a clever formula. Repeat it in different weather before you trust the number.',
        },
      },
      {
        solve: {
          title: 'A drinking plan',
          prompt: 'A 60 kg runner sweats 1.2 L an hour and runs 3 hours. She allows a 2% loss of body weight (about 1.2 L). How many liters should she drink in total over the run?',
          answer: 2.4,
          tolerance: 0.05,
          unit: 'L',
          hints: [
            'Total sweat is 1.2 L per hour × 3 hours.',
            'That is 3.6 L. Subtract the 1.2 L she can afford to lose.',
          ],
          solution: 'Sweat in 3 h = 1.2 × 3 = 3.6 L. Allowed loss = 1.2 L. Drink = 3.6 − 1.2 = 2.4 L over 3 hours, or 0.8 L an hour.',
          after: '0.8 L an hour is near what most stomachs handle. Practice it before race day.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a good plan leave an athlete a little down on fluid instead of replacing every drop?',
          look: ['2%', 'overdrink', 'stomach', 'sodium'],
          model: 'Replacing everything is hard on the stomach and risks drinking more than is lost, which can dilute blood sodium. A small loss of about 2% costs little performance, so the plan aims for that.',
        },
      },
      { pause: PAUSE },
      { say: 'In real heat, shorten the session or move it earlier. Many schools use a WBGT reading, which counts sun, wind and humidity, to decide.' },
    ],
    recap: [
      'Plan = total sweat minus the loss you allow (about 2% of body weight). Spread the drinking over the effort.',
      'Estimate sodium lost as sweat in liters times about 900 mg. Replace some with salty food or a drink with more sodium.',
      'A clean sweat test uses dry minimal clothing, counts every drink and bathroom stop, and is repeated in other weather.',
      'In dangerous heat, change the schedule. People with blood pressure or kidney problems should ask a doctor about sodium.',
    ],
    words: [
      { term: 'allowed loss', means: 'the fluid loss a plan accepts, about 2% of body weight' },
      { term: 'sodium', means: 'the main electrolyte in sweat, near 900 mg per liter on average' },
      { term: 'clean test', means: 'a weigh-in with dry clothing and every drink and bathroom stop counted' },
      { term: 'WBGT', means: 'a heat reading that adds sun, wind and humidity, used to set practice rules' },
      { term: 'salty sweater', means: 'a person who loses more sodium per liter of sweat than most' },
    ],
    homework: {
      deed: 'Make a drinking plan from your own sweat test',
      how: '1. Run a clean sweat test: weigh before and after in dry minimal clothing, count what you drink, note the weather. 2. Work out your sweat rate and percent loss. 3. Write a drinking plan for a session an hour and a half long: total sweat, allowed loss and liters to drink. 4. Keep both pages. Do not push fluids past what is comfortable.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin205-8',
    title: 'Judging claims and catching red flags',
    minutes: 14,
    goals: [
      'Test a supplement claim against a short checklist of questions',
      'Work out a caffeine dose from body weight and say when to stop',
      'Write a calm, private first conversation with an athlete you worry about',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson four you learned the rules. Today you use them on real claims, and on a real, hard conversation.',
        board: {
          title: 'KIN 205 · Lesson 8: Claims and red flags',
          lines: [
            'Four questions for any claim',
            'A dose you can calculate',
            'A hard conversation, written first',
            'You are the first person to notice, not the fixer',
          ],
        },
      },
      { say: 'Athletes ask coaches about supplements constantly. They have seen an ad, or a teammate swears by something. You need a fast way to answer.' },
      {
        say: 'Here are four questions. They take two minutes, and they will catch most bad claims. Ask them out loud with the athlete.',
        board: {
          title: 'Four questions for any claim',
          lines: [
            '1. What exactly is in it, and how much of each?',
            '2. Is there a study in athletes like mine, not just in mice?',
            '3. Is it tested by a third party for banned substances?',
            '4. Would food or a plan change do the same job?',
          ],
        },
      },
      { say: 'Try it on a claim. A tea says it "detoxes" and "melts belly fat." Which toxin, and how is it measured? Usually there is no answer.' },
      { say: 'Your liver and kidneys already clear what the body must clear. A flush that promises more is selling a story. Fat does not melt off one spot.' },
      { say: 'Another: branched-chain amino acids, or BCAAs, are marketed to build muscle. If an athlete already eats enough total protein, extra BCAAs add little.' },
      {
        check: {
          ask: 'A tub promises to "boost muscle" with BCAAs. An athlete already eats 1.6 g/kg of protein. What is the best answer?',
          replies: [
            'Buy it, since more amino acids always help',
            'Little added benefit at that protein intake, so spend on food instead',
            'It is banned in all sport',
            'It works only for women',
          ],
          right: 1,
          why: 'Food protein already supplies BCAAs. At 1.6 g/kg total protein, extra BCAAs add little, so the money is better spent on food. BCAAs are not banned, and sex has nothing to do with it.',
        },
      },
      { say: 'That is the usual shape of a weak claim: a real nutrient, an exciting promise and a gap where the proof should be. Food and a plan usually do the job.' },
      {
        say: 'Now a dose you can calculate. Caffeine is the supplement you will meet most. The studied range is 3 to 6 mg per kilogram, about an hour before.',
        board: {
          title: 'Caffeine dose',
          lines: [
            'Studied range: 3–6 mg per kg body weight, 60 min before',
            '70 kg × 3 mg = 210 mg (about two 8 oz coffees)',
            'Many adults cap daily intake near 400 mg (FDA guidance)',
            'Start at the low end. Skip it late in the day.',
            'Not for children, or for anyone told to avoid it',
          ],
        },
      },
      { say: 'An 8 ounce cup of coffee holds roughly 80 to 100 mg, and a shop cup can hold double. Energy drinks and pre-workout tubs vary, so read the label.' },
      {
        check: {
          ask: 'A 60 kg athlete wants to try caffeine for the first time before a match. What is the sensible first dose?',
          replies: [
            'Around 180 mg, at the low end, an hour before',
            '360 mg, at the top of the range, to be sure it works',
            '600 mg, since more is stronger',
            'None, as caffeine is banned in sport',
          ],
          right: 0,
          why: 'The low end is 3 mg/kg, so 60 × 3 = 180 mg. Start low and test it in training. 360 mg is the top of the range, and 600 mg is more than most people should have in a day.',
        },
      },
      {
        solve: {
          title: 'A caffeine dose',
          prompt: 'A 70 kg athlete tests the low end of the studied range, 3 mg of caffeine per kilogram, in training. How many milligrams is that?',
          answer: 210,
          tolerance: 1,
          unit: 'mg',
          hints: [
            'Multiply body weight by the dose per kilogram.',
            '70 × 3.',
          ],
          solution: '70 kg × 3 mg/kg = 210 mg, about two small cups of coffee. At the top of the range, 6 mg/kg, it would be 420 mg.',
          after: 'Test it in training, one change at a time. Match day is not the time to find out you are jittery.',
        },
      },
      { say: 'Now the harder half. You notice an athlete eating alone and losing weight, with extra workouts. You decide to say something. What do you say?' },
      {
        say: 'Say it privately, say what you saw, and say you care. Do not comment on their body. Do not diagnose. Offer a next step with a trained person.',
        board: {
          title: 'A first conversation',
          lines: [
            'Private, calm, no rush, not right before practice',
            'Start with "I noticed…" and name what you saw',
            'Say you care, and that you are not judging',
            'Offer the trainer, a doctor or a dietitian',
            'Never promise to keep a danger secret',
          ],
        },
      },
      {
        code: {
          title: 'The first conversation, written down',
          kind: 'write',
          prompt: 'You coach a runner, Sam, who has skipped team meals, lost weight and added extra runs. Write what you would say to Sam in private, in 40 to 120 words.',
          starter: 'Sam, you look too thin and you need to eat more. This is hurting the team.',
          tests: [
            { name: '40 to 120 words', words: [40, 120] },
            { name: 'Starts from what you saw ("I noticed")', uses: 'I( have|’ve|\'ve)? noticed' },
            { name: 'Names a trained person (trainer, doctor or dietitian)', uses: 'trainer|doctor|dietitian' },
            { name: 'Says you care', uses: 'care|worried|concern' },
            { name: 'No comments about Sam’s body', lacks: '\\b(thin|fat|skinny|overweight|chubby|heavy)\\b' },
          ],
          hints: [
            'Open with "I noticed" and say one or two things you saw, such as skipped lunches.',
            'Say you care, then offer to go with Sam to the athletic trainer or a doctor. Avoid words about Sam’s body.',
          ],
          solution: 'Sam, can we talk for a minute, just us? I noticed you have skipped the team meals lately and added extra runs after practice. I am not judging you. I care about how you are doing, and I am a little worried. I am not the right person to figure out what is going on, but the athletic trainer is, and so is a doctor or a dietitian. Would you be willing to talk with one of them? I can walk over with you.',
          review: 'Look for a private, caring opening, a specific behavior observed, no talk of body shape, and a step to a trained person.',
          after: 'That is a good one. It names what you saw, offers care and hands off. That is the whole job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it wrong for a coach to weigh an athlete in public or comment on their body?',
          look: ['private', 'shame', 'worse', 'refer'],
          model: 'Public weigh-ins and comments about the body shame athletes and can make disordered eating worse. A coach speaks privately about behavior and refers to trained people.',
        },
      },
      { pause: PAUSE },
      { say: 'If an athlete says they want to hurt themselves, stay with them and get help at once: the trainer, a trusted adult, or in the U.S. call or text 988.' },
    ],
    recap: [
      'Ask four questions of any claim: what is in it, is there an athlete study, is it third-party tested, would food do the same job.',
      'Caffeine is studied at 3 to 6 mg per kg about an hour before. Start at the low end, test in training and skip it late in the day.',
      'A first conversation is private, starts with "I noticed", says you care, avoids the body and offers a trained person.',
      'You are the first to notice, not the fixer. Never promise to keep a danger secret.',
    ],
    words: [
      { term: 'claim', means: 'what a product promises, which needs evidence before anyone relies on it' },
      { term: 'BCAA', means: 'branched-chain amino acids; they add little when total protein is already enough' },
      { term: 'caffeine dose', means: 'the studied range is 3 to 6 mg per kg of body weight' },
      { term: 'observation', means: 'a plain statement of what you saw, with no judgment of the person' },
      { term: 'handoff', means: 'passing an athlete to someone trained to help, with the facts' },
    ],
    homework: {
      deed: 'Test one real claim against the four questions and write the result',
      how: '1. Find a real supplement or nutrition claim: an ad, a post, a store label. 2. Answer the four questions in writing, looking up studies in PubMed or on the Examine or NIH Office of Dietary Supplements pages. 3. Write a one-paragraph answer you could give an athlete who asked. 4. Save it. Do not buy or try the product for this.',
      link: 'https://ods.od.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin205-9',
    title: 'The intake: learning what an athlete eats',
    minutes: 13,
    goals: [
      'Run a 24-hour food recall and a short athlete intake',
      'Spot the gaps in a food log, and the limits of self-reported food',
      'Summarize an intake for the athletic trainer in a short, private email',
    ],
    steps: [
      {
        say: 'Welcome to unit three, on the job. Here you work the way sports staff do. A new athlete comes to you, and the first job is simply to listen.',
        board: {
          title: 'KIN 205 · Lesson 9: The intake',
          lines: [
            'The case: a midfielder who fades late in practice',
            'Ask first, advise second',
            'The tools: a 24-hour recall and a 3-day log',
            'The result: a short note to the trainer',
          ],
        },
      },
      { say: 'Our case is Jordan, a 19 year old midfielder. She is tired in the last twenty minutes of every practice and her coach thinks she is not fit enough.' },
      { say: 'You do not start with a diet. You start with questions. A good intake takes ten minutes and tells you what to look at before you advise anyone.' },
      {
        say: 'Here is the shape of an athlete intake. Staff use a short form like this, and then follow up on the answers that matter.',
        board: {
          title: 'The athlete intake',
          lines: [
            'Sport, position, training days, session lengths, season',
            'Typical day: meals, snacks, drinks, when they eat',
            'Allergies, intolerances, and food rules (faith, vegetarian)',
            'Supplements, medicines and what they hope each does',
            'Recent illness, injuries, sleep, and how they feel',
          ],
        },
      },
      { say: 'Notice what is not on it: a weigh-in or a body fat number. Those are not a first question, and for many athletes they are not a good question at all.' },
      {
        say: 'The classic tool is the 24-hour recall. You ask what they ate and drank yesterday, from waking to sleep, with times, amounts and brands. Probe gently.',
        board: {
          title: 'The 24-hour recall',
          lines: [
            'Walk through yesterday from the first drink to bed',
            'Ask: what time, how much, what kind, with what',
            'Prompt for easy-to-forget items: drinks, sauces, snacks',
            'Do not react to what they say. No frowns.',
            'Then ask: was yesterday a normal day?',
          ],
        },
      },
      { say: 'The last question matters. One day is a sample, not a verdict. If yesterday was a day off, you learned about a day off.' },
      { say: 'For a longer view, use a three day log: two training days and a rest day, written as they eat. Apps like Cronometer can do the arithmetic.' },
      { say: 'Be honest about the limits. People tend to under-report what they eat, and apps differ in how well their foods are checked. Treat totals as rough.' },
      {
        check: {
          ask: 'Jordan’s 24-hour recall looks low in calories, but she says she was sick yesterday. What is the best next step?',
          replies: [
            'Conclude she under-eats and write a plan',
            'Ask her about a typical day and then use a three-day log',
            'Ignore the recall completely',
            'Tell her to eat more at once',
          ],
          right: 1,
          why: 'A sick day is not her normal pattern. Ask about a typical day and collect a three-day log over a normal week before you decide anything.',
        },
      },
      { say: 'Watch your face, too. If an athlete sees you wince at a donut, the next recall will be a little shorter and a little less honest.' },
      {
        check: {
          ask: 'During a recall, an athlete says she had "just a salad" for lunch. What is the best follow-up?',
          replies: [
            'Tell her salad is not enough food',
            'Ask what was in it, how big it was and what she drank with it',
            'Move on to the next question',
            'Write down "salad" and finish',
          ],
          right: 1,
          why: 'Probing for contents, size and drinks gives usable numbers. A comment on her choice would shut her up, and just writing "salad" leaves you with nothing to count.',
        },
      },
      {
        lab: {
          title: 'Reading Jordan’s food recall',
          at: 0,
          intro: 'Come over to the demonstration table. I have Jordan’s recall on a card, as she told it to us. Read it the way you would at work.',
          steps: [
            {
              do: 'Read the morning',
              see: 'Jordan: 7 AM coffee with milk. No breakfast. 10 AM a granola bar. 12:30 PM a salad with chicken and a diet soda. Practice is 4 to 6 PM.',
            },
            {
              do: 'Find the first gap',
              ask: 'Looking at the time before practice, what stands out?',
              replies: [
                'Very little carbohydrate in the hours before a hard practice',
                'She eats too much protein',
                'She drinks too much milk',
              ],
              right: 0,
              why: 'Coffee, a granola bar and a salad leave her low on carbohydrate. That fits fading in the last twenty minutes, though you would confirm it with more days.',
            },
            {
              do: 'Read the evening',
              see: 'After practice: nothing until 9:30 PM, when she eats a big plate of pasta with sauce and cheese. She says she is never hungry right after practice.',
            },
            {
              do: 'Decide what to do',
              ask: 'What should you do next, as the person doing her intake?',
              replies: [
                'Write her a strict meal plan tonight',
                'Collect a three-day log, then give her one or two simple changes',
                'Tell her coach she is unfit',
              ],
              right: 1,
              why: 'One day is a sample. Get a few days, then suggest small changes, such as a snack before practice and a recovery snack after. A strict plan on one recall overreaches.',
            },
          ],
          record: 'In your own words: write the two questions you would ask Jordan next.',
          after: 'You listened first and found a real pattern. That is the job.',
        },
      },
      { say: 'Now privacy. What an athlete tells you about food, health or weight is personal. Share it only with people who need it, such as the athletic trainer.' },
      { say: 'In the U.S., schools and clubs have rules about health information, and minors need a parent or guardian involved. Ask your supervisor what applies.' },
      {
        say: 'The result goes to the trainer, short and factual. This is a note you could send tonight, and it is what a supervisor expects.',
        board: {
          title: 'A note to the athletic trainer',
          lines: [
            'To: the trainer. Subject: Nutrition intake, J. (initials)',
            'What I did: 24-hour recall, a typical day confirmed',
            'What I found: little carbohydrate before 4 PM practice',
            'What I suggest: three-day log, a pre-practice snack',
            'Request: can you see her this week? Please advise.',
          ],
        },
      },
      {
        solve: {
          title: 'Protein from a food recall',
          prompt: 'Jordan weighs 60 kg. Her recall has protein as follows: milk 2 g, granola bar 3 g, chicken 31 g, salad 2 g, pasta and cheese 24 g. What is the total protein for the day, in grams?',
          answer: 62,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'Add all five amounts.',
            '2 + 3 + 31 + 2 + 24.',
          ],
          solution: '2 + 3 + 31 + 2 + 24 = 62 g. At 60 kg, that is roughly 1.0 g/kg, below the 1.2 to 2.0 range for an athlete, so it is worth a closer look.',
          after: 'You used the recall to find a number. The next step is to confirm it with more days.',
        },
      },
      {
        note: {
          prompt: 'Write the first five questions you would ask any new athlete. Put the most important one first.',
          example: 'What does a normal training day look like? What did you eat yesterday, with times?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, a different job: feeding a whole team on the road. Keep the habit from today, which is ask first and write it down.' },
    ],
    recap: [
      'An intake asks about sport, a typical day, allergies, food rules, supplements, illness, sleep and how the athlete feels.',
      'A 24-hour recall is one sample. Confirm a normal day, then use a three-day log, and remember that people under-report.',
      'Do not react to answers. Listen, find the pattern, then suggest one or two small changes.',
      'Keep health and food information private and tell the athletic trainer in a short, factual note.',
    ],
    words: [
      { term: 'intake', means: 'the first interview that learns an athlete’s sport, eating, health and goals' },
      { term: '24-hour recall', means: 'an interview that walks through everything eaten and drunk yesterday' },
      { term: 'food log', means: 'a record of what is eaten, written as it happens, often for three days' },
      { term: 'under-reporting', means: 'the common habit of reporting less food than was really eaten' },
      { term: 'athletic trainer', means: 'a licensed health professional who cares for athletes’ injuries and health' },
    ],
    homework: {
      deed: 'Run a 24-hour recall on a friend and write the result note',
      how: '1. Ask a friend who trains if you may interview them about their food for ten minutes, and promise to keep it private. 2. Walk through yesterday from the first drink, with times and amounts. 3. Ask if it was a normal day. 4. Write a short note: what you did, one pattern, one question. Give no advice. 5. Show them the note and delete it if they ask.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin205-10',
    title: 'Feeding a team on tournament weekend',
    minutes: 13,
    goals: [
      'Build a game-day food plan around gaps between matches',
      'Pack and serve food safely, and handle an allergy and a budget',
      'Send a one-page plan and shopping list to the team',
    ],
    steps: [
      {
        say: 'Welcome back. Today is team travel. The case: a youth soccer club has four matches over two days, two allergies and a small budget.',
        board: {
          title: 'KIN 205 · Lesson 10: A tournament weekend',
          lines: [
            'The case: 14 players, 4 matches, 2 days',
            'Plan around the gaps between matches',
            'Food safety, allergies and budget',
            'The result: a one-page plan and a shopping list',
          ],
        },
      },
      { say: 'You are the volunteer nutrition lead. A parent coordinator asks what to bring. Tournaments are where good plans meet cold coolers and hungry kids.' },
      { say: 'Start with the schedule, as always. List each match time, then draw the gaps between. The gap tells you what kind of food belongs there.' },
      {
        say: 'Here is the rule of thumb by gap. It uses what you already know: big meals need time, and short gaps need small, easy carbohydrate.',
        board: {
          title: 'Food by gap between matches',
          lines: [
            'Under 1 hour: fluid and a quick carb (banana, gel, sports drink)',
            '1–2 hours: a light snack (rice cakes, pretzels, toast and jam)',
            '3+ hours: a real meal, low in fat and fiber',
            'After the last match: refuel with carbs and protein',
            'Nothing new. Bring what they eat at home.',
          ],
        },
      },
      { say: 'Say the team plays at 9 and again at 2. For the 9 AM match, a breakfast two or three hours earlier. Right after it, fluids and a small snack.' },
      { say: 'By noon, the gap to the 2 PM match allows a real meal: turkey sandwiches, pasta salad or rice, fruit. Keep fat low and skip anything fried.' },
      {
        say: 'Now food safety. A cooler at a field is a warm place waiting to happen. Food that sits out too long can make a whole team sick.',
        board: {
          title: 'Food safety at the field',
          lines: [
            'Keep cold food at 40°F (4°C) or below. Ice packs, shut lid.',
            'Hot food stays at 140°F (60°C) or above',
            'Do not leave food out over 2 hours (1 hour above 90°F)',
            'Wash or sanitize hands. Use separate utensils.',
            'When in doubt, throw it out',
          ],
        },
      },
      { say: 'Allergies next. In the U.S., the big nine are peanut, tree nuts, milk, egg, wheat, soy, fish, shellfish and sesame. Reactions can be deadly.' },
      { say: 'Ask every family in writing about allergies and what the athlete’s own medical plan says. Their plan is theirs. You follow it and you never improvise.' },
      { say: 'For a peanut allergy, read every label, since cross-contact is possible. Keep it simple: whole fruit, plain rice cakes, foods labeled free of peanuts.' },
      {
        check: {
          ask: 'A snack bag is left on the sideline in the sun for three hours with turkey sandwiches in it. What should you do?',
          replies: [
            'Eat them, since they look fine',
            'Throw them out: too long above safe temperature',
            'Reheat them in the sun',
            'Give them only to the older players',
          ],
          right: 1,
          why: 'Cold food left out over two hours, or one hour in heat above 90°F, can grow harmful bacteria you cannot see or smell. When in doubt, throw it out.',
        },
      },
      {
        check: {
          ask: 'Two matches are 45 minutes apart. What should the team eat and drink between them?',
          replies: [
            'A full pasta meal, so they are not hungry',
            'Fluids and a quick, small carbohydrate, such as a banana or sports drink',
            'Nothing at all',
            'Cheeseburgers from the stand',
          ],
          right: 1,
          why: 'With under an hour, only fluid and easy carbohydrate fit. A full meal or a greasy burger would still be in the stomach at kickoff, and nothing leaves them short on fuel.',
        },
      },
      {
        lab: {
          title: 'A weekend timetable at the platforms',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele has the weekend schedule on the wall chart. Let us match food to the gaps, the way you would for the club.',
          steps: [
            {
              do: 'Read Saturday',
              see: 'Matches at 9 AM and 12:30 PM, with a 30 minute break between warm-up and kickoff. The team arrives at 8 AM. Lunch is not planned.',
            },
            {
              do: 'Pick the 10:30 snack',
              ask: 'The match ends at 10:30 and the next starts at 12:30. What fits best?',
              replies: [
                'Rice cakes, banana and a sports drink, then a light sandwich at 11:30',
                'Pizza and soda at once',
                'No food until after the last match',
              ],
              right: 0,
              why: 'A two hour gap allows a light carbohydrate snack now and a small sandwich by 11:30. Pizza at once would sit heavy, and skipping food leaves the afternoon match short on fuel.',
            },
            {
              do: 'Read the allergy list',
              see: 'Two families report allergies: one player has a peanut allergy and one is vegetarian. The coordinator suggests a peanut butter and jelly station.',
            },
            {
              do: 'Decide on the station',
              ask: 'What is the right answer on the peanut butter station?',
              replies: [
                'Fine, with a separate table',
                'Skip peanut butter for the whole team, and offer jam or turkey and cheese instead',
                'Ask the allergic player to stay away',
              ],
              right: 1,
              why: 'With a serious allergy, the safest team plan leaves peanut out entirely, so nobody is excluded and nothing can cross over. Vegetarian players still need protein options like cheese or hummus.',
            },
          ],
          record: 'In your own words: write the Saturday plan in four lines, with a time on each.',
          after: 'A timetable, an allergy check and a small menu. That is what a good plan looks like.',
        },
      },
      {
        say: 'Last, budget. Some of the best team food is the cheapest food in the store, and a plan that families cannot afford will not be followed.',
        board: {
          title: 'Cheap and good for a team',
          lines: [
            'Bananas, oranges, apples: fruit that travels',
            'Rice, pasta, bread, tortillas, oats: cheap carbohydrate',
            'Potatoes, beans, eggs, milk, cheese: protein and more',
            'Water in a jug beats bottles. Skip the single-serve gels.',
            'Ask a grocery store about a team discount',
          ],
        },
      },
      {
        solve: {
          title: 'Bananas for the team',
          prompt: 'Each of 14 players eats 2 bananas at the halftime break on Saturday, and the same again at the Sunday match. If bananas come only in bunches of 6, how many bunches should you buy for both days?',
          answer: 10,
          tolerance: 0,
          unit: 'bunches',
          hints: [
            'First count the bananas: 14 players × 2 bananas × 2 days.',
            'That is 56 bananas. Divide by 6 and round up to whole bunches.',
          ],
          solution: '14 × 2 × 2 = 56 bananas. 56 ÷ 6 = 9.3, so buy 10 bunches. A few extra covers the ones that bruise.',
          after: 'A coach who can do this arithmetic on the sideline is a coach the coordinator trusts.',
        },
      },
      {
        note: {
          prompt: 'Write a one-line food plan for each gap on a weekend you know, such as a tournament or a long day of games.',
          example: 'Gap under 1 hour: banana and sports drink. Gap of 3 hours: rice, chicken, fruit.',
        },
      },
      { pause: PAUSE },
      { say: 'Send the plan on a single page: schedule, foods by gap, shopping list and allergy note. A parent should be able to act on it in a minute.' },
    ],
    recap: [
      'Plan food by the gap between matches: quick carbohydrate for short gaps, a real meal for three hours or more.',
      'Keep cold food at 40°F or below, hot at 140°F or above, and throw out anything left out over two hours.',
      'Ask families about allergies in writing, follow each athlete’s own plan and keep the team menu simple and label-checked.',
      'Cheap carbohydrate such as bananas, rice and bread feeds a team on a budget. Send one page that a parent can act on.',
    ],
    words: [
      { term: 'gap', means: 'the time between one match or session and the next' },
      { term: 'cross-contact', means: 'allergen food touching other food, so a safe food is no longer safe' },
      { term: 'danger zone', means: 'food temperatures from 40°F to 140°F where bacteria grow fast' },
      { term: 'shopping list', means: 'a list of foods with amounts counted from the number of athletes' },
    ],
    homework: {
      deed: 'Write a one-page food plan for a team weekend and a shopping list',
      how: '1. Invent or borrow a real schedule: a tournament or a long day of games, with at least three matches. 2. Draw the gaps between them. 3. Pick a food for each gap from the board. 4. Add an allergy note and a safe-storage line. 5. Make a shopping list with quantities for 14 players and a rough price. Put it on one page in a document or spreadsheet.',
      link: 'https://www.foodsafety.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin205-11',
    title: 'Scope of practice and the handoff',
    minutes: 13,
    goals: [
      'Say what a coach or trainer may advise on nutrition, and what belongs to a dietitian or doctor',
      'Sort real requests into advise, refer or emergency',
      'Write a clear handoff note that a professional can use',
    ],
    steps: [
      {
        say: 'Welcome back. This lesson is about the line between helping and overstepping. Good staff know where it is, and they cross it only by handing off.',
        board: {
          title: 'KIN 205 · Lesson 11: Scope and the handoff',
          lines: [
            'Who can do what with nutrition',
            'Three bins: advise, refer, emergency',
            'The handoff note: SBAR',
            'A referral is part of the job, not a failure',
          ],
        },
      },
      { say: 'The case: an athlete asks you to put her on a diet to drop ten pounds before a weigh-in, and she mentions she has been dizzy and skipped her period.' },
      {
        say: 'Start with who does what. In the U.S., rules for who may give individual nutrition advice differ by state, so check yours.',
        board: {
          title: 'Who does what in sports nutrition',
          lines: [
            'Registered dietitian (RD/RDN): trained, credentialed, can treat',
            'Board certified specialist in sports dietetics: CSSD',
            'Athletic trainer: injuries and health care; refers for nutrition',
            'Coach or trainer: general guidance and habits',
            'Doctor: diagnosis and medical treatment',
          ],
        },
      },
      { say: 'A registered dietitian has a degree, supervised practice and a national exam. Many states license it. "Nutritionist" is often not a protected title.' },
      { say: 'So what can a coach do? Share general healthy-eating and fueling habits, like the ones in this class. Teach the plate. Help an athlete try a snack.' },
      { say: 'What belongs to a dietitian or doctor? Any medical condition: diabetes, celiac disease, kidney disease, an eating disorder or an allergy plan.' },
      { say: 'Weight-loss plans for an athlete belong there too, above all with warning signs. Dizziness and a missed period are warning signs, not diet questions.' },
      {
        say: 'Sort each request into one of three bins. This takes a few seconds once you practice, and it keeps you and the athlete safe.',
        board: {
          title: 'Three bins',
          lines: [
            'ADVISE: general fueling, hydration, snacks, label reading',
            'REFER: weight loss, medical issues, supplements, warning signs',
            'EMERGENCY: confusion with heat, chest pain, fainting, self-harm',
            'Emergency: 911 or 988 (U.S.) and the trainer. Do not wait.',
            'When unsure, refer.',
          ],
        },
      },
      {
        check: {
          ask: 'A swimmer asks which snack to eat before morning practice. Which bin is it?',
          replies: [
            'Emergency: call 911',
            'Refer: send her to a dietitian',
            'Advise: general fueling for a healthy athlete',
            'Never answer it',
          ],
          right: 2,
          why: 'A pre-practice snack for a healthy athlete is general fueling, which is squarely in a coach’s advice. If she had a medical condition or a restriction, the answer would change.',
        },
      },
      { say: 'A word on supplements. Many leagues and schools ban certain substances, and a coach who hands out a tub can end an athlete’s season. Never supply one.' },
      {
        check: {
          ask: 'A parent asks you to recommend a protein powder for her 13 year old. What is the right response?',
          replies: [
            'Name a brand you like',
            'Suggest food first, and refer her to the child’s doctor or a dietitian',
            'Hand over your own tub',
            'Tell her all powders are poison',
          ],
          right: 1,
          why: 'Young athletes need food first, and any supplement for a child is a medical decision for a doctor or dietitian. Recommending a brand or sharing a tub oversteps your role.',
        },
      },
      {
        lab: {
          title: 'Sorting the requests',
          at: 0,
          intro: 'Come over to the demonstration table. I have four request cards that real staff get. For each one, choose the right bin.',
          steps: [
            {
              do: 'Read card one',
              see: '"My doctor says I have celiac disease. Can you plan my meals for the season?"',
            },
            {
              do: 'Sort it',
              ask: 'Which bin does card one belong in?',
              replies: ['Advise', 'Refer to a dietitian and the doctor', 'Emergency'],
              right: 1,
              why: 'Celiac disease is a medical condition, so planning meals around it belongs to a dietitian working with the doctor. You can help with logistics, such as asking for gluten-free options.',
            },
            {
              do: 'Read card two',
              see: '"A guy at the gym says this tub will help me cut 10 pounds by Friday. I am wrestling at 140 pounds on Saturday."',
            },
            {
              do: 'Sort it',
              ask: 'What do you do with card two?',
              replies: [
                'Refer, and explain that fast weight cutting is dangerous and the trainer should know',
                'Advise a plan to cut water',
                'Tell her it is fine',
              ],
              right: 0,
              why: 'Fast cutting by dehydration is unsafe and a known danger in sports like wrestling. The right move is to stop it, tell the athletic trainer and arrange a dietitian.',
            },
          ],
          record: 'In your own words: write one request you might get and the bin you would put it in.',
          after: 'You used the three bins. When unsure, refer. Nobody gets in trouble for referring.',
        },
      },
      { say: 'Now the handoff. Hospitals and sports teams use a short script called SBAR: situation, background, assessment, recommendation. It is fast.' },
      {
        say: 'You are not diagnosing in an SBAR. The "assessment" is what you noticed and what worries you, and the "recommendation" is who you want to see her.',
        board: {
          title: 'SBAR handoff',
          lines: [
            'S, situation: who and what is going on right now',
            'B, background: the facts that led to it',
            'A, assessment: what you observed and what worries you',
            'R, recommendation: who should see them, and by when',
            'Facts only. No diagnosis. No guesses.',
          ],
        },
      },
      {
        code: {
          title: 'Write the SBAR note',
          kind: 'write',
          prompt: 'The athlete in our case is Maya, a wrestler. Write a short SBAR note to the athletic trainer, in 60 to 160 words. Use the four labels, S, B, A and R.',
          starter: 'Maya is probably anorexic and needs to see a doctor.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Has all four labels S, B, A and R', count: '(^|\\n)\\s*(S|B|A|R)\\b[:.)\\-–]', min: 4 },
            { name: 'Names what was observed, such as dizzy or skipped', uses: 'dizz|skipp|missed|weigh' },
            { name: 'Recommends a person (trainer, doctor or dietitian)', uses: 'trainer|doctor|dietitian' },
            { name: 'Does not diagnose', lacks: 'anorex|bulimi|disorder|diagnos' },
          ],
          hints: [
            'Start each paragraph with a label: S, B, A and R, then a colon.',
            'Give facts you saw or heard, such as dizziness and a missed period. Do not name a disease.',
          ],
          solution: 'S: Maya, a wrestler, asked me for a diet to drop ten pounds before a weigh-in on Saturday.\nB: Over two weeks she has skipped team meals and added extra runs. She told me she has been dizzy and has missed her period.\nA: I am worried about how little she is eating for her training. I am not qualified to say what is causing it.\nR: Please see her this week, and I recommend a doctor and a sports dietitian. Please advise how I can support her until then.',
          review: 'Look for the four labels, plain facts, no diagnosis, and a recommendation that names a trained person and a time.',
          after: 'Clear, factual and kind. A trainer can act on that in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a referral part of doing the job well, and not a failure?',
          look: ['trained', 'safe', 'limits', 'athlete'],
          model: 'Staff have limits on what they are trained and allowed to do. A referral gets the athlete to someone who can safely help, and that protects the athlete and the coach.',
        },
      },
      { pause: PAUSE },
      { say: 'If an athlete says they want to hurt themselves, stay with them and get help at once: the trainer, a trusted adult, or call or text 988 in the U.S.' },
    ],
    recap: [
      'Coaches give general fueling and habit guidance. Medical nutrition, weight-loss plans and eating-disorder care belong to dietitians and doctors.',
      'Sort a request into three bins: advise, refer or emergency. When unsure, refer.',
      'Write a handoff in SBAR: situation, background, assessment, recommendation. Facts only, no diagnosis.',
      'Rules for who may advise differ by state. A referral protects the athlete and you.',
    ],
    words: [
      { term: 'scope of practice', means: 'what a role is trained and legally allowed to do' },
      { term: 'registered dietitian', means: 'a credentialed nutrition expert (RD or RDN) with a degree, training and an exam' },
      { term: 'referral', means: 'sending someone to a person trained to help' },
      { term: 'SBAR', means: 'situation, background, assessment, recommendation: a short handoff format' },
      { term: 'CSSD', means: 'a board certified specialist in sports dietetics' },
    ],
    homework: {
      deed: 'Write one SBAR note from a made-up case and find your local referral options',
      how: '1. Invent an athlete with a warning sign (a skipped meal habit, dizziness, a supplement you are unsure about). 2. Write an SBAR note of 60 to 150 words with no diagnosis. 3. Find who handles nutrition referrals at your school or club, or look up registered dietitians near you with the “Find a Nutrition Expert” search on the Academy of Nutrition and Dietetics site. 4. Write the name and how to book. Use no real athlete’s name.',
      link: 'https://www.eatright.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin205-12',
    title: 'The team handout and the coach meeting',
    minutes: 13,
    goals: [
      'Use a team’s sweat data to set simple fluid advice for the group',
      'Design a one-page handout athletes will actually read',
      'Present findings and costs to a head coach in a short report',
    ],
    steps: [
      {
        say: 'Welcome back. Last lesson of the unit. The case: a head coach wants a one-page nutrition plan for the whole team before preseason starts.',
        board: {
          title: 'KIN 205 · Lesson 12: The handout and the meeting',
          lines: [
            'The case: a head coach asks for one page',
            'Gather data, then decide what matters',
            'Design: short, simple, grams and foods',
            'Report to the coach in plain words',
          ],
        },
      },
      { say: 'Coaches are busy. They do not want a lecture. They want to know what to tell 30 athletes, how much it costs, and what could go wrong.' },
      { say: 'So start with data you can get in a week. A short survey of the team, a sweat check at one hot practice and a look at the schedule go a long way.' },
      {
        say: 'Let us say you weighed five players at a hot preseason practice. Here is how you turn five numbers into group advice.',
        board: {
          title: 'A sweat check on five players, 1 hour',
          lines: [
            'A: 1.2 L/h   B: 1.8 L/h   C: 0.9 L/h',
            'D: 2.0 L/h   E: 1.5 L/h',
            'Range: 0.9 to 2.0 L/h. Average: 1.48 L/h',
            'Advice: bring a labelled bottle. Weigh in, learn your own.',
          ],
        },
      },
      { say: 'Notice the range. Player D sweats more than twice what C does. A single team rule, like "drink one bottle an hour", fits nobody well.' },
      { say: 'The honest advice is: here is how to measure yours, here is a range, and here are the danger signs. Tell each athlete to learn their own number.' },
      {
        say: 'Now the one page. Athletes read a page that is short, in plain words and has a few clear numbers. They do not read a paragraph.',
        board: {
          title: 'A handout athletes will read',
          lines: [
            'One page. Big title. Three or four sections.',
            'Grams and foods together ("60 g carbs: banana and toast")',
            'A picture or a plate drawing beats a paragraph',
            'Plain words, about 8th-grade reading level',
            'A contact: who to ask',
          ],
        },
      },
      { say: 'A good section pairs a number with food. "Eat 60 grams of carbohydrate first" means little. "A banana and two slices of toast" is something to buy.' },
      { say: 'Test it on one athlete before you print 30. Ask them to tell you what the page says. If they cannot, the page is too hard.' },
      {
        check: {
          ask: 'Which line belongs on a team handout?',
          replies: [
            'Consume 1.2 g/kg of protein postexercise within the anabolic window',
            'After practice: chocolate milk and a banana, or a sandwich',
            'Eat well and stay hydrated',
            'See the literature for guidance',
          ],
          right: 1,
          why: 'It names real foods an athlete can buy and eat. Jargon, or advice with no foods or numbers, rarely changes what anyone does.',
        },
      },
      {
        check: {
          ask: 'The head coach has ten minutes. How should you start the meeting?',
          replies: [
            'With the history of sports nutrition research',
            'With what you did, what you found and what you suggest',
            'With a list of every food on the handout',
            'With a request for more time',
          ],
          right: 1,
          why: 'A busy coach wants the result: what you did, what you found, what you suggest and what it costs. Background and detail can wait for questions.',
        },
      },
      {
        lab: {
          title: 'The team’s sweat numbers on the sled track',
          at: 2,
          intro: 'Come over to the sled track. Mele has the weigh-in sheet for the five players. Use it to write one honest line for the handout.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Before, after and fluid drunk give sweat rates of 1.2, 1.8, 0.9, 2.0 and 1.5 liters per hour. The practice was hot and one hour long.',
            },
            {
              do: 'Find the average',
              ask: 'What is the average sweat rate, to one decimal?',
              replies: ['1.2 L/h', '1.5 L/h', '2.0 L/h'],
              right: 1,
              why: 'Add them: 1.2 + 1.8 + 0.9 + 2.0 + 1.5 = 7.4 L. Divide by 5: 1.48, so about 1.5 L/h. The average hides the range, which is the more useful fact.',
            },
            {
              do: 'Check the range',
              see: 'Player D at 2.0 L/h lost 2.1% of her body weight and says she felt dizzy at the end. Player C at 0.9 L/h felt fine.',
            },
            {
              do: 'Write the handout line',
              ask: 'Which line best serves the team?',
              replies: [
                'Everyone drink one bottle an hour',
                'Sweat varies a lot: weigh before and after and learn your own number',
                'Drink as much as you can',
              ],
              right: 1,
              why: 'A one-size rule fails a heavy sweater like D and over-hydrates a light one like C. Teaching athletes to measure their own number serves both.',
            },
          ],
          record: 'In your own words: write the fluid section of the handout in two lines.',
          after: 'You turned data into one line an athlete can use. That is the whole trick.',
        },
      },
      { say: 'Now the meeting. Keep it to ten minutes. Say what you did, what you found, what you suggest and what it costs, in that order.' },
      {
        say: 'Write the summary first, so you say it clearly. This is the page you would hand the coach before the meeting.',
        board: {
          title: 'A report to the head coach',
          lines: [
            'What I did: team survey, sweat check, schedule review',
            'What I found: three or four plain facts with numbers',
            'What I suggest: three actions, in order',
            'Cost and time: what it takes, who does it',
            'Open questions: what I could not check',
          ],
        },
      },
      {
        code: {
          title: 'The summary for the head coach',
          kind: 'write',
          prompt: 'Write a short report in 70 to 150 words to Coach Rivera on the team sweat check, with findings, three suggestions in order and a cost.',
          starter: 'Coach, the team needs to drink more water.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Reports a number from the sweat check', uses: '\\d(\\.\\d)? ?(L|liter)' },
            { name: 'Gives suggestions in order (first, second, third)', uses: 'first[\\s\\S]*second[\\s\\S]*third', flags: 'i' },
            { name: 'Mentions cost or time', uses: 'cost|\\$|minutes|free', flags: 'i' },
            { name: 'Uses plain words, no "anabolic" or "postexercise"', lacks: 'anabolic|postexercise', flags: 'i' },
          ],
          hints: [
            'Report the range from the sweat check, for example 0.9 to 2.0 liters an hour.',
            'Write "First, second, third" for the three suggestions, then end with the cost or time.',
          ],
          solution: 'Coach Rivera, I weighed five players at the hot practice. Sweat ranged from 0.9 to 2.0 liters an hour, and one player lost over 2% of her weight and felt dizzy. First, every athlete brings a labelled bottle. Second, we teach each player to weigh in and out and learn her own number. Third, we post a one-page handout with snack ideas for before and after practice. The cost is about 20 dollars for printing, and the weigh-in takes ten minutes at one practice.',
          review: 'Look for a real number from the data, three suggestions in order, a cost and time, and plain words a coach can use.',
          after: 'Findings, three actions and a cost. A coach can say yes to that.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would put on a one-page team handout, with a food or number each.',
          example: 'Before: banana and toast. During: bottle every 15 minutes. After: milk and a sandwich.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit is yours: one project from start to finish, done in your own life. Think about what you want to fix in your own fueling.' },
    ],
    recap: [
      'Sweat rates vary widely, so team advice teaches each athlete to measure their own number instead of giving one rule.',
      'A handout is one page, plain words, with grams paired with real foods. Test it on one athlete first.',
      'A report to a coach says what you did, what you found, what you suggest and what it costs, in that order.',
      'Send the page before the meeting so the ten minutes goes to decisions.',
    ],
    words: [
      { term: 'handout', means: 'a one-page guide for athletes, in plain words with foods and numbers' },
      { term: 'range', means: 'the spread from lowest to highest, often more useful than the average' },
      { term: 'findings', means: 'the plain facts, with numbers, that your check turned up' },
      { term: 'reading level', means: 'how hard the words are to read; about 8th grade suits most handouts' },
    ],
    homework: {
      deed: 'Make a one-page handout and test it on one person',
      how: '1. Pick one topic from this class: pre-training food, recovery, hydration or supplements. 2. Write a one-page handout with a title, three sections, real foods with numbers and a contact line. 3. Print it or save it as a page. 4. Ask one friend to read it for a minute and tell you what it says. Fix anything they miss.',
      link: 'https://www.myplate.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin205-13',
    title: 'Your project: plan a one-week fueling test',
    minutes: 13,
    goals: [
      'Choose one question about your own fueling that a week of data can answer',
      'Set a baseline, one change and two or three simple measures',
      'Write the plan down, with a safety check, before you start',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one project, in your own life, and keep it. You will test a small change in how you fuel.',
        board: {
          title: 'KIN 205 · Lesson 13: Plan your fueling test',
          lines: [
            'The project: a one-week test of one change',
            'Plan it, run it, check it, show it',
            'Today: question, baseline, one change, measures',
            'Safety check first',
          ],
        },
      },
      { say: 'Think of what a sports dietitian does at a desk: ask a question, collect data, try one change, look at the result. You will do a small honest version.' },
      {
        say: 'First the safety check. This project is about fueling a workout you already do. It is not a diet, and it is not a weight-loss plan.',
        board: {
          title: 'Safety check before you start',
          lines: [
            'Fuel training you already do. Do not cut calories.',
            'No weight-loss goal. No new supplements.',
            'Medical condition, allergy or past eating problems?',
            'Then talk to your doctor or a dietitian first.',
            'Feeling dizzy or unwell: stop and ask for help.',
          ],
        },
      },
      { say: 'If food is a hard subject for you, or logging food makes you anxious, pick another project or talk to a professional first.' },
      { say: 'Second, pick one small question. "Does a banana an hour before my run help the last mile?" Or: "Does chocolate milk after lifting help next session?"' },
      { say: 'A bad question is "How do I get in the best shape?" It has too many parts and no way to tell if it worked. A good question has one change.' },
      {
        say: 'Here is a quick test of any question. If you cannot say what number would change, or which single thing you are changing, make the question smaller.',
        board: {
          title: 'Is my question testable?',
          lines: [
            'One change I can make the same way each time',
            'One workout I already do',
            'A number I can write down every day',
            'Doable in a week, with no risk to my health',
          ],
        },
      },
      {
        say: 'Third, a baseline. That means a few normal days before you change anything, so you have something to compare to. Three to five days is enough.',
        board: {
          title: 'The plan on one page',
          lines: [
            'Question: one change, one workout you already do',
            'Baseline: 3–5 normal days, logged, no changes',
            'Test: 5–7 days with the one change',
            'Measures: energy 1–5, stomach 1–5, one performance number',
            'Safety: nothing cut, nothing new, stop if unwell',
          ],
        },
      },
      { say: 'Fourth, measures. Pick two or three you can log in thirty seconds: energy from one to five, how your stomach felt, and one number from the workout.' },
      { say: 'That number can be minutes for the same route, reps at the same weight, or a score you give your last ten minutes. It has to be the same every time.' },
      {
        check: {
          ask: 'Which project question is best for a one-week test?',
          replies: [
            'How do I become a better athlete?',
            'Does eating a banana 60 minutes before my morning run change how my last mile feels?',
            'What is the perfect diet?',
            'Can I lose 10 pounds this month?',
          ],
          right: 1,
          why: 'It has one change, one workout and a clear measure. The first and third are too broad to test, and a weight-loss goal is outside this project.',
        },
      },
      {
        check: {
          ask: 'Why do you log a baseline of normal days before the change?',
          replies: [
            'To make the log longer',
            'So you have something to compare the test days against',
            'To prove the change works',
            'Because coaches require it',
          ],
          right: 1,
          why: 'Without a baseline you cannot say whether the test days were better, worse or the same. It is the starting line the change is measured against.',
        },
      },
      { say: 'Use the targets from lesson five. Write your hard-day and rest-day carbohydrate and protein in grams on the plan. They are a guide, not a rule.' },
      {
        solve: {
          title: 'Your baseline, averaged',
          prompt: 'Over five baseline days your energy ratings (1 to 5) were 3, 2, 3, 2, 3. What is the average?',
          answer: 2.6,
          tolerance: 0.05,
          hints: [
            'Add the five ratings.',
            'The total is 13. Divide by 5.',
          ],
          solution: '3 + 2 + 3 + 2 + 3 = 13. 13 ÷ 5 = 2.6. That average is what your test week has to beat, or at least match.',
          after: 'That is your baseline. Next week you will compare against it.',
        },
      },
      {
        code: {
          title: 'Write your test plan',
          kind: 'write',
          prompt: 'Write your test plan in 40 to 110 words: the one change, the workout, how long the baseline is and what you will measure.',
          starter: 'I will eat better and see what happens.',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Mentions a baseline', uses: 'baseline', flags: 'i' },
            { name: 'Names one change (starts with "one change" or "the change")', uses: 'one change|the change|change is', flags: 'i' },
            { name: 'Names a measure (energy, stomach, pace, reps or sleep)', uses: 'energy|stomach|pace|reps|sleep', flags: 'i' },
            { name: 'No weight-loss or cutting goal', lacks: 'lose weight|cut weight|diet|fewer calories', flags: 'i' },
          ],
          hints: [
            'Start with "My question is…" and name the one change and the workout.',
            'Say how many baseline days you will log first, then list your measures: energy, stomach and one performance number.',
          ],
          solution: 'My question is whether a banana an hour before my morning run helps the last mile. The one change is the banana, on five test days. First I will log a five-day baseline with no changes. Each day I will rate my energy and stomach from one to five and write my pace for the same three-mile route. I am not changing anything else, and I will stop if I feel unwell.',
          review: 'Look for one clear change, a baseline, concrete measures and a safe plan with no cutting or weight goal.',
          after: 'That is a real, testable plan with one change. Now the hard part is simply doing it honestly.',
        },
      },
      {
        note: {
          prompt: 'Write the one change you will test and the three measures you will log each day.',
          example: 'Change: chocolate milk after lifting. Measures: energy, soreness, bar speed on set one.',
        },
      },
      { pause: PAUSE },
      { say: 'For homework you plan it in real life and begin the baseline. Keep the plan page. You will use it in every lesson of this unit.' },
    ],
    recap: [
      'The project is a one-week test of one fueling change for a workout you already do. It is not a diet or a weight-loss plan.',
      'Do the safety check first. With a medical condition, allergy or a hard history with food, talk to a doctor or dietitian first.',
      'A good plan has one question, a baseline of 3 to 5 normal days, a test of 5 to 7 days and two or three simple measures.',
      'Write the plan down before you start, and use your own targets from lesson five as a guide.',
    ],
    words: [
      { term: 'baseline', means: 'a few normal days logged before any change, to compare against' },
      { term: 'measure', means: 'a number you can write down the same way every day' },
      { term: 'variable', means: 'the one thing you change in a test' },
      { term: 'hypothesis', means: 'your guess about what the change will do, written before you test it' },
    ],
    homework: {
      deed: 'Write your one-page test plan and log the first baseline day',
      how: '1. Do the safety check on the board, honestly. 2. Pick one question with one change and a workout you already do. 3. Write the one-page plan: question, baseline days, test days, measures and your targets from lesson five. 4. Make a log in a notebook or spreadsheet with a row a day and columns for food, time, energy, stomach and your workout number. 5. Log today as baseline day one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin205-14',
    title: 'Your project: run the test and keep the log',
    minutes: 13,
    goals: [
      'Keep a daily log in thirty seconds that you will really keep up',
      'Make the one change cleanly, and handle a day that goes wrong',
      'Spot gaps and errors in a week of logs',
    ],
    steps: [
      {
        say: 'Welcome back. Your plan is on a page and your baseline has begun. Today is about doing the work: the log, the change and the days that go wrong.',
        board: {
          title: 'KIN 205 · Lesson 14: Run it and log it',
          lines: [
            'A log you will keep, in thirty seconds',
            'Make the one change, only that change',
            'When a day goes wrong, log it anyway',
            'Read your own week for gaps',
          ],
        },
      },
      { say: 'A log has one job: to tell the truth later. A fancy log you drop on day three tells you nothing. A scrappy log you keep for a week is gold.' },
      {
        say: 'Keep it short enough to do right after the workout. Here is a layout that takes thirty seconds with a pen, a note app or a spreadsheet.',
        board: {
          title: 'One row a day',
          lines: [
            'Date, and baseline or test',
            'What I ate and drank before, during, after, with times',
            'Energy 1–5. Stomach 1–5. Sleep last night in hours.',
            'Workout number: pace, reps or a score, the same each time',
            'Notes: anything odd (sick, late, poor sleep)',
          ],
        },
      },
      { say: 'Write it as you go. Memory edits the story. By the evening you will remember the banana and forget the second coffee.' },
      {
        say: 'Now the change itself. Do it the same way each test day: same food, same time before, same amount. A change that moves around is not a change.',
        board: {
          title: 'Making the change cleanly',
          lines: [
            'Same food, same amount, same time before',
            'Everything else as close to normal as you can',
            'Write it down the minute you do it',
            'Log a missed day, and do not make it up',
          ],
        },
      },
      { say: 'And change only that one thing. If you also start a new supplement, sleep earlier and change your route, you will never know which one did what.' },
      { say: 'Rate honestly, and rate the same way each day. A "3" on Monday should mean what a "3" means on Friday. Write what each number means at the top.' },
      { say: 'Your baseline is your normal. Keep eating and sleeping the way you did then. A test week is not the week to start being perfect.' },
      { say: 'Some days will go wrong. You oversleep, skip the banana, get sick or have a bad workout. Log it, mark it, and carry on. Do not erase it.' },
      {
        check: {
          ask: 'On test day three you forget the banana and run anyway. What should you do with that day?',
          replies: [
            'Delete the row, since it spoils the data',
            'Log it as a day without the change and note why',
            'Count it as a test day anyway',
            'Stop the whole project',
          ],
          right: 1,
          why: 'An honest row marked "no banana" is still useful data. Deleting it hides the truth, and counting it as a test day would mix the two conditions.',
        },
      },
      {
        say: 'Before you rate a week, know the usual ways a log goes wrong. Most of them are about habit, not about food, and all of them are fixable.',
        board: {
          title: 'How a log goes wrong',
          lines: [
            'Written from memory at the end of the day',
            'Ratings that drift (a "3" means different things)',
            'A second change sneaks in',
            'Missing days that nobody marked',
            'A log so fancy that you quit',
          ],
        },
      },
      { say: 'Watch your body too. This is a comfort test, not a limit test. If you feel dizzy or sick, stop and rest, and see a professional if it continues.' },
      {
        check: {
          ask: 'You are about to start your test days. Which extra change is okay to make the same week?',
          replies: [
            'A new supplement, to help the test',
            'Sleeping an hour earlier than usual',
            'None, since the plan is one change only',
            'A new training route',
          ],
          right: 2,
          why: 'Any extra change makes it impossible to tell what caused the result. The only change is the one in your plan, and everything else stays as close to normal as possible.',
        },
      },
      {
        lab: {
          title: 'A week of logs at the demonstration table',
          at: 0,
          intro: 'Come over to the demonstration table. I have a week from another student’s log. Read it like a coach and tell me what you would fix.',
          steps: [
            {
              do: 'Read the baseline days',
              see: 'Days 1 to 3, no change: energy 3, 2, 3. A note on day two says "late night, poor sleep". Pace was 9:40 per mile each day.',
            },
            {
              do: 'Read the test days',
              see: 'Days 4 to 7, banana added: energy 4, 4, 3, 4. But day four’s note says "also started creatine and slept 9 hours", and pace was 9:20, 9:15, 9:30 and 9:10.',
            },
            {
              do: 'Find the flaw',
              ask: 'What is the biggest problem with how this test was run?',
              replies: [
                'Three things changed at once, so the banana cannot get the credit',
                'The log is too short to keep',
                'The pace was recorded in minutes',
              ],
              right: 0,
              why: 'Creatine and extra sleep started the same day as the banana. Better results may be from any of them. The fix is to change only one thing per test.',
            },
            {
              do: 'Decide what to do with the week',
              ask: 'What is the best next step for the student?',
              replies: [
                'Claim the banana works and write it up',
                'Say the week is unclear, and repeat it changing only the banana',
                'Throw out the log and quit',
              ],
              right: 1,
              why: 'An honest "unclear, so I will repeat it" is good science. Claiming the banana worked from a messy test would be a guess dressed as a result.',
            },
          ],
          record: 'In your own words: how will you keep your own test clean this week?',
          after: 'You found a real flaw in a real log. Now you will not make it yourself.',
        },
      },
      {
        solve: {
          title: 'The week’s average carbohydrate',
          prompt: 'Your logged carbohydrate over seven days was 380, 420, 300, 410, 390, 440 and 350 grams. What is the daily average to one decimal?',
          answer: 384.3,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'Add all seven days.',
            'The total is 2,690. Divide by 7.',
          ],
          solution: '380 + 420 + 300 + 410 + 390 + 440 + 350 = 2,690. 2,690 ÷ 7 = 384.3 g a day. Compare that with your target from lesson five.',
          after: 'Averages smooth out a messy week. You will use the same arithmetic on your own log next lesson.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why change only one thing during a test, and why log a bad day instead of deleting it?',
          look: ['one', 'cause', 'honest', 'data'],
          model: 'If you change several things you cannot tell which caused the result, so change one. A bad day is still data, and deleting it makes the test untrue.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep going until your test days are done. Next lesson you will read your own numbers, and decide what to keep, change or drop.' },
    ],
    recap: [
      'A log you keep beats a fancy log you drop. Write one row a day, as you go, with food, times, ratings and one workout number.',
      'Make the change the same way each test day, and change only one thing so you know what caused the result.',
      'A day that goes wrong stays in the log, marked. An honest row is data, and deleting it makes the test untrue.',
      'Stop and rest if you feel unwell. This is a food-and-comfort test, not a limit test.',
    ],
    words: [
      { term: 'log', means: 'a daily written record, kept as you go, of food, ratings and the workout' },
      { term: 'confound', means: 'a second change that makes it impossible to tell what caused a result' },
      { term: 'control', means: 'keeping everything else the same so one change can be judged' },
      { term: 'data', means: 'the numbers and notes you collect' },
    ],
    homework: {
      deed: 'Finish the baseline and start the test days, logging each day',
      how: '1. Finish your baseline days with no changes. 2. On the first test day, make the one change the same way each time. 3. After each workout, log one row in thirty seconds: food and times, energy, stomach, sleep, workout number, notes. 4. Mark any day the change did not happen. 5. Stop and rest if you feel unwell. Keep logging for the days in your plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin205-15',
    title: 'Your project: check the results and improve',
    minutes: 14,
    goals: [
      'Compare test days with baseline days using simple averages',
      'Say honestly what a small test can and cannot show',
      'Decide to keep, change or drop the change, and plan a second round',
    ],
    steps: [
      {
        say: 'Welcome back. You have a week of numbers. Today you read them honestly, which is hard, because everyone wants the change to have worked.',
        board: {
          title: 'KIN 205 · Lesson 15: Check and improve',
          lines: [
            'Average the baseline and the test days',
            'What can a small test show, and not show?',
            'Keep, change or drop',
            'Plan one improved second round',
          ],
        },
      },
      { say: 'Step one is simple arithmetic. Add the baseline energy ratings and divide, then do the same for the test days. Put the averages side by side.' },
      {
        say: 'Look at every measure the same way. Energy, stomach and your workout number each get a baseline average, a test average and a difference.',
        board: {
          title: 'Reading your numbers',
          lines: [
            'Baseline average, test average, difference',
            'Energy: 2.6 → 3.8, up 1.2 points of 5',
            'Pace: 9:40 → 9:30 per mile, 10 seconds faster',
            'Stomach: 4.0 → 4.0, no change',
            'Notes: what else was different those days?',
          ],
        },
      },
      { say: 'Put the numbers in a small table: one row per measure, with columns for baseline, test and difference. A table makes the pattern obvious at a glance.' },
      { say: 'Now be honest about size. A 1.2 point rise on a five point scale looks big. Ten seconds in pace could be a good day. Small tests are noisy.' },
      { say: 'Noise is whatever moves your numbers that is not your change: sleep, weather, stress, a hard day before, even how you felt about the test.' },
      { say: 'That is also why you looked at your notes. If the test days were also cooler and you slept more, the banana gets less of the credit.' },
      {
        say: 'Here is the honest summary of a test like this. It tells you what is worth trying again. It does not prove the change works for anyone else.',
        board: {
          title: 'What a one-person, one-week test shows',
          lines: [
            'It can show a pattern worth testing again',
            'It can show a problem, such as a heavy stomach',
            'It cannot prove cause, or work for other people',
            'More days and a repeat make it more trustworthy',
            'Say "suggests", not "proves"',
          ],
        },
      },
      {
        check: {
          ask: 'Your test average for energy is 0.2 higher than baseline, and your sleep was better on test days. What is a fair conclusion?',
          replies: [
            'The change clearly works',
            'The difference is small and could be from sleep, so repeat the test',
            'The change makes things worse',
            'Tell the team to start doing it',
          ],
          right: 1,
          why: 'A 0.2 point gap is small, and better sleep is another possible reason. The honest answer is that the test is unclear, so repeat it with sleep kept steady.',
        },
      },
      {
        say: 'Before the decision, run this checklist. It takes a minute and keeps you honest, even when the numbers look exciting.',
        board: {
          title: 'Check before you conclude',
          lines: [
            'Did I make only the one change?',
            'Enough days (3–5 baseline, 5–7 test)?',
            'What else was different on the test days?',
            'Is the gap big enough to matter?',
            'Did I feel good, not just score well?',
          ],
        },
      },
      { say: 'Now decide. There are three choices: keep the change, tweak it and test again, or drop it. All three are good answers if the data backs them.' },
      { say: 'A stomach problem is a reason to change or drop it, even if energy rose. A nice number does not excuse feeling sick. Comfort is part of the result.' },
      {
        check: {
          ask: 'Test days averaged 4.0 for energy, but your stomach rated 2 instead of 4 and you felt sick. What is the sensible decision?',
          replies: [
            'Keep it, because energy is higher',
            'Change or drop it, because feeling sick matters as much as the energy score',
            'Double the amount to fix it',
            'Ignore the stomach rating',
          ],
          right: 1,
          why: 'Comfort is part of the result. A score gain that comes with a sick stomach is not a win, so change the amount or timing, or drop it, and test again.',
        },
      },
      {
        solve: {
          title: 'The difference in energy',
          prompt: 'Baseline energy ratings were 3, 2, 3, 2, 3. Test ratings were 4, 4, 3, 4, 4. How much higher is the test average than the baseline average? Give the difference in points.',
          answer: 1.2,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Baseline average: 13 ÷ 5 = 2.6. Test total is 4 + 4 + 3 + 4 + 4 = 19, so the average is 3.8.',
            'Subtract: 3.8 − 2.6.',
          ],
          solution: 'Baseline: (3+2+3+2+3) ÷ 5 = 2.6. Test: (4+4+3+4+4) ÷ 5 = 3.8. The difference is 3.8 − 2.6 = 1.2 points on a five point scale.',
          after: 'That is a real pattern worth another look. Now check the notes for what else changed.',
        },
      },
      {
        lab: {
          title: 'Reading a result on the sled track',
          at: 2,
          intro: 'Come over to the sled track. Mele has put a student’s results on the board, with her notes. Tell me what you would say about them.',
          steps: [
            {
              do: 'Read her averages',
              see: 'Baseline pace for a 3 mile route was 27:30. Test week pace was 27:00. Energy rose from 2.8 to 3.4. Stomach stayed at 4.',
            },
            {
              do: 'Judge the size',
              ask: 'How much faster was she, and how should that be described?',
              replies: [
                '30 seconds faster, a small gain that suggests more testing',
                '3 minutes faster, a proven result',
                '30 seconds slower, a failure',
              ],
              right: 0,
              why: '27:30 − 27:00 = 30 seconds, about 1.8%. That is a small, possible gain, not proof. A good phrase is "suggests it helped, so repeat it".',
            },
            {
              do: 'Read her notes',
              see: 'Notes say test week was cooler by about 10 degrees, and she slept 30 minutes more a night.',
            },
            {
              do: 'Plan round two',
              ask: 'What is the best improvement for a second week?',
              replies: [
                'Repeat the banana with the same sleep and similar weather, and see if the gain holds',
                'Add two more changes so the gain is larger',
                'Stop, since the weather explains everything',
              ],
              right: 0,
              why: 'Repeat the same single change and control what you can, such as sleep. If the gain holds, it is more believable, and weather can be noted. Adding changes makes it unreadable.',
            },
          ],
          record: 'In your own words: write one honest sentence about what your own result suggests.',
          after: 'You said what the data suggests and what you would do next. That is how a scientist talks.',
        },
      },
      {
        note: {
          prompt: 'Write your own result in three lines: the baseline average, the test average and what else was different.',
          example: 'Energy 2.6 to 3.8. Pace 10 s faster. Test days were cooler and I slept longer.',
        },
      },
      { pause: PAUSE },
      { say: 'For homework, work out your own averages, decide keep, change or drop, and write a plan for one second round, even a short one.' },
    ],
    recap: [
      'Average each measure for baseline and test days, then look at the difference, and read your notes for what else changed.',
      'A small, one-person test shows a pattern worth repeating. It does not prove cause or work for other people.',
      'Say "suggests", not "proves". Comfort matters: a stomach problem can outweigh a nice number.',
      'Decide keep, change or drop, and plan a second round that repeats one change and controls what you can.',
    ],
    words: [
      { term: 'average', means: 'the total of the numbers divided by how many there are' },
      { term: 'noise', means: 'random changes in your numbers that have nothing to do with the change' },
      { term: 'suggests', means: 'the honest word for a small, unproven pattern' },
      { term: 'replication', means: 'repeating a test to see whether a result holds' },
    ],
    homework: {
      deed: 'Work out your averages and plan a second round',
      how: '1. Add each measure for the baseline days and divide, then do the same for the test days. 2. Write the difference for energy, stomach and your workout number. 3. Read your notes and list what else was different. 4. Write one honest sentence about what the result suggests. 5. Choose keep, change or drop, and write a plan for a second round with one change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin205-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Put the project on one page with the plan, the results and what it suggests',
      'Describe it honestly on a résumé and in an interview',
      'Name your next steps toward a career in sports nutrition',
    ],
    steps: [
      {
        say: 'Welcome back, and congratulations. You ran a real test on yourself. Today you finish it, put it on a page and learn to say it so people believe you.',
        board: {
          title: 'KIN 205 · Lesson 16: Finish it and show it',
          lines: [
            'One page: plan, results, what it suggests',
            'A résumé line, with a number',
            'A short answer for an interview',
            'Next steps toward the work',
          ],
        },
      },
      { say: 'A project nobody sees is only practice. A page you can hand over, or point to, turns it into evidence that you can do the work.' },
      {
        say: 'The page has five parts. Keep it to one side. Someone should understand your project in a minute without asking you anything.',
        board: {
          title: 'The one-page project summary',
          lines: [
            'Question: the one change and the workout',
            'Method: baseline days, test days, measures',
            'Results: the averages, with a small table',
            'What it suggests, and what it cannot show',
            'Next step: your second round',
          ],
        },
      },
      { say: 'Include a small table: baseline average, test average and difference for each measure. Numbers beat adjectives, and a table is faster to read.' },
      { say: 'Keep the log, too. It is your proof. You do not have to share it, because it is personal, but keep it, and a clean summary can stand without it.' },
      { say: 'Be careful about credentials. You are a student who ran a test on yourself, not a dietitian, and your page must never read like medical advice.' },
      {
        say: 'Now the résumé. A good line has an action, what you did, a number and a result. Here are two versions of the same project, one weak and one strong.',
        board: {
          title: 'A résumé line, weak and strong',
          lines: [
            'Weak: Know a lot about sports nutrition.',
            'Strong: Designed and ran a 2-week fueling test on myself;',
            'logged 12 days of food and energy; found energy up 1.2 of 5',
            'with one change; wrote a one-page summary of the results.',
            'Honest, specific, with numbers.',
          ],
        },
      },
      { say: 'Notice what the strong line leaves out: "expert", "certified" and "proved". It says what you did and found. Employers trust that.' },
      {
        check: {
          ask: 'Which résumé line is the most honest and the most useful?',
          replies: [
            'Sports nutrition expert with proven results',
            'Designed and ran a 2-week fueling test; logged 12 days; summarized results in one page',
            'Helped athletes lose weight fast',
            'Certified in nutrition',
          ],
          right: 1,
          why: 'It says what you did, how long and the result you produced. Words like "expert", "proven" and "certified" are claims you cannot back up from a self-test.',
        },
      },
      {
        check: {
          ask: 'Your results are small and from one person. Which sentence in your summary is the honest one?',
          replies: [
            'This proves the banana works',
            'This suggests the banana may help, and I would repeat it before trusting it',
            'Everyone should eat a banana before running',
            'The result is meaningless, so I did not write it down',
          ],
          right: 1,
          why: 'Small, single-person tests suggest and never prove. Saying so shows you understand the limits, which is exactly what a reader trusts.',
        },
      },
      { say: 'In an interview, you may be asked about a project. A simple pattern works: the situation, what you did, what you found and what you learned.' },
      {
        say: 'Say it in about a minute, in plain words. This is the same project, told as an answer. Practice it aloud once before you need it.',
        board: {
          title: 'An interview answer in four beats',
          lines: [
            'Situation: I wanted to know if a pre-run snack helped.',
            'Action: I logged 5 baseline days, then 7 test days.',
            'Result: Energy rose 1.2 of 5; pace barely changed.',
            'Learning: a small test suggests, so I would repeat it.',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and your answer',
          kind: 'write',
          prompt: 'Write one résumé line and a short interview answer about your project, in 50 to 140 words together. Use real numbers from your log.',
          starter: 'Nutrition expert who knows everything about sports diets.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'Uses at least one number', uses: '\\d' },
            { name: 'Says what you did (tested, logged or measured)', uses: 'tested|logged|measured|ran', flags: 'i' },
            { name: 'Says what you learned', uses: 'learn|suggest|found', flags: 'i' },
            { name: 'No false credentials or "proved"', lacks: 'expert|certified|licensed|registered dietitian|proved|proven', flags: 'i' },
          ],
          hints: [
            'Start with a verb: "Designed and ran" or "Tested and logged", then add how many days.',
            'End with what you learned, using a word like "suggests" or "found", and avoid words like expert or proven.',
          ],
          solution: 'Résumé: Designed and ran a two-week fueling test on myself, logged 12 days of food, energy and pace, and summarized the results on one page. Interview: I wanted to know whether a banana before my run helped. I logged five baseline days and seven test days. My energy rating rose 1.2 points out of 5, but pace barely changed. I learned that a small test only suggests an answer, so I would repeat it.',
          review: 'Look for a verb-led line with numbers, a four-beat answer, honest wording, and nothing that claims a credential or proof.',
          after: 'Honest, specific and short. That is a project people believe.',
        },
      },
      { say: 'Where does this lead? If you want this work for a living, the main road is to become a registered dietitian, and a graduate degree is now required.' },
      {
        say: 'Here are the usual paths. They differ by state and by the kind of work, so check the requirements where you live and for the job you want.',
        board: {
          title: 'Next steps toward sports nutrition',
          lines: [
            'Registered dietitian: degree, supervised practice, exam',
            'Then CSSD: board certified specialist in sports dietetics',
            'Related: athletic training, strength coaching, kinesiology',
            'Here: SC 301 and KIN 301 go further',
            'Start now: intern, volunteer or shadow a dietitian',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project teach you about nutrition, and about how to run a fair test?',
          look: ['one change', 'baseline', 'log', 'suggests'],
          model: 'I learned that changing one thing at a time and logging honestly lets me compare against a baseline. A small test only suggests an answer, and I should repeat it before trusting it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You can set targets, plan a day, handle heat, judge a claim, spot a warning sign and run a fair test. Ask for help when it counts.' },
    ],
    recap: [
      'Finish on one page: the question, the method, a small table of results, what it suggests and your next round.',
      'Put the project on a résumé with an action, what you did, a number and a result, and no claims of expertise or proof.',
      'In an interview, tell it in four beats: situation, action, result and what you learned.',
      'The usual road to the work is the registered dietitian, with a degree, supervised practice and an exam, then optional specialties.',
    ],
    words: [
      { term: 'portfolio', means: 'a small set of your finished work that you can show someone' },
      { term: 'résumé line', means: 'one bullet that says what you did, with a number and a result' },
      { term: 'credential', means: 'a certificate or license that shows you are trained, such as RD' },
      { term: 'registered dietitian', means: 'a credentialed nutrition professional (RD or RDN)' },
    ],
    homework: {
      deed: 'Write your one-page summary, a résumé line and your interview answer',
      how: '1. Build the one-page summary: question, method, a small results table, what it suggests and your second-round plan. 2. Write one honest résumé line with a number. 3. Write your four-beat interview answer and say it aloud once, timing it. 4. Save all three together in one folder or document. 5. If you can, show it to one person, such as a coach or a teacher, and ask what is unclear.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A protein bar has 20 g carbohydrate, 15 g protein and 10 g fat. About how many calories does it hold?',
    replies: ['45', '230', '350', '530'],
    right: 1,
    why: 'Carbohydrate 20 × 4 = 80, protein 15 × 4 = 60, fat 10 × 9 = 90. The sum is 230 kcal. Adding grams gives 45, which is not energy.',
  },
  {
    ask: 'A 75 kg athlete trains about 1 hour a day at moderate effort (5 to 7 g/kg). What is a fair daily carbohydrate range?',
    replies: ['75 to 150 g', '225 to 300 g', '375 to 525 g', '750 to 900 g'],
    right: 2,
    why: '75 × 5 = 375 g and 75 × 7 = 525 g. The first range is far too low, and the last is much more than any moderate day needs.',
  },
  {
    ask: 'Which spread of protein best suits an athlete who wants about 120 g in a day?',
    replies: ['About 30 g at each of four meals', 'All 120 g at dinner', '10 g at each of 12 snacks', '60 g at breakfast and 60 g at bed'],
    right: 0,
    why: 'Steady doses of about 0.25 to 0.3 g/kg (20 to 40 g) several times a day fit muscle repair best. One huge dose, or tiny snacks, work less well.',
  },
  {
    ask: 'Which meal is best two hours before a hard session?',
    replies: ['Cheeseburger and fries', 'Large bowl of bean chili', 'Water only', 'Rice, banana and a little chicken'],
    right: 3,
    why: 'Carbohydrate with little fat and fiber digests quickly and tops up glycogen. Burgers and beans sit heavy, and nothing leaves the tank low.',
  },
  {
    ask: 'A cyclist plans a 3-hour ride. About how much carbohydrate per hour fits the guidance?',
    replies: ['None, water is enough', '30 to 60 g, up to 90 g for very long rides', '5 g', '200 g'],
    right: 1,
    why: 'For rides past 1 to 2.5 hours, the guidance is 30 to 60 g an hour, and up to 90 g in the longest, with more than one sugar. Water alone is for short efforts.',
  },
  {
    ask: 'A 65.0 kg player weighs 64.0 kg after an hour of practice. She drank 0.5 L and did not use the bathroom. What is her sweat rate?',
    replies: ['0.5 L per hour', '1.0 L per hour', '64 L per hour', '1.5 L per hour'],
    right: 3,
    why: 'She lost 1.0 kg, about 1.0 L, and drank 0.5 L. Sweat = 1.0 + 0.5 = 1.5 L in one hour, so 1.5 L per hour.',
  },
  {
    ask: 'After a heavy session, an athlete lost 1.0 kg of weight. About how much should she drink to restore it?',
    replies: ['1.25 to 1.5 L', '0.5 L', '1.0 L', '4 L'],
    right: 0,
    why: 'Some of what you drink leaves as urine, so the target is about 125 to 150% of the loss: 1.25 to 1.5 L per kilogram lost.',
  },
  {
    ask: 'A runner in heat is confused and stumbling, with a very hot body. What is the first response?',
    replies: ['Offer water and rest in the shade', 'Give salt tablets and walk', 'Cool him fast in cold water and call 911', 'Send him home to sleep it off'],
    right: 2,
    why: 'This is suspected heat stroke. Rapid cooling, such as cold water immersion, and an emergency call come first. Delay raises the risk of lasting harm.',
  },
  {
    ask: 'Which statement about supplements is best supported?',
    replies: ['The FDA tests each supplement for safety before sale', 'A "proprietary blend" is proof of a strong formula', 'A big claim on the front means studies have confirmed it', 'A third-party testing seal shows the lot was screened for banned substances'],
    right: 3,
    why: 'Third-party seals check purity and banned substances only. In the U.S. the FDA does not approve supplements before sale, and front-label claims are not proof.',
  },
  {
    ask: 'A swimmer has 48 kg of fat-free mass, eats 1,900 kcal and burns 700 kcal in training. What does this show?',
    replies: ['EA of 25 kcal/kg: low, so refer her', 'EA of 40 kcal/kg: fine', 'EA of 25 kcal/kg: normal for swimmers', 'No measure is possible without a weigh-in'],
    right: 0,
    why: 'EA = (1,900 − 700) ÷ 48 = 25 kcal per kg. That is below about 30, so it is low and worth a referral to a dietitian and the team doctor.',
  },
  {
    ask: 'A 176 lb athlete wants 1.6 g/kg of protein a day. What is the target?',
    replies: ['About 128 g', 'About 282 g', 'About 50 g', 'About 80 g'],
    right: 0,
    why: '176 ÷ 2.2 = 80 kg, and 80 × 1.6 = 128 g. 282 g comes from using pounds as kilograms, a common error that makes the target 2.2 times too big.',
  },
  {
    ask: 'A 70 kg runner sweats 1.4 L an hour on a 2-hour run and allows a 2% loss (1.4 kg). About how much should she drink over the run?',
    replies: ['About 0.7 L', 'About 2.8 L', 'About 1.4 L', 'About 4.2 L'],
    right: 2,
    why: 'Sweat in 2 hours = 1.4 × 2 = 2.8 L. She can afford to lose 1.4 L, so she drinks 2.8 − 1.4 = 1.4 L, or 0.7 L an hour. Drinking all 2.8 L would be hard on the stomach.',
  },
  {
    ask: 'Which sweat test gives the most trustworthy result?',
    replies: [
      'A weigh-in in a soaked shirt after a bathroom stop',
      'Dry minimal clothing, every drink counted and no bathroom stop',
      'A guess of how much was drunk from the bottle size',
      'One test in a cool gym used for all seasons',
    ],
    right: 1,
    why: 'A clean test counts every drink and bathroom stop, uses dry minimal clothing and is repeated in other weather. Each of the other tests adds an error that is hard to see afterward.',
  },
  {
    ask: 'An 80 kg athlete tests caffeine at the low end of the studied range, 3 mg/kg, in training. What is the dose?',
    replies: ['24 mg', '80 mg', '480 mg', '240 mg'],
    right: 3,
    why: '80 kg × 3 mg/kg = 240 mg, about two or three small cups of coffee. Start at the low end and test in training, never for the first time on match day.',
  },
  {
    ask: 'In an SBAR handoff about an athlete who has been dizzy and skipped meals, which line belongs in the assessment?',
    replies: [
      'She has an eating disorder',
      'She should be dropped from the team',
      'I am worried about how little she is eating for her training, and I am not qualified to say why',
      'She just needs to eat more',
    ],
    right: 2,
    why: 'The assessment says what you observed and what worries you, without diagnosing. A diagnosis is outside a coach’s role, and a verdict or a quick fix is not a handoff.',
  },
  {
    ask: 'A team has 45 minutes between two matches. What fits best?',
    replies: [
      'Fluids and a quick, small carbohydrate like a banana',
      'A full pasta meal',
      'A cheeseburger from the stand',
      'Nothing, to stay light',
    ],
    right: 0,
    why: 'With under an hour, only fluid and a small, easy carbohydrate fit. A full or greasy meal would still be in the stomach at kickoff, and nothing leaves players short of fuel.',
  },
  {
    ask: 'An athlete says her doctor diagnosed celiac disease and asks you to plan her meals for the season. What do you do?',
    replies: [
      'Write her a gluten-free plan yourself',
      'Tell her to try it and see',
      'Ignore the request',
      'Refer her to a dietitian working with her doctor, and help with logistics',
    ],
    right: 3,
    why: 'Celiac disease is a medical condition, so a meal plan around it belongs to a dietitian with the doctor. A coach can help with things like asking for gluten-free options.',
  },
  {
    ask: 'A new athlete’s 24-hour recall looks very low in food. What is the best next step?',
    replies: [
      'Tell her she is under-eating and write a plan',
      'Ask whether it was a normal day, and gather a three-day log',
      'Throw out the recall',
      'Report her to the head coach',
    ],
    right: 1,
    why: 'One day is a sample, and people also under-report. Confirm whether it was normal and gather a few days before you advise, keeping what she tells you private.',
  },
  {
    ask: 'In a one-week fueling test, why change only one thing?',
    replies: [
      'It makes the log shorter',
      'Coaches only allow one change a week',
      'You can then tell which change caused the result',
      'It guarantees the change works',
    ],
    right: 2,
    why: 'With one change you can credit the result to it. With several changes at once, any of them could be the cause, and the test cannot answer the question.',
  },
  {
    ask: 'After a week, test-day energy averaged 3.8 and baseline averaged 2.6, but you also slept longer on test days. What is the honest summary?',
    replies: [
      'It proves the change works for everyone',
      'It suggests the change may help, but sleep could be part of it, so repeat the test',
      'The change did nothing',
      'You should add two more changes',
    ],
    right: 1,
    why: 'A 1.2 point rise is worth another look, but better sleep is a second possible cause, and one person for one week cannot prove anything for others. Say "suggests" and repeat it.',
  },
];
