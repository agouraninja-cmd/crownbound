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
              why: 'The target is 70 × 0.3 = 21 g. At about 31 g per 100 g, that is roughly 70 g of chicken, a piece the size of a deck of cards. Add the oats and eggs and you are well past it.',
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
            'It is fine, only the daily total counts',
            'Split it into 4 or 5 feedings of about 20 to 40 g',
            'Eat less, since extra protein turns into muscle',
            'Cut carbohydrate to make room for it',
          ],
          right: 1,
          why: 'Muscle repair responds to a steady supply, so spreading protein across the day works better than one big dose. Cutting carbohydrate hurts the training that the protein is meant to support.',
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
          after: 'That is a lot of rice, fruit and bread. Many athletes under-eat carbohydrate by about half.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is carbohydrate set by how hard you train, while protein is set mostly by body weight?',
          look: ['glycogen', 'fuel', 'repair', 'train'],
          model: 'Carbohydrate is the main fuel for hard effort and stores run low, so more training needs more of it. Protein repairs and builds tissue, and that need follows how much muscle you carry, not how long you train.',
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
            'Long, hot sessions (over an hour): add sodium to drinks or food',
          ],
        },
      },
      {
        lab: {
          title: 'The weigh-in on the sled track',
          at: 2,
          intro: 'Come over to the sled track. Jo has just pushed a sled for an hour in a warm room, and Mele has the scale. Let us read it.',
          steps: [
            {
              do: 'Read the weight before',
              see: 'Before the session, Jo weighed 80.0 kg. He is pushing a loaded sled up and down the track for an hour. Mele notes he drank 0.4 L and did not use the bathroom.',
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
              ask: 'His sweat loss is 1.6 kg + 0.4 L = 2.0 L. How much should he drink to restore it?',
              replies: ['About 1 L', 'About 2.5 to 3 L, spread over the hours after', 'As much as he can, quickly'],
              right: 1,
              why: 'At 125 to 150% of his 2.0 L loss, the target is 2.5 to 3 L, taken steadily and with some sodium from food. Chugging it all at once just leaves the body fast.',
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
          title: 'Three tubs on the table',
          at: 0,
          intro: 'Come over to the demonstration table. I have three tubs. Read each label the way you would for an athlete you coach.',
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
            'Called RED-S: relative energy deficiency in sport',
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
];
