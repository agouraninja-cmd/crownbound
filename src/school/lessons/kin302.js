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
      { say: 'The conditions most linked to it: heart disease, stroke, type 2 diabetes, high blood pressure, some cancers, bone loss, depression and dementia.' },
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
      { say: 'Eight weeks of training brought it back. Thirty years on, a follow-up found those three weeks had cost them more than three decades of aging.' },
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
      { say: 'Moderate activity at about 4 METs for 150 minutes a week makes 600 MET-minutes, inside that 500 to 1,000 range. That is where the guideline starts.' },
      { say: 'METs also give calories. For a 70 kg person at 4 METs, the formula gives 4 × 3.5 × 70 ÷ 200 = 4.9 kcal a minute, or about 147 in a half hour.' },
      {
        check: {
          ask: 'A task costs 4.5 METs. In which intensity group does it fall?',
          replies: ['Light', 'Moderate', 'Vigorous'],
          right: 1,
          why: 'Moderate is 3.0 to 5.9 METs. Vigorous begins at 6. A brisk walk and easy cycling land here.',
        },
      },
      { say: 'Sitting matters on its own. Even active people do better when they break up long sits. A short walk every half hour helps blood sugar after meals.' },
      {
        lab: {
          title: 'Reading a client\'s before-and-after sheet',
          at: 0,
          intro: 'Come to the demonstration table. Two lab sheets for a made-up client, Ray, before and after twelve weeks of walking. The changes are typical.',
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
        say: 'Now the hard cases. Heart disease and diabetes are among the most common conditions you will meet, and exercise is part of treating both.',
        board: {
          title: 'KIN 302 · Lesson 2: Heart disease and diabetes',
          lines: [
            'Heart disease: cardiac rehab and safe limits',
            'Medicines and warning signs',
            'Diabetes: blood sugar before, during, after',
            'Care of feet and eyes',
          ],
        },
      },
      { say: 'Coronary artery disease means plaque has narrowed the arteries that feed the heart. A heart attack, stent or bypass often leads a person to rehab.' },
      {
        say: 'Cardiac rehabilitation is supervised exercise and education after a heart event. It lowers the chance of another event, and people feel better.',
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
        say: 'One idea matters most. With narrowed arteries, chest pain, angina, starts when the heart\'s demand passes its supply. That happens at a heart rate.',
        board: {
          title: 'Training below the angina threshold',
          lines: [
            'Ischemic threshold: heart rate where ischemia or angina begins',
            'Keep the training heart rate at least 10 beats below it',
            'Long warm-up and cool-down: 10 minutes or more',
            'Moderate effort: about 12–14 on the 6–20 scale',
          ],
        },
      },
      { say: 'Medicines change the picture. Beta-blockers hold the heart rate down, so a heart rate target misleads. Use the effort rating and talk test instead.' },
      { say: 'Some people with angina carry nitroglycerin. Know where it is, and know the plan.' },
      {
        check: {
          ask: 'A man on a beta-blocker is told to train at a heart rate of 120, but at an easy walk his rate sits at 85. What is a better guide for effort?',
          replies: ['Push until the monitor reads 120', 'The effort rating and talk test', 'Ignore effort entirely'],
          right: 1,
          why: 'The medicine blunts his heart rate response. Chasing the number would push him too hard. A rating of 12 to 14 and the ability to talk are safer guides.',
        },
      },
      { say: 'Light to moderate strength work suits most stable patients. Breathe out on the effort, never hold your breath, and follow the surgeon\'s limits.' },
      {
        lab: {
          title: 'A cardiac patient on the frame',
          at: 1,
          intro: 'Come to the running frame. Dana will play a patient for us: 61, a stent last spring, on a beta-blocker, angina started at 128 beats last time.',
          steps: [
            {
              do: 'Start her at an easy walk',
              see: 'Dana walks at 2.5 mph. The monitor shows 96 beats a minute. She says her effort is an 11, "fairly light," and she talks easily.',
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
              see: 'At 3.0 mph her rate is 118, your ceiling, and her effort is 13, "somewhat hard." Then she says her chest feels tight, like last time. The monitor reads 121.',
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
          after: 'The threshold is a ceiling, and symptoms outrank any number on the monitor. A good program stays under both and builds slowly.',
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
          solution: '128 − 10 = 118 beats per minute. That is the highest heart rate the program should reach. The doctor may set it lower.',
          after: '118. The doctor\'s number always beats the formula.',
        },
      },
      {
        say: 'Diabetes. In type 1 the body makes little or no insulin; in type 2 it resists it. Exercise helps both, since working muscle pulls in sugar.',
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
      { say: 'Prediabetes has its own proof. In the big Diabetes Prevention Program, exercise plus modest weight loss cut new diabetes 58 percent in about 3 years.' },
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
      { say: 'Complications matter. Nerve damage in the feet needs good shoes and a daily foot check. Serious eye disease limits heavy straining.' },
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
      { term: 'ischemic threshold', means: 'the heart rate at which the heart muscle runs short of blood, seen as ECG changes or angina' },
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
      { say: 'Preschoolers should be active through the day, in play. The WHO suggests at least three hours of movement a day for ages 3 and 4.' },
      { say: 'Children are not small adults. They move in short bursts and learn through play. Games and variety keep them going better than workouts do.' },
      { say: 'Does lifting weights stunt a child\'s growth? No. Supervised, well-taught strength work with good technique is safe, and the old warning is a myth.' },
      { say: 'Childhood and the teen years build most of peak bone mass. Jumping and running load bones, and a higher peak leaves more in reserve for later life.' },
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
          title: 'Adults 65 and over (U.S. and WHO)',
          lines: [
            '150–300 min a week moderate aerobic activity',
            'Muscle-strengthening on 2 or more days',
            'Balance training, 3+ days a week per WHO (multicomponent)',
            'Effort set to current fitness; as active as abilities allow',
          ],
        },
      },
      { say: 'Muscle thins with age (sarcopenia), and so does bone. Strength and impact work push back. With osteoporosis, ask about twisting and forward bends.' },
      { say: 'For older beginners: start low and go slow. A chair-based program is fine. Add time before intensity, and ask about dizziness and joint pain.' },
      {
        say: 'Pregnancy. For healthy pregnant women the guideline is 150 minutes a week of moderate activity. A regular runner can often continue, if cleared.',
        board: {
          title: 'Pregnancy',
          lines: [
            '150 min a week moderate activity, spread out',
            'Talk test as the guide to effort; not a fixed heart rate',
            'Avoid: contact sports, fall risks, scuba, overheating',
            'Avoid long stretches flat on your back after about 20 weeks',
          ],
        },
      },
      {
        say: 'Know the stop signs, and teach them. These mean stop exercise and call a clinician.',
        board: {
          title: 'Stop and call (ACOG)',
          lines: [
            'Vaginal bleeding or fluid leaking',
            'Regular painful contractions or belly pain',
            'Dizziness, headache, chest pain, breathless before effort',
            'Calf pain or swelling; muscle weakness affecting balance',
          ],
        },
      },
      { say: 'Activity in pregnancy lowers gestational diabetes risk and helps with back pain, mood and sleep. After birth, return gradually, as advised.' },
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
              why: 'Guidelines for 65 and over combine aerobic activity, strength on 2 days and balance work (WHO says 3 or more days). She starts low, with chair support if needed.',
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
          solution: 'Goal: 60 × 7 = 420 minutes. His total: 5 × 40 = 200, plus 2 × 90 = 180, so 380 minutes. 420 − 380 = 40 minutes short for the week. Spread over the school days that is 8 more minutes each, but the goal is per day, so each school day really needs 20 more.',
          after: 'Only 40 short in total, but each school day is 20 short. Add active play to the school days.',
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
      'Youth 6–17: 60 minutes a day, moderate to vigorous, with vigorous, muscle and bone work on 3+ days. Supervised strength training is safe.',
      'Adults 65 and over: 150–300 minutes of moderate activity, strength on 2 or more days, and balance work (WHO: 3 or more days).',
      'Pregnancy: about 150 minutes a week of moderate activity, guided by the talk test, with contact sports, fall risks and overheating to avoid.',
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
        say: 'Here is the hardest lesson of the course. You can know the perfect plan and the client may still not do it. This is about what comes next.',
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
      { say: 'Most people know exercise is good for them. Only about one in four U.S. adults meets both the aerobic and strength guidelines. Advice alone fails.' },
      {
        say: 'James Prochaska and Carlo DiClemente described stages people pass through when they change a behavior. Each stage needs a different kind of help.',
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
      { say: 'Match the help. If they are not thinking about it, share and listen. If unsure, weigh pros and cons. If ready, make a small plan.' },
      {
        check: {
          ask: 'A client says, "I know I should exercise, and I keep thinking about it, but I am not ready yet. I have not done anything." Which stage?',
          replies: ['Precontemplation', 'Contemplation', 'Action', 'Maintenance'],
          right: 1,
          why: 'She is thinking about it and has not committed to a date or begun. That is contemplation. Help her weigh pros and cons and imagine a first small step.',
        },
      },
      { say: 'Two ideas explain a lot. Self-efficacy, from Albert Bandura, is the belief you can do it. Small wins and encouragement build it.' },
      { say: 'Self-determination theory: people stick with what gives them choice, a sense of skill and connection to others. Remove choice and motivation drops.' },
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
      { say: 'A habit takes longer than people think. In one well-known study the median was about 66 days to make an action automatic, with a range of 18 to 254.' },
      { say: 'That study also found that missing a day here and there did not wreck the habit. A slip is normal. Get back to it the next day.' },
      {
        say: 'In clinics, a quick screen is the Exercise Vital Sign, two questions: how many days a week of moderate to hard exercise, and how many minutes?',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin302-5',
    title: 'Reading risk markers and screening forms',
    minutes: 13,
    goals: [
      'Place blood pressure, glucose, blood fats and waist readings in their categories',
      'Count the markers of metabolic syndrome',
      'Use a screening form to decide who starts and who sees a clinician first',
    ],
    steps: [
      {
        say: 'Unit one taught you why activity matters. Unit two is practice. Today you read the numbers a real client brings, until you can do it without a chart.',
        board: {
          title: 'KIN 302 · Lesson 5: Reading risk markers',
          lines: [
            'Blood pressure, glucose, blood fats, waist',
            'Putting the markers together',
            'Screening before anyone starts',
            'Your job: notice and refer, not diagnose',
          ],
        },
      },
      {
        say: 'Start with blood pressure. These are the U.S. adult categories. Normal is under 120 over 80. The ladder goes up from there.',
        board: {
          title: 'Blood pressure (adults, U.S.)',
          lines: [
            'Normal: under 120 and under 80',
            'Elevated: 120–129 and under 80',
            'Stage 1: 130–139 or 80–89',
            'Stage 2: 140 or more, or 90 or more',
            'Either number can set the stage',
          ],
        },
      },
      { say: 'Notice the word "or." A reading of 126 over 91 has a top number in the elevated range but a bottom number in stage 2. The higher category wins.' },
      {
        check: {
          ask: 'A client\'s pressure is 134 over 78. Which category is that?',
          replies: ['Elevated', 'Stage 1', 'Stage 2', 'Normal'],
          right: 1,
          why: 'A top number of 130 to 139 is stage 1, even with a normal bottom number. Either number is enough to set the category.',
        },
      },
      {
        say: 'Blood sugar has two common tests. Fasting glucose is a snapshot. The A1c shows the average over about three months, which is harder to fake.',
        board: {
          title: 'Blood sugar',
          lines: [
            'Fasting glucose: 100–125 mg/dL is prediabetes',
            'A1c: under 5.7% is normal',
            'A1c 5.7–6.4%: prediabetes',
            'A1c 6.5% or more: in the diabetes range',
            'A diagnosis needs a clinician',
          ],
        },
      },
      {
        say: 'Blood fats next. A low HDL is a risk marker, and high triglycerides are another. Activity tends to push both the right way.',
        board: {
          title: 'Blood fats and waist',
          lines: [
            'HDL low: under 40 mg/dL (men), under 50 (women)',
            'Triglycerides: under 150 mg/dL is normal',
            'LDL: a clinician sets the goal for each person',
            'Waist: over 102 cm men, 88 cm women adds risk',
          ],
        },
      },
      { say: 'Waist matters because fat deep in the belly carries more risk than fat on the hips. A tape measure at the level of the navel is cheap and good.' },
      {
        say: 'Markers travel in groups. When three of five turn up together, that is metabolic syndrome, a higher risk of heart disease and diabetes.',
        board: {
          title: 'Metabolic syndrome: 3 or more of 5',
          lines: [
            'Waist over 102 cm (men) or 88 cm (women)',
            'Triglycerides 150 mg/dL or more',
            'HDL under 40 (men) or 50 (women)',
            'Blood pressure 130/85 or more',
            'Fasting glucose 100 mg/dL or more',
          ],
        },
      },
      {
        check: {
          ask: 'A woman has a waist of 91 cm, triglycerides of 120, HDL of 46, blood pressure of 128/80 and fasting glucose of 104. How many markers does she meet?',
          replies: ['Two', 'Three', 'Four', 'Five'],
          right: 1,
          why: 'Waist over 88 counts, HDL under 50 counts, glucose of 100 or more counts. Triglycerides under 150 and a pressure under 130/85 do not. Three is the label.',
        },
      },
      {
        say: 'Before anyone starts, you screen. The PAR-Q+ is a short form of yes-or-no health questions. ACSM guidance asks three things.',
        board: {
          title: 'Screening before exercise',
          lines: [
            'Does the person already exercise regularly?',
            'Do they have known heart, lung, kidney or metabolic disease?',
            'Do they have signs or symptoms? (below)',
            'Any "yes" to disease or symptoms: clinician first',
          ],
        },
      },
      { say: 'Ask about symptoms: chest pain or pressure, unusual breathlessness, dizziness or fainting, ankle swelling.' },
      { say: 'Also ask about a racing or skipping heartbeat, and calf pain when walking. Any one of these means a clinician first.' },
      { say: 'Two mistakes to catch. First, one reading is not a verdict. Coffee, rushing or nerves raise it. Recheck after five quiet minutes seated.' },
      { say: 'Second mistake: playing doctor. Never tell a client they have a disease. Say the number is above the usual range and a clinician should look.' },
      {
        lab: {
          title: 'Screening Carla at the table',
          at: 0,
          intro: 'Come to the demonstration table. Carla, a made-up client, brought a form and recent results. Read them the way you would on a first visit.',
          steps: [
            {
              do: 'Read her screening form',
              see: 'Carla is 49. She does not exercise. She has no known disease. She answered yes to "Do you ever feel dizzy or faint when exercising?" and no to the rest.',
            },
            {
              do: 'Read her numbers',
              see: 'Blood pressure on two seated readings: 142/86 and 138/88. Fasting glucose 94. A1c 5.4%. Waist 84 cm. She is a woman.',
            },
            {
              do: 'Place her blood pressure',
              ask: 'Her two readings average about 140 over 87. Which category?',
              replies: ['Elevated', 'Stage 1', 'Stage 2'],
              right: 2,
              why: 'A top number of 140 or more is stage 2. Two readings on different attempts make a pattern, though only a clinician can diagnose.',
            },
            {
              do: 'Decide the next step',
              ask: 'What is the right next step?',
              replies: ['Start her on hard intervals today', 'Ask her to see her clinician before she starts', 'Tell her she has hypertension'],
              right: 1,
              why: 'She answered yes to dizziness with exercise, and her pressure sits in a range a clinician should look at. You refer. You do not diagnose, and you do not start hard work.',
            },
          ],
          record: 'In your own words: how would you phrase the referral so Carla leaves calm, not scared?',
          after: 'That was a real first visit. Notice, ask, refer, then train.',
        },
      },
      {
        solve: {
          title: 'Average the readings',
          prompt: 'Three seated systolic readings on one client: 142, 136 and 138. A clinic averages readings rather than trusting one. What is the average systolic, to one decimal place?',
          answer: 138.7,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: [
            'Add the three: 142 + 136 + 138.',
            'The sum is 416. Divide by 3.',
          ],
          solution: '142 + 136 + 138 = 416. 416 ÷ 3 = 138.67, about 138.7 mmHg. That sits in the stage 1 range (130 to 139).',
          after: 'Good. An average of several readings is steadier than any one.',
        },
      },
      {
        check: {
          ask: 'A new client checks no health conditions but reports chest pressure on stairs last week. What now?',
          replies: ['Start easy and watch for it', 'Refer to a clinician before exercise', 'Do a max test to see'],
          right: 1,
          why: 'Chest pressure with effort is a symptom that needs a clinician before any exercise program. A new symptom is a stop sign for you, not a coaching topic.',
        },
      },
      {
        note: {
          prompt: 'Write the sentence you would say to a client whose number is high, without diagnosing.',
          example: 'This number is above the usual range. I would like your clinician to look at it before we go further.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Blood pressure stages: 130–139 or 80–89 is stage 1; 140 or 90 and up is stage 2. Either number can set the stage.',
      'A1c under 5.7% is normal, 5.7–6.4% prediabetes, 6.5% or more the diabetes range. Fasting glucose of 100–125 is prediabetes.',
      'Metabolic syndrome is three or more of five markers: waist, triglycerides, HDL, pressure and glucose.',
      'Screen first. Disease or symptoms mean a clinician before exercise. You notice and refer. You never diagnose.',
    ],
    words: [
      { term: 'blood pressure', means: 'force of blood on artery walls, written top (systolic) over bottom (diastolic)' },
      { term: 'A1c', means: 'a blood test showing average blood sugar over about three months' },
      { term: 'HDL', means: 'the "good" cholesterol; a low level is a risk marker' },
      { term: 'metabolic syndrome', means: 'three or more of five markers: waist, triglycerides, HDL, pressure, glucose' },
      { term: 'PAR-Q+', means: 'a short yes-or-no health form used before starting exercise' },
      { term: 'referral', means: 'sending a client to a clinician for something outside your scope' },
    ],
    homework: {
      deed: 'Fill in your own PAR-Q+ and one risk-marker sheet',
      how: '1. Open the free PAR-Q+ online and answer it honestly for yourself. 2. Write your numbers from your last checkup if you have them (blood pressure, fasting glucose or A1c, cholesterol), or measure your waist with a tape at the navel. 3. Place each in its category from today\'s boards. 4. Write one line: what you would ask a clinician. If any PAR-Q+ answer is yes, see a clinician before you start the project in unit four.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin302-6',
    title: 'Weight, bones and mood: three worked cases',
    minutes: 13,
    goals: [
      'Estimate the energy an activity burns and judge it against a weight goal',
      'Choose activities that load bone',
      'Describe what activity does for depression, anxiety and sleep',
    ],
    steps: [
      {
        say: 'Three conditions people care about most are weight, bones and mood. Today you work a case for each, with numbers where numbers help.',
        board: {
          title: 'KIN 302 · Lesson 6: Weight, bones and mood',
          lines: [
            'Weight: energy burned vs a realistic goal',
            'Bones: which activities load them',
            'Mood and sleep: what activity does',
            'Mistakes to catch in each',
          ],
        },
      },
      {
        say: 'Weight follows energy balance over months, not one workout. Activity adds to the burn side, and it is better at keeping weight off.',
        board: {
          title: 'Activity and weight',
          lines: [
            'Under 150 min a week: little weight change',
            'Over 150 min: modest loss in many studies',
            'About 250 min or more: bigger loss in many studies',
            'Diet usually drives most of the loss',
            'Activity helps keep weight off',
          ],
        },
      },
      { say: 'You may have heard that 3,500 kcal equals a pound. It is a rough guide: bodies adapt, so it overstates loss over time.' },
      {
        say: 'Case one. Marcus weighs 90 kg and walks briskly at about 4.3 METs for 40 minutes. Use the formula from lesson one to find what that burns.',
        board: {
          title: 'Case 1: Marcus walks',
          lines: [
            'kcal per min = METs × 3.5 × kg ÷ 200',
            '4.3 × 3.5 × 90 ÷ 200 = 6.77 per min',
            '6.77 × 40 min = about 271 kcal',
            'Five walks a week: about 1,350 kcal',
          ],
        },
      },
      { say: 'That is real, and easy to undo. A café muffin and a sweet latte can pass 500 kcal.' },
      { say: 'That is why we talk about food too, and about health markers, not only the scale.' },
      {
        check: {
          ask: 'A client trains 8 weeks and the scale is flat, but waist is down 3 cm and resting pressure is lower. Best reading?',
          replies: ['The program failed', 'Risk markers improved, so it is working', 'He must be cheating on food'],
          right: 1,
          why: 'Waist and pressure are risk markers, and they improved. The scale blends fat, muscle and water. Judge by several measures, never one.',
        },
      },
      {
        say: 'Case two, bones. Bone responds to load. Impact and strength work send the signal. Swimming and cycling load it very little.',
        board: {
          title: 'What loads bone',
          lines: [
            'Loads bone: walking, jogging, stairs, hopping',
            'Loads bone: lifting, squats, step-ups',
            'Loads bone little: swimming, cycling',
            'Peak bone mass builds by about the late 20s',
          ],
        },
      },
      { say: 'Small, quick, varied loads work well. A few jumps with rests between can beat a long slow walk.' },
      { say: 'Jumping is for people with healthy bones and joints, never for someone with osteoporosis.' },
      {
        check: {
          ask: 'A client swims five days a week and worries about his bones. What do you add?',
          replies: ['More laps', 'Two days of strength work and some walking', 'Nothing, swimming covers it'],
          right: 1,
          why: 'Water supports the body, so swimming loads bone little. Strength work and weight-bearing walking add the load that bone responds to.',
        },
      },
      {
        say: 'Case three, mood. Regular activity lowers the risk of depression and anxiety, and helps mild to moderate depression alongside care.',
        board: {
          title: 'Activity, mood and sleep',
          lines: [
            'Lowers the risk of depression and anxiety over time',
            'Helps mild to moderate depression, with care',
            'One session can lift mood for a few hours',
            'Better sleep for many people',
            'Never a replacement for treatment when it is serious',
          ],
        },
      },
      { say: 'If a client talks about hopelessness or harming themselves, that is not a fitness problem. In the U.S., tell them to call or text 988.' },
      { say: 'For mood, pick what they enjoy. A walk with a friend or outdoors adds a bonus. Doing it regularly matters more than the exact type.' },
      { say: 'Three mistakes to catch. Judging only by the scale. Giving bone advice that is only swimming. Treating low mood as lack of willpower.' },
      {
        solve: {
          title: 'What a jog burns',
          prompt: 'A 75 kg client jogs at 6.0 METs for 45 minutes. Use kcal per minute = METs × 3.5 × kg ÷ 200. About how many kcal does the session burn?',
          answer: 354,
          tolerance: 3,
          unit: 'kcal',
          hints: [
            'Per minute first: 6.0 × 3.5 × 75 ÷ 200.',
            'That is 7.875 kcal a minute. Multiply by 45.',
          ],
          solution: '6.0 × 3.5 = 21. 21 × 75 = 1,575. 1,575 ÷ 200 = 7.875 kcal per minute. 7.875 × 45 = about 354 kcal.',
          after: 'About 354 kcal. It is a useful estimate, not a measurement.',
        },
      },
      {
        code: {
          title: 'Reply to a discouraged client',
          kind: 'write',
          prompt: 'A client writes: "The scale did not move, so this is pointless." Write a kind, honest reply of about 60 to 110 words that names two other things to track.',
          starter: 'The scale did not move so exercise is useless.',
          tests: [
            { name: '60 to 110 words', words: [60, 110] },
            { name: 'Speaks to the client as you', uses: '\\byou\\b', flags: 'i' },
            { name: 'Names two other markers', count: 'waist|blood pressure|sleep|mood|energy|strength|glucose|walk', min: 2, flags: 'i' },
            { name: 'No promise of a cure', lacks: '\\bcure[sd]?\\b|guarantee', flags: 'i' },
          ],
          hints: [
            'Begin with understanding: eight weeks of effort is not pointless.',
            'Name two measures that can change when the scale does not, such as waist, blood pressure, sleep or how far you can walk.',
          ],
          solution: 'Eight weeks of steady effort is not pointless, and I understand why the scale is frustrating. The scale blends fat, muscle and water, so it hides a lot. Let us look at other things you can track. Your waist, your resting blood pressure, your sleep and how far you can walk without stopping all respond to activity. If any of those moved, the plan is working for you. Next week we will measure them and decide what to adjust together.',
          after: 'Warm, honest and specific. That reply keeps a client coming back.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is swimming a good heart activity but a weak one for bone?',
          look: ['water', 'load', 'weight', 'bone', 'impact'],
          model: 'Water holds up the body, so bones take little load. Bone builds in response to impact and strength work. Swimming still trains the heart, so pair it with walking or lifting.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Weight follows energy balance over months. Activity helps keep weight off, and risk markers can improve while the scale does not.',
      'kcal per minute = METs × 3.5 × kg ÷ 200. It estimates; it does not measure.',
      'Bone builds with impact and strength work. Swimming and cycling load it little, so add walking or lifting.',
      'Activity lowers the risk of depression and anxiety and helps sleep. It does not replace care. In the U.S., 988 is for a crisis.',
    ],
    words: [
      { term: 'energy balance', means: 'calories eaten against calories burned over time' },
      { term: 'weight-bearing', means: 'activity done on your feet against gravity, which loads bone' },
      { term: 'peak bone mass', means: 'the most bone a person builds, reached by about the late 20s' },
      { term: 'osteoporosis', means: 'thin, fragile bone that breaks easily' },
      { term: 'risk marker', means: 'a measure such as waist or blood pressure that tracks disease risk' },
    ],
    homework: {
      deed: 'Estimate the kcal of three of your own activities',
      how: '1. Pick three activities you really did this week and their minutes. 2. Find each one\'s METs in the free Compendium of Physical Activities. 3. Use kcal per min = METs × 3.5 × your kg ÷ 200 and multiply by minutes. 4. Write the three results in a short table, then circle the one that also loads bone. Keep the page.',
      link: 'https://pacompendium.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin302-7',
    title: 'Writing a week of activity from a client case',
    minutes: 13,
    goals: [
      'Use FITT to turn a case into a plain weekly plan',
      'Choose a starting dose and a gradual progression',
      'Fit the plan to the client\'s limits and their day',
    ],
    steps: [
      {
        say: 'A plan is how you turn knowledge into action. Today you take one case and write the week, the way a fitness professional does after a clearance.',
        board: {
          title: 'KIN 302 · Lesson 7: A week from a case',
          lines: [
            'The FITT frame',
            'A case: Rosa',
            'Start where she is, add slowly',
            'Write it so she can follow it alone',
          ],
        },
      },
      {
        say: 'FITT stands for frequency, intensity, time and type. Add progression and you have what most programs are built on.',
        board: {
          title: 'FITT plus progression',
          lines: [
            'Frequency: how many days',
            'Intensity: how hard (talk test, effort 1–10)',
            'Time: how many minutes',
            'Type: what activity',
            'Progression: how it grows',
          ],
        },
      },
      {
        say: 'Meet Rosa, 58. She has type 2 diabetes managed with metformin, controlled blood pressure and knee arthritis. Her clinician cleared moderate exercise.',
        board: {
          title: 'Case: Rosa, 58',
          lines: [
            'Type 2 diabetes, metformin only',
            'Blood pressure controlled; knee arthritis',
            'Desk job; walks 20 min, 2 days a week',
            'Goals: more energy, lower A1c',
            'Cleared by her clinician for moderate exercise',
          ],
        },
      },
      { say: 'Start where she is. Rosa does 40 minutes a week. Jumping to 150 would be the classic mistake. People who start too big quit, or get hurt.' },
      { say: 'A common progression adds 5 to 10 minutes a session or one extra day every one to two weeks. Hold steady if a week felt hard. Progress is not a race.' },
      { say: 'Pick types her knee likes. Flat walking, a stationary bike or water exercise are usually friendly. Stop at pain past mild.' },
      { say: 'Add strength twice a week for the major muscle groups: sit-to-stands, a band row, a wall push-up. Strength helps blood sugar and protects the knees.' },
      { say: 'With diabetes, a short walk after a meal can blunt the sugar rise. Metformin alone rarely causes lows, but ask her clinician.' },
      {
        check: {
          ask: 'Rosa does 40 minutes a week. Which is the best week one?',
          replies: ['150 minutes of brisk walking', 'Four 15-minute easy walks and two short strength sessions', 'Only strength work, no walking at all'],
          right: 1,
          why: 'Four short walks make 60 minutes, a gentle step up from 40, and strength is added twice. A jump straight to 150 is too much too soon.',
        },
      },
      {
        say: 'Here is one way to write Rosa\'s week. Notice that every line says what, when and how hard.',
        board: {
          title: 'Rosa, week 1',
          lines: [
            'Mon, Wed, Fri, Sat: easy walk 15 min after lunch',
            'Tue, Thu: strength 15 min (sit-to-stand, band row)',
            'Easy walk means you can talk in full sentences',
            'Sun: rest. Warm up and cool down 3 min each',
            'Week 2: add 5 minutes to each walk',
          ],
        },
      },
      {
        check: {
          ask: 'In week 3 Rosa\'s knee pain goes from mild to sharp on stairs. What do you change?',
          replies: ['Push through, pain is normal', 'Hold the progression, switch to bike or water, tell her clinician if it persists', 'Add more walking'],
          right: 1,
          why: 'Sharp or rising pain is a signal. Hold the dose, change the type to something kinder, and loop in her clinician if it does not settle. Never push through.',
        },
      },
      { say: 'Mistakes to catch: too much too soon, no days or times, no plan for a bad day, and forgetting strength work.' },
      { say: 'A plan she cannot picture is a plan she will skip.' },
      { say: 'Write it for someone reading alone at the fridge. Short, plain, numbers where numbers help, and one line about what to do if she misses a day.' },
      {
        code: {
          title: 'Write Rosa\'s first week',
          kind: 'write',
          prompt: 'Write Rosa\'s plan for week one in 70 to 150 words. Name days, minutes, a strength activity and how she will know the effort is right.',
          starter: 'Walk more.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Names at least three days', count: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun', min: 3, flags: 'i' },
            { name: 'Gives minutes', uses: '\\d+\\s*(min|minutes)', flags: 'i' },
            { name: 'Includes strength work', uses: 'strength|sit-to-stand|band|squat|wall push', flags: 'i' },
            { name: 'Says how effort feels', uses: 'talk|effort|breath', flags: 'i' },
          ],
          hints: [
            'Use days and minutes: "Monday, Wednesday, Friday: walk 15 minutes".',
            'Add strength on two other days and a line such as "you should be able to talk in full sentences".',
          ],
          solution: 'Monday, Wednesday, Friday and Saturday: walk 15 minutes after lunch on flat ground. Easy effort means you can talk in full sentences. Tuesday and Thursday: 15 minutes of strength, with 8 sit-to-stands from a chair, 8 band rows and 8 wall push-ups, resting between sets. Sunday: rest. Warm up and cool down with 3 minutes of slow walking each time. If your knee pain climbs past mild, stop, rest, and call me. Next week we add 5 minutes to each walk.',
          after: 'That plan has days, minutes, an effort cue and a rule for pain. A client can follow it.',
        },
      },
      {
        solve: {
          title: 'How many weeks to 150?',
          prompt: 'A client does 40 minutes in week 1 and adds 15 minutes every week. In which week does she first reach 150 minutes or more?',
          answer: 9,
          hints: [
            'Week 1 is 40, week 2 is 55, week 3 is 70. Keep adding 15.',
            'Week 8 is 145, which is still under 150. Check week 9.',
          ],
          solution: 'The weeks run 40, 55, 70, 85, 100, 115, 130, 145, 160. Week 8 is 145, under 150. Week 9 is 160, the first at or above 150. A slower ramp is fine for a client who needs it.',
          after: 'Week 9. A steady ramp reaches the goal without a sudden jump.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we start from the client\'s current dose instead of the guideline?',
          look: ['current', 'quit', 'injury', 'gradual', 'habit'],
          model: 'Starting at the current dose lets the body adapt and builds confidence. A big jump often causes injury or soreness, and clients quit. Small wins build the habit.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'FITT plus progression: frequency, intensity, time, type, and how it grows.',
      'Start from the client\'s current dose and add 5 to 10 minutes or one day every one to two weeks.',
      'Fit the type to the limit: a bad knee points to bike, water or flat walking, plus strength twice a week.',
      'Write the plan with days, minutes, an effort cue and a rule for pain, so a client can follow it alone.',
    ],
    words: [
      { term: 'FITT', means: 'frequency, intensity, time and type: the parts of an exercise dose' },
      { term: 'progression', means: 'the planned, gradual increase in dose over weeks' },
      { term: 'talk test', means: 'a simple effort check: moderate means you can talk but not sing' },
      { term: 'clearance', means: 'a clinician\'s okay to begin or change exercise' },
      { term: 'warm-up', means: 'a few minutes of easy movement before harder work' },
    ],
    homework: {
      deed: 'Write a one-week plan for a made-up client on paper',
      how: '1. Invent a client with one limit (for example, tight lower back or a new walker). 2. Write the week with FITT: days, effort cue, minutes, type, plus strength on two days. 3. Add week-2 progression and one line for a missed day. 4. Read it aloud and mark anything unclear. This is practice on paper for a fictional person, never advice for a real patient. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin302-8',
    title: 'Checking a plan and knowing when to refer',
    minutes: 13,
    goals: [
      'Find the errors in a flawed plan with a checklist',
      'Name the red flags that mean stop and get help',
      'Say what is inside and outside your scope of practice',
    ],
    steps: [
      {
        say: 'The best professionals check their own work before a client ever sees it. Today you check a plan, learn the red flags and learn where your job ends.',
        board: {
          title: 'KIN 302 · Lesson 8: Check, then refer',
          lines: [
            'A five-point plan checklist',
            'A flawed plan to repair',
            'Red flags: stop and get help',
            'Scope of practice',
          ],
        },
      },
      {
        say: 'Use the same short checklist every time. It catches most errors before they hurt anyone.',
        board: {
          title: 'The plan checklist',
          lines: [
            '1. Dose fits where the client is now',
            '2. Safe for their conditions and medicines',
            '3. Clear: what, when, where, how hard',
            '4. Progression written down',
            '5. A plan B for a bad day',
          ],
        },
      },
      {
        say: 'Here is a flawed plan. Tom is 66, on blood pressure medicine, and has not exercised in years. His plan is hard, daily and heavy.',
        board: {
          title: 'A flawed plan: Tom, 66',
          lines: [
            'High blood pressure on medication; inactive for years',
            'Run 40 min hard, 5 days a week',
            'Heavy lifting 3 days, no warm-up',
            'Which checklist points fail?',
          ],
        },
      },
      {
        check: {
          ask: 'Which checklist point does Tom\'s plan fail most obviously?',
          replies: ['Point 1: the dose is far above where he is now', 'Point 4: no progression is written', 'Point 5: no plan B'],
          right: 0,
          why: 'Going from nothing to 200 hard minutes a week is the biggest error. Points 2, 4 and 5 fail too, but the dose is the one most likely to hurt him.',
        },
      },
      { say: 'Fixing it: start with 10 to 15 minutes of easy walking, three or four days a week, with a warm-up.' },
      { say: 'Ask his clinician about hard effort and heavy lifting, then add a progression and a plan B.' },
      { say: 'Check the arithmetic too. People often write plans that look big and fall short, or look safe and are not. Always recompute the weekly dose.' },
      {
        solve: {
          title: 'Does the plan reach 500?',
          prompt: 'A plan has five walks a week of 25 minutes at 3.3 METs. How many MET-minutes is that? Is it at least 500, the low end of the guideline range?',
          answer: 412.5,
          tolerance: 1,
          unit: 'MET-min',
          hints: [
            'MET-minutes = METs × minutes × days. One day: 3.3 × 25.',
            'One day is 82.5. Multiply by 5.',
          ],
          solution: '3.3 × 25 = 82.5 MET-min a day. 82.5 × 5 = 412.5 MET-min. That is under 500, so the plan is a good start but falls short of the guideline range. Add time or pace later.',
          after: '412.5. Good as a start, short of 500. Your check caught that.',
        },
      },
      {
        say: 'Red flags. If a client gets any of these during or after exercise, stop. Do not coach through it.',
        board: {
          title: 'Red flags: stop',
          lines: [
            'Chest pain, pressure or tightness',
            'Unusual shortness of breath',
            'Dizziness, fainting, confusion',
            'Racing or skipping heartbeat that does not settle',
            'Sudden severe headache or vision change',
          ],
        },
      },
      { say: 'Stop, sit them down and stay with them. If it does not ease within a few minutes, or it is severe, call emergency services.' },
      { say: 'In the U.S. that is 911. Do not drive them yourself, and do not leave them alone.' },
      {
        lab: {
          title: 'A red flag on the frame',
          at: 1,
          intro: 'Come to the running frame. Dana will play a client who has a symptom partway through. Practice the response, step by step.',
          steps: [
            {
              do: 'Watch her walk at an easy pace',
              see: 'Dana walks at 3 mph for six minutes. She is talking easily and says she feels fine.',
            },
            {
              do: 'Notice what she says next',
              see: 'At minute seven Dana says she feels lightheaded and her chest feels tight. She grips the rail.',
            },
            {
              do: 'Choose your first action',
              ask: 'What do you do first?',
              replies: ['Tell her to push through', 'Slow the belt, stop, and sit her down', 'Ask her to finish the workout'],
              right: 1,
              why: 'Chest tightness with lightheadedness is a red flag. You stop the exercise and sit her down, stay with her and watch her closely.',
            },
            {
              do: 'Decide the next step',
              ask: 'The tightness does not ease after five minutes of rest. What now?',
              replies: ['Call emergency services', 'Wait another hour', 'Send her home on foot'],
              right: 0,
              why: 'Chest symptoms that do not settle with rest call for emergency help. You do not diagnose it and you do not let her leave alone.',
            },
          ],
          record: 'In your own words: what are the first three things you do when a client reports chest tightness?',
          after: 'Slow, stop, sit, stay. Then call. That order never changes.',
        },
      },
      {
        say: 'Scope of practice is the edge of your job. A fitness professional can teach, design general plans within a clinician\'s limits and motivate.',
        board: {
          title: 'Scope of practice',
          lines: [
            'Inside: educate, plan within clearance, coach, track',
            'Outside: diagnose a condition',
            'Outside: change or advise on medicines',
            'Outside: treat an injury or prescribe a diet for a disease',
            'Refer to a clinician or dietitian',
          ],
        },
      },
      { say: 'How to refer well: say what you noticed, why it matters and who can help.' },
      { say: 'For example: "Your fasting sugars have run high. A doctor can check that. I will keep your plan gentle till then."' },
      {
        check: {
          ask: 'A client asks if he should lower his blood pressure pills now that he exercises. What do you say?',
          replies: ['Yes, try halving them', 'That is a question for your doctor, not me', 'No, never ask about it'],
          right: 1,
          why: 'Changing medicine is outside your scope. Exercise can change what a clinician prescribes, so tell the client to bring it up with them.',
        },
      },
      {
        check: {
          ask: 'A client says her ankles have swelled a lot this week and she feels breathless on the stairs. What is your plan?',
          replies: ['Reduce the weights and continue', 'Pause the program and refer her to a clinician', 'Add more cardio to help'],
          right: 1,
          why: 'Swelling and breathlessness are symptoms that need a clinician before she continues. Pause the training and refer her.',
        },
      },
      {
        note: {
          prompt: 'Write one referral sentence in your own words: what you noticed, why it matters, who can help.',
          example: 'I noticed you feel dizzy when you stand after exercise. That should be checked, so please see your doctor before our next session.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check every plan: right dose now, safe for conditions, clear, progression, plan B. Recompute the weekly dose.',
      'Red flags: chest pain, unusual breathlessness, dizziness or fainting, racing heartbeat, sudden severe headache. Stop, sit, stay, call.',
      'Scope: you teach, plan within clearance and coach. You never diagnose, change medicine or treat disease.',
      'Refer by saying what you noticed, why it matters and who can help. Referral is part of the job, not a failure.',
    ],
    words: [
      { term: 'scope of practice', means: 'what a profession is trained and allowed to do' },
      { term: 'red flag', means: 'a warning sign that means stop and get help' },
      { term: 'referral', means: 'sending a client to the right professional' },
      { term: 'plan B', means: 'a smaller version of the plan for a bad day' },
      { term: 'dose', means: 'the frequency, intensity and time of activity added up' },
    ],
    homework: {
      deed: 'Check last lesson\'s plan with the five-point list and fix it',
      how: '1. Take your one-week plan from lesson 7. 2. Go down the five points and mark each pass or fail. 3. Recompute its weekly MET-minutes. 4. Rewrite it fixing every fail. 5. Write your own referral sentence for one symptom from today\'s red flags. Keep both versions to show the change.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin302-9',
    title: 'On the job: a workplace walking program',
    minutes: 13,
    goals: [
      'Ask the questions that size up an employer\'s request',
      'Set a measurable goal and a simple way to track it',
      'Write the email that proposes the program',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Each lesson is one real case, with the tools and papers people use. First: an employer wants a wellness program.',
        board: {
          title: 'KIN 302 · Lesson 9: A workplace walking program',
          lines: [
            'The request, and the questions to ask first',
            'A measurable goal',
            'Tools: a survey form and a spreadsheet',
            'Safety, privacy and the proposal email',
          ],
        },
      },
      { say: 'Priya runs human resources at a company of 120 people. She writes you: "We want a wellness thing. Can you help? Our budget is small."' },
      {
        say: 'Do not start with exercises. Start with questions. A program built on a guess is the most common reason these programs fade.',
        board: {
          title: 'Questions to ask first',
          lines: [
            'Who is it for, and how many?',
            'What do they do all day: desk, floor, driving?',
            'What stops them moving now?',
            'What does the company want to see in three months?',
            'What is the budget and who runs it?',
          ],
        },
      },
      { say: 'A short anonymous survey in Google Forms or Microsoft Forms answers the middle questions in a week. Five questions is plenty.' },
      {
        say: 'Then a goal. "Get healthier" cannot be measured. Use one with a number, a group and a date.',
        board: {
          title: 'A measurable goal',
          lines: [
            'Vague: get the office healthier',
            'Measurable: 40 percent of staff log a 10-minute walk',
            'on at least 3 days a week by the end of 12 weeks',
            'Count people and minutes, not weight',
          ],
        },
      },
      {
        say: 'Track it in a spreadsheet, Excel or Google Sheets. One row per person per week keeps it simple, and you only ask for what you will use.',
        board: {
          title: 'The tracking sheet',
          lines: [
            'Columns: ID number, week, days walked, minutes',
            'Use an ID, not a name, where you can',
            'Participation rate = joined ÷ eligible',
            'Weekly total = SUM of the minutes column',
          ],
        },
      },
      { say: 'Participation rate is joined divided by eligible. If 42 of 120 staff join, that is 42 ÷ 120, or 35 percent. Employers ask for it first.' },
      {
        check: {
          ask: 'Which goal is measurable?',
          replies: ['Improve morale and fitness', 'Get 40 percent of staff walking 3 days a week by week 12', 'Make the office more active'],
          right: 1,
          why: 'It names a share of people, a frequency and a date, so you can count it. The others sound good but cannot be checked at the end.',
        },
      },
      { say: 'Safety first. Joining is voluntary. Offer the PAR-Q+ to anyone who wants it.' },
      { say: 'Say plainly that anyone with symptoms or a condition should check with their clinician before joining.' },
      { say: 'Privacy next. Health data about individuals is sensitive. Report only group numbers to the employer.' },
      { say: 'Rules for workplace wellness programs vary, so check with HR and counsel before you launch.' },
      {
        say: 'Now the proposal email. Busy people read the top three lines. Put the ask, the plan and the cost there.',
        board: {
          title: 'The proposal email',
          lines: [
            'Subject: a clear one, with the program name',
            'Line 1: what you propose and for whom',
            'Line 2: the goal, with a number and a date',
            'Line 3: what you need from them',
            'Close with one next step and a date',
          ],
        },
      },
      {
        check: {
          ask: 'Priya wants a leaderboard that ranks staff by minutes, shown in the lobby. What is your advice?',
          replies: ['Do it; competition always motivates', 'Use team totals, and keep individual numbers private', 'Rank by weight lost instead'],
          right: 1,
          why: 'Public individual rankings can shame the people who most need support and expose private data. Team totals motivate with less risk.',
        },
      },
      { say: 'One last mistake. Never promise outcomes you cannot control. "Everyone will lose weight" is a promise. "We aim for 40 percent taking part" is a goal.' },
      {
        solve: {
          title: 'Participation rate',
          prompt: 'Of 120 eligible staff, 42 join the walking program. What is the participation rate, as a percent?',
          answer: 35,
          unit: '%',
          hints: [
            'Participation = joined ÷ eligible.',
            '42 ÷ 120 = 0.35. Turn that into a percent.',
          ],
          solution: '42 ÷ 120 = 0.35, so the participation rate is 35 percent.',
          after: '35 percent. Compare that with your goal of 40 and you know exactly how far you have to go.',
        },
      },
      {
        code: {
          title: 'Write to Priya',
          kind: 'write',
          prompt: 'Write the proposal email in 70 to 140 words. Start with a "Subject:" line, name a numeric goal, say what you need from her, and promise no outcome.',
          starter: 'Hi Priya, I can help with wellness.',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Has a subject line', uses: 'subject\\s*:', flags: 'i' },
            { name: 'Gives a number goal', uses: '\\d+\\s*(percent|%)', flags: 'i' },
            { name: 'Asks for something', uses: 'could you|can you|please|I need|would you', flags: 'i' },
            { name: 'Promises no outcome', lacks: 'guarantee|everyone will|will lose', flags: 'i' },
          ],
          hints: [
            'Open with "Subject: 12-week walking program for your team".',
            'Write one goal with a percent and a date, then one thing you need from her, such as a survey slot or a meeting.',
          ],
          solution: 'Subject: A 12-week walking program for your team\n\nHi Priya, thank you for reaching out. I propose a voluntary 12-week walking program for all 120 staff. Our goal is for 40 percent to log a 10-minute walk on at least 3 days a week by week 12. I will track only group totals, in a spreadsheet, and report them to you monthly. Before we begin, could you approve a five-question anonymous survey and a 30-minute meeting next week? I can send both by Friday.\n\nBest, Sam',
          after: 'Subject, goal, ask and a next step. Priya can say yes in one reply.',
        },
      },
      {
        note: {
          prompt: 'Which question from today\'s board would change your plan the most if the answer surprised you? Why?',
          example: 'What stops them moving now. If it is shift work, a lunchtime walk will not fit.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask first: who, how many, what they do all day, what stops them, what the company wants to see, the budget.',
      'A measurable goal names a share of people, a frequency and a date. Participation rate = joined ÷ eligible.',
      'Voluntary entry, PAR-Q+ on offer, group numbers only to the employer, and no promised outcomes.',
      'A proposal email puts the ask, the goal and what you need in the top three lines.',
    ],
    words: [
      { term: 'needs assessment', means: 'asking the people you serve what they need before you plan' },
      { term: 'participation rate', means: 'the share of eligible people who join, joined ÷ eligible' },
      { term: 'voluntary', means: 'joined by choice, with no pressure or penalty for staying out' },
      { term: 'ID number', means: 'a code used in place of a name to protect privacy' },
      { term: 'proposal', means: 'a short written plan asking someone to say yes' },
    ],
    homework: {
      deed: 'Draft a 5-question survey and a tracking sheet for a walking program',
      how: '1. Pick a group you know (a class, a club or family) as your pretend client. 2. In Google Forms or on paper, write five short questions about their day, barriers and goals. 3. Open Google Sheets and make columns for ID, week, days and minutes, then a SUM row. 4. Write your numeric goal. Do not collect anyone\'s real health data. Keep the form and sheet.',
      link: 'https://forms.google.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin302-10',
    title: 'On the job: a doctor\'s referral and a progress note',
    minutes: 14,
    goals: [
      'Read a referral and the clearance it gives you',
      'Use the Exercise Vital Sign and an intake as a first visit',
      'Write a short SOAP progress note for the clinician',
    ],
    steps: [
      {
        say: 'Second case. A doctor sends a patient to a fitness professional. This is how exercise becomes part of medical care, and it comes with paperwork.',
        board: {
          title: 'KIN 302 · Lesson 10: A referral and a note',
          lines: [
            'How referrals arrive',
            'Consent and privacy',
            'The first visit',
            'The SOAP note back to the clinician',
          ],
        },
      },
      { say: 'Exercise is Medicine is a real global health initiative, started by the American College of Sports Medicine and the American Medical Association.' },
      { say: 'It asks clinicians to check every patient\'s activity and to refer people to professionals like you.' },
      {
        say: 'A referral usually comes as a form or letter. Read it before you meet the person. It tells you what you may do.',
        board: {
          title: 'What a referral says',
          lines: [
            'The condition or reason, in the clinician\'s words',
            'Clearance: what intensity is okay',
            'Limits: anything to avoid (heavy straining, heat)',
            'Medicines that matter, such as a beta-blocker',
            'Contact details, and how often to report back',
          ],
        },
      },
      { say: 'If a referral is vague, ask. "Cleared for exercise" with no limit is not enough. A short message to the clinician is normal.' },
      { say: 'Privacy. In the U.S., HIPAA protects health information. Get the patient\'s written consent before you share anything.' },
      { say: 'Then share only what the doctor needs, never the whole story.' },
      {
        say: 'At the first visit, you do four things. Notice that none of them is exercise yet.',
        board: {
          title: 'The first visit',
          lines: [
            '1. Review the referral and confirm consent',
            '2. Intake: history, medicines, symptoms, goals',
            '3. Baseline: Exercise Vital Sign, resting pressure, a short walk',
            '4. Agree a first small plan, in writing',
          ],
        },
      },
      { say: 'The Exercise Vital Sign is two questions: on how many days a week do you do moderate activity, and for how many minutes?' },
      { say: 'Multiply the two answers. That product is the weekly minutes.' },
      {
        check: {
          ask: 'A patient says she exercises 2 days a week for 20 minutes. What is her Exercise Vital Sign?',
          replies: ['20 minutes a week', '40 minutes a week', '150 minutes a week'],
          right: 1,
          why: 'Days times minutes: 2 × 20 = 40 minutes of moderate or harder activity a week. The guideline target is 150, so she has a gap of 110.',
        },
      },
      {
        lab: {
          title: 'Dana\'s first visit',
          at: 1,
          intro: 'Come to the running frame. Dana is the referred patient. Do the visit in order: referral, intake, baseline.',
          steps: [
            {
              do: 'Read the referral',
              see: 'Dana, 54. Prediabetes, A1c 6.1%. Blood pressure 124/78. Cleared for moderate exercise. Avoid heavy straining. Report in 6 weeks.',
            },
            {
              do: 'Take her intake',
              see: 'No chest pain or dizziness. No daily medicines. Her Exercise Vital Sign: 2 days of 20 minutes. She wants to lose some weight and "not feel so tired."',
            },
            {
              do: 'Choose a first week',
              ask: 'Which first week fits the referral?',
              replies: ['Heavy lifting and hill sprints', 'Four easy 15-minute walks and two light strength sessions', 'Nothing until week 6'],
              right: 1,
              why: 'The referral says moderate and no heavy straining. Four easy walks and light strength raise her dose gently and match the clinician\'s limits.',
            },
            {
              do: 'Check consent',
              ask: 'Before you send the doctor an update, what must you have?',
              replies: ['Dana\'s written consent', 'Nothing, doctors may see everything', 'Her employer\'s approval'],
              right: 0,
              why: 'You need the patient\'s written consent, and you share only what the clinician needs. That protects her privacy and your work.',
            },
          ],
          record: 'In your own words: what three things from the referral decide what you may do in week one?',
          after: 'Referral, intake, baseline, plan. Always in that order.',
        },
      },
      {
        say: 'After a few weeks you report back with a SOAP note. It is a standard way to write: subjective, objective, assessment, plan.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S: what the client says (symptoms, feelings)',
            'O: what you measured (minutes, pressure, a test)',
            'A: what you think it shows, in plain words',
            'P: what happens next',
            'Short: five to eight lines',
          ],
        },
      },
      { say: 'In the assessment, stay inside your scope. "Walking minutes tripled and pressure stable" is fine.' },
      { say: '"Her diabetes is improving" is a diagnosis. Leave that for the doctor.' },
      {
        check: {
          ask: 'Which line belongs in the O of a SOAP note?',
          replies: ['She says she feels more energetic', 'Walked 4 days a week, 60 minutes total; resting pressure 122/78', 'Her diabetes seems to be improving'],
          right: 1,
          why: 'O is what you measured or counted. How she feels is S, and a judgment about her disease is outside your scope.',
        },
      },
      { say: 'Mistakes to avoid: notes that run a page, opinions written as facts, and a long life story when only exercise matters.' },
      {
        code: {
          title: 'Write Dana\'s note',
          kind: 'write',
          prompt: 'Write a SOAP note of 50 to 110 words for Dana after four weeks. Label the four parts S:, O:, A: and P:. Stay inside your scope.',
          starter: 'Dana is doing great.',
          tests: [
            { name: '50 to 110 words', words: [50, 110] },
            { name: 'Has an S: line', uses: '^\\s*S\\s*:', flags: 'im' },
            { name: 'Has an O: line', uses: '^\\s*O\\s*:', flags: 'im' },
            { name: 'Has an A: line', uses: '^\\s*A\\s*:', flags: 'im' },
            { name: 'Has a P: line', uses: '^\\s*P\\s*:', flags: 'im' },
            { name: 'Gives a number', uses: '\\d', flags: 'i' },
            { name: 'Makes no diagnosis', lacks: 'diagnos|cured|reversed her diabetes', flags: 'i' },
          ],
          hints: [
            'Start four lines with S:, O:, A: and P:.',
            'Put numbers in O: (days and minutes) and keep A: to what the numbers suggest.',
          ],
          solution: 'S: Dana reports less tiredness and says the walks feel easier. No chest pain or dizziness.\nO: Walked 4 days a week for 15 to 20 minutes, 70 minutes a week. Resting pressure 124/78. Completed 7 of 8 strength sessions.\nA: Her activity has risen from 40 to 70 minutes a week and she tolerates it well.\nP: Add 5 minutes to each walk next week, keep strength twice a week, and report again in two weeks.',
          after: 'That note is short, measured and in scope. A clinician can read it in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you get a patient\'s consent before you send a note to their doctor?',
          look: ['privacy', 'consent', 'HIPAA', 'trust', 'written'],
          model: 'Health information is private, and in the U.S. HIPAA protects it. Written consent shows the patient agrees to what is shared and keeps their trust.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A referral gives the reason, the clearance, the limits and who to report to. If it is vague, ask.',
      'First visit: referral and consent, intake, a baseline such as the Exercise Vital Sign, and a small written plan.',
      'Exercise Vital Sign = days a week × minutes a day of moderate or harder activity.',
      'A SOAP note is short: S what they say, O what you measured, A what it suggests in plain words, P what happens next.',
    ],
    words: [
      { term: 'Exercise Vital Sign', means: 'two questions that give a person\'s weekly minutes of activity' },
      { term: 'clearance', means: 'a clinician\'s okay to start or change exercise' },
      { term: 'HIPAA', means: 'the U.S. law that protects patients\' health information' },
      { term: 'intake', means: 'the first conversation: history, medicines, symptoms and goals' },
      { term: 'SOAP note', means: 'a note in four parts: subjective, objective, assessment, plan' },
      { term: 'baseline', means: 'where a client starts, measured before the plan begins' },
    ],
    homework: {
      deed: 'Write a SOAP note about your own week of activity',
      how: '1. Use your own last week. 2. Write S: how you felt. 3. Write O: days and minutes, and any measure you took. 4. Write A: one plain sentence on what it shows, without naming a disease. 5. Write P: one change for next week. Keep it to eight lines and save it as a document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin302-11',
    title: 'On the job: a falls-prevention class at a senior center',
    minutes: 14,
    goals: [
      'Screen older adults for fall risk with the common quick tests',
      'Plan a 45-minute class with safety built in',
      'Report to the center director what you found and did',
    ],
    steps: [
      {
        say: 'Third case. A senior center asks you to run a balance class. The CDC says about one in four older adults falls each year.',
        board: {
          title: 'KIN 302 · Lesson 11: A falls-prevention class',
          lines: [
            'The screen: three questions and three tests',
            'The class plan',
            'Safety, paperwork and emergencies',
            'The report to the director',
          ],
        },
      },
      {
        say: 'Start with the CDC\'s STEADI screen. Three questions take a minute. A yes to any means more checking.',
        board: {
          title: 'Three key questions (CDC STEADI)',
          lines: [
            'Do you feel unsteady when standing or walking?',
            'Do you worry about falling?',
            'Have you fallen in the past year?',
            'Any yes: do the tests, and tell their clinician',
          ],
        },
      },
      {
        say: 'Then three short tests. Each takes about a minute, needs a chair and a stopwatch, and gives a number you can write down.',
        board: {
          title: 'Three quick tests',
          lines: [
            'Timed Up and Go: stand, walk 10 feet, turn, sit',
            '12 seconds or more suggests a higher fall risk',
            '30-second chair stand: sit-to-stands in 30 s',
            '4-stage balance: hold each stance for 10 seconds',
          ],
        },
      },
      { say: 'The four balance stances get harder: feet side by side, one foot half in front, heel to toe, then one leg.' },
      { say: 'Not holding heel to toe for 10 seconds signals higher risk.' },
      { say: 'Always stand next to the person during the tests, with a sturdy chair or counter close. A test should never be a way to cause a fall.' },
      {
        check: {
          ask: 'A participant finishes the Timed Up and Go in 13.4 seconds. What does that suggest?',
          replies: ['Normal; no concern', 'A higher fall risk, so start gently and tell her clinician', 'She should skip the class'],
          right: 1,
          why: '12 seconds or more suggests higher fall risk. It is a reason for balance training with care, and for her clinician to know, not a reason to turn her away.',
        },
      },
      {
        lab: {
          title: 'Sway on the force plates',
          at: 2,
          intro: 'Come to the force plates. They measure how much a standing person sways. It shows what the balance tests are about.',
          steps: [
            {
              do: 'Stand Dana feet together, eyes open',
              see: 'The plate traces a small, tight loop of sway. Her body makes constant tiny corrections. She stays steady for 30 seconds.',
            },
            {
              do: 'Ask her to close her eyes',
              see: 'The loop grows wider and the line wanders. Without sight, the body leans on the feet and inner ear, and sways more.',
            },
            {
              do: 'Read what changed',
              ask: 'The sway grew when her eyes closed. What does that tell you?',
              replies: ['She is ill', 'Vision was helping her stay balanced', 'The plate is broken'],
              right: 1,
              why: 'Balance uses three inputs: sight, the inner ear and touch from the feet. Taking one away makes the others work harder, so sway grows. That is normal.',
            },
            {
              do: 'Think about a class',
              ask: 'Which activity trains this balance system best?',
              replies: ['Standing with feet together, then heel to toe, near a counter', 'Long seated stretching', 'Resting more'],
              right: 0,
              why: 'Narrow stances near a counter challenge balance safely. Seated work trains strength but not standing balance, so a good class includes both.',
            },
          ],
          record: 'In your own words: why do we stand next to a participant and keep a counter within reach?',
          after: 'Challenge, but safely. That is the heart of balance work.',
        },
      },
      {
        say: 'Now the class. Forty-five minutes is plenty. Balance and leg strength are the two things that cut falls, so they get most of the time.',
        board: {
          title: 'A 45-minute class',
          lines: [
            'Warm-up: 8 minutes, gentle moves, seated then standing',
            'Balance: 15 minutes, harder stances, counter within reach',
            'Strength: 15 minutes, sit-to-stands, heel raises, bands',
            'Cool-down and questions: 7 minutes',
          ],
        },
      },
      { say: 'Real programs worth knowing by name: Otago, Tai Chi: Moving for Better Balance, and A Matter of Balance.' },
      { say: 'Following a proven program beats inventing your own.' },
      {
        say: 'Safety and paperwork. A class needs these in place before the first person walks in.',
        board: {
          title: 'Before the first class',
          lines: [
            'A health form or doctor\'s note for each participant',
            'A sign-in sheet and emergency contacts',
            'A phone, and the AED\'s location known',
            'Your CPR certification and liability insurance',
            'Sturdy chairs, clear floor, no loose rugs',
          ],
        },
      },
      { say: 'Know what to do if someone falls. Do not rush to lift them. Ask first if they are hurt.' },
      { say: 'If there is pain or they cannot move a limb, call 911 and keep them still.' },
      {
        check: {
          ask: 'A participant sits down hard during a stance and says her hip hurts. What is the first thing you do?',
          replies: ['Help her up right away', 'Keep her still, ask where it hurts, and call for help if pain or inability to move', 'Tell her to walk it off'],
          right: 1,
          why: 'Moving someone with a possible fracture can do harm. Keep her still, check, and call 911 if she has pain or cannot move the limb.',
        },
      },
      {
        solve: {
          title: 'Who is at risk on the Timed Up and Go?',
          prompt: 'Five participants finish the Timed Up and Go in 9.8, 13.1, 12.0, 10.4 and 15.2 seconds. How many are at 12 seconds or more?',
          answer: 3,
          hints: [
            'Look for 12.0 or higher. Does 12.0 count?',
            '13.1, 12.0 and 15.2 are at or above 12 seconds.',
          ],
          solution: 'The cut point is 12 seconds or more. 9.8 and 10.4 are under. 13.1, 12.0 and 15.2 are at or above. So 3 of 5 are at higher risk.',
          after: 'Three of five. That is who gets gentle starts and a note to their clinician.',
        },
      },
      {
        code: {
          title: 'Report to the director',
          kind: 'write',
          prompt: 'Write a note of 60 to 120 words to the center director: how many you screened, how many were at higher risk, what the class covers, and one request.',
          starter: 'The class went well.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Gives a count of people', uses: '\\b\\d+\\b', flags: 'i' },
            { name: 'Mentions balance and strength', count: 'balance|strength', min: 2, flags: 'i' },
            { name: 'Makes a request', uses: 'could you|can you|please|I would like|I need', flags: 'i' },
            { name: 'Names no participant', lacks: 'Mrs\\.|Mr\\.|Ms\\.', flags: 'i' },
          ],
          hints: [
            'Open with the numbers: how many screened and how many at higher risk.',
            'Say balance and strength in the class summary, and end with a request such as a second chair or an AED check.',
          ],
          solution: 'Dear Director, this week I screened 12 participants with the CDC STEADI questions and three quick tests. Five were at higher risk, and I have asked them to share the results with their clinicians. The 45-minute class covers balance, leg strength and a gentle warm-up, with a counter close at all times. Everyone finished safely. Could you please confirm where the AED is kept and add four more sturdy chairs before next week? Thank you for hosting us.',
          after: 'Numbers, plan and one clear request. A director can act on that.',
        },
      },
      {
        note: {
          prompt: 'What would you say to a participant who tells you "I am too old to start exercising"?',
          example: 'Strength and balance respond at any age. We will begin small and stay near the counter.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'STEADI: three questions (unsteady, worried, fallen) and three tests (Timed Up and Go, chair stand, 4-stage balance).',
      'A Timed Up and Go of 12 seconds or more suggests higher fall risk. It means start gently and tell the clinician.',
      'A 45-minute class: warm-up, balance, strength, cool-down. Use a proven program, with a counter within reach.',
      'Before the first class: health forms, sign-in and contacts, a phone, the AED located, CPR and insurance.',
    ],
    words: [
      { term: 'STEADI', means: 'the CDC\'s toolkit for screening and reducing older adults\' fall risk' },
      { term: 'Timed Up and Go', means: 'a test: stand, walk 10 feet, turn, sit; 12 seconds or more is higher risk' },
      { term: 'AED', means: 'a device that shocks a stopped heart back into rhythm' },
      { term: 'sit-to-stand', means: 'standing up from a chair without using the arms' },
      { term: 'sway', means: 'the small movements of a standing body as it balances' },
    ],
    homework: {
      deed: 'Write a 45-minute balance class plan and time your own Up and Go',
      how: '1. Write a plan with four blocks (warm-up, balance, strength, cool-down) and the minutes for each. 2. List five items you would check before the first class. 3. If you are healthy and steady, time yourself on a Timed Up and Go over 10 feet with a sturdy chair and a phone stopwatch. Only do this if you feel steady, and have someone with you. 4. Keep the plan and your time.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin302-12',
    title: 'On the job: did it work? The one-page report',
    minutes: 13,
    goals: [
      'Work out a before-and-after change from a spreadsheet',
      'Say what a small group\'s numbers can and cannot show',
      'Lay out a one-page report an employer will read',
    ],
    steps: [
      {
        say: 'Last case of the unit. The program ran for twelve weeks. Priya asks the question every employer asks: "Did it work?"',
        board: {
          title: 'KIN 302 · Lesson 12: Did it work?',
          lines: [
            'Before and after numbers',
            'What a small group can and cannot show',
            'Honesty and privacy in a report',
            'The one-page layout',
          ],
        },
      },
      { say: 'The honest answer starts with data you planned to collect. This is why you wrote a goal and a tracking sheet at the beginning, not at the end.' },
      {
        say: 'The simplest method is before and after. For each person, take the end number and subtract the start number. Then average the changes.',
        board: {
          title: 'Before and after in a sheet',
          lines: [
            'Columns: ID, minutes at start, minutes at week 12',
            'Change = after − before, in a new column',
            'Average change = AVERAGE of that column',
            'Also report how many started and how many finished',
          ],
        },
      },
      { say: 'Always report both groups: who started and who finished. If twenty people started and eight finished, the results speak for the eight who stayed.' },
      {
        check: {
          ask: 'Twenty started, eight finished, and the eight walked much more. What must the report say?',
          replies: ['Only the eight\'s results, as the success', 'The results, plus that only 8 of 20 finished', 'Nothing about who left'],
          right: 1,
          why: 'Leaving out the twelve who stopped makes the program look better than it was. Honest reports show both the results and the drop-out.',
        },
      },
      {
        say: 'Now the limits. A before-and-after count has no comparison group. It cannot prove that the program caused the change.',
        board: {
          title: 'What it cannot show',
          lines: [
            'No comparison group: other things may have changed',
            'Volunteers are often already motivated',
            'Small groups swing a lot from person to person',
            'So say "was associated with", not "caused"',
          ],
        },
      },
      { say: 'That does not make the numbers worthless. A clear rise in minutes among the people who finished is real and worth reporting. Just word it fairly.' },
      { say: 'Privacy again. Report group numbers only to the employer, never one person\'s results.' },
      { say: 'With a very small group even an average can point at one person, so say the group is small.' },
      {
        say: 'A one-page report fits what a busy manager will read. Five parts, short sections, one chart if you have one.',
        board: {
          title: 'The one-page report',
          lines: [
            'Headline: one sentence with the main number',
            'What we did: who, how long, how often',
            'Results: participation, change, who finished',
            'Limits: small group, no comparison group',
            'Next step: one recommendation',
          ],
        },
      },
      {
        check: {
          ask: 'Which headline is the fairest?',
          replies: ['The program transformed our staff', 'Participants who finished added 40 minutes of walking a week on average', 'Everyone got fitter'],
          right: 1,
          why: 'It states a real number and who it covers. The others claim more than the data can show.',
        },
      },
      {
        solve: {
          title: 'Average change in minutes',
          prompt: 'Four people walked 90, 100, 80 and 110 minutes a week at the start, and 140, 130, 120 and 150 at week 12. What is the average change in weekly minutes?',
          answer: 40,
          unit: 'minutes',
          hints: [
            'Change per person: 140 − 90, 130 − 100, 120 − 80, 150 − 110.',
            'The changes are 50, 30, 40 and 40. Add them and divide by 4.',
          ],
          solution: 'Changes: 50, 30, 40, 40. Sum = 160. 160 ÷ 4 = 40 minutes a week on average.',
          after: 'Forty more minutes a week. A real, simple result to put in the headline.',
        },
      },
      { say: 'One more check before you send. Does every number in the report come from the sheet?' },
      { say: 'Does every claim match the data? Show a colleague the first draft if you can.' },
      { say: 'Then a next step. A good report ends with one recommendation, such as "run a second round and invite the staff who dropped out to say why."' },
      {
        code: {
          title: 'Write the results paragraph',
          kind: 'write',
          prompt: 'Write the results section in 70 to 130 words. State who started, who finished, the average change, and one limit. Do not claim the program caused it.',
          starter: 'The program worked and everyone is healthier.',
          tests: [
            { name: '70 to 130 words', words: [70, 130] },
            { name: 'Gives who started and finished', count: '\\b\\d+\\b', min: 3, flags: 'i' },
            { name: 'States a limit', uses: 'small group|no comparison|only \\d+|volunteer', flags: 'i' },
            { name: 'Does not claim cause', lacks: 'caused|proves|proved|transformed', flags: 'i' },
            { name: 'Says minutes', uses: 'minutes', flags: 'i' },
          ],
          hints: [
            'Open with the counts: how many started, how many finished.',
            'Write the average change in minutes, then a sentence such as "With a small group and no comparison group, we cannot say the program caused this."',
          ],
          solution: 'Of 42 staff who joined the walking program, 28 finished all twelve weeks. Those 28 walked an average of 40 more minutes a week at week 12 than at the start. Fourteen people stopped before week 12, and we do not yet know why. Because this was a small group of volunteers with no comparison group, we cannot say the program was the reason for the rise. It does suggest that a lunchtime walking program can bring more movement to people who stay with it.',
          after: 'Counts, a clear average, the drop-out and an honest limit. That is a trustworthy paragraph.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence of limits you would never leave out of a report.',
          example: 'This was a small group of volunteers with no comparison group, so the results suggest but do not prove.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Before and after: change = after − before for each person, then the average. Report who started and who finished.',
      'With no comparison group a report cannot prove cause. Say "was associated with", not "caused".',
      'Report group numbers only, and note when a group is small enough to point at one person.',
      'A one-page report: headline, what we did, results, limits, next step.',
    ],
    words: [
      { term: 'baseline', means: 'the starting measurement before a program begins' },
      { term: 'average change', means: 'the mean of each person\'s after minus before' },
      { term: 'comparison group', means: 'people not in the program, used to see what would have happened anyway' },
      { term: 'drop-out', means: 'a person who starts a program and stops before the end' },
      { term: 'associated with', means: 'occurred together; careful wording that does not claim cause' },
    ],
    homework: {
      deed: 'Make a before-and-after sheet and a one-page report on yourself',
      how: '1. In Google Sheets or Excel, use your own week-1 minutes from unit 1 and this week\'s minutes. 2. Compute the change and the percent change. 3. Write a one-page report with a headline, what you did, results, limits (one person, no comparison) and a next step. 4. Keep the sheet and page. Use only your own data.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin302-13',
    title: 'Project: plan your own activity program',
    minutes: 13,
    goals: [
      'Screen yourself and set a baseline from your own log',
      'Write a goal you control, with FITT and an if-then plan',
      'Choose a tracker you will actually use',
    ],
    steps: [
      {
        say: 'Unit four is your project: plan, run, check and show a four-week activity program for yourself. You are your own first client.',
        board: {
          title: 'KIN 302 · Lesson 13: Plan your program',
          lines: [
            'The project: a 4-week personal activity program',
            'Screen yourself and find your baseline',
            'A goal you control, then FITT',
            'If-then plans and a tracker',
          ],
        },
      },
      { say: 'Why yourself? Because everything in this course, from METs to behavior change, works best when you have felt it. A plan you tried is easier to teach.' },
      { say: 'Safety first. Do the PAR-Q+ for yourself. If any answer is yes, or you have a symptom, see a clinician before you start.' },
      { say: 'That is the same rule you would give a client.' },
      {
        say: 'Then your baseline. You logged a week of activity and sitting in lesson one. That log is your starting point. If you did not, log this week first.',
        board: {
          title: 'Your baseline',
          lines: [
            'Weekly minutes of moderate or harder activity',
            'MET-minutes for the week',
            'Your longest sit each day',
            'What got in the way, in your own words',
          ],
        },
      },
      { say: 'Be honest and kind about it. A baseline is not a grade. It is the number you will beat, so a low one is good news: it leaves room to grow.' },
      {
        say: 'Now the goal. Pick one you control. "Walk 4 days a week" is yours. "Lose 5 pounds" depends on many things, and misses can feel like failure.',
        board: {
          title: 'A goal you control',
          lines: [
            'Process goal: what you do (4 walks of 20 minutes)',
            'Outcome goal: what results (5 pounds, a lower number)',
            'Start with a process goal',
            'Aim for a small, sure step up from baseline',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a process goal you control?',
          replies: ['Lose 6 pounds by March', 'Walk 20 minutes on 4 days each week', 'Lower my blood pressure to 120'],
          right: 1,
          why: 'You decide whether you walk. Weight and blood pressure depend on many factors. Process goals build the habit, and results tend to follow.',
        },
      },
      {
        say: 'Write the dose with FITT. Keep it near your baseline, then add a little. If you walk 60 minutes now, 90 minutes a week is a good first target.',
        board: {
          title: 'Your FITT',
          lines: [
            'Frequency: which days',
            'Intensity: the talk test or effort 5–6 of 10',
            'Time: minutes each day',
            'Type: what you enjoy; add strength twice a week',
            'Progression: add 5–10 minutes a week',
          ],
        },
      },
      { say: 'Next, the if-then plan from lesson four: "If it is 7 AM on a weekday, then I put on my shoes and walk 20 minutes."' },
      { say: 'Write two of them, and a plan B for a bad day.' },
      {
        check: {
          ask: 'Which if-then plan is best?',
          replies: ['If I feel like it, I will walk', 'If it is Monday at 7 AM after coffee, then I walk 20 minutes', 'If I have time, I will exercise more'],
          right: 1,
          why: 'It names a cue, a time and an exact action. The others depend on a feeling or on spare time, which is why they usually fail.',
        },
      },
      { say: 'Pick a tracker you will really open. A paper calendar with check marks works, and so does a Google Sheet.' },
      { say: 'The best tracker is the one that takes the least effort.' },
      { say: 'Mistakes now: a goal too big, no start date, a tracker that takes too long, and no plan B.' },
      { say: 'Make the plan almost too easy. You can always raise it later.' },
      {
        solve: {
          title: 'A first target',
          prompt: 'Your baseline is 330 MET-minutes a week. You decide to raise it by 20 percent for week 1. What is your target in MET-minutes?',
          answer: 396,
          tolerance: 1,
          unit: 'MET-min',
          hints: [
            'A 20 percent rise is 330 × 0.20.',
            '330 × 0.20 = 66. Add that to 330.',
          ],
          solution: '330 × 0.20 = 66. 330 + 66 = 396 MET-minutes. At 4 METs that is about 99 minutes of brisk walking, up from about 82.',
          after: '396. A small, believable step, not a leap.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your program plan in 80 to 160 words: your baseline, a process goal, your days and minutes, one if-then plan, and your tracker.',
          starter: 'I will exercise more.',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: 'Gives a baseline number', uses: 'baseline|currently|right now|now I', flags: 'i' },
            { name: 'Names days', count: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun|days', min: 1, flags: 'i' },
            { name: 'Gives minutes', uses: '\\d+\\s*(min|minutes)', flags: 'i' },
            { name: 'Has an if-then plan', uses: '\\bif\\b[^.]*\\bthen\\b', flags: 'i' },
            { name: 'Names a tracker', uses: 'sheet|calendar|app|notebook|paper|log', flags: 'i' },
          ],
          hints: [
            'Start with where you are now: "My baseline is about 60 minutes a week."',
            'Add your target, your days, one "If ... then ..." sentence and say how you will track it.',
          ],
          solution: 'My baseline is about 60 minutes of walking a week. For the next four weeks my goal is to walk 20 minutes on 4 days, Monday, Wednesday, Friday and Saturday, plus strength work on two other days, adding 5 minutes a week. If it is 7 AM on a weekday and I have had my coffee, then I put on my shoes and walk. On a bad day I will walk 10 minutes instead. I will track it in a Google Sheet with the date, minutes and one note, and I start on Monday.',
          after: 'Baseline, goal, dose, if-then, tracker, start date. That is a real plan.',
        },
      },
      {
        note: {
          prompt: 'What is the most likely thing to get in your way in the next four weeks, and what is your plan B for it?',
          example: 'Rainy mornings. Plan B: a 10-minute indoor routine from a video.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Screen yourself first with the PAR-Q+. A yes or a symptom means a clinician before you start.',
      'Your baseline is your own log: weekly minutes, MET-minutes and your longest sits. It is a starting point, not a grade.',
      'Choose a process goal you control, near your baseline, with FITT, a small progression and one or two if-then plans.',
      'Pick a tracker that is easy, write a plan B for bad days, and set a start date.',
    ],
    words: [
      { term: 'process goal', means: 'a goal about what you do, which you control' },
      { term: 'outcome goal', means: 'a goal about a result, such as weight or a lab number' },
      { term: 'baseline', means: 'your starting measurement before the program begins' },
      { term: 'if-then plan', means: 'a plan that links a cue to an action, if X then I do Y' },
      { term: 'plan B', means: 'a smaller version of the plan for a bad day' },
    ],
    homework: {
      deed: 'Project step 1: write your four-week plan and set up your tracker',
      how: '1. Complete the PAR-Q+ for yourself; if any answer is yes, see a clinician first. 2. Find your baseline from your lesson-one log. 3. Write a one-page plan: process goal, FITT, progression, two if-then plans, a plan B, your start date. 4. Set up your tracker (a paper calendar or a Google Sheet with date, minutes, effort and a note). Keep the page and the tracker. They are your project.',
      link: 'https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin302-14',
    title: 'Project: run week one and make it a habit',
    minutes: 13,
    goals: [
      'Calibrate effort with the talk test and an effort rating',
      'Use cues and small rewards to start the habit',
      'Log each day so the data can answer questions later',
    ],
    steps: [
      {
        say: 'Today you start. A plan on paper is only a draft. Week one is where you find out what it is like to do it.',
        board: {
          title: 'KIN 302 · Lesson 14: Run week one',
          lines: [
            'Calibrate your effort',
            'Cues, habit stacking and small rewards',
            'Log every day, in one line',
            'What to do when a day goes wrong',
          ],
        },
      },
      { say: 'First, calibrate. Moderate effort has a simple test: you can talk in full sentences, but you could not sing.' },
      { say: 'Learn what that feels like before you add a stopwatch.' },
      {
        lab: {
          title: 'Calibrating effort on the frame',
          at: 1,
          intro: 'Come to the running frame. Dana will walk and then jog. Match what you see to the talk test and the effort rating.',
          steps: [
            {
              do: 'Watch Dana walk at a brisk pace',
              see: 'She breathes a little faster and speaks in full sentences. She rates her effort 5 out of 10, "moderate."',
            },
            {
              do: 'Watch her step up to a light jog',
              see: 'She speaks in short phrases between breaths and rates her effort 7. She could not hold a long sentence.',
            },
            {
              do: 'Place the two efforts',
              ask: 'Which one fits "moderate" on the talk test?',
              replies: ['The brisk walk, where she speaks in full sentences', 'The jog, where she speaks in short phrases', 'Neither'],
              right: 0,
              why: 'Moderate means you can talk but not sing, in full sentences. Short phrases between breaths mean vigorous effort.',
            },
            {
              do: 'Choose the effort for a beginner',
              ask: 'Your plan says moderate. What do you aim for in week one?',
              replies: ['The effort where you can speak full sentences', 'As hard as you can for 20 minutes', 'Whatever feels easiest, even a stroll'],
              right: 0,
              why: 'Moderate means talking in full sentences with breathing clearly up. A leisurely stroll is easier than that, and all-out effort is too much for week one.',
            },
          ],
          record: 'In your own words: how will you know today that you are at a moderate effort?',
          after: 'Talk test and effort rating, the cheapest tools you will ever have.',
        },
      },
      {
        say: 'Now the habit. Habits form when an action is tied to a cue you already have. Stacking a new behavior on an old one is the simplest trick.',
        board: {
          title: 'Habit stacking',
          lines: [
            'Pick a cue you already do daily',
            'After I [cue], I [walk 20 minutes]',
            'Make it easy: shoes by the door the night before',
            'Reward right away: a song, a check mark',
          ],
        },
      },
      { say: 'The reward should be small and immediate. A check mark on your tracker works. Feeling in control is itself a reward, and the tracker makes it visible.' },
      {
        check: {
          ask: 'Which cue makes a good habit stack?',
          replies: ['After I pour my morning coffee, I put on my walking shoes', 'When I feel motivated, I walk', 'Some time after lunch, I will go out'],
          right: 0,
          why: 'Coffee is a daily cue that already happens. A feeling or a vague time is not a reliable trigger, so the habit has nothing to hang on.',
        },
      },
      {
        say: 'Log every day, even a miss, in one line. A miss with a reason is valuable data for later.',
        board: {
          title: 'One line a day',
          lines: [
            'Date and minutes',
            'Effort from 1 to 10',
            'A few words: how it felt',
            'For a miss: the reason, without blame',
          ],
        },
      },
      { say: 'Do not wait to feel ready. Start with the smallest version on day one, even 5 minutes.' },
      { say: 'The first week is for learning, not for setting a record.' },
      { say: 'At the end of the week, add up your minutes and MET-minutes. That number is your week-one result.' },
      {
        say: 'Remember what the habit research says. Missing a day now and then does not wreck the habit. What matters is getting back to it the next day.',
        board: {
          title: 'When a day goes wrong',
          lines: [
            'Do the plan B version, even 5 minutes',
            'Never miss twice in a row',
            'Write the reason in your log, without blame',
            'Change the plan, not your opinion of yourself',
          ],
        },
      },
      {
        check: {
          ask: 'You miss Tuesday. What is the best move?',
          replies: ['Skip the week and restart on Monday', 'Do a short version on Wednesday and log why you missed', 'Double up on Thursday to catch up'],
          right: 1,
          why: 'The aim is never missing twice. A short Wednesday keeps the habit alive, and the reason you log is data for improving the plan.',
        },
      },
      { say: 'Stay inside the plan you wrote. If something hurts or feels wrong, stop and see a clinician.' },
      { say: 'You are your own client now, so apply the red flags from lesson eight to yourself.' },
      {
        solve: {
          title: 'Week one in MET-minutes',
          prompt: 'In week one you walk briskly at 4.0 METs for 20, 25, 15 and 20 minutes on four days. How many MET-minutes did you earn?',
          answer: 320,
          tolerance: 1,
          unit: 'MET-min',
          hints: [
            'Add the minutes first: 20 + 25 + 15 + 20.',
            'That is 80 minutes. Multiply by 4.0 METs.',
          ],
          solution: '20 + 25 + 15 + 20 = 80 minutes. 80 × 4.0 METs = 320 MET-minutes.',
          after: '320. Log that number, and compare it with your target next week.',
        },
      },
      {
        code: {
          title: 'Write a log entry',
          kind: 'write',
          prompt: 'Write three sample log entries, one line each, in 30 to 80 words. Each line needs a date, minutes and an effort number. Make one entry a missed day with a reason.',
          starter: 'Walked today.',
          tests: [
            { name: '30 to 80 words', words: [30, 80] },
            { name: 'Three lines', count: '\\d+\\s*(min|minutes)', min: 3, flags: 'i' },
            { name: 'Gives effort numbers', count: 'effort\\s*\\d+|\\d+\\s*/\\s*10', min: 2, flags: 'i' },
            { name: 'Includes a miss with a reason', uses: 'missed|skipped|did not|didn\'t', flags: 'i' },
          ],
          hints: [
            'One line each: "Mon: 20 minutes, effort 5, felt good."',
            'Make one line a miss: "Tue: missed, rain. Did 0 minutes."',
          ],
          solution: 'Mon: walked 20 minutes, effort 5/10, felt good.\nTue: missed, rain and a late meeting. Plan B tomorrow.\nWed: walked 10 minutes indoors, effort 4/10, kept the streak alive.\nThu: walked 25 minutes, effort 6/10, slept better.',
          after: 'Short, honest and useful. Your week-two plan will be built from lines like these.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the log most useful on the days you miss?',
          look: ['reason', 'data', 'barrier', 'plan', 'adjust'],
          model: 'A missed day with a reason shows what gets in the way, such as weather or time. That tells you what to change in the plan, so the next miss is less likely.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Moderate effort: you can talk in full sentences but not sing, roughly 5 or 6 out of 10.',
      'Stack the habit on an existing cue, make it easy, and reward it at once with a check mark.',
      'Log every day in one line, including misses and their reasons. Never miss twice in a row.',
      'If anything hurts or a red flag appears, stop and see a clinician. You are your own client.',
    ],
    words: [
      { term: 'talk test', means: 'moderate effort: you can talk but not sing' },
      { term: 'habit stacking', means: 'tying a new action to a cue you already do daily' },
      { term: 'cue', means: 'a trigger such as a time or event that starts a habit' },
      { term: 'effort rating', means: 'a 1 to 10 scale of how hard the activity feels' },
      { term: 'adherence', means: 'how closely a person follows their plan' },
    ],
    homework: {
      deed: 'Project step 2: do week one and log all seven days',
      how: '1. Start your plan on the date you chose. 2. After every day, log one line: date, minutes, effort 1 to 10 and a few words. Log a miss too, with its reason. 3. Use the talk test to check your effort. 4. At the end of seven days, add your MET-minutes for the week. If anything hurts or feels wrong, stop and see a clinician. Keep your log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin302-15',
    title: 'Project: check your results and improve the plan',
    minutes: 13,
    goals: [
      'Work out adherence and weekly MET-minutes from your log',
      'Find the pattern behind your misses',
      'Change one thing in the plan and test it',
    ],
    steps: [
      {
        say: 'You have a log. Now you do what a professional does after a few weeks: look at the data, find the pattern and change one thing.',
        board: {
          title: 'KIN 302 · Lesson 15: Check and improve',
          lines: [
            'Adherence: planned vs done',
            'Find the pattern in the misses',
            'Change one thing',
            'Plan, do, study, act again',
          ],
        },
      },
      {
        say: 'The first number is adherence. It is the share of planned sessions you completed. It is the best single measure of whether the plan fits your life.',
        board: {
          title: 'Adherence',
          lines: [
            'Adherence = sessions done ÷ sessions planned × 100',
            'Rule of thumb: 80 percent or more fits',
            'Under 60 percent: change the plan',
            'The plan failed, not you',
          ],
        },
      },
      { say: 'Say it plainly: if adherence is low, the plan is the problem. A plan that does not fit a real week is a bad plan.' },
      { say: 'That is not a failure of character. It is information, and it is exactly what you collected the log to find.' },
      {
        check: {
          ask: 'You planned 4 sessions a week for 3 weeks and did 9 in total. What is your adherence?',
          replies: ['About 33 percent', 'About 75 percent', 'About 90 percent', 'Exactly 50 percent'],
          right: 1,
          why: 'Planned sessions: 4 × 3 = 12. Done: 9. 9 ÷ 12 = 0.75, or 75 percent. That is close to the plan fitting, with room to tune.',
        },
      },
      { say: 'Then the second number, your weekly MET-minutes. Compare it with your baseline and your target.' },
      { say: 'If minutes rose while adherence held, the dose is working. If minutes rose only in one week, look at what was different.' },
      {
        say: 'Now look for a pattern in the misses. Read your reasons down the column. Most people find one or two causes repeat.',
        board: {
          title: 'Reading your misses',
          lines: [
            'Group each miss: time, weather, tired, forgot, pain',
            'Which group is biggest?',
            'Which day of the week fails most?',
            'Pain: stop and see a clinician',
          ],
        },
      },
      { say: 'Your miss reasons are your barriers. Barriers have standard fixes.' },
      { say: 'Shorter sessions for time, an indoor plan B for weather, an earlier slot for tiredness, a cue for forgetting.' },
      {
        check: {
          ask: 'Most of your misses are Thursdays, "too tired after work." What is the best change?',
          replies: ['Try harder on Thursdays', 'Move Thursday\'s walk to lunchtime or make it a 10-minute version', 'Quit walking on weekdays'],
          right: 1,
          why: 'The pattern points to timing and energy. A lunch slot or a shorter version fits the real constraint. Trying harder rarely changes a tired evening.',
        },
      },
      {
        say: 'Change one thing at a time. If you change three things you will not know which one worked. Make it small, and give it two weeks.',
        board: {
          title: 'Plan, do, study, act',
          lines: [
            'Plan: write the one change',
            'Do: try it for two weeks',
            'Study: did adherence or minutes move?',
            'Act: keep it, drop it or adjust it',
          ],
        },
      },
      { say: 'Also look at wins. Which days worked, and why? Doing more of what worked is a fix too.' },
      { say: 'Write down the conditions of your best week: the time, the place, the weather, and who was there.' },
      {
        lab: {
          title: 'Reading a client\'s log together',
          at: 0,
          intro: 'Come to the demonstration table. Here is a made-up client\'s three-week log. Read it the way you will read your own.',
          steps: [
            {
              do: 'Read the three weeks',
              see: 'Planned 4 walks a week. Week 1: 4 done. Week 2: 3 done. Week 3: 1 done. Misses: "tired" twice, "work trip" once, "rain" once.',
            },
            {
              do: 'Judge the trend',
              ask: 'What is the trend in adherence?',
              replies: ['Falling, from 100 percent to 25 percent', 'Rising', 'Steady'],
              right: 0,
              why: 'It fell from 4 of 4 to 3 of 4 to 1 of 4. A steady drop like this means something changed, and the log\'s reasons help you find it.',
            },
            {
              do: 'Find the cause',
              ask: 'Which cause is most within the plan\'s control?',
              replies: ['Tiredness, by moving the session to a time of day with more energy', 'Rain, by changing the weather', 'A work trip, by cancelling it'],
              right: 0,
              why: 'You cannot change rain or a trip, but you can change a time slot or a plan B. Pick the barrier the plan can solve.',
            },
          ],
          record: 'In your own words: what single change would you test for this client, and for how long?',
          after: 'Read the data, pick one barrier, change one thing. That is the whole method.',
        },
      },
      {
        solve: {
          title: 'Your adherence',
          prompt: 'You planned 5 sessions a week for 4 weeks and completed 4, 5, 3 and 3 sessions. What is your adherence, as a percent?',
          answer: 75,
          unit: '%',
          hints: [
            'Planned: 5 × 4 = 20 sessions. Add up done: 4 + 5 + 3 + 3.',
            'Done is 15. 15 ÷ 20 = 0.75.',
          ],
          solution: 'Planned: 5 × 4 = 20 sessions. Done: 4 + 5 + 3 + 3 = 15. 15 ÷ 20 = 0.75, which is 75 percent.',
          after: '75 percent. Near the line where a plan fits, and the week-three drop shows where to look.',
        },
      },
      {
        code: {
          title: 'Write your one change',
          kind: 'write',
          prompt: 'Write your improvement in 60 to 120 words: your adherence, your top barrier, the one change you will test, and how you will know it worked.',
          starter: 'I will do better next time.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Gives a number', uses: '\\d', flags: 'i' },
            { name: 'Names a barrier', uses: 'barrier|tired|time|rain|forgot|busy|pain', flags: 'i' },
            { name: 'Names one change', uses: 'change|move|switch|shorten|add|try', flags: 'i' },
            { name: 'Says how you will know', uses: 'know|measure|track|compare|adherence', flags: 'i' },
          ],
          hints: [
            'Start with your adherence number, such as "My adherence was 75 percent".',
            'Name the biggest barrier, the change, and say you will compare adherence in two weeks.',
          ],
          solution: 'My adherence over the first three weeks was 75 percent, with 9 of 12 sessions done. Most misses were Thursdays when I was too tired after work. The one change I will test is moving Thursday\'s walk to my lunch break and making it 15 minutes. I will try it for two weeks and track it in my sheet. I will know it worked if I complete both Thursdays and my adherence rises toward 85 percent.',
          after: 'A number, a barrier, one change and a test. That is how professionals improve a plan.',
        },
      },
      {
        note: {
          prompt: 'Which barrier in your own log is the biggest, and what is the smallest change that could fix it?',
          example: 'Tiredness after work. Smallest change: walk at lunch instead.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Adherence = sessions done ÷ planned × 100. Low adherence means the plan needs changing, not you.',
      'Group your misses by reason. The biggest group is your main barrier, and barriers have standard fixes.',
      'Change one thing at a time and give it two weeks. Plan, do, study, act.',
      'Check your weekly MET-minutes against your baseline and target. Also copy what worked in your best week.',
    ],
    words: [
      { term: 'adherence', means: 'the share of planned sessions you actually did' },
      { term: 'barrier', means: 'something that gets in the way of a habit' },
      { term: 'pattern', means: 'a cause or trend that repeats in your data' },
      { term: 'plan, do, study, act', means: 'a cycle for testing one change at a time' },
      { term: 'trend', means: 'the direction numbers move over weeks' },
    ],
    homework: {
      deed: 'Project step 3: study your log and make one change',
      how: '1. After at least two weeks of logging, count your sessions done and planned and work out your adherence. 2. Add your weekly MET-minutes and compare them with your baseline. 3. Sort your misses by reason and find the biggest group. 4. Write the one change you will test and run it for two more weeks. 5. Keep a short note of the result. If pain is a reason, see a clinician.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin302-16',
    title: 'Project: finish it, show it, and say it at an interview',
    minutes: 13,
    goals: [
      'Write a one-page summary of your project with a chart',
      'Turn it into a résumé line and a portfolio piece',
      'Tell it as a short story in an interview, honestly',
    ],
    steps: [
      {
        say: 'You made a plan, ran it, studied the data and changed it. That is a complete project. Today you finish it and learn to show it.',
        board: {
          title: 'KIN 302 · Lesson 16: Finish and show it',
          lines: [
            'The one-page summary and a chart',
            'A résumé line that is true',
            'A portfolio piece',
            'Telling it in an interview',
          ],
        },
      },
      { say: 'Start with the summary. One page is enough. A manager, a professor or a hiring team will read a page and skim a binder.' },
      {
        say: 'Use the same layout as the report in lesson twelve. It works for you as well as for a client, because it answers the questions people ask.',
        board: {
          title: 'Your one-page summary',
          lines: [
            'Headline: the main number, in one sentence',
            'What I did: the plan, the length, the tools',
            'Results: minutes, adherence, what changed',
            'Limits: one person, no comparison group',
            'What I changed and what I learned',
          ],
        },
      },
      { say: 'Add one chart. A simple line chart of weekly minutes, made in Google Sheets or Excel, tells the story fast.' },
      { say: 'Label both axes and give it a title, so it can stand alone.' },
      {
        check: {
          ask: 'Which headline is true and fair for a four-week personal project?',
          replies: ['My program proves that walking cures stress', 'I raised my weekly activity from 60 to 120 minutes over four weeks', 'Everyone should do what I did'],
          right: 1,
          why: 'It states a real result about one person. The others claim cause or advice that a one-person project cannot support.',
        },
      },
      {
        say: 'Next, the résumé line. A good one is short, starts with an action verb and holds a number. It says what you did and what happened.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + number + result',
            'Designed and tracked a 4-week activity program;',
            'raised weekly activity from 60 to 120 minutes',
            'with 85 percent adherence',
            'Never claim a license, a client or a result you lack',
          ],
        },
      },
      { say: 'Be truthful about the setting. "Personal project" is honest and still impressive.' },
      { say: 'Do not write that you coached clients or treated a condition if you did not.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Coached patients to better health', 'Designed a 4-week activity plan, logged it daily and raised weekly activity 40 percent', 'Expert in exercise therapy'],
          right: 1,
          why: 'It says what you did, how, and with a number, and it describes a real personal project. The others claim roles or expertise you do not hold.',
        },
      },
      { say: 'A portfolio is a small folder you can show. Put in your summary page, your chart, your plan and one reflection.' },
      { say: 'Keep it clean and keep private data out.' },
      {
        say: 'In an interview you will hear: "Tell me about a project." Use a simple story shape: situation, task, action, result. Two minutes, with numbers.',
        board: {
          title: 'Tell it as a story (STAR)',
          lines: [
            'Situation: what was the problem or goal',
            'Task: what you set out to do',
            'Action: what you did, with specifics',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      { say: 'End with learning. "My adherence fell in week three, so I moved one session to lunch."' },
      { say: 'Employers value that more than a perfect result, because it shows judgment.' },
      {
        solve: {
          title: 'Percent change for your résumé',
          prompt: 'Your weekly activity rose from 60 minutes at the start to 105 minutes at the end of the project. By what percent did it rise?',
          answer: 75,
          unit: '%',
          hints: [
            'Percent change = (new − old) ÷ old × 100.',
            '(105 − 60) ÷ 60 = 45 ÷ 60 = 0.75.',
          ],
          solution: '(105 − 60) ÷ 60 = 45 ÷ 60 = 0.75, a 75 percent rise.',
          after: '75 percent. A clean number for your résumé line.',
        },
      },
      { say: 'Last, what to learn next. This course points toward exercise physiologist, clinical exercise physiologist, health coach and public health work.' },
      { say: 'Real credentials include personal trainer and exercise physiologist certifications from ACSM and NSCA, plus a degree.' },
      { say: 'Check each program\'s current requirements; they change.' },
      {
        code: {
          title: 'Write your résumé line and your answer',
          kind: 'write',
          prompt: 'Write one résumé line, then a two-sentence interview answer, in 50 to 110 words in all. Both must include a number, and neither may claim more than you did.',
          starter: 'I know a lot about exercise.',
          tests: [
            { name: '50 to 110 words', words: [50, 110] },
            { name: 'Has at least two numbers', count: '\\b\\d+\\b', min: 2, flags: 'i' },
            { name: 'Starts with an action verb', uses: '^\\s*(Designed|Built|Created|Planned|Tracked|Developed|Led|Ran|Raised|Improved)', flags: 'im' },
            { name: 'Mentions what you learned or changed', uses: 'learned|changed|adjusted|adapted|moved|improved', flags: 'i' },
            { name: 'Claims no treatment', lacks: 'treated|cured|patients|clients|therapy', flags: 'i' },
          ],
          hints: [
            'Start with a verb: "Designed and tracked a 4-week activity program, raising weekly activity from 60 to 105 minutes."',
            'Then two sentences: what you did, one thing that went wrong and how you changed it.',
          ],
          solution: 'Designed and tracked a 4-week personal activity program, raising weekly activity from 60 to 105 minutes with 80 percent adherence.\n\nI set a goal, logged each day and studied the data. When my adherence fell in week three, I moved one session to my lunch break, and it rose to 90 percent the next week.',
          after: 'Honest, numbered and with a lesson in it. That answer will hold up in a real interview.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is "I changed my plan when the data said it was not working" a strong thing to say in an interview?',
          look: ['data', 'judgment', 'adapt', 'learn', 'evidence'],
          model: 'It shows you use evidence, notice problems and adapt, which is what employers want. A perfect result with no learning says less than a fixed problem.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page summary: headline number, what you did, results, limits, what you changed. Add one labeled chart.',
      'A résumé line: action verb, what you did, a number, a result. Keep it honest: a personal project is a project.',
      'A portfolio: summary, chart, plan and a short reflection, with private data left out.',
      'Tell it as situation, task, action, result, and end with what you learned. Credentials and degrees come next.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your work that you can show to others' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for an interview story' },
      { term: 'percent change', means: '(new − old) ÷ old × 100' },
      { term: 'credential', means: 'a certificate or degree that shows training' },
      { term: 'résumé', means: 'a one-page summary of your experience and skills' },
    ],
    homework: {
      deed: 'Project step 4: finish your summary, résumé line and interview answer',
      how: '1. Make a line chart of your weekly minutes in Google Sheets or Excel. 2. Write your one-page summary: headline number, what you did, results, limits, what you changed. 3. Write one honest résumé line with a number. 4. Say your two-minute STAR answer out loud once and time it. 5. Put summary, chart, plan and a short reflection into one folder. That folder is your portfolio piece.',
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
    replies: ['No impact activity', 'Balance training, as part of multicomponent activity', 'Only light activity', 'Daily maximal tests'],
    right: 1,
    why: 'Falls are the main danger in later life, so older adults are asked for multicomponent activity that includes balance training. WHO puts it at 3 or more days a week.',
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
  {
    ask: 'A client\'s blood pressure is 128 over 92. Which category is that, and what do you do?',
    replies: ['Elevated; start hard intervals', 'Stage 2 (the bottom number is 90 or more); suggest they see a clinician', 'Normal; no action', 'Stage 1; diagnose hypertension'],
    right: 1,
    why: 'A diastolic of 90 or more is stage 2, and either number can set the category. You never diagnose, so you suggest a clinician.',
  },
  {
    ask: 'A man has waist 106 cm, triglycerides 160, HDL 45, blood pressure 124/78 and fasting glucose 92. How many metabolic syndrome markers does he meet?',
    replies: ['One', 'Two', 'Three', 'Four'],
    right: 1,
    why: 'Waist over 102 cm counts and triglycerides of 150 or more count. HDL of 45 is over 40, pressure is under 130/85 and glucose is under 100. That makes two.',
  },
  {
    ask: 'A 90 kg client walks at 4.3 METs for 40 minutes. Using kcal per minute = METs × 3.5 × kg ÷ 200, about how many kcal is that?',
    replies: ['About 135', 'About 190', 'About 271', 'About 540'],
    right: 2,
    why: '4.3 × 3.5 × 90 ÷ 200 = 6.77 kcal a minute. 6.77 × 40 = about 271 kcal.',
  },
  {
    ask: 'A client swims 5 days a week and wants stronger bones. What is the best addition?',
    replies: ['More laps in the pool', 'Cycling on a stationary bike', 'Weight-bearing walking and strength training twice a week', 'Stretching after each swim'],
    right: 2,
    why: 'Swimming and cycling load bone very little. Impact such as walking and strength training sends bone the signal to build.',
  },
  {
    ask: 'A client does 40 minutes of activity a week. Which first-week plan follows good practice?',
    replies: ['Jump to 150 minutes', 'A gentle step up, such as 60 minutes in short sessions plus light strength', 'No change for a month', 'Only one long hard session'],
    right: 1,
    why: 'Start near the current dose and add a little. A big jump raises injury and drop-out risk, and a gentle step builds confidence.',
  },
  {
    ask: 'A client says her ankles are swollen and she is breathless on stairs. What should you do?',
    replies: ['Pause training and refer her to a clinician', 'Continue with lighter weights', 'Add more cardio', 'Tell her it is probably her heart'],
    right: 0,
    why: 'Swelling and breathlessness are symptoms that need a clinician before more training. You refer, and you do not diagnose.',
  },
  {
    ask: 'A company wants a walking program. Which goal is measurable and fair?',
    replies: ['Make staff healthier', 'Have everyone lose 5 pounds', 'Have 40 percent of staff log 10-minute walks on 3 days a week by week 12', 'Improve morale a lot'],
    right: 2,
    why: 'It has a share of people, a frequency and a date, so it can be counted, and it measures what staff do, not their bodies.',
  },
  {
    ask: 'A patient says she exercises 3 days a week for 25 minutes. What is her Exercise Vital Sign, and how does it compare with the 150-minute guideline?',
    replies: ['25 minutes a week, far below', '75 minutes a week, 75 short of it', '150 minutes a week, exactly at it', '75 minutes a week, above it'],
    right: 1,
    why: 'Days times minutes: 3 × 25 = 75 minutes a week. The target of 150 leaves a gap of 75.',
  },
  {
    ask: 'On the Timed Up and Go, a participant takes 11.2 seconds and another takes 14.0. Using the 12-second cut point, which statement is right?',
    replies: ['Both are at higher risk', 'Neither is at higher risk', 'The first is at higher risk', 'The second is at higher risk; the first is under the cut point'],
    right: 3,
    why: 'Twelve seconds or more suggests higher risk. 14.0 is over it and 11.2 is under it.',
  },
  {
    ask: 'Twelve people joined a program and 9 finished. The 9 added 30 minutes a week on average. Which sentence in the report is fairest?',
    replies: ['Of 12 joined, 9 finished and averaged 30 more minutes a week; no comparison group, so no proof of cause', 'The program caused everyone to add 30 minutes', 'Nine people proved that the program works', 'Thirty minutes a week is the guaranteed result'],
    right: 0,
    why: 'It reports both who joined and who finished, gives the number, and states the limit. The others overclaim cause or leave out drop-out.',
  },
];
