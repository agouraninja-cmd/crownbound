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
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'exsc301-5',
    title: 'Practice: estimating energy needs for real people',
    minutes: 13,
    goals: [
      'Estimate RMR and TDEE from pounds and inches without unit slips',
      'Count only the extra energy an exercise session adds',
      'Judge an activity factor and a fitness tracker with healthy doubt',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You learned the equations in lesson 1. Now you use them on messy, real numbers until you trust your own work.',
        board: {
          title: 'EXSC 301 · Lesson 5: Estimating energy needs',
          lines: [
            'Pounds and inches into kilograms and centimeters',
            'Picking an honest activity factor',
            'Net exercise energy, not gross',
            'Trackers versus the metabolic cart',
          ],
        },
      },
      { say: 'Clients in the U.S. give you pounds and inches. Mifflin–St Jeor wants kilograms and centimeters. The first mistake people make is skipping that step.' },
      { say: 'Divide pounds by 2.2 for kilograms, and multiply inches by 2.54 for centimeters. Feet go to inches first: 5 feet 6 is 66 inches.' },
      {
        say: 'Convert first, write the converted numbers down, then plug them in. Here is a worked example, start to finish.',
        board: {
          title: 'Worked example: a woman, 154 lb, 64 in, age 35',
          lines: [
            '154 ÷ 2.2 = 70 kg · 64 × 2.54 = 162.6 cm',
            '10 × 70 = 700 · 6.25 × 162.6 = 1016.25',
            '700 + 1016.25 − 175 − 161 = 1380 kcal/day',
            'Light activity 1.375 → TDEE about 1,900',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a man in U.S. units',
          prompt: 'A man is 198 lb, 70 inches tall and 40 years old. Convert with 1 kg = 2.2 lb and 1 in = 2.54 cm, then use Mifflin–St Jeor for men (`10 × kg + 6.25 × cm − 5 × age + 5`). What is his RMR in kcal per day?',
          answer: 1816,
          tolerance: 10,
          unit: 'kcal/day',
          hints: [
            '198 ÷ 2.2 = 90 kg. 70 × 2.54 = 177.8 cm.',
            '900 + 6.25 × 177.8 (= 1111.25) − 200 + 5 = ?',
          ],
          solution: '198 ÷ 2.2 = 90 kg and 70 × 2.54 = 177.8 cm. 10 × 90 = 900; 6.25 × 177.8 = 1111.25; 5 × 40 = 200. RMR = 900 + 1111.25 − 200 + 5 = 1816.25, about 1,816 kcal a day.',
          after: 'Had you used 198 as kilograms you would have said over 2,900. Always convert first.',
        },
      },
      { say: 'Notice the order you just used: convert, write it down, then plug in. That order is the habit we are building today.' },
      { say: 'The second common mistake is the activity factor. People pick the factor for the life they plan to live, not the one they live now.' },
      { say: 'A desk job with three gym visits a week is usually light to moderate, 1.375 to 1.55. Very active, 1.725, means hard training or a physical job.' },
      {
        check: {
          ask: 'A client works at a desk, drives everywhere and plans to start the gym next week. Which factor fits today?',
          replies: ['1.2, sedentary', '1.55, moderate', '1.725, very active', '1.9, extra active'],
          right: 0,
          why: 'Estimate for the life as it is now. When the gym habit is real, raise it. Guessing high gives a TDEE that is too big, and the plan will not work.',
        },
      },
      { say: 'Unsure between two factors? Pick the lower one. An estimate a little low shows up as faster loss than planned, a pleasant surprise.' },
      {
        say: 'Third mistake: counting an exercise session twice. The MET formula counts all energy, resting included. Subtract one MET for what was spent anyway.',
        board: {
          title: 'Net exercise energy',
          lines: [
            'Gross kcal = METs × kg × hours',
            'Net kcal = (METs − 1) × kg × hours',
            'Example: 3.5 METs, 70 kg, 1 hour',
            'Gross 245 · Net 2.5 × 70 × 1 = 175 kcal',
          ],
        },
      },
      {
        solve: {
          title: 'One more on your own: a bike ride',
          prompt: 'An 80 kg client cycles for 45 minutes at about 7 METs. Using `net kcal = (METs − 1) × kg × hours`, how many extra kcal did the ride add?',
          answer: 360,
          tolerance: 2,
          unit: 'kcal',
          hints: [
            '45 minutes is 0.75 hours. Net METs are 7 − 1 = 6.',
            '6 × 80 × 0.75 = ?',
          ],
          solution: 'Net METs = 7 − 1 = 6. Hours = 45 ÷ 60 = 0.75. Net kcal = 6 × 80 × 0.75 = 360 kcal. The gross figure would be 420; the extra 60 he would have burned sitting still.',
          after: 'Good. 360 kcal is real, but it is about one large bagel. Keep the scale of things in mind.',
        },
      },
      {
        lab: {
          title: 'The tracker against the metabolic cart',
          at: 2,
          intro: 'Come to the treadmill. Dev is wearing the mask and a wrist tracker. He will walk for 30 minutes and we will compare the two numbers.',
          steps: [
            { do: 'Start the 30-minute walk', see: 'Dev walks briskly. The cart reads his oxygen breath by breath; the tracker guesses from his pulse and wrist movement.' },
            {
              do: 'Read both totals',
              ask: 'The cart says 210 kcal in all. The tracker says 320. By roughly how much is the tracker high?',
              replies: ['About 50 percent', 'About 5 percent', 'It is low, not high'],
              right: 0,
              why: '320 − 210 = 110, and 110 ÷ 210 is about 0.52. A Stanford study of seven wrist devices found energy errors from about 27 to 93 percent.',
            },
            { do: 'Compare the heart rate readings', see: 'The tracker’s heart rate sits within a few beats of the chest strap. Trackers measure pulse fairly well; energy is the weak number.' },
            {
              do: 'Decide what to tell a client',
              ask: 'A client eats back every kcal his tracker says he burned. What do you suggest?',
              replies: ['Treat the tracker’s kcal as a rough guide and judge by the weight trend', 'Trust the tracker exactly', 'Throw the tracker away'],
              right: 0,
              why: 'Steps and pulse are useful, and the number keeps him moving. Its kcal figure is often high, so eating it all back can erase a deficit. The trend over weeks is the real test.',
            },
          ],
          record: 'Write one sentence on what a tracker is good for and one on what it is not.',
          after: 'A device that is wrong in the same direction is still useful for trends. Just never treat its kcal as truth.',
        },
      },
      { say: 'Trackers still have a job. Steps and heart rate are good for motivation and for trends. Just do not plan meals around their kcal figure.' },
      { say: 'Check your own work with a sanity range. Most adults have a TDEE between about 1,600 and 3,200 kcal. Far outside that, look for a slip.' },
      {
        check: {
          ask: 'You estimate a 5-foot-4 office worker’s TDEE at 4,100 kcal. What is the most likely cause?',
          replies: ['A unit slip or an activity factor set too high', 'She has a rare high metabolism', 'The equation only works for men', 'TDEE is always above 4,000'],
          right: 0,
          why: 'For a small, mostly seated adult that is far too high. Recheck the conversions and the factor before believing anything unusual about the person.',
        },
      },
      {
        say: 'A three-step self-check catches nearly every error. Do it every time, even when you feel sure.',
        board: {
          title: 'Check your own estimate',
          lines: [
            '1. Units: kg and cm, written down',
            '2. Sex term: + 5 for men, − 161 for women',
            '3. Sanity: TDEE roughly 1,600–3,200 for most adults',
            'Round to the nearest 50 kcal when you say it',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you subtract one MET when you add exercise to someone’s daily energy?',
          look: ['resting', 'twice', 'net', 'already'],
          model: 'The MET formula counts all the energy used during the session, including what the body would have burned at rest anyway. That resting part is already in the RMR, so I subtract one MET to count only the extra.',
        },
      },
      { pause: PAUSE },
      { say: 'Three slips to avoid: units, a hopeful activity factor and double-counted exercise. Catch those and your estimates are as good as estimates get.' },
    ],
    recap: [
      'Convert pounds to kilograms and inches to centimeters first, and write the converted numbers down.',
      'Choose the activity factor for the life the person lives now, not the one they plan.',
      'Count exercise as net energy: (METs − 1) × kg × hours, so rest is not counted twice.',
      'Wrist trackers read pulse fairly well but often overstate kcal; judge plans by the weight trend.',
    ],
    words: [
      { term: 'unit conversion', means: 'changing pounds to kilograms (÷ 2.2) or inches to centimeters (× 2.54)' },
      { term: 'activity factor', means: 'the multiplier from RMR to TDEE, from 1.2 (seated) to 1.9 (very hard training)' },
      { term: 'gross energy', means: 'all the energy used during an activity, resting energy included' },
      { term: 'net energy', means: 'only the extra energy an activity adds above rest' },
      { term: 'sanity check', means: 'a quick test that an answer is in a believable range' },
    ],
    homework: {
      deed: 'Estimate energy needs for two invented people, with self-checks',
      how: 'Invent two adults with ages, heights in inches and weights in pounds. For each, convert units, work out RMR with Mifflin–St Jeor, choose and justify an activity factor, and find TDEE. Add one exercise session each and work out its net kcal using the Compendium of Physical Activities. Show the three-step self-check under each. Keep the page.',
      link: 'https://pacompendium.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'exsc301-6',
    title: 'Practice: reading body size and body fat',
    minutes: 13,
    goals: [
      'Work out BMI in U.S. units and waist-to-height ratio accurately',
      'Compare DXA, bioimpedance and skinfolds and their errors',
      'Explain a body-composition result to a client without alarm',
    ],
    steps: [
      {
        say: 'In lesson 2 you met BMI and its limits. Today you practice the full set of measures and learn which to trust for what.',
        board: {
          title: 'EXSC 301 · Lesson 6: Body size and body fat',
          lines: [
            'BMI in pounds and inches',
            'Waist-to-height ratio',
            'Body-fat methods and their errors',
            'Saying results kindly',
          ],
        },
      },
      {
        say: 'In U.S. units BMI is 703 times weight in pounds, divided by height in inches squared. Square the height before you divide.',
        board: {
          title: 'Worked example: 160 lb, 5 ft 8 in',
          lines: [
            'Height: 5 × 12 + 8 = 68 in · 68² = 4,624',
            '703 × 160 = 112,480',
            '112,480 ÷ 4,624 = 24.3',
            'Healthy range (18.5–24.9)',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: BMI in U.S. units',
          prompt: 'A client is 5 ft 6 in and weighs 180 lb. Using `BMI = 703 × lb ÷ in²`, what is the BMI, to one decimal place?',
          answer: 29.0,
          tolerance: 0.1,
          hints: [
            '5 ft 6 in = 66 inches. 66² = 4,356.',
            '703 × 180 = 126,540. Divide by 4,356.',
          ],
          solution: '66 in squared is 4,356. 703 × 180 = 126,540. 126,540 ÷ 4,356 = 29.05 (29.0496…), so 29.0 to one decimal, in the overweight band. Waist size will tell us more.',
          after: 'The common slip is forgetting to square the height. A BMI over 100 tells you that happened.',
        },
      },
      { say: 'These bands are for adults. Children and teens use BMI-for-age percentiles on growth charts, and judging those is a pediatrician’s job.' },
      { say: 'Waist-to-height ratio is simple and useful: waist divided by height, both in the same units. A ratio under 0.5 is the target in current U.K. guidance.' },
      { say: 'Measure the waist halfway between the lowest rib and the top of the hip bone, on bare skin, after a normal breath out. Tape level, not tight.' },
      { say: 'Use a flexible tape and take two readings. If they differ by more than about half an inch, take a third and average the two closest.' },
      {
        solve: {
          title: 'One more: waist-to-height',
          prompt: 'The same client’s waist is 38 inches and her height is 66 inches. What is her waist-to-height ratio, to two decimal places?',
          answer: 0.58,
          tolerance: 0.01,
          hints: [
            'Divide the waist by the height, both in inches.',
            '38 ÷ 66 = ?',
          ],
          solution: '38 ÷ 66 = 0.576, about 0.58. That is above 0.5, which points to more central fat and more health risk than her BMI alone shows.',
          after: 'Two simple numbers, each with a limit, together say more than either alone.',
        },
      },
      {
        say: 'Now body fat itself. Each method has a known error, and none is exact. Use one method, the same way each time, and watch the change.',
        board: {
          title: 'Body-fat methods',
          lines: [
            'DXA scan: low-dose X-ray, fat, lean and bone; clinic',
            'Bioimpedance (BIA): a small current; quick, varies with water',
            'Skinfolds: calipers; good in skilled hands',
            'Error is often 3–5 percentage points for field methods',
          ],
        },
      },
      { say: 'DXA is the most precise of these, but it costs money and uses a small X-ray dose. In a gym you will mostly use a tape, and perhaps BIA.' },
      {
        lab: {
          title: 'Bioimpedance and water',
          at: 1,
          intro: 'Come to the signal bench. This handheld unit passes a tiny current through Dev. Water carries current, and fat does not. Watch what that means.',
          steps: [
            { do: 'Measure Dev in the morning', see: 'Fasted and rested, the unit reads 18.0 percent body fat.' },
            { do: 'Measure again after a hard workout', see: 'Sweaty and a little dehydrated, the reading jumps to 20.5 percent. Nothing about his fat changed in an hour.' },
            {
              do: 'Measure after he drinks a liter of water',
              ask: 'Water lowers the body’s resistance. What happens to the fat reading?',
              replies: ['It falls, because more water reads as more lean tissue', 'It rises sharply', 'Nothing at all'],
              right: 0,
              why: 'BIA estimates lean tissue from how easily current flows, and water helps it flow. More water reads as more lean mass, so the fat percentage falls.',
            },
            {
              do: 'Set a rule for clients',
              ask: 'How should a client use a home BIA scale?',
              replies: ['Same time, same conditions, and watch the trend over weeks', 'Weigh after every workout', 'Trust any single reading'],
              right: 0,
              why: 'Standard conditions, such as first thing in the morning after the bathroom, cut the noise. Even then, only a change over weeks means much.',
            },
          ],
          record: 'Write the conditions you would ask a client to keep for every BIA reading.',
          after: 'A tool that drifts with water is fine for trends under steady conditions, and poor for single readings.',
        },
      },
      {
        check: {
          ask: 'A client’s home scale said 28% fat on Monday and 26% on Tuesday. What is the best reading of that?',
          replies: ['Likely water and timing, not two points of fat lost in a day', 'She lost two percent fat overnight', 'The scale is broken', 'She gained muscle overnight'],
          right: 0,
          why: 'Fat does not change that fast. Hydration, food and timing move BIA readings. Look at weekly averages under the same conditions.',
        },
      },
      { say: 'Skinfolds are cheap and fair when the same trained person measures the same sites each time. Practice matters more than the caliper.' },
      { say: 'Results touch people. Say numbers plainly, give the range of error, and link them to health, not looks. Ask before you share them at all.' },
      {
        say: 'Use neutral words and a next step. Compare these two ways to give the same result.',
        board: {
          title: 'Saying the same result two ways',
          lines: [
            'Poor: "You are obese and your fat is too high."',
            'Better: "Your waist is 38 inches, above the 0.5 ratio."',
            '"That is linked to blood pressure and blood sugar."',
            '"Would you like to talk about what could help?"',
          ],
        },
      },
      {
        check: {
          ask: 'Which measure best shows where fat is carried on the body?',
          replies: ['BMI', 'Waist or waist-to-height ratio', 'Height alone', 'Shoe size'],
          right: 1,
          why: 'BMI uses only weight and height, so it cannot show where fat sits. Waist measures capture belly fat, which carries more risk.',
        },
      },
      {
        note: {
          prompt: 'Write how you would tell a client that their waist-to-height ratio is 0.58, in two kind and clear sentences.',
          example: 'Your waist-to-height ratio is 0.58; under 0.5 is the healthy target. Many people bring it down with activity and food changes, and I can help if you would like.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure the same way every time, report with a range, and talk about health. That is what makes body numbers useful instead of hurtful.' },
    ],
    recap: [
      'BMI in U.S. units is 703 × lb ÷ in²; square the height first.',
      'Waist-to-height ratio under 0.5 is a simple target; measure the waist at the same place each time.',
      'DXA, BIA and skinfolds all have error; BIA moves with hydration, so keep conditions the same and watch trends.',
      'Share results only with permission, in neutral words, linked to health and a next step.',
    ],
    words: [
      { term: 'waist-to-height ratio', means: 'waist divided by height; under 0.5 is the usual target' },
      { term: 'DXA', means: 'dual-energy X-ray absorptiometry: a scan that measures fat, lean and bone mass' },
      { term: 'bioimpedance (BIA)', means: 'estimating body fat from how easily a small current passes through the body' },
      { term: 'skinfold', means: 'a pinch of skin and fat measured with calipers to estimate body fat' },
      { term: 'lean mass', means: 'everything in the body that is not fat: muscle, organs, bone and water' },
      { term: 'measurement error', means: 'how far a method’s reading can be from the true value' },
    ],
    homework: {
      deed: 'Take your own waist and height and work out BMI and the ratio',
      how: 'Measure your own height and waist as the lesson showed, on bare skin after a normal breath out. Weigh yourself first thing in the morning. Work out your BMI in U.S. units and your waist-to-height ratio, and write each with one sentence on what it can and cannot tell you. Skip the weighing if numbers on a scale are hard for you; the ratio alone is enough.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'exsc301-7',
    title: 'Practice: building a deficit someone can live with',
    minutes: 14,
    goals: [
      'Set a modest deficit, a safe calorie floor and a protein target',
      'Split a deficit between food and movement',
      'Rewrite a crash plan into one a person can keep',
    ],
    steps: [
      {
        say: 'In lesson 3 you learned the deficit and what the trials show. Today you build real plans, and you learn to spot a plan that will fail.',
        board: {
          title: 'EXSC 301 · Lesson 7: A deficit that lasts',
          lines: [
            'How big a deficit',
            'Floors no plan should go below',
            'Protein and strength to keep muscle',
            'Splitting the deficit: food and movement',
          ],
        },
      },
      { say: 'Aim for losing about half to one percent of body weight a week. For most people that is a deficit of roughly 300 to 750 kcal a day.' },
      { say: 'Bigger bodies lose more pounds at the same percent. At 1 percent a week, a 300 lb person loses 3 lb and a 140 lb person 1.4 lb.' },
      {
        say: 'Two floors protect people. Below them, nutrient needs are hard to meet and muscle loss climbs.',
        board: {
          title: 'Floors and limits',
          lines: [
            'U.S. guideline plans: about 1,200–1,500 kcal women,',
            '  1,500–1,800 kcal men, for adults losing weight',
            'Under 800 kcal/day: very low-calorie, medical only',
            'Children, pregnancy, eating-disorder history: refer',
          ],
        },
      },
      { say: 'Those ranges come from the 2013 U.S. adult obesity guideline by the AHA, ACC and The Obesity Society. A dietitian may set others for a person.' },
      {
        say: 'Protein protects muscle in a deficit. Evidence supports about 1.2 to 1.6 grams per kilogram a day, with strength training two or more days a week.',
        board: {
          title: 'Worked example: protein',
          lines: [
            'Client: 90 kg, losing weight, lifting twice a week',
            'Target: 1.3 g/kg → 90 × 1.3 = 117 g a day',
            'About 117 × 4 = 468 kcal from protein',
            'Spread over meals: about 25–40 g each',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a protein target',
          prompt: 'A 75 kg client is losing weight and strength training. You choose 1.4 grams of protein per kilogram per day. How many grams of protein a day is that?',
          answer: 105,
          tolerance: 1,
          unit: 'g/day',
          hints: [
            'Multiply body weight in kilograms by the grams per kilogram.',
            '75 × 1.4 = ?',
          ],
          solution: '75 × 1.4 = 105 grams a day, about 420 kcal from protein. That could be about 30 grams at each of three meals and a 15-gram snack. People with kidney disease should ask their doctor first.',
          after: 'Then turn grams into food: eggs, yogurt, beans, fish, chicken, tofu. A number nobody can picture never gets eaten.',
        },
      },
      { say: 'Spread protein through the day. Many people eat little at breakfast and a lot at dinner; moving some earlier helps fullness too.' },
      { say: 'Now split the deficit. Taking all of it from food can feel harsh. Moving a little more lets someone eat a bit more and keeps their muscle working.' },
      { say: 'Use net exercise energy from lesson 5, and keep the walking easy enough to do every day. Brisk walking is about 3.5 METs.' },
      {
        solve: {
          title: 'One more: minutes of walking',
          prompt: 'A 75 kg client wants a 500 kcal daily deficit: 350 from food and the rest from brisk walking at 3.5 METs. Using `net kcal = (METs − 1) × kg × hours`, how many minutes of walking a day?',
          answer: 48,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Walking must supply 500 − 350 = 150 kcal. Net METs are 2.5.',
            '2.5 × 75 = 187.5 kcal an hour. 150 ÷ 187.5 = 0.8 hours. Turn that into minutes.',
          ],
          solution: 'Walking must give 150 kcal. Net = 2.5 × 75 = 187.5 kcal per hour. 150 ÷ 187.5 = 0.8 hours = 48 minutes. Two 24-minute walks work just as well.',
          after: 'Forty-eight minutes sounds like a lot. Split it, or trim the food side a little. Plans bend to lives.',
        },
      },
      {
        check: {
          ask: 'A 68 kg woman’s TDEE is 1,900 kcal. She asks for a 1,000 kcal plan to lose fast. What is the best response?',
          replies: ['Explain the floor and build a plan near 1,400–1,500 kcal with activity', 'Agree, faster is better', 'Tell her to stop eating breakfast', 'Give her 600 kcal and say nothing'],
          right: 0,
          why: 'A 1,000 kcal plan is below the guideline floor and hard to sustain. A deficit of about 400–500 kcal plus walking and strength work is safer and lasts.',
        },
      },
      {
        say: 'Spot a crash plan by its red flags. Each one predicts that a person quits, loses muscle or gets hurt.',
        board: {
          title: 'Red flags in a plan',
          lines: [
            'Very low kcal, or whole food groups banned',
            'A promise: "20 lb in a month"',
            'Daily hard exercise from a standing start',
            'No protein target, no strength work',
            'Pills or "detox" products sold with it',
          ],
        },
      },
      { say: 'Your job with a crash plan is not to mock it. Keep what the person wants, a result, and swap in a plan that can actually get there.' },
      {
        code: {
          title: 'Rewrite a crash plan',
          kind: 'write',
          prompt: 'A client found this plan online. Rewrite it as a safe plan for one week: a modest deficit, a protein target, strength training and walking. Write it to the client, plainly.',
          starter: 'Eat 800 calories a day, cut out all carbs and run every day until you lose 20 pounds this month.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Drops the 800-calorie target', lacks: '\\b800\\b' },
            { name: 'Gives a protein target', uses: '\\bprotein\\b', flags: 'i' },
            { name: 'Includes strength training', uses: '\\b(strength|weights|resistance)\\b', flags: 'i' },
            { name: 'Includes walking or another easy activity', uses: '\\b(walk|walking|cycle|cycling|swim|swimming)\\b', flags: 'i' },
            { name: 'Promises no fast result', lacks: '20 pounds this month', flags: 'i' },
          ],
          hints: [
            'Start with the calorie target: about 400–500 below the TDEE, and above the floor.',
            'Add protein in grams, two strength sessions, and walking on most days.',
            'End with what to expect: about half to one pound a week, and a check-in.',
          ],
          solution: 'This week, aim for about 1,700 calories a day, roughly 500 below what you burn. Keep carbs, and build each meal around protein, about 110 grams a day in all. Do two short strength sessions with weights on Monday and Thursday. Walk 30 minutes on five days. Expect about half a pound to a pound a week, not more. We will check in next week and adjust together.',
          review: 'The professor looks for a modest deficit above the floor, a protein target, strength work, easy daily activity, a realistic rate, and a warm, plain tone.',
          after: 'That plan is less exciting and far more likely to work. Excitement is not a strategy.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a protein target and strength training belong in every weight-loss plan?',
          look: ['muscle', 'lean', 'deficit', 'protein'],
          model: 'In a calorie deficit the body can break down muscle as well as fat. Enough protein and regular strength work signal the body to keep muscle, so more of the weight lost is fat and strength and metabolism hold up better.',
        },
      },
      {
        check: {
          ask: 'Which plan is most likely to be kept for six months?',
          replies: ['A 1,000 kcal plan with no carbs', 'A 450 kcal deficit, foods the client likes, walking and two lifts a week', 'Juice only on weekdays', 'Two hours of cardio a day'],
          right: 1,
          why: 'A modest deficit built from foods the person enjoys, with doable activity, is the plan people keep. Keeping it is what produces results.',
        },
      },
      { pause: PAUSE },
      { say: 'A good plan looks almost boring on paper: modest numbers, real food, protein, two lifts, daily walking. Boring plans are the ones that last.' },
    ],
    recap: [
      'Aim for about 0.5–1% of body weight a week, usually a 300–750 kcal daily deficit.',
      'Keep adult plans above the guideline floors; under 800 kcal a day is for medical supervision only.',
      'Protein of about 1.2–1.6 g/kg a day with strength work twice a week protects muscle.',
      'Split the deficit between food and movement, and rewrite crash plans into ones a person can keep.',
    ],
    words: [
      { term: 'calorie floor', means: 'an intake below which a plan should not go without medical care' },
      { term: 'very low-calorie diet', means: 'under about 800 kcal a day; used only under medical supervision' },
      { term: 'protein target', means: 'grams of protein a day, often 1.2–1.6 g per kg body weight when losing weight' },
      { term: 'crash diet', means: 'a severe, short-term plan that is hard to keep and costs muscle' },
      { term: 'rate of loss', means: 'how fast weight comes off, often given as a percent of body weight a week' },
    ],
    homework: {
      deed: 'Write a one-week sample plan for an invented client',
      how: 'Invent an adult with a weight, height, age and job. Work out the TDEE, set a 400–600 kcal deficit that stays above the floor, choose a protein target in grams, split the deficit between food and walking, and add two strength sessions. Write it as a one-page plan in plain words a client could follow. Use an invented person, never a real one.',
      link: 'https://www.niddk.nih.gov/bwp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'exsc301-8',
    title: 'Practice: reading the scale and tracking progress',
    minutes: 13,
    goals: [
      'Smooth daily weights into a weekly average and a rate of loss',
      'Explain day-to-day swings, plateaus and the slowing of loss',
      'Track more than the scale: waist, strength, habits and how a person feels',
    ],
    steps: [
      {
        say: 'Today is reading the results. The scale is a noisy instrument, and you will learn to hear the signal under the noise.',
        board: {
          title: 'EXSC 301 · Lesson 8: Reading progress',
          lines: [
            'Why daily weight jumps around',
            'Weekly averages and the trend',
            'Plateaus: real or not?',
            'Measures beyond the scale',
          ],
        },
      },
      { say: 'Body weight can swing one to two kilograms, two to four pounds, from day to day with no change in fat at all.' },
      {
        say: 'The swings are mostly water and the contents of the gut. Each gram of stored carbohydrate holds about three grams of water.',
        board: {
          title: 'What moves the scale day to day',
          lines: [
            'Salt: more water held for a day or two',
            'Carbohydrate stores: about 3 g of water per gram',
            'Food and fluid not yet passed',
            'Hormonal cycles, hard workouts, poor sleep',
          ],
        },
      },
      { say: 'So never judge a plan by one weigh-in. Weigh under the same conditions, first thing after the bathroom, and average the week.' },
      { say: 'Some people find daily weighing upsetting. Weekly weighing works too, and some should not weigh at all. Ask what works for them.' },
      {
        solve: {
          title: 'A week of weigh-ins',
          prompt: 'A client’s morning weights this week are 182.4, 181.0, 183.2, 182.0, 181.6, 180.8 and 182.6 lb. What is the weekly average, to one decimal place?',
          answer: 181.9,
          tolerance: 0.1,
          unit: 'lb',
          hints: [
            'Add all seven numbers, then divide by 7.',
            'The total is 1,273.6. Divide by 7.',
          ],
          solution: 'Sum = 182.4 + 181.0 + 183.2 + 182.0 + 181.6 + 180.8 + 182.6 = 1,273.6. 1,273.6 ÷ 7 = 181.94, about 181.9 lb. Wednesday’s 183.2 was noise; the average hides it.',
          after: 'The average is the number you discuss. The daily ones are just data.',
        },
      },
      {
        solve: {
          title: 'The rate of loss',
          prompt: 'Next week her average is 180.6 lb, down from 181.9. What percent of body weight did she lose this week? Divide the change by last week’s average. Give it to one decimal place.',
          answer: 0.7,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The change is 181.9 − 180.6 = 1.3 lb.',
            '1.3 ÷ 181.9 = 0.0071. Turn that into a percent.',
          ],
          solution: '181.9 − 180.6 = 1.3 lb. 1.3 ÷ 181.9 = 0.0071, or about 0.7 percent a week. That is inside the 0.5–1 percent target: the plan is working.',
          after: 'Right in range. A good week to say so out loud.',
        },
      },
      { say: 'If loss runs faster than about one percent a week for weeks, check for too little food. Too fast costs muscle and rarely lasts.' },
      {
        say: 'Is it a plateau? Look at at least three weeks of averages and the waist, and check whether the plan was really followed.',
        board: {
          title: 'Plateau check',
          lines: [
            'Three or more weeks of flat weekly averages',
            'Waist also flat? (Fat loss can hide behind water)',
            'Has intake crept up or activity crept down?',
            'Smaller body → lower TDEE: re-estimate it',
          ],
        },
      },
      {
        check: {
          ask: 'A client’s weight is flat for one week after a big salty dinner and a hard leg day. What do you say?',
          replies: ['That is likely water; give it two more weeks before changing anything', 'The plan has failed; cut 500 more kcal', 'Stop strength training', 'Weigh three times a day'],
          right: 0,
          why: 'Salt and a hard workout both make the body hold water for a few days. One flat week says nothing. Three flat weeks of averages is a real plateau worth acting on.',
        },
      },
      { say: 'A real plateau is normal. As people lose weight their TDEE falls, so the same plan slowly stops being a deficit. That is the body adapting.' },
      {
        say: 'Then the fix is small: re-estimate TDEE at the new weight, trim 100 to 200 kcal or add movement, or choose a maintenance break. Never a crash.',
      },
      { say: 'A maintenance break of a week or two, eating at TDEE, does not undo progress. It can ease hunger and make the next stretch easier.' },
      {
        say: 'Track more than the scale. These measures often improve when weight is stuck, and they keep people going.',
        board: {
          title: 'Beyond the scale',
          lines: [
            'Waist, monthly, at the same place',
            'Strength: weights lifted, sets, reps',
            'Fitness: a timed walk or resting pulse',
            'Habits kept: days walked, meals with protein',
            'Sleep, energy, mood, how clothes fit',
          ],
        },
      },
      {
        check: {
          ask: 'Over six weeks a client’s weight dropped 2 lb, her waist 2 inches, and her squat went up 30 lb. What happened most likely?',
          replies: ['She lost fat and gained some muscle; real progress', 'Nothing changed', 'She lost only water', 'The tape measure is broken'],
          right: 0,
          why: 'A smaller waist with little change in weight and rising strength points to fat lost and some muscle gained, often called recomposition. The scale alone missed it.',
        },
      },
      {
        note: {
          prompt: 'List the four measures you would track for a client for twelve weeks, and how often you would take each.',
          example: 'Weight, daily with a weekly average; waist, monthly; squat and push-ups, every two weeks; days walked, daily on a checklist.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 2 is done. You can estimate, measure, plan and track, and you can catch your own mistakes. Next unit, we take those skills to work.' },
    ],
    recap: [
      'Daily weight swings of 1–2 kg are mostly water and gut contents; average the week under the same conditions.',
      'The rate of loss is the change in weekly averages divided by body weight; 0.5–1% a week is the usual target.',
      'Call a plateau only after about three flat weeks; re-estimate TDEE and make a small change.',
      'Track waist, strength, fitness, habits and well-being alongside the scale.',
    ],
    words: [
      { term: 'weekly average', means: 'the mean of a week’s daily weights, used to see the real trend' },
      { term: 'water weight', means: 'weight that comes and goes with salt, carbohydrate stores and hydration' },
      { term: 'plateau', means: 'a stretch of weeks with no change in the weight trend' },
      { term: 'recomposition', means: 'losing fat while gaining muscle, so weight changes little' },
      { term: 'diet break', means: 'a planned stretch of eating at maintenance during a long weight-loss effort' },
    ],
    homework: {
      deed: 'Build a progress-tracking sheet with a weekly average',
      how: 'In Google Sheets or any spreadsheet, make columns for date, morning weight, weekly average, waist, a strength lift and days walked. Fill it with two weeks of invented data for a client, including a few noisy days. Add a formula for each weekly average and for the percent change between weeks. Write one line under it saying what the trend shows.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'exsc301-9',
    title: 'On the job: the intake at a workplace wellness program',
    minutes: 14,
    goals: [
      'Run a pre-exercise screening with the PAR-Q+ and know when to stop and refer',
      'Get informed consent and keep a client’s health details private',
      'Turn a vague wish into SMART goals and write an intake summary',
    ],
    steps: [
      {
        say: 'Unit 3 takes your skills to work. Each lesson is a real kind of case. Today: your first client in a company’s wellness program.',
        board: {
          title: 'EXSC 301 · Lesson 9: The intake',
          lines: [
            'The case: a new client in a 12-week program',
            'Screening before exercise',
            'Consent and privacy',
            'Goals, and the intake summary',
          ],
        },
      },
      { say: 'Here is the case. Maria Reyes is 46, an office manager, and has signed up for her employer’s 12-week program. She is invented, as all our cases are.' },
      { say: 'She says, "I want to lose some weight and have more energy." That is a good start and not yet a plan. The intake turns it into one.' },
      {
        say: 'Every intake has the same papers. Many programs use these, on paper or in an app.',
        board: {
          title: 'The intake papers',
          lines: [
            'Screening: the PAR-Q+ (Physical Activity Readiness)',
            'Health history: conditions, medicines, injuries',
            'Informed consent: what we do, the risks, her rights',
            'Goals and baseline measures',
          ],
        },
      },
      { say: 'The PAR-Q+ starts with seven yes-or-no questions about the heart, chest pain, dizziness, other conditions, medicines and joints.' },
      { say: 'All "no" answers: she can usually start a gradual program. Any "yes": she completes the follow-up pages, which say whether to see a doctor first.' },
      {
        say: 'ACSM’s screening asks the same thing three ways. Symptoms always come first: they mean stop and see a doctor.',
        board: {
          title: 'ACSM pre-participation screening',
          lines: [
            '1. Does she exercise regularly now?',
            '2. Known heart, metabolic or kidney disease?',
            '3. Signs or symptoms, such as chest pain on effort?',
            'Symptoms → medical clearance before exercise',
          ],
        },
      },
      {
        lab: {
          title: 'Reviewing Maria’s intake',
          at: 0,
          intro: 'Come to the demonstration table. Maria’s forms are here. Dev will answer for her. Read them as you would on the job.',
          steps: [
            { do: 'Read her PAR-Q+', see: 'Two "yes" answers: her doctor has said she has high blood pressure, and she takes a daily prescribed pill for it. Everything else is "no".' },
            {
              do: 'Decide the next step',
              ask: 'What do you do with those two "yes" answers?',
              replies: ['Have her complete the PAR-Q+ follow-up pages for them', 'Ignore them, since her pressure is controlled', 'Refuse her a place in the program'],
              right: 0,
              why: 'The follow-up pages ask about her blood pressure and medicine and say whether she can start or should see her doctor first. You follow the tool, not a guess.',
            },
            { do: 'Take her resting blood pressure', see: 'Seated after five quiet minutes, the cuff reads 132/84. Her pulse is 76.' },
            {
              do: 'Listen to her history',
              ask: 'Then she says, "I get a tight feeling in my chest on the stairs." What now?',
              replies: ['Pause exercise plans and ask her to see her doctor before starting', 'Start her on light walking', 'Tell her it is just being out of shape'],
              right: 0,
              why: 'Chest tightness on effort is a symptom that could be the heart. That is a stop sign: no program until a doctor has seen her. Say it calmly and clearly.',
            },
          ],
          record: 'Write how you would tell Maria, kindly, that she needs to see her doctor before starting.',
          after: 'Screening is not paperwork for its own sake. That one sentence about the stairs is what the forms are for.',
        },
      },
      { say: 'Say her doctor clears her a week later, with a note to start gently. Now consent: explain the program, the risks and that she may stop at any time.' },
      {
        say: 'Then privacy. Health details are hers. Even where no law requires it, treat them as confidential.',
        board: {
          title: 'Privacy on the job',
          lines: [
            'Collect only what you need for the program',
            'Store it locked or in a secured, password-protected app',
            'HIPAA covers health plans and most care providers',
            'Her employer sees group results only, never hers',
          ],
        },
      },
      {
        check: {
          ask: 'Maria’s manager asks you how much weight she has lost. What do you say?',
          replies: ['That you cannot share an individual’s results', 'Her exact weight, since the company pays', 'Only her BMI', 'Ask Maria later and tell him then'],
          right: 0,
          why: 'Individual health data belongs to the client. Wellness programs report only grouped results to employers. Share hers only if she gives written permission.',
        },
      },
      {
        solve: {
          title: 'Maria’s starting estimate',
          prompt: 'Maria is 77 kg, 163 cm and 46 years old. Using Mifflin–St Jeor for women (`10 × kg + 6.25 × cm − 5 × age − 161`) and an activity factor of 1.375, what is her TDEE in kcal per day?',
          answer: 1922,
          tolerance: 15,
          unit: 'kcal/day',
          hints: [
            '770 + 6.25 × 163 (= 1018.75) − 230 − 161 = RMR.',
            'RMR is 1397.75. Multiply by 1.375.',
          ],
          solution: '10 × 77 = 770; 6.25 × 163 = 1018.75; 5 × 46 = 230. RMR = 770 + 1018.75 − 230 − 161 = 1397.75. TDEE = 1397.75 × 1.375 = 1921.9, about 1,900 kcal a day.',
          after: 'Round it to about 1,900 when you write it down. Precision beyond that is pretend.',
        },
      },
      { say: 'Now goals. "Lose weight and have more energy" is a wish. SMART goals are specific, measurable, achievable, relevant and time-bound.' },
      {
        say: 'Turn her wish into goals she controls, plus one outcome to watch.',
        board: {
          title: 'Maria’s goals, SMART',
          lines: [
            'Walk 20 minutes at lunch, 4 days a week, for 4 weeks',
            'Protein at breakfast on 5 days a week',
            'Lights out by 10:30 on weeknights',
            'Outcome to watch: waist and energy at week 12',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a SMART goal?',
          replies: ['Get healthier', 'Walk 20 minutes after lunch on four weekdays for the next month', 'Never eat sugar', 'Lose a lot of weight soon'],
          right: 1,
          why: 'It says what, how much, how often and for how long, and she can do it whatever the scale says. The others are vague or absolute.',
        },
      },
      { say: 'Last, the intake summary: a short note in the client file so anyone on the team knows where she stands. Facts first, then the plan.' },
      {
        note: {
          prompt: 'Write a four-line intake summary for Maria: screening result, measures, goals and the next appointment.',
          example: 'PAR-Q+: high BP, controlled; cleared by her doctor 3/2. BP 132/84, waist 36 in, TDEE ~1,900. Goals: lunch walks 4×/wk, protein breakfast. Next check-in: 2 weeks.',
        },
      },
      { pause: PAUSE },
      { say: 'Screen, get consent, protect privacy, set goals she controls, write it down. Do that well and the next twelve weeks go smoothly.' },
    ],
    recap: [
      'Screen everyone before exercise with the PAR-Q+; any "yes" leads to its follow-up pages, and symptoms mean a doctor first.',
      'Get informed consent, collect only what you need, keep it secure, and report only group results to an employer.',
      'Turn wishes into SMART goals about behaviors the client controls, with one outcome to watch.',
      'Write a short intake summary: screening, measures, goals and the next step.',
    ],
    words: [
      { term: 'PAR-Q+', means: 'the Physical Activity Readiness Questionnaire for Everyone, a pre-exercise screening form' },
      { term: 'medical clearance', means: 'a doctor’s approval to begin an exercise program' },
      { term: 'informed consent', means: 'a client’s agreement after being told what a program involves and its risks' },
      { term: 'HIPAA', means: 'the U.S. law protecting health information held by health plans and most care providers' },
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'intake summary', means: 'a short note recording a new client’s screening, measures and plan' },
    ],
    homework: {
      deed: 'Complete the PAR-Q+ for yourself and write three SMART goals',
      how: 'Download the free PAR-Q+ and answer it honestly for yourself. If any answer is "yes", read its follow-up pages and do what they say, which may be seeing your doctor before more exercise. Then write three SMART goals about habits you control and one outcome to watch, as if you were your own client. Keep the page.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'exsc301-10',
    title: 'On the job: a gym client at a plateau',
    minutes: 13,
    goals: [
      'Read a client’s check-in spreadsheet and food log for the real cause of a stall',
      'Use the Nutrition Facts label to correct portion errors',
      'Write a check-in message that is honest, kind and specific',
    ],
    steps: [
      {
        say: 'Today’s case comes from a gym. A client has stopped losing weight and is frustrated. You have his spreadsheet, his food log and a phone.',
        board: {
          title: 'EXSC 301 · Lesson 10: The plateau',
          lines: [
            'The case: Jamal, stuck for four weeks',
            'Reading the check-in sheet',
            'Food logs and labels',
            'Writing back to the client',
          ],
        },
      },
      { say: 'Jamal Carter is 34 and works in sales. He lost 12 pounds in his first ten weeks, and for four weeks his weekly averages have barely moved.' },
      { say: 'He writes, "I’m doing everything right and nothing is happening." Take that seriously. Then look at the data before you answer.' },
      { say: 'Start with what he has done well. He has logged for fourteen weeks and lost 12 pounds. That deserves saying before anything else.' },
      {
        say: 'Open his check-in sheet. A good one shows weekly averages, the waist and the habits side by side, so patterns jump out.',
        board: {
          title: 'Jamal’s check-in sheet, weeks 11–14',
          lines: [
            'Weekly average: 196.2 · 196.0 · 196.4 · 195.9 lb',
            'Waist: 38.5 in, unchanged',
            'Workouts: 3 · 3 · 2 · 3 a week',
            'Food log: weekdays full, weekends mostly blank',
          ],
        },
      },
      { say: 'Four flat weeks with a flat waist: a real plateau, by the rule from lesson 8. And the blank weekends are the first clue.' },
      {
        solve: {
          title: 'The weekend drift',
          prompt: 'Asked, Jamal guesses he eats about 1,900 kcal on weekdays and 2,900 on Saturday and Sunday. What is his average daily intake across the week?',
          answer: 2186,
          tolerance: 5,
          unit: 'kcal/day',
          hints: [
            'Weekday total: 1,900 × 5. Weekend total: 2,900 × 2.',
            '9,500 + 5,800 = 15,300 kcal a week. Divide by 7.',
          ],
          solution: '1,900 × 5 = 9,500 and 2,900 × 2 = 5,800. The week is 15,300 kcal, or 15,300 ÷ 7 ≈ 2,186 kcal a day. His new TDEE at 196 lb is about 2,200, so his deficit is almost gone.',
          after: 'Two days can erase five. That is the most common plateau there is.',
        },
      },
      { say: 'The second clue is in the log itself. People tend to under-report what they eat, often by a fifth or more, without meaning to.' },
      {
        say: 'The usual gaps are small and add up. Check these before blaming metabolism.',
        board: {
          title: 'What food logs miss',
          lines: [
            'Cooking oil, butter, dressings and sauces',
            'Drinks: juice, sugary coffee, alcohol',
            'Bites, tastes and finishing a child’s plate',
            'Portions guessed by eye instead of weighed',
            'Weekends, holidays and eating out',
          ],
        },
      },
      {
        say: 'The Nutrition Facts label fixes portion errors. Calories are per serving, and the serving is often smaller than what people eat.',
        board: {
          title: 'Reading a Nutrition Facts label',
          lines: [
            'Serving size and servings per container, at the top',
            'Calories: per serving, not per package',
            'Protein, fiber and added sugars, in grams',
            '% Daily Value assumes a 2,000-kcal day',
          ],
        },
      },
      {
        solve: {
          title: 'Reading the label',
          prompt: 'Jamal logs "one serving" of tortilla chips at 150 kcal. The label says a serving is 28 g. He weighs what he actually eats: 85 g. How many kcal did he eat?',
          answer: 455,
          tolerance: 5,
          unit: 'kcal',
          hints: [
            'How many servings is 85 g? Divide by 28.',
            '85 ÷ 28 ≈ 3.04 servings. Multiply by 150.',
          ],
          solution: '85 ÷ 28 = 3.04 servings. 3.04 × 150 ≈ 455 kcal, about 300 more than he logged. A kitchen scale for two weeks teaches the eye what a serving looks like.',
          after: 'That one bowl eats more than half of a 500 kcal daily deficit. Weigh portions for two weeks, then estimate.',
        },
      },
      {
        check: {
          ask: 'What is the best first change to suggest for Jamal?',
          replies: ['Plan two weekend meals ahead and log weekends for two weeks', 'Cut weekdays to 1,200 kcal', 'Add a two-hour run every day', 'Stop logging altogether'],
          right: 0,
          why: 'The data point to the weekends. One small, specific change aimed at the real cause beats a harsh cut that he will not keep.',
        },
      },
      { say: 'Also re-estimate his TDEE at his new weight. He is 12 pounds lighter, so his needs dropped by roughly 100 kcal a day too.' },
      { say: 'Together: weekend drift plus a smaller body. Neither is his fault, and both are fixable with small changes he chooses.' },
      {
        check: {
          ask: 'Jamal says, "Maybe my metabolism is broken." What is the most accurate reply?',
          replies: [
            'It slows a little as you lose weight, but the weekends look like the bigger factor',
            'Yes, it is broken for good',
            'Metabolism never changes',
            'You need a supplement to fix it',
          ],
          right: 0,
          why: 'Lower body weight and some adaptation do lower energy use, but not enough to explain a stall like this. The intake data points elsewhere. Be honest about both.',
        },
      },
      { say: 'Now write back. Thank him for the data, show what you see without blame, ask a question, and offer one small change for the next two weeks.' },
      {
        code: {
          title: 'The check-in message',
          kind: 'write',
          prompt: 'Write Jamal a short check-in message: thank him, explain the weekend pattern without blame, suggest one specific change for two weeks, and ask him a question.',
          starter: 'You are cheating on weekends. Stop it.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Mentions the weekends', uses: '\\bweekends?\\b', flags: 'i' },
            { name: 'Asks him a question', uses: '\\?' },
            { name: 'Gives a time frame for the change', uses: '\\b(two weeks|2 weeks|fortnight|next week|14 days)\\b', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(cheat|cheating|lazy|fail|failed|fault)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks: the data he logged is what made this clear.',
            'Name the pattern as a fact: weekday intake is on target, weekends run about 1,000 higher.',
            'Offer one change for two weeks, then ask how that sounds to him.',
          ],
          solution: 'Hi Jamal, thanks for logging so carefully. It made the picture clear. Your weekdays are right on target. Weekends run about 1,000 calories higher, which nearly cancels the week’s deficit. That is very common and easy to work on. For the next two weeks, could you plan Saturday and Sunday dinners ahead and log those two days too? Which weekend meal do you think would be easiest to plan first?',
          review: 'The professor looks for thanks, the pattern stated as a fact without blame, one specific change with a time frame, and a genuine question.',
          after: 'He will read that and feel helped, not caught. People keep going when they feel helped.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why look at the data before answering a client who says nothing is working?',
          look: ['data', 'pattern', 'cause', 'blame'],
          model: 'Feelings about progress are real but the cause is usually in the data, like a weekend pattern or portion errors. Looking first lets me name a specific cause and a small fix instead of guessing or blaming.',
        },
      },
      { pause: PAUSE },
      { say: 'Data first, kindness always, one change at a time. That is most of coaching a plateau.' },
    ],
    recap: [
      'Confirm a plateau with several flat weekly averages and the waist, then look for the cause in the data.',
      'Weekends, drinks, oils and guessed portions are the usual gaps; food logs often under-report.',
      'Calories on a label are per serving; weigh portions for a while to correct the eye.',
      'Write back with thanks, the pattern without blame, one specific change and a question.',
    ],
    words: [
      { term: 'check-in sheet', means: 'a spreadsheet of a client’s weekly averages, measures and habits' },
      { term: 'under-reporting', means: 'logging less food than was actually eaten' },
      { term: 'serving size', means: 'the amount the label’s numbers refer to, not always what people eat' },
      { term: 'Nutrition Facts label', means: 'the U.S. panel on packaged food listing kcal and nutrients per serving' },
      { term: 'weekend drift', means: 'eating more on weekends, enough to cancel a weekday deficit' },
    ],
    homework: {
      deed: 'Weigh three foods and compare them with their labels',
      how: 'Choose three packaged foods you eat often, such as cereal, chips or peanut butter. Serve yourself your usual amount, weigh it on a kitchen scale (or use measuring cups), and compare it with the label’s serving size. Work out the kcal you really eat for each. Write a three-row table and one sentence on what surprised you.',
      link: 'https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'exsc301-11',
    title: 'On the job: the clinic team and a patient on medication',
    minutes: 14,
    goals: [
      'Describe each role on a medical weight-management team',
      'Adapt exercise for a patient on a GLP-1 medicine, protecting muscle',
      'Record a session in a SOAP note and report concerns to the prescriber',
    ],
    steps: [
      {
        say: 'Today you work in a clinic. A doctor has referred a patient to the weight-management program, and you are the exercise member of the team.',
        board: {
          title: 'EXSC 301 · Lesson 11: The clinic team',
          lines: [
            'The case: a patient starting a GLP-1 medicine',
            'Who does what on the team',
            'Protecting muscle and handling side effects',
            'The SOAP note',
          ],
        },
      },
      { say: 'Linda Park is 58, invented as always. Her BMI is 36 and she has prediabetes. Her doctor has prescribed semaglutide, a weekly GLP-1 injection.' },
      { say: 'Her doctor’s goal is about 10 percent weight loss in a year and better blood sugar. Your goal inside that: keep her strong and moving.' },
      {
        say: 'Each person on the team has a lane. Good teams talk often and stay in their own lane.',
        board: {
          title: 'The team',
          lines: [
            'Physician: diagnosis, medicines, doses, lab tests',
            'Registered dietitian (RDN): nutrition therapy',
            'Exercise physiologist: activity and strength',
            'Behavioral health: habits, mood, eating patterns',
            'The patient: the one who decides',
          ],
        },
      },
      { say: 'The referral tells you what you need: her diagnoses, her medicines, any limits on activity, and the doctor’s goal for the program.' },
      { say: 'If the referral leaves something out, like a joint problem or a limit on effort, ask the doctor’s office. Never fill a gap with a guess.' },
      { say: 'GLP-1 medicines cut appetite a great deal. That helps her eat less, and it also makes it easy to eat too little protein.' },
      { say: 'In trial body scans, roughly a quarter to two-fifths of the weight lost on these medicines was lean mass. Keeping muscle is your main job.' },
      {
        say: 'So her plan leans on strength. The RDN sets her protein; you build the training and help her keep at it.',
        board: {
          title: 'Exercise plan on a GLP-1 medicine',
          lines: [
            'Strength work 2–3 days a week, all major muscles',
            'Walking most days, building toward 150 min a week',
            'Small meals with protein before sessions, per the RDN',
            'Fluids: nausea and low intake raise dehydration risk',
          ],
        },
      },
      {
        lab: {
          title: 'Linda’s first strength session',
          at: 2,
          intro: 'Come to the treadmill and monitors. Dev will play Linda for her first session. Her chart is on the screen.',
          steps: [
            { do: 'Warm her up on the treadmill', see: 'Five minutes of easy walking. Her pulse rises from 78 to 98. She rates the effort 2 on a 0–10 scale.' },
            { do: 'Teach the sit-to-stand', see: 'Twelve rises from a chair, arms crossed. She rates the last few a 6: hard but steady, with good form.' },
            {
              do: 'Midway, she feels sick',
              ask: 'Linda says she feels queasy and skipped lunch. What do you do?',
              replies: ['Stop, sit her down, offer water, and note it for the team', 'Push on; it will pass', 'Tell her to skip her next dose'],
              right: 0,
              why: 'Nausea is common on these medicines and worse on an empty stomach. Stop and rest. Any change to her medicine is the doctor’s decision, never yours.',
            },
            {
              do: 'Plan the next session',
              ask: 'What would you suggest for next time?',
              replies: ['A small meal with protein beforehand, and tell her doctor about the nausea', 'Doubling the workout', 'Training fasted'],
              right: 0,
              why: 'Eating a little beforehand often helps. Reporting it lets the prescriber decide whether anything should change. You fix the session; they manage the drug.',
            },
          ],
          record: 'Write what you would tell the team about today’s session, in two sentences.',
          after: 'Stop, support, record, report. That is how an exercise professional handles a side effect.',
        },
      },
      { say: 'Low blood sugar is rare on a GLP-1 medicine alone, but likelier if she also takes insulin or a sulfonylurea. Know the signs: shaky, sweaty, confused.' },
      { say: 'If you see those signs in a patient on such medicines, follow the clinic’s low-sugar protocol: commonly 15 grams of fast carbohydrate, then recheck.' },
      {
        check: {
          ask: 'A patient on a GLP-1 medicine asks you whether she should lower her dose because of nausea. What is your answer?',
          replies: ['That is a question for her doctor; you will pass on what you saw', 'Yes, halve it', 'No, keep going no matter what', 'Stop the medicine for a week'],
          right: 0,
          why: 'Doses are prescribed. You can tell her the nausea is common, help with timing of meals and sessions, and report it, but the dose is the doctor’s call.',
        },
      },
      {
        solve: {
          title: 'How much of the loss was lean?',
          prompt: 'After six months Linda has lost 12 kg. Her DXA scan shows 4 kg of that was lean mass. What percent of her weight loss was lean mass? One decimal place.',
          answer: 33.3,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Divide the lean mass lost by the total weight lost.',
            '4 ÷ 12 = 0.333. Make it a percent.',
          ],
          solution: '4 ÷ 12 = 0.333, so 33.3 percent of the loss was lean mass and two-thirds was fat. Strength training and protein aim to push the lean share lower.',
          after: 'A third is typical. Your training is what can move it in the right direction.',
        },
      },
      {
        say: 'Clinics record sessions in SOAP notes. Short, factual and the same shape every time, so anyone on the team can read them fast.',
        board: {
          title: 'A SOAP note',
          lines: [
            'S (subjective): what she said: "felt queasy, no lunch"',
            'O (objective): what you measured: HR 98, RPE 6, 12 reps',
            'A (assessment): your reading: tolerated; mild nausea',
            'P (plan): next session; meal before; told Dr. Lee',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs under O, objective, in a SOAP note?',
          replies: ['"Patient seemed lazy today"', '"Heart rate 98 bpm after warm-up; 12 chair stands"', '"Patient says her knees ache"', '"Plan to add a second set"'],
          right: 1,
          why: 'Objective means measured or observed facts. What she reports goes under S, your plan under P, and a judgment like "lazy" belongs nowhere.',
        },
      },
      {
        note: {
          prompt: 'Write a four-line SOAP note for Linda’s first session, using what happened in the lab.',
          example: 'S: queasy midway; skipped lunch. O: HR 78→98 warm-up; 12 sit-to-stands, RPE 6. A: tolerated well; GI side effect. P: protein snack before next session; nausea reported to physician.',
        },
      },
      { pause: PAUSE },
      { say: 'On a team you are one voice of several. Know your lane, protect her muscle, write clearly, and report anything that belongs to someone else.' },
    ],
    recap: [
      'A medical weight team splits the work: physician, dietitian, exercise physiologist, behavioral health, and the patient who decides.',
      'On GLP-1 medicines, appetite falls and lean mass is at risk, so strength training and enough protein matter more.',
      'Handle side effects by stopping, supporting and reporting; doses are only ever the prescriber’s decision.',
      'Record sessions in SOAP notes: what she said, what you measured, your reading, and the plan.',
    ],
    words: [
      { term: 'referral', means: 'a doctor’s request for another professional to see a patient, with the details needed' },
      { term: 'semaglutide', means: 'a GLP-1 medicine given by weekly injection to lower appetite' },
      { term: 'registered dietitian nutritionist (RDN)', means: 'a credentialed professional licensed in most states to give medical nutrition therapy' },
      { term: 'SOAP note', means: 'a clinical record in four parts: subjective, objective, assessment, plan' },
      { term: 'RPE', means: 'rating of perceived exertion: how hard effort feels, often on a 0–10 scale' },
      { term: 'hypoglycemia', means: 'low blood sugar: shaky, sweaty, confused; a risk with insulin or sulfonylureas' },
    ],
    homework: {
      deed: 'Write a SOAP note for one of your own workouts',
      how: 'Do a normal, safe workout of your own. Afterward write a SOAP note about it: S, what you felt and said; O, what you measured (time, distance, reps, pulse if you have it, effort 0–10); A, how it went; P, what you will do next time. Keep it to four lines, plain and factual.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'exsc301-12',
    title: 'On the job: honest claims, kind words and the report',
    minutes: 13,
    goals: [
      'Speak about weight without stigma, in people-first language',
      'Recognize marketing claims and supplements that break the rules',
      'Report a program’s results to a manager honestly, without names',
    ],
    steps: [
      {
        say: 'Last case of the unit: your manager. Today is about the ethics of this work, and about telling the truth when someone wants a better story.',
        board: {
          title: 'EXSC 301 · Lesson 12: Ethics and the report',
          lines: [
            'Words that respect people',
            'Advertising claims and the rules',
            'Supplements and before-and-after photos',
            'Reporting results honestly',
          ],
        },
      },
      { say: 'Here is the case. The regional manager of a gym chain sends four requests about the 12-week program you ran. We will take them one by one.' },
      { say: 'But first, words. Weight stigma is common, even among health workers, and it makes people avoid care and exercise. Your language matters.' },
      { say: 'Stigma is not motivation. Studies find that people who feel judged about weight tend to eat more and exercise less, not the reverse.' },
      {
        say: 'Use people-first language and ask what words a person prefers. Talk about health and actions, not character.',
        board: {
          title: 'Words that respect people',
          lines: [
            '"A person with obesity," not "an obese person"',
            'Some prefer "higher weight"; ask',
            'Avoid "fat", "lazy", "cheat day" as judgments',
            'Talk about actions and health, not willpower',
          ],
        },
      },
      { say: 'Request one: an ad that says, "Lose 30 pounds in 30 days — guaranteed!" Rates like that are rare and unsafe for most people. And there are rules.' },
      {
        say: 'In the U.S., the Federal Trade Commission requires health claims in ads to be truthful and backed by good scientific evidence.',
        board: {
          title: 'Honest claims (U.S.)',
          lines: [
            'Health claims must be truthful and backed by evidence',
            'Testimonials must reflect results people generally get',
            '"Results not typical" no longer excuses an outlier',
            'Before-and-after photos: real, unedited, typical',
          ],
        },
      },
      {
        check: {
          ask: 'Which ad line could you honestly use for the program?',
          replies: ['"Lose 30 lb in 30 days, guaranteed"', '"Participants who finished lost about 4% of their weight on average"', '"Melt fat while you sleep"', '"Doctors hate this trick"'],
          right: 1,
          why: 'An average from your own program, stated plainly, is truthful and checkable. Guarantees and miracle claims mislead people and can break FTC rules.',
        },
      },
      { say: 'Request two: sell a "fat-burner" supplement at the desk. In the U.S., the FDA does not approve supplements for safety or effectiveness before sale.' },
      { say: 'The FDA has found weight-loss supplements secretly containing drugs, including banned ones. You should not sell or recommend them.' },
      { say: 'Saying no to a manager is easier with a better offer. Suggest an honest ad line and a referral list of local dietitians instead.' },
      { say: 'Request three: post clients’ before-and-after photos. Only with each client’s written consent, unedited, and with no pressure to agree.' },
      {
        say: 'Request four: the results report. This is the honest one, and the one you can do well. Group results only, no names, the good with the bad.',
        board: {
          title: 'An honest results report',
          lines: [
            'How many started, and how many finished',
            'The main result, for finishers, stated plainly',
            'One or two other measures: waist, activity',
            'What did not work, and what to change',
          ],
        },
      },
      {
        solve: {
          title: 'The program’s headline number',
          prompt: '52 people started the program and 40 finished. Of those who finished, 14 lost 5 percent or more of their starting weight. What percent of finishers reached 5 percent?',
          answer: 35,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Divide the number who reached 5% by the number who finished.',
            '14 ÷ 40 = 0.35. Make it a percent.',
          ],
          solution: '14 ÷ 40 = 0.35, so 35 percent of finishers lost at least 5 percent. Report the dropouts too: 12 of 52 starters, about 23 percent, did not finish.',
          after: 'Say who finished and who did not. A result that hides the dropouts is not honest.',
        },
      },
      {
        check: {
          ask: 'Twelve of 52 people dropped out. How should the report handle them?',
          replies: ['Report the number who started and who finished, and say results are for finishers', 'Leave them out so the results look better', 'Count them as having lost weight', 'Name them so the manager can follow up'],
          right: 0,
          why: 'Honest reports say how many started and finished. Leaving dropouts out flatters the program, and naming them breaks privacy.',
        },
      },
      {
        code: {
          title: 'The report to your manager',
          kind: 'write',
          prompt: 'Write a short email to the manager reporting the program: how many started and finished, the 35 percent result, one other measure, one lesson for next time, and a polite no to the guarantee ad.',
          starter: 'Great news! Everyone lost tons of weight and we can guarantee results.',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Gives how many started or finished', uses: '\\b(52|40)\\b' },
            { name: 'Gives the 35 percent result', uses: '35\\s*(%|percent)', flags: 'i' },
            { name: 'Declines the guarantee', uses: '\\bguarantee', flags: 'i' },
            { name: 'Makes no promise of results', lacks: '\\bwe can guarantee\\b', flags: 'i' },
            { name: 'Three or more paragraphs', paragraphs: [3, null] },
          ],
          hints: [
            'Start with the facts: started, finished, and the 35 percent who lost at least 5 percent.',
            'Add one other measure (waist, walking minutes) and one lesson for next time.',
            'Close by saying why you suggest an honest average instead of a guarantee in the ad.',
          ],
          solution: 'Hi Dana,\n\nHere are the results of the 12-week program. Of 52 people who started, 40 finished. Among finishers, 35 percent lost at least 5 percent of their starting weight, and the average waist fell by 1.5 inches. Weekly walking rose from 60 to 140 minutes on average.\n\nOne lesson for next time: most dropouts left in weeks 3 and 4, so an extra check-in then could help.\n\nOn the ad, I suggest we not guarantee a result. FTC rules require claims to match what people generally get. We could honestly say finishers lost about 4 percent on average.\n\nBest,\nSam',
          review: 'The professor looks for starters and finishers, the 35 percent result, another measure, a lesson for next time, a clear and polite decline of the guarantee, and no names.',
          after: 'That email protects the clients, the company and you. Honest reports build programs that last.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an honest, modest claim better for a program than a big guarantee?',
          look: ['truth', 'trust', 'evidence', 'law'],
          model: 'A guarantee promises what most people will not get, which misleads them and can break FTC rules. An honest average builds trust, keeps clients from quitting in disappointment, and protects the company legally.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 is done: the intake, the plateau, the clinic and the honest report. Next unit you carry one project of your own from plan to finish.' },
    ],
    recap: [
      'Use people-first, neutral language, ask what words a person prefers, and talk about actions and health.',
      'U.S. ad claims must be truthful and backed by evidence; testimonials must reflect typical results.',
      'Supplements are not FDA-approved before sale and some hide drugs; do not sell or recommend them.',
      'Report group results with starters, finishers and dropouts, the good and the bad, and no names.',
    ],
    words: [
      { term: 'weight stigma', means: 'negative beliefs and treatment aimed at people because of their weight' },
      { term: 'people-first language', means: 'naming the person before the condition: "a person with obesity"' },
      { term: 'FTC', means: 'the Federal Trade Commission, which polices false or unproven ad claims in the U.S.' },
      { term: 'dietary supplement', means: 'a product sold to add to the diet; not approved by the FDA before sale' },
      { term: 'dropout', means: 'a participant who started a program but did not finish it' },
      { term: 'aggregate data', means: 'results grouped together so no individual can be identified' },
    ],
    homework: {
      deed: 'Audit three weight-loss ads and rewrite one honestly',
      how: 'Find three weight-loss ads online or on social media. For each, write the main claim and whether it seems truthful and backed by evidence, using the FTC’s health-claims guidance. Then rewrite the worst one as an honest ad of no more than three sentences. Keep the page.',
      link: 'https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'exsc301-13',
    title: 'Your project: plan your energy-balance audit',
    minutes: 13,
    goals: [
      'Choose a safe focus for a four-week audit of your own energy balance',
      'Pick the measures and one SMART habit, and set up a tracking sheet',
      'Write a project statement with the ground rules built in',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. For four lessons you will audit your own energy balance and one habit, and finish with a report you can show anyone.',
        board: {
          title: 'EXSC 301 · Lesson 13: Plan the audit',
          lines: [
            'The project: a four-week energy-balance audit',
            'Ground rules that keep it safe',
            'Your focus, your measures, your habit',
            'Setting up the sheet',
          ],
        },
      },
      { say: 'You will end with three things: a tracking spreadsheet, a one-page report with a chart, and a line for your résumé or portfolio.' },
      { say: 'The point is measurement and one habit, not a number on the scale. A clean audit that finds you at maintenance is a full success.' },
      { say: 'This is your data about your body. Nobody grades the numbers. What you are judged on is the method: careful, honest and complete.' },
      {
        say: 'Ground rules first. They are not optional, and they are the same rules you would give a client.',
        board: {
          title: 'Ground rules',
          lines: [
            'No plan below the calorie floors; nothing faster than 1%/wk',
            'Eating-disorder history, pregnancy or illness: see a doctor',
            '  first, and choose the movement focus without a scale',
            'Weighing upsets you? Skip it; track steps and the habit',
            'Your data is yours: share the report, not the raw log',
          ],
        },
      },
      {
        say: 'Choose one of three focuses. Each one uses the same skills from units 1 to 3.',
        board: {
          title: 'Choose a focus',
          lines: [
            'A. Maintenance check: does my intake match my TDEE?',
            'B. A modest loss: a 300–500 kcal deficit, for 4 weeks',
            'C. More movement: raise daily steps (NEAT) and track it',
          ],
        },
      },
      { say: 'Whatever you pick, measure the same core things: an estimated TDEE, three days of food logged honestly, daily steps, and one habit.' },
      { say: 'If you weigh, weigh the way lesson 8 taught: same time, same conditions, and only the weekly average counts.' },
      {
        solve: {
          title: 'A starting estimate',
          prompt: 'A sample student is a 21-year-old man, 72 kg and 178 cm, moderately active (1.55). Using Mifflin–St Jeor for men (`10 × kg + 6.25 × cm − 5 × age + 5`), what is his TDEE in kcal per day?',
          answer: 2685,
          tolerance: 15,
          unit: 'kcal/day',
          hints: [
            '720 + 6.25 × 178 (= 1112.5) − 105 + 5 = RMR.',
            'RMR is 1732.5. Multiply by 1.55.',
          ],
          solution: '10 × 72 = 720; 6.25 × 178 = 1112.5; 5 × 21 = 105. RMR = 720 + 1112.5 − 105 + 5 = 1732.5. TDEE = 1732.5 × 1.55 ≈ 2,685, about 2,700 kcal a day. Your own goes on line 1 of your sheet.',
          after: 'Run the three-step check from lesson 5 on your own number before you write it down.',
        },
      },
      { say: 'Now the one habit. Pick something you control and can count each day: a 20-minute walk, protein at breakfast, a set bedtime.' },
      { say: 'Keep the habit small enough to do on your worst week. You can grow it in lesson 15; a habit too big to start teaches you nothing.' },
      {
        check: {
          ask: 'Which habit fits this project best?',
          replies: ['Be healthier this month', 'Walk 20 minutes after dinner on at least 5 days a week for 4 weeks', 'Never eat sugar again', 'Lose 15 pounds by the end'],
          right: 1,
          why: 'It is specific, countable, within your control and time-bound. Outcomes like pounds lost are watched, not set as the habit.',
        },
      },
      {
        say: 'Set up the sheet today, before any data. A clear sheet makes the next three sittings quick.',
        board: {
          title: 'Your tracking sheet',
          lines: [
            'Date · steps · habit done (1 or 0) · notes',
            'Optional: morning weight · weekly average',
            'Food log days: total kcal and protein',
            'Top: your TDEE estimate and your focus',
          ],
        },
      },
      {
        say: 'Here are your four sittings, one a lesson, each 30 to 45 minutes. Put the dates in your calendar now.',
        board: {
          title: 'The four sittings',
          lines: [
            'Today: choose the focus, estimate TDEE, build the sheet',
            'Lesson 14: collect data for two weeks; log 3 food days',
            'Lesson 15: compare the numbers, find gaps, improve',
            'Lesson 16: write the report, make the chart, show it',
          ],
        },
      },
      {
        check: {
          ask: 'You have a history of an eating disorder and want to do this project. What is the right choice?',
          replies: ['Check with your doctor and choose the movement focus without weighing or calorie logging', 'Do the modest-loss focus anyway', 'Skip meals to see results faster', 'Do it in secret'],
          right: 0,
          why: 'Counting calories and weighing can be harmful after an eating disorder. A doctor’s advice and a steps-and-habit focus keep the project useful and safe.',
        },
      },
      {
        code: {
          title: 'Your project statement',
          kind: 'write',
          prompt: 'Write your project statement: your focus, what you will measure, your one habit, how long, and one ground rule you will keep.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Names your habit', uses: '\\bhabit\\b', flags: 'i' },
            { name: 'Says how long', uses: '\\b(four|4|two|2)\\s+weeks\\b', flags: 'i' },
            { name: 'Names a measure', uses: '\\b(steps|TDEE|log|logged|weekly average|weigh)\\b', flags: 'i' },
            { name: 'No crash plans', lacks: '\\b(starve|starving|800 calories|crash)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the focus: "For four weeks I will audit…".',
            'Then the measures: TDEE estimate, steps, three food days, weekly average if you weigh.',
            'Then the habit, in SMART form, and one ground rule you will keep.',
          ],
          solution: 'For four weeks I will run a maintenance check on my own energy balance. I estimated my TDEE at about 2,700 kcal with Mifflin–St Jeor. I will track daily steps, log three days of food honestly, and take a weekly average of my morning weight. My habit is a 20-minute walk after dinner on at least five days a week. I will not eat below my calorie floor or try to lose more than 1 percent a week.',
          review: 'The professor looks for a clear focus, named measures, a SMART habit, a time frame, and a safety rule the writer will actually keep.',
          after: 'That paragraph is the opening of your final report. Keep it in the project folder.',
        },
      },
      {
        note: {
          prompt: 'Write what you hope to learn about yourself from this audit, in one or two lines.',
          example: 'Whether my weekends undo my weekdays, and how many steps I really take on a class day.',
        },
      },
      { pause: PAUSE },
      { say: 'A clear plan makes the work small. Focus chosen, rules set, sheet ready. Next lesson you start collecting real data.' },
    ],
    recap: [
      'The project is a four-week audit of your own energy balance and one habit, ending in a report and a résumé line.',
      'Ground rules: no crash plans, a doctor first where health calls for it, and no scale if weighing hurts.',
      'Choose a focus: a maintenance check, a modest loss, or more daily movement.',
      'Measure TDEE, three food days, steps and one SMART habit in a sheet set up before any data.',
    ],
    words: [
      { term: 'audit', means: 'a careful, honest check of how things really are, measured against an estimate' },
      { term: 'baseline', means: 'the starting measures, before any change' },
      { term: 'project statement', means: 'a short paragraph naming a project’s focus, measures, time frame and rules' },
      { term: 'tracking sheet', means: 'a spreadsheet laid out to record the same measures each day' },
    ],
    homework: {
      deed: 'Plan your audit: estimate TDEE, set up the sheet, write the statement',
      how: '1. Choose your focus (maintenance check, modest loss or more movement) and read the ground rules again. 2. Work out your own RMR and TDEE with the self-check. 3. Build the tracking sheet in Google Sheets or any spreadsheet. 4. Write your project statement and one SMART habit. 5. Put the next three sittings in your calendar. If health or eating history makes calorie counting risky, choose the movement focus.',
      link: 'https://www.niddk.nih.gov/bwp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'exsc301-14',
    title: 'Your project: collect the data honestly',
    minutes: 13,
    goals: [
      'Log food accurately, including the things logs usually miss',
      'Check how accurate your step counter is',
      'Keep the sheet complete for two weeks, with notes that explain the numbers',
    ],
    steps: [
      {
        say: 'Today you start collecting. The audit is only as good as the data, and the data is only as good as your honesty with yourself.',
        board: {
          title: 'EXSC 301 · Lesson 14: Collect the data',
          lines: [
            'Logging food so the numbers mean something',
            'How good is your step counter?',
            'Weigh-ins, the habit and the notes column',
            'Two weeks without gaps',
          ],
        },
      },
      { say: 'Log three days: two weekdays and one weekend day. Lesson 10 showed why the weekend matters. Eat as you normally do, and log what you really eat.' },
      { say: 'Pick your three days now and write them in your calendar. Deciding ahead stops you choosing only the days you feel good about.' },
      { say: 'The urge to eat "better" on logging days is strong. Resist it. A log that shows a pretend week audits a pretend person.' },
      {
        say: 'Use the habits that close the gaps from lesson 10. Most of the missing kcal hide in a few places.',
        board: {
          title: 'Logging well',
          lines: [
            'Weigh or measure portions; read the serving size',
            'Log oils, sauces, drinks and bites',
            'Log as you go, not from memory at night',
            'Homemade dishes: log the ingredients',
            'Use a free app or the USDA’s FoodData Central',
          ],
        },
      },
      {
        solve: {
          title: 'Your average intake',
          prompt: 'A student logs 2,150 kcal on Monday, 1,820 on Wednesday and 2,480 on Saturday. What is the average daily intake across the three days?',
          answer: 2150,
          tolerance: 1,
          unit: 'kcal/day',
          hints: [
            'Add the three days, then divide by 3.',
            '2,150 + 1,820 + 2,480 = 6,450.',
          ],
          solution: '2,150 + 1,820 + 2,480 = 6,450 kcal. 6,450 ÷ 3 = 2,150 kcal a day. With a weekend day in the mix, this is a fairer picture than three weekdays.',
          after: 'Do the same with your own three days and put the average at the top of your sheet.',
        },
      },
      { say: 'Steps are your movement measure, so check your counter before you trust it. Phones and watches miss steps at slow speeds or in a bag.' },
      { say: 'Counting a few hundred steps against the device takes five minutes and tells you how far to trust two weeks of readings.' },
      {
        lab: {
          title: 'Checking a step counter',
          at: 1,
          intro: 'Come to the signal bench. Dev will walk a measured lap and count his steps out loud while two devices count too. Then you will do it at home.',
          steps: [
            { do: 'Walk 500 steps, counted aloud', see: 'Dev counts exactly 500. The phone in his front pocket reads 470. The wrist tracker reads 512.' },
            {
              do: 'Work out the phone’s error',
              ask: 'The phone read 470 for 500 real steps. How far off is it?',
              replies: ['About 6 percent low', 'About 30 percent low', 'Exactly right'],
              right: 0,
              why: '500 − 470 = 30 steps missed. 30 ÷ 500 = 0.06, so 6 percent low. That is fine for a trend, as long as he always carries it the same way.',
            },
            { do: 'Repeat with the phone in a backpack', see: 'Only 380 steps register, 24 percent low. Where you carry the device changes the count a lot.' },
            {
              do: 'Set your own rule',
              ask: 'What rule keeps your step data comparable from day to day?',
              replies: ['Carry the same device the same way every day', 'Switch devices daily for variety', 'Only count steps on good days'],
              right: 0,
              why: 'A counter that is a little off in the same way every day still shows the true trend. Changing how you carry it adds noise you cannot remove later.',
            },
          ],
          record: 'Write the rule you will follow for carrying your step counter.',
          after: 'You just validated an instrument, the same idea as checking a tracker against the metabolic cart in lesson 5.',
        },
      },
      {
        say: 'If you weigh, weigh each morning after the bathroom and before eating, and let the sheet work out each weekly average.',
        board: {
          title: 'A day on the sheet',
          lines: [
            'Steps, from the same device carried the same way',
            'Habit: 1 or 0, every day',
            'Weight, if you chose to weigh: morning, same scale',
            'A few words of notes',
          ],
        },
      },
      { say: 'Mark the habit as 1 or 0 every day, even on the zero days. A sheet with only the good days is not data, it is a highlight reel.' },
      {
        say: 'The notes column is where the numbers get their meaning. A few words a day is enough.',
        board: {
          title: 'Good notes',
          lines: [
            '"Slept 5 hours, exam" → explains high hunger',
            '"Pizza night, salty" → explains a jump on the scale',
            '"Rain, no walk" → explains low steps',
            'Facts, not judgments: never "bad day" or "failed"',
          ],
        },
      },
      {
        check: {
          ask: 'You forget to log a whole Saturday. What is the best thing to do?',
          replies: ['Leave it blank, note why, and log another weekend day', 'Copy Friday’s numbers', 'Invent a likely total', 'Start the whole project again'],
          right: 0,
          why: 'Missing data marked as missing is honest. Copying or guessing makes the audit say something false. Log a replacement day to keep three real days.',
        },
      },
      {
        check: {
          ask: 'Halfway through, your habit is done on 4 of 7 days. What do you do with the sheet?',
          replies: ['Record it truthfully; you will look at it in lesson 15', 'Mark all 7 as done', 'Delete the week', 'Change the habit and hide the old one'],
          right: 0,
          why: 'Four of seven is real information about how the habit fits your life. Next lesson is for adjusting; this one is for recording what happened.',
        },
      },
      { say: 'Keep the time small. Two minutes a day on the sheet, three days of careful logging. If it takes longer, simplify the sheet, not the honesty.' },
      { say: 'Set a daily phone reminder at the same time, say after dinner. The sheet gets filled when it is part of a routine, not when you remember.' },
      {
        explain: {
          ask: 'In your own words: why should you eat normally on logging days, even if the numbers look worse?',
          look: ['honest', 'real', 'audit', 'normal'],
          model: 'The audit is meant to show how I really eat. If I eat better only on logging days, the log describes a pretend week, and my conclusions about my energy balance will be wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Two weeks, honest numbers, short notes. That is the whole job until next lesson. Boring data is perfect data.' },
    ],
    recap: [
      'Log three normal days, one of them a weekend, weighing portions and including oils, drinks and bites.',
      'Check your step counter against counted steps, and carry it the same way every day.',
      'Record the habit every day as 1 or 0, and add short, factual notes that explain the numbers.',
      'Mark missing data as missing; never copy or invent it.',
    ],
    words: [
      { term: 'validation', means: 'checking an instrument’s readings against a known true value' },
      { term: 'step count error', means: 'how far a device’s step total is from the real number of steps' },
      { term: 'FoodData Central', means: 'the USDA’s free database of nutrients in foods' },
      { term: 'missing data', means: 'readings that were not taken, recorded honestly as blank' },
      { term: 'reactivity', means: 'changing your behavior because you know you are being measured' },
    ],
    homework: {
      deed: 'Collect two weeks of audit data, with three honest food days',
      how: '1. Count 500 real steps and compare with your phone or watch; write the error and your carrying rule. 2. For two weeks, fill your sheet each day: steps, the habit as 1 or 0, a short note, and your morning weight if you chose to weigh. 3. Log three normal days of food, one on a weekend, weighing portions where you can. 4. Leave gaps blank and say why.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'exsc301-15',
    title: 'Your project: check the numbers and improve',
    minutes: 13,
    goals: [
      'Compare estimated TDEE, logged intake and the weight or step trend',
      'Work out the energy balance a weight trend implies, and explain gaps',
      'Choose one improvement and test it for the last stretch',
    ],
    steps: [
      {
        say: 'Two weeks of data are in. Today you check it. Your numbers will disagree with each other, and that is where the learning is.',
        board: {
          title: 'EXSC 301 · Lesson 15: Check and improve',
          lines: [
            'Three numbers: estimate, log and trend',
            'What the trend implies',
            'Why they disagree',
            'One improvement, tested',
          ],
        },
      },
      { say: 'You have three numbers. The TDEE from the equation, the average intake from your log, and the trend: weekly averages or steps over time.' },
      { say: 'Researchers measure real energy use in daily life with doubly labeled water, a costly lab method. Your weight trend is the everyday version.' },
      { say: 'Two weeks is short, and water can hide a trend that small. Treat today’s numbers as a first reading, not a verdict.' },
      {
        say: 'A weight trend tells you your real balance. Turn the change into kcal with the 3,500 rule, then divide by the days.',
        board: {
          title: 'The balance a trend implies',
          lines: [
            'Change in weekly average (lb) × 3,500 = kcal',
            'Divide by the number of days between the averages',
            'Example: down 0.5 lb in 7 days',
            '0.5 × 3,500 ÷ 7 = a deficit of 250 kcal/day',
          ],
        },
      },
      {
        solve: {
          title: 'What your trend says',
          prompt: 'A student’s weekly average fell 1.0 lb over 14 days. Using 3,500 kcal per lb, what average daily deficit does that imply?',
          answer: 250,
          tolerance: 5,
          unit: 'kcal/day',
          hints: [
            '1.0 lb × 3,500 = 3,500 kcal over the two weeks.',
            'Divide 3,500 by 14 days.',
          ],
          solution: '1.0 × 3,500 = 3,500 kcal. 3,500 ÷ 14 = 250 kcal a day. If his log and estimate said 600 a day, about 350 kcal a day is unaccounted for.',
          after: 'Now you have a gap with a size. Sizes can be explained.',
        },
      },
      {
        say: 'When the log and the trend disagree, it is almost never broken biology. Look for these first, in this order.',
        board: {
          title: 'Why the numbers disagree',
          lines: [
            '1. The log missed food: under-reporting is common',
            '2. The activity factor was set too high',
            '3. Too few days logged to be typical',
            '4. Water swings hiding a short trend',
          ],
        },
      },
      {
        check: {
          ask: 'Your log says a 600 kcal daily deficit, but your trend implies 250. What is the most likely explanation?',
          replies: ['Some food was not logged, or the TDEE estimate is high', 'Your metabolism has stopped', 'The 3,500 rule is meaningless', 'You gained 2 lb of muscle in two weeks'],
          right: 0,
          why: 'Under-reporting and a generous activity factor are the usual causes. Muscle cannot account for that much in two weeks, and metabolism does not stop.',
        },
      },
      { say: 'If you chose the movement focus, do the same with steps: compare week one with week two, and see how the habit days compare with the others.' },
      { say: 'For the maintenance focus, a flat trend means intake and output match. Then your logged average is a fair measure of your real TDEE.' },
      {
        solve: {
          title: 'How often was the habit done?',
          prompt: 'Over 14 days the habit column shows 9 ones and 5 zeros. What percent of days was the habit done? One decimal place.',
          answer: 64.3,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Divide the days done by the total days.',
            '9 ÷ 14 = 0.643. Make it a percent.',
          ],
          solution: '9 ÷ 14 = 0.643, or 64.3 percent. Under about 80 percent, a habit is usually too big or badly timed; make it smaller or move it, then try again.',
          after: 'Read your notes on the zero days. They usually name the reason.',
        },
      },
      {
        say: 'Now improve. Change one thing, the one your data points to, and keep everything else the same so you can see its effect.',
        board: {
          title: 'One improvement',
          lines: [
            'Log gap? Weigh oils and drinks for a week',
            'Habit under 80%? Make it smaller or move its time',
            'Estimate off? Recalculate TDEE with the trend',
            'Write the change and its date in the notes',
          ],
        },
      },
      {
        check: {
          ask: 'Your notes show the evening walk was missed on every late class day. What is the best improvement?',
          replies: ['Move the walk to lunchtime on those days', 'Walk twice as long on other days', 'Drop the habit entirely', 'Change three other things too'],
          right: 0,
          why: 'The notes name the cause: timing. Moving the habit to a time that fits fixes the real problem, and changing one thing lets you see if it worked.',
        },
      },
      { say: 'Recalibrate your TDEE too. If the trend says a 250 deficit on 2,150 kcal eaten, your real TDEE is about 2,400, more useful now than the equation.' },
      { say: 'Ask someone to read your sheet for five minutes. A friend who asks "why is this blank?" finds what you no longer see.' },
      { say: 'After a week with the change, look again. Did the gap shrink or the habit rate rise? Either answer is a finding for your report.' },
      {
        note: {
          prompt: 'Write your three numbers, the gap between them, your best explanation, and the one improvement you will test.',
          example: 'TDEE 2,700; logged 2,150; trend −0.5 lb/wk (−250/day). Gap ~300/day: weekend dinners unlogged. Change: log every weekend dinner for two weeks.',
        },
      },
      { pause: PAUSE },
      { say: 'Estimate, measure, compare, explain, improve. You just did what a professional does with every client, on yourself.' },
    ],
    recap: [
      'Compare three numbers: the equation’s TDEE, the logged intake and the trend.',
      'Change in weekly average × 3,500 ÷ days gives the daily balance a trend implies.',
      'Gaps are usually under-logging or an activity factor set too high, not broken biology.',
      'Improve one thing your data points to, write it down with a date, and recalibrate TDEE from the trend.',
    ],
    words: [
      { term: 'doubly labeled water', means: 'a research method that measures energy use in daily life from labeled water in urine' },
      { term: 'implied deficit', means: 'the daily energy gap a weight trend points to' },
      { term: 'recalibrate', means: 'correct an estimate using real measured results' },
      { term: 'adherence rate', means: 'the share of planned days a habit was actually done' },
      { term: 'confounder', means: 'something else that changed at the same time and muddies a comparison' },
    ],
    homework: {
      deed: 'Analyze your audit data and test one improvement',
      how: '1. Put your three numbers side by side: TDEE estimate, average logged intake, and the trend (weight or steps). 2. Work out the implied daily balance and the habit’s adherence rate. 3. Write your best explanation of any gap, using your notes. 4. Choose one improvement, write it in the sheet with the date, and keep tracking for one more week. 5. Ask a friend to look over the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'exsc301-16',
    title: 'Your project: the report, and showing your work',
    minutes: 14,
    goals: [
      'Write a one-page audit report with a clear chart',
      'Describe the project on a résumé and in an interview',
      'Name the credentials and classes that come next',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the audit and learn to show it. A finished, honest one-pager is worth more than a perfect plan nobody saw.',
        board: {
          title: 'EXSC 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'One chart that tells the story',
            'Your résumé line and interview story',
            'Where to go next',
          ],
        },
      },
      {
        say: 'Keep the report to one page, in this order. A reader should get the point in thirty seconds.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and focus, from your project statement',
            'Method: measures, devices, days logged',
            'Results: the three numbers, the habit rate, a chart',
            'What I changed, and what happened',
            'Limits, and what I would do next time',
          ],
        },
      },
      { say: 'One chart is enough: weekly averages or daily steps across the four weeks, with a line marking the day you made your improvement.' },
      { say: 'Label the axes with units, give the chart a title that says the finding, and leave out decoration. A chart is an argument, not a picture.' },
      { say: 'A free spreadsheet makes the chart in a minute: select the date and steps columns and insert a line chart. Then fix the labels by hand.' },
      { say: 'The limits section shows you understand the science: estimates of ±200 kcal, devices a few percent off, a short time frame, one person.' },
      { say: 'Privacy is yours to decide. You may share the report with percent changes and steps instead of your weight. The method is what impresses.' },
      { say: 'Write it in plain words, as if for a manager who is not a scientist. Short sentences, real numbers, and every term defined.' },
      {
        solve: {
          title: 'The headline for your chart',
          prompt: 'A student’s average daily steps were 5,200 in week 1 and 7,800 in week 4, after moving her walk to lunchtime. By what percent did her steps rise?',
          answer: 50,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The rise is 7,800 − 5,200 = 2,600 steps.',
            '2,600 ÷ 5,200 = 0.5. Make it a percent.',
          ],
          solution: '7,800 − 5,200 = 2,600. 2,600 ÷ 5,200 = 0.50, a 50 percent rise. A chart title could read: "Moving my walk to lunch raised daily steps by half."',
          after: 'A number like that, with its method, is exactly what a manager or interviewer remembers.',
        },
      },
      {
        say: 'On a résumé, one line: an action verb, what you did, the tools, and a number. No "I", and nothing you cannot explain.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: Designed · Tracked · Analyzed · Built',
            'What: a four-week energy-balance audit',
            'Tools: spreadsheet, food log, step counter',
            'Number: raised steps 50%; logging gap found',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé line for this project?',
          replies: [
            'Did a diet thing for class',
            'Designed and ran a four-week energy-balance audit in Google Sheets; raised daily steps 50%',
            'Expert in all nutrition and weight loss',
            'Lost a lot of weight using my own method',
          ],
          right: 1,
          why: 'It says what you did, with what tool, and a checkable result. The others are vague, overclaim expertise, or make it about a weight result rather than skill.',
        },
      },
      { say: 'In an interview, tell it as a STAR story: the situation, the task, the actions you took, and the result, including what went wrong and what you fixed.' },
      { say: 'Interviewers like the part that went wrong. Finding your own logging gap and fixing it shows judgment, which is the skill they are hiring for.' },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a two-sentence summary you could say in an interview: what you found and what you changed.',
          starter: 'I did a diet project.',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Starts the résumé line with an action verb', uses: '^\\s*(Designed|Tracked|Analyzed|Built|Ran|Created|Measured|Planned|Conducted)\\b' },
            { name: 'Names a tool', uses: '\\b(spreadsheet|Sheets|Excel|log|step counter|chart)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions a change you made', uses: '\\b(changed|moved|adjusted|improved|fixed)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a verb: "Designed and ran a four-week energy-balance audit…".',
            'Add the tool and one number, such as a percent change.',
            'Then two sentences: what the data showed, and the one change you tested.',
          ],
          solution: 'Designed and ran a four-week energy-balance audit using a spreadsheet, food logs and a validated step counter; raised daily steps by 50%.\n\nMy log showed a 600-calorie deficit, but my weight trend implied only 250, so I found unlogged weekend dinners. I also moved my daily walk to lunchtime, which raised my habit rate from 64% to 86%.',
          review: 'The professor looks for an action verb, a named tool, a real number, a finding and a change, all honest and explainable in an interview.',
          after: 'Keep that line. It is true, specific and yours, which is exactly what makes it hold up in an interview.',
        },
      },
      {
        say: 'Where next? These are real paths, and each has its own exams and requirements. Check the current rules on each body’s own site.',
        board: {
          title: 'Where to go next',
          lines: [
            'ACSM Certified Exercise Physiologist (ACSM-EP)',
            'NSCA or ACE personal trainer certifications',
            'National Board Certified Health & Wellness Coach',
            'Registered Dietitian (RDN): a graduate degree since 2024',
            'Next class here: EXSC 302, Clinical Exercise Physiology',
          ],
        },
      },
      {
        check: {
          ask: 'You want to write individual meal plans for clients with diabetes. Which path fits that work?',
          replies: ['A weekend fitness certificate', 'Becoming a registered dietitian nutritionist', 'A health and wellness coaching certificate alone', 'No training is needed'],
          right: 1,
          why: 'Medical nutrition therapy for a disease is the dietitian’s work, licensed in most U.S. states. Coaches and trainers support habits and refer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did this audit teach you about the difference between an estimate and a measurement?',
          look: ['estimate', 'measure', 'trend', 'error'],
          model: 'An equation gives an average guess for people like me, while my own trend and logs measure what actually happened. The two rarely match exactly, and comparing them showed me where my logging and assumptions were off.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now estimate, measure, plan, coach and report on energy balance, kindly and honestly. That is the class. Go use it well.' },
    ],
    recap: [
      'A one-page report: question, method, results with one clear chart, the change you made, and limits.',
      'Share what you choose: percent changes and steps tell the story without your weight.',
      'A résumé line is an action verb, the work, the tools and a number; tell it in interviews as a STAR story.',
      'Next steps include ACSM, NSCA or ACE certifications, NBHWC coaching, the RDN path and EXSC 302.',
    ],
    words: [
      { term: 'one-pager', means: 'a single-page report that gives the main finding at a glance' },
      { term: 'limitations', means: 'the honest weak points of a study or project' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'certification', means: 'a credential earned by exam from a professional body' },
      { term: 'portfolio', means: 'a collection of finished work shown to employers or schools' },
    ],
    homework: {
      deed: 'Finish your audit report and résumé line, and show it to someone',
      how: '1. Write the one-page report in the order from the lesson, sharing only the numbers you are comfortable with. 2. Make one chart with labeled axes and a title that states the finding. 3. Write your résumé line and a two-sentence interview summary. 4. Show the report to a friend, family member, teacher or mentor and ask one question about it. 5. Save it to your portfolio.',
      link: 'https://www.acsm.org/certification',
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
  // ── units 2–4
  {
    ask: 'An 80 kg client cycles for 30 minutes at 7 METs. Using net kcal = (METs − 1) × kg × hours, how many extra kcal did the ride add?',
    replies: ['240 kcal', '280 kcal', '420 kcal', '560 kcal'],
    right: 0,
    why: 'Net METs = 6. 6 × 80 × 0.5 hours = 240 kcal. The gross figure, 280, counts the resting energy that was already in the RMR.',
  },
  {
    ask: 'A client’s home bioimpedance scale reads two points lower in body fat the morning after she drank a lot of water. What is the best explanation?',
    replies: ['She lost two percent fat overnight', 'Extra water lowered the body’s resistance, so it read as more lean tissue', 'The scale measures fat directly and is exact', 'Her muscles grew overnight'],
    right: 1,
    why: 'BIA estimates lean tissue from how easily current flows, and water helps it flow. Use the same conditions every time and watch weekly trends.',
  },
  {
    ask: 'A 70 kg adult is losing weight and strength training. Which daily protein target fits the evidence?',
    replies: ['About 20 g', 'About 50 g', 'About 85–110 g (1.2–1.6 g/kg)', 'About 300 g'],
    right: 2,
    why: 'Around 1.2–1.6 grams per kilogram a day, with strength work, helps protect lean mass during a deficit. For 70 kg that is about 84–112 grams.',
  },
  {
    ask: 'A client’s weight was flat for one week after a salty dinner and a hard leg workout. What should you do?',
    replies: ['Cut 500 kcal more at once', 'Stop strength training', 'Weigh three times a day', 'Wait for two or three weeks of averages before calling it a plateau'],
    right: 3,
    why: 'Salt and hard training make the body hold water for a few days. A plateau is several flat weeks of averages, ideally with a flat waist too.',
  },
  {
    ask: 'At an intake, a client mentions chest tightness when climbing stairs. What is the right step?',
    replies: ['Ask her to see her doctor before starting any exercise program', 'Start her on light walking', 'Have her complete a harder fitness test', 'Note it and continue as planned'],
    right: 0,
    why: 'Chest discomfort on effort is a sign or symptom that could be the heart. Screening exists to catch it: no program until a doctor has cleared her.',
  },
  {
    ask: 'A client eats 1,900 kcal on weekdays and 2,900 on Saturday and Sunday. What is his average daily intake?',
    replies: ['1,900 kcal', 'About 2,190 kcal', '2,400 kcal', '2,900 kcal'],
    right: 1,
    why: '1,900 × 5 + 2,900 × 2 = 15,300 kcal a week. 15,300 ÷ 7 ≈ 2,186 kcal a day. Two weekend days can wipe out most of a weekday deficit.',
  },
  {
    ask: 'A clinic patient on a GLP-1 medicine asks you whether to lower her dose because of nausea. What should you do?',
    replies: ['Tell her to halve the dose', 'Tell her to stop it for a week', 'Explain that dosing is her doctor’s decision, and report what you saw to the team', 'Tell her to push through it'],
    right: 2,
    why: 'Doses are prescribed. An exercise professional can adjust the session and meal timing, record the side effect and report it, but never changes a medicine.',
  },
  {
    ask: 'Which ad claim is acceptable under U.S. FTC rules on health claims?',
    replies: ['"Lose 30 pounds in 30 days, guaranteed"', '"Melt fat while you sleep"', '"Results not typical" beside one extreme success', '"Program finishers lost about 4% of their weight on average"'],
    right: 3,
    why: 'Claims must be truthful and backed by evidence, and testimonials must reflect what people generally get. A plain average from real results meets that.',
  },
  {
    ask: 'A student’s weekly average weight fell 1.0 lb over 14 days. Using 3,500 kcal per pound, what daily energy balance does that imply?',
    replies: ['A deficit of about 250 kcal a day', 'A deficit of about 500 kcal a day', 'A deficit of about 3,500 kcal a day', 'A surplus of about 250 kcal a day'],
    right: 0,
    why: '1.0 × 3,500 = 3,500 kcal over 14 days, so 3,500 ÷ 14 = 250 kcal a day. If a log claimed a bigger deficit, some intake likely went unlogged.',
  },
  {
    ask: 'Which résumé line best presents a personal energy-balance project?',
    replies: ['Expert in nutrition and weight loss', 'Did a health project for class', 'Designed a four-week energy-balance audit in a spreadsheet; raised daily steps 50%', 'Lost a lot of weight with my own method'],
    right: 2,
    why: 'A strong line has an action verb, the work, the tool and a checkable number. The others are vague, overclaim expertise or put a weight result above the skill.',
  },
];
