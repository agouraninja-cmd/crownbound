// KIN 302 — Physical Activity, Health & Disease. Professor Ingrid Haugstad, the
// Performance Lab (the Fieldhouse, Laurelcrest). Inactivity and chronic
// disease, exercise for heart disease and diabetes, special groups (youth,
// older adults, pregnancy), and changing behavior from advice to habit. Its
// stations: 0 the demonstration table (risk-marker sheets, a glucose meter,
// client cards), 1 the running frame (Dana, who plays a patient and a client),
// 2 the force plates. Needs KIN 201. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin302-1',
    title: 'Inactivity and chronic disease',
    minutes: 13,
    goals: [
      'Tell physical inactivity from sedentary behavior',
      'Explain how activity changes the body to lower the risk of chronic disease',
      'Measure an activity dose in METs and MET-minutes',
    ],
    steps: [
      {
        say: "Welcome to the course that connects everything you have learned to public health. Today the question is simple: what does not moving do to a person?",
        board: {
          title: 'KIN 302 · Lesson 1: Inactivity and chronic disease',
          lines: [
            'Inactive and sedentary: two different things',
            'The diseases tied to inactivity',
            'What activity does inside the body',
            'Measuring the dose: METs and MET-minutes',
          ],
        },
      },
      {
        say: 'Two words get mixed up. Being inactive means not getting enough activity. Being sedentary means sitting or lying for long stretches.',
        board: {
          title: 'Inactive vs sedentary',
          lines: [
            'Physical inactivity: not meeting the activity guidelines',
            'Sedentary behavior: long stretches of sitting or lying',
            'A person can do both, or only one',
            'A runner who sits ten hours is active and sedentary',
          ],
        },
      },
      { say: 'The World Health Organization counts physical inactivity among the leading risk factors for death worldwide. It is not a small thing.' },
      { say: 'The conditions most linked to it: heart disease, stroke, type 2 diabetes, high blood pressure, some cancers such as breast and colon, osteoporosis, depression and dementia.' },
      {
        say: 'And here is the hopeful part. The biggest gain is at the bottom. Going from doing nothing to doing a little buys the largest drop in risk.',
        board: {
          title: 'The shape of the benefit',
          lines: [
            'Some activity is better than none',
            'The steepest gain is from none to some',
            'More brings more benefit, but with smaller steps',
            'Any bout counts; a short walk is not wasted',
          ],
        },
      },
      {
        check: {
          ask: 'Who gains more risk reduction: a person going from no activity to 60 minutes a week, or one going from 300 to 360 minutes?',
          replies: ['The one who goes from 300 to 360', 'The one who goes from 0 to 60', 'They gain exactly the same'],
          right: 1,
          why: 'The benefit curve is steepest at the low end. The first step away from inactivity matters most. That is why advice to a very inactive person is "start with a little."',
        },
      },
      {
        say: 'Why does it work? Each system gets an effect. Muscles take up blood sugar. Arteries relax. Blood fats improve. Inflammation falls. Bone strengthens.',
        board: {
          title: 'What activity does',
          lines: [
            'Muscle: takes up glucose, so insulin works better',
            'Arteries: widen better; blood pressure often falls',
            'Blood fats: HDL up, triglycerides down',
            'Bone and muscle: load builds them; disuse loses them',
          ],
        },
      },
      { say: 'The sharpest proof is in a famous bed-rest study. Five healthy young men lay in bed for three weeks. Their aerobic capacity fell by about a quarter.' },
      { say: 'That was roughly what thirty years of aging does. Then they trained for two months, and they recovered. Disuse is powerful. So is the way back.' },
      {
        say: 'To count a dose of activity, we use METs. One MET is your energy use at rest. Walking briskly is about four times that, or 4 METs.',
        board: {
          title: 'METs and MET-minutes',
          lines: [
            'Light: under 3 METs · moderate: 3.0–5.9 · vigorous: 6+',
            'MET-minutes = METs × minutes',
            'Guidelines: about 500–1,000 MET-minutes a week',
            'kcal per min = METs × 3.5 × kg ÷ 200',
          ],
        },
      },
      { say: 'A person who does 150 minutes of moderate activity a week, at 3 to 5 METs, lands in that 500 to 1,000 range. That is where the guideline comes from.' },
      {
        check: {
          ask: 'A task costs 4.5 METs. In which intensity group does it fall?',
          replies: ['Light', 'Moderate', 'Vigorous'],
          right: 1,
          why: 'Moderate is 3.0 to 5.9 METs. Vigorous begins at 6. A brisk walk and easy cycling land here.',
        },
      },
      { say: 'Sitting matters on its own. Even active people do better when they break up long sits. A short walk every half hour or so lowers blood sugar after meals in studies.' },
      {
        lab: {
          title: 'Reading a client\'s before-and-after sheet',
          at: 0,
          intro: 'Come to the demonstration table. Here are two lab sheets for a client we will call Ray, before and after twelve weeks of walking. He is a made-up example, but the changes are typical.',
          steps: [
            {
              do: 'Read his baseline sheet',
              see: 'Ray is 52 and sits all day. Blood pressure 138/88. Fasting glucose 108 mg/dL. HDL cholesterol 38 mg/dL. Waist 105 cm.',
            },
            {
              do: 'Place his glucose',
              ask: 'A fasting glucose of 108 mg/dL is in which category?',
              replies: ['Normal', 'Prediabetes, 100 to 125', 'Diabetes, 126 and over'],
              right: 1,
              why: 'Fasting glucose of 100 to 125 mg/dL is the prediabetes range. 126 or higher on two tests is the diabetes range. 108 is a warning, and exercise is a good answer to it.',
            },
            {
              do: 'Read his sheet after 12 weeks',
              see: 'He walked about 150 minutes a week. Blood pressure 131/84. Fasting glucose 101. HDL 41. Waist 102 cm. His weight barely changed.',
            },
            {
              do: 'Judge the program',
              ask: 'His weight barely moved. Did the program fail?',
              replies: ['Yes, weight is the only goal that counts', 'No, his risk markers improved even with little weight change', 'It is impossible to say anything'],
              right: 1,
              why: 'Blood pressure, glucose, HDL and waist all moved the right way. Activity improves risk markers even when the scale barely moves. That is a good result.',
            },
          ],
          record: 'In your own words: why is "your scale did not change" a poor reason to quit exercising?',
          after: 'The scale is one number. The body changes in many ways at once.',
        },
      },
      {
        solve: {
          title: 'MET-minutes in a week',
          prompt: 'A client walks briskly, at 4.0 METs, for 30 minutes on 5 days in a week. How many MET-minutes is that for the week?',
          answer: 600,
          tolerance: 1,
          unit: 'MET-min',
          hints: [
            'MET-minutes = METs × minutes. One day first: 4.0 × 30.',
            'One day is 120 MET-minutes. Multiply by 5 days.',
          ],
          solution: 'One day: 4.0 METs × 30 min = 120 MET-minutes. Five days: 120 × 5 = 600 MET-minutes, inside the 500 to 1,000 range the guidelines point to.',
          after: '600 MET-minutes. A client who walks that much a week meets the basic guideline.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can activity lower the risk of chronic disease even if it does not change body weight?',
          look: ['insulin', 'blood pressure', 'blood', 'glucose', 'arteries'],
          model: 'Activity helps muscles take up blood sugar, relaxes arteries, improves blood fats and lowers inflammation. Those changes lower risk on their own, with or without weight change.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Inactive means not meeting the guidelines. Sedentary means sitting for long stretches. A person can be both.',
      'Inactivity is tied to heart disease, stroke, type 2 diabetes, some cancers, bone loss, depression and dementia.',
      'The steepest risk drop comes from moving a little instead of not at all. Activity improves glucose, pressure, blood fats and bone.',
      'MET-minutes = METs × minutes. Guidelines point to about 500–1,000 a week. Moderate activity is 3.0–5.9 METs.',
    ],
    words: [
      { term: 'physical inactivity', means: 'not getting enough activity to meet the guidelines' },
      { term: 'sedentary behavior', means: 'sitting or lying for long stretches while awake' },
      { term: 'chronic disease', means: 'a long-lasting condition such as heart disease, type 2 diabetes or osteoporosis' },
      { term: 'MET', means: 'a unit of effort; 1 MET is the energy use at rest' },
      { term: 'MET-minute', means: 'METs of an activity multiplied by the minutes spent doing it' },
      { term: 'insulin sensitivity', means: 'how well the body\'s cells respond to insulin and take up sugar' },
    ],
    homework: {
      deed: 'Log one week of activity and sitting, in MET-minutes',
      how: 'For seven days, write each activity and its minutes, and your longest sit each day. Look up each activity\'s METs in the free Compendium of Physical Activities and multiply METs × minutes. Add up the week. Compare it to 500–1,000 MET-minutes. Then pick one change that would add 10 minutes or break up your longest sit.',
      link: 'https://pacompendium.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin302-2',
    title: 'Exercise for heart disease and diabetes',
    minutes: 14,
    goals: [
      'Describe safe exercise for a person with heart disease, including cardiac rehab',
      'Set a training heart rate below an angina threshold, and say when to use effort ratings',
      'Explain the blood sugar rules for exercise with diabetes',
    ],
    steps: [
      {
        say: 'Now the hard cases. Two conditions bring more people to a professional than any others: heart disease and diabetes. Exercise is part of the treatment of both.',
        board: {
          title: 'KIN 302 · Lesson 2: Heart disease and diabetes',
          lines: [
            'Heart disease: cardiac rehab and safe limits',
            'Medicines and warning signs',
            'Diabetes: blood sugar before, during, after',
            'Care of feet, eyes and kidneys',
          ],
        },
      },
      { say: 'Coronary artery disease means plaque has narrowed the arteries that feed the heart. A heart attack, a stent or bypass surgery is often what brings a person to rehab.' },
      {
        say: 'Cardiac rehabilitation is supervised exercise and education after a heart event. It lowers the chance of another event, and people feel better in daily life.',
        board: {
          title: 'Cardiac rehab',
          lines: [
            'Phase I: in the hospital, early walking',
            'Phase II: outpatient, ECG-monitored, about 12 weeks',
            'Phase III: a long-term program on your own',
            'Exercise, education, diet and stress, all in one',
          ],
        },
      },
      { say: 'A professional outside the clinic works from the doctor\'s orders. A person with heart disease starts with medical clearance and a doctor\'s limits.' },
      {
        say: 'One idea matters more than any other. With narrowed arteries, chest pain, angina, starts when the heart\'s demand passes the supply. That has a heart rate.',
        board: {
          title: 'Training below the angina threshold',
          lines: [
            'The ischemic threshold: the heart rate where symptoms begin',
            'Keep the training heart rate at least 10 beats below it',
            'Long warm-up and cool-down: 10 minutes or more',
            'Moderate effort: about 12–14 on the 6–20 scale',
          ],
        },
      },
      { say: 'Medicines change the picture. Beta-blockers hold the heart rate down, so a heart rate target misleads. Use the effort rating and the talk test instead.' },
      { say: 'People with angina may carry nitroglycerin. Know where it is, and know the plan. Warning signs mean stop at once: chest pain that does not ease with rest, faintness, odd breathlessness or a racing, skipping beat.' },
      {
        check: {
          ask: 'A man on a beta-blocker is told to train at a heart rate of 120, but at an easy walk his rate sits at 85. What is a better guide for effort?',
          replies: ['Push until the monitor reads 120', 'The effort rating and talk test', 'Ignore effort entirely'],
          right: 1,
          why: 'The medicine blunts his heart rate response. Chasing the number would push him too hard. A rating of 12 to 14 and the ability to talk are safer guides.',
        },
      },
      { say: 'Strength training is fine for most stable patients, at light to moderate loads. Breathe out on the effort, never hold the breath, and follow the surgeon on upper-body limits after surgery.' },
      {
        lab: {
          title: 'A cardiac patient on the frame',
          at: 1,
          intro: 'Come to the running frame. Dana will play a patient for us: 61, a stent last spring, on a beta-blocker, angina started at 128 beats last time.',
          steps: [
            {
              do: 'Start her at an easy walk',
              see: 'Dana walks at 2.5 mph. The monitor shows 96 beats a minute. She says her effort is a 11, "fairly light," and she talks easily.',
            },
            {
              do: 'Choose the guide for intensity',
              ask: 'Her medicine blunts the heart rate. What do you rely on beside the monitor?',
              replies: ['The effort rating and the talk test', 'Her age', 'How fast the belt is going'],
              right: 0,
              why: 'With a beta-blocker, heart rate runs low at any effort. The effort rating and the ability to talk show how hard she is working, whatever the monitor says.',
            },
            {
              do: 'Raise the speed a little',
              see: 'At 3.0 mph her rate is 118 and her effort is 13, "somewhat hard." She can still speak in short sentences. Then, as the card says, she reports tightness in her chest at 128.',
            },
            {
              do: 'Respond to the symptom',
              ask: 'She says her chest is tight. What do you do first?',
              replies: ['Slow the belt and keep going', 'Stop, sit her down and follow the emergency plan', 'Finish the stage so the data is complete'],
              right: 1,
              why: 'A symptom means stop. You do not push through chest tightness for the sake of data. She sits, you watch her, and you follow the plan, calling for help if it does not ease.',
            },
          ],
          record: 'In your own words: why is training 10 beats below the angina threshold safer than training right at it?',
          after: 'The threshold is a ceiling. A good program stays under it and builds slowly.',
        },
      },
      {
        solve: {
          title: 'A safe training heart rate',
          prompt: 'A patient\'s angina begins at 128 beats a minute. Training must stay at least 10 beats below that threshold. What is the highest training heart rate, in bpm?',
          answer: 118,
          tolerance: 0.5,
          unit: 'bpm',
          hints: [
            'The ceiling is the threshold minus the safety margin.',
            '128 − 10.',
          ],
          solution: '128 − 10 = 118 beats per minute. That is the highest heart rate the program should reach. His doctor may set it lower.',
          after: '118. The doctor\'s number always beats the formula.',
        },
      },
      {
        say: 'Diabetes. In type 1 the body makes no insulin. In type 2 the body resists it. Exercise helps both, because working muscle pulls in sugar without needing much insulin.',
        board: {
          title: 'Exercise and diabetes',
          lines: [
            'Muscle takes up glucose during activity',
            'Insulin works better for 24–72 hours after',
            'So spread activity out: no more than 2 days off in a row',
            '150 min a week aerobic, plus 2–3 days of resistance',
          ],
        },
      },
      { say: 'Prediabetes has its own proof. In the large Diabetes Prevention Program, exercise plus modest weight loss cut new diabetes by 58 percent over about three years.' },
      {
        say: 'The risk is low blood sugar, hypoglycemia. It is mainly a risk for people on insulin or certain pills. Below 70 mg/dL counts as low.',
        board: {
          title: 'Blood sugar and exercise',
          lines: [
            'Check glucose before. On insulin and under about 100 mg/dL:',
            '  eat 15–30 g of fast carbohydrate first',
            'Type 1 and above about 250: check for ketones',
            'Low (under 70): 15 g of carbs, recheck in 15 minutes',
            'It can drop hours later, even overnight',
          ],
        },
      },
      { say: 'These numbers come from ACSM and American Diabetes Association guidance. A person\'s own clinician sets their personal numbers. Always check with them.' },
      { say: 'Complications matter too. Nerve damage in the feet needs good shoes and a daily foot check. Serious eye disease needs limits on heavy straining. Kidney disease needs a doctor\'s plan.' },
      {
        check: {
          ask: 'Ana takes insulin and is about to ride 45 minutes. Her glucose reads 88 mg/dL. What is best?',
          replies: ['Ride now and eat afterward', 'Eat 15–30 g of fast carbohydrate first and recheck', 'Take more insulin'],
          right: 1,
          why: 'Under about 100 on insulin, exercise can push her sugar too low. A snack first, then a recheck, is the safe plan. More insulin would make a low worse.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do people with diabetes check their blood sugar before and after exercise?',
          look: ['low', 'blood sugar', 'insulin', 'hours', 'hypoglycemia'],
          model: 'Exercise lowers blood sugar, and for someone on insulin or some pills it can drop too far, during exercise or hours later. Checking tells them whether to eat first and how to adjust.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Heart disease needs clearance and a doctor\'s limits. Cardiac rehab is supervised exercise that lowers the chance of another event.',
      'Train at least 10 beats below the angina threshold. On a beta-blocker, use effort ratings and the talk test. Any symptom means stop.',
      'With diabetes, exercise helps for 24–72 hours, so spread it out: 150 minutes a week and 2–3 days of strength.',
      'Check glucose before. On insulin and under about 100, eat 15–30 g of carbs first. Low is under 70: 15 g of carbs and recheck in 15 minutes.',
    ],
    words: [
      { term: 'cardiac rehabilitation', means: 'a supervised program of exercise and education after a heart event' },
      { term: 'angina', means: 'chest pain or pressure when the heart does not get enough blood for its work' },
      { term: 'ischemic threshold', means: 'the heart rate at which a person\'s symptoms begin' },
      { term: 'beta-blocker', means: 'a medicine that holds the heart rate down' },
      { term: 'hypoglycemia', means: 'low blood sugar, below 70 mg/dL' },
      { term: 'type 2 diabetes', means: 'a condition in which the body resists insulin and blood sugar runs high' },
    ],
    homework: {
      deed: 'Walk 20 minutes and rate your effort with the 6–20 scale',
      how: 'Take a 20-minute walk with a friend. Every 5 minutes, say your effort on the 6-to-20 scale (11 fairly light, 13 somewhat hard, 15 hard) and whether you can talk. Note your heart rate if you have a watch. Write down how the ratings, your breathing and your pulse line up. Then explain to your friend, in a sentence, why a person on a beta-blocker would use the ratings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin302-3',
    title: 'Special groups: youth, older adults, pregnancy',
    minutes: 13,
    goals: [
      'State the U.S. activity guidelines for children, older adults and pregnancy',
      'Adapt activity to a group\'s needs and limits',
      'Name the signs that stop exercise in pregnancy',
    ],
    steps: [
      {
        say: 'The principles stay the same for every group. What changes is the dose, the safety rules and how the activity is offered. Let us go group by group.',
        board: {
          title: 'KIN 302 · Lesson 3: Special groups',
          lines: [
            'Children and teens',
            'Older adults',
            'Pregnancy and the first months after',
            'The same screen, a different plan',
          ],
        },
      },
      {
        say: 'Children first. For ages 6 to 17, the U.S. guidelines say 60 minutes a day of moderate to vigorous activity, mostly aerobic.',
        board: {
          title: 'Youth, ages 6–17 (U.S.)',
          lines: [
            '60 minutes a day moderate to vigorous activity',
            'Mostly aerobic; vigorous on at least 3 days',
            'Muscle-strengthening on at least 3 days',
            'Bone-strengthening (jumping, running) on at least 3 days',
          ],
        },
      },
      { say: 'Preschoolers, ages 3 to 5, are asked to be active throughout the day, in play. The World Health Organization suggests at least three hours of movement.' },
      { say: 'Children are not small adults. They move in short bursts and learn through play. Variety, games and skill-building keep them going better than workouts do.' },
      { say: 'Does lifting weights stunt a child\'s growth? No. Supervised, well-taught strength work with good technique is safe, and the old warning is a myth.' },
      { say: 'The childhood and teen years are when most peak bone mass is built. Jumping and running load bones, and the bone laid down then lasts for life.' },
      {
        check: {
          ask: 'A parent worries that a 13-year-old\'s weight training will stunt growth. What is the best answer?',
          replies: ['They are right; wait until 18', 'It is safe when well supervised, with good technique and sensible loads', 'Only machines are allowed'],
          right: 1,
          why: 'Pediatric groups say youth strength training is safe with proper instruction and supervision. Good technique matters more than a minimum age.',
        },
      },
      {
        say: 'Older adults, 65 and up, have their own guideline. It adds balance work, because falls are the danger.',
        board: {
          title: 'Adults 65 and over (U.S.)',
          lines: [
            '150–300 min a week moderate aerobic activity',
            'Muscle-strengthening on 2 or more days',
            'Balance training on 3 or more days (a multicomponent plan)',
            'Effort set to current fitness; as active as abilities allow',
          ],
        },
      },
      { say: 'Muscle and bone both thin with age. Resistance training and impact activity push back. A client with osteoporosis needs a clinician\'s guidance on twisting and heavy forward bends.' },
      { say: 'The rule for older beginners is start low and go slow. A chair-based program is fine. Rise slowly, add time before intensity, and ask about dizziness and joint pain.' },
      {
        say: 'Pregnancy. For healthy pregnant women, the guideline is at least 150 minutes a week of moderate activity. Those who already ran can often keep going, with their clinician\'s okay.',
        board: {
          title: 'Pregnancy',
          lines: [
            '150 min a week moderate activity, spread out',
            'Talk test as the guide to effort; not a fixed heart rate',
            'Avoid: contact sports, fall risks, scuba, overheating',
            'Avoid long stretches flat on your back late in pregnancy',
          ],
        },
      },
      {
        say: 'Know the stop signs, and teach them. These mean stop exercise and call a clinician.',
        board: {
          title: 'Stop and call (ACOG)',
          lines: [
            'Vaginal bleeding or fluid leaking',
            'Regular painful contractions',
            'Dizziness, headache, chest pain, breathless before effort',
            'Calf pain or swelling; muscle weakness affecting balance',
          ],
        },
      },
      { say: 'Activity in pregnancy lowers the risk of gestational diabetes and helps with back pain, mood and sleep. After the birth, return gradually and ask the clinician when.' },
      {
        check: {
          ask: 'At 30 weeks, a client feels a steady fluid leak while walking. What now?',
          replies: ['Slow down and keep walking', 'Stop and call her clinician', 'Drink water and finish the walk'],
          right: 1,
          why: 'Fluid leaking is on the list of stop-and-call signs. She stops exercising and contacts her clinician. Do not guess whether it is serious.',
        },
      },
      {
        lab: {
          title: 'Three client cards',
          at: 0,
          intro: 'Come to the demonstration table. Three client cards are laid out, one from each group we met today. Let us pick the best plan for each.',
          steps: [
            {
              do: 'Read Leo\'s card',
              see: 'Leo is 9, loves soccer, and is quick to get bored with workouts. His doctor says he is healthy. His school gives him recess and no gym this semester.',
            },
            {
              do: 'Pick a plan for Leo',
              ask: 'Which plan fits Leo best?',
              replies: ['A treadmill routine, 3 days a week', 'Games and play he enjoys, adding up to an hour a day, with jumping and climbing', 'No exercise until he is 12'],
              right: 1,
              why: 'Children need an hour a day, and they sustain it through play. Jumping and climbing add bone and muscle work. A treadmill routine will not hold his interest.',
            },
            {
              do: 'Read Joan\'s card',
              see: 'Joan is 72 and healthy, and she is stiff and a bit unsteady. She wants to start moving. She does not lift weights or do balance work now.',
            },
            {
              do: 'Pick a plan for Joan',
              ask: 'What is the best starting plan for Joan?',
              replies: ['Brisk walks only', 'Gradual walking, strength work 2 days a week, and balance practice on 3 days', 'A heavy lifting program from day one'],
              right: 1,
              why: 'The guideline for 65 and over is aerobic activity, strength on 2 days and balance work on 3. She starts low, with chair support if needed, and builds slowly.',
            },
            {
              do: 'Read Nia\'s card',
              see: 'Nia is 28 weeks pregnant, healthy and used to jogging. She wants to keep running and asks how hard to push. Her clinician has no concerns.',
            },
            {
              do: 'Pick advice for Nia',
              ask: 'How should she gauge her effort?',
              replies: ['Push until her heart rate reaches 180', 'Use the talk test: she should be able to hold a conversation', 'Stop all exercise now'],
              right: 1,
              why: 'In pregnancy the talk test is the usual guide: she should be able to speak in sentences. A runner who is healthy and cleared can often continue, and she should know the stop signs.',
            },
          ],
          record: 'In your own words: pick one of the three clients and say one thing you would explain to them in plain words.',
          after: 'Three people, three plans. The principles are the same; the dose and the safety rules change.',
        },
      },
      {
        solve: {
          title: 'A child\'s week against the guideline',
          prompt: 'A 10-year-old gets 40 minutes of moderate to vigorous activity on each of 5 school days and 90 minutes on each of 2 weekend days. The goal is 60 minutes a day. How many minutes short is the week?',
          answer: 40,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            'The goal for the week is 60 × 7 minutes.',
            'Goal: 420. His total: 5 × 40 + 2 × 90 = 380. Subtract.',
          ],
          solution: 'Goal: 60 × 7 = 420 minutes. His total: 5 × 40 = 200, plus 2 × 90 = 180, so 380 minutes. 420 − 380 = 40 minutes short for the week. An extra 8 minutes on each school day closes it.',
          after: 'Only 40 minutes short. A few extra minutes of active play each day closes the gap.',
        },
      },
      {
        note: {
          prompt: 'Pick one person you know in a special group (a child, an older adult or someone expecting). Write one change that would help them be more active.',
          example: 'My grandfather is 78. A short walk after lunch and chair stands during the news...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Youth 6–17: 60 minutes a day of moderate to vigorous activity, with vigorous, muscle and bone work on at least 3 days. Supervised strength training is safe.',
      'Adults 65 and over: 150–300 minutes of moderate activity, strength on 2 or more days, and balance work on 3 or more days.',
      'Pregnancy: about 150 minutes a week of moderate activity, guided by the talk test, with sports and heat to avoid.',
      'In pregnancy, stop and call for bleeding, fluid leaking, regular contractions, dizziness, chest pain or calf swelling.',
    ],
    words: [
      { term: 'muscle-strengthening', means: 'activity that makes muscles work against resistance, such as lifting or push-ups' },
      { term: 'bone-strengthening', means: 'impact activity, such as jumping or running, that loads the bones' },
      { term: 'multicomponent activity', means: 'a plan that combines aerobic, strength and balance work' },
      { term: 'sarcopenia', means: 'the loss of muscle mass and strength with age' },
      { term: 'osteoporosis', means: 'a condition in which the bones become thin and break easily' },
      { term: 'gestational diabetes', means: 'high blood sugar that begins during pregnancy' },
    ],
    homework: {
      deed: 'Plan a week of activity for one real person in a special group',
      how: 'Choose a child, an older adult or someone expecting, ideally someone you know. Using the guidelines from this lesson, write a seven-day plan: what, how long and what intensity. Add the safety rules that apply and one fun or social element. If you can, show the plan to the person and ask what they would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin302-4',
    title: 'Changing behavior: from advice to habit',
    minutes: 13,
    goals: [
      'Place a person in a stage of change and match your help to it',
      'Use open questions, affirmations, reflections and summaries',
      'Help a client write a specific plan and ramp it up',
    ],
    steps: [
      {
        say: 'Here is the hardest lesson of the course. You can know the right exercise plan exactly, and the client may still not do it. This is about what comes next.',
        board: {
          title: 'KIN 302 · Lesson 4: From advice to habit',
          lines: [
            'Why knowing is not doing',
            'Stages of change',
            'Motivational interviewing: OARS',
            'Plans, ramps and habits',
          ],
        },
      },
      { say: 'Most people know exercise is good for them. Only about one in four U.S. adults meets both the aerobic and the muscle-strengthening guideline. Advice alone does little.' },
      {
        say: 'James Prochaska described stages people pass through when they change a behavior. Each stage needs a different kind of help.',
        board: {
          title: 'Stages of change',
          lines: [
            'Precontemplation: not thinking about it',
            'Contemplation: thinking, not yet ready',
            'Preparation: planning to start soon',
            'Action: doing it, under six months',
            'Maintenance: sustained six months or more',
          ],
        },
      },
      { say: 'Match the help. With someone not yet thinking, share information and listen. With someone unsure, weigh pros and cons. With someone ready, make a small plan.' },
      {
        check: {
          ask: 'A client says, "I know I should exercise, I keep thinking about it, maybe next month. I have not done anything yet." Which stage?',
          replies: ['Precontemplation', 'Contemplation', 'Action', 'Maintenance'],
          right: 1,
          why: 'She is thinking about it and has not committed to a date or begun. That is contemplation. Help her weigh pros and cons and imagine a first small step.',
        },
      },
      { say: 'Two ideas explain a lot. Self-efficacy, from Albert Bandura, is belief that you can do it. Small wins, seeing others succeed and encouragement build it.' },
      { say: 'Self-determination theory says people stick to things that give them choice, a sense of competence and connection to others. Take away the choice and motivation drops.' },
      {
        say: 'Motivational interviewing is a style for these conversations. You guide, you do not push. The client says why they would change. Its tools spell OARS.',
        board: {
          title: 'Motivational interviewing: OARS',
          lines: [
            'Open questions: "What would a good week look like?"',
            'Affirmations: notice strengths and effort',
            'Reflections: say back what you heard',
            'Summaries: gather the pieces and move on',
          ],
        },
      },
      { say: 'The trap is the urge to fix. If a client says "I have no time," a lecture makes them defend the excuse. A reflection opens the door instead.' },
      {
        lab: {
          title: 'A talk with Dana, the client',
          at: 1,
          intro: 'Come over to the running frame. Dana will play a client for us. Listen for what she says and choose how to respond, using OARS.',
          steps: [
            {
              do: 'Hear her opening line',
              see: 'Dana steps off the belt and sighs. "I know I should exercise more. I just do not have time. Work is crazy, and I am wiped out by the evening."',
            },
            {
              do: 'Choose your first response',
              ask: 'Which reply best fits motivational interviewing?',
              replies: ['"You will find the time if you really want it."', '"Your days are packed, and you would still like to be more active. What might fit?"', '"Everyone is busy. Here is a plan."'],
              right: 1,
              why: 'It reflects what she said and asks an open question, so she does the thinking. The first blames her and the third hands her a plan she did not choose.',
            },
            {
              do: 'Hear her next line',
              see: 'Dana pauses. "Maybe ten minutes at lunch? I could walk around the block. I have not tried that."',
            },
            {
              do: 'Choose your next move',
              ask: 'What is the best next step?',
              replies: ['Tell her ten minutes is not enough', 'Affirm the idea and ask which days and what would get in the way', 'Move straight on to a heart rate plan'],
              right: 1,
              why: 'Ten minutes is a real start. Affirm it, and make it specific: which days, where, what could block it. The plan stays hers.',
            },
          ],
          record: 'In your own words: write one reflection you could use when a client says they are too tired.',
          after: 'You did not argue and you did not hand over a plan. She is closer to a plan she will keep.',
        },
      },
      {
        say: 'Now the plan itself. Make it specific: what, when, where. Add an if-then, called an implementation intention.',
        board: {
          title: 'A plan that sticks',
          lines: [
            'Vague: "I will exercise more"',
            'Specific: "Walk 10 minutes at lunch Mon, Wed, Fri"',
            'If-then: "If it rains, then I walk the hallway"',
            'Start small enough that you will not skip it',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best example of an if-then plan?',
          replies: ['I will try to move more this month', 'If I get home from work, then I change into my walking shoes before sitting down', 'I should really exercise'],
          right: 1,
          why: 'An if-then plan ties a clear cue to a clear action. The other two are wishes with no cue. A cue you meet every day does the remembering for you.',
        },
      },
      { say: 'A habit takes longer than people think. In one well-known study the middle person took about 66 days to make a new action automatic, and the range ran from 18 to 254 days.' },
      { say: 'And that same study found that missing a day here and there did not wreck the habit. The lesson for a client: a slip is normal. Get back to it the next day.' },
      {
        say: 'In clinics, a quick screen is the Exercise Vital Sign: two questions. How many days a week do you do moderate to hard exercise, and for how many minutes?',
        board: {
          title: 'Exercise Vital Sign',
          lines: [
            'Q1: days a week of moderate to strenuous exercise?',
            'Q2: on those days, how many minutes?',
            'Minutes a week = days × minutes',
            'Compare to 150 minutes, and follow up',
          ],
        },
      },
      {
        solve: {
          title: 'Ramp up to the guideline',
          prompt: 'A client now gets 60 minutes of moderate activity a week. She agrees to add 15 minutes every week. In how many weeks will she reach 150 minutes a week?',
          answer: 6,
          tolerance: 0.05,
          unit: 'weeks',
          hints: [
            'How many more minutes does she need? 150 − 60.',
            'She needs 90 more. At 15 a week: 90 ÷ 15.',
          ],
          solution: '150 − 60 = 90 more minutes a week are needed. At 15 more each week, 90 ÷ 15 = 6 weeks. A gradual ramp is safer, and each week brings a win.',
          after: 'Six weeks, with a small win each week. That is how a plan feels doable.',
        },
      },
      {
        note: {
          prompt: 'Write one reflection and one open question you could use with a client who says "I have tried before and it never lasts."',
          example: 'Reflection: "You have tried a few times, and you want it to stick this time." Question: "What worked best before?"',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Knowing is not doing. Match your help to the stage of change: precontemplation, contemplation, preparation, action, maintenance.',
      'Self-efficacy grows from small wins. People stick to what gives them choice, competence and connection.',
      'Motivational interviewing uses OARS: open questions, affirmations, reflections and summaries. Guide, do not push.',
      'Make plans specific with an if-then cue. Ramp up slowly. A habit takes weeks, and a missed day is normal.',
    ],
    words: [
      { term: 'stages of change', means: 'the steps people pass through when changing a behavior, from not thinking about it to maintaining it' },
      { term: 'self-efficacy', means: 'belief in your own ability to do something' },
      { term: 'motivational interviewing', means: 'a guiding style of conversation that draws out a person\'s own reasons for change' },
      { term: 'reflection', means: 'saying back in your own words what you heard' },
      { term: 'implementation intention', means: 'an if-then plan that links a cue to an action' },
      { term: 'Exercise Vital Sign', means: 'two quick questions about days and minutes of exercise per week' },
    ],
    homework: {
      deed: 'Have a 10-minute OARS conversation with a friend about a habit',
      how: 'Ask a willing friend about a habit they would like to build, such as walking or sleeping better. Use open questions, reflect what you hear at least three times and affirm one strength. Do not give advice unless they ask. At the end, summarize and ask what one small step they would try. Then write down what you reflected and what surprised you.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A man runs 45 minutes every morning, then sits at a desk for 10 hours. Which description fits best?',
    replies: ['Inactive, since he sits', 'Sedentary, not active', 'Neither inactive nor sedentary', 'Active, but with a lot of sedentary time'],
    right: 3,
    why: 'He meets the activity guideline, so he is not inactive. But long sitting is a separate risk. A person can be both active and sedentary.',
  },
  {
    ask: 'A client does a 5.0 MET activity for 40 minutes on 3 days a week. How many MET-minutes is that, and does it reach the 500–1,000 range?',
    replies: ['600 MET-minutes, inside the range', '200 MET-minutes, below it', '1,200 MET-minutes, above it', '120 MET-minutes, below it'],
    right: 0,
    why: '5.0 × 40 = 200 per day, and 200 × 3 = 600 MET-minutes. That sits inside the 500 to 1,000 range.',
  },
  {
    ask: 'Using kcal per minute = METs × 3.5 × kg ÷ 200, how many kcal does an 80 kg person use in 30 minutes at 5 METs?',
    replies: ['120 kcal', '420 kcal', '210 kcal', '70 kcal'],
    right: 2,
    why: '5 × 3.5 × 80 ÷ 200 = 7 kcal per minute. Over 30 minutes that is 210 kcal.',
  },
  {
    ask: 'A patient\'s angina starts at 140 beats per minute. What is the highest training heart rate that keeps the usual safety margin?',
    replies: ['140 bpm', '130 bpm', '110 bpm', '150 bpm'],
    right: 1,
    why: 'The usual margin is at least 10 beats below the threshold: 140 − 10 = 130 bpm. The doctor may set it lower.',
  },
  {
    ask: 'A man on a beta-blocker needs a guide to exercise intensity. Which is the best choice?',
    replies: ['His heart rate on a watch', 'His age', 'The effort rating and the talk test', 'The speed of the belt'],
    right: 2,
    why: 'A beta-blocker holds the heart rate down at any effort, so heart rate misleads. The effort rating and the ability to talk show the real effort.',
  },
  {
    ask: 'A person using insulin has a pre-exercise glucose of 85 mg/dL before a long bike ride. What is the usual advice?',
    replies: ['Eat 15–30 g of fast carbohydrate first and recheck', 'Ride at once', 'Take extra insulin', 'Skip all food and water'],
    right: 0,
    why: 'Under about 100 mg/dL on insulin, exercise can push glucose too low. A fast carbohydrate and a recheck is the standard plan, though the clinician sets personal numbers.',
  },
  {
    ask: 'Which pattern matches the U.S. guideline for children ages 6 to 17?',
    replies: ['20 minutes, 3 days a week', '150 minutes once a week', '60 minutes a day of moderate to vigorous activity', 'Only sports practice'],
    right: 2,
    why: 'Children and teens are asked for 60 minutes a day of moderate to vigorous activity, mostly aerobic, with vigorous, muscle and bone work on at least 3 days.',
  },
  {
    ask: 'Besides aerobic and strength work, what does the U.S. guideline add for adults 65 and over?',
    replies: ['No impact activity', 'Balance training on three or more days a week', 'Only light activity', 'Daily maximal tests'],
    right: 1,
    why: 'Falls are the main danger in later life, so older adults are asked for multicomponent activity that includes balance training on 3 or more days.',
  },
  {
    ask: 'A pregnant client feels dizzy, then notices calf swelling on one side. What is the right response?',
    replies: ['Walk it off', 'Switch to lifting', 'Take a hot bath', 'Stop exercise and call her clinician'],
    right: 3,
    why: 'Dizziness and calf pain or swelling are on the list of stop-and-call signs. She stops and contacts her clinician.',
  },
  {
    ask: 'Which is the best example of an if-then plan for walking?',
    replies: ['I will try harder', 'I should walk more', 'Maybe this week', 'If I finish dinner, then I walk the block before sitting down'],
    right: 3,
    why: 'An if-then plan links a clear cue to a clear action, so the habit does not rely on memory or willpower. The others are wishes with no cue.',
  },
];
