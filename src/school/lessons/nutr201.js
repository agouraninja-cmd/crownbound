// NUTR 201 — Nutrition Across the Lifespan. Professor Rosalind Achterberg, the
// Compounding Room (the Apothecary Hall at Heartsease). Pregnancy, breastfeeding
// and infancy; childhood and the teenage years; adult and older-adult nutrition;
// diet in diabetes, blood pressure and heart disease. Intermediate level; U.S.
// figures (the DRIs, the Dietary Guidelines for Americans 2020–2025, AAP, ACOG,
// ADA and AHA advice). Its stations: 0 the demonstration table (a day planned for
// an older adult), 1 the compounding bench (Odessa: making up infant formula),
// 2 the jars and scales (the sugar jar; the soup can's label). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nutr201-1',
    title: 'Pregnancy, breastfeeding and infancy',
    minutes: 14,
    goals: [
      'Name the nutrients that rise most in pregnancy, and how much energy is added',
      'List the foods and drinks to limit or avoid during pregnancy',
      'Say what an infant needs in the first year, and what to keep out of the bottle and the bowl',
    ],
    steps: [
      {
        say: 'Welcome to NUTR 201. I’m Professor Achterberg. In my pharmacy years, no question came up more than “is this safe for the baby?”',
        board: {
          title: 'NUTR 201 · Lesson 1: Pregnancy to Infancy',
          lines: [
            'Pregnancy: needs rise, but not all of them double',
            'Foods and drinks to limit or avoid',
            'Breastfeeding: a second round of extra needs',
            'The first year: milk first, solids at about six months',
          ],
        },
      },
      { say: 'You already know the basic nutrients from NUTR 101. Today we ask how the numbers change when a body is building another body.' },
      {
        say: 'Here are the pregnancy figures from the U.S. Dietary Reference Intakes. Notice which ones jump and which barely move.',
        board: {
          title: 'Pregnancy: what changes (U.S. DRIs)',
          lines: [
            'Energy: +0 in the 1st trimester, about +340 kcal in the 2nd',
            'Energy: about +450 kcal a day in the 3rd trimester',
            'Protein: 1.1 g per kg of body weight (about 71 g a day)',
            'Folate: 600 mcg DFE · Iron: 27 mg (was 18) · Choline: 450 mg',
          ],
        },
      },
      { say: '“Eating for two” is a myth. The extra energy in the second trimester is about a sandwich and a glass of milk, not a second dinner.' },
      {
        check: {
          ask: 'Maya is 10 weeks pregnant and says, “I’m eating for two now.” How many extra calories a day does she need?',
          replies: ['About 1,000 more than before', 'About 340 more', 'Little or none yet; extra energy starts in the second trimester', 'About 450 more'],
          right: 2,
          why: 'The first trimester adds no extra energy. About 340 kcal comes in the second trimester and about 450 in the third. Her need for nutrients like folate and iron is higher already.',
        },
      },
      { say: 'Nutrient needs rise more than calorie needs. So food quality matters more than quantity. Every bite has to carry its weight.' },
      {
        say: 'Folate comes first. In the first weeks, the neural tube closes to become the brain and spinal cord. A shortage raises the risk of neural tube defects.',
        board: {
          title: 'Folate and folic acid',
          lines: [
            'Neural tube closes about 4 weeks after conception',
            'Many people do not yet know they are pregnant',
            'Anyone who could become pregnant: 400 mcg folic acid daily',
            'Start at least a month before; also eat leafy greens, beans',
            'U.S. flour and rice are fortified with folic acid',
          ],
        },
      },
      { say: 'Folic acid is the form in pills and fortified foods; folate is the form in food. Folic acid absorbs better, which is why the advice names it.' },
      { say: 'Iron: a pregnant body makes much more blood, and the baby builds stores. The need rises to 27 mg. Vitamin C at a meal helps plant iron absorb.' },
      {
        say: 'Now what to limit or avoid. These are the usual U.S. recommendations. Your own obstetric clinician has the last word for a given patient.',
        board: {
          title: 'In pregnancy, limit or avoid',
          lines: [
            'Alcohol: no safe amount has been found, so none',
            'Caffeine: under about 200 mg a day (ACOG)',
            'Fish: 8–12 oz a week of lower-mercury kinds (salmon, shrimp)',
            'Skip shark, swordfish, king mackerel, tilefish, bigeye tuna',
            'Listeria: unpasteurized dairy, raw sprouts, cold deli meat',
          ],
        },
      },
      { say: 'Listeria is a germ that can cross the placenta, and it grows even in the refrigerator. Deli meat is safe if it is heated until steaming hot.' },
      {
        say: 'Weight gain is advised by starting BMI, using the Institute of Medicine’s ranges. They are a guide for the clinician, not a score to be graded on.',
        board: {
          title: 'Total gain in a single pregnancy',
          lines: [
            'Underweight (BMI under 18.5): 28–40 lb',
            'Normal (18.5–24.9): 25–35 lb',
            'Overweight (25–29.9): 15–25 lb',
            'Obesity (30 and over): 11–20 lb',
          ],
        },
      },
      {
        solve: {
          title: 'Protein for a pregnant patient',
          prompt: 'The pregnancy protein RDA is 1.1 g per kg of body weight a day. A patient weighs 65 kg. How many grams of protein a day is that?',
          answer: 71.5,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'Multiply the rate by the body weight: g per kg times kg.',
            '1.1 × 65. Think 1 × 65 = 65, then add 0.1 × 65 = 6.5.',
          ],
          solution: '1.1 g/kg × 65 kg = 71.5 g of protein a day. Without pregnancy, 0.8 × 65 = 52 g, so she needs about 19 g more, roughly the protein in a cup of Greek yogurt.',
          after: 'About 72 grams. Notice how one multiplication tells you whether a patient’s plate is on track.',
        },
      },
      {
        say: 'Breastfeeding raises energy needs again, by about 330 kcal a day at first. Fluid and iodine needs rise. Alcohol and caffeine pass into milk.',
      },
      {
        say: 'Now the infant. Breast milk alone is advised for about six months. Iron-fortified formula is the safe alternative when breastfeeding is not possible.',
        board: {
          title: 'Infant feeding: the first year',
          lines: [
            '0–6 months: breast milk or iron-fortified formula only',
            'Breastfed infants: vitamin D drops, 400 IU a day (AAP)',
            'About 6 months: start solid foods, iron-rich ones first',
            'Under 12 months: NO honey; no cow’s milk as the main drink',
            'Peanut and egg foods early, not late, to lower allergy risk',
          ],
        },
      },
      { say: 'Why vitamin D drops? Breast milk is low in it, and babies stay out of strong sun. Formula has it added, so a formula-fed baby may not need drops.' },
      {
        check: {
          ask: 'A grandmother stirs a spoon of honey into her 8-month-old grandson’s cereal “to sweeten it.” What do you say?',
          replies: ['That is fine; honey is natural and healthy', 'Honey can carry botulism spores, so wait until after 12 months', 'Honey is fine only if it is heated first', 'Honey is fine as long as it is raw and local'],
          right: 1,
          why: 'An infant’s gut cannot yet stop botulism spores from growing, and honey can carry them. That includes cooked honey and raw honey. Wait until after the first birthday.',
        },
      },
      {
        lab: {
          title: 'Mixing a bottle of infant formula',
          at: 1,
          intro: 'Come over to the compounding bench. Odessa has formula powder, a scoop and a graduated cylinder. We are making one bottle, exactly to the label.',
          steps: [
            {
              do: 'Read the directions on the can',
              see: 'The label says: one level scoop of powder for every 2 fluid ounces of water. The scoop comes in the can and has a straight edge for leveling.',
            },
            {
              do: 'Measure the water first',
              see: 'You pour 6 fluid ounces of water into the bottle with the cylinder. The can says water goes in first and powder second, so the amount of water stays exact.',
            },
            {
              do: 'Work out the scoops',
              ask: 'How many level scoops go into 6 fluid ounces of water?',
              replies: ['2 scoops', '3 scoops', '6 scoops'],
              right: 1,
              why: 'One scoop per 2 fluid ounces means 6 ÷ 2 = 3 level scoops. Always scale the powder and the water together.',
            },
            {
              do: 'Level each scoop with the edge',
              see: 'Odessa weighs a leveled scoop, then a heaped one. The heaped scoop is noticeably heavier. That extra powder would go into the baby.',
            },
            {
              do: 'Consider a “just one more scoop”',
              ask: 'A tired parent adds an extra scoop “so the baby gains faster.” What is the main risk?',
              replies: ['A too-concentrated formula strains the baby’s kidneys and risks dehydration', 'The formula loses some of its vitamins', 'Nothing; it only costs more'],
              right: 0,
              why: 'Extra powder with the same water makes the formula too concentrated, a load for infant kidneys. Too little powder is just as wrong: the baby is underfed.',
            },
            {
              do: 'Label the bottle',
              see: 'Odessa writes the time on it. A bottle not used right away goes into the refrigerator, and what is left after a feeding is thrown out, not saved.',
            },
          ],
          record: 'In your own words: why must the powder and the water be measured as the can says, in both directions?',
          after: 'Odessa says it best: a recipe on a can is a dose. Treat it like one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “eating for two” the wrong way to think about pregnancy nutrition?',
          look: ['calories', 'nutrients', 'quality', 'trimester'],
          model: 'Energy needs rise only a little (none in the first trimester, about 340 then 450 kcal later), while needs for nutrients like folate, iron and protein rise a lot. So the goal is nutrient-dense food, not double portions.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow the child through the school years and the teenage growth spurt. Today’s one-liner: more nutrients, a little more energy.' },
    ],
    recap: [
      'Pregnancy adds no energy in the first trimester, about 340 kcal in the second and 450 in the third, but needs for folate, iron and protein rise a lot.',
      'Folic acid, 400 mcg a day from before pregnancy, helps prevent neural tube defects. No alcohol; limit caffeine; avoid high-mercury fish and listeria.',
      'Infants take breast milk or iron-fortified formula for about six months. Breastfed babies need vitamin D drops. Solids start at about six months.',
      'No honey before 12 months. Mix formula exactly to the label: wrong dilution harms either way.',
    ],
    words: [
      { term: 'neural tube', means: 'the early structure that becomes the baby’s brain and spinal cord' },
      { term: 'folic acid', means: 'the supplement form of folate that lowers the risk of neural tube defects' },
      { term: 'trimester', means: 'one of the three three-month stages of pregnancy' },
      { term: 'listeria', means: 'a germ in some cold foods that can harm a pregnancy' },
      { term: 'exclusive breastfeeding', means: 'feeding only breast milk, with no other food or drink, for about six months' },
      { term: 'botulism', means: 'a dangerous illness from toxin-making bacteria; honey can carry the spores' },
    ],
    homework: {
      deed: 'Check a prenatal vitamin label against the DRI numbers',
      how: 'Find a prenatal vitamin label online or in a store. Write down its folic acid or folate, iron, and iodine amounts. Compare each to the figures on the board: folate 600 mcg DFE, iron 27 mg. Note anything missing, like choline, that a good diet would have to cover.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nutr201-2',
    title: 'Childhood and the teenage years',
    minutes: 14,
    goals: [
      'Explain how appetite and energy needs change from toddler to teen',
      'Name the nutrients children and teens most often fall short on',
      'Set a sensible limit on added sugar and drinks for a child',
    ],
    steps: [
      {
        say: 'Welcome back. Today we follow a child from the second birthday to the late teens, which is the longest growing most people ever do after infancy.',
        board: {
          title: 'NUTR 201 · Lesson 2: Childhood and Teens',
          lines: [
            'Toddlers: slower growth, fussy appetite',
            'School age: steady growth, habits form',
            'Teens: a second growth spurt, high needs',
            'Calcium, iron and added sugar are the big three',
          ],
        },
      },
      { say: 'A toddler’s appetite is a puzzle. A baby doubles its weight in months. A two-year-old grows much more slowly and eats like it.' },
      { say: 'So parents see a child who “barely eats” and worry. The answer is almost always: look at the week, not the meal, and look at the growth chart.' },
      {
        say: 'A growth chart tracks a child against children of the same age. What matters is the child’s own curve, steady over time, not one high or low point.',
        board: {
          title: 'Reading growth',
          lines: [
            'Percentile: where a child falls among 100 children his age',
            'BMI-for-age is used from age 2 on (CDC charts)',
            '85th to under 95th percentile: overweight',
            '95th percentile or more: obesity',
            'A big change in the child’s own curve calls for a clinician',
          ],
        },
      },
      { say: 'A rule that helps at home: the parent decides what, when and where food is offered. The child decides whether to eat it and how much.' },
      { say: 'It works because pressure backfires. Children who are made to clean their plates tend to ignore their own fullness. Offer, repeat, and stay calm.' },
      {
        check: {
          ask: 'A 3-year-old refuses broccoli at three dinners in a row. What is the best response?',
          replies: ['Keep offering small servings without pressure on other days', 'Hide it in his food so he never knows', 'Stop serving it; he clearly does not like it', 'Make him stay until he eats it'],
          right: 0,
          why: 'Children often need many calm exposures, sometimes a dozen or more, before they accept a new food. Pressure makes it worse. Hiding it teaches nothing. Stopping gives up too soon.',
        },
      },
      {
        say: 'Energy needs depend on age, sex and activity. They run from about 1,000 kcal for a toddler to over 3,000 for an active teen boy.',
        board: {
          title: 'Calories a day (Dietary Guidelines, U.S.)',
          lines: [
            'Ages 2–3: about 1,000–1,400',
            'Teen girls, 14–18: about 1,800–2,400',
            'Teen boys, 14–18: about 2,000–3,200',
            'Low end: sedentary · high end: active',
          ],
        },
      },
      {
        say: 'Calcium is the star of these years. Most of a person’s peak bone mass is laid down by the early twenties, and a shortfall is hard to catch up later.',
        board: {
          title: 'Calcium and iron, by age',
          lines: [
            'Calcium, ages 4–8: 1,000 mg a day',
            'Calcium, ages 9–18: 1,300 mg a day (the highest of any age)',
            'Vitamin D, age 1 and up: 600 IU a day',
            'Iron, 9–13: 8 mg · Girls 14–18: 15 mg · Boys 14–18: 11 mg',
          ],
        },
      },
      { say: 'A cup of milk or fortified soy milk has about 300 mg of calcium. Yogurt is similar. A teen who drops dairy needs to replace it on purpose.' },
      { say: 'Iron rises for teen girls because of menstrual losses. Meat, beans and fortified cereal help. Vitamin C lifts the absorption of plant iron.' },
      {
        solve: {
          title: 'Closing the calcium gap',
          prompt: 'A 15-year-old needs 1,300 mg of calcium. Her usual meals give 450 mg without dairy. Each cup of milk has about 300 mg. How many cups of milk close the gap?',
          answer: 2.83,
          tolerance: 0.2,
          unit: 'cups',
          hints: [
            'First find the gap: what she needs minus what she already gets.',
            'The gap is 1,300 − 450 = 850 mg. Now divide by the 300 mg in a cup.',
          ],
          solution: '1,300 − 450 = 850 mg still needed. 850 ÷ 300 ≈ 2.8 cups. Three cups is the practical answer; yogurt, cheese or fortified foods can stand in for some.',
          after: 'Nearly three cups. That is why one “dairy” slot at lunch is rarely enough for a teenager.',
        },
      },
      { say: 'Now added sugar. This means sugar put into food or drink, not what a fruit or plain milk contains. Under age 2, the guidelines advise none at all.' },
      {
        say: 'From age 2, the Dietary Guidelines cap added sugar at under 10% of calories. The American Heart Association says under 25 grams a day for children.',
        board: {
          title: 'Sugar and drinks for kids',
          lines: [
            '4 grams of sugar is about 1 level teaspoon',
            'AHA: under 25 g added sugar a day for ages 2–18',
            'Juice: none under 1 year; about 4 oz a day at ages 1–3',
            'Sugar-sweetened drinks are the top source of added sugar',
            'AAP: energy drinks are not for children or teens',
          ],
        },
      },
      {
        lab: {
          title: 'How much sugar is in the drink?',
          at: 2,
          intro: 'Come over to the jars and scales. Ravi weighed out sugar before class. Let’s see what a label looks like in real teaspoons.',
          steps: [
            {
              do: 'Weigh a level teaspoon of sugar',
              see: 'Ravi sets a level teaspoon of granulated sugar on the balance. It reads about 4 grams. That gives you a way to turn any label into teaspoons.',
            },
            {
              do: 'Read a soda label',
              see: 'The label of a 12-ounce can says: Added Sugars 39 g. The panel puts it as a share of the daily value as well.',
            },
            {
              do: 'Turn it into teaspoons',
              ask: 'About how many teaspoons of sugar is 39 g?',
              replies: ['About 4 teaspoons', 'About 10 teaspoons', 'About 39 teaspoons'],
              right: 1,
              why: '39 ÷ 4 is about 10 teaspoons. Ravi spoons ten onto a plate, and it is a surprising pile for one can.',
            },
            {
              do: 'Compare to a child’s daily limit',
              ask: 'The AHA limit for a 10-year-old is under 25 g added sugar a day. How does one can compare?',
              replies: ['It uses up about half the limit', 'It is about one and a half times the whole day’s limit', 'It is well under the limit'],
              right: 1,
              why: '39 g is more than 25 g, about 1.5 times the limit. One can has already passed it before any other food is counted.',
            },
            {
              do: 'Check a juice label',
              see: 'A 100% fruit juice label shows Total Sugars 24 g but Added Sugars 0 g. The sugar is natural, yet it still counts toward calories and teeth, with none of the fruit’s fiber.',
            },
          ],
          record: 'In your own words: what is the difference between added sugar and the sugar in whole fruit?',
          after: 'Reading a panel in teaspoons is a trick every parent and every school nurse should have.',
        },
      },
      { say: 'Teenagers add three special risks. They skip breakfast, they drift to vegetarian or restrictive diets, and some develop eating disorders.' },
      { say: 'Warning signs: sudden food rules, skipped meals with excuses, fear of weight gain, or growth that stalls. Those need a clinician, not a lecture.' },
      {
        check: {
          ask: 'A 16-year-old girl who has stopped eating dairy and meat reports she feels tired. Which nutrients should you ask about first?',
          replies: ['Iron and calcium', 'Vitamin C and vitamin A', 'Sodium and potassium', 'Fiber and added sugar'],
          right: 0,
          why: 'Her needs are high: 15 mg of iron and 1,300 mg of calcium. Cutting meat and dairy removes major sources of both. A clinician may also look at vitamin B12 and her energy intake.',
        },
      },
      {
        note: {
          prompt: 'Write a one-sentence rule you would give a parent about sweet drinks, in words you could say out loud.',
          example: 'Water and milk at meals; juice and soda as a treat, not a thirst-quencher.',
        },
      },
      { pause: PAUSE },
      { say: 'Childhood sets the patterns. Today’s one-liner: build bone, build habits, and watch the drinks.' },
    ],
    recap: [
      'A child’s appetite follows growth, which is slow after infancy. Judge the week and the child’s own growth curve, and let the child decide how much.',
      'Calcium needs peak at 1,300 mg a day from ages 9 to 18; iron needs rise for teen girls to 15 mg.',
      'Added sugar: none under age 2; under about 25 g a day for ages 2–18 (AHA). Four grams is about a teaspoon.',
      'Teen risks are skipped breakfasts, restrictive diets and eating disorders; their warning signs call for a clinician.',
    ],
    words: [
      { term: 'percentile', means: 'where a child falls among 100 children of the same age and sex' },
      { term: 'peak bone mass', means: 'the most bone a person builds, reached by about the early twenties' },
      { term: 'added sugar', means: 'sugar put into a food or drink, as opposed to the sugar naturally in fruit or milk' },
      { term: 'growth spurt', means: 'a short stretch of fast growth, as in the early teens' },
      { term: 'division of responsibility', means: 'the parent decides what, when and where; the child decides whether and how much' },
    ],
    homework: {
      deed: 'Find the added sugar in everything you drink for a day',
      how: 'For one day, check the Nutrition Facts label of every drink you have, or look it up online. Write down the “Added Sugars” grams and convert to teaspoons (divide by 4). Total them. Compare your total to 25 g, the AHA limit for a child, and 36 g (men) or 25 g (women), the AHA adult limits.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nutr201-3',
    title: 'Adult and older-adult nutrition',
    minutes: 14,
    goals: [
      'Say how energy and protein needs change across adulthood',
      'Name the nutrients older adults are most likely to lack',
      'Plan one balanced day of eating for an older adult',
    ],
    steps: [
      {
        say: 'Welcome back. Most of a life is lived as an adult, and most nutrition mistakes show up slowly. Today is the long middle and the long end.',
        board: {
          title: 'NUTR 201 · Lesson 3: Adults and Older Adults',
          lines: [
            'Adult goals: maintain, prevent',
            'Older adults: fewer calories, same nutrients',
            'Protein, calcium, vitamin D and B12',
            'A balanced day, planned',
          ],
        },
      },
      { say: 'For a healthy adult, the framework is simple. Eat enough to keep a steady weight, and spread it across the food groups.' },
      {
        say: 'The DRIs give a range for each energy nutrient, called the AMDR. A person can land anywhere inside it and be fine.',
        board: {
          title: 'Adult macronutrient ranges',
          lines: [
            'Carbohydrate: 45–65% of calories',
            'Fat: 20–35% of calories',
            'Protein: 10–35% of calories (RDA 0.8 g per kg)',
            'Fiber: about 14 g per 1,000 kcal (25–38 g a day)',
            'Sodium: under 2,300 mg a day',
          ],
        },
      },
      { say: 'Now age. After about 30, people slowly lose lean mass unless they work against it. A smaller engine burns less fuel.' },
      { say: 'So calories drop with age, but nutrient needs do not. A 75-year-old needs almost the same vitamins as a 35-year-old, from less food.' },
      {
        say: 'That makes older adults a case for nutrient density: every calorie must carry more. The Dietary Guidelines estimate the calories like this.',
        board: {
          title: 'Calories a day, ages 51 and up',
          lines: [
            'Women: about 1,600 (sedentary) to 2,200 (active)',
            'Men: about 2,000 (sedentary) to 2,600 (active)',
            'Same vitamin and mineral needs as before, or higher',
            'Higher: calcium and vitamin D; B12 needs a better source',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Ortiz, 78, has cut his portions in half “because I don’t move like I used to.” What is the biggest concern?',
          replies: ['His calories fall, but his vitamin and protein needs stay about the same', 'He will gain weight', 'He now needs more sodium', 'Nothing; older adults need half the food'],
          right: 0,
          why: 'Energy needs fall with age, but protein, calcium and vitamin needs do not. Halving every portion halves the vitamins too. He needs nutrient-dense food, not just less.',
        },
      },
      { say: 'Protein first. The standard RDA is 0.8 grams per kilogram. Several expert groups suggest older adults aim higher, about 1.0 to 1.2 g/kg.' },
      { say: 'Why? Muscle loss with age, called sarcopenia, speeds up when protein is low. Older muscles respond best to a good dose at each meal, not one dinner.' },
      {
        solve: {
          title: 'Protein for an older woman',
          prompt: 'A 70 kg older woman aims for 1.2 g of protein per kg a day, spread evenly over three meals. How many grams of protein at each meal?',
          answer: 28,
          unit: 'g',
          hints: [
            'First the day’s total: 1.2 g per kg times her weight in kg.',
            '1.2 × 70 = 84 g in all. Now split it across three meals.',
          ],
          solution: '1.2 × 70 = 84 g a day. 84 ÷ 3 = 28 g per meal. An egg and a cup of Greek yogurt at breakfast is about 25 to 30 g.',
          after: 'Twenty-eight grams a meal. That is a changed breakfast for many people: toast alone gives about 4 g.',
        },
      },
      {
        say: 'Next, the micronutrients that older adults miss. Calcium and vitamin D go together, for bone. Vitamin B12 is the odd one out.',
        board: {
          title: 'Older adults: nutrients to watch',
          lines: [
            'Calcium: 1,200 mg (women 51+, and all adults 71+)',
            'Vitamin D: 600 IU to age 70, 800 IU from age 71',
            'Vitamin B12: 2.4 mcg; older stomachs absorb food B12 poorly',
            'So: B12 from fortified foods or a supplement',
            'Fluid: thirst fades with age, so drink on a schedule',
          ],
        },
      },
      { say: 'Food B12 is bound to protein and needs stomach acid to be freed. With age, many make less acid. Fortified cereal and supplements carry B12 free.' },
      { say: 'Medicines matter too. Metformin and acid reducers can lower B12. Warfarin needs steady vitamin K from greens, not none. Ask what is in the pill box.' },
      { say: 'Then come the practical barriers: bad teeth, dulled taste, loneliness, a hard walk to the store. Meals on Wheels exists because of them.' },
      {
        lab: {
          title: 'Planning a day for an older adult',
          at: 0,
          intro: 'Come to the demonstration table. I have cards laid out for Mrs. Weller, 75, about 1,700 calories a day. Let’s fill her day together.',
          steps: [
            {
              do: 'Lay out the breakfast cards',
              see: 'Two choices lie on the table: toast with jam and tea, or oatmeal made with milk, topped with berries, plus a boiled egg. The second has a lot more protein and calcium.',
            },
            {
              do: 'Pick the better breakfast',
              ask: 'Her clinician wants more protein and calcium in Mrs. Weller’s day. Which breakfast do you choose?',
              replies: ['Toast with jam and tea', 'Oatmeal with milk, berries and an egg'],
              right: 1,
              why: 'The oatmeal breakfast brings roughly 20 g of protein and a good share of the calcium she needs. Toast and jam gives about 4 g of protein and almost no calcium.',
            },
            {
              do: 'Build lunch and dinner',
              see: 'You add lentil soup, a slice of whole-grain bread, and yogurt at lunch. Dinner: baked salmon, brown rice and steamed broccoli. A snack: cheese with an apple.',
            },
            {
              do: 'Count the calcium',
              ask: 'Which group is carrying most of her calcium across the day?',
              replies: ['Milk, yogurt and cheese', 'Rice and bread', 'Fruit and tea'],
              right: 0,
              why: 'Milk in the oatmeal, the yogurt and the cheese add up to roughly 800 mg. Broccoli and the rest of the day help fill her 1,200 mg.',
            },
            {
              do: 'Add what she might miss',
              see: 'You mark two notes on the card: a glass of water with each meal and each medicine, and fortified cereal or a B12 supplement, which her clinician can confirm.',
            },
          ],
          record: 'In your own words: which two changes would you make first to a plate of toast and tea?',
          after: 'Notice how little food that is. The whole day fits in 1,700 calories because every item earns its place.',
        },
      },
      {
        check: {
          ask: 'Which single swap does the most for an older adult’s muscle and bone?',
          replies: ['Toast and jam at breakfast', 'Greek yogurt with berries at breakfast', 'Plain tea in the morning', 'A bigger dinner only'],
          right: 1,
          why: 'Yogurt gives protein and calcium in one bowl, and protein is best spread across meals. A big dinner alone misses the muscle response that each meal can give.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do older adults need fewer calories but not fewer nutrients, and what follows from that?',
          look: ['calories', 'nutrients', 'lean mass', 'dense'],
          model: 'Lean mass falls with age, so calorie needs fall, but vitamin, mineral and protein needs stay the same or rise. So older adults need nutrient-dense foods: more protein, calcium, vitamin D and B12 in less food.',
        },
      },
      { pause: PAUSE },
      { say: 'Today’s one-liner: less fuel, the same building blocks. Next we use these ideas to manage disease.' },
    ],
    recap: [
      'Adult ranges are flexible: carbohydrate 45–65%, fat 20–35%, protein 10–35% of calories, sodium under 2,300 mg.',
      'Calorie needs fall with age, but vitamin and mineral needs do not. So older adults need nutrient-dense food.',
      'Older adults are often advised about 1.0–1.2 g of protein per kg a day, spread across meals, to protect muscle.',
      'Watch calcium (1,200 mg), vitamin D (800 IU from 71) and B12 (from fortified foods or supplements), and fluids.',
    ],
    words: [
      { term: 'AMDR', means: 'the range of calories from carbohydrate, fat or protein that goes with good health' },
      { term: 'sarcopenia', means: 'loss of muscle mass and strength with age' },
      { term: 'nutrient density', means: 'how many vitamins, minerals and protein a food gives per calorie' },
      { term: 'vitamin B12', means: 'a vitamin needed for nerves and blood; older adults often absorb food B12 poorly' },
      { term: 'lean mass', means: 'body weight that is not fat: muscle, organs and bone' },
    ],
    homework: {
      deed: 'Plan and write down one day of meals for an older adult',
      how: 'Pick a real person, such as a grandparent, or make up one at about 1,700 calories. Write breakfast, lunch, dinner and two snacks. Aim for about 28 g of protein a meal, three servings of dairy or fortified alternatives, and water with each meal. Look up protein grams on a food database such as USDA FoodData Central.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nutr201-4',
    title: 'Diet in diabetes, blood pressure and heart disease',
    minutes: 14,
    goals: [
      'Explain how carbohydrate counting and the plate method manage blood sugar',
      'Describe the DASH eating pattern and a sodium goal for high blood pressure',
      'Say which fats and fibers help the heart and which hurt it',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson. Three conditions fill clinics: diabetes, high blood pressure and heart disease. Food is part of treating all three.',
        board: {
          title: 'NUTR 201 · Lesson 4: Diet and Disease',
          lines: [
            'Diabetes: carbohydrate and blood sugar',
            'High blood pressure: sodium and the DASH pattern',
            'Heart disease: fats, fiber and fish',
            'A dietitian individualizes; these are the basics',
          ],
        },
      },
      { say: 'One caution first. Diet does not replace medicine. Patients on insulin or pills need their care team to adjust treatment as their eating changes.' },
      {
        say: 'Diabetes first. In type 2 the body resists insulin; in type 1 it makes none. Either way, blood sugar rises after carbohydrate, so we manage that.',
        board: {
          title: 'Diabetes and food',
          lines: [
            'No single “diabetes diet”; the pattern must fit the person',
            'Keep carbohydrate steady from day to day and meal to meal',
            'More fiber, whole grains, non-starchy vegetables',
            'Cut sugary drinks; losing 5–10% of weight helps type 2',
            'A1c goal: under 7% for many adults (ADA), set by the clinician',
          ],
        },
      },
      { say: 'A1c is the average blood sugar over about three months, as a percent. It tells you whether the plan is working beyond one finger-stick.' },
      {
        say: 'The plate method is the simplest tool: half the plate non-starchy vegetables, a quarter lean protein, a quarter carbohydrate foods, and water.',
      },
      { say: 'For patients who dose insulin to meals, carb counting is more exact. Each 15 g of carbohydrate is one “carb choice”; the total includes fiber.' },
      {
        solve: {
          title: 'Counting the carbohydrate choices',
          prompt: 'A patient’s dinner plate has 45 g of carbohydrate in rice, 15 g in a roll, and 15 g in a cup of milk. How many 15-gram carb choices is the meal?',
          answer: 5,
          hints: [
            'First add up the grams of carbohydrate on the plate.',
            '45 + 15 + 15 = 75 g. Now divide by 15 g per choice.',
          ],
          solution: '45 + 15 + 15 = 75 g of carbohydrate. 75 ÷ 15 = 5 carb choices. A patient told to eat 3 to 4 choices at dinner would trim the roll or the milk.',
          after: 'Five choices. A patient with a target of 3 to 4 would drop the roll. The method is that simple.',
        },
      },
      {
        check: {
          ask: 'A patient with diabetes feels shaky and sweaty. Her meter reads 62 mg/dL. What should she do first?',
          replies: ['Take 15 g of fast carbohydrate, such as juice, and recheck in 15 minutes', 'Eat a large meal of protein and fat', 'Do nothing and take her insulin', 'Go for a walk to burn it off'],
          right: 0,
          why: 'Under 70 mg/dL is low blood sugar. The “rule of 15” uses 15 g of fast carbohydrate, then a recheck after 15 minutes. Protein and fat act too slowly; more insulin or exercise would lower it further.',
        },
      },
      {
        say: 'Now blood pressure. Normal is under 120/80. Stage 1 high blood pressure starts at 130/80 on the ACC and AHA scale. Diet has real power here.',
        board: {
          title: 'High blood pressure: DASH and sodium',
          lines: [
            'DASH: fruits, vegetables, whole grains, low-fat dairy',
            'Plus beans, nuts, fish, little red meat and sweets',
            'Sodium: under 2,300 mg a day; AHA ideal 1,500 mg',
            'Most sodium comes from packaged and restaurant food',
            'Potassium helps, but not with advanced kidney disease',
          ],
        },
      },
      { say: 'Only about a tenth of the sodium Americans eat is added at home, in the pot or at the table. Most is in bread, soup, deli meat and restaurant meals.' },
      { say: 'That is why label reading beats the shaker. And why “low sodium” has a legal meaning: 140 mg or less per serving.' },
      {
        lab: {
          title: 'Reading a soup can for sodium',
          at: 2,
          intro: 'Back at the jars and scales. Ravi found a can of soup. Let’s read it the way you would for a patient on a sodium limit.',
          steps: [
            {
              do: 'Read the serving information',
              see: 'The label says: Serving size 1 cup, about 2.5 servings per container, and Sodium 800 mg per serving. The can looks like a single bowl, but it is not.',
            },
            {
              do: 'Work out the whole can',
              ask: 'If a patient eats the entire can, how much sodium is that?',
              replies: ['800 mg', '2,000 mg', '3,200 mg'],
              right: 1,
              why: '800 mg × 2.5 servings = 2,000 mg, which is most of the day’s 2,300 mg limit, and more than the 1,500 mg AHA ideal.',
            },
            {
              do: 'Compare the claims',
              see: 'Two other cans lie beside it. One says “reduced sodium,” the other “low sodium.” Their labels show 560 mg and 130 mg per serving.',
            },
            {
              do: 'Pick the true low-sodium can',
              ask: 'By the FDA definition (140 mg or less per serving), which can is truly low sodium?',
              replies: ['The reduced-sodium can at 560 mg', 'The low-sodium can at 130 mg', 'Both are'],
              right: 1,
              why: '“Low sodium” means 140 mg or less per serving. “Reduced sodium” only means at least 25% less than the regular version, which can still be a lot.',
            },
            {
              do: 'Rinse a can of beans',
              see: 'Ravi drains canned beans and rinses them under water. The packing liquid carries much of the salt, so rinsing cuts the sodium a lot, though not to zero.',
            },
          ],
          record: 'In your own words: why is a “reduced sodium” label not the same promise as “low sodium”?',
          after: 'That one habit, reading per serving and per container, is worth more than any lecture on salt.',
        },
      },
      {
        say: 'Last, the heart. High LDL cholesterol builds plaque in arteries. Food changes it through the fats we choose and the fiber we eat.',
        board: {
          title: 'Eating for the heart',
          lines: [
            'Replace saturated fat with unsaturated (olive oil, nuts)',
            'Saturated fat: under 10% of calories (AHA aims for 5–6%)',
            'Avoid trans fat: partially hydrogenated oils',
            'Soluble fiber (oats, beans) lowers LDL',
            'Fish twice a week; a Mediterranean pattern fits',
          ],
        },
      },
      { say: 'Swapping, not just cutting, is what works. Replacing butter with olive oil helps. Replacing it with refined carbohydrate does not.' },
      {
        check: {
          ask: 'A man with high LDL wants to cut saturated fat. Which swap helps the most?',
          replies: ['Butter on toast to olive oil on whole-grain bread', 'Butter to white rice and jam', 'Oatmeal to a sugary doughnut', 'Fish to a cheeseburger'],
          right: 0,
          why: 'Swap saturated fat for unsaturated fat and keep the whole grains. Replacing fat with refined carbs does not lower heart risk much, and a doughnut or burger moves the wrong way.',
        },
      },
      {
        note: {
          prompt: 'Pick one of the three conditions. Write the two food changes you would suggest first, in plain words.',
          example: 'High blood pressure: read labels for sodium per serving; add a fruit or vegetable to every meal.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole lifespan. One-liner for today: patterns, labels, swaps. Keep the plan fit to the person, and keep the care team in the loop.' },
    ],
    recap: [
      'For diabetes, keep carbohydrate steady and in counted portions. Use the plate method, and treat a low (under 70 mg/dL) with 15 g of fast carbohydrate.',
      'For high blood pressure, follow the DASH pattern and keep sodium under 2,300 mg; most sodium is in packaged and restaurant food.',
      '“Low sodium” means 140 mg or less per serving. Read the per-container total before the per-serving number.',
      'For the heart, swap saturated fat for unsaturated, avoid trans fat, add soluble fiber and fish. Diet supports treatment, never replaces it.',
    ],
    words: [
      { term: 'A1c', means: 'a blood test showing average blood sugar over about three months' },
      { term: 'carb choice', means: 'a serving with 15 grams of carbohydrate, used to plan meals' },
      { term: 'DASH', means: 'an eating pattern, rich in fruits, vegetables and low-fat dairy, shown to lower blood pressure' },
      { term: 'LDL', means: 'the cholesterol carried in blood that can build plaque in arteries' },
      { term: 'saturated fat', means: 'fat found mostly in animal foods and tropical oils that raises LDL' },
      { term: 'trans fat', means: 'a harmful fat made by partially hydrogenating oils' },
    ],
    homework: {
      deed: 'Read three food labels for sodium per container',
      how: 'Pick three packaged foods in your kitchen, such as a soup, a frozen meal and a bread. For each, write the sodium per serving, the servings per container, and the sodium in the whole container. Compare each to 2,300 mg. Which is the surprise?',
    },
  },
];

export const EXAM = [
  {
    ask: 'A woman is in her second trimester and healthy. About how much more energy does she need each day, compared to before pregnancy?',
    replies: ['About 340 kcal', 'None at all', 'About 1,000 kcal', 'About 700 kcal'],
    right: 0,
    why: 'The second trimester adds about 340 kcal, the third about 450. The first trimester adds none. A jump of 1,000 kcal would be far too much.',
  },
  {
    ask: 'A patient who could become pregnant asks which supplement lowers the risk of neural tube defects. What do you say?',
    replies: ['Vitamin C, 500 mg', 'Folic acid, 400 mcg a day', 'Vitamin A, high dose', 'Calcium, 1,000 mg'],
    right: 1,
    why: 'Folic acid, 400 mcg a day, starting before conception, lowers neural tube defect risk. High-dose vitamin A can actually harm a pregnancy.',
  },
  {
    ask: 'A new mother is told to avoid cold deli turkey during pregnancy. What is the safest way to still eat it?',
    replies: ['Rinse it with water first', 'Eat only a small slice', 'Heat it until steaming hot', 'Buy the organic brand'],
    right: 2,
    why: 'Listeria survives refrigeration but not heat. Steaming hot kills it. Rinsing, a small portion or an organic label do not remove the risk.',
  },
  {
    ask: 'A breastfed 4-month-old gets no formula. Which supplement does the AAP advise from the first days of life?',
    replies: ['Iron-free multivitamin', 'Calcium drops', 'Vitamin C drops', 'Vitamin D drops, 400 IU a day'],
    right: 3,
    why: 'Breast milk is low in vitamin D, so breastfed infants get 400 IU daily as drops. Formula is already fortified with it.',
  },
  {
    ask: 'A toddler eats very little at some meals but is growing steadily on his own curve. What is the best advice for the parent?',
    replies: ['Offer regular meals and let him decide how much he eats', 'Make him finish every plate', 'Give milk all day to fill the gap', 'Switch to a growth supplement shake'],
    right: 0,
    why: 'A steady growth curve says intake is enough. The parent controls what, when and where; the child controls whether and how much. Pressure or constant milk makes the problem worse.',
  },
  {
    ask: 'A 14-year-old gets 450 mg of calcium from food and no dairy. What is her daily calcium target, and how big is her gap?',
    replies: ['1,000 mg; gap 550 mg', '1,300 mg; gap 850 mg', '1,300 mg; gap 450 mg', '1,200 mg; gap 750 mg'],
    right: 1,
    why: 'Ages 9–18 need 1,300 mg. 1,300 − 450 = 850 mg, close to three cups of milk or the equivalent.',
  },
  {
    ask: 'Why do many older adults need a B12 supplement or fortified foods even with a good diet?',
    replies: ['B12 is only found in processed foods', 'They no longer need B12', 'Less stomach acid means poor absorption of B12 bound in food', 'Their kidneys remove it faster'],
    right: 2,
    why: 'Food B12 is bound to protein and stomach acid frees it. Many older adults make less acid. Supplemental and fortified B12 is not bound, so it absorbs.',
  },
  {
    ask: 'A 60 kg older woman aims for 1.2 g of protein per kg a day over three meals. About how many grams per meal?',
    replies: ['8 g', '16 g', '36 g', '24 g'],
    right: 3,
    why: '1.2 × 60 = 72 g a day. Divided by three meals, that is 24 g per meal.',
  },
  {
    ask: 'A patient with diabetes eats 75 g of carbohydrate at dinner. Using 15 g per carb choice, how many choices is that?',
    replies: ['3 choices', '7.5 choices', '5 choices', '15 choices'],
    right: 2,
    why: '75 ÷ 15 = 5 choices. Dividing grams by 15 is the whole method.',
  },
  {
    ask: 'A soup label shows 700 mg of sodium per serving and 3 servings per can. A patient limited to 2,300 mg a day eats the whole can. What happens?',
    replies: ['He takes in 2,100 mg, nearly his whole day’s limit', 'He takes in about 700 mg, well under his limit', 'He takes in 2,100 mg, but that is under half the limit', 'He takes in 3,000 mg, but the label says low sodium'],
    right: 0,
    why: '700 × 3 = 2,100 mg, about 91% of 2,300 mg. Per-serving numbers hide the can’s total. And 700 mg is far above 140 mg, the “low sodium” line.',
  },
];
