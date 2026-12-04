// EXSC 301 — Energy Balance & Weight Management. Professor Kwabena Dolphyne, the
// Devices Lab (the Apothecary Hall, Heartsease). Energy in and out and how it is
// measured, the hormones and habits of appetite and weight, what the evidence
// says about diet and exercise, and keeping weight off while counseling with
// care. Its stations: 0 the demonstration table (the hormone board, the trial
// cards), 1 the signal bench, 2 the treadmill and monitors (Dev, on a gas mask
// for indirect calorimetry, and later as a client). Needs NUTR 101 and KIN 201.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'exsc301-1',
    title: 'Energy in, energy out: metabolism and calorimetry',
    minutes: 13,
    goals: [
      'Name the parts of daily energy use and estimate them for a person',
      'Use the Mifflin–St Jeor equation and an activity factor',
      'Explain how calorimetry measures energy use, and use METs for an activity',
    ],
    steps: [
      {
        say: "Welcome back to the Devices Lab. Today's subject is body weight, which starts with arithmetic about energy. First, how it is measured.",
        board: {
          title: 'EXSC 301 · Lesson 1: Energy in, energy out',
          lines: [
            'Energy in: food, in kilocalories (kcal)',
            'Energy out: resting, digesting, moving',
            'Estimating it with an equation',
            'Measuring it with calorimetry',
          ],
        },
      },
      { say: 'A dietary Calorie, with a capital C, is a kilocalorie: the heat to warm a kilogram of water by one degree Celsius. One kcal is 4.184 kilojoules.' },
      { say: 'Energy in is what food supplies. You know the numbers from nutrition class: about 4 kcal a gram for carbohydrate and protein, 9 for fat.' },
      {
        say: 'Energy out has four parts. Resting metabolism is the biggest, and it is not the most changeable.',
        board: {
          title: 'Where daily energy goes',
          lines: [
            'Resting metabolic rate (RMR): about 60–70% of the day',
            'Thermic effect of food (TEF): about 10% of intake',
            'Non-exercise activity (NEAT): walking, fidgeting, chores',
            'Exercise: planned workouts, often the smallest part',
          ],
        },
      },
      { say: 'RMR is what you burn lying quietly awake: heart, breathing, brain, warmth. Muscle and organs burn it, so a bigger, more muscular body burns more.' },
      { say: 'Digesting food costs energy too, the thermic effect. Protein costs the most to process, fat the least.' },
      { say: 'NEAT, non-exercise activity thermogenesis, is everything you do that is not a workout. It varies hugely between people, by hundreds of kcal a day.' },
      {
        say: 'To estimate RMR without a lab, use an equation. The Mifflin–St Jeor equation is the one most widely used today.',
        board: {
          title: 'Mifflin–St Jeor (kcal/day)',
          lines: [
            'Men: 10 × kg + 6.25 × cm − 5 × age + 5',
            'Women: 10 × kg + 6.25 × cm − 5 × age − 161',
            'Example: man, 70 kg, 175 cm, age 20',
            '700 + 1093.75 − 100 + 5 = 1699 kcal/day',
          ],
        },
      },
      { say: 'Multiply by an activity factor to get total daily energy expenditure, TDEE. It runs from 1.2 for a seated day to about 1.9 for very hard training.' },
      {
        say: 'Finish the worked example. He studies, walks to class and works out three times a week, so we call him moderately active, 1.55.',
        board: {
          title: 'From RMR to TDEE',
          lines: [
            'Sedentary 1.2 · light 1.375 · moderate 1.55',
            'Very active 1.725 · extra active 1.9',
            'TDEE = RMR × activity factor',
            'Example: 1699 × 1.55 = 2633 kcal/day',
          ],
        },
      },
      {
        check: {
          ask: 'An equation says a client’s TDEE is 2,400 kcal. They eat 2,400 kcal a day for months. What do you expect?',
          replies: ['Weight stays about the same', 'Weight drops steadily', 'Weight rises steadily', 'Muscle turns to fat'],
          right: 0,
          why: 'Energy in equals energy out, so weight holds about steady. The equation is only an estimate, so real people can differ by a few hundred kcal. Watch the scale to calibrate.',
        },
      },
      {
        check: {
          ask: 'Two people eat the same meal. Which part of their energy use is most likely to differ the most from day to day?',
          replies: ['Resting metabolic rate', 'Non-exercise activity such as walking and fidgeting', 'The 4 kcal in a gram of carbohydrate', 'The thermic effect of the meal'],
          right: 1,
          why: 'Resting metabolism is fairly stable for a person. NEAT can swing by hundreds of kcal a day depending on how much you move about, which is why it matters so much.',
        },
      },
      { say: 'To measure rather than estimate, we use calorimetry. Direct calorimetry puts a person in an insulated chamber and measures the heat they give off.' },
      { say: 'It works, but it is rare and costly. Almost everything today uses indirect calorimetry: measure the oxygen used and the carbon dioxide made.' },
      {
        lab: {
          title: 'Indirect calorimetry on the treadmill',
          at: 2,
          intro: 'Come over to the treadmill. Dev is wearing a mask that measures every breath. We will watch his energy use change with his speed.',
          steps: [
            {
              do: 'Read Dev resting',
              see: 'Sitting still, Dev uses about 0.25 liters of oxygen a minute. A rule of thumb: each liter of oxygen releases about 5 kcal.',
            },
            {
              do: 'Work out his resting energy use',
              ask: 'At 0.25 L O₂ per minute and about 5 kcal per liter, what is Dev’s energy use?',
              replies: ['About 1.25 kcal per minute', 'About 12.5 kcal per minute', 'About 0.05 kcal per minute'],
              right: 0,
              why: '0.25 L/min × 5 kcal/L = 1.25 kcal per minute. That is 75 kcal an hour, so about 1,800 kcal over a day of rest.',
            },
            {
              do: 'Start him walking at 3 mph',
              see: 'His oxygen use climbs to about 0.9 liters a minute within two minutes, and the carbon dioxide reading climbs with it.',
            },
            {
              do: 'Compare walking to resting',
              ask: 'By roughly how much has Dev’s energy use gone up?',
              replies: ['About 3.5 times', 'About 20% higher', 'It has not changed'],
              right: 0,
              why: '0.9 ÷ 0.25 is about 3.6. Walking at 3 mph is about 3.5 times resting, which is about 3.5 METs. Nobody has to guess: the mask counts.',
            },
            {
              do: 'Read the ratio of CO₂ to O₂',
              see: 'At rest the ratio is near 0.8. With harder work it rises toward 1.0. Carbohydrate gives a ratio of 1.0, and fat about 0.7, so the ratio shows the mix being burned.',
            },
          ],
          record: 'In your own words: how can a mask over the mouth tell you how many kcal someone burns?',
          after: 'That is a metabolic cart. Oxygen use is a stand-in for heat, which is why indirect calorimetry works.',
        },
      },
      { say: 'One MET is resting energy use: about 3.5 mL of oxygen per kilogram per minute, or close to 1 kcal per kilogram per hour. Activities are rated in METs.' },
      { say: 'That gives a quick estimate: kcal = METs × body weight in kg × hours. It is rough, and it counts total energy, resting included.' },
      {
        solve: {
          title: 'Resting energy for a client',
          prompt: 'A woman is 60 kg, 165 cm and 30 years old. Using Mifflin–St Jeor for women (`10 × kg + 6.25 × cm − 5 × age − 161`), what is her resting energy use in kcal per day?',
          answer: 1320,
          tolerance: 2,
          unit: 'kcal/day',
          hints: [
            '10 × 60 = 600. 6.25 × 165 = 1031.25. 5 × 30 = 150.',
            '600 + 1031.25 − 150 − 161 = ? Subtract the age term and the 161.',
          ],
          solution: '10 × 60 = 600; 6.25 × 165 = 1031.25; 5 × 30 = 150. So 600 + 1031.25 − 150 − 161 = 1320.25, about 1,320 kcal per day. At a factor of 1.375 her TDEE would be about 1,815.',
          after: 'Round numbers are fine here. Anything that looks precise past the nearest 50 kcal is false confidence.',
        },
      },
      {
        solve: {
          title: 'A walk in METs',
          prompt: 'Walking at 3 mph is about 3.5 METs. Someone weighing 70 kg walks for one hour. Use `kcal = METs × kg × hours`. How many kcal is that, counting everything?',
          answer: 245,
          tolerance: 1,
          unit: 'kcal',
          hints: [
            'Multiply the three numbers: 3.5 × 70 × 1.',
            '3.5 × 70 is 245.',
          ],
          solution: '3.5 METs × 70 kg × 1 hour = 245 kcal. About 70 of those kcal would have been burned anyway at rest, so the walk adds about 175.',
          after: 'So one hour of brisk walking is a muffin, not a feast. Hold on to that thought; it comes back in lesson 3.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the amount of oxygen a person uses a good way to measure their energy use?',
          look: ['oxygen', 'energy', 'food', 'kcal'],
          model: 'The body burns fuel with oxygen to release energy, and each liter of oxygen corresponds to about 5 kcal. Measuring oxygen use tells you how fast the body is turning fuel into energy, without needing to measure heat.',
        },
      },
      { pause: PAUSE },
      { say: "One last honesty note. The equations give averages. Two people with the same numbers can differ by a couple of hundred kcal a day, so watch the scale." },
    ],
    recap: [
      'Daily energy out = resting metabolism (the biggest part), the thermic effect of food, non-exercise activity and exercise.',
      'Estimate RMR with Mifflin–St Jeor, then multiply by an activity factor (1.2 to 1.9) to get TDEE. It is an estimate.',
      'Indirect calorimetry measures oxygen used and carbon dioxide made; about 5 kcal per liter of oxygen.',
      'One MET is resting energy use; kcal ≈ METs × kg × hours.',
    ],
    words: [
      { term: 'kilocalorie', means: 'the dietary "Calorie": 4.184 kilojoules of energy' },
      { term: 'RMR', means: 'resting metabolic rate: the energy used by the body at rest' },
      { term: 'TEF', means: 'thermic effect of food: the energy used to digest and absorb a meal' },
      { term: 'NEAT', means: 'non-exercise activity thermogenesis: the energy of daily movement apart from workouts' },
      { term: 'TDEE', means: 'total daily energy expenditure: RMR times an activity factor, roughly' },
      { term: 'indirect calorimetry', means: 'measuring energy use from oxygen consumed and carbon dioxide produced' },
      { term: 'MET', means: 'metabolic equivalent: one MET is resting energy use, about 3.5 mL O₂/kg/min' },
    ],
    homework: {
      deed: 'Estimate your own RMR and TDEE, then compare with a food log',
      how: 'Work out your own RMR with Mifflin–St Jeor and pick an honest activity factor to get your TDEE. Then write down everything you eat for one ordinary day and add up the kcal from the package labels or a free tracker. Compare the two numbers and write a sentence on what you notice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'exsc301-2',
    title: 'Obesity, appetite and the hormones of weight',
    minutes: 13,
    goals: [
      'Calculate BMI and say what it can and cannot tell you',
      'Name the main hormones of hunger and fullness and what each does',
      'Explain why weight is shaped by biology and environment, not willpower alone',
    ],
    steps: [
      {
        say: 'Last time was arithmetic. Today is the part that makes weight hard: the signals that tell the body when to eat.',
        board: {
          title: 'EXSC 301 · Lesson 2: Weight and hormones',
          lines: [
            'BMI and its limits',
            'The hormones of hunger and fullness',
            'Why weight is not just willpower',
            'Talking about it kindly',
          ],
        },
      },
      { say: 'Body mass index is weight in kilograms divided by height in meters squared. It is a quick screen, not a diagnosis.' },
      {
        say: 'In adults, a BMI of 25 to 29.9 is called overweight, 30 or more is obesity, and 40 or more is the highest class.',
        board: {
          title: 'BMI',
          lines: [
            'BMI = kg ÷ m²   (or 703 × lb ÷ in²)',
            'Under 18.5 underweight · 18.5–24.9 healthy range',
            '25–29.9 overweight · 30–34.9 obesity class 1',
            '35–39.9 class 2 · 40 and above class 3',
            'Example: 80 kg, 1.80 m → 80 ÷ 3.24 = 24.7',
          ],
        },
      },
      { say: 'BMI cannot tell muscle from fat, and it says nothing about where fat sits. A muscular athlete can read as overweight.' },
      { say: 'Waist size adds the missing piece, since belly fat carries more risk. In the U.S., 40 inches in men and 35 in women is the usual line.' },
      {
        check: {
          ask: 'A rugby player is 1.85 m and 100 kg with a lean build. His BMI is 29. What does that number tell you?',
          replies: [
            'It is a screen only; it cannot separate his muscle from fat',
            'He has obesity and needs to lose weight',
            'His body fat is exactly 29%',
            'BMI is useless and should be ignored',
          ],
          right: 0,
          why: 'BMI is a useful population screen, but for one muscular person it misleads. Body composition, waist and health markers tell you more. It is not useless: it is a first look.',
        },
      },
      { say: 'Now the machinery. Your hypothalamus, deep in the brain, listens to hormones from the gut, the pancreas and your fat tissue, and sets hunger.' },
      {
        say: 'Four to know. Leptin is made by fat cells and reports how much energy you have stored. Ghrelin comes from the empty stomach and says go and eat.',
        board: {
          title: 'The signals',
          lines: [
            'Leptin (fat cells): long-term stores. Higher fat → more leptin',
            'Ghrelin (stomach): rises before meals, falls after',
            'GLP-1 (gut): after eating, slows emptying, brings fullness',
            'Insulin (pancreas): signals fuel is plentiful',
          ],
        },
      },
      { say: 'GLP-1 is released by the gut after a meal. It slows the stomach, raises insulin and tells the brain you are full. Remember it: new medicines copy it.' },
      {
        lab: {
          title: 'The hormone board',
          at: 0,
          intro: 'Come over to the demonstration table. The board shows a day of hormone levels. Let’s read the curves together.',
          steps: [
            {
              do: 'Look at the morning curve',
              see: 'One line rises steeply toward each of three meal times and drops sharply after eating. Another line barely moves across the day.',
            },
            {
              do: 'Name the steep line',
              ask: 'Which hormone is the line that climbs before each meal and falls after?',
              replies: ['Ghrelin', 'Leptin', 'GLP-1'],
              right: 0,
              why: 'Ghrelin rises as the stomach empties and drops after food arrives. Leptin reports on long-term stores, so it changes slowly. GLP-1 is released after eating.',
            },
            {
              do: 'Look at the flat line',
              ask: 'Which hormone moves slowly because it follows body fat, not the last meal?',
              replies: ['Ghrelin', 'Leptin', 'Insulin'],
              right: 1,
              why: 'Leptin comes from fat tissue, so it tracks how much fat you carry over weeks, not hours. Insulin swings with every meal.',
            },
            {
              do: 'Cut sleep from 8 hours to 5',
              see: 'In some studies of short sleep, ghrelin runs higher and leptin runs lower, and people report more appetite for sweet and starchy foods.',
            },
            {
              do: 'Read the board’s note',
              see: 'Most people with obesity have plenty of leptin. The brain just responds to it less. That is why leptin shots are not a general weight-loss treatment.',
            },
          ],
          record: 'In your own words: what are ghrelin and leptin, and which one acts over hours and which over weeks?',
          after: 'Appetite is a signal system. It can be nudged by sleep, food and medicine, and it does not obey slogans.',
        },
      },
      { say: 'Genes matter. Twin studies suggest a large share of the difference in body weight between people is inherited. Genes load the dice.' },
      { say: 'Environment matters too. In a two-week NIH feeding study, people ate roughly 500 more kcal a day on an ultra-processed diet, as much as they liked.' },
      { say: 'Put both together: a body built to defend its weight, among food that is cheap, tasty and everywhere. That is not a moral failing.' },
      {
        say: 'That matters for how you talk. Weight stigma is common, and it is linked to avoiding care and eating worse. Good counseling starts without blame.',
        board: {
          title: 'Kind and clear language',
          lines: [
            '"a person with obesity", not "an obese person"',
            'Ask permission before you give advice',
            'Talk about habits and health, not shame',
            'Ask what the person wants to change',
          ],
        },
      },
      {
        solve: {
          title: 'Find a BMI',
          prompt: 'A client is 95 kg and 1.75 m tall. What is the BMI? Use `kg ÷ m²` and give one decimal place.',
          answer: 31.0,
          tolerance: 0.1,
          hints: [
            'Square the height first: 1.75 × 1.75 = 3.0625.',
            '95 ÷ 3.0625 is about 31.0.',
          ],
          solution: '1.75² = 3.0625. BMI = 95 ÷ 3.0625 = 31.02, about 31.0. That is the class 1 obesity range for an adult, 30 to 34.9.',
          after: 'A screen, not a verdict. Next you would ask about waist, health markers and what the client wants.',
        },
      },
      {
        check: {
          ask: 'A friend says, "Anyone can control their weight if they just try harder." What is the best response?',
          replies: [
            'Genes, hormones and surroundings shape weight as well as effort',
            'That is right: hunger signals do not matter at all',
            'Weight depends only on genes',
            'Hormones do not affect weight',
          ],
          right: 0,
          why: 'Behavior counts, but it works inside a system of inherited traits, appetite hormones and surroundings. The one-cause answers (only effort, or only genes) both miss that.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you could say to a client about their weight that is honest and not shaming.',
          example: 'Weight is influenced by a lot of things, so let’s look at what feels doable for you.',
        },
      },
      { pause: PAUSE },
      { say: "Carry this forward. Next lesson we ask which approaches work, and the answer sits on top of today's biology." },
    ],
    recap: [
      'BMI = kg ÷ m² is a screen: 25–29.9 overweight, 30 and above obesity. It cannot tell muscle from fat; waist adds information.',
      'Ghrelin (stomach) says eat; leptin (fat cells) reports long-term stores; GLP-1 (gut) brings fullness; insulin reports fuel supply.',
      'Weight is shaped by inherited traits, appetite hormones, sleep and a food environment, not by willpower alone.',
      'Use person-first language, ask permission before advice and focus on habits, not shame.',
    ],
    words: [
      { term: 'BMI', means: 'body mass index: weight in kg divided by height in meters squared' },
      { term: 'leptin', means: 'a hormone from fat cells that reports long-term energy stores to the brain' },
      { term: 'ghrelin', means: 'a hormone from the stomach that rises before meals and raises hunger' },
      { term: 'GLP-1', means: 'a gut hormone released after eating that slows emptying and brings fullness' },
      { term: 'hypothalamus', means: 'the brain region that combines hunger and fullness signals' },
      { term: 'waist circumference', means: 'a measure of abdominal fat; above 40 in (men) or 35 in (women) raises risk' },
      { term: 'weight stigma', means: 'bias against people because of their weight' },
    ],
    homework: {
      deed: 'Track sleep and hunger for three days',
      how: 'For three days write down the hours you slept and, three times a day, rate your hunger from 1 to 5 before meals. At the end, look for a pattern: do you rate hunger higher after short nights? Also work out your BMI and write one sentence on what it does and does not tell you.',
      link: 'https://www.cdc.gov/bmi/adult-calculator/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'exsc301-3',
    title: 'Diet and exercise: what the evidence says',
    minutes: 13,
    goals: [
      'Plan a safe, modest calorie deficit and estimate the time it takes',
      'Compare diets, exercise and medical options by what trials show',
      'Judge a claim by its evidence instead of its confidence',
    ],
    steps: [
      {
        say: 'Everybody has an opinion about the best diet. Today I want to show you how to ask what the evidence says, because that is your job.',
        board: {
          title: 'EXSC 301 · Lesson 3: What the evidence says',
          lines: [
            'The deficit: the one rule every diet shares',
            'Diets compared, exercise, medicines, surgery',
            'How to judge a claim',
            'Why the arithmetic is only a starting point',
          ],
        },
      },
      { say: 'Start with the deficit. To lose body fat, you must take in less energy than you use over time. Every successful diet does that, however it is dressed.' },
      {
        say: 'A rule of thumb: a pound of body fat is about 3,500 kcal. So a 500 kcal daily deficit gives roughly a pound a week. It overpredicts.',
        board: {
          title: 'The deficit rule of thumb',
          lines: [
            '1 lb of body fat ≈ 3,500 kcal',
            '500 kcal/day × 7 = 3,500 kcal/week ≈ 1 lb/week',
            'Typical advice: 1–2 lb per week at most',
            'Over time the body adapts, so loss slows',
          ],
        },
      },
      { say: 'It overpredicts because as you shrink you burn less, and the body fights back. We return to that next lesson. Plan with it, never promise with it.' },
      {
        solve: {
          title: 'Set a daily target',
          prompt: 'A client’s TDEE is 2,400 kcal a day. She wants to lose about 1 lb a week. Using the 3,500 kcal rule, how many kcal a day should she eat?',
          answer: 1900,
          tolerance: 10,
          unit: 'kcal/day',
          hints: [
            'A pound a week is 3,500 kcal a week. How much is that per day?',
            '3,500 ÷ 7 = 500 kcal a day. Subtract it from 2,400.',
          ],
          solution: '1 lb ≈ 3,500 kcal, so 3,500 ÷ 7 = 500 kcal per day. Intake = 2,400 − 500 = 1,900 kcal a day.',
          after: 'Part of that can come from burning more instead of eating less, which is more livable for most people.',
        },
      },
      { say: 'So which diet? A large Stanford trial called DIETFITS compared low-fat with low-carb eating for a year in 609 adults.' },
      {
        say: 'The average loss was about 5 kg on low-fat and 6 kg on low-carb. The difference was not statistically significant. Sticking with it mattered more.',
        board: {
          title: 'What the trials keep showing',
          lines: [
            'DIETFITS (2018): low-fat vs low-carb, 12 months, 609 adults',
            'About 5.3 kg vs 6.0 kg lost: no significant difference',
            'Individual results varied enormously on each diet',
            'Best diet = the one a person can keep following',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting claims by evidence',
          at: 0,
          intro: 'Come over to the demonstration table. I have claim cards from magazines and the web. Sort them by how strong the evidence is.',
          steps: [
            {
              do: 'Read the first card',
              ask: '"Eating after 8 p.m. turns calories into fat." What is the best verdict?',
              replies: ['Weak: total energy balance matters far more than the clock', 'Proven by many large trials', 'True only for women'],
              right: 0,
              why: 'Timing can shift hunger and habits, but trials do not show the hour changes how energy balance works. Late snackers often just eat more in total.',
            },
            {
              do: 'Read the second card',
              ask: '"Time-restricted eating, like 16:8, works better than ordinary dieting." What is the verdict?',
              replies: ['Mixed: trials mostly find it works about as well as other ways of cutting kcal', 'Proven far superior', 'Proven harmful'],
              right: 0,
              why: 'Randomized trials generally show about the same weight loss as ordinary calorie cutting. It helps people who find rules about time easier than counting, and that is all.',
            },
            {
              do: 'Read the third card',
              see: '"Exercise alone, with no change in eating, melts fat." The note under it: at 150 minutes a week, studies find losses of only about a kilogram or two over months.',
            },
            {
              do: 'Read the fourth card',
              ask: '"Higher protein plus strength training helps keep muscle while losing weight." Verdict?',
              replies: ['Supported by trials', 'A myth', 'Only works for athletes'],
              right: 0,
              why: 'Trials in dieters find that resistance training and enough protein protect lean mass, so more of the weight lost is fat.',
            },
          ],
          record: 'In your own words: what makes a claim strong evidence, and what makes it only confident?',
          after: 'Look for randomized trials, long follow-up and results that others repeat. Confidence is not evidence.',
        },
      },
      {
        check: {
          ask: 'Two clients each want to lose weight. One loves low-carb eating and one finds it miserable. What does the evidence suggest?',
          replies: [
            'Let each choose a plan they can stick with, since adherence drives results',
            'Both should follow the plan that won in the latest trial',
            'Low-carb is best for everyone',
            'Neither can lose weight without medicine',
          ],
          right: 0,
          why: 'On average, diets with different mixes perform similarly. People differ in what they can keep up, and the plan has to be one they will follow.',
        },
      },
      { say: 'Some food choices make a deficit easier to live with: protein and fiber-rich foods fill you up, and ultra-processed snacks are easy to overeat.' },
      { say: 'What about exercise? On its own it adds little weight loss: the kcal it burns are modest, and people often eat more or move less afterwards.' },
      { say: 'It improves blood pressure, blood sugar and mood even when the scale barely moves. It protects muscle in a diet, and it predicts keeping weight off.' },
      { say: 'U.S. guidelines say 150 to 300 minutes a week of moderate activity, plus muscle strengthening on two or more days. More helps with weight.' },
      {
        say: 'Medicines and surgery are real options for the right patients. They are decided by doctors, not coaches. You should know what they do.',
        board: {
          title: 'Medical options (a doctor decides)',
          lines: [
            'GLP-1 drugs (semaglutide, tirzepatide): 15–20% loss in trials',
            'Weight tends to return after stopping them',
            'Bariatric surgery: usually BMI 35+, or 30+ with disease',
            'Both need medical follow-up and lasting habit changes',
          ],
        },
      },
      {
        check: {
          ask: 'A client asks whether to start a weight-loss injection. What is your role?',
          replies: [
            'Encourage a talk with their doctor and support the habits around it',
            'Tell them which one to take and what dose',
            'Tell them medicines never work',
            'Share your own prescription',
          ],
          right: 0,
          why: 'Prescribing is a medical decision. Your job is to support the person, share what you know and refer, then help with activity, protein and routines that last.',
        },
      },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'A client wants to lose 15 lb and creates a deficit of 750 kcal a day from food and walking. Using 3,500 kcal per lb, about how many weeks will it take?',
          answer: 10,
          tolerance: 0.2,
          unit: 'weeks',
          hints: [
            'Total energy to lose: 15 × 3,500 = 52,500 kcal. A week of deficit is 750 × 7.',
            '750 × 7 = 5,250 kcal a week. Divide 52,500 by 5,250.',
          ],
          solution: '15 lb × 3,500 = 52,500 kcal. Weekly deficit = 750 × 7 = 5,250 kcal. 52,500 ÷ 5,250 = 10 weeks. Real loss usually slows, so tell the client it may take longer.',
          after: 'The calculation is a plan. The body usually pushes back, so plan for a slower finish.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it hard to say which diet is best, and what would you tell a client instead?',
          look: ['adherence', 'deficit', 'sustain', 'trials'],
          model: 'In good trials, different diets lose about the same on average, because each creates a calorie deficit and the main difference is whether the person can keep it up. I would help them pick a pattern they can sustain.',
        },
      },
      { pause: PAUSE },
      { say: 'The honest answer to "what works" is dull. A modest deficit, enough protein, strength training, daily movement and a plan you can live with.' },
    ],
    recap: [
      'Weight loss needs an energy deficit; about 3,500 kcal per pound is a planning rule that overpredicts as the body adapts.',
      'Good trials such as DIETFITS find diets about equal on average, and adherence is what separates results.',
      'Exercise alone adds modest weight loss but protects muscle, improves health markers and predicts keeping weight off.',
      'Medicines and surgery help some people; doctors decide them, and you support the habits around them.',
    ],
    words: [
      { term: 'energy deficit', means: 'taking in less energy than the body uses, which is needed for fat loss' },
      { term: 'adherence', means: 'how well a person keeps following a plan over time' },
      { term: 'randomized trial', means: 'a study that assigns people to treatments by chance, giving the strongest evidence' },
      { term: 'resistance training', means: 'exercise against a load that builds or keeps muscle' },
      { term: 'GLP-1 medicine', means: 'a prescription drug that copies the gut hormone GLP-1 to reduce appetite' },
      { term: 'bariatric surgery', means: 'surgery on the stomach or gut to cause weight loss' },
      { term: 'time-restricted eating', means: 'eating only within a set daily window, such as 8 hours' },
    ],
    homework: {
      deed: 'Fact-check a diet or exercise claim with a real source',
      how: 'Choose a diet or fitness claim you have seen online. Find the best evidence you can: a randomized trial or a systematic review (try PubMed or Google Scholar). Write four lines: the claim, the study, who was in it and how long it lasted, and your verdict on how strong it is.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'exsc301-4',
    title: 'Keeping weight off, and counseling with care',
    minutes: 13,
    goals: [
      'Explain why regain is common and what habits help prevent it',
      'Use open questions, reflections and small goals in a short counseling talk',
      'Recognize when to refer a client on instead of advising',
    ],
    steps: [
      {
        say: 'Losing weight is half the story. Most people who lose weight regain some. Today: why that happens, what helps, and how to talk with someone kindly.',
        board: {
          title: 'EXSC 301 · Lesson 4: Keeping it off, counseling',
          lines: [
            'Why regain is common',
            'What successful maintainers do',
            'Counseling with care',
            'Knowing your limits and referring on',
          ],
        },
      },
      { say: 'After weight loss, the body defends the lost weight. Leptin falls, ghrelin rises, and appetite goes up. These changes can last for a year or more.' },
      { say: 'Energy use drops too. People burn fewer kcal than their new, smaller body would predict. That is called adaptive thermogenesis.' },
      { say: 'In a follow-up of contestants from a televised weight-loss show, resting metabolism stayed hundreds of kcal lower than predicted six years on.' },
      {
        say: 'None of that means loss is hopeless. It means the maintenance plan is a long game with real biology against it.',
        board: {
          title: 'Why regain is common',
          lines: [
            'Leptin falls and ghrelin rises after weight loss',
            'Energy use drops more than the lost mass predicts',
            'Old food habits and surroundings come back',
            'So maintenance needs habits, not a finish line',
          ],
        },
      },
      {
        check: {
          ask: 'A client lost 30 lb and says, "I eat less than before and yet the weight is creeping back." What is the most useful thing to say?',
          replies: [
            'The body defends lost weight, so this is common; let’s plan for it',
            'You are lying about your food',
            'You never really wanted it',
            'Stop eating more than 1,000 kcal',
          ],
          right: 0,
          why: 'Appetite and energy use shift after weight loss, so regain pressure is real. Blame helps nobody, and crash restriction usually backfires. A calm plan helps.',
        },
      },
      { say: 'What do people who keep weight off do? The National Weight Control Registry follows thousands who lost 30 pounds and kept it off a year.' },
      {
        say: 'Common habits are plain. They are not tricks, and they are the same things you would tell any client.',
        board: {
          title: 'Habits of long-term maintainers',
          lines: [
            'About an hour a day of physical activity, often walking',
            'Weigh in regularly and act on small gains early',
            'Eat breakfast, with a steady pattern even on weekends',
            'Watch less TV; keep eating lower in calories and fat',
          ],
        },
      },
      { say: 'These are habits seen in people who succeeded, not proof of cause. They fit what we know, and they are practical, so they make good coaching topics.' },
      { say: 'Now the skill that matters most: counseling. A well-tested approach to change is motivational interviewing: guiding, not lecturing.' },
      {
        say: 'Its core moves spell OARS. You ask open questions, offer affirmations, reflect back what you heard and summarize.',
        board: {
          title: 'OARS',
          lines: [
            'Open questions: "What would you like to change?"',
            'Affirmations: "You have kept at this for weeks."',
            'Reflections: "So the evenings are the hard part."',
            'Summaries: gather the pieces and check you got it right',
          ],
        },
      },
      { say: 'Ask permission before advice: "Would you like some ideas?" Then set small goals the person picks, like a ten-minute walk after dinner.' },
      {
        lab: {
          title: 'A counseling conversation with Dev',
          at: 2,
          intro: 'Come over to the treadmill. Dev has agreed to play a client. He will say something. You choose how to respond.',
          steps: [
            {
              do: 'Hear Dev’s first line',
              ask: 'Dev says, "I need to lose 20 pounds by next month." What is the best first move?',
              replies: [
                'Ask what is behind the deadline and what he has tried',
                'Tell him it cannot be done',
                'Hand him a 1,200 kcal plan',
              ],
              right: 0,
              why: 'An open question brings out the real goal and his history. Dismissing him or handing out a crash plan skips the person and may push him away.',
            },
            {
              do: 'Dev says: "It’s my brother’s wedding."',
              ask: 'Which reply is a reflection?',
              replies: [
                '"So you want to feel good at the wedding."',
                '"You should not care what people think."',
                '"What diet are you on?"',
              ],
              right: 0,
              why: 'A reflection says back the meaning of what he said. It tells him he was heard and invites him to say more.',
            },
            {
              do: 'Offer to share ideas',
              see: 'You ask, "Would it be OK if I shared a few ideas?" Dev nods. Asking first keeps him in charge, and people act on advice they asked for.',
            },
            {
              do: 'Set a goal together',
              ask: 'Which goal fits best for the next week?',
              replies: [
                'Walk 20 minutes after dinner on four days',
                'Never eat dessert again',
                'Lose 5 pounds by Friday',
              ],
              right: 0,
              why: 'A good goal is specific, small, within his control and chosen by him. The others are too absolute or depend on the scale.',
            },
          ],
          record: 'In your own words: what is the difference between giving advice and guiding with OARS?',
          after: 'Short, curious and kind. Most of the work was listening. That is the real technique.',
        },
      },
      { say: 'Now your limits. A coach is not a dietitian or doctor. In many U.S. states the law limits who may give individual diet plans. Check yours.' },
      {
        say: 'Refer on when something is beyond your role, and do it warmly. These are the common times to send someone to a physician or dietitian.',
        board: {
          title: 'Refer on when…',
          lines: [
            'Signs of an eating disorder: severe restriction, purging,',
            '  compulsive exercise, constant fear of food or weight',
            'Diabetes, heart disease, kidney disease or pregnancy',
            'Medicines that interact with diet or exercise',
            'Rapid loss, fainting, chest pain, or a very high BMI',
          ],
        },
      },
      {
        check: {
          ask: 'A teen client mentions skipping meals, running two hours a day and feeling faint. What do you do?',
          replies: [
            'Express concern kindly and urge a visit to a doctor; do not push dieting',
            'Add a fourth workout day',
            'Cut her calories further',
            'Ignore it, since it is her business',
          ],
          right: 0,
          why: 'Restriction plus compulsive exercise plus fainting are warning signs of an eating disorder and a medical risk. Refer to a doctor and do not coach weight loss.',
        },
      },
      {
        solve: {
          title: 'How much weight was lost?',
          prompt: 'A client weighed 200 lb and now weighs 186 lb. What percent of starting body weight is that? A loss of 5 to 10 percent is often enough to improve blood pressure and blood sugar.',
          answer: 7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'First, how many pounds were lost? 200 − 186.',
            '14 ÷ 200 = 0.07. Express that as a percent.',
          ],
          solution: '200 − 186 = 14 lb lost. 14 ÷ 200 = 0.07, which is 7% of starting weight. That is already in the range that often improves blood pressure, blood sugar and lipids.',
          after: 'Seven percent of weight is a big health gain. It rarely looks like the "after" photo, and it counts.',
        },
      },
      {
        note: {
          prompt: 'Write two open questions you could ask a new client about their goals, without mentioning a number on the scale.',
          example: 'What would feel different in your life if this goes well? What has worked for you before?',
        },
      },
      { pause: PAUSE },
      { say: 'To end: be curious, be kind, be honest about what you do not know, and send people to the right professional when it is not yours to handle.' },
    ],
    recap: [
      'After weight loss, leptin falls, ghrelin rises and energy use drops, so regain pressure is real and maintenance is a long-term habit.',
      'Long-term maintainers tend to be very active, weigh regularly, keep eating patterns steady and act early on small gains.',
      'Counsel with OARS: open questions, affirmations, reflections and summaries; ask permission and set small goals the client chooses.',
      'Know your scope: refer on for eating-disorder signs, medical conditions, pregnancy, interacting medicines or alarming symptoms.',
    ],
    words: [
      { term: 'adaptive thermogenesis', means: 'a drop in energy use beyond what weight loss alone predicts' },
      { term: 'weight maintenance', means: 'keeping lost weight off over the long run' },
      { term: 'motivational interviewing', means: 'a guiding style of counseling that draws out a person’s own reasons to change' },
      { term: 'OARS', means: 'open questions, affirmations, reflections and summaries' },
      { term: 'reflection', means: 'saying back the meaning of what a person said' },
      { term: 'scope of practice', means: 'what a professional is trained and legally allowed to do' },
      { term: 'referral', means: 'sending a client to another professional better placed to help' },
    ],
    homework: {
      deed: 'Practice OARS in a ten-minute talk with a friend',
      how: 'Ask a friend or family member if you can practice listening for ten minutes about any habit they want to change. Use only open questions and reflections, and give no advice unless they ask. Afterward write down two reflections that worked and one time you wanted to give advice and held back.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A man is 80 kg and 180 cm tall and 30 years old. Mifflin–St Jeor for men is 10 × kg + 6.25 × cm − 5 × age + 5. What is his RMR?',
    replies: ['1,780 kcal/day', '1,630 kcal/day', '1,930 kcal/day', '2,340 kcal/day'],
    right: 0,
    why: '10 × 80 = 800; 6.25 × 180 = 1,125; 5 × 30 = 150. So 800 + 1,125 − 150 + 5 = 1,780 kcal/day. The 5 is added for men, and the age term is subtracted.',
  },
  {
    ask: 'Which part of daily energy use is usually the largest?',
    replies: ['Planned exercise', 'The thermic effect of food', 'Resting metabolism', 'Fidgeting and walking about'],
    right: 2,
    why: 'Resting metabolism, about 60 to 70 percent of the day for most people. Exercise is often the smallest part, and NEAT varies widely.',
  },
  {
    ask: 'A mask shows a person uses 0.4 liters of oxygen a minute at rest. At about 5 kcal per liter, how many kcal is that per hour?',
    replies: ['12 kcal', '2 kcal', '200 kcal', '120 kcal'],
    right: 3,
    why: '0.4 L/min × 5 kcal/L = 2 kcal a minute. Times 60 minutes is 120 kcal an hour.',
  },
  {
    ask: 'A client is 1.60 m tall and weighs 64 kg. What is the BMI, and what does it screen?',
    replies: [
      '25.0, the lower edge of overweight',
      '40.0, the highest obesity class',
      '10.0, underweight',
      '20.4, the healthy range',
    ],
    right: 0,
    why: '1.60² = 2.56 and 64 ÷ 2.56 = 25.0. That is the start of the overweight range. BMI is a screen, so it does not tell body fat or fat distribution.',
  },
  {
    ask: 'Which hormone rises before meals and increases hunger?',
    replies: ['Leptin', 'Ghrelin', 'GLP-1', 'Insulin'],
    right: 1,
    why: 'Ghrelin comes from the empty stomach and goes up before meals. GLP-1 and insulin rise after eating, and leptin follows long-term fat stores.',
  },
  {
    ask: 'A person’s TDEE is 2,600 kcal. They eat 2,100 kcal a day. By the 3,500 kcal-per-pound rule, how long to lose 10 lb?',
    replies: ['About 7 weeks', 'About 10 weeks', 'About 14 weeks', 'About 20 weeks'],
    right: 1,
    why: 'The deficit is 500 kcal a day, or 3,500 a week, which is about a pound a week. 10 lb takes about 10 weeks, and in practice loss tends to slow.',
  },
  {
    ask: 'In large head-to-head trials, such as DIETFITS, what separated people who lost more from people who lost less?',
    replies: [
      'Which diet type they were assigned',
      'The time of day they ate',
      'Whether they used a certain brand',
      'How well they kept to their plan',
    ],
    right: 3,
    why: 'Low-fat and low-carb diets gave similar average results. Differences between people came from adherence and individual response, not the label on the diet.',
  },
  {
    ask: 'Which statement about exercise and weight is best supported?',
    replies: [
      'Exercise alone usually causes large weight loss',
      'Exercise has no effect on health unless weight drops',
      'Exercise makes weight loss impossible',
      'Exercise helps health and keeping weight off, even when the scale moves little',
    ],
    right: 3,
    why: 'Exercise on its own adds a modest loss: it burns few kcal and people often compensate. It still improves health markers, protects muscle and predicts maintenance.',
  },
  {
    ask: 'A client asks which prescription weight-loss medicine to take. What is the right response?',
    replies: [
      'Pick the strongest and name the dose',
      'Say they never work',
      'Suggest talking to their doctor, and offer to support activity and habits',
      'Recommend a supplement from the gym shop',
    ],
    right: 2,
    why: 'Prescribing is a medical decision. A coach shares what they know, refers, and helps with the habits that work alongside treatment.',
  },
  {
    ask: 'A client says, "I want to lose weight but I’m scared I’ll fail again." Which reply is a reflection?',
    replies: [
      '"Failing is not an option."',
      '"You sound worried that it will not last this time."',
      '"What is your target weight?"',
      '"You just have to be stronger."',
    ],
    right: 1,
    why: 'A reflection says back the feeling or meaning in the client’s words, so they feel heard. The other replies dismiss the worry or change the subject.',
  },
];
