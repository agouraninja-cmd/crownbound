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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nutr201-5',
    title: 'Pregnancy and infant feeding: worked cases',
    minutes: 14,
    goals: [
      'Check a pregnant patient’s day against the limits for caffeine, fish and risky foods',
      'Work out a baby’s daily formula and the amount for each feeding',
      'Spot the common feeding mistakes before they reach the bottle or the bowl',
    ],
    steps: [
      {
        say: 'Welcome back to Unit 2. In Unit 1 you learned the numbers. Now you use them on real people, the way a clinic does, one case at a time.',
        board: {
          title: 'NUTR 201 · Lesson 5: Cases, Pregnancy to Infancy',
          lines: [
            'Case 1: a pregnant woman’s day, checked',
            'Case 2: a baby’s formula, worked out',
            'Case 3: the mistakes that really happen',
            'Method: find the number, do the sum, check the answer',
          ],
        },
      },
      { say: 'Case one. Dana is 28 weeks pregnant. She asks, “Is my morning routine okay?” You have the limits from Lesson 1. Let’s use them.' },
      {
        say: 'First the caffeine. The limit is under about 200 mg a day. Caffeine hides in more than coffee, so we add up everything she had.',
        board: {
          title: 'Caffeine tally (about, per serving)',
          lines: [
            'Check the label first; brands differ a lot',
            'Brewed coffee, 8 oz: about 95 mg',
            'Green tea, 8 oz: about 30 mg',
            'Dark chocolate, one square: about 12 mg',
            'Limit in pregnancy: under about 200 mg a day',
          ],
        },
      },
      {
        solve: {
          title: 'Dana’s caffeine room',
          prompt: 'Dana had one 8 oz coffee (about 95 mg), a cup of green tea (about 30 mg) and a square of dark chocolate (about 12 mg). How many mg are left under the 200 mg limit?',
          answer: 63,
          tolerance: 2,
          unit: 'mg',
          hints: [
            'Add up what she has already had: three amounts.',
            '95 + 30 + 12 = 137 mg so far. Subtract that from 200.',
          ],
          solution: '95 + 30 + 12 = 137 mg so far. 200 − 137 = 63 mg left, which is less than a second cup of coffee. A real tally always uses the label when there is one.',
          after: 'Sixty-three. So no second cup. A tally takes one minute and ends the guessing.',
        },
      },
      { say: 'Case two is her lunch. Dana has a work lunch coming, and she wants a safe choice. This is where listeria and mercury meet the menu.' },
      {
        check: {
          ask: 'Which lunch is the safest choice for Dana at 28 weeks?',
          replies: ['Cold hot dogs from the fridge', 'Raw oysters', 'Refrigerated smoked salmon on a bagel', 'Baked salmon with rice and vegetables'],
          right: 3,
          why: 'Cooked salmon is low in mercury and safe. Raw shellfish, cold smoked fish and cold hot dogs can carry listeria or other germs, unless heated until steaming hot.',
        },
      },
      { say: 'Notice the method. You did not memorize a menu. You asked two questions: is it cooked through, and is the fish a low-mercury kind?' },
      {
        say: 'Before the baby’s case, here is a short list of mistakes I saw in real pharmacy lines. Each one is easy to catch once you know it.',
        board: {
          title: 'Feeding mistakes that really happen',
          lines: [
            'Heaped scoops, or fewer scoops to stretch a can',
            'Warming a bottle in the microwave: hot spots scald',
            'Cereal in the bottle, or juice before 12 months',
            'Honey before the first birthday, in any form',
            'A bottle left out, or a half-drunk one saved for later',
          ],
        },
      },
      {
        say: 'Case three is the baby. A formula-fed infant takes about 2.5 ounces per pound of body weight a day, up to about 32 ounces. It is a guide.',
        board: {
          title: 'How much formula? (AAP guide)',
          lines: [
            'About 2.5 oz per pound of body weight per day',
            'Top out near 32 oz a day, then solids take over',
            'Newborns feed often: 8 to 12 times in 24 hours',
            'Hunger cues beat the clock: the baby has the last word',
            'Poor weight gain: call the pediatrician, do not guess',
          ],
        },
      },
      {
        solve: {
          title: 'A baby’s day of formula',
          prompt: 'A baby weighs 11 pounds. Using 2.5 ounces per pound a day, about how many ounces of formula does the baby take in 24 hours?',
          answer: 27.5,
          tolerance: 0.5,
          unit: 'oz',
          hints: [
            'Multiply the rate by the weight: ounces per pound times pounds.',
            '2.5 × 11. Think 2 × 11 = 22, then add half of 11, which is 5.5.',
          ],
          solution: '2.5 × 11 = 27.5 ounces in 24 hours. That is under the 32 ounce ceiling. Split across 6 feedings it is about 4.6 ounces each.',
          after: 'About twenty-seven and a half ounces. A parent can use that number to see whether the day was on track.',
        },
      },
      { say: 'Divide the day by the number of feedings and you have the bottle size. A tired parent at 3 a.m. is glad someone did that sum already.' },
      { say: 'Why the 32 ounce ceiling? Past that, a baby is usually ready for solids, and the milk would crowd out iron-rich foods. The weight chart decides.' },
      { say: 'And a safe-handling note. Warm a bottle in a bowl of warm water, never the microwave, and test a drop on your wrist before the baby feeds.' },
      {
        lab: {
          title: 'Setting up a day’s bottles',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has a baby’s weight on a card and a row of labeled bottles. We set up the whole day, then check it.',
          steps: [
            {
              do: 'Read the card',
              see: 'The card says: baby, 12 pounds, six bottles a day, powder formula, one level scoop per 2 fluid ounces of water.',
            },
            {
              do: 'Work out the day’s volume',
              ask: 'At 2.5 ounces per pound, about how many ounces does a 12 pound baby take in a day?',
              replies: ['About 24 oz', 'About 30 oz', 'About 40 oz'],
              right: 1,
              why: '2.5 × 12 = 30 ounces. Forty ounces would pass the 32 ounce ceiling, and 24 would be a little under what the guide suggests.',
            },
            {
              do: 'Divide by six bottles',
              ask: 'How many ounces of water go in each of six bottles?',
              replies: ['4 oz', '5 oz', '6 oz'],
              right: 1,
              why: '30 ÷ 6 = 5 ounces a bottle. Odessa notes that a real baby may take 4 one time and 6 the next. The day’s total matters more than one bottle.',
            },
            {
              do: 'Count the scoops for one bottle',
              ask: 'One scoop goes with 2 oz of water. How many level scoops for a 5 oz bottle?',
              replies: ['2 scoops', '2.5 scoops', '3 scoops'],
              right: 1,
              why: '5 ÷ 2 = 2.5 level scoops. Many parents prefer 4 oz or 6 oz bottles because the scoops come out whole numbers.',
            },
            {
              do: 'Spot the shortcut',
              ask: 'Odessa sees a bottle made with half the water and “just a bit more powder to stretch it.” What is wrong?',
              replies: ['Nothing, since the scoops are the same', 'Water and powder must be in the label’s ratio; stretching underfeeds the baby', 'It only changes the taste'],
              right: 1,
              why: 'Diluting formula to stretch it leaves a baby short of calories and salts, and can be dangerous. If money is the problem, there is help, which Unit 3 covers.',
            },
          ],
          record: 'In your own words: how would you check a day of bottles in under a minute?',
          after: 'Weight, times 2.5, divided by feedings. Three steps, and a parent can repeat them at home.',
        },
      },
      {
        say: 'Case four is starting solids at about six months. The signs are readiness, not the calendar. Here is what a parent can watch for.',
        board: {
          title: 'Ready for solid foods?',
          lines: [
            'Sits with support and holds his head steady',
            'Watches food and opens his mouth for a spoon',
            'No longer pushes food out with his tongue',
            'Age: about 6 months, never before 4 months',
            'First foods: iron-rich, soft, with no added salt or sugar',
          ],
        },
      },
      {
        check: {
          ask: 'A mother asks if she should stir cereal into her 3-month-old’s bottle “so he sleeps better.” What do you say?',
          replies: ['Yes, a little helps every baby', 'Yes, if the cereal is iron-fortified', 'No; solids wait until about six months and do not improve sleep', 'Only at night'],
          right: 2,
          why: 'Cereal in the bottle adds no proven sleep benefit, can be a choking and overfeeding risk, and starts solids before the baby is ready. Wait for readiness around six months.',
        },
      },
      {
        check: {
          ask: 'Which first food is the best match for a breastfed 6-month-old’s needs?',
          replies: ['Plain apple juice', 'Iron-fortified infant cereal or pureed meat', 'Sweetened applesauce', 'Cow’s milk in a bottle'],
          right: 1,
          why: 'Breastfed babies’ iron stores run low by about six months. Iron-fortified cereal and meats or beans give iron. Juice and cow’s milk are not for infants this age.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you check the label and the ratio, and not rely on “what worked for my sister’s baby”?',
          look: ['label', 'ratio', 'dilution', 'weight'],
          model: 'Formula is dosed by a ratio that matches a baby’s kidneys and weight. Too watery underfeeds the baby and too concentrated strains the kidneys, so the label and the baby’s own weight are the guide, not another baby’s routine.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You just ran four small cases with three skills: look up the limit, do the sum, and check it makes sense. Keep that habit.' },
    ],
    recap: [
      'Caffeine in pregnancy is under about 200 mg a day; add up every source and use the label when there is one.',
      'Formula is about 2.5 ounces per pound a day, up to about 32 ounces; divide by the number of feedings for the bottle size.',
      'Never dilute or concentrate formula; the can’s ratio of powder to water is a dose.',
      'Start solids around six months when the baby is ready; iron-rich foods first, nothing in the bottle.',
    ],
    words: [
      { term: 'tally', means: 'adding up every source of something, such as caffeine, over a day' },
      { term: 'hunger cues', means: 'a baby’s signs of being hungry or full, such as rooting or turning away' },
      { term: 'ratio', means: 'the fixed amount of powder to water that the formula label gives' },
      { term: 'readiness', means: 'the signs a baby can start solids, such as sitting with support and steady head control' },
    ],
    homework: {
      deed: 'Tally a day of caffeine and check it against the pregnancy limit',
      how: '1. For one day, write down every drink, chocolate and medicine you take that could hold caffeine. 2. Look up the caffeine of each on its label or on a nutrition database. 3. Add them up. 4. Compare the total with 200 mg, the pregnancy limit, and note the biggest source. Keep the page.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nutr201-6',
    title: 'Children and teens: growth, sugar and choking cases',
    minutes: 14,
    goals: [
      'Work out a child’s BMI and say what the number can and cannot tell you',
      'Total a child’s added sugar from labels and compare it with the limit',
      'Name the foods that are choking hazards for young children',
    ],
    steps: [
      {
        say: 'Welcome back. Today three families walk in with three worries: a thin-looking child, a sugary diet, and a scary choking moment.',
        board: {
          title: 'NUTR 201 · Lesson 6: Children and Teens, Cases',
          lines: [
            'Case 1: is this child growing well?',
            'Case 2: how much sugar was that?',
            'Case 3: which foods can choke a small child?',
            'Case 4: a hungry teenage athlete',
          ],
        },
      },
      { say: 'Case one. A mother says her 9-year-old “looks heavy.” Your job is not to judge by eye. Your job is to measure, then plot.' },
      {
        say: 'BMI is weight in kilograms divided by height in meters, squared. For a child, the number alone means nothing until it is plotted by age and sex.',
        board: {
          title: 'BMI and the child',
          lines: [
            'BMI = kg ÷ (meters × meters)',
            'Plot it on the CDC BMI-for-age chart for his sex',
            'The percentile, not the BMI number, is what is read',
            'One point is a snapshot; a line over time is the story',
            'A changing line goes to the pediatrician',
          ],
        },
      },
      {
        solve: {
          title: 'A child’s BMI',
          prompt: 'A boy weighs 36 kg and is 1.40 meters tall. What is his BMI? Round to one decimal.',
          answer: 18.4,
          tolerance: 0.1,
          hints: [
            'Square the height first: 1.40 × 1.40.',
            '1.40 × 1.40 = 1.96. Then divide 36 by 1.96.',
          ],
          solution: '1.40 × 1.40 = 1.96. 36 ÷ 1.96 = 18.37, which rounds to 18.4. Plotted at age 9 on the CDC chart, that number gives a percentile.',
          after: 'Eighteen point four. Now you plot it and read the line. Never give the family the raw number as a verdict.',
        },
      },
      { say: 'Many adults mix up the adult cutoffs with a child’s. A BMI of 18.4 is ordinary for an adult and may be high or low for a child, by age.' },
      {
        check: {
          ask: 'A 6-year-old’s BMI is 15.5. What is the right next step?',
          replies: ['Tell the parents he is underweight', 'Tell the parents he is overweight', 'Plot it on the CDC BMI-for-age chart for his sex and read the percentile', 'Use the adult BMI table'],
          right: 2,
          why: 'Children’s BMI must be read against children of the same age and sex. Only the percentile says whether a number is typical, and the trend over time says more still.',
        },
      },
      {
        solve: {
          title: 'A child’s added sugar',
          prompt: 'In one day a child had cereal (11 g added sugar), a flavored yogurt (14 g) and a juice box labeled Added Sugars 6 g. What is the total, in grams?',
          answer: 31,
          unit: 'g',
          hints: [
            'Add the added sugars from the three foods.',
            '11 + 14 + 6. Then compare the total with the limit of 25 g.',
          ],
          solution: '11 + 14 + 6 = 31 g of added sugar, over the AHA limit of under 25 g a day for children, and that is before dessert. Four grams is about a teaspoon, so it is nearly 8 teaspoons.',
          after: 'Thirty-one grams, already past the limit. Not one of those items looked like candy.',
        },
      },
      {
        lab: {
          title: 'Two yogurts, one label each',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has two yogurt cups. We read the labels the way you would for a family, and weigh out the sugar.',
          steps: [
            {
              do: 'Read the plain yogurt label',
              see: 'Plain yogurt, 6 oz: Total Sugars 7 g, Added Sugars 0 g. The sugar is lactose, the natural sugar in milk, and it has milk’s protein and calcium.',
            },
            {
              do: 'Read the flavored yogurt label',
              see: 'Flavored yogurt, 6 oz: Total Sugars 17 g, Added Sugars 12 g. Ravi spoons 12 grams, three level teaspoons, onto a plate.',
            },
            {
              do: 'Turn the added sugar into teaspoons',
              ask: 'About how many teaspoons of added sugar are in the flavored cup, at 4 grams a teaspoon?',
              replies: ['About 2', 'About 3', 'About 6'],
              right: 1,
              why: '12 ÷ 4 = 3 teaspoons. The plain cup has none, so the difference is exactly the added sugar.',
            },
            {
              do: 'Try a fix that keeps the flavor',
              ask: 'Which swap cuts the sugar and keeps the cup tasty?',
              replies: ['Plain yogurt with sliced fruit or a little jam stirred in', 'A larger flavored cup', 'A “diet” sweetened drink beside it'],
              right: 0,
              why: 'Plain yogurt with fruit keeps the protein and calcium, and the child controls the sweetness. A bigger cup or another sweet drink adds more.',
            },
          ],
          record: 'In your own words: how do you tell a family where the added sugar is, using only the label?',
          after: 'Read “Added Sugars,” not “Total.” That one line decides the case.',
        },
      },
      { say: 'Case two. A father says his daughter “barely eats sugar.” You ask what she drinks, and you read the labels together.' },
      { say: 'Juice and flavored milk count in that total too. That is why “he barely eats sugar” and “he is over the limit” can both be true.' },
      { say: 'Case three is a different kind of emergency. A child choked on a hot dog at a picnic. Parents want a list, and there is a real one.' },
      {
        say: 'Children under 4 are at the highest risk, because they have small airways and few back teeth. Round, firm, slippery or sticky foods are the worst.',
        board: {
          title: 'Choking hazards for young children',
          lines: [
            'Whole grapes, cherry tomatoes: cut lengthwise in quarters',
            'Hot dogs: cut lengthwise, then into small pieces',
            'Whole nuts, popcorn, hard candy, chewing gum: avoid',
            'Raw carrot or apple chunks: cook, grate or slice thin',
            'Spoonfuls of peanut butter: spread thin, never a blob',
          ],
        },
      },
      {
        check: {
          ask: 'A 2-year-old is served whole grapes for a snack. What do you advise?',
          replies: ['Fine; grapes are a healthy fruit', 'Peel them and serve whole', 'Cut each grape lengthwise into quarters, and sit with the child to eat', 'Freeze them first'],
          right: 2,
          why: 'A whole grape fits the airway like a plug. Quarter lengthwise, and keep eating a seated, supervised moment. Peeling or freezing does not change the shape or the risk.',
        },
      },
      { say: 'Cut food small, sit the child down to eat, and watch. Children who walk, run or lie down with food in the mouth choke more easily.' },
      { say: 'A choking child often cannot cry or cough. Anyone who feeds children should take an infant and child first-aid class, which the Red Cross offers.' },
      {
        say: 'Case four is a 15-year-old soccer player who is always hungry. Her needs are high, and her best fuel is ordinary food on a plan.',
        board: {
          title: 'Fueling a teen athlete',
          lines: [
            'Meals on schedule: breakfast is not optional',
            'Carbohydrate plus protein 2 to 3 hours before practice',
            'Water first; sports drinks only for long, hard sessions',
            'A snack with protein soon after hard training',
            'Food first; most supplements are not advised for teens',
          ],
        },
      },
      {
        check: {
          ask: 'A teen athlete asks if she needs an energy drink before practice. What is the best advice?',
          replies: ['Yes, one per practice for energy', 'Only if it is sugar-free', 'No; a meal with carbohydrate 2 to 3 hours before, and water, is better', 'Yes, but only before games'],
          right: 2,
          why: 'The AAP advises against energy drinks for children and teens, because of the caffeine and other stimulants. A normal meal with carbohydrate a few hours before practice, plus water, does the job.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask a parent who says, “My child won’t eat anything.” Words you could say out loud.',
          example: 'What did she eat across the whole week? How is she growing on her chart? What is she drinking between meals?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Four cases, one habit: measure, plot or read the label, then advise. When a child’s growth line changes, the case belongs to a clinician.' },
    ],
    recap: [
      'BMI is kilograms divided by meters squared, but for a child only the percentile on the CDC chart for age and sex means anything.',
      'Read “Added Sugars,” not “Total Sugars,” and divide by 4 to get teaspoons; the AHA limit for children is under 25 g a day.',
      'Cut round foods such as grapes and hot dogs lengthwise; avoid whole nuts, popcorn and hard candy for children under 4.',
      'Teen athletes need meals on a plan and water, not energy drinks.',
    ],
    words: [
      { term: 'BMI', means: 'body mass index: weight in kg divided by height in meters squared' },
      { term: 'BMI-for-age', means: 'a child’s BMI plotted by age and sex, read as a percentile' },
      { term: 'lactose', means: 'the natural sugar in milk, not counted as added sugar' },
      { term: 'choking hazard', means: 'a food whose shape, size or texture can block a small child’s airway' },
      { term: 'energy drink', means: 'a drink with caffeine and stimulants, not advised for children and teens' },
    ],
    homework: {
      deed: 'Read two yogurt or cereal labels and convert their added sugar to teaspoons',
      how: '1. In a store or your kitchen, pick two versions of one food, such as plain and flavored yogurt. 2. Write down Total Sugars and Added Sugars for each, per serving. 3. Divide the added sugar by 4 to get teaspoons. 4. Write one sentence saying which you would pick for a child and why.',
      link: 'https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nutr201-7',
    title: 'Older adults: weight loss, fluids and medicines',
    minutes: 14,
    goals: [
      'Work out how much weight a patient has lost and say whether it is a warning sign',
      'Name the usual causes of poor appetite in older adults and food-first fixes',
      'Match common medicines with the food rules that go with them',
    ],
    steps: [
      {
        say: 'Welcome back. Older adults rarely walk in saying, “I am malnourished.” They say their pants are loose, or that food “just tastes of nothing.”',
        board: {
          title: 'NUTR 201 · Lesson 7: Older Adults, Cases',
          lines: [
            'Case 1: how much weight, and how fast?',
            'Case 2: why is he not eating?',
            'Case 3: fluids, and who must limit them',
            'Case 4: the pill box and the plate',
          ],
        },
      },
      { say: 'Case one. Mr. Hayes, 72, was 160 pounds in September. In December his daughter weighs him at 148. He says, “I’ve just been eating light.”' },
      {
        say: 'Weight loss without trying is a warning sign. The question is how big and how fast. Clinicians use percent of body weight, not pounds.',
        board: {
          title: 'Unplanned weight loss: common flags',
          lines: [
            'Percent lost = (old − new) ÷ old × 100',
            'About 5% in a month is a flag',
            'About 7.5% in three months is a flag',
            'About 10% in six months is a flag',
            'Any flag: tell the clinician; do not just add calories',
          ],
        },
      },
      {
        solve: {
          title: 'Mr. Hayes’s weight loss',
          prompt: 'Mr. Hayes went from 160 pounds to 148 pounds in three months. What percent of his weight did he lose?',
          answer: 7.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Find the pounds lost first: old weight minus new weight.',
            '160 − 148 = 12 pounds. Now divide 12 by 160 and multiply by 100.',
          ],
          solution: '160 − 148 = 12 pounds. 12 ÷ 160 = 0.075, which is 7.5%. In three months, that meets the common flag of 7.5%, so his clinician should hear about it.',
          after: 'Seven and a half percent in three months. A flag, so the next call is to the clinician, not the grocery store.',
        },
      },
      { say: 'You do not diagnose why. You report the number. The clinician looks for cause: dental pain, depression, swallowing trouble, an illness or a medicine.' },
      {
        check: {
          ask: 'Mrs. Lee, 80, lost 10% of her weight over six months without trying. What is the right first step?',
          replies: ['Tell her to eat more ice cream', 'Tell her it is normal for her age', 'Tell her clinician the number and the dates', 'Start her on a supplement drink and wait a year'],
          right: 2,
          why: 'Unplanned loss of this size is never “normal aging.” Report the percent and the dates so the clinician can look for a cause. Food help can begin too, but it does not replace the check.',
        },
      },
      { say: 'Ask first whether the loss was on purpose. A planned diet is a different case from a man who simply stopped finishing his meals.' },
      { say: 'Case two is appetite. Common causes: poor teeth or dentures, dulled taste, low mood, loneliness, constipation, and many medicines.' },
      {
        say: 'Food-first fixes use foods the person likes and add calories and protein in small amounts. Small, frequent meals often beat three big ones.',
        board: {
          title: 'Food-first ideas for a poor appetite',
          lines: [
            'Add dry milk powder or cheese to soup, eggs, potatoes',
            'Cook with olive oil; add nut butter to toast or oatmeal',
            'Six small meals or snacks instead of three large ones',
            'Eat with someone when you can; a table beats a tray',
            'Coughing at meals: ask for a swallowing evaluation',
          ],
        },
      },
      {
        say: 'That last line matters. Coughing or a wet voice at meals can mean trouble swallowing. A speech therapist tests it. Do not thicken drinks yourself.',
      },
      {
        say: 'Case three is fluid. Thirst fades with age, and some people cut back on drinks to avoid the bathroom. That is a real problem, not a small one.',
        board: {
          title: 'Dehydration in older adults',
          lines: [
            'Signs: dark urine, dry mouth, dizziness, new confusion',
            'Drink on a schedule: a glass with each meal and medicine',
            'Soups, fruit, yogurt and milk all count toward fluid',
            'Typical need is several cups a day; it varies by person',
            'Heart failure or kidney disease: the clinician sets the limit',
          ],
        },
      },
      { say: 'New confusion in an older adult can be a sign of dehydration or infection. It is a reason to call the clinician the same day, not to wait.' },
      {
        check: {
          ask: 'An older man drinks little because “I’m up all night with the bathroom.” What is the best response?',
          replies: ['Tell him to drink nothing after noon', 'Drink more by early afternoon, less near bed, and tell his clinician', 'Tell him it is just age', 'Switch him to coffee'],
          right: 1,
          why: 'Shifting fluids earlier in the day helps nights without leaving him dry. Night urination can also come from a treatable cause, so the clinician should hear it. Coffee does not fix dehydration.',
        },
      },
      { say: 'Some people must limit fluids, such as those with heart failure or kidney disease. For them the clinician sets the limit, and you never override it.' },
      {
        lab: {
          title: 'The pill box and the plate',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a weekly pill box and a tray of meal cards. We will match each medicine with its food rule.',
          steps: [
            {
              do: 'Read the first pill label',
              see: 'The bottle says warfarin, a blood thinner. A card beside it reads: vitamin K in leafy greens changes how it works, so keep greens steady from week to week.',
            },
            {
              do: 'Decide what to tell him',
              ask: 'Mr. Hayes loves spinach salads on Sunday only. What is the best advice for someone on warfarin?',
              replies: ['Stop all leafy greens', 'Eat a steady amount, and tell the clinic before any big change', 'Eat as many greens as possible'],
              right: 1,
              why: 'The goal is a steady vitamin K intake, not none. A sudden big change in greens can swing the blood test, so the anticoagulation clinic needs to know about changes.',
            },
            {
              do: 'Read the thyroid medicine label',
              see: 'The bottle says levothyroxine. The card says: take it on an empty stomach, 30 to 60 minutes before breakfast, and keep calcium and iron pills about 4 hours away.',
            },
            {
              do: 'Plan the morning',
              ask: 'She takes a calcium pill with her cereal. How should the plan change?',
              replies: ['Take the thyroid pill with the calcium', 'Take the thyroid pill first, and the calcium at lunch or later', 'Skip the thyroid pill on cereal days'],
              right: 1,
              why: 'Calcium binds levothyroxine and blocks its absorption. Spacing them about four hours apart keeps the dose working.',
            },
            {
              do: 'Read the diabetes pill label',
              see: 'The bottle says metformin. The card says: long use can lower vitamin B12, so a clinician may check B12 now and then.',
            },
          ],
          record: 'In your own words: why do you ask “what is in the pill box?” before you plan a menu?',
          after: 'The pharmacist is the best partner here. Any new supplement goes past the pharmacist first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when an older adult is losing weight, what do you measure, who do you tell, and what can you do right away?',
          look: ['percent', 'clinician', 'small', 'protein'],
          model: 'Work out the percent of weight lost and over what time, and tell the clinician, since it can have a medical cause. Meanwhile offer small, frequent, protein-rich meals made of foods the person likes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'The pattern in all four cases: measure it, report it, and use food to help, while the clinician looks for the cause.' },
    ],
    recap: [
      'Percent weight lost is (old − new) ÷ old × 100. About 5% in a month, 7.5% in three or 10% in six months is a flag to report.',
      'Poor appetite has many causes; food-first fixes add calories and protein in small, frequent meals.',
      'Coughing at meals needs a swallowing evaluation; never thicken drinks on your own. Fluid limits are set by the clinician.',
      'Warfarin needs steady vitamin K; calcium and iron are kept about 4 hours from levothyroxine; ask the pharmacist about any new product.',
    ],
    words: [
      { term: 'unplanned weight loss', means: 'losing weight without trying, which can signal illness' },
      { term: 'food-first', means: 'adding calories and protein with ordinary foods before turning to supplements' },
      { term: 'dysphagia', means: 'trouble swallowing' },
      { term: 'anticoagulant', means: 'a blood thinner such as warfarin' },
      { term: 'vitamin K', means: 'a vitamin in leafy greens that affects how warfarin works' },
    ],
    homework: {
      deed: 'Practice the weight-loss percent on three cases and write a one-line report',
      how: '1. Make up three cases, such as 150 to 142 pounds in a month. 2. For each, work out the percent lost with (old − new) ÷ old × 100. 3. Say whether it meets a flag: 5% in one month, 7.5% in three, 10% in six. 4. Write one sentence for the clinician with the weights and dates.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nutr201-8',
    title: 'Diabetes, pressure and heart: worked cases',
    minutes: 14,
    goals: [
      'Count carbohydrate choices from a food label and portion size',
      'Add up a day’s sodium and compare it with a limit',
      'Turn a saturated fat percent into grams for a calorie level',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson 4 gave you the patterns. Today you do the arithmetic that sits behind them, with labels like the ones patients bring in.',
        board: {
          title: 'NUTR 201 · Lesson 8: Disease Diets, Cases',
          lines: [
            'Case 1: carbohydrate from a label',
            'Case 2: a day of sodium, added up',
            'Case 3: saturated fat in grams',
            'Case 4: is it a low or a high? Read the % Daily Value',
          ],
        },
      },
      { say: 'Case one. A patient with type 2 diabetes is told to have about 4 carb choices at dinner. He holds up a box of pasta and asks, “How much is that?”' },
      { say: 'Good dietitians use a few tools over and over. Today it is the label, a calculator and a notepad. No special equipment at all.' },
      { say: 'Remember from Lesson 4: one carb choice is 15 grams of carbohydrate. The label gives grams, so every case here ends with a division by 15.' },
      {
        say: 'The label gives carbohydrate per serving, and the serving is often smaller than what people eat. Check the serving first, then the portion.',
        board: {
          title: 'Carb counting from a label',
          lines: [
            '1. Find the serving size, then Total Carbohydrate (g)',
            '2. Count how many servings are on the plate',
            '3. Carbohydrate = grams per serving × servings eaten',
            '4. Carb choices = total grams ÷ 15',
            'Use Total Carbohydrate, not “net carbs”',
          ],
        },
      },
      {
        solve: {
          title: 'The pasta dinner',
          prompt: 'The label says Serving size 1/2 cup cooked, Total Carbohydrate 30 g. The patient eats 1 1/2 cups cooked. How many 15-gram carb choices is that?',
          answer: 6,
          hints: [
            'How many half-cup servings are in 1 1/2 cups?',
            '3 servings × 30 g = 90 g. Now divide by 15 g per choice.',
          ],
          solution: '1 1/2 cups is 3 servings. 3 × 30 g = 90 g of carbohydrate. 90 ÷ 15 = 6 carb choices, more than his target of 4 for dinner, before any bread or dessert.',
          after: 'Six choices, two over target. The usual fix is a smaller pasta portion and more vegetables, not a lecture.',
        },
      },
      {
        check: {
          ask: 'A patient says, “It says sugar-free, so I can eat as much as I want.” What do you say?',
          replies: ['That is right; sugar-free means no carbohydrate', 'Sugar-free can still have a lot of carbohydrate from starch, so read Total Carbohydrate', 'Only candy has carbohydrate', 'Sugar-free foods raise blood sugar more'],
          right: 1,
          why: 'Sugar-free only means little sugar. Flour, starch and sugar alcohols still count in Total Carbohydrate, and that total is what moves blood sugar.',
        },
      },
      {
        say: 'Case two is a man with high blood pressure whose clinician wants him under 1,500 mg of sodium. He keeps a log. Here is where sodium hides.',
        board: {
          title: 'Where the sodium really comes from',
          lines: [
            'Bread and rolls, pizza, sandwiches',
            'Deli meat, bacon, sausage, hot dogs',
            'Canned soup, sauces, frozen dinners',
            'Restaurant and fast-food meals: often a day’s worth in one',
            'The salt shaker: only a small share of the total',
          ],
        },
      },
      {
        solve: {
          title: 'A day of sodium',
          prompt: 'Sodium in a day: breakfast 300 mg, lunch 900 mg, dinner 700 mg, snacks 250 mg. His goal is 1,500 mg. By how many mg is he over the goal?',
          answer: 650,
          unit: 'mg',
          hints: [
            'First add all four meals to get the day’s total.',
            '300 + 900 + 700 + 250 = 2,150 mg. Now subtract the 1,500 mg goal.',
          ],
          solution: '300 + 900 + 700 + 250 = 2,150 mg. 2,150 − 1,500 = 650 mg over. Lunch, at 900 mg, is the biggest piece, so it is the first place to look.',
          after: 'Six hundred fifty over. The biggest meal is the best target: change one lunch, not the whole day.',
        },
      },
      { say: 'Always look for the biggest single source before you list ten small changes. People keep one change, and they quit on ten.' },
      { say: 'Why the biggest source? In his log, lunch alone is 900 of 2,150 mg, over 40 percent. One change there does real work.' },
      { say: 'One more tool for the aisle: the Daily Value column. It lets a patient judge a label in seconds, without any arithmetic at all.' },
      {
        lab: {
          title: 'Reading the % Daily Value',
          at: 2,
          intro: 'Come to the jars and scales. Ravi laid out two cans of beans, side by side. We use the Daily Value column as a shortcut for a patient.',
          steps: [
            {
              do: 'Learn the shortcut',
              see: 'A card on the table reads: 5% Daily Value or less per serving is low; 20% or more is high. It works for sodium, saturated fat and added sugars.',
            },
            {
              do: 'Read the first can',
              see: 'Can A: Sodium 480 mg, 21% Daily Value. Can B: Sodium 140 mg, 6% Daily Value. Both cans hold the same kind of beans.',
            },
            {
              do: 'Pick the can for a low-sodium diet',
              ask: 'Which can fits a patient told to limit sodium?',
              replies: ['Can A at 21%', 'Can B at 6%', 'Neither; beans are always high'],
              right: 1,
              why: '6% is close to the “low” line of 5% and 21% is “high.” Rinsing the beans from Can A helps too, but Can B starts much lower.',
            },
            {
              do: 'Read the saturated fat line',
              see: 'A frozen dinner label: Saturated Fat 7 g, 35% Daily Value, in a serving of about half the box. The patient will eat the whole box.',
            },
            {
              do: 'Work out the whole box',
              ask: 'If he eats the whole box, about how much saturated fat is that?',
              replies: ['7 g', '14 g', '3.5 g'],
              right: 1,
              why: 'The label shows half a box. The whole box is two servings, so 7 × 2 = 14 g, about 70% of a day’s Daily Value in one meal.',
            },
          ],
          record: 'In your own words: how do you use 5% and 20% to judge a label in ten seconds?',
          after: 'Five and twenty. A patient can remember that in the grocery aisle.',
        },
      },
      {
        say: 'A last tool for the diabetes cases: the low blood sugar rule. It is a safety skill, and anyone who feeds a patient should know it cold.',
        board: {
          title: 'Low blood sugar: the rule of 15',
          lines: [
            'Low means under 70 mg/dL, with shakiness or sweating',
            'Take 15 g of fast carbohydrate: juice or glucose tablets',
            'Wait 15 minutes and recheck the meter',
            'Still low? Repeat; then eat a snack or meal',
            'Unconscious or cannot swallow: call emergency services',
          ],
        },
      },
      { say: 'Case three is the heart. The AHA suggests aiming for about 5 to 6% of calories from saturated fat for people who need to lower LDL.' },
      {
        solve: {
          title: 'Saturated fat in grams',
          prompt: 'On a 2,000 calorie diet, 6% of calories from saturated fat is how many grams? Fat has 9 calories per gram. Round to one decimal.',
          answer: 13.3,
          tolerance: 0.2,
          unit: 'g',
          hints: [
            'First find the calories: 6% of 2,000.',
            '0.06 × 2,000 = 120 calories. Now divide by 9 calories per gram.',
          ],
          solution: '0.06 × 2,000 = 120 calories from saturated fat. 120 ÷ 9 = 13.3 g a day. The frozen dinner’s 14 g would use the whole day’s amount in one meal.',
          after: 'About thirteen grams. One label can use the whole day’s budget.',
        },
      },
      {
        check: {
          ask: 'A patient with high blood pressure plans to use a potassium salt substitute. What should he do first?',
          replies: ['Use as much as he likes; it has no sodium', 'Ask his clinician or pharmacist first; kidney disease or some medicines make it unsafe', 'Mix it half and half with regular salt', 'Switch to sea salt instead'],
          right: 1,
          why: 'Potassium helps blood pressure for many people, but extra can be dangerous with kidney disease and with certain blood pressure medicines. Sea salt has as much sodium as table salt.',
        },
      },
      {
        note: {
          prompt: 'Pick one of today’s three conditions. Write the one number you would teach a patient to look for on a label, and why.',
          example: 'High blood pressure: 5% Daily Value or less for sodium per serving, and check servings per container.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Three cases, three calculations: carbs per choice, a column of sodium, a percent turned into grams. Same method each time.' },
    ],
    recap: [
      'Carb choices = grams per serving × servings eaten ÷ 15. Use Total Carbohydrate, and “sugar-free” does not mean carbohydrate-free.',
      'Add up the day’s sodium and find the biggest single source; changing one meal beats a list of ten small changes.',
      'On a label, 5% Daily Value or less is low and 20% or more is high. Check servings per container.',
      'Saturated fat grams = calories × the percent ÷ 9; the AHA aims for about 5 to 6% of calories for lowering LDL.',
    ],
    words: [
      { term: 'Daily Value', means: 'the share of a day’s recommended amount that a serving gives, shown as a percent on the label' },
      { term: 'Total Carbohydrate', means: 'the label line that counts starch, sugar and fiber together' },
      { term: 'sodium log', means: 'a written list of the sodium in each thing eaten in a day' },
      { term: 'servings per container', means: 'how many servings are in the whole package, used to find the total' },
    ],
    homework: {
      deed: 'Do a one-day sodium log from labels and find the biggest source',
      how: '1. For one day, write down every packaged food or restaurant item you eat. 2. Look up the sodium on each label, or on the restaurant’s website, and multiply by the servings you ate. 3. Add them up and compare with 2,300 mg. 4. Circle the biggest single source and write one swap.',
      link: 'https://www.myplate.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nutr201-9',
    title: 'The screening visit: weight, recall and handoff',
    minutes: 14,
    goals: [
      'Score a malnutrition screen and say what a score means',
      'Take a 24-hour food recall with a method that jogs memory',
      'Hand a case to a dietitian in a short, clear message',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now we go where the work happens. Today is a clinic visit, and you are the person at the front desk of nutrition.',
        board: {
          title: 'NUTR 201 · Lesson 9: The Screening Visit',
          lines: [
            'The case: Mrs. Okafor, 81, new at the clinic',
            'Your job: screen, collect, hand off',
            'Not your job: diagnose or write the diet plan',
            'Tools: scale, a screening tool, a recall, a chart note',
          ],
        },
      },
      { say: 'Mrs. Okafor’s daughter says, “Mom has been so thin lately.” The nurse asks you to do the nutrition screening before the dietitian sees her.' },
      { say: 'Screening is quick and simple. It asks one question: is this person at risk? The assessment and the plan come later, from a dietitian.' },
      {
        say: 'Many clinics use the Malnutrition Screening Tool, called MST. It has two questions and a score from 0 to 5. A score of 2 or more means at risk.',
        board: {
          title: 'MST: Malnutrition Screening Tool',
          lines: [
            'Q1: Weight loss without trying? No = 0',
            'Lost 1–5 lb = 1 · 6–10 lb = 2 · 11–15 lb = 3 · over 15 lb = 4',
            'Not sure how much = 2',
            'Q2: Eating poorly from poor appetite? No = 0, Yes = 1',
            'Add both. 2 or more: at risk, refer to the dietitian',
          ],
        },
      },
      {
        solve: {
          title: 'Scoring Mrs. Okafor',
          prompt: 'Mrs. Okafor has lost about 8 pounds without trying, and she says she has been eating poorly because she has no appetite. What is her MST score?',
          answer: 3,
          hints: [
            'Score each question on its own, then add them.',
            'Q1: 6–10 lb is 2 points. Q2: poor appetite is 1 point. Add them.',
          ],
          solution: 'Question 1: 8 pounds falls in the 6–10 range, so 2 points. Question 2: eating poorly because of poor appetite, 1 point. 2 + 1 = 3. A score of 2 or more is at risk, so she is referred.',
          after: 'Three, which is at risk. The score does not say why. It says she needs a dietitian’s eyes.',
        },
      },
      {
        check: {
          ask: 'A man’s MST score is 1. What is the usual next step?',
          replies: ['Refer him to a dietitian at once', 'Not at risk on this screen; rescreen at the next visit or as the clinic’s policy says', 'Start a supplement drink', 'Diagnose him as malnourished'],
          right: 1,
          why: 'A score under 2 is not at risk on this tool. Clinics rescreen at set times, since a person’s situation changes. A screen never diagnoses and never starts a treatment.',
        },
      },
      {
        say: 'Next, an accurate weight. The same scale, the same time of day, light clothing and no shoes. Write down the date, because the trend is the finding.',
        board: {
          title: 'Weighing so the number can be trusted',
          lines: [
            'Same scale each visit, zeroed with nothing on it',
            'No shoes, no heavy coat, pockets emptied',
            'Record the weight, the date, and kg or lb',
            'Never rely only on “I think I weigh about…”',
            'Compare with the last weight in the chart',
          ],
        },
      },
      { say: 'Before you start, tell her what the screen is for and that she may skip any question. People talk more when they know why you ask.' },
      { say: 'Now a 24-hour recall: everything eaten and drunk yesterday. People forget things, so the method matters more than the form.' },
      {
        say: 'The USDA uses a five-pass method for recalls, and any clinic can copy it. Each pass catches what the last one missed.',
        board: {
          title: 'The 24-hour recall in five passes',
          lines: [
            '1. Quick list: everything he remembers, in any order',
            '2. Forgotten foods: drinks, snacks, sweets, extras',
            '3. Time and place: when, where, with whom',
            '4. Detail: type, how it was cooked, how much',
            '5. Final review: “Anything else, even a sip or a bite?”',
          ],
        },
      },
      {
        lab: {
          title: 'Taking a 24-hour recall',
          at: 0,
          intro: 'Come to the demonstration table. I will play Mrs. Okafor, and you take the recall. Watch which pass finds the food she forgot.',
          steps: [
            {
              do: 'Pass 1: ask for a quick list',
              see: 'She says: “Tea and toast in the morning. A little soup at noon. A few crackers at night.” That is all she remembers, which already looks like very little.',
            },
            {
              do: 'Pass 2: ask about forgotten foods',
              ask: 'Which question is most likely to find a food she left out?',
              replies: ['“Did you eat anything between meals, or drink anything besides tea?”', '“Is that everything?”', '“Why did you eat so little?”'],
              right: 0,
              why: 'Specific prompts about snacks and drinks jog memory. “Is that everything?” invites a yes, and “why” sounds like blame and ends the openness.',
            },
            {
              do: 'Pass 3: ask when and where',
              see: 'She remembers a glass of juice at three o’clock while she watched her program, and that she had not gone to the shops for a week. A barrier appears.',
            },
            {
              do: 'Pass 4: ask for detail',
              ask: 'She had “a little soup.” What detail do you ask for?',
              replies: ['Which soup, from a can or homemade, and how many ladles or cups', 'Whether she liked it', 'Nothing; soup is soup'],
              right: 0,
              why: 'Type and amount let the dietitian estimate calories, protein and sodium. A can of soup carries a lot of sodium, homemade may carry little, and “a little” means nothing in numbers.',
            },
            {
              do: 'Pass 5: do a final check',
              see: 'You read it back. She adds a cup of milk at bedtime. Total for the day: very little protein, and about half the calories she needs.',
            },
          ],
          record: 'In your own words: why does the second pass ask about drinks and snacks by name?',
          after: 'A recall is a conversation, not a form. The barrier she mentioned, no trip to the shops, is as useful as the food list.',
        },
      },
      { say: 'Her barrier, no shopping, may need a social worker or a meal delivery program. Writing it down is how it reaches the right person.' },
      { say: 'Notice what you did not do. You did not say what she should eat, and you did not tell her daughter what was wrong. You collected.' },
      {
        say: 'Last, the handoff. A good message to the dietitian is short and has four parts: who, what you found, what worries you and what you ask for.',
        board: {
          title: 'A handoff the dietitian can use',
          lines: [
            'Who: name, age, why she came, the date',
            'Found: MST score, weights with dates, the recall in a line',
            'Worry: low protein, no shopping, possible poor swallowing?',
            'Ask: please assess; visit within this week',
            'Add how to reach the family, and sign it',
          ],
        },
      },
      {
        check: {
          ask: 'Which handoff line is the most useful to the dietitian?',
          replies: ['“Mrs. O seems thin and sad, please look at her.”', '“MST 3: lost 8 lb in 2 months, no appetite, no shopping. Please assess this week.”', '“Weight is a problem.”', '“Please fix her diet.”'],
          right: 1,
          why: 'It gives the score, the loss, the cause she named and a clear request with a date. The others are impressions or orders, and a dietitian cannot act on them.',
        },
      },
      {
        note: {
          prompt: 'Write the two lines of a handoff you would send for a case of your own choosing. One line for what you found and one for what you ask.',
          example: 'Found: MST 2, lost 6 lb in a month, skips breakfast. Ask: please assess before his next visit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Screen, collect, hand off. That is a real job in clinics, senior centers and schools, and it is done well by people who listen more than they talk.' },
    ],
    recap: [
      'The MST has two questions (weight loss, poor appetite) and a score of 0 to 5; 2 or more means at risk and a referral to a dietitian.',
      'Weigh on the same scale, no shoes, and record the date; the trend over time is the finding.',
      'A 24-hour recall works in five passes: quick list, forgotten foods, time and place, detail, final review.',
      'A handoff names who, what you found, what worries you and what you ask for. Screening collects; it never diagnoses.',
    ],
    words: [
      { term: 'screening', means: 'a quick check for who may be at risk, before a full assessment' },
      { term: 'MST', means: 'the Malnutrition Screening Tool: two questions, scored 0 to 5' },
      { term: '24-hour recall', means: 'a list of everything a person ate and drank in the last day' },
      { term: 'handoff', means: 'a short message passing a case to the next professional' },
      { term: 'registered dietitian', means: 'a credentialed professional who assesses nutrition and plans treatment' },
    ],
    homework: {
      deed: 'Take a five-pass 24-hour recall from yourself or a willing adult',
      how: '1. Ask a willing adult, or yourself, to list everything eaten and drunk yesterday. 2. Use all five passes: quick list, forgotten foods, time and place, detail, final review. 3. Write the list with amounts. 4. Write a three-line handoff: who, what you found, what you would ask. Do not suggest a diet or diagnose anything.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nutr201-10',
    title: 'Counseling a family without judging',
    minutes: 14,
    goals: [
      'Use open questions and reflections to learn what a family really needs',
      'Name the U.S. programs that help families afford food and formula',
      'Check understanding with teach-back and keep the family’s trust',
    ],
    steps: [
      {
        say: 'Today’s case is a young mother, Marisol, at a clinic that serves families. Her baby is 4 months old and not gaining as expected.',
        board: {
          title: 'NUTR 201 · Lesson 10: Counseling a Family',
          lines: [
            'The case: Marisol and her 4-month-old, Mateo',
            'Her secret: she waters down his formula',
            'Your tools: listening, OARS, teach-back, referrals',
            'The goal: a safe bottle, not a guilty parent',
          ],
        },
      },
      { say: 'Her formula runs out before the month does, so she adds extra water to stretch it. She is ashamed, and tells you only because you asked kindly.' },
      { say: 'That is the whole lesson. The first thing a counselor controls is whether a person tells the truth, and blame closes people up.' },
      {
        say: 'A well-known style for this is motivational interviewing. Its basic moves are four, and they have a handy name. The letters are O, A, R and S.',
        board: {
          title: 'OARS: four moves for listening',
          lines: [
            'Open questions: “How is feeding going at home?”',
            'Affirmations: “You’ve worked hard to keep him fed.”',
            'Reflections: “It sounds like money has been tight.”',
            'Summaries: pull it together, then ask what is next',
            'Ask permission before you give advice',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening question gets the most honest answer from a parent?',
          replies: ['“Are you following the formula directions exactly?”', '“You aren’t watering it down, are you?”', '“Tell me how a day of feeding goes at your house.”', '“Do you know how dangerous watered-down formula is?”'],
          right: 2,
          why: 'An open question about a normal day invites a story. A yes-or-no question, a leading one or a warning sounds like a test, and most people answer what they think is the safe answer.',
        },
      },
      { say: 'Now the safety fact, once she has told you. Diluted formula leaves a baby short of calories, and badly diluted formula can cause seizures.' },
      { say: 'Say it plainly and kindly: “Thank you for telling me. Extra water can be dangerous for a baby, so let’s find you more formula.”' },
      {
        say: 'Then you help with the actual problem, which is money. In the U.S., several programs exist for this, and many parents do not know their names.',
        board: {
          title: 'Where a family can turn (U.S.)',
          lines: [
            'WIC: food, formula, nutrition help for pregnancy to age 5',
            'SNAP: monthly benefit for groceries, by income',
            'Food pantries and food banks: local, often free',
            'Call 211 for local food, housing and health help',
            'The pediatrician’s office: they know local resources too',
          ],
        },
      },
      { say: 'WIC is the Special Supplemental Nutrition Program for Women, Infants, and Children. It serves pregnant and new mothers, infants and children to age 5.' },
      { say: 'Eligibility depends on income and on a health or nutrition need, and it varies by state. Your job is not to decide. Your job is to say who to call.' },
      {
        lab: {
          title: 'A talk with Marisol',
          at: 1,
          intro: 'Come to the compounding bench. Odessa will play Marisol, and I will play you. At each step, choose what you would say.',
          steps: [
            {
              do: 'Begin the visit',
              see: 'Marisol sits with the baby asleep on her shoulder. She says: “He’s fine, I think. He just sleeps a lot.” She does not look at you.',
            },
            {
              do: 'Choose the first question',
              ask: 'Which is the best way to open?',
              replies: ['“How are bottles going? Walk me through yesterday.”', '“Why is he so small for his age?”', '“Are you giving him enough?”'],
              right: 0,
              why: 'It is open, neutral and asks for facts about a normal day. The other two sound like accusations, and each can be answered with a quick “yes” that hides the problem.',
            },
            {
              do: 'Listen to her answer',
              see: 'She says: “Well… the can runs out by the 20th. So I put a bit more water in. I’m sorry. I couldn’t buy another.” Her eyes fill.',
            },
            {
              do: 'Choose your response',
              ask: 'Which response keeps her talking and moves toward help?',
              replies: ['“You can’t do that. It could hurt him.”', '“It sounds like you were trying to make it last. Thank you for telling me.”', '“That’s all right, babies are tough.”'],
              right: 1,
              why: 'It reflects her reason without scolding, thanks her and keeps the door open. A flat warning shames her, and “babies are tough” leaves the danger unsaid.',
            },
            {
              do: 'Offer help, with permission',
              ask: 'What is the right next sentence?',
              replies: ['“I’ll call someone and take care of it.”', '“May I tell you about WIC and a food pantry that can help with formula?”', '“You should have asked for help sooner.”'],
              right: 1,
              why: 'Asking permission keeps her in charge. Resources are the real fix, and blame about “sooner” only makes asking next time harder.',
            },
            {
              do: 'Check understanding with teach-back',
              see: 'You say: “I want to be sure I explained it well. How will you mix his bottle tonight?” She answers with the exact scoops and water, and the plan to call WIC tomorrow.',
            },
          ],
          record: 'In your own words: what is the difference between a reflection and a warning?',
          after: 'Teach-back tests your explaining, not her listening. If she cannot say it back, you explain it again, differently.',
        },
      },
      { say: 'A baby not gaining as expected must see the pediatrician soon. You report the dilution kindly, and you tell her you are doing it.' },
      {
        check: {
          ask: 'At the end of the visit, what does “teach-back” mean?',
          replies: ['The parent says the plan in her own words, so you see if you explained it well', 'You repeat the instructions twice', 'The parent signs a form saying she understood', 'You ask whether she has any questions'],
          right: 0,
          why: 'Teach-back checks how well YOU explained, by asking her to say the plan in her own words. “Any questions?” and a signature often get a polite yes that proves nothing.',
        },
      },
      {
        say: 'Last, confidentiality. What a family tells you is theirs. You share it only with the people who need it for her baby’s care, and you say so.',
        board: {
          title: 'Keeping trust',
          lines: [
            'Tell her who will see what she said, and why',
            'Share only what the care team needs',
            'Chart facts, not opinions: “mother reports diluting”',
            'Never share with neighbors, friends or social media',
            'Follow your clinic’s rules on reporting child safety',
          ],
        },
      },
      {
        code: {
          title: 'What you say to Marisol',
          kind: 'write',
          prompt: 'Write what you would say to Marisol after she admits she waters down the formula: 3 to 5 sentences. Thank her, reflect her reason, ask permission, and name WIC or a pantry. Include one question.',
          starter: 'You must not water down formula. That is dangerous for the baby.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'No “must”, “should” or “never”', lacks: '\\b(should|must|never)\\b', flags: 'i' },
            { name: 'Names WIC, a pantry or 211', uses: '(WIC|pantry|211)' },
          ],
          hints: [
            'Start by thanking her and saying what you heard, such as how hard the cost has been.',
            'Ask permission before advice: “Would it be okay if I told you about…?”',
            'Name one real resource, like WIC or a food pantry, and keep the words warm, not bossy.',
          ],
          solution: 'It sounds like the cost of formula has been really stressful, and you were trying to make it last. Thank you for telling me. Would it be okay if I told you about WIC and a local food pantry that can help with formula? We can also call the pediatrician together if you are worried about Mateo.',
          review: 'Look for warmth first, a reflection of her reason, permission before advice and a real resource. Marks down any blame, bossy words or a lecture.',
          after: 'Warm first, resources second. That order is what makes a parent come back.',
        },
      },
      {
        note: {
          prompt: 'Write one reflection you could say to a parent who says, “I can’t afford the good formula.” Start with “It sounds like…”',
          example: 'It sounds like the cost has been weighing on you, and you want him fed well.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Listen, reflect, offer help, check by teach-back. The same four steps work in a school office, a clinic or at your own kitchen table.' },
    ],
    recap: [
      'Open questions about a normal day get honest answers; yes-or-no questions and blame close people up.',
      'OARS: open questions, affirmations, reflections, summaries; ask permission before advice.',
      'In the U.S., WIC, SNAP, food pantries and 211 help families afford food and formula; you say who to call, not who qualifies.',
      'Check with teach-back, keep what you hear private, and report a baby who is not gaining to the pediatrician.',
    ],
    words: [
      { term: 'motivational interviewing', means: 'a listening style that helps a person find their own reasons to change' },
      { term: 'OARS', means: 'open questions, affirmations, reflections and summaries' },
      { term: 'WIC', means: 'a U.S. program with food, formula and nutrition help for pregnant women, infants and young children' },
      { term: 'teach-back', means: 'asking a person to say the plan in their own words to see if you explained it well' },
      { term: 'SNAP', means: 'a U.S. monthly benefit that helps low-income households buy groceries' },
    ],
    homework: {
      deed: 'Make a one-page card of real food resources near where you live',
      how: '1. Go to the official WIC site and find how to apply in your state. 2. Dial or search 211 for a food pantry or food bank near you. 3. Find one more: a school meal program, SNAP office or community meal. 4. Put names, addresses, phone numbers and hours on one page, in plain words a stressed parent could use.',
      link: 'https://www.fns.usda.gov/wic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nutr201-11',
    title: 'Diabetes education: the visit and the handout',
    minutes: 14,
    goals: [
      'Say what a diabetes education visit covers, and who does what',
      'Read a glucose log and compare it with the usual targets',
      'Write a plain-language handout a patient will actually use',
    ],
    steps: [
      {
        say: 'Today’s case is a diabetes education visit. Mr. Reyes, 52, was told last week he has type 2 diabetes. He is scared and full of questions.',
        board: {
          title: 'NUTR 201 · Lesson 11: A Diabetes Visit',
          lines: [
            'The case: Mr. Reyes, 52, newly told he has type 2',
            'The team: his doctor, a dietitian, an educator',
            'The tools: plate, labels, a glucose log, a handout',
            'The product: one page he can use at home',
          ],
        },
      },
      { say: 'In the U.S., this care has names. Medical nutrition therapy is a dietitian’s one-on-one care. DSMES is a program of diabetes classes.' },
      { say: 'Medicare covers medical nutrition therapy for diabetes and kidney disease with a referral. Many insurers cover it too, so check the plan.' },
      {
        say: 'Know who does what. This keeps patients safe and keeps you inside your scope. Nutrition educators teach; clinicians treat and adjust medicines.',
        board: {
          title: 'Who does what',
          lines: [
            'Doctor or nurse practitioner: diagnoses, prescribes, adjusts',
            'Registered dietitian: assesses, plans, counsels',
            'Diabetes educator: teaches skills, such as the meter',
            'You: teach what is within your role, refer the rest',
            'Never tell a patient to change a medicine dose',
          ],
        },
      },
      { say: 'He is also afraid of what he can no longer eat. Say early that no food is forbidden forever, and that the plan is about amounts and patterns.' },
      { say: 'Mr. Reyes brings a log from his meter. The log is a conversation with his body. Before we teach anything, we read it with him.' },
      {
        say: 'The ADA gives common targets for many adults: fasting 80 to 130 mg/dL, and under 180 two hours after a meal. His clinician sets his own.',
        board: {
          title: 'Common glucose targets (many adults, ADA)',
          lines: [
            'Before meals or fasting: 80–130 mg/dL',
            'Two hours after a meal: under 180 mg/dL',
            'Under 70 mg/dL: low; treat with the rule of 15',
            'These are common targets; his clinician sets his',
            'Always bring the log to the visit',
          ],
        },
      },
      {
        solve: {
          title: 'Mr. Reyes’s fasting log',
          prompt: 'Mr. Reyes’s fasting readings this week: 124, 131, 118, 140, 127 mg/dL. What is his average? Round to the nearest whole number.',
          answer: 128,
          tolerance: 1,
          unit: 'mg/dL',
          hints: [
            'Add all five readings, then divide by five.',
            '124 + 131 + 118 + 140 + 127 = 640. Divide 640 by 5.',
          ],
          solution: '124 + 131 + 118 + 140 + 127 = 640. 640 ÷ 5 = 128 mg/dL. That sits inside the common fasting range of 80 to 130, with two readings a little above it.',
          after: 'A hundred twenty-eight. Inside the usual range on average, and a good talking point, not a verdict.',
        },
      },
      {
        check: {
          ask: 'Mr. Reyes’s average is 128, but two days read 131 and 140. What do you do?',
          replies: ['Tell him to double his medicine', 'Tell him he is cured', 'Note the pattern, praise the log and share it with his clinician', 'Tell him to stop eating bread'],
          right: 2,
          why: 'A few readings just above a range are for the clinician to judge. You praise the habit of logging and pass the pattern on. Medicine changes and food bans are not yours to give.',
        },
      },
      { say: 'Teach with his own food. Ask what he ate yesterday, and build the plate from that, rather than from a poster of foods he never buys.' },
      { say: 'That is the habit to praise first. Keeping a log is hard, and a man who keeps one has already started the work.' },
      { say: 'Now the teaching. People forget much of what is said in a visit, so you pick one tool for the day and teach that well. Today it is the plate.' },
      {
        lab: {
          title: 'Building the plate with portions',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has measuring cups, a food scale, a dinner plate and a few labels. We build the plate for Mr. Reyes.',
          steps: [
            {
              do: 'Divide the plate',
              see: 'You use a 9 inch plate. Half is non-starchy vegetables, one quarter protein, one quarter starchy food, with water in the glass beside it.',
            },
            {
              do: 'Measure the starch',
              ask: 'A label says 1/2 cup cooked rice has 22 g of carbohydrate. He has 1 cup of rice. How many grams?',
              replies: ['22 g', '44 g', '66 g'],
              right: 1,
              why: 'One cup is two half-cup servings, so 2 × 22 = 44 g, nearly 3 carb choices from the rice alone. The plate keeps the portion in view.',
            },
            {
              do: 'Use the plate to fix it',
              see: 'You shrink the rice to a quarter of the plate, about 1/2 to 3/4 cup, and add a scoop of green beans. The plate looks full and the carbohydrate falls by almost half.',
            },
            {
              do: 'Ask him what is possible at home',
              ask: 'He says, “My wife cooks rice every night.” What is the best response?',
              replies: ['“Tell her to stop.”', '“What would help? Could she serve rice into a smaller bowl, and add vegetables?”', '“Then you will not manage this.”'],
              right: 1,
              why: 'The plan has to fit his real kitchen. An open question brings out choices he can keep. Orders and doubt make people stop coming back.',
            },
            {
              do: 'Pick one goal to start',
              see: 'He chooses one: “half my plate vegetables at dinner, five nights.” You write it down in his own words, for the dietitian and the next visit.',
            },
          ],
          record: 'In your own words: why do you ask for one goal and not ten?',
          after: 'One goal he picked himself beats a page of rules he did not.',
        },
      },
      {
        say: 'Last, the handout. He will read it at the kitchen table with a pen. So it should use short words, big print and numbers, and say what to do.',
        board: {
          title: 'A plain-language handout',
          lines: [
            'Short sentences, common words: “half your plate,” not “portion”',
            'Say what to DO, not just what to avoid',
            'Use numbers and pictures; big type; plenty of space',
            'One main idea per page',
            'Test it: ask a friend to explain it back',
          ],
        },
      },
      {
        code: {
          title: 'The plate-method handout',
          kind: 'write',
          prompt: 'Write the plate method as a short handout for Mr. Reyes, 70 to 130 words, in plain words. Tell him how to fill half, a quarter and a quarter of the plate, and what to drink.',
          starter: 'Macronutrient distribution should be optimized across the meal such that non-starchy vegetables predominate and glycemic load is minimized.',
          tests: [
            { name: 'Between 70 and 130 words', words: [70, 130] },
            { name: 'Mentions half a plate', uses: '\\bhalf\\b', flags: 'i' },
            { name: 'Mentions a quarter', uses: '\\bquarter\\b', flags: 'i' },
            { name: 'Names vegetables', uses: 'vegetable', flags: 'i' },
            { name: 'Names protein', uses: 'protein|chicken|fish|eggs|beans|meat', flags: 'i' },
            { name: 'Says what to drink', uses: '\\bwater\\b', flags: 'i' },
            { name: 'Leaves out jargon', lacks: 'glycemic|macronutrient|postprandial|carbohydrate-containing', flags: 'i' },
          ],
          hints: [
            'Picture the plate: what goes on half of it, and on each quarter?',
            'Write to “you,” in short sentences: “Fill half your plate with vegetables…”',
            'End with what to drink, such as water, and one tip he can do tonight.',
          ],
          solution: 'Your plate is a tool. Fill half of it with vegetables, such as green beans, salad or broccoli. Fill one quarter with protein, such as chicken, fish, eggs or beans. Fill the last quarter with starch, such as rice, potatoes or bread. Drink water with your meal. Start tonight: use a smaller bowl for the rice, and add a scoop of vegetables. If your numbers worry you, call your care team. Bring your log to every visit.',
          review: 'Look for plain words and short sentences, a plate divided into half and two quarters, water to drink and a way to act tonight. Marks down jargon and any advice about medicine.',
          after: 'Plain words are not dumbing down. They are what works at a kitchen table.',
        },
      },
      {
        check: {
          ask: 'Which handout line is written best for a patient?',
          replies: ['“Minimize postprandial glycemic excursions.”', '“Fill half your plate with vegetables at dinner.”', '“Carbohydrate-containing foods should be moderated.”', '“Adhere to macronutrient guidance.”'],
          right: 1,
          why: 'It uses common words, says what to do and can be done tonight. The others hide a simple idea in jargon that a frightened patient will skip.',
        },
      },
      {
        note: {
          prompt: 'Rewrite one jargon phrase from today into words a patient would use, such as “carbohydrate-containing food.”',
          example: '“Carbohydrate-containing food” becomes “rice, bread, pasta, potatoes and sweets.”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Read the log, teach one tool, write it plainly and hand the rest to the team. That is the whole shape of a good education visit.' },
    ],
    recap: [
      'In the U.S., medical nutrition therapy and diabetes education are separate services; coverage varies, so check the plan.',
      'Common targets for many adults are fasting 80–130 mg/dL and under 180 two hours after eating; the clinician sets the patient’s own.',
      'Teach one tool per visit, such as the plate, and let the patient choose one goal; never advise changing a medicine.',
      'A good handout uses short, common words, says what to do, and is tested by asking someone to explain it back.',
    ],
    words: [
      { term: 'medical nutrition therapy', means: 'one-on-one nutrition care given by a registered dietitian for a medical condition' },
      { term: 'DSMES', means: 'diabetes self-management education and support, a program of classes and follow-up' },
      { term: 'glucose log', means: 'a written record of blood sugar readings' },
      { term: 'plain language', means: 'writing with short words and sentences that most readers understand at once' },
      { term: 'scope of practice', means: 'the care a person’s training and role allow them to give' },
    ],
    homework: {
      deed: 'Write and test a one-page plate-method handout in plain language',
      how: '1. Write the plate method on one page: half, a quarter, a quarter, and what to drink. 2. Use short words and large type. 3. Ask a friend or family member to read it and explain it back to you in their own words. 4. Fix any line they stumbled on, and keep both versions.',
      link: 'https://www.myplate.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nutr201-12',
    title: 'Diet orders and meal trays in care settings',
    minutes: 14,
    goals: [
      'Read a diet order and say what it asks of the tray',
      'Check a meal tray against a sodium limit, an allergy and a texture',
      'Report a mismatch or a near miss the right way',
    ],
    steps: [
      {
        say: 'Today we go where food is a prescription: a hospital ward or a care home. Meals are ordered by a clinician and delivered on a tray.',
        board: {
          title: 'NUTR 201 · Lesson 12: Diet Orders and Trays',
          lines: [
            'The case: Ms. Brandt, 77, on a ward at dinner',
            'The order: 2,000 mg sodium, consistent carbohydrate',
            'Also: a peanut allergy and soft-food texture',
            'Your job: check the tray before it goes in',
          ],
        },
      },
      { say: 'In a hospital the diet is an order, like a medicine. A clinician writes it, the kitchen reads it, the tray carries it. Anyone may stop a wrong tray.' },
      {
        say: 'Common orders are short. Each one asks something specific of the kitchen. Learn to read them as you would a dose.',
        board: {
          title: 'Common diet orders',
          lines: [
            'Regular: no restriction',
            'Consistent carbohydrate: steady carbs each meal (diabetes)',
            '2 g sodium (2,000 mg) or 1.5 g sodium: heart and blood pressure',
            'Heart healthy: low saturated fat and sodium',
            'NPO: nothing by mouth. Never send a tray.',
          ],
        },
      },
      { say: 'Now texture. Some patients have trouble swallowing. A speech therapist tests them, and the diet order names the level the kitchen sends.' },
      {
        say: 'International levels called IDDSI number food and drink textures from 0 to 7. You do not choose a level. You check the tray matches the order.',
        board: {
          title: 'Texture and swallowing (IDDSI)',
          lines: [
            'Levels 0–4: drinks, thin to extremely thick',
            'Levels 3–7: foods, liquidized to regular',
            'The order names the level; the SLP sets it',
            'Never thicken a drink or change a texture on your own',
            'Coughing at meals: tell the nurse before the next one',
          ],
        },
      },
      {
        check: {
          ask: 'The order says “soft and bite-sized.” The tray holds a whole grilled steak. What do you do?',
          replies: ['Send it; she can cut it herself', 'Cut it into tiny pieces yourself and send it', 'Hold the tray and tell the nurse or kitchen supervisor it does not match the order', 'Swap it for another patient’s tray'],
          right: 2,
          why: 'A tray that does not match the order is a risk to her airway. The right move is to stop it and ask. Cutting it yourself changes a texture decision that belongs to the clinician and the kitchen.',
        },
      },
      { say: 'Check the order every time, not just the first. Orders change during a stay, and the ticket on the tray is only as new as its print time.' },
      { say: 'Allergies come next. A peanut allergy order is not a preference. It is about a food that can kill, so the tray check always looks for it.' },
      {
        say: 'Hospitals use a short check at the door of the room, as pharmacies do. It is the same idea as the five rights chart on the wall behind me.',
        board: {
          title: 'The tray check at the bedside',
          lines: [
            'Right patient: two identifiers, such as name and birth date',
            'Right diet: the tray ticket matches the order',
            'Right allergens: nothing on the tray from her allergy list',
            'Right texture: matches the level in the order',
            'Right time, and food and drink safe to eat',
          ],
        },
      },
      {
        solve: {
          title: 'Ms. Brandt’s dinner tray',
          prompt: 'Sodium on Ms. Brandt’s tray: chicken 350 mg, rice 10 mg, green beans 20 mg, roll 180 mg, soup 560 mg. What is the tray’s total sodium, in mg?',
          answer: 1120,
          unit: 'mg',
          hints: [
            'Add all five items.',
            '350 + 10 + 20 + 180 + 560. Add the soup last.',
          ],
          solution: '350 + 10 + 20 + 180 + 560 = 1,120 mg. Her limit is 2,000 mg a day, so one meal should use about 667 mg (2,000 ÷ 3). This tray is about 450 mg over its share.',
          after: 'Eleven hundred twenty, and the soup is half of it. The kitchen swaps the soup, and you tell the nurse why.',
        },
      },
      { say: 'The reverse also happens: a tray with far too little food, so a patient is hungry for days. Short trays get reported too, since hunger is a harm.' },
      { say: 'Notice you did not decide to take the soup away. You found the problem with a sum and handed it up. That is the right chain of events.' },
      {
        lab: {
          title: 'Checking the tray at the door',
          at: 0,
          intro: 'Come to the demonstration table. I have a tray ticket and a tray laid out for Ms. Brandt. Walk through the check, one right at a time.',
          steps: [
            {
              do: 'Read the tray ticket',
              see: 'The ticket reads: Brandt, Ruth. Birth date 3/14/1948. Diet: 2 g sodium, consistent carbohydrate, soft and bite-sized. Allergy: peanuts.',
            },
            {
              do: 'Check the patient',
              ask: 'At her bed, which is the right way to confirm who she is?',
              replies: ['Ask “Are you Ruth?” and accept a nod', 'Ask her to say her name and birth date, and match the wristband', 'Read the name on the door'],
              right: 1,
              why: 'Two identifiers, from the patient and from the wristband, are the standard. A nod can mean “yes” from a confused patient, and a door name can be out of date.',
            },
            {
              do: 'Look over the tray',
              see: 'On the tray: baked chicken cut in pieces, soft rice, green beans, a small roll, a pudding cup, and a granola bar in a wrapper.',
            },
            {
              do: 'Find the problem',
              ask: 'Which item should you stop and ask about first?',
              replies: ['The granola bar, which may hold peanuts', 'The rice', 'The green beans'],
              right: 0,
              why: 'Granola bars often have nuts or share a factory with them. The ticket says peanut allergy, so any item you cannot clear on the label goes back until it is checked.',
            },
            {
              do: 'Report it',
              ask: 'What do you say to the nurse?',
              replies: ['“The granola bar looks off.”', '“Ms. Brandt, bed 4, peanut allergy. This granola bar is not cleared. I held the tray.”', '“I took it out of the tray and sent the rest.”'],
              right: 1,
              why: 'It names the patient, the allergy, the item and the action in one breath. A vague word is hard to act on, and acting alone skips the person whose job is to decide.',
            },
          ],
          record: 'In your own words: why do you hold the tray and report, and not fix it yourself?',
          after: 'Hold, report, and say who and what. You may have prevented a serious reaction.',
        },
      },
      {
        say: 'Last, reporting a near miss. A near miss is a mistake that was caught before it reached the patient. Hospitals want to hear about every one.',
        board: {
          title: 'Reporting a near miss',
          lines: [
            'Say it the same day, to your supervisor or the system',
            'Facts only: what, where, when, which tray, who was told',
            'No blame: the aim is to fix the system, not a person',
            'Say what stopped it, such as “label check caught it”',
            'Hospitals learn more from near misses than from accidents',
          ],
        },
      },
      {
        check: {
          ask: 'Why do hospitals want near misses reported, even when no one was hurt?',
          replies: ['To punish the kitchen staff', 'To show the problem and fix the system before it harms someone', 'So the supervisor can approve each tray', 'They do not; a caught error needs no report'],
          right: 1,
          why: 'A near miss shows where the safety net is thin. If the same granola bar slipped through twice, the kitchen needs a better allergy flag. Blame makes people hide reports.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you check at a bedside tray, and what do you do when something does not match?',
          look: ['patient', 'diet', 'allergy', 'report'],
          model: 'Check the right patient with two identifiers, then that the tray matches the diet order, the allergy list and the texture. If anything does not match, hold the tray, tell the nurse or supervisor exactly what and who, and do not fix it alone.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Orders, a check, a sum, a clear report. This is how food stays safe for people who cannot protect themselves.' },
    ],
    recap: [
      'A diet order is like a medicine order: read what it asks of sodium, carbohydrate, allergens and texture before a tray goes out.',
      'The bedside check: right patient with two identifiers, right diet, no allergen, right texture, safe to eat.',
      'Add the tray’s sodium and compare it with about a third of the day’s limit; the biggest item is the one to question.',
      'Hold a wrong tray and report who and what exactly; report near misses without blame so the system improves.',
    ],
    words: [
      { term: 'diet order', means: 'a clinician’s written instruction for what a patient may eat' },
      { term: 'NPO', means: 'nothing by mouth: a patient is not to eat or drink' },
      { term: 'IDDSI', means: 'an international scale of food and drink textures for people with swallowing trouble' },
      { term: 'tray ticket', means: 'the card on a meal tray that lists the patient’s diet and allergies' },
      { term: 'near miss', means: 'an error caught before it reached the patient' },
    ],
    homework: {
      deed: 'Check one published menu against a sodium limit and an allergy',
      how: '1. Find a published menu with nutrition facts, such as a school cafeteria, hospital cafe or restaurant. 2. Pick one full meal and add up its sodium. 3. Compare it with a third of 2,000 mg, about 667 mg. 4. Note whether any item would be a problem for a peanut allergy. Write two sentences on what you would swap.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nutr201-13',
    title: 'Project 1: choose your person and set the targets',
    minutes: 14,
    goals: [
      'Choose a real person and a safe, clear goal for a one-week meal plan',
      'Gather what you need to know about them, including limits and allergies',
      'Set numbered targets from Unit 1 and write them on a plan sheet',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one real thing: a one-week meal plan for a real person at one stage of life. You will keep it.',
        board: {
          title: 'NUTR 201 · Lesson 13: Project, Step 1 (Plan)',
          lines: [
            'The project: a one-week plan for one real person',
            '13 Plan it · 14 Build it · 15 Check it · 16 Show it',
            'Output: a one-page plan and a grocery list',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why this project? Dietitians, school staff and caregivers make plans like this every week, and you can do it at home with a notebook.' },
      { say: 'A good plan is a small plan. One person, one week, one goal. Everything bigger is the next project, and finishing beats being ambitious.' },
      { say: 'Step one is choosing the person. A grandparent, sibling, roommate or yourself all work. They must be an adult and must agree.' },
      {
        say: 'Pick a life stage you know well from this class. It makes the targets clear. Here are good first choices.',
        board: {
          title: 'Good first choices for a person',
          lines: [
            'An older adult who wants to keep strength and appetite up',
            'A teenager or young adult who plays a sport',
            'A busy adult who skips breakfast and eats out too much',
            'A pregnant relative: ideas to share with her clinician',
            'Yourself: the easiest, and a fine place to start',
          ],
        },
      },
      {
        say: 'Now the rule of scope. You are planning food ideas, not treating anyone. This keeps the project safe, and professionals work the same way.',
        board: {
          title: 'Scope: what this project is and is not',
          lines: [
            'It IS: meal ideas that fit a life stage and a goal',
            'It IS NOT: medical advice or a treatment',
            'Diabetes, pregnancy, kidney disease, a swallowing problem:',
            'Share your draft with their clinician or dietitian first',
            'Never suggest changing a medicine; never push a supplement',
          ],
        },
      },
      {
        check: {
          ask: 'Your grandfather has diabetes and takes insulin. What is the safe way to do this project for him?',
          replies: ['Choose a plan and tell him to change his insulin to match', 'Skip the project; he is too complicated', 'Make food ideas, and ask his clinician or dietitian to look at the draft', 'Cut all carbohydrate from the plan'],
          right: 2,
          why: 'You can plan meal ideas, but insulin and carbohydrate need his care team’s say. Telling him to change a dose is outside your role, and cutting all carbohydrate can cause lows with insulin.',
        },
      },
      { say: 'Say the project’s name out loud to your person: “I am practicing a plan, and I would like your honest opinion.” Honest opinions are the goal.' },
      { say: 'Next, learn about the person. You do this by asking, the way you did with Mrs. Okafor, with open questions and no judging.' },
      {
        lab: {
          title: 'The planning interview',
          at: 0,
          intro: 'Come to the demonstration table. I have a sheet of notes from an interview with a retired man, Walt, 74. Let’s see what the interview should find.',
          steps: [
            {
              do: 'Read Walt’s first answers',
              see: 'Walt lives alone, cooks for one, and says: “I just have toast and tea in the morning, and a sandwich. I don’t feel like cooking.” His budget is about $50 a week.',
            },
            {
              do: 'Choose the next question',
              ask: 'Which question gets the most useful information for the plan?',
              replies: ['“What does a normal day of eating look like, and what do you like?”', '“Why don’t you cook?”', '“Do you eat healthy?”'],
              right: 0,
              why: 'It is open, neutral and asks for facts and likes, which a plan needs. “Why” sounds like blame, and “healthy” invites the answer he thinks you want.',
            },
            {
              do: 'Read the limits he mentions',
              see: 'Walt says he takes a pill for blood pressure and one for his thyroid, chews poorly on the left side, and does not eat fish. He has no known food allergies.',
            },
            {
              do: 'Sort the limits',
              ask: 'Which of Walt’s facts should his clinician or pharmacist see before the plan is final?',
              replies: ['That he does not like fish', 'His blood pressure and thyroid medicines', 'That he lives alone'],
              right: 1,
              why: 'Medicines and conditions can change food advice, such as sodium, and levothyroxine timing with calcium. Likes and living alone shape the plan, but do not need a clinician’s review.',
            },
            {
              do: 'Turn what you learned into a goal',
              see: 'You write: “Walt: more protein at breakfast, easy dinners for one, soft foods, under $50 a week, no fish.” It is short, and each piece came from his own words.',
            },
          ],
          record: 'In your own words: what are the five things you want to learn about your person?',
          after: 'Notice that the goal is his, not yours. A plan that matches what he told you is a plan he might follow.',
        },
      },
      {
        say: 'With the goal in hand, you set numbers. Use what you learned in Units 1 and 2. Calories, protein per meal, calcium and fluids are four good ones.',
        board: {
          title: 'Setting numbers for the plan',
          lines: [
            'Energy: use the Dietary Guidelines range for the age and sex',
            'Protein: grams per kg, divided over the eating times',
            'Key nutrients for the stage: calcium, iron, fiber, B12',
            'Limits: sodium, added sugar, saturated fat',
            'Write each number with its source beside it',
          ],
        },
      },
      {
        solve: {
          title: 'Walt’s protein target',
          prompt: 'Walt weighs 80 kg and aims for 1.0 g of protein per kg a day. He will eat at four times: three meals and a snack. How many grams of protein at each?',
          answer: 20,
          unit: 'g',
          hints: [
            'First the day’s total: grams per kg times his weight in kg.',
            '1.0 × 80 = 80 g a day. Now divide by the four eating times.',
          ],
          solution: '1.0 g/kg × 80 kg = 80 g a day. 80 ÷ 4 = 20 g at each of four eating times. Two eggs or a cup of Greek yogurt gives about 12 to 17 g, so breakfast needs a little more.',
          after: 'Twenty grams at each eating time. His toast-and-tea breakfast is far below that, and now you know by how much.',
        },
      },
      {
        check: {
          ask: 'Which target belongs on the plan sheet with a source written beside it?',
          replies: ['“Eat healthy”', '“Protein 80 g a day, from 1.0 g per kg for older adults”', '“Not too much salt”', '“Lots of vegetables”'],
          right: 1,
          why: 'A number with a source can be checked later. The others are wishes you cannot measure, so in Lesson 15 you could not tell whether the plan met them.',
        },
      },
      {
        note: {
          prompt: 'Write the plan’s one-sentence goal for your person, in their words as far as you can, and the two limits that matter most.',
          example: 'Mom wants more energy in the afternoons. Limits: no shellfish; under about $60 a week.',
        },
      },
      { say: 'You will do real work in your own life with this, so the first rule is respect: your person is a partner in the plan, not a patient.' },
      { say: 'Keep a short log of what you did and when. Dietitians chart everything they do, and your log will help you write the project up at the end.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have a person, a goal, limits and numbers. In the next lesson the numbers become a week of real meals.' },
    ],
    recap: [
      'The project is a one-week meal plan for one real adult who agrees, at a life stage you know from this class.',
      'You plan food ideas, not treatment; anyone with a condition or a pregnancy has their clinician or dietitian review the draft.',
      'Learn the person through open questions: what a day looks like, what they like, their limits, their budget and cooking.',
      'Set numbers (energy, protein per eating time, key nutrients, limits) and write each with its source on a one-page plan sheet.',
    ],
    words: [
      { term: 'scope', means: 'what your role allows you to do, and what is left to clinicians' },
      { term: 'target', means: 'a number the plan aims for, written with where it came from' },
      { term: 'constraint', means: 'a limit the plan must fit, such as budget, allergy or cooking skill' },
      { term: 'plan sheet', means: 'the one page that holds the person, the goal, the limits and the targets' },
    ],
    homework: {
      deed: 'Project step 1: interview your person and fill in the plan sheet',
      how: '1. Choose an adult who agrees, or yourself. 2. Ask open questions: a normal day of eating, likes and dislikes, budget, cooking, allergies, medicines. 3. On one page write: the person (first name only), life stage, goal, limits and four numeric targets with a source beside each. 4. If they have a condition or are pregnant, write a note that their clinician or dietitian reviews the final plan.',
      link: 'https://www.dietaryguidelines.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nutr201-14',
    title: 'Project 2: build the week of meals and the list',
    minutes: 14,
    goals: [
      'Build one day of meals that meets the plan sheet’s numbers',
      'Use a food database and labels to check the protein and sodium',
      'Make a grocery list with a cost, and handle the food safely',
    ],
    steps: [
      {
        say: 'Welcome back. You have a person, a goal and numbers. Today the numbers turn into food. We build one good day, then repeat it with variety.',
        board: {
          title: 'NUTR 201 · Lesson 14: Project, Step 2 (Build)',
          lines: [
            'Build one day first, then copy and vary it',
            'Check it against the plan sheet’s numbers',
            'Make the grocery list, with prices',
            'Plan safe storage and leftovers',
          ],
        },
      },
      { say: 'Start with the plate method from Lesson 11. Every meal gets vegetables, a protein and a starch. Then add what the person told you they like.' },
      { say: 'Do not chase perfection. A day close to each target is a good day, and real meals vary from one day to the next.' },
      { say: 'Write the amounts in plain units: cups, ounces, slices, eggs. “A serving of protein” means nothing to someone standing at the stove.' },
      { say: 'Use their foods. If Walt likes soup and sandwiches, build from soup and sandwiches. A plan built on food he will not eat is just a nice page.' },
      {
        say: 'Build in this order. It stops you from fixing the same problem three times, and it makes the later checks easy.',
        board: {
          title: 'How to build a day',
          lines: [
            '1. Put in the protein at every eating time first',
            '2. Add vegetables or fruit to each meal',
            '3. Add starch and dairy for the energy and calcium',
            '4. Check the totals; swap, do not just add',
            '5. Write amounts in cups, ounces or pieces',
          ],
        },
      },
      {
        solve: {
          title: 'A day’s protein, added up',
          prompt: 'Walt’s day: breakfast has 20 g of protein, lunch 24 g, an afternoon snack 8 g, and dinner 26 g. His target is 80 g. How many grams short of the target is the day?',
          answer: 2,
          unit: 'g',
          hints: [
            'Add the four eating times to get the day’s total.',
            '20 + 24 + 8 + 26 = 78 g. Now compare with 80 g.',
          ],
          solution: '20 + 24 + 8 + 26 = 78 g. 80 − 78 = 2, so the day is 2 g under the target. Close enough to be on target, and one more egg or a glass of milk would close it.',
          after: 'Two under. That is within a hair of the target. The check shows you whether to add a little or leave it alone.',
        },
      },
      { say: 'Where do the protein numbers come from? Not from memory. You look them up, the way a dietitian does, and you write down where you found them.' },
      {
        say: 'The USDA keeps a free database of foods, FoodData Central. Packaged foods have a label too. For a homemade dish, add up its pieces.',
        board: {
          title: 'Where to find the numbers',
          lines: [
            'Packaged food: the Nutrition Facts label',
            'Plain foods: USDA FoodData Central (fdc.nal.usda.gov)',
            'Homemade: add up each ingredient, divide by servings',
            'Use the same serving as the plan, such as 1 cup',
            'Write the source beside each number',
          ],
        },
      },
      {
        lab: {
          title: 'Checking a day against the plan',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has laid out Walt’s Monday on cards, with a label or a database line on each. Let’s check the day.',
          steps: [
            {
              do: 'Read the Monday cards',
              see: 'Breakfast: oatmeal made with milk, one egg. Lunch: lentil soup, a slice of bread, yogurt. Snack: cheese and an apple. Dinner: baked chicken, rice, green beans.',
            },
            {
              do: 'Check the sodium line',
              see: 'The lentil soup is canned: Sodium 700 mg per cup. The rest of the day adds about 1,000 mg. Walt’s limit is 2,300 mg a day, and his clinician may have set it lower.',
            },
            {
              do: 'Add up the sodium',
              ask: 'About what is the day’s total sodium?',
              replies: ['About 1,000 mg', 'About 1,700 mg', 'About 2,700 mg'],
              right: 1,
              why: '700 mg from the soup plus about 1,000 mg from the rest is about 1,700 mg, under the 2,300 mg limit. It would have been far over with two cups of soup.',
            },
            {
              do: 'Find the swap for a lower day',
              ask: 'Walt’s clinician wants him under 1,500 mg. Which swap helps most?',
              replies: ['Homemade or low-sodium lentil soup in place of the canned', 'Removing the apple', 'Using less rice'],
              right: 0,
              why: 'The canned soup is the biggest single source at 700 mg. Switching it, or choosing a reduced version with a lower label number, reaches the goal without losing the food he likes.',
            },
            {
              do: 'Check the calcium',
              ask: 'Milk, yogurt and cheese appear in the day. What does that tell you about calcium?',
              replies: ['Likely good, since dairy gives most of it; check against 1,200 mg', 'It is certainly too low', 'Calcium does not matter at his age'],
              right: 0,
              why: 'Dairy is the main source, so the day is likely near target. The plan sheet’s number, 1,200 mg for older adults, is what you check against with the database.',
            },
          ],
          record: 'In your own words: how do you decide which swap to make first?',
          after: 'Find the biggest single source, change that, and recheck. One swap often fixes a whole day.',
        },
      },
      { say: 'Now vary the days. Repeat what works, but change the protein, vegetable and starch across the week, so nobody is bored by Thursday.' },
      { say: 'Cook once, eat twice helps people who live alone. Make a big pot of soup on Sunday, and eat it Monday and Wednesday, with the freezer for the rest.' },
      {
        say: 'And the safety rules. Leftovers are where many home food-poisoning cases begin. These are the USDA’s basic numbers.',
        board: {
          title: 'Leftovers: safe handling (USDA)',
          lines: [
            'Refrigerate within 2 hours (1 hour above 90°F)',
            'Keep the refrigerator at 40°F or below',
            'Eat leftovers within 3 to 4 days, or freeze them',
            'Reheat leftovers to 165°F, and stir',
            'When in doubt, throw it out',
          ],
        },
      },
      {
        solve: {
          title: 'The grocery cost',
          prompt: 'A bag of lentils costs $1.80 and makes 6 servings of soup. A bag of frozen green beans costs $2.40 and makes 8 servings. What is the cost of one serving of each, added together, in dollars?',
          answer: 0.6,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Divide each price by its servings: price per serving.',
            '$1.80 ÷ 6 = $0.30. $2.40 ÷ 8 = $0.30. Add the two.',
          ],
          solution: '$1.80 ÷ 6 = $0.30 per serving of lentils. $2.40 ÷ 8 = $0.30 per serving of green beans. $0.30 + $0.30 = $0.60 for one serving of each. Cheap, which is why beans and lentils anchor so many budget plans.',
          after: 'Sixty cents for both. Protein from lentils is among the cheapest there is.',
        },
      },
      {
        check: {
          ask: 'A pot of soup was made Sunday evening. It is now the next Saturday. What do you do?',
          replies: ['Reheat it and eat it', 'Smell it; if it is fine, eat it', 'Throw it out; it is past 3 to 4 days in the fridge', 'Add salt and eat it'],
          right: 2,
          why: 'Leftovers keep for 3 to 4 days in the refrigerator, and smell cannot tell you whether harmful bacteria are present. Freeze portions the first night if you want them later.',
        },
      },
      {
        check: {
          ask: 'A day of a plan has 2,600 mg of sodium, and the biggest item is a canned soup at 900 mg. What do you change first?',
          replies: ['The soup, since it is the biggest single source', 'Every item a little', 'The vegetables', 'Nothing; one day does not matter'],
          right: 0,
          why: 'Fixing the largest source does the most work with the least change, and one change is easier to keep. Trimming everything a little loses the person’s patience.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will check on your plan’s first day, such as the protein at breakfast, the biggest sodium item and the cost.',
          example: 'Protein at breakfast, the canned soup’s sodium, and the cost of the whole day.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you test it on a real person for a few days, and fix what does not work. Plans meet reality there.' },
    ],
    recap: [
      'Build one day first: protein at every eating time, vegetables or fruit with each meal, starch and dairy, then check the totals and swap.',
      'Take numbers from labels and FoodData Central, and write the source beside each; homemade dishes are added up by ingredient.',
      'Find the biggest single source of a problem and swap that first; a grocery list with prices keeps the plan real.',
      'Refrigerate within 2 hours at 40°F or below; eat leftovers within 3 to 4 days; reheat to 165°F.',
    ],
    words: [
      { term: 'FoodData Central', means: 'the USDA’s free database of the nutrients in foods' },
      { term: 'swap', means: 'replacing one food with another to fix a problem without adding more' },
      { term: 'batch cooking', means: 'making a large amount once and eating it over several days' },
      { term: 'leftovers', means: 'cooked food saved for later; it must be cooled, stored and reheated safely' },
    ],
    homework: {
      deed: 'Project step 2: build seven days of meals and a priced grocery list',
      how: '1. Using your plan sheet, build one day, then vary it across seven days with amounts for each meal. 2. For two of the days, look up the protein and sodium of each item and add them up, with a source. 3. Make a grocery list with prices from a store or its website, and the total. 4. Add one line on how leftovers are stored and for how long.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nutr201-15',
    title: 'Project 3: test the plan and improve it',
    minutes: 14,
    goals: [
      'Audit a plan against its numbers and find the biggest gap',
      'Run a short real-world trial and collect honest feedback',
      'Revise the plan, and know when to hand a worry to a professional',
    ],
    steps: [
      {
        say: 'Welcome back. A plan on paper is a guess. Today you test it on the person who has to eat it, and you let their answers rewrite it.',
        board: {
          title: 'NUTR 201 · Lesson 15: Project, Step 3 (Check)',
          lines: [
            'Audit: check the plan against its numbers',
            'Trial: three real days with the person',
            'Feedback: what worked, what did not, why',
            'Version 2: change the biggest problem first',
          ],
        },
      },
      { say: 'Be ready to hear that your plan does not work. That is the most useful thing a person can tell you, so thank them when they do.' },
      { say: 'Start with an audit, which means checking your own work. You do it before anyone else sees the plan, so they get a better draft.' },
      {
        say: 'An audit asks the same questions every time. Do it over two or three days of the plan, not just the best day.',
        board: {
          title: 'The plan audit',
          lines: [
            'Protein: grams at each eating time vs the target',
            'Calcium, fiber and the stage’s key nutrient vs target',
            'Limits: sodium, added sugar, saturated fat under the cap',
            'Cost and cooking time: does it fit the budget and the day?',
            'Variety: no meal repeated more than twice',
          ],
        },
      },
      {
        solve: {
          title: 'Calcium audit',
          prompt: 'Two days of Walt’s plan have 1,050 mg and 880 mg of calcium. His target is 1,200 mg a day. By how many mg does the average of the two days fall short?',
          answer: 235,
          tolerance: 2,
          unit: 'mg',
          hints: [
            'Average the two days: add them and divide by 2.',
            '(1,050 + 880) ÷ 2 = 965 mg. Subtract that from 1,200.',
          ],
          solution: '1,050 + 880 = 1,930. 1,930 ÷ 2 = 965 mg average. 1,200 − 965 = 235 mg short, about three-quarters of a cup of milk. A fix is a glass of milk or a yogurt added to the low day.',
          after: 'Two hundred thirty-five short. About a cup of yogurt closes it. The audit found something to fix.',
        },
      },
      { say: 'Now the trial. The person eats from the plan for three days and notes each meal: eaten, liked, how long it took, and what was hard.' },
      { say: 'Do the audit with a pencil and a calculator, and write each sum on the page. A number you can show beats one you remember.' },
      { say: 'Three days is enough to see the pattern. A week is better, but a plan that fails in three days will fail in seven.' },
      { say: 'If the person is you, do the same. Notice how fast “I’ll cook it tonight” turns into takeout on Tuesday. That is data, not failure.' },
      {
        say: 'When you ask for feedback, ask the way a counselor does. Open questions, no defending, and a thank you for every honest answer.',
        board: {
          title: 'Questions for the feedback talk',
          lines: [
            'Which meals did you eat, and which did you skip?',
            'What was easy? What was a hassle?',
            'Was there enough food? Too much?',
            'What did you miss from your usual foods?',
            'What one change would make this easier?',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a trial log',
          at: 0,
          intro: 'Come to the demonstration table. Here is Walt’s three-day log from his trial. Let’s read it and decide what to change for version 2.',
          steps: [
            {
              do: 'Read the log',
              see: 'Day 1: ate all meals; “soup too salty.” Day 2: skipped breakfast; “no time.” Day 3: ate lunch and dinner; “dinner took too long.” Cost: $9 for the three days.',
            },
            {
              do: 'Find the biggest problem',
              ask: 'Which problem will most change whether he follows the plan?',
              replies: ['The soup tasting salty', 'The breakfast he skipped for lack of time', 'That it cost $9'],
              right: 1,
              why: 'Breakfast was the plan’s main change and he skipped it. A plan with a skipped main meal does not deliver its protein, so it comes first. Saltiness is a quick swap, and $9 is on budget.',
            },
            {
              do: 'Choose the fix',
              ask: 'Which change best fits “no time” and his protein goal?',
              replies: ['Tell him to wake earlier', 'A no-cook breakfast: Greek yogurt with oats and fruit, made the night before', 'Drop breakfast from the plan'],
              right: 1,
              why: 'A fix has to fit his real mornings. Yogurt and oats take two minutes, hold about 20 g of protein, and need no cooking. Telling him to wake earlier ignores what he said.',
            },
            {
              do: 'Check the dinner complaint',
              see: 'Dinner took too long because of chopping vegetables. You note: use frozen cut vegetables and a sheet-pan dinner, so there is one pan and no chopping.',
            },
            {
              do: 'Write version 2',
              see: 'Version 2: new breakfast, a lower-sodium soup, sheet-pan dinners twice a week. You mark what changed and why, and send it for another three-day trial.',
            },
          ],
          record: 'In your own words: why does a plan change after a trial, and not before it?',
          after: 'The plan is better because the person told you the truth. That is the whole point of a trial.',
        },
      },
      {
        check: {
          ask: 'During a trial, the person says, “I’m so hungry by 4 p.m.” What do you do first?',
          replies: ['Tell him he must be used to it', 'Look at the plan for protein and fiber in the afternoon and add a snack', 'Cut dinner to save calories', 'Drop the plan'],
          right: 1,
          why: 'Hunger is data. A snack with protein and fiber around 3 p.m. often fixes it. If it comes with weight loss, dizziness or other new symptoms, he should see a clinician.',
        },
      },
      {
        say: 'And know when to hand a worry up. A plan is not a place for a problem too big for it. Here are signs the person should see a professional.',
        board: {
          title: 'Hand it to a professional if…',
          lines: [
            'Weight falls without trying (the 5%, 7.5%, 10% flags)',
            'Coughing or choking at meals, or pain on swallowing',
            'Dizziness, shakiness or very high or low blood sugar',
            'Swelling, shortness of breath, or new confusion',
            'Any sign of an eating disorder, such as fear of food',
          ],
        },
      },
      {
        check: {
          ask: 'In a trial, a person with diabetes reads 58 mg/dL and feels shaky. What is the right response?',
          replies: ['Wait and see if it passes', 'Give 15 g of fast carbohydrate, recheck in 15 minutes, and tell his clinician', 'Tell him to skip dinner', 'Give him a large protein meal'],
          right: 1,
          why: 'Under 70 mg/dL is low. The rule of 15 is the first response, and the clinician needs to know. Skipping a meal or waiting makes a low worse.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the audit and the trial, and why do you need both?',
          look: ['audit', 'numbers', 'trial', 'person'],
          model: 'The audit checks the plan against its numbers on paper, finding gaps in protein, calcium or sodium. The trial tests it with the real person, finding what is hard or disliked. The numbers can be right and the plan still fail if it does not fit a real day.',
        },
      },
      { say: 'Keep version 1 and version 2 side by side. Showing what you changed, and why, is exactly what an employer wants to see.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Audit, trial, feedback, revise. The best plans are on their third version, and that is normal.' },
    ],
    recap: [
      'Audit the plan on paper against its numbers over two or three days; fix the biggest gap first.',
      'Run a three-day trial with the person and ask open questions about what was eaten, easy and hard.',
      'Change the problem that most threatens the plan, make the fix fit the person’s real day, and mark version 2.',
      'Hand to a professional: weight loss flags, swallowing trouble, dizziness or low blood sugar, swelling, confusion or signs of an eating disorder.',
    ],
    words: [
      { term: 'audit', means: 'checking a plan against its own numbers to find gaps' },
      { term: 'trial', means: 'a short test of a plan with the real person who will use it' },
      { term: 'feedback', means: 'what the person tells you about how the plan worked' },
      { term: 'version 2', means: 'the revised plan, with changes marked and the reasons noted' },
      { term: 'referral', means: 'sending a worry to the right professional' },
    ],
    homework: {
      deed: 'Project step 3: audit your plan, run a three-day trial and write version 2',
      how: '1. Audit two days: add up protein, calcium and sodium with sources and compare with your plan sheet. 2. Ask your person to eat from the plan for three days and note each meal: eaten or not, liked or not, how long, what was hard. 3. Talk with them using open questions. 4. Write version 2, marking each change and why. If they have a condition or are pregnant, their clinician or dietitian should look at the plan before the trial starts. If they have a worry from the red-flag list, tell them to see a professional.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nutr201-16',
    title: 'Project 4: finish it, show it and name it',
    minutes: 14,
    goals: [
      'Finish the plan as one clear page and hand it to the person',
      'Write a résumé line that says what you did and what happened',
      'Say what a dietitian’s path looks like and what to learn next',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson. You have a plan that has been tested and fixed. Today you finish it, show it and learn to talk about it as your own work.',
        board: {
          title: 'NUTR 201 · Lesson 16: Project, Step 4 (Show)',
          lines: [
            'Finish: one clear page for the person',
            'Show: hand it over and explain it, with teach-back',
            'Name it: a résumé line and a 60-second story',
            'Next: where this leads, and what to study',
          ],
        },
      },
      { say: 'Finishing means a page the person will use, not the page you are proudest of. The kitchen fridge is the target. One page, big type, nothing to decode.' },
      {
        say: 'Here is what goes on the finished page. Notice what stays off: your working notes, the long tables and any medical advice.',
        board: {
          title: 'The finished one-page plan',
          lines: [
            'Top: the goal, in the person’s own words',
            'The week: meals in a simple grid, amounts included',
            'The grocery list, grouped by store section, with the total',
            'Three tips: swaps, leftovers, what to do when a day goes wrong',
            'A line: “Check with your doctor or dietitian about changes.”',
          ],
        },
      },
      { say: 'Ask the person to change anything they dislike. A page they have edited is a page they own, and owned plans get used.' },
      { say: 'Then show it, in person if you can. Hand it over, explain the week in two minutes, and use teach-back: “What would you cook on Tuesday?”' },
      {
        solve: {
          title: 'The before and after',
          prompt: 'Walt’s first day had 2,400 mg of sodium. After version 2 it has 1,900 mg. By what percent did the day’s sodium fall? Round to one decimal.',
          answer: 20.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Find the drop in mg first: before minus after.',
            '2,400 − 1,900 = 500 mg. Now divide 500 by 2,400 and multiply by 100.',
          ],
          solution: '2,400 − 1,900 = 500 mg. 500 ÷ 2,400 = 0.2083, which is 20.8%. A result with a number like this is what makes a résumé line believable.',
          after: 'Twenty point eight percent. A result with a number is far stronger than “improved his diet.”',
        },
      },
      {
        check: {
          ask: 'Which description of a project result is strongest?',
          replies: ['Walt’s sodium fell by about 21% and he hit his protein goal on 5 of 7 days', 'Walt eats much better now', 'Walt likes the plan', 'It went well'],
          right: 0,
          why: 'Numbers say what changed and how much, and they came from your audit. The others are feelings, which an employer cannot weigh or check.',
        },
      },
      {
        say: 'Now the résumé line. A good one starts with a verb, says what, for whom and how, and ends with a result. Use no real names or private health details.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Start with a verb: designed, tested, planned, taught',
            'What: a one-week meal plan; for whom: a 74-year-old adult',
            'How: with a food database, a trial and feedback',
            'Result: a number, such as 21% less sodium',
            'No names or private health details; get permission to share',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for the project, about 20 to 50 words. Start with a verb, say what you built and for whom (no names), the method, and a result with at least one number.',
          starter: 'Responsible for helping with nutrition stuff.',
          tests: [
            { name: 'Between 20 and 50 words', words: [20, 50] },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Avoids “responsible for” and “helped”', lacks: 'responsible for|\\bhelped\\b', flags: 'i' },
            { name: 'Mentions a meal plan or menu', uses: 'meal plan|menu|plan', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Designed, Built, Planned or Tested.',
            'Say what you made and for whom, with no names: “a one-week meal plan for a 74-year-old adult.”',
            'End with a result that has a number, such as the protein goal met or sodium cut by a percent.',
          ],
          solution: 'Designed and tested a one-week meal plan for a 74-year-old adult, using USDA FoodData Central and a three-day trial; raised breakfast protein to 20 g and cut a day’s sodium from 2,400 to 1,900 mg, within a $50 weekly budget.',
          review: 'Look for a strong opening verb, a clear what and for whom, a method and a result with a real number. Marks down vague phrases, names and private health details.',
          after: 'That one line can open an interview. Be ready to tell the story behind every number.',
        },
      },
      {
        say: 'For an interview, tell it as a story in 60 seconds. A simple shape: the situation, the task, what you did, what happened. It is called STAR.',
        board: {
          title: 'The 60-second story (STAR)',
          lines: [
            'Situation: who needed what, and why',
            'Task: your job in it',
            'Action: the steps you took, with your tools',
            'Result: the number, and what you learned',
            'Have a mistake ready: “my first plan skipped breakfast”',
          ],
        },
      },
      { say: 'In the U.S., a registered dietitian needs a master’s degree (since 2024), supervised practice and an exam. See eatrightpro.org for current rules.' },
      {
        say: 'Other roads use what you have just done: school nutrition, WIC, community health work, nursing and fitness coaching. Each has its own training.',
        board: {
          title: 'Where this leads (U.S.)',
          lines: [
            'Registered dietitian: master’s degree, supervised practice, exam',
            'Nutrition and dietetic technician: works with an RD',
            'Public health: WIC, schools, community programs',
            'Nursing, medicine, pharmacy: nutrition is part of the work',
            'Coaching and food service: check what your state requires',
          ],
        },
      },
      { say: 'Be careful with “nutritionist.” In some states anyone may use it, in others it is protected. “Registered dietitian” is the clear credential.' },
      {
        check: {
          ask: 'A friend asks you to “design a diet to cure my diabetes.” What is the best answer?',
          replies: ['Say yes and build it', 'Offer meal ideas for her doctor and dietitian, and say you cannot treat diabetes', 'Tell her diet cures diabetes', 'Say nothing and change the subject'],
          right: 1,
          why: 'You can plan food ideas for a doctor or dietitian to review, but treating a disease, or promising a cure, is outside your training and can harm her.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell the story of your project in four short sentences, with its result.',
          look: ['person', 'plan', 'trial', 'result'],
          model: 'I made a one-week meal plan for one person after asking about their day. I checked it against targets, tested it for three days and changed what did not fit. The result was a plan they used, with a number to show what changed.',
        },
      },
      { say: 'Ask permission before you show the plan to anyone else. Use first names only, and take off anything the person would not want shared.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have finished a real project and learned to name it. Keep the page, and keep asking people what a day of eating really looks like.' },
    ],
    recap: [
      'Finish as one page the person will use: the goal, the week’s meals, a priced grocery list, three tips and a note to check with their clinician.',
      'Show it in person with teach-back; a result with a number is far stronger than a feeling.',
      'A résumé line starts with a verb, says what, for whom and how, and ends with a number; leave out names and private health details.',
      'In the U.S., a registered dietitian needs a master’s (since 2024), supervised practice and an exam; a meal plan never treats a disease.',
    ],
    words: [
      { term: 'résumé bullet', means: 'one line on a résumé saying what you did and the result' },
      { term: 'STAR', means: 'a way to tell a story: situation, task, action, result' },
      { term: 'portfolio', means: 'a small collection of your finished work to show a school or employer' },
      { term: 'registered dietitian', means: 'a credentialed nutrition professional who completes a degree, supervised practice and an exam' },
      { term: 'permission', means: 'the person’s agreement to be in the project and to have it shared' },
    ],
    homework: {
      deed: 'Project step 4: finish the page, hand it over and write your résumé line',
      how: '1. Make the one-page plan: goal, the week’s meals, the grocery list with its total, three tips and a note to check with their clinician. 2. Hand it to your person and ask them to explain Tuesday back to you. 3. Write one résumé bullet with a number, and a 60-second STAR story. 4. Save the page as a PDF, with no full names or private details, for your portfolio.',
      link: 'https://www.eatrightpro.org/',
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
  {
    ask: 'A bottle-fed baby weighs 10 pounds. Using about 2.5 ounces of formula per pound a day, how much does the baby take in 24 hours?',
    replies: ['About 20 ounces', 'About 25 ounces', 'About 32 ounces', 'About 40 ounces'],
    right: 1,
    why: '2.5 × 10 = 25 ounces, under the 32 ounce ceiling. A hungry baby’s cues and the pediatrician’s weight checks still have the last word.',
  },
  {
    ask: 'A nurse reads a 7-year-old’s BMI as 17.2 and is about to tell the parents he is overweight. What should she do first?',
    replies: ['Plot it on the CDC BMI-for-age chart for boys and read the percentile', 'Compare it with the adult BMI table', 'Tell them to cut all sweets', 'Wait a year, then measure again'],
    right: 0,
    why: 'A child’s BMI means something only as a percentile for age and sex. The adult table does not apply, and no advice should come before the reading.',
  },
  {
    ask: 'A juice label shows Total Sugars 24 g and Added Sugars 6 g per serving. A child drinks one serving. How many teaspoons of ADDED sugar is that, at 4 g a teaspoon?',
    replies: ['About 6 teaspoons', 'About 4 teaspoons', 'About 24 teaspoons', 'About 1.5 teaspoons'],
    right: 3,
    why: 'Only Added Sugars count toward the limit: 6 ÷ 4 = 1.5 teaspoons. The total of 24 g includes natural sugar from the fruit.',
  },
  {
    ask: 'A woman weighed 140 pounds a month ago and now weighs 133, without trying. What percent has she lost, and what does it mean?',
    replies: ['About 2%, which is normal', 'About 10%, which is serious', 'About 5%, a common flag to tell her clinician', 'About 7.5%, a flag only after three months'],
    right: 2,
    why: '7 ÷ 140 = 5%, which meets the common flag of about 5% in a month. You report the number and the dates; her clinician looks for the cause.',
  },
  {
    ask: 'Two canned soups: A has Sodium 480 mg, 21% Daily Value. B has Sodium 140 mg, 6% Daily Value. Which suits a patient told to limit sodium?',
    replies: ['Soup B, since 5% or less is low and 20% or more is high', 'Soup A, since a higher percent means more nutrients', 'Either; canned soup is always the same', 'Soup A, if rinsed under water'],
    right: 0,
    why: 'On the label, 5% Daily Value or less is low and 20% or more is high. B is near low and A is high. Soup cannot be rinsed to a safe level the way beans can.',
  },
  {
    ask: 'A patient reports losing 10 pounds without trying and has no appetite. On the MST, those two answers score 2 and 1. What do you do?',
    replies: ['Start a supplement drink and wait', 'Diagnose malnutrition in the chart', 'Tell her it is part of aging', 'Refer her to a dietitian, since 3 is at risk, and hand off the facts'],
    right: 3,
    why: 'A score of 2 or more is at risk, and a screen leads to a referral, never a diagnosis. The handoff should carry the score, the weights, the dates and a clear request.',
  },
  {
    ask: 'A parent admits she waters down her baby’s formula to make it last. Which reply keeps her talking and moves toward help?',
    replies: ['“You can’t do that. It is dangerous.”', '“It sounds like you were trying to make it last. May I tell you about WIC and a pantry?”', '“Babies are tough; it’s all right.”', '“Why didn’t you ask for help sooner?”'],
    right: 1,
    why: 'It reflects her reason, thanks her and asks permission before offering a real fix. A flat warning shames her, comfort leaves the danger unsaid, and “why” blames.',
  },
  {
    ask: 'The diet order says “soft and bite-sized, 2 g sodium.” A tray arrives with a whole pork chop. What is the right action?',
    replies: ['Cut it up yourself and serve it', 'Serve it; she can manage', 'Hold the tray and tell the nurse or kitchen what does not match the order', 'Swap it with another patient’s tray'],
    right: 2,
    why: 'A texture mismatch is an airway risk, and the choice of texture belongs to the clinician and the kitchen. Hold, report who and what, and do not fix it alone.',
  },
  {
    ask: 'For the project, a relative with kidney disease wants you to plan her meals. What is the safe way to proceed?',
    replies: ['Plan a strict low-potassium diet from the internet', 'Refuse because it is too hard', 'Write the plan and tell her to stop her medicine', 'Make meal ideas, and ask her clinician or dietitian to review them before she uses them'],
    right: 3,
    why: 'You can offer food ideas, but kidney disease changes what is safe, and only her care team knows her labs and medicines. The plan is a draft for them to review.',
  },
  {
    ask: 'After a three-day trial, the person skipped breakfast twice for lack of time, and the plan relies on breakfast for protein. What is the best version 2?',
    replies: ['A no-cook breakfast, such as yogurt and oats made the night before', 'Tell him to wake up earlier', 'Drop breakfast from the plan', 'Add a bigger dinner and ignore it'],
    right: 0,
    why: 'A fix must fit the person’s real mornings, and the feedback told you the real obstacle. A two-minute, high-protein breakfast keeps the plan’s goal and removes the problem.',
  },
];
