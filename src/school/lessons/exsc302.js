// EXSC 302 — Clinical Exercise Physiology. Professor Kwabena Dolphyne, the Devices
// Lab (the Apothecary Hall, Heartsease). Exercise as treatment: cardiac
// rehabilitation and the exercise ECG, diabetes and its medicines, lung disease
// and pulmonary rehabilitation, and cancer, bone and joint conditions. Its
// stations: 0 the demonstration table (the triage cards), 1 the signal bench
// (Marisol: a glucose monitor's trace), 2 the treadmill and monitors (Dev: the
// graded test, then the straw and the oximeter). Needs KIN 201 and HSCI 201.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'exsc302-1',
    title: 'Cardiac rehabilitation and the exercise ECG',
    minutes: 13,
    goals: [
      'Describe who joins cardiac rehab and its phases',
      'Set an exercise intensity with heart-rate reserve and the RPE scale',
      'Read the basics of an exercise test and name signs that stop it',
    ],
    steps: [
      {
        say: "Welcome to clinical exercise physiology. Here, exercise is a treatment, with a dose, a monitor and a doctor nearby. We begin with the heart.",
        board: {
          title: 'EXSC 302 · Lesson 1: Cardiac rehab',
          lines: [
            'Who goes to cardiac rehab, and the phases',
            'Setting the dose: heart-rate reserve and RPE',
            'The exercise ECG, step by step',
            'What stops a session',
          ],
        },
      },
      { say: 'After a heart attack, a stent, bypass surgery, valve surgery or with heart failure, a patient may be referred to cardiac rehabilitation.' },
      { say: 'Rehab combines supervised exercise, education about the heart and risk factors, and support. People in it live longer and return to life stronger.' },
      {
        say: 'It runs in phases. Phase 1 is in the hospital, Phase 2 is the supervised outpatient program, and Phase 3 is the long-term program afterward.',
        board: {
          title: 'The phases of cardiac rehab',
          lines: [
            'Phase 1: hospital. Sit up, stand, short walks',
            'Phase 2: supervised, with ECG monitoring',
            '   Often up to 36 sessions over about 12 weeks',
            'Phase 3: long-term, independent or community-based',
          ],
        },
      },
      { say: 'In Phase 2 you stand beside the patient. Their rhythm is on a screen, their blood pressure is checked, and you know their history before they walk in.' },
      {
        say: 'How hard to work? Heart-rate reserve is the usual method: the room between resting and maximum rate. Take a percent of it, add the resting rate back.',
        board: {
          title: 'Target heart rate (Karvonen)',
          lines: [
            'HRR = HRmax − HRrest',
            'Target = HRrest + (percent × HRR)',
            'Example: age 60, HRrest 70, HRmax est. 220 − 60 = 160',
            'HRR = 90. At 50%: 70 + 45 = 115 bpm',
          ],
        },
      },
      { say: 'The 220-minus-age formula is only an estimate, off by 10 or more beats for many people. A measured maximum from a test is better.' },
      { say: 'Many cardiac patients take beta blockers, which hold the heart rate down. Their heart rate can no longer be trusted as a guide, so we also use effort.' },
      {
        check: {
          ask: 'A patient on a beta blocker is told to stay at 60% of heart-rate reserve but her pulse barely rises. What should you rely on?',
          replies: [
            'Her rating of perceived exertion, about 11 to 14 on the 6–20 scale',
            'Raise the treadmill until the pulse reaches the number',
            'Stop the session, since the monitor must be wrong',
            'Her age-predicted maximum',
          ],
          right: 0,
          why: 'Beta blockers blunt the heart-rate response, so a heart-rate target can push her too hard. The Borg RPE scale, 11 to 14 for "fairly light" to "somewhat hard", fits her real effort.',
        },
      },
      {
        solve: {
          title: 'Find a target heart rate',
          prompt: 'A patient is 60. His resting heart rate is 70 and his maximum is estimated as 220 − age. Using `target = HRrest + percent × (HRmax − HRrest)`, what is his target at 60% of reserve?',
          answer: 124,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'HRmax = 220 − 60 = 160. HRR = 160 − 70 = 90.',
            '60% of 90 is 54. Add the resting rate of 70.',
          ],
          solution: 'HRmax = 160, so HRR = 160 − 70 = 90. 0.60 × 90 = 54. Target = 70 + 54 = 124 bpm.',
          after: 'In practice you give a range, like 115 to 130, and watch his effort and symptoms alongside it.',
        },
      },
      { say: 'Before rehab, a doctor often orders an exercise test: a graded treadmill walk with a 12-lead ECG, with blood pressure and symptoms checked each stage.' },
      {
        say: 'The most common protocol is Bruce. Every three minutes, the treadmill gets faster and steeper. Dev will take it with us now.',
        board: {
          title: 'The Bruce protocol (3 minutes each)',
          lines: [
            'Stage 1: 1.7 mph at 10% grade',
            'Stage 2: 2.5 mph at 12%',
            'Stage 3: 3.4 mph at 14%',
            'Stage 4: 4.2 mph at 16%',
          ],
        },
      },
      {
        lab: {
          title: 'A graded exercise test',
          at: 2,
          intro: 'Come over to the treadmill. Dev is wired for a practice test. Watch the screen and make the calls a clinician would.',
          steps: [
            {
              do: 'Record the baseline',
              see: 'Resting ECG, blood pressure and heart rate are written down first. A test is a comparison, so there must be a baseline to compare against.',
            },
            {
              do: 'Start stage 1',
              see: 'The belt moves at 1.7 mph on a 10% grade. Dev’s heart rate rises, his rhythm stays regular, and the blood pressure goes up a little at each stage, which is normal.',
            },
            {
              do: 'Watch the ST segment at stage 3',
              see: 'On the trace, the flat part after the spike dips below the baseline by 0.5 mm, then by 2 mm and slopes downward. This is a practice trace made to show a positive sign.',
            },
            {
              do: 'Name the finding',
              ask: 'A flat or downsloping dip of 1 mm or more in the ST segment during exercise suggests what?',
              replies: [
                'The heart muscle is not getting enough blood flow (ischemia)',
                'The patient is simply tired',
                'The electrodes are on backwards',
              ],
              right: 0,
              why: 'ST depression of 1 mm or more that is flat or sloping down suggests ischemia. It is a sign to report, and a doctor puts it together with symptoms and other findings.',
            },
            {
              do: 'Dev feels lightheaded',
              ask: 'Dev says he is dizzy, and his systolic pressure has fallen as the speed went up. What do you do?',
              replies: [
                'Stop the test and bring him down safely, and tell the doctor',
                'Go one more stage, since it is nearly done',
                'Tell him to breathe deeper and continue',
              ],
              right: 0,
              why: 'Dizziness and a drop in systolic blood pressure as the workload rises are reasons to stop the test at once. Slow the belt, keep him moving a moment to avoid fainting, then sit him down.',
            },
          ],
          record: 'In your own words: why does a test stop for dizziness even when the heart trace still looks fine?',
          after: 'The patient comes first, always. A test that ends early still gives the doctor useful information.',
        },
      },
      {
        say: 'Know the signs that stop any cardiac exercise session. A sudden change from how the patient was ten minutes before is the red flag.',
        board: {
          title: 'Stop and call for help',
          lines: [
            'Chest pain or pressure, or pain spreading to arm or jaw',
            'Dizziness, fainting, cold sweat, pale or gray skin',
            'Unusual breathlessness; irregular or racing pulse',
            'Systolic BP falls as effort rises; serious rhythm on the ECG',
          ],
        },
      },
      {
        check: {
          ask: 'A rehab patient suddenly says her chest feels tight and a pressure is spreading to her jaw. What first?',
          replies: [
            'Stop exercise, sit her down, and follow the emergency plan',
            'Ask her to push through the next minute',
            'Lower the grade and keep going',
            'Give her a glass of water and wait to see',
          ],
          right: 0,
          why: 'Chest pressure spreading to the jaw may be a heart attack. Stop, sit her down, call the emergency team. Never coach someone through it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we use perceived exertion as well as heart rate in cardiac rehab?',
          look: ['beta blocker', 'heart rate', 'effort', 'safe'],
          model: 'Medicines like beta blockers hold the heart rate down, so it no longer tracks effort. The RPE scale reflects how hard the patient feels they are working, so it keeps the dose safe and useful.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: the dose comes from a test, the session is watched, and the rule is simple. When something changes, stop first and sort it out second.' },
    ],
    recap: [
      'Cardiac rehab follows a heart event or surgery: Phase 1 in hospital, Phase 2 supervised outpatient (often 36 sessions), Phase 3 long-term.',
      'Target heart rate = HRrest + percent × (HRmax − HRrest). Where medicines blunt the pulse, use RPE (11–14 on the 6–20 scale).',
      'The exercise test raises workload in stages (Bruce: every 3 minutes); a flat or downsloping ST depression of 1 mm or more suggests ischemia.',
      'Stop for chest pain, dizziness, a falling blood pressure, unusual breathlessness or a serious rhythm, and call for help.',
    ],
    words: [
      { term: 'cardiac rehabilitation', means: 'a supervised program of exercise, education and support after a heart event or surgery' },
      { term: 'heart-rate reserve', means: 'maximum heart rate minus resting heart rate' },
      { term: 'RPE', means: 'rating of perceived exertion, the Borg scale from 6 to 20' },
      { term: 'beta blocker', means: 'a medicine that slows the heart and blunts its response to exercise' },
      { term: 'Bruce protocol', means: 'a treadmill test with 3-minute stages of increasing speed and grade' },
      { term: 'ST depression', means: 'a downward shift of the ECG’s ST segment, which can mean low blood flow to the heart' },
      { term: 'ischemia', means: 'too little blood flow for the tissue’s needs' },
    ],
    homework: {
      deed: 'Take your pulse at rest and after a brisk walk, then find your RPE',
      how: 'Count your pulse for 30 seconds and double it, resting in the morning for three days, and take the lowest. Then walk briskly for 10 minutes, take your pulse right after and write down how hard it felt on the 6–20 Borg scale. Work out 50% and 70% of your heart-rate reserve for your age.',
      link: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'exsc302-2',
    title: 'Diabetes, medicines and exercise safety',
    minutes: 13,
    goals: [
      'Explain how exercise changes blood sugar in type 1 and type 2 diabetes',
      'Say which medicines raise the risk of low blood sugar, and the rule of 15',
      'Make a safe call before a session from a glucose number',
    ],
    steps: [
      {
        say: 'Exercise is one of the best treatments for diabetes, and one of the few that can also cause an emergency. Today we do it safely.',
        board: {
          title: 'EXSC 302 · Lesson 2: Diabetes and exercise',
          lines: [
            'Type 1 and type 2 diabetes',
            'What exercise does to blood sugar',
            'Medicines: who is at risk of a low',
            'Before, during and after a session',
          ],
        },
      },
      { say: 'In type 1, the immune system destroys insulin-making cells, so insulin must be injected. In type 2, the body resists insulin and may make too little.' },
      { say: 'Muscle can pull sugar out of the blood while it is working, without needing much insulin. That is why exercise lowers blood sugar so well.' },
      { say: 'After a session, muscles stay more sensitive to insulin for a day or more. This is why training lowers a person’s average blood sugar over weeks.' },
      {
        say: 'The danger is a low. Hypoglycemia means blood glucose under 70 mg/dL. Under 54 is serious. It can come on during exercise, or hours afterward.',
        board: {
          title: 'Hypoglycemia',
          lines: [
            'Low: below 70 mg/dL · serious: below 54 mg/dL',
            'Shaky, sweaty, hungry, pounding heart, confused',
            'Rule of 15: 15 g fast carbohydrate, wait 15 min, recheck',
            'Repeat until above 70, then eat a snack if a meal is far off',
            'A glucose tablet, juice or regular soda is fast carbohydrate',
          ],
        },
      },
      {
        say: 'Who is at risk? People on insulin, and on sulfonylureas such as glipizide, which push insulin up whatever the sugar level is.',
        board: {
          title: 'Medicines and the risk of a low',
          lines: [
            'Insulin, sulfonylureas: higher risk of lows',
            'Metformin alone: lows are rare',
            'GLP-1 drugs alone: lows are rare; nausea possible',
            'SGLT2 inhibitors: dehydration, rare ketoacidosis',
            'Beta blockers: can hide the warning signs',
          ],
        },
      },
      { say: 'Metformin alone rarely causes a low. SGLT2 inhibitors carry a different risk: dehydration and, rarely, ketoacidosis. Learn each client’s list.' },
      {
        check: {
          ask: 'Which person is most at risk of a low blood sugar during a long run?',
          replies: [
            'A person on mealtime insulin who ran an hour after dosing',
            'A person taking metformin alone',
            'A person with no diabetes medicine who ate lunch',
            'A person whose only medicine is a GLP-1 drug',
          ],
          right: 0,
          why: 'Insulin lowers sugar while muscles also pull it in, so the two add up. Metformin alone and GLP-1 medicines rarely cause lows.',
        },
      },
      {
        say: 'You must also know what a number means. In the U.S., glucose is in mg/dL. In many countries it is mmol/L. To convert, divide by 18.',
        board: {
          title: 'Units and a pre-exercise check',
          lines: [
            'mg/dL ÷ 18 ≈ mmol/L   (126 mg/dL ≈ 7.0 mmol/L)',
            'Under 90 mg/dL: take 15–30 g carbohydrate first, then recheck',
            '90–150: a small carbohydrate snack is often enough',
            '150–250: usually fine to start',
            'Above 250 with ketones (type 1): hold off, per the care plan',
          ],
        },
      },
      {
        lab: {
          title: 'A glucose monitor on the bench',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has a practice trace from a continuous glucose monitor. Make the calls with her.',
          steps: [
            {
              do: 'Read the trace before the session',
              see: 'It shows 85 mg/dL with an arrow pointing down. The client is on insulin and plans a 45-minute jog in half an hour. This is a made-up practice case.',
            },
            {
              do: 'Decide what to do first',
              ask: 'Glucose is 85 and falling, and she is about to jog. What is the safest advice?',
              replies: [
                'Take 15–30 g of carbohydrate, recheck, and start when she is above target',
                'Start now, since it is above 70',
                'Take extra insulin to prepare',
              ],
              right: 0,
              why: 'Under about 90 and falling, a long jog is likely to drop her into a low. Carbohydrate first, then recheck. Extra insulin would make a low far more likely.',
            },
            {
              do: 'Move forward 20 minutes into the jog',
              see: 'The trace has dropped to 68 and she says she is shaky and sweaty. Those are the classic early signs of low blood sugar.',
            },
            {
              do: 'Choose the response',
              ask: 'She reads 68 and feels shaky. What do you do?',
              replies: [
                'Stop, give 15 g fast carbohydrate, recheck in 15 minutes',
                'Tell her to jog it off',
                'Give a chocolate bar and keep running',
              ],
              right: 0,
              why: 'This is the rule of 15. Fat in chocolate slows the sugar, so fast carbohydrate is better. She should not exercise until she is back in range.',
            },
            {
              do: 'Look at the night after',
              see: 'Late that night the trace slides down again, even with no extra insulin. Exercise keeps muscles soaking up sugar for many hours, so lows can come late.',
            },
          ],
          record: 'In your own words: why can a low blood sugar happen hours after a workout is over?',
          after: 'That is why people with diabetes plan: check before, during for long sessions, after, and again at bedtime.',
        },
      },
      { say: 'Beta blockers can mask the signs of a low, like a pounding heart and tremor. Sweating usually remains. These clients should check more often.' },
      { say: 'Insulin injected into a muscle you are about to use is absorbed faster and raises the risk of a low. A thigh before a run is a poor spot.' },
      {
        solve: {
          title: 'Convert a glucose reading',
          prompt: 'A client’s meter reads 126 mg/dL. A clinic abroad needs it in mmol/L. Divide by 18. What is the value?',
          answer: 7.0,
          tolerance: 0.1,
          unit: 'mmol/L',
          hints: [
            'The conversion is mg/dL ÷ 18 = mmol/L.',
            '126 ÷ 18 is 7.',
          ],
          solution: '126 ÷ 18 = 7.0 mmol/L. To go the other way multiply by 18: 7.0 × 18 = 126.',
          after: 'Know both units. A number read in the wrong unit can lead to a wrong call.',
        },
      },
      { say: 'Feet and eyes need care. Numb feet mean checking for blisters and wearing good shoes. Bleeding in the eye means avoiding heavy straining and jarring.' },
      {
        check: {
          ask: 'A client with type 2 diabetes takes only metformin and walks daily, and her pre-walk glucose is 140. What is the best action?',
          replies: [
            'She can walk; lows are unlikely with metformin alone',
            'She must eat 60 g of carbohydrate first',
            'She must stop and test ketones',
            'She should skip it until she is under 100',
          ],
          right: 0,
          why: '140 is in a fine range, and metformin alone rarely causes lows. The advice changes for insulin or sulfonylureas, high readings with ketones, or a low reading.',
        },
      },
      {
        note: {
          prompt: 'Write the rule of 15 in your own words, and where you would keep fast sugar during a session.',
          example: 'If under 70 take 15 g of fast sugar, wait 15 minutes, check again. Keep juice or glucose tablets in the gym bag.',
        },
      },
      { pause: PAUSE },
      { say: "Remember your role. The client's doctor sets the medicine plan. You learn it, you ask about it, and you plan the session around it." },
    ],
    recap: [
      'Exercise lowers blood sugar because working muscle takes up glucose, and training improves insulin sensitivity for a day or more.',
      'Low blood sugar is under 70 mg/dL. Treat with the rule of 15: 15 g fast carbohydrate, wait 15 minutes, recheck.',
      'Insulin and sulfonylureas carry the highest risk of a low; metformin and GLP-1 drugs rarely cause one; beta blockers can hide the signs.',
      'Check glucose before, during long sessions and after; lows can come hours later. Convert mg/dL to mmol/L by dividing by 18.',
    ],
    words: [
      { term: 'hypoglycemia', means: 'low blood glucose, below 70 mg/dL' },
      { term: 'rule of 15', means: '15 g of fast carbohydrate, wait 15 minutes, recheck, repeat' },
      { term: 'sulfonylurea', means: 'a diabetes pill that raises insulin release and so can cause lows' },
      { term: 'SGLT2 inhibitor', means: 'a diabetes medicine that makes the kidneys pass sugar; dehydration and ketoacidosis are risks' },
      { term: 'ketones', means: 'acids the body makes when it lacks insulin; high levels signal danger in type 1 diabetes' },
      { term: 'continuous glucose monitor', means: 'a sensor that reads glucose every few minutes and shows trends' },
      { term: 'insulin sensitivity', means: 'how well the body’s cells respond to insulin' },
    ],
    homework: {
      deed: 'Write a one-page exercise safety plan for a person with diabetes',
      how: 'Imagine a client with type 1 diabetes on insulin who wants to start jogging. On one page write: what to check before, the glucose ranges that mean start, snack or wait, what to carry, the signs of a low and what to do, and when to call the doctor. Check your plan against the American Diabetes Association’s guidance.',
      link: 'https://diabetes.org/health-wellness/fitness',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'exsc302-3',
    title: 'Lung disease and pulmonary rehabilitation',
    minutes: 13,
    goals: [
      'Tell asthma from COPD and read an FEV1/FVC ratio',
      'Adjust a session for exercise-induced asthma',
      'Describe pulmonary rehab, pursed-lip breathing and oxygen-level limits',
    ],
    steps: [
      {
        say: 'Breathlessness limits more people than any other symptom. Today: asthma and COPD, how to measure them, and how to make exercise safe and useful.',
        board: {
          title: 'EXSC 302 · Lesson 3: Lungs and rehab',
          lines: [
            'Asthma and COPD, side by side',
            'Spirometry: FEV1 and FVC',
            'Exercise-induced asthma',
            'Pulmonary rehab and oxygen-level limits',
          ],
        },
      },
      { say: 'In asthma, the airways narrow and swell, often in response to a trigger. The narrowing is usually reversible, by itself or with a rescue inhaler.' },
      { say: 'COPD, chronic obstructive pulmonary disease, includes chronic bronchitis and emphysema. Smoking is the main cause. The limit is not fully reversible.' },
      {
        say: 'Spirometry measures it. The patient breathes in fully and blows out hard. FVC is the total blown out. FEV1 is how much comes out in the first second.',
        board: {
          title: 'Spirometry',
          lines: [
            'FVC = forced vital capacity (the total air blown out)',
            'FEV1 = the amount blown out in the first second',
            'Ratio FEV1/FVC below 0.70 after a bronchodilator → COPD',
            'Healthy adults blow out most of their air in one second',
          ],
        },
      },
      {
        solve: {
          title: 'Read the ratio',
          prompt: 'A patient’s spirometry after a bronchodilator shows FEV1 = 2.1 L and FVC = 3.5 L. What is the FEV1/FVC ratio, written as a decimal?',
          answer: 0.60,
          tolerance: 0.01,
          hints: [
            'Divide FEV1 by FVC.',
            '2.1 ÷ 3.5 = 0.6. Is that above or below 0.70?',
          ],
          solution: '2.1 ÷ 3.5 = 0.60. This is below 0.70, which fits airflow obstruction such as COPD, when it persists after a bronchodilator.',
          after: 'The ratio shows the pattern. How severe it is comes from FEV1 compared with what is predicted for the person.',
        },
      },
      {
        say: 'COPD severity is graded by FEV1 as a percent of what is predicted for the person. Lower means more severe.',
        board: {
          title: 'COPD severity (GOLD grades)',
          lines: [
            'Grade 1, mild: FEV1 80% of predicted or more',
            'Grade 2, moderate: 50–79%',
            'Grade 3, severe: 30–49%',
            'Grade 4, very severe: under 30%',
          ],
        },
      },
      { say: 'Breathlessness itself is rated by the patient on a 0 to 10 scale. Rehab often aims for a 3 or 4, moderate to somewhat severe, during exercise.' },
      {
        lab: {
          title: 'Breathing through a straw',
          at: 2,
          intro: 'Come over to the treadmill. Dev will walk with a narrow straw in his mouth, to feel what airflow limits do. Watch the monitor.',
          steps: [
            {
              do: 'Dev walks, breathing normally',
              see: 'At 2 mph his oxygen saturation reads 98%, his breathing is easy, and breathlessness is 1 out of 10: barely noticeable.',
            },
            {
              do: 'Give him the straw',
              see: 'He slows within seconds, breathes faster and shallower, and says it feels like he cannot get enough air. The airflow, not his fitness, is the limit.',
            },
            {
              do: 'Choose the first response',
              ask: 'Dev is too breathless to continue steadily. What fits a person with COPD?',
              replies: [
                'Shorter bouts with rests in between (interval training)',
                'Stop exercise completely forever',
                'Push through for the full 30 minutes',
              ],
              right: 0,
              why: 'Short bouts with rest let a patient do the same total work with less breathlessness. Intervals are a standard tool in pulmonary rehab.',
            },
            {
              do: 'Teach pursed-lip breathing',
              see: 'Breathe in through the nose for 2 counts, then out slowly through pursed lips for about 4. Dev’s breathing slows and he walks farther. Slow outbreaths hold the airways open.',
            },
            {
              do: 'Read the oximeter',
              ask: 'In COPD, most programs ask for the oxygen saturation to stay at or above what level?',
              replies: ['88%', '99%', '75%'],
              right: 0,
              why: 'Most programs keep saturation at or above 88% in COPD, and stop or add oxygen below it. Check the medical plan, since the exact limit comes from the doctor.',
            },
          ],
          record: 'In your own words: how does pursed-lip breathing help someone with COPD?',
          after: 'You felt a taste of it. The point of rehab is to make the same work feel easier.',
        },
      },
      { say: 'Now asthma and exercise. Many patients have exercise-induced bronchoconstriction: airways narrow 5 to 15 minutes into hard effort, or just after.' },
      {
        say: 'Cold, dry air and heavy mouth breathing make it worse. Swimming, in warm moist air, is usually easiest. A few steps prevent most episodes.',
        board: {
          title: 'Exercise and asthma',
          lines: [
            'Use the rescue inhaler as prescribed, often ~15 min before',
            'Warm up 10–15 min; build intensity slowly',
            'Cover mouth and nose in the cold; avoid known triggers',
            'Keep the inhaler within reach; know how to use it',
          ],
        },
      },
      {
        check: {
          ask: 'A teenage runner with asthma will race outdoors tomorrow in cool, dry air. What is the most useful advice?',
          replies: [
            'Follow the doctor’s plan for the inhaler, warm up well, and keep the inhaler close',
            'Skip the warm-up so as not to tire the lungs',
            'Avoid all exercise',
            'Take extra inhaler doses whenever she likes',
          ],
          right: 0,
          why: 'A pre-exercise inhaler as prescribed, a gradual warm-up and a rescue inhaler nearby let most people with asthma exercise safely. Do not change the dose yourself.',
        },
      },
      { say: 'Pulmonary rehab is a structured program, often two or three sessions a week for six to twelve weeks: exercise, education, and breathing skills.' },
      { say: 'It does not repair the lungs. It builds stronger limbs, calmer breathing and confidence, so the same task leaves a patient less breathless.' },
      { say: 'Keep a record of each session: how far, how breathless, and the lowest oxygen reading. That record is how the team adjusts the plan.' },
      {
        check: {
          ask: 'A COPD patient’s oxygen saturation falls to 85% during a walk and she is very short of breath. What do you do?',
          replies: [
            'Stop, rest and slow breathing, recheck, then follow the oxygen plan or call the clinic',
            'Tell her to walk faster to improve it',
            'Ignore it, since lungs are damaged anyway',
            'Take the oximeter off to avoid worry',
          ],
          right: 0,
          why: 'A reading below the plan’s limit with severe breathlessness is a stop sign. Rest, slow breathing and recheck, then use the oxygen order or call the team if it does not recover.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is asthma different from COPD, and how does that change what you do?',
          look: ['reversible', 'trigger', 'inhaler', 'rehab'],
          model: 'Asthma narrowing usually reverses and comes with triggers, so the plan is warm-up, a pre-exercise inhaler and avoiding triggers. COPD obstruction is not fully reversible, so rehab builds strength and breathing skills and watches oxygen levels.',
        },
      },
      { pause: PAUSE },
      { say: 'Whatever the lung disease, the guide is the same: watch symptoms and oxygen, follow the medical plan, and help the person do more with less breath.' },
    ],
    recap: [
      'Asthma narrowing is usually reversible and trigger-driven; COPD is mostly from smoking and not fully reversible.',
      'Spirometry: an FEV1/FVC ratio below 0.70 after a bronchodilator means obstruction; severity comes from FEV1 percent predicted.',
      'For exercise-induced asthma: warm up, use the rescue inhaler as prescribed, avoid cold dry air, keep the inhaler close.',
      'Pulmonary rehab uses intervals, pursed-lip breathing and oxygen limits (often 88% or higher in COPD) to reduce breathlessness.',
    ],
    words: [
      { term: 'COPD', means: 'chronic obstructive pulmonary disease: airflow limit, mostly from smoking, not fully reversible' },
      { term: 'spirometry', means: 'a breathing test measuring how much air and how fast it is blown out' },
      { term: 'FEV1', means: 'forced expiratory volume in one second' },
      { term: 'FVC', means: 'forced vital capacity: the total air forcibly blown out' },
      { term: 'bronchodilator', means: 'a medicine, often an inhaler, that opens the airways' },
      { term: 'pursed-lip breathing', means: 'breathing out slowly through pursed lips to keep the airways open' },
      { term: 'pulmonary rehabilitation', means: 'a program of exercise, education and breathing skills for chronic lung disease' },
    ],
    homework: {
      deed: 'Learn pursed-lip breathing and try it on a staircase',
      how: 'Practice pursed-lip breathing for five minutes: in through the nose for 2 counts, out through pursed lips for 4. Then climb one flight of stairs once breathing normally and once with pursed-lip breathing. Note which felt easier and rate each from 0 to 10 on the breathlessness scale.',
      link: 'https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'exsc302-4',
    title: 'Cancer, bone and joint conditions',
    minutes: 13,
    goals: [
      'Explain why exercise is recommended during and after cancer treatment, and its precautions',
      'Read a bone density T-score and plan safe exercise for osteoporosis',
      'Adjust a session for arthritis and make a stop-or-go decision',
    ],
    steps: [
      {
        say: 'Last of the clinical groups. For decades, patients with cancer or weak bones were told to rest. The evidence now says: move, carefully.',
        board: {
          title: 'EXSC 302 · Lesson 4: Cancer, bone and joints',
          lines: [
            'Exercise during and after cancer treatment',
            'Bone density and osteoporosis',
            'Osteoarthritis and joint replacement',
            'A final triage: stop, change or go',
          ],
        },
      },
      { say: 'For most people with cancer, exercise during and after treatment is safe and helps. It reduces fatigue and improves fitness, mood and daily function.' },
      { say: 'Guidelines aim for the healthy-adult targets where possible: about 150 minutes a week of moderate aerobic work and two days of strength training.' },
      { say: 'But treatment changes the body, so every program starts with the oncology team, and the plan adapts to the patient on that day.' },
      {
        say: 'Know the main precautions. Each one comes from something treatment does to the body.',
        board: {
          title: 'Cancer: precautions',
          lines: [
            'Low blood counts: anemia → fatigue and breathlessness',
            'Low white cells or fever 100.4 °F+ → no exercise, call team',
            'Low platelets → bleeding risk; avoid heavy or contact work',
            'Bone metastases → no high impact; physician clearance',
            'Neuropathy → balance risk; port or lymph swelling → care',
          ],
        },
      },
      { say: 'A fever of 100.4 degrees or higher during treatment can mean a serious infection. The patient should call the care team, not exercise.' },
      { say: 'Lymphedema is swelling after lymph nodes are removed or treated. Slow, gradual strength training is safe for most, with a sleeve if prescribed.' },
      {
        check: {
          ask: 'A patient in chemotherapy arrives with a temperature of 100.6 °F and says she feels fine. What do you do?',
          replies: [
            'Do not exercise; tell her to call her care team right away',
            'Do a light session, since she feels fine',
            'Double her fluids and carry on',
            'Test her grip strength first',
          ],
          right: 0,
          why: 'A fever of 100.4 °F or more on chemotherapy can be a sign of serious infection. It is an urgent call to the team, even if she feels well.',
        },
      },
      { say: 'Now bones. A DXA scan measures bone density, reported as a T-score: standard deviations from a healthy young adult’s average.' },
      {
        say: 'A T-score of −1.0 or higher is normal. From −1.0 to −2.5 is low bone mass. At −2.5 or lower it is osteoporosis.',
        board: {
          title: 'The T-score',
          lines: [
            'T = (patient BMD − young adult mean) ÷ standard deviation',
            'Normal: −1.0 or higher',
            'Low bone mass: −1.0 to −2.5',
            'Osteoporosis: −2.5 or lower',
          ],
        },
      },
      {
        solve: {
          title: 'Find a T-score',
          prompt: 'A patient’s hip bone mineral density is 0.70 g/cm². The young adult mean is 1.00 and the standard deviation is 0.12. What is the T-score? Use `(0.70 − 1.00) ÷ 0.12`.',
          answer: -2.5,
          tolerance: 0.05,
          hints: [
            'The top of the fraction is 0.70 − 1.00 = −0.30.',
            '−0.30 ÷ 0.12 = ? Compare with −2.5.',
          ],
          solution: '(0.70 − 1.00) ÷ 0.12 = −0.30 ÷ 0.12 = −2.5. A T-score of −2.5 is the cut-off for osteoporosis.',
          after: 'Just at the line, which is why the doctor looks at risk factors and not at the number alone.',
        },
      },
      { say: 'In osteoporosis, weight-bearing and resistance exercise load bone and slow its loss. Balance training prevents falls, and falls are what break hips.' },
      { say: 'Avoid loaded forward bending and twisting of the spine, like sit-ups and toe touches. They squeeze the front of the vertebrae. Keep the spine neutral.' },
      {
        say: 'Joints now. In osteoarthritis the cartilage wears and the joint hurts. Exercise is first-line treatment: it strengthens the muscles around the joint.',
        board: {
          title: 'Arthritis and joint replacement',
          lines: [
            'Prefer low-impact: walking, cycling, swimming, strength',
            'Mild to moderate soreness is OK; pain after 2 hours is too much',
            'Swollen, hot, red joint (flare): rest and gentle motion only',
            'After joint replacement: follow the surgeon’s precautions',
          ],
        },
      },
      {
        lab: {
          title: 'Triage cards: stop, change or go',
          at: 0,
          intro: 'Come over to the demonstration table. I have client cards from a clinic day. Decide for each one: stop, change the session, or go.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: 'A woman with osteoporosis (T −2.8) wants sit-ups and toe touches. What do you do?',
              replies: [
                'Change it: back-friendly strength and balance, spine neutral',
                'Go ahead, since exercise strengthens bone',
                'Stop all exercise',
              ],
              right: 0,
              why: 'Loaded spinal flexion can crush weak vertebrae. Swap in hip hinges, wall presses and balance work that load bone without bending the spine.',
            },
            {
              do: 'Pick up the second card',
              ask: 'A man with knee arthritis has mild ache when walking and no swelling. Today’s plan is a 20-minute walk. What do you do?',
              replies: ['Go, and check for pain two hours later', 'Stop: any ache is a warning', 'Change to running'],
              right: 0,
              why: 'Mild to moderate ache without swelling is expected, and walking helps the joint. If pain is worse two hours later, ease off next time.',
            },
            {
              do: 'Pick up the third card',
              ask: 'A cancer patient has a new, sharp pain in the thigh bone and a known bone metastasis there. What do you do?',
              replies: [
                'Stop and refer to the physician before any further exercise',
                'Switch to heavy leg presses',
                'Go, but with lighter weights',
              ],
              right: 0,
              why: 'New pain over a bone metastasis can signal a weakened bone at risk of fracture. Heavy or impact loading is not safe until the doctor clears it.',
            },
            {
              do: 'Pick up the fourth card',
              ask: 'A woman has had a hip replacement 8 weeks ago and the surgeon left no new restrictions. What do you do?',
              replies: [
                'Go, using the surgeon’s earlier precautions as a guide',
                'Stop, because joint replacements never exercise',
                'Change to deep squats with a twist',
              ],
              right: 0,
              why: 'Most people progress after joint replacement. Follow what the surgeon said, since precautions depend on the surgical approach.',
            },
          ],
          record: 'In your own words: what question do you ask before every session with a client who has a condition?',
          after: 'Ask how they feel today, check the medical plan, and decide to stop, change or go. That is the whole job.',
        },
      },
      {
        check: {
          ask: 'Which exercise is a safe choice to load the bones of a person with osteoporosis?',
          replies: [
            'Standing wall presses and walking with a neutral spine',
            'Full sit-ups on the floor',
            'Toe touches with a twist',
            'Heavy loaded forward bends',
          ],
          right: 0,
          why: 'Weight-bearing and resistance work with a neutral spine loads bone safely. The other options flex or twist the loaded spine, which can fracture a weak vertebra.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we adjust exercise for each client’s condition, and what are two signs that stop any session?',
          look: ['medical plan', 'symptoms', 'stop', 'fever'],
          model: 'Each condition changes what the body can safely do, so we start from the medical plan and how the client feels today. Chest pain, dizziness, a fever, new bone pain or severe breathlessness are signs to stop and call for help.',
        },
      },
      { pause: PAUSE },
      { say: 'The thread through all four lessons: exercise helps nearly everyone, the dose depends on the person, and you stop when the body says so.' },
    ],
    recap: [
      'Exercise during and after cancer treatment is generally safe and helpful once the oncology team agrees; fever of 100.4 °F or more: call the team.',
      'Other cancer precautions: low platelets, anemia, bone metastases, neuropathy and lymphedema each change the plan.',
      'A T-score of −2.5 or lower is osteoporosis. Load bone with weight-bearing and resistance work, train balance, and avoid loaded spine flexion.',
      'In osteoarthritis, low-impact exercise is first-line. Pain lasting past 2 hours, swelling or a flare means ease off.',
    ],
    words: [
      { term: 'DXA scan', means: 'a low-dose X-ray scan that measures bone mineral density' },
      { term: 'T-score', means: 'how far a bone density is from a young healthy adult’s average, in standard deviations' },
      { term: 'osteoporosis', means: 'a bone disease of low density and fracture risk; T-score −2.5 or lower' },
      { term: 'lymphedema', means: 'swelling from fluid trapped after lymph nodes are removed or damaged' },
      { term: 'neuropathy', means: 'nerve damage that causes numbness or weakness, often in the feet' },
      { term: 'osteoarthritis', means: 'wear of joint cartilage causing pain and stiffness' },
      { term: 'metastasis', means: 'cancer that has spread to another part of the body' },
    ],
    homework: {
      deed: 'Build a safe weekly exercise plan for an older adult with weak bones',
      how: 'Write a one-week plan for a 70-year-old with osteoporosis and mild knee arthritis. Include three weight-bearing sessions, two strength sessions, daily balance work and a list of at least four movements to avoid. Add a stop list of signs to call the doctor. Compare it with the Bone Health and Osteoporosis Foundation’s exercise advice.',
      link: 'https://www.bonehealthandosteoporosis.org/preventing-fractures/exercise-for-healthy-bones/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'exsc302-5',
    title: 'Dosing a cardiac session, step by step',
    minutes: 13,
    goals: [
      'Build a target heart-rate range from reserve and check your arithmetic',
      'Shape a session: warm-up, main work, cool-down',
      'Set the ceiling for a patient on a beta blocker or with angina',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned the formula. Now you will use it on real patients until you can do it fast and catch your own mistakes.',
        board: {
          title: 'EXSC 302 · Lesson 5: Dosing a cardiac session',
          lines: [
            'A session has a shape: warm-up, main work, cool-down',
            'A worked range, then two for you',
            'Slips that cost patients, and how to catch them',
            'Beta blockers and angina change the ceiling',
          ],
        },
      },
      { say: 'Think of a session as a dose of medicine. Dose means how often, how hard, how long and what type. Write all four down for every patient.' },
      {
        say: 'Every cardiac session has the same three parts. Skipping the ends is the quickest way to cause trouble.',
        board: {
          title: 'The shape of a cardiac session',
          lines: [
            'Warm-up: 5 to 10 minutes, easy and gradual',
            'Main work: often 20 to 40 minutes, built up over weeks',
            'Cool-down: 5 to 10 minutes of slow walking',
            'Resistance work only once the care team clears it',
          ],
        },
      },
      { say: 'The warm-up gives the heart’s own blood supply time to open up. A cold start asks a narrowed artery for sudden extra flow.' },
      { say: 'The cool-down matters because blood pools in the legs after hard work. Stopping dead can drop the pressure and leave a patient faint.' },
      {
        say: 'Here is a worked range. Mr. Ortiz is 64, with a resting heart rate of 72. His doctor wants 40 to 60 percent of heart-rate reserve.',
        board: {
          title: 'Worked case: Mr. Ortiz',
          lines: [
            'HRmax ≈ 220 − 64 = 156',
            'HRR = 156 − 72 = 84',
            '40%: 72 + 0.40 × 84 = 105.6, so about 106',
            '60%: 72 + 0.60 × 84 = 122.4, so about 122',
            'Range given to the patient: 106 to 122 bpm',
          ],
        },
      },
      { say: 'Round to whole beats and always give a range. A pulse is never one exact number, and a range lets the patient settle into a comfortable spot.' },
      {
        solve: {
          title: 'Your first range',
          prompt: 'Mrs. Hayes is 58, with a resting heart rate of 64. Estimate HRmax as 220 − age. What is her target at 50% of heart-rate reserve?',
          answer: 113,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'HRmax = 220 − 58 = 162. Then HRR = 162 − 64.',
            'HRR is 98. Half of 98 is 49.',
          ],
          solution: 'HRmax = 162, HRR = 162 − 64 = 98. 0.50 × 98 = 49. Target = 64 + 49 = 113 bpm.',
          after: 'Good. Notice that you checked it falls between her resting rate and her maximum. Always do that last step.',
        },
      },
      {
        say: 'Here are the slips I see most. Learn them now and you will catch them in your own work.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Forgetting to add the resting rate back',
            'Taking a percent of HRmax instead of the reserve',
            'Trusting 220 − age for a patient on a beta blocker',
            'Giving one number instead of a range',
          ],
        },
      },
      {
        check: {
          ask: 'A trainee finds a target for 60% reserve as 0.60 × 90 = 54 bpm. The patient rests at 70. What went wrong?',
          replies: [
            'She forgot to add back the resting rate of 70, so the target is 124',
            'Nothing; 54 is a safe, conservative target',
            'She should have used 60% of the maximum instead',
            'She should have subtracted the resting rate again',
          ],
          right: 0,
          why: 'Reserve is only the room above rest. Add the resting rate back: 70 + 54 = 124. A target of 54 is below the resting pulse, which is the clue that something is wrong.',
        },
      },
      { say: 'Now a patient on a beta blocker. Her pulse is blunted, so the formula’s maximum is wrong. Use a peak measured on her medicine, if there is one.' },
      {
        say: 'With no test, many programs use effort instead, or the resting rate plus 20 to 30 beats. Either way, the patient’s feeling is your safety check.',
        board: {
          title: 'When the pulse is blunted',
          lines: [
            'Best: a peak heart rate measured on her medicine',
            'Otherwise: RPE of 11 to 14 on the 6 to 20 scale',
            'Some programs: resting rate + 20 to 30 beats',
            'Angina: stay about 10 beats below where symptoms began',
          ],
        },
      },
      { say: 'For a patient with angina, the exercise test shows the heart rate where the ECG changed or chest pain began. Training stays well under it.' },
      {
        solve: {
          title: 'Set a ceiling',
          prompt: 'On his exercise test, a patient’s ST segment began to fall at 128 bpm. His program keeps training 10 beats below that point. What is his ceiling?',
          answer: 118,
          unit: 'bpm',
          hints: [
            'The ceiling is the threshold minus 10 beats.',
            '128 − 10.',
          ],
          solution: 'The ischemic threshold is 128 bpm. Ten beats below it is 118 bpm, so he trains at or under 118.',
          after: 'The ceiling beats any percent-of-reserve target. When they disagree, the lower number wins.',
        },
      },
      {
        lab: {
          title: 'Setting a range on a beta blocker',
          at: 2,
          intro: 'Come over to the treadmill and monitors. Dev is a practice patient on a beta blocker. Set his session the way a clinic would.',
          steps: [
            {
              do: 'Read the intake sheet',
              see: 'Dev is 62, resting pulse 68, blood pressure 126 over 78. He had a stent and takes metoprolol, a beta blocker. His test showed no ST changes and a peak pulse of 118 on his medicine. This is a made-up case.',
            },
            {
              do: 'Choose his maximum',
              ask: 'Which maximum do you use for his heart-rate reserve?',
              replies: [
                '158, from 220 − 62',
                '118, measured on his medicine',
                'Whichever number is higher',
              ],
              right: 1,
              why: 'His medicine holds the pulse down, so the age formula overshoots by 40 beats. The measured peak is the honest ceiling for his heart.',
            },
            {
              do: 'Work out 40 to 60 percent',
              ask: 'With a rest of 68 and a peak of 118, what range is 40 to 60 percent of reserve?',
              replies: [
                '100 to 110 bpm',
                '88 to 98 bpm',
                '70 to 80 bpm',
              ],
              right: 1,
              why: 'HRR is 118 − 68 = 50. Forty percent is 20, and sixty percent is 30. Adding back 68 gives 88 to 98 bpm.',
            },
            {
              do: 'Start the walk',
              see: 'After a 5-minute warm-up Dev’s pulse sits at 92 and he calls it 12, fairly light. His blood pressure rises a little and the rhythm is regular. Heart rate and effort agree.',
            },
            {
              do: 'Finish the session',
              ask: 'Why does Dev walk slowly for 5 minutes at the end instead of stopping?',
              replies: [
                'To burn extra calories',
                'To let the monitor reset',
                'Blood pooled in his legs needs time to return, so his pressure does not drop',
              ],
              right: 2,
              why: 'Stopping suddenly leaves blood in the legs and can make a patient faint. A slow cool-down brings the pulse and pressure down together.',
            },
          ],
          record: 'In your own words: why did you use his measured peak and not 220 minus age?',
          after: 'You set the dose from his own heart, not from an average. That habit is what keeps patients safe.',
        },
      },
      {
        check: {
          ask: 'A patient’s computed range is 110 to 125, but her angina began at 112 on her test. What do you do?',
          replies: [
            'Use the range as computed, since it is a standard formula',
            'Aim for 125 so she gets the full benefit',
            'Keep her well under 112 and ask the team to confirm the ceiling',
            'Stop her exercise program entirely',
          ],
          right: 2,
          why: 'The symptom threshold beats any formula. Training stays about 10 beats below where angina began, and the team confirms the number.',
        },
      },
      {
        note: {
          prompt: 'Write your own pocket checklist for dosing a cardiac session, in five lines or fewer.',
          example: '1. Medicines? 2. Measured peak or ceiling? 3. Range, rounded. 4. Is it between rest and max? 5. Warm-up and cool-down on the plan.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Dose it, check it, then watch the patient. The number gets you started. The person in front of you decides how the session goes.' },
    ],
    recap: [
      'A session has three parts: a 5 to 10 minute warm-up, main work, and a 5 to 10 minute cool-down.',
      'Target = resting rate + percent × reserve. Round, give a range, and check that it sits between resting and maximum.',
      'On a beta blocker, use a peak measured on the medicine, or RPE 11 to 14, instead of 220 minus age.',
      'With angina, the symptom threshold sets the ceiling, about 10 beats below it, and the lower number always wins.',
    ],
    words: [
      { term: 'dose', means: 'how often, how hard, how long and what type of exercise' },
      { term: 'warm-up', means: 'easy, gradual movement at the start that lets the heart and muscles adjust' },
      { term: 'cool-down', means: 'slow movement at the end that lets pulse and blood pressure settle' },
      { term: 'ceiling', means: 'the highest heart rate a patient may train at' },
      { term: 'angina', means: 'chest pain or pressure from too little blood flow to the heart muscle' },
      { term: 'metoprolol', means: 'a common beta blocker that slows the heart' },
    ],
    homework: {
      deed: 'Work three target heart-rate ranges and spot the planted mistakes',
      how: '1. On paper, work out the 40–60% reserve range for three made-up patients: age 55 resting 66; age 70 resting 78; age 45 resting 58. 2. Ask a friend to write a fourth with one deliberate slip and find it. 3. For each, write a one-line check that it falls between resting and maximum. 4. Keep the page as a worksheet you can show.',
      link: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'exsc302-6',
    title: 'Planning a diabetes session around the number',
    minutes: 13,
    goals: [
      'Use glucose, trend, medicine and timing to plan a session',
      'Convert units and read a short log without slips',
      'Plan for the hours after a session as well as before',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned the thresholds. Today you will use them on cases, in a fixed order, until the order is automatic.',
        board: {
          title: 'EXSC 302 · Lesson 6: Planning around the number',
          lines: [
            'Three questions before every session',
            'The same number can mean different plans',
            'Slips to catch',
            'The hours after the session',
          ],
        },
      },
      {
        say: 'Before any session with a client who has diabetes, ask three questions, always in this order.',
        board: {
          title: 'Three questions',
          lines: [
            '1. What is the glucose now, and which way is it heading?',
            '2. Which medicines, and when was the last dose?',
            '3. What will the session be: type, length, intensity?',
          ],
        },
      },
      { say: 'Trend matters as much as the number. A reading of 100 that is steady and a reading of 100 with a falling arrow are different clients.' },
      { say: 'Here is a worked case. Sam has type 1 diabetes and wears an insulin pump. His glucose is 112 and steady, and he plans a 30-minute brisk walk.' },
      {
        say: 'He sits in the 90 to 150 band. Moderate exercise tends to lower glucose, so a small carbohydrate snack first is the usual plan, then a recheck.',
        board: {
          title: 'Worked case: Sam',
          lines: [
            'Glucose 112, steady. Pump on. 30 minutes brisk walking.',
            'Band: 90 to 150, so a small carbohydrate snack first',
            'Glucose tablets or juice on hand during the walk',
            'Recheck at 30 minutes, then again afterward',
          ],
        },
      },
      {
        say: 'Intensity changes the story. A short all-out sprint can briefly raise glucose, as stress hormones push sugar out of the liver. It may fall later.',
        board: {
          title: 'Same number, different exercise',
          lines: [
            'Long, steady, moderate: glucose tends to fall',
            'Short and very hard: may rise first, then fall later',
            'Insulin peaking in the body: lows are likelier',
            'A client’s own pattern is the best guide',
          ],
        },
      },
      { say: 'Timing of insulin matters too. Mealtime insulin is working hardest a couple of hours after the dose, and exercise then stacks onto it.' },
      { say: 'Insulin pumps deliver a steady trickle all day. Ask the client and the clinic how the pump is set for exercise, and never change it yourself.' },
      {
        solve: {
          title: 'Convert a low reading',
          prompt: 'A meter reads 63 mg/dL. Divide by 18 to convert. What is that in mmol/L, to one decimal place?',
          answer: 3.5,
          tolerance: 0.1,
          unit: 'mmol/L',
          hints: [
            'mg/dL ÷ 18 gives mmol/L.',
            '63 ÷ 18.',
          ],
          solution: '63 ÷ 18 = 3.5 mmol/L. That is under 70 mg/dL, so it is a low and the rule of 15 applies.',
          after: 'Clients who travel read meters in both units, so be ready to convert either way.',
        },
      },
      {
        say: 'These are the slips to look out for when you read a case or a log.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Treating a low with chocolate: fat slows the sugar',
            'Skipping the 15-minute recheck',
            'Reading the number and ignoring the trend arrow',
            'No fast carbohydrate within reach during the session',
            'Forgetting the night: lows can come hours later',
          ],
        },
      },
      {
        check: {
          ask: 'A client with type 1 diabetes reads 200 mg/dL, feels well, and plans a 30-minute walk. No ketone test is flagged by her plan. What fits?',
          replies: [
            'Usually fine to start, with carbohydrate in reach and a recheck later',
            'Cancel the session, because 200 is too high for any exercise',
            'Take extra insulin before walking',
            'Eat a large meal first',
          ],
          right: 0,
          why: 'The 150 to 250 band is usually fine to start. The care plan decides whether ketones need testing. Extra insulin without direction would raise the risk of a low.',
        },
      },
      { say: 'One more habit: for clients with numb feet, check shoes and feet before and after. A blister they cannot feel can become a wound.' },
      { say: 'Logs tell stories. A week of numbers before and after sessions shows patterns no single reading can, and it is what the clinic wants to see.' },
      {
        solve: {
          title: 'Read a short log',
          prompt: 'Five pre-walk readings (mg/dL): 95, 140, 82, 160, 86. Under 90 means carbohydrate first. How many of the five starts called for carbohydrate first?',
          answer: 2,
          hints: [
            'Look for readings under 90.',
            '82 and 86 are under 90. Is 95?',
          ],
          solution: 'Only 82 and 86 are under 90, so two starts called for carbohydrate first. 95 is above the line, so it does not.',
          after: 'Logs show patterns. Two of five low starts is worth a message to the clinic.',
        },
      },
      {
        lab: {
          title: 'Plan a ride from the trace',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has a continuous glucose monitor trace for a made-up client. Plan the session from it.',
          steps: [
            {
              do: 'Read the case',
              see: 'The client has type 1 diabetes and uses mealtime insulin. Her glucose is 128 and level. She took insulin with lunch 90 minutes ago and plans a 50-minute bike ride.',
            },
            {
              do: 'Name the risk',
              ask: 'What is the main risk of this ride?',
              replies: [
                'A high reading, because 128 is too high',
                'A low during or after the ride, with insulin active and muscles pulling in sugar',
                'Overheating only',
              ],
              right: 1,
              why: 'Insulin is still working and exercise adds to it. A level 128 hides how far it may fall over 50 minutes.',
            },
            {
              do: 'Move 25 minutes into the ride',
              see: 'The trace reads 104 with an arrow pointing down. She feels fine, but the line is dropping steadily.',
            },
            {
              do: 'Choose the next step',
              ask: 'Glucose is 104 and falling at the halfway point. What do you advise?',
              replies: [
                'Keep riding hard, since 104 is in range',
                'Stop all exercise forever',
                'Take some fast carbohydrate now and recheck in about 15 minutes',
              ],
              right: 2,
              why: 'The arrow shows where the number is going. Carbohydrate now, before it reaches the low range, is easier than rescuing a low.',
            },
            {
              do: 'Look at bedtime',
              see: 'At bedtime the trace sits at 118, then glides to 92 by 2 AM. A planned bedtime snack and an alarm set on the monitor can prevent a night low.',
            },
          ],
          record: 'In your own words: what did the arrow tell you that the number alone did not?',
          after: 'Number, trend, medicine, plan. That order will serve you with every client.',
        },
      },
      {
        check: {
          ask: 'A client’s glucose falls to 66 on the treadmill, and he is shaky. After 15 g of fast carbohydrate and 15 minutes, he reads 72. What next?',
          replies: [
            'Go straight back to hard exercise',
            'Recheck to confirm he stays up, and resume only if the plan allows',
            'Give a second bar of chocolate',
            'Tell him to ignore the reading',
          ],
          right: 1,
          why: 'Above 70 is the goal, but he may drop again. Recheck, add a snack if a meal is far off, and follow the plan on whether to resume.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we ask about medicine, timing and trend before we look at the number alone?',
          look: ['insulin', 'trend', 'low', 'plan'],
          model: 'The same glucose number means different things depending on which medicine is active, how recently it was taken and which way the number is heading. Looking at all of that lets you predict a low before it happens.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You are not treating the diabetes. You are making the exercise safe inside the plan the doctors set. Say so plainly to the client.' },
      { say: 'Plan the session, plan the night, and keep fast carbohydrate in reach. Prevention is far easier than rescue.' },
    ],
    recap: [
      'Ask three questions in order: glucose and trend, medicines and timing, and the type, length and intensity of the session.',
      'The same number can mean different plans: long moderate work lowers glucose, while a short very hard effort can raise it first.',
      'Common slips: chocolate for a low, no recheck, ignoring the trend arrow, no carbohydrate in reach, forgetting the night.',
      'Plan for the hours after exercise too: check at bedtime and prepare for a late low.',
    ],
    words: [
      { term: 'trend arrow', means: 'the arrow on a glucose monitor showing which way the reading is moving' },
      { term: 'continuous glucose monitor', means: 'a small sensor that reads glucose every few minutes' },
      { term: 'insulin pump', means: 'a device that delivers insulin steadily through a small tube under the skin' },
      { term: 'ketones', means: 'acids the body makes when it lacks insulin; high levels are dangerous' },
      { term: 'neuropathy', means: 'nerve damage that causes numb or weak feet' },
    ],
    homework: {
      deed: 'Build a one-page pre-exercise checklist for a person with diabetes',
      how: '1. Write the three questions at the top. 2. Make a table of glucose bands with the action for each, copying the ones from this class. 3. Add the rule of 15 and a short list of fast carbohydrates. 4. Add a line for feet and a line for the night after. 5. Show it to someone who knows diabetes, such as a relative or friend who has it, and ask what they would change. Do not give anyone medical advice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'exsc302-7',
    title: 'Lung sessions: oxygen, breathlessness and pacing',
    minutes: 13,
    goals: [
      'Use the 0 to 10 breathlessness scale and an oxygen limit together',
      'Judge when an oximeter reading can be trusted',
      'Build an interval plan and add up its work and rest',
    ],
    steps: [
      {
        say: 'In Unit 1 you met asthma, COPD and the 88 percent line. Now you will use those tools on a session, including when a reading looks wrong.',
        board: {
          title: 'EXSC 302 · Lesson 7: Lung sessions',
          lines: [
            'Breathlessness scale and oxygen together',
            'When a reading cannot be trusted',
            'Interval plans, worked out',
            'Mistakes that cost patients',
          ],
        },
      },
      { say: 'Two numbers guide every lung session: how breathless the patient feels, from 0 to 10, and the oxygen saturation on the oximeter.' },
      {
        say: 'Rehab often aims for a breathlessness of 3 or 4. That is moderate to somewhat severe, hard enough to train, not hard enough to frighten.',
        board: {
          title: 'Two numbers',
          lines: [
            'Breathlessness 0 to 10: aim for about 3 to 4',
            'Oxygen saturation: often keep at 88% or higher in COPD',
            'Both must be acceptable to continue',
            'The doctor’s order sets the real limit',
          ],
        },
      },
      { say: 'A reading is only useful if it is true. A cold finger, nail polish, a moving hand or a loose probe can all give a false number.' },
      { say: 'Some oximeters also read less accurately on darker skin, which is one more reason to pair the number with how the patient looks and feels.' },
      {
        say: 'So when a number seems off, check the basics. Warm the hand, hold it still, remove polish if it is in the way, and recheck.',
        board: {
          title: 'A reading that looks wrong',
          lines: [
            'Is the finger warm, still and the probe snug?',
            'Is the waveform steady, if the device shows one?',
            'Does the patient look as the number suggests?',
            'Low and unwell: act now. Low and fine: recheck first.',
          ],
        },
      },
      {
        solve: {
          title: 'Percent of predicted',
          prompt: 'A patient’s predicted FEV1 is 3.0 L. Her measured FEV1 is 1.2 L. What percent of predicted is that?',
          answer: 40,
          tolerance: 1,
          unit: '%',
          hints: [
            'Divide measured by predicted, then multiply by 100.',
            '1.2 ÷ 3.0 = 0.4.',
          ],
          solution: '1.2 ÷ 3.0 = 0.40, or 40 percent of predicted. By the GOLD grades from Unit 1, 30 to 49 percent is grade 3, severe.',
          after: 'That grade tells you to expect breathlessness early, so plan short bouts and long rests.',
        },
      },
      { say: 'Pulmonary rehab trains the arms as well as the legs, since lifting, dressing and carrying all use the arms and make breathing harder.' },
      { say: 'People with severe COPD often do best with intervals: short bouts of work with rests between, so the total work is the same with less breathlessness.' },
      {
        say: 'Here is a worked plan for Mrs. Lee: walk 2 minutes, rest 1 minute, repeat 8 times. Add the pieces so you can tell her how long she will be there.',
        board: {
          title: 'Worked plan: Mrs. Lee',
          lines: [
            'Walk 2 min, rest 1 min, repeat 8 times',
            'Walking: 8 × 2 = 16 minutes',
            'Resting: 8 × 1 = 8 minutes',
            'Total on the floor: 24 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'Add up an interval plan',
          prompt: 'Mr. Reyes will walk 3 minutes, then rest 1 minute, and repeat that 6 times. How many minutes of walking will he do in total?',
          answer: 18,
          unit: 'minutes',
          hints: [
            'Multiply the walking time by the number of rounds.',
            '3 × 6.',
          ],
          solution: 'He walks 3 minutes in each of 6 rounds: 3 × 6 = 18 minutes of walking. He rests 6 minutes, so the whole block takes 24 minutes.',
          after: 'As he gets stronger, you lengthen the walking bouts and shorten the rests.',
        },
      },
      {
        say: 'These are the mistakes I would like you to avoid in a lung program.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Chasing 100% oxygen: a COPD patient may live at 90',
            'Trusting a number from a cold or moving finger',
            'Skipping the arms: arm work eases breathing in daily tasks',
            'Telling the patient to hold their breath or push through',
          ],
        },
      },
      {
        check: {
          ask: 'A COPD patient’s oximeter reads 82%, but the reading jumps around and her fingers are icy. She looks comfortable. What first?',
          replies: [
            'Send her home immediately without checking anything',
            'Warm and steady her hand, check the probe, and recheck while watching how she looks',
            'Tell her to walk faster',
            'Ignore the number permanently',
          ],
          right: 1,
          why: 'Cold fingers and a jumping signal are common reasons for a false low. Fix the basics and recheck, while watching her. If she looks unwell, treat the number as real.',
        },
      },
      {
        lab: {
          title: 'A reading that drops',
          at: 2,
          intro: 'Come over to the treadmill. Dev wears an oximeter again, a practice patient with COPD. Watch both numbers and make the calls.',
          steps: [
            {
              do: 'Check the baseline',
              see: 'At rest Dev reads 94 percent and breathlessness 0 out of 10. His doctor’s order is to keep saturation at 88 or higher. This is a made-up case.',
            },
            {
              do: 'Start walking',
              see: 'At 2 mph, his reading settles at 91 and breathlessness at 3. Both numbers are within the plan, so he continues.',
            },
            {
              do: 'Watch the drop',
              see: 'After 5 minutes, the oximeter reads 86 and breathlessness is 7 out of 10. His lips look a little dusky and he is gasping short sentences.',
            },
            {
              do: 'Choose the response',
              ask: 'Dev reads 86 with breathlessness 7 and looks unwell. What do you do?',
              replies: [
                'Stop, sit him down, slow his breathing with pursed lips, and recheck',
                'Go on for a minute more to see if it settles',
                'Take the probe off so it stops alarming',
              ],
              right: 0,
              why: 'A reading under the doctor’s limit with severe breathlessness and an unwell look is a stop sign. Rest and slow breathing first. If it does not recover, follow the oxygen order or call the clinic.',
            },
            {
              do: 'Plan the next session',
              ask: 'How should the next session change?',
              replies: [
                'Add a harder grade to make him stronger',
                'Cancel the program',
                'Use shorter walking bouts with longer rests, and recheck oxygen at each bout',
              ],
              right: 2,
              why: 'Intervals let him do work without driving saturation so low. As his fitness grows, the bouts lengthen.',
            },
          ],
          record: 'In your own words: which two numbers did you read together, and why not just one?',
          after: 'Both numbers, plus the person. When they disagree, believe the person and recheck the device.',
        },
      },
      {
        check: {
          ask: 'A patient finishes a walk with breathlessness 3 of 10 and oxygen at 92 percent. What does this tell you?',
          replies: [
            'The intensity is too high',
            'The oxygen is dangerously low',
            'Both are in the target zone, so the dose is about right',
            'Nothing can be learned from them',
          ],
          right: 2,
          why: 'Breathlessness near 3 to 4 and an oxygen reading above the 88 line show a good training dose for most COPD patients.',
        },
      },
      {
        note: {
          prompt: 'Write the two numbers you read in every lung session and what you do if either is out of range.',
          example: 'Breathlessness 3 to 4, oxygen 88 or higher. Out of range: stop, rest, slow breathing, recheck, call the team.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Remember that the doctor’s order sets the oxygen limit. Your job is to read it, respect it and report when a client falls below it.' },
      { say: 'In lung rehab you are teaching a person to do more with the same lungs. Pace, breathe and measure, and keep the person ahead of the numbers.' },
    ],
    recap: [
      'Read two numbers together: breathlessness, aiming for about 3 to 4 of 10, and oxygen, often 88 percent or higher in COPD.',
      'Check that a reading is true: a warm, still finger and a snug probe. If the patient looks unwell, treat a low number as real.',
      'Percent of predicted FEV1 grades severity; intervals add up from rounds × minutes.',
      'Avoid chasing 100 percent, trusting a bad signal, skipping arm work, or telling the patient to push through.',
    ],
    words: [
      { term: 'oximeter', means: 'a clip on the finger that reads the blood’s oxygen saturation' },
      { term: 'saturation', means: 'the percent of the blood’s oxygen-carrying capacity that is in use' },
      { term: 'interval plan', means: 'short bouts of work with rests between them' },
      { term: 'percent of predicted', means: 'a measured value compared with the value expected for the person’s age, sex and height' },
      { term: 'pursed-lip breathing', means: 'breathing out slowly through pursed lips to keep the airways open' },
    ],
    homework: {
      deed: 'Design a two-week interval walking plan for a made-up COPD client',
      how: '1. Invent a client: age, grade of COPD, current walking tolerance. 2. Write 10 sessions as intervals, with walking and resting minutes that add up, and show your totals. 3. Add the two numbers you will read and your stop rules. 4. Add one arm exercise and one breathing exercise. 5. Keep the plan as a page you can show. Do not use it on a real person with lung disease.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'exsc302-8',
    title: 'Stop, change or go: triage practice',
    minutes: 13,
    goals: [
      'Apply one four-step method to cases from any condition',
      'Recognize heart-failure warning signs, ketone and illness holds',
      'Check your own decision and write it down in one line',
    ],
    steps: [
      {
        say: 'Clients will not arrive sorted by condition. Today you practice the quick decision you make at the door, whatever they walk in with.',
        board: {
          title: 'EXSC 302 · Lesson 8: Stop, change or go',
          lines: [
            'A four-step method for every client',
            'Worked cases from several conditions',
            'Checking your own decision',
            'The one-line note',
          ],
        },
      },
      {
        say: 'Use the same four steps every time. A method keeps you calm and thorough on a busy day.',
        board: {
          title: 'The four steps',
          lines: [
            '1. Ask how they feel today, and look at them',
            '2. Check the numbers: pulse, pressure, glucose, oxygen',
            '3. Compare with the care plan and the medicines',
            '4. Decide: stop, change, or go, and write why',
          ],
        },
      },
      { say: 'Here is a worked case. A 66-year-old with heart failure arrives. Overnight he gained 3 pounds and his ankles look swollen. He says he feels fine.' },
      {
        say: 'People with heart failure are taught to report fast weight gain, often 2 to 3 pounds in a day or 5 in a week. It can mean fluid is building up.',
        board: {
          title: 'Heart failure: warning signs',
          lines: [
            'Weight up about 2 to 3 lb in a day, or 5 in a week',
            'New swelling in ankles or belly',
            'More breathless lying flat, or waking short of breath',
            'Action: no hard session; call the team the same day',
          ],
        },
      },
      { say: 'He is also not in trouble. Heart failure is manageable, and catching fluid early often means a small medicine change, not a hospital stay.' },
      { say: 'So the call is stop. He feels fine, but the numbers say fluid is gathering. You hold the exercise and tell the team today.' },
      {
        solve: {
          title: 'Weight change in a day',
          prompt: 'A heart failure client weighs 172 lb on Monday, 173 lb on Tuesday and 175.5 lb on Wednesday. How many pounds did he gain from Tuesday to Wednesday?',
          answer: 2.5,
          tolerance: 0.1,
          unit: 'lb',
          hints: [
            'Subtract Tuesday from Wednesday.',
            '175.5 − 173.',
          ],
          solution: '175.5 − 173 = 2.5 lb in one day. That is in the 2 to 3 pound range clients are told to report, so he is held and the team is told.',
          after: 'A single day matters here, so a weekly average would hide it.',
        },
      },
      { say: 'Not every stop is dramatic. Sometimes the right call is to change the plan: a shorter walk, a lower grade, or a seat and a talk.' },
      {
        say: 'Next, an illness hold. With a fever, vomiting or a chest infection, most plans say hold exercise. The body needs its energy to heal.',
        board: {
          title: 'Hold for illness',
          lines: [
            'Fever, or a chest infection with wheeze or green phlegm',
            'Vomiting or diarrhea: dehydration risk, glucose swings',
            'Cancer treatment: fever of 100.4 °F or more means call the team',
            'Return when the plan or the team says so',
          ],
        },
      },
      {
        check: {
          ask: 'A client with type 1 diabetes reads 280 mg/dL and her ketone strip shows a moderate level. What do you do?',
          replies: [
            'Do a harder session to burn the sugar down',
            'Hold the exercise and follow her care plan for the ketones',
            'Give extra juice',
            'Change to a longer warm-up and then go',
          ],
          right: 1,
          why: 'High glucose with ketones means the body lacks insulin, and exercise can push both higher. Hold and follow the care plan, which may mean calling her clinic.',
        },
      },
      { say: 'Now checking yourself. A decision is only as good as your look at what you missed. Ask a quick question of your own call before you commit.' },
      {
        say: 'Three habits catch most errors, and they take a minute.',
        board: {
          title: 'Checking your own decision',
          lines: [
            'Read the care plan line that applies, out loud',
            'Ask: what would make me change my mind?',
            'Write one line: what I saw, what I did, and why',
            'Unsure? Choose the safer step and ask a colleague',
          ],
        },
      },
      {
        lab: {
          title: 'Four fresh cards',
          at: 0,
          intro: 'Come over to the demonstration table. Four new cards are face down. Turn each one and make the call using the four steps.',
          steps: [
            {
              do: 'Turn the first card',
              ask: 'A heart failure client is up 3 lb overnight with new ankle swelling, and feels fine. What is the call?',
              replies: [
                'Hold the session and call the team the same day',
                'Go, because he feels fine',
                'Change to a heavier workout',
              ],
              right: 0,
              why: 'Fast weight gain with swelling can mean fluid is gathering. He is held even though he feels fine.',
            },
            {
              do: 'Turn the second card',
              ask: 'A teenager with asthma has a cold and wheezes at rest today. Her plan is a hard run. What is the call?',
              replies: [
                'Go, but skip the warm-up',
                'Hold the hard run, follow her asthma plan, and use only light activity if the plan allows',
                'Take extra inhaler doses beforehand',
              ],
              right: 1,
              why: 'Wheezing at rest means her airways are already tight. A hard run is a bad idea, and doses are only changed by her doctor.',
            },
            {
              do: 'Turn the third card',
              ask: 'A woman with osteoporosis, T-score −2.8, feels well today and brings a plan of wall presses, walking and balance. What is the call?',
              replies: [
                'Stop, since she has osteoporosis',
                'Change to sit-ups for her core',
                'Go, with a neutral spine and no loaded bending or twisting',
              ],
              right: 2,
              why: 'Weight-bearing and resistance work with a neutral spine suits weak bones. Her plan already avoids bending and twisting under load.',
            },
            {
              do: 'Turn the fourth card',
              ask: 'A man with COPD reads 93 percent at rest and breathlessness 2 of 10 today. His plan is intervals with oxygen above 88. What is the call?',
              replies: [
                'Stop, since he has COPD',
                'Go with the planned intervals, and recheck at each rest',
                'Add 10 minutes of hard walking',
              ],
              right: 1,
              why: 'Both numbers are fine and the plan applies. He goes, with oxygen and breathlessness read at each rest.',
            },
          ],
          record: 'In your own words: write one line of the note you would file for one of the cards.',
          after: 'Two holds and two goes. Most decisions are not dramatic. The method keeps them that way.',
        },
      },
      {
        check: {
          ask: 'Which one-line note is best for a client you held today?',
          replies: [
            'Client held.',
            'Client was difficult and refused to listen.',
            'Up 3 lb overnight with new ankle swelling, no session; team called at 9:40.',
            'Skipped session, no reason given.',
          ],
          right: 2,
          why: 'A good note says what you saw, what you did and who you told, with a time. It is facts only, with no judgments about the client.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you use the same four steps for every client, whatever their condition?',
          look: ['method', 'plan', 'safe', 'numbers'],
          model: 'A fixed method makes sure I ask how the person feels, check the numbers, compare with the care plan and decide, even when the day is busy. It keeps me from skipping a step with a client I know well.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Two of the four cards were holds and two were goes, and none called for a scolding. The aim is always a safe next session, not a perfect one.' },
      { say: 'Unit 2 ends here. Next you will follow these skills out into clinics and watch how teams use them every day.' },
    ],
    recap: [
      'Use four steps: how they feel and look, the numbers, the care plan and medicines, then stop, change or go with a reason.',
      'Fast weight gain and swelling in heart failure, a fever, high glucose with ketones and wheezing at rest are reasons to hold.',
      'Check your own decision: read the plan line, ask what would change your mind, and choose the safer step when unsure.',
      'Write one factual line: what you saw, what you did and who you told.',
    ],
    words: [
      { term: 'triage', means: 'sorting by urgency to decide what to do first' },
      { term: 'care plan', means: 'the written instructions from the client’s doctors for exercise and safety' },
      { term: 'hold', means: 'to skip or pause exercise for the day for safety' },
      { term: 'heart failure', means: 'a condition where the heart pumps too weakly to meet the body’s needs' },
      { term: 'ketone strip', means: 'a test strip that shows ketone acids in urine or blood' },
    ],
    homework: {
      deed: 'Write and answer a set of eight triage cards',
      how: '1. Make eight index cards, each a short made-up client with one finding. Use heart, diabetes, lung, cancer and bone conditions. 2. On the back of each, write stop, change or go, with one line of why. 3. Shuffle, test yourself, and mark any you missed. 4. Show the cards to a friend and ask them to quiz you. Keep them as a study deck.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'exsc302-9',
    title: 'On the job: the first visit at cardiac rehab',
    minutes: 14,
    goals: [
      'Read a referral, a medicine list and baseline results',
      'Walk through a six-minute walk test and write a patient’s goal',
      'Hand off a new patient to the team in four lines',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. Your first case is the one you will see most: a new patient, a first visit, and a stack of paper.',
        board: {
          title: 'EXSC 302 · Lesson 9: The first visit',
          lines: [
            'The intake packet and what is in it',
            'The medicine list, checked against the bottles',
            'Baselines and the six-minute walk',
            'A goal in his words, and the handoff',
          ],
        },
      },
      { say: 'The first visit is mostly not exercise. Before anyone steps on a treadmill, the team needs to know who this person is and what has happened to them.' },
      {
        say: 'A referral usually arrives with a packet. Learn what each piece tells you.',
        board: {
          title: 'The intake packet',
          lines: [
            'Referral: who sent him, the diagnosis, any limits',
            'Hospital summary: the event, procedure, test results',
            'Medicine list: names, doses, how often',
            'Latest ECG and exercise test, if one was done',
            'Risk factors: blood pressure, cholesterol, smoking, diabetes',
          ],
        },
      },
      { say: 'Our case is Mr. Tran, 61. Three weeks ago he had a heart attack and one stent was placed.' },
      { say: 'His cardiologist referred him to Phase 2 rehab. This is a made-up case.' },
      {
        say: 'He arrives with a plastic bag of pill bottles. That is a gift, because the bottles are more accurate than a list that may be weeks old.',
        board: {
          title: 'Mr. Tran’s medicines (practice case)',
          lines: [
            'Metoprolol: a beta blocker, so his pulse is blunted',
            'Atorvastatin: a statin; report any new muscle pain',
            'Aspirin: protects the stent; may bruise easily',
            'Nitroglycerin under the tongue, if chest pain comes',
          ],
        },
      },
      { say: 'Compare the bottles with the chart. Ask what else he takes: store-bought pain pills, vitamins, herbal products. Write it all down.' },
      {
        say: 'You never tell a patient to start, stop or change a medicine. You record, you notice what matters for exercise, and you tell the nurse.',
      },
      {
        check: {
          ask: 'Mr. Tran mentions he takes ibuprofen from the store for his back, and it is not on his list. What do you do?',
          replies: [
            'Tell him to stop it at once',
            'Write it down and tell the nurse; it can raise blood pressure and interact with aspirin',
            'Ignore it, since it is sold without a prescription',
            'Change his exercise to match it',
          ],
          right: 1,
          why: 'Store-bought medicines count. Ibuprofen can raise blood pressure and interact with aspirin. Record it and report it, and let the nurse, doctor or pharmacist decide what to do.',
        },
      },
      {
        say: 'Next come baselines: resting pulse, blood pressure, weight, and a simple field test. A baseline gives you something to compare against in week 12.',
        board: {
          title: 'The six-minute walk test',
          lines: [
            'Walk as far as is safe in 6 minutes on a flat course',
            'A 30-meter hallway is a common course; rests are allowed',
            'Record distance, plus pulse, blood pressure and RPE',
            'Do it again at the end of the program',
          ],
        },
      },
      {
        solve: {
          title: 'Score a six-minute walk',
          prompt: 'On a 30-meter course, Mr. Tran completed 14 full lengths and then walked 10 more meters when the 6 minutes ended. What is his distance in meters?',
          answer: 430,
          unit: 'meters',
          hints: [
            'Multiply the lengths by the length of the course.',
            '14 × 30 = 420. Then add the extra meters.',
          ],
          solution: '14 lengths × 30 m = 420 m. Add the final 10 m: 430 meters.',
          after: 'Write 430 m at the top of his chart. In week 12 you will walk him again and compare.',
        },
      },
      {
        say: 'A plan starts with goals. The best ones use his own words, a number and a date.',
        board: {
          title: 'Good goals',
          lines: [
            'In his words: what does he want to do again?',
            'Measurable: a time, a distance, a number',
            'Dated: by week 12',
            'Example: walk the dog 30 minutes without stopping',
          ],
        },
      },
      { say: 'In the U.S., each rehab patient has an individualized treatment plan, reviewed by a physician: goals, exercise dose, risk factors and education.' },
      { say: 'Most programs keep this in the clinic’s electronic health record, with a spreadsheet beside it for the numbers you track at every session.' },
      {
        lab: {
          title: 'Read the packet for Mr. Tran',
          at: 0,
          intro: 'Come over to the demonstration table. Mr. Tran’s practice packet is laid out in cards. Work through it as you would at the clinic.',
          steps: [
            {
              do: 'Open the referral',
              see: 'It reads: evaluate and treat, Phase 2 cardiac rehab. Diagnosis: heart attack with one stent three weeks ago. Referring cardiologist: Dr. Osei. No limits beyond the usual precautions.',
            },
            {
              do: 'Take the baseline',
              see: 'Resting pulse 62, which is low because of his beta blocker. Blood pressure 118 over 74. Walk test 430 meters, RPE 12 at the end, no chest pain, no symptoms.',
            },
            {
              do: 'Choose his first goal',
              ask: 'Which goal belongs on his treatment plan?',
              replies: [
                'Get fit again',
                'Exercise more often',
                'Walk the dog 30 minutes without stopping by week 12',
              ],
              right: 2,
              why: 'A good goal is in his words, measurable and dated. The other two cannot be checked at week 12.',
            },
            {
              do: 'Set his heart-rate guide',
              ask: 'Because he takes a beta blocker, how will you guide his intensity?',
              replies: [
                'By RPE 11 to 14, with his pulse as a second check',
                'By 220 minus 61',
                'By how long he lasts',
              ],
              right: 0,
              why: 'His pulse is blunted by medicine, so effort is the main guide, and the pulse a second check.',
            },
            {
              do: 'Write the handoff line',
              ask: 'In a four-line handoff, which line is the Situation?',
              replies: [
                'He takes metoprolol, atorvastatin and aspirin',
                'Please confirm his pulse limit with Dr. Osei',
                'Mr. Tran, 61, three weeks after a heart attack and stent, first visit, stable',
              ],
              right: 2,
              why: 'Situation is who and what right now. The medicines are Background, and the request is the Recommendation.',
            },
          ],
          record: 'In your own words: why is a baseline needed before the first session?',
          after: 'That packet is a real clinic’s first hour. Everything on it is a number or a fact you can check later.',
        },
      },
      {
        say: 'To pass a patient on, clinics use SBAR: Situation, Background, Assessment, Recommendation. It fits in four lines and is easy to scan.',
        board: {
          title: 'SBAR handoff',
          lines: [
            'S: Mr. Tran, 61, 3 weeks post-MI with stent, first visit',
            'B: Metoprolol, atorvastatin, aspirin; also ibuprofen',
            'A: Resting 62 and 118/74; walk test 430 m, no symptoms',
            'R: Please review the ibuprofen; plan RPE 11–14 sessions',
          ],
        },
      },
      {
        check: {
          ask: 'Which closing line fits the Recommendation part of the handoff?',
          replies: [
            'Seemed like a nice man',
            'Please ask Dr. Osei about the ibuprofen before his next session',
            'Walk test was 430 meters',
            'He is 61 years old',
          ],
          right: 1,
          why: 'Recommendation is what you ask or suggest. The other lines are impressions, an assessment fact and a situation detail.',
        },
      },
      {
        note: {
          prompt: 'Write a four-line SBAR handoff for a made-up new patient of your own.',
          example: 'S: who and why now. B: medicines and history. A: what I measured. R: what I ask the team to do.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A good first visit leaves the team knowing the person, the medicines, the baseline, the goal and the one open question. Everything else follows.' },
    ],
    recap: [
      'The first visit gathers a referral, hospital summary, medicine list, risk factors and baselines before any exercise.',
      'Check the bottles against the chart, record everything he takes, and never advise starting, stopping or changing a medicine.',
      'A baseline, such as the six-minute walk in meters, is what you compare against at week 12.',
      'Write goals in his words, measurable and dated, and hand off with SBAR: Situation, Background, Assessment, Recommendation.',
    ],
    words: [
      { term: 'referral', means: 'a doctor’s written request for a patient to be seen by a program' },
      { term: 'individualized treatment plan', means: 'a patient’s written goals, exercise dose and education, reviewed by a physician' },
      { term: 'baseline', means: 'the first measurement, used for comparison later' },
      { term: 'six-minute walk test', means: 'the distance walked in 6 minutes, used to track fitness' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a short handoff format' },
      { term: 'electronic health record', means: 'the clinic’s computer file of a patient’s care' },
    ],
    homework: {
      deed: 'Do a practice intake on yourself and write an SBAR handoff for it',
      how: '1. List your own medicines and supplements, or write none. 2. Take your resting pulse and, if you have a cuff, blood pressure; note them. 3. Walk briskly for 6 minutes on a flat path and measure the distance with a phone map app. Stop if you feel unwell. 4. Write one goal in your own words that is measurable and dated. 5. Write a four-line SBAR about yourself. Do not do this for another person.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'exsc302-10',
    title: 'On the job: a diabetes clinic and its logs',
    minutes: 14,
    goals: [
      'Plan a weekly program against the guideline minutes',
      'Read a glucose log for a pattern and decide what to report',
      'Write a message to the clinic that is factual and stays in scope',
    ],
    steps: [
      {
        say: 'Our second case is a diabetes clinic. Here the main skill is not the exercise itself. It is keeping a record and talking to the care team.',
        board: {
          title: 'EXSC 302 · Lesson 10: A diabetes clinic',
          lines: [
            'The client and her referral',
            'The weekly target, from the guideline',
            'A glucose log and what a pattern means',
            'The message to the clinic',
          ],
        },
      },
      { say: 'The coach and the clinic work as one team. The clinic holds the medicines. You hold the exercise and the records, and you swap notes often.' },
      { say: 'Meet Maria, 54, with type 2 diabetes. She takes long-acting insulin and a sulfonylurea. Her clinic sent her to a 12-week program. A made-up case.' },
      { say: 'Her weekly target comes from national guidelines. A sulfonylurea keeps pushing insulin up whether or not she has eaten, so lows are her risk.' },
      {
        say: 'The American Diabetes Association recommends at least 150 minutes a week of moderate aerobic activity, plus resistance training.',
        board: {
          title: 'Weekly targets for adults with diabetes',
          lines: [
            'Aerobic: at least 150 minutes a week, spread over 3+ days',
            'No more than 2 days in a row without activity',
            'Resistance: 2 to 3 non-consecutive days a week',
            'Break up long sitting with short movement',
            'Build up slowly; individual limits come from her team',
          ],
        },
      },
      { say: 'Those are targets for a healthy build-up, not a first-week demand. Maria starts with what she can do and adds time every week.' },
      {
        solve: {
          title: 'How far from the target',
          prompt: 'Maria walks 25 minutes on each of 5 days in a week. The guideline is at least 150 minutes. How many minutes short is she?',
          answer: 25,
          unit: 'minutes',
          hints: [
            'First find her total: 25 × 5.',
            '125 minutes. Subtract from 150.',
          ],
          solution: '25 × 5 = 125 minutes. 150 − 125 = 25 minutes short. One more 25-minute walk would close the gap.',
          after: 'A gap is not failure. It tells you what to add next week.',
        },
      },
      { say: 'Maria also keeps a glucose log. A log is a table: the date, the time, the reading before, the reading after, what she did and how she felt.' },
      {
        say: 'Spreadsheets such as Excel or Google Sheets are ideal. One row per session, so you can sort, count and spot patterns.',
        board: {
          title: 'A simple session log',
          lines: [
            'Date | Time | Activity | Minutes',
            'Glucose before | Glucose after | Carbs taken',
            'Symptoms: shaky, sweaty, none',
            'Notes: late meal, slept badly, new shoes',
          ],
        },
      },
      {
        check: {
          ask: 'Maria’s log shows lows after four of her five evening sessions and none after morning ones. What does this suggest?',
          replies: [
            'Evening exercise is always unsafe for everyone',
            'A pattern worth reporting: her medicine timing may overlap the evening sessions',
            'She is making up the numbers',
            'Nothing; lows are normal after exercise',
          ],
          right: 1,
          why: 'A repeated pattern is exactly what a clinic wants to see. Her medicines may be peaking in the evening. You report the pattern, and the clinic decides whether to change anything.',
        },
      },
      { say: 'You may notice the pattern. You may not change the medicine. Doses belong to her doctor, and even a small suggestion could cause harm.' },
      {
        say: 'Stay within what you know. Report what you saw with numbers and dates, ask the question, and leave the decision to the clinic.',
        board: {
          title: 'In scope and out of scope',
          lines: [
            'In scope: measure, record, notice patterns, report',
            'In scope: have fast carbohydrate on hand',
            'Out of scope: change insulin or other medicines',
            'Out of scope: diagnose, or say a reading means disease',
          ],
        },
      },
      {
        lab: {
          title: 'Read a week of readings',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has Maria’s log for one week. Find the pattern and prepare to tell the clinic.',
          steps: [
            {
              do: 'Scan the log',
              see: 'Five sessions are listed. Before and after readings: 142 to 118, 135 to 112, 128 to 64, 150 to 126, and 131 to 58. Sessions three and five were at 6 PM and the rest were at 9 AM.',
            },
            {
              do: 'Find the pattern',
              ask: 'What stands out in the log?',
              replies: [
                'The two evening sessions ended with lows under 70',
                'All five readings are too high',
                'The morning sessions are the dangerous ones',
              ],
              right: 0,
              why: 'The readings of 64 and 58 both came after evening sessions. That is a pattern, and the morning sessions look fine.',
            },
            {
              do: 'Check the safety',
              ask: 'A reading of 58 mg/dL is under which line from Unit 1?',
              replies: [
                'Low, but not yet serious',
                'Serious low, under 54',
                'Normal after exercise',
              ],
              right: 0,
              why: '58 is under the low line of 70 but above the serious line of 54. It needs the rule of 15 and a report, and 54 or below would be more urgent.',
            },
            {
              do: 'Draft the message',
              ask: 'Which message is best to send to Maria’s clinic?',
              replies: [
                'She should cut her insulin dose by two units.',
                'Evenings on the 3rd and 5th ended at 64 and 58; mornings did not. Please review timing.',
                'Her sugar is bad and she needs help.',
              ],
              right: 1,
              why: 'It gives dates and numbers, names the pattern and asks for a review. It does not tell the doctor what to do about the dose.',
            },
            {
              do: 'Plan this week',
              see: 'Until the clinic answers, you move her sessions to the morning, keep glucose tablets in reach, check her at the start and end of each session, and check at bedtime.',
            },
          ],
          record: 'In your own words: why is it better to send numbers and dates than to say “her sugar is bad”?',
          after: 'Numbers let the clinic act on the same day. Opinions have to be re-checked first.',
        },
      },
      {
        say: 'Send only what the clinic needs. Use its secure portal or phone line, not a personal text, and keep her details out of casual talk.',
        board: {
          title: 'A good message to a clinic',
          lines: [
            'Who: client, date of birth or record number if required',
            'What: dates, times, numbers, what you did',
            'The pattern, stated plainly',
            'The question: please review or advise',
            'Sent by a secure route, and noted in the chart',
          ],
        },
      },
      {
        check: {
          ask: 'How should you send Maria’s results to her clinic?',
          replies: [
            'In a text from your personal phone',
            'Posted in a social media group of other trainers',
            'Through the clinic’s secure portal or phone line, and noted in her chart',
            'On a sticky note left in the lobby',
          ],
          right: 2,
          why: 'Health information is private. The clinic’s secure route keeps it between people involved in her care, and a note in the chart makes it part of her record.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between noticing a pattern and acting on it, for a client’s medicine?',
          look: ['notice', 'report', 'doctor', 'dose'],
          model: 'I can measure and notice a pattern, such as lows after evening sessions, and I report it with numbers. Only her doctor can change a medicine dose, so I ask for a review and adjust only the exercise timing.',
        },
      },
      { say: 'Close the loop. Tell Maria what you sent and why, so she knows her numbers are being watched and does not feel judged.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'At the end of the week you will have a clean log, a clear message and a client who knows what to carry. That is the whole job at a diabetes clinic.' },
    ],
    recap: [
      'The ADA suggests at least 150 minutes a week of moderate activity over 3 or more days, plus resistance on 2 or 3 days.',
      'A log, in a spreadsheet, records date, time, activity, readings before and after, carbohydrate taken and symptoms.',
      'Notice patterns and report them; never change medicine doses, which belong to the doctor.',
      'Send facts, dates and numbers by a secure route, ask a clear question, and note it in the chart.',
    ],
    words: [
      { term: 'sulfonylurea', means: 'a diabetes pill, such as glipizide, that raises insulin and can cause lows' },
      { term: 'long-acting insulin', means: 'insulin that works slowly over many hours' },
      { term: 'log', means: 'a dated record of sessions, readings and symptoms' },
      { term: 'scope of practice', means: 'what your role allows you to do, and what is left to others' },
      { term: 'secure portal', means: 'a private online route a clinic uses for patient messages' },
    ],
    homework: {
      deed: 'Make a session log spreadsheet and fill a week with your own walks',
      how: '1. In Google Sheets or Excel, make columns for date, time, activity, minutes, how it felt and notes. 2. Add up the minutes with a SUM formula. 3. Log your own walks or exercise for 5 days. 4. Compare your weekly total with 150 minutes and write one sentence about the gap. 5. Write a 3-line message that states your numbers, as you would to a clinic. Use only your own data.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'exsc302-11',
    title: 'On the job: scope, consent, privacy and emergencies',
    minutes: 14,
    goals: [
      'Say what a clinical exercise professional may and may not do',
      'Handle consent and privacy in plain, everyday situations',
      'Run an emergency action plan and write a factual incident note',
    ],
    steps: [
      {
        say: 'Today is the lesson no one skips at a real job: knowing your limits, protecting privacy and acting fast when someone collapses.',
        board: {
          title: 'EXSC 302 · Lesson 11: Scope, privacy, emergencies',
          lines: [
            'Scope of practice: what you do and do not do',
            'Consent and privacy in daily life',
            'The emergency action plan and CPR basics',
            'Writing an incident note',
          ],
        },
      },
      { say: 'You work beside doctors and nurses, so the temptation is to act like one. Clear limits protect clients, and they protect you.' },
      {
        say: 'Your scope is exercise: testing, training, teaching, monitoring and reporting. Diagnosis and medicines belong to licensed clinicians.',
        board: {
          title: 'Scope of practice',
          lines: [
            'Do: screen, test, train, teach, monitor, report',
            'Do: refer to a doctor when something is outside exercise',
            'Do not: diagnose, even when you suspect',
            'Do not: prescribe, or change medicines or doses',
            'Rules differ by state and employer; check yours',
          ],
        },
      },
      {
        check: {
          ask: 'A client asks, “Do you think I need a different blood pressure pill?” What do you say?',
          replies: [
            'Yes, the dose looks too high',
            'Skip a dose and see how you feel',
            'That is a question for your doctor; I will note your readings and send them along',
            'Take half the dose before exercise',
          ],
          right: 2,
          why: 'Medicine decisions belong to her doctor. You can record her pressures and pass them on, but you do not suggest changes.',
        },
      },
      {
        say: 'Consent means a client understands the risks and agrees to take part. She signs a form, and you check again at each session.',
        board: {
          title: 'Consent and privacy',
          lines: [
            'Informed consent: risks, benefits, the right to stop',
            'A client may stop or decline at any time',
            'In the U.S., health information is protected by HIPAA',
            'Share only what the care team needs, and nothing more',
          ],
        },
      },
      { say: 'Privacy is a daily habit. Do not discuss a client in a hallway or on a personal phone, and do not leave records on a screen.' },
      {
        check: {
          ask: 'A client’s neighbor, who is also your friend, asks how his rehab is going. What is the right answer?',
          replies: [
            'He is doing well but his blood pressure is a bit high',
            'I cannot talk about clients, but I hope you can ask him yourself',
            'He was here Tuesday and left early',
            'Just tell the neighbor what medicine he takes',
          ],
          right: 1,
          why: 'You protect a client’s privacy even to people who care about him. It is for him to share. Say you cannot discuss clients, kindly, and leave it at that.',
        },
      },
      {
        say: 'Now the emergency. Every site has an emergency action plan, and every staff member knows their part before a session ever starts.',
        board: {
          title: 'Emergency action plan',
          lines: [
            'Stop the belt and lower the client safely',
            'Check: responsive? Breathing normally?',
            'Call for help and send someone for the AED',
            'Start CPR if there is no normal breathing',
            'Use the AED as soon as it arrives, and follow its voice',
          ],
        },
      },
      { say: 'Practice makes the plan automatic. Clinics drill it a few times a year, and every staff member knows where the AED is kept.' },
      { say: 'Most clinical employers require current CPR and AED certification. Train in person, not only online, and renew it on time.' },
      {
        say: 'For an adult, CPR compressions go in the center of the chest, about 2 inches deep and 100 to 120 a minute, letting the chest rise fully each time.',
        board: {
          title: 'CPR basics for an adult',
          lines: [
            'Hands in the center of the chest, push hard and fast',
            'About 2 inches deep, 100 to 120 per minute',
            'Let the chest rise fully between pushes',
            'Switch rescuers about every 2 minutes if you can',
            'Do not stop until help or the AED takes over',
          ],
        },
      },
      {
        solve: {
          title: 'Compressions between checks',
          prompt: 'An AED asks for a rhythm check about every 2 minutes. At 110 compressions per minute, about how many compressions are given in 2 minutes?',
          answer: 220,
          hints: [
            'Multiply the rate by the minutes.',
            '110 × 2.',
          ],
          solution: '110 compressions a minute × 2 minutes = 220 compressions between checks.',
          after: 'You will not count them out loud. The number just shows how tiring it is, which is why you switch.',
        },
      },
      {
        lab: {
          title: 'A drill on the treadmill',
          at: 2,
          intro: 'Come over to the treadmill. This is a drill with a practice dummy. Dev will play a client who collapses. Run the plan as you were taught.',
          steps: [
            {
              do: 'Dev goes down',
              see: 'Without warning, Dev slumps and slides off the belt. A clip on his shirt pulls the safety cord, and the belt stops. Everyone else in the room freezes.',
            },
            {
              do: 'First action',
              ask: 'The belt is stopped. What do you do first?',
              replies: [
                'Check if he responds and is breathing normally, while calling for help and the AED',
                'Lift him to a chair',
                'Wait to see if he stands up',
              ],
              right: 0,
              why: 'Check response and breathing right away, and call for help while you do. Moving or waiting wastes the minutes that matter.',
            },
            {
              do: 'Check his breathing',
              see: 'He does not respond. His chest is not moving normally and he is gasping occasionally. That is not normal breathing, so the plan says to start CPR.',
            },
            {
              do: 'Begin compressions',
              ask: 'Where and how do you push?',
              replies: [
                'On the stomach, gently',
                'On his shoulder, slowly',
                'Center of the chest, about 2 inches deep, 100 to 120 a minute',
              ],
              right: 2,
              why: 'Compressions go in the center of the chest, hard and fast. A good push is deep enough to move blood and fast enough to keep it moving.',
            },
            {
              do: 'The AED arrives',
              ask: 'A colleague brings the AED. What do you do?',
              replies: [
                'Turn it on, attach the pads and follow its spoken prompts',
                'Wait for a doctor first',
                'Use it only after 20 minutes of CPR',
              ],
              right: 0,
              why: 'An AED is made for anyone to use. It listens to the heart and tells you whether to give a shock. Use it as soon as it is here.',
            },
          ],
          record: 'In your own words: what are the three first actions in the emergency plan, in order?',
          after: 'In a real emergency, a rehearsed plan is worth more than calm nerves. That is why clinics run these drills.',
        },
      },
      {
        say: 'Afterward, write an incident note the same day. It is a record of facts, with times and names of helpers, not an opinion or an apology.',
        board: {
          title: 'An incident note',
          lines: [
            'Date, time, place, who was involved',
            'What you saw and heard, in order, with times',
            'What you did, and who helped',
            'Who was notified, and when',
            'Facts only: no blame, no guessing at causes',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an incident note?',
          replies: [
            'The patient was careless and ignored the rules.',
            'At 10:42 he slumped; no normal breathing; CPR started at 10:43; AED used at 10:46.',
            'I think he had a heart attack because of his diet.',
            'It was probably nobody’s fault.',
          ],
          right: 1,
          why: 'A note gives times, observations and actions. Blame, guesses about the cause and comments on fault do not belong, because they are opinions.',
        },
      },
      { say: 'Then look after people. A client who saw it may be shaken, and so may you. Tell your supervisor and ask for time to talk it through.' },
      {
        explain: {
          ask: 'In your own words: why do clinics rehearse the emergency plan, and what goes in an incident note?',
          look: ['drill', 'times', 'facts', 'notified'],
          model: 'Rehearsing means everyone knows their part without thinking, which saves minutes when it counts. The note is a factual record with times, what was seen, what was done, who helped and who was told, with no blame or guesses.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Know your limits, guard privacy, rehearse the plan and write plainly. Those habits make you someone a hospital is glad to have in the room.' },
    ],
    recap: [
      'Your scope is exercise: screen, test, train, teach, monitor and report. You do not diagnose, prescribe or change medicines.',
      'Informed consent is ongoing, and in the U.S. HIPAA protects health information: share only what the care team needs.',
      'In an emergency: stop the exercise, check response and breathing, call for help and the AED, start CPR, and use the AED.',
      'An incident note is factual: times, what you saw, what you did, who helped and who was told.',
    ],
    words: [
      { term: 'scope of practice', means: 'the tasks your role and training allow' },
      { term: 'informed consent', means: 'a person’s agreement after understanding risks and choices' },
      { term: 'HIPAA', means: 'a U.S. law that protects the privacy of health information' },
      { term: 'emergency action plan', means: 'a written plan that says who does what in an emergency' },
      { term: 'AED', means: 'automated external defibrillator: a device that can shock a heart back into rhythm' },
      { term: 'incident note', means: 'a factual written record of an unusual event' },
    ],
    homework: {
      deed: 'Take a CPR class or practice-plan one, and write a mock incident note',
      how: '1. Find a CPR and AED class near you through the American Heart Association or the Red Cross, and note the date and price, or enroll if you can. 2. Find where the AED is in a building you use, such as your gym or school, and write down its location. 3. Write a mock incident note for the drill in this lesson, with times and facts only. Do not practice compressions on a person.',
      link: 'https://cpr.heart.org/en/cpr-courses-and-kits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'exsc302-12',
    title: 'On the job: progress reports and honest outcomes',
    minutes: 14,
    goals: [
      'Calculate change from baseline in distance and in percent',
      'Spot a chart that misleads and draw an honest one',
      'Write a one-page progress report to a physician',
    ],
    steps: [
      {
        say: 'The last on-the-job skill keeps a program funded: showing, honestly, that the patient got better, in a way a doctor reads in a minute.',
        board: {
          title: 'EXSC 302 · Lesson 12: Progress reports',
          lines: [
            'Outcomes: what to measure and compare',
            'Change from baseline, in numbers',
            'Charts that tell the truth, and ones that do not',
            'A one-page report to a physician',
          ],
        },
      },
      { say: 'Back to Mr. Tran. He is now at week 12 of cardiac rehab. His cardiologist wants to know how he did. This is a made-up case.' },
      {
        say: 'You compare week 12 with week 1. Pick a few measures that matter and that you took the same way both times.',
        board: {
          title: 'Common outcomes in rehab',
          lines: [
            'Six-minute walk distance, in meters',
            'Resting pulse and blood pressure',
            'Effort ratings at the same workload',
            'Sessions attended out of those scheduled',
            'The goal he set: met, partly met, not met',
          ],
        },
      },
      { say: 'Compare like with like: same course, same instructions, same time of day if possible. Otherwise a change may just be a different test.' },
      { say: 'Attendance is an outcome too. Programs track how many of the planned sessions a patient finished, because the benefit builds with each one.' },
      {
        solve: {
          title: 'Change from baseline',
          prompt: 'Mr. Tran walked 430 meters at baseline and 485 meters at week 12. How many meters did he gain?',
          answer: 55,
          unit: 'meters',
          hints: [
            'Subtract the baseline from the new distance.',
            '485 − 430.',
          ],
          solution: '485 − 430 = 55 meters farther than at baseline.',
          after: 'The gain in meters is the plain fact. Percent adds a second view.',
        },
      },
      {
        solve: {
          title: 'Change as a percent',
          prompt: 'He gained 55 meters from a baseline of 430. What percent increase is that, to one decimal place?',
          answer: 12.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Percent change = change ÷ baseline × 100.',
            '55 ÷ 430 = 0.128.',
          ],
          solution: '55 ÷ 430 = 0.1279, so about 12.8 percent more distance than at baseline.',
          after: 'Report both numbers. Meters tell the clinician the gain, and percent lets them compare patients.',
        },
      },
      { say: 'Report bad news in the same plain way as good: an event, a fall, a missed month, with dates. Honest reports are the ones doctors trust.' },
      { say: 'Next, charts. A picture can show progress at a glance, but a careless chart can mislead without any lie in the numbers.' },
      {
        say: 'The most common trick is a squeezed or cut axis. If the vertical axis starts at 400 instead of 0, a small gain looks enormous.',
        board: {
          title: 'Honest charts',
          lines: [
            'Start bar charts at zero',
            'Label axes with units, such as meters',
            'Show baseline and follow-up on the same scale',
            'Mark each session or week, not just the two ends',
            'Say what the chart cannot show, such as one patient only',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart for 430 m and 485 m starts its vertical axis at 420. What is wrong with it?',
          replies: [
            'It exaggerates the gain, since the first bar looks tiny next to the second',
            'Nothing; it makes the numbers clearer',
            'The bars should be red',
            'It should show only the second bar',
          ],
          right: 0,
          why: 'Cutting the axis makes a 13 percent gain look like a six-fold one: the bars would be 10 and 65 units tall. Start the axis at zero so the bars are in proportion to the values.',
        },
      },
      {
        lab: {
          title: 'Two charts of the same eight weeks',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has two charts of Mr. Tran’s weekly walk test. Judge which one a doctor can trust.',
          steps: [
            {
              do: 'Look at chart A',
              see: 'Chart A has its vertical axis running from 0 to 500 meters. The line rises from 430 to 485 across 8 weekly points, with units labeled on the axis.',
            },
            {
              do: 'Look at chart B',
              see: 'Chart B shows the same points, but its axis runs from 425 to 490, and it has no units. The line shoots up the page like a mountain.',
            },
            {
              do: 'Choose',
              ask: 'Which chart should go in the report?',
              replies: [
                'Chart B, because the gain stands out',
                'Chart A, which is in proportion and labeled',
                'Neither; charts are not allowed',
              ],
              right: 1,
              why: 'Chart A shows the same data without exaggerating it. A doctor who reads a mountain and then sees the numbers will trust the rest of your report less.',
            },
            {
              do: 'Check one more thing',
              ask: 'What should a good chart say about its limits?',
              replies: [
                'Nothing; limits make the report weaker',
                'That it shows one patient and does not prove the program caused the gain',
                'That the patient is cured',
              ],
              right: 1,
              why: 'One patient’s improvement is a fact worth reporting, but it does not prove the program caused it. Honest limits build trust.',
            },
          ],
          record: 'In your own words: what makes a chart honest in three words or fewer per point?',
          after: 'Honesty makes your reports believable, and a believable report is the one a doctor reads again.',
        },
      },
      {
        say: 'Now the report itself. A physician reads dozens a day, so yours should fit one page and say its main point first.',
        board: {
          title: 'One-page progress report',
          lines: [
            'Top: name, dates, program, one-line summary',
            'Baseline and follow-up, side by side',
            'What was done: sessions attended and the dose',
            'Concerns or events, with dates',
            'Plan and any question for the physician',
          ],
        },
      },
      {
        say: 'Here is a summary: Mr. Tran completed 32 of 36 sessions and walked 55 meters farther, 12.8 percent more, with no events.',
        board: {
          title: 'The summary line (Mr. Tran)',
          lines: [
            'Completed 32 of 36 sessions',
            'Six-minute walk: 430 m to 485 m (+55 m, +12.8%)',
            'No chest pain or events; BP stable at 118/74',
            'Goal met: walks the dog 30 min',
            'Plan: move to Phase 3 and a community program',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the best opening for the report?',
          replies: [
            'Mr. Tran was a pleasure to work with and tried hard.',
            'Mr. Tran completed 32 of 36 sessions and gained 55 m on the walk test, no events.',
            'The program was very successful this quarter.',
            'He probably should be cured by now.',
          ],
          right: 1,
          why: 'It states the facts and numbers first. Praise and sweeping claims are not wrong, but they do not tell the physician what changed.',
        },
      },
      {
        note: {
          prompt: 'Write the summary line of a progress report for a made-up client, with at least two numbers.',
          example: 'Completed 28 of 36 sessions; walk distance rose from 380 m to 440 m; no events; goal partly met.',
        },
      },
      { say: 'Keep a copy in the chart, and send the original by the secure route you learned in the last lesson.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Unit 3 ends here. You have seen the intake, the clinic message, the emergency plan and the report. Unit 4 is yours to build.' },
    ],
    recap: [
      'Compare week 12 with week 1 using measures taken the same way: walk distance, resting values, effort, attendance and the goal.',
      'Change from baseline in meters is the plain fact; percent change is change ÷ baseline × 100.',
      'An honest chart starts at zero, labels units, shows all points and states its limits.',
      'A one-page report opens with the numbers, shows baseline and follow-up, and ends with a plan and a question.',
    ],
    words: [
      { term: 'outcome', means: 'a measured result used to judge whether a program helped' },
      { term: 'percent change', means: 'the change divided by the starting value, times 100' },
      { term: 'attendance', means: 'sessions completed out of those scheduled' },
      { term: 'axis', means: 'the labeled line along a chart’s side or bottom' },
      { term: 'progress report', means: 'a short written summary of change sent to a doctor or team' },
    ],
    homework: {
      deed: 'Chart eight weeks of a number you track and write a short report',
      how: '1. Pick one number you can track for yourself, such as your daily steps, a 1-mile walk time or pushups in one set. Use at least 8 data points, which can be from your phone’s history. 2. Make a line chart in Sheets or Excel with a labeled axis and units. 3. Calculate the change from your first to last week, in units and percent. 4. Write a 4-line report: the summary, the numbers, one concern, one plan.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'exsc302-13',
    title: 'Your project: plan the safe-session packet',
    minutes: 13,
    goals: [
      'Choose an invented client and write a short profile',
      'List the six parts of a safe-session packet',
      'Plan four sittings and set the project’s ground rules',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. Over four lessons you will build something real and keep it: a complete safe-session packet for a client, to show to anyone.',
        board: {
          title: 'EXSC 302 · Lesson 13: Plan the packet',
          lines: [
            'The project: a safe-session packet for an invented client',
            'The six parts of the packet',
            'The four sittings, and the ground rules',
            'Writing the client profile',
          ],
        },
      },
      { say: 'A packet is what a clinic hands the trainer who works with one person: who they are, the dose, when to stop, and how to report.' },
      { say: 'Inventing the client also keeps you free to choose: you can make the case as hard or as plain as you want to learn from.' },
      {
        say: 'The client is invented. Designing exercise for a real patient is work for a trained, supervised professional, and real details are private.',
        board: {
          title: 'Ground rules',
          lines: [
            'Invent the client; never use a real person’s details',
            'Use published guidelines for every number',
            'Anything medical gets “check with the doctor”',
            'Test the plan on paper and on yourself only',
          ],
        },
      },
      { say: 'Choose one main condition from this class: heart, diabetes or lung disease. Add a second, such as knee arthritis or weak bones.' },
      {
        say: 'Then give the client a human side: an age, a few medicines, a life, and one goal in their own words with a number and a date.',
        board: {
          title: 'A client profile',
          lines: [
            'Age, main condition, one second condition',
            'Medicines, by type: beta blocker, insulin, inhaler',
            'Life: work, home, what they enjoy',
            'Goal: one thing, a number and a date',
            'A worry they have about exercise',
          ],
        },
      },
      {
        check: {
          ask: 'Which client is the right kind for your project?',
          replies: [
            'Your uncle, using his real chart',
            'An invented 67-year-old after a stent, with a goal of walking 30 minutes',
            'A real patient at a clinic where you volunteer',
            'A client with whatever condition, and no goal',
          ],
          right: 1,
          why: 'An invented client with a condition, a second condition and a measurable, dated goal gives you everything to plan and nothing private to protect.',
        },
      },
      {
        say: 'Now the packet itself. It has six parts, and each of the next three lessons builds one or two of them.',
        board: {
          title: 'The six parts',
          lines: [
            '1. Profile and intake summary (SBAR style)',
            '2. The dose: range, ceiling, warm-up, cool-down',
            '3. The stop list: signs to stop and who to call',
            '4. The session log, in a spreadsheet',
            '5. A handoff and a progress report, both mocked',
          ],
        },
      },
      { say: 'Part six is a summary page that opens the packet and tells a reader in thirty seconds what it holds. You will write it last, in Lesson 16.' },
      {
        say: 'You have four sittings, each about 30 to 45 minutes of homework. One lesson, one step. Plan them now, so the work never piles up.',
        board: {
          title: 'The four sittings',
          lines: [
            'Today: choose the client, write the profile',
            'Lesson 14: build the dose, stop list and log',
            'Lesson 15: test it against scenarios; fix it',
            'Lesson 16: write the handoff and report, assemble, show',
          ],
        },
      },
      { say: 'Keep each sitting small. A packet is built from short, finished pieces, and a finished small piece beats an unfinished big one.' },
      { say: 'Choose where the project will live: one folder or one document with a table of contents. Free tools are plenty, such as Google Docs and Sheets.' },
      {
        solve: {
          title: 'The first number in your packet',
          prompt: 'A sample client is 68. His resting pulse is 74 and his measured peak on his medicine is 134. What is the top of his 40 to 60 percent range, in bpm?',
          answer: 110,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'Reserve = 134 − 74. Take 60 percent of it.',
            'Reserve is 60. Sixty percent of 60 is 36. Add back 74.',
          ],
          solution: 'HRR = 134 − 74 = 60. 0.60 × 60 = 36. 74 + 36 = 110 bpm. The bottom of the range is 74 + 24 = 98, so the range is 98 to 110.',
          after: 'That kind of line will be in your packet, with the working shown next to it.',
        },
      },
      {
        code: {
          title: 'Write your client’s profile',
          kind: 'write',
          prompt: 'Write four to six sentences about your invented client: age, the main condition, the medicines, a second condition, and a goal in their words with a number and a date.',
          starter: '',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names a heart, diabetes or lung condition', uses: '\\b(heart|cardiac|diabetes|diabetic|COPD|lung|asthma)\\b', flags: 'i' },
            { name: 'Gives an age', uses: '\\b\\d{2}\\b' },
            { name: 'Has a date or deadline in the goal', uses: '\\b(week|weeks|month|months|by)\\b', flags: 'i' },
            { name: 'Not a real relative or friend', lacks: '\\b(my|your) (mom|dad|mother|father|friend|neighbor|brother|sister|uncle|aunt|grandma|grandpa|grandmother|grandfather)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a name and age: “Mr. Alvarez, 67, …”.',
            'Add the condition and the medicines by type, then the second condition.',
            'End with the goal: one thing he wants to do, a number and a date, like “30 minutes by week 12”.',
          ],
          solution: 'Mr. Alvarez, 67, had a heart attack six weeks ago and has one stent. He takes a beta blocker, a statin and aspirin. He also has mild knee arthritis, which aches on stairs. He is retired and lives with his wife. His goal is to walk his dog for 30 minutes without stopping by week 12. He worries most about chest pain.',
          review: 'The professor looks for an invented client, a clear main condition and second condition, medicines by type, and a goal that is in his words, measurable and dated.',
          after: 'Good. That profile is the first page of your packet. Keep it in the project folder.',
        },
      },
      {
        check: {
          ask: 'Why does the packet name medicines by type, such as beta blocker or insulin?',
          replies: [
            'Because brand names are hard to spell',
            'Because the type tells you what the medicine does to pulse, pressure or glucose',
            'Because doctors never use brand names',
            'Because the type tells you the dose',
          ],
          right: 1,
          why: 'The type tells you the effect that matters for exercise, like a blunted pulse or a risk of lows. Doses belong to the prescriber and are not yours to set.',
        },
      },
      {
        note: {
          prompt: 'In a few lines, write what you want your finished packet to be able to do for a reader.',
          example: 'A trainer who has never met my client could open it and run a safe first session.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'The plan is the project’s foundation. A clear client and a clear list of parts make the next three sittings short and easy.' },
    ],
    recap: [
      'The project is a safe-session packet for an invented client, built across four sittings of homework.',
      'Use an invented client with a main and a second condition, medicines by type, and a goal with a number and a date.',
      'The packet has six parts: profile, dose, stop list, log, handoff with a progress report, and a summary page.',
      'Ground rules: nothing real or private, numbers from published guidelines, and everything medical checked with a doctor.',
    ],
    words: [
      { term: 'packet', means: 'the set of documents that lets a trainer run a client’s sessions safely' },
      { term: 'composite client', means: 'an invented client built to practice on, not a real person' },
      { term: 'deliverable', means: 'a finished piece of work handed to someone' },
      { term: 'profile', means: 'a short description of who the client is' },
    ],
    homework: {
      deed: 'Invent your client and write the project plan',
      how: '1. Make a folder or a Google Doc called “Safe-Session Packet”. 2. Invent a client: age, main condition from this class, a second condition, medicines by type, a goal with a number and a date. 3. Write the profile in 4 to 6 sentences. 4. List the six parts and put a date next to each for the next three sittings. 5. Do not use any real person’s details.',
      link: 'https://www.aacvpr.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'exsc302-14',
    title: 'Your project: build the dose, the stop list and the log',
    minutes: 14,
    goals: [
      'Write the dose section with the range, ceiling and session shape',
      'Write a stop list and a call list that a trainer can follow',
      'Build a session log in a spreadsheet',
    ],
    steps: [
      {
        say: 'Today you build the working parts of your packet. By the end, a stranger should be able to run a safe session from your pages alone.',
        board: {
          title: 'EXSC 302 · Lesson 14: Build the packet',
          lines: [
            'The dose section: range, ceiling, shape of a session',
            'The stop list and the call list',
            'The session log, in a spreadsheet',
            'A dry run against the plan',
          ],
        },
      },
      { say: 'Start with the dose. Four things go on the page: how often, how hard, how long and what type. The same four you learned in Lesson 5.' },
      {
        say: 'Choose from the guidelines you know. Show your working, so a reader can check it, and give a range, never one number.',
        board: {
          title: 'The dose section',
          lines: [
            'How often: for example 3 days a week',
            'How hard: range from reserve, or RPE 11 to 14',
            'How long: warm-up, main work, cool-down, in minutes',
            'What type: walking, cycling, light resistance',
            'The ceiling, if there is one, and where it came from',
          ],
        },
      },
      { say: 'Say where each number came from, such as the AHA target-heart-rate page or the ADA guideline. A number with a source can be checked.' },
      { say: 'For a client on a beta blocker, say effort is the main guide and the pulse a second check. For diabetes or lung disease, add the numbers you read.' },
      {
        say: 'Next the stop list. Write it as a list a nervous trainer could read in ten seconds, with a clear action after each line.',
        board: {
          title: 'The stop list',
          lines: [
            'Stop: chest pain or pressure, fainting, severe breathlessness',
            'Stop: glucose under 70, or a reading outside your plan',
            'Stop: a sudden change from how the client looked',
            'Then: sit them down, follow the emergency plan',
            'Call: the doctor’s number and the emergency number',
          ],
        },
      },
      { say: 'Add the condition’s own lines. Heart failure: the weight-gain rule. Lung disease: the oxygen limit. Diabetes: the rule of 15 and fast carbohydrates.' },
      {
        check: {
          ask: 'Which stop-list line is best for the packet?',
          replies: [
            'Stop if the client looks bad.',
            'Stop for chest pain, fainting or severe breathlessness; sit him down; follow the plan.',
            'Use your judgment.',
            'Continue if the client wants to.',
          ],
          right: 1,
          why: 'A good line names the signs and says what to do next. Vague lines leave a nervous trainer to guess in the moment.',
        },
      },
      { say: 'Write for one reader: a trainer meeting this client for the first time. Naming that reader at the top sharpens every line below it.' },
      { say: 'Keep the language plain. A trainer on a bad day should not need a dictionary, so write short lines with a verb up front.' },
      {
        say: 'Then the log. A spreadsheet with one row per session lets you add, sort and spot patterns, just like the clinic’s.',
        board: {
          title: 'The session log columns',
          lines: [
            'Date | Session number | Minutes of main work',
            'Pulse before and after | RPE | Blood pressure if taken',
            'Glucose or oxygen readings, if your client needs them',
            'Symptoms, and what you did',
          ],
        },
      },
      { say: 'Put a total at the bottom with a SUM formula, and a column that counts sessions completed. A reader should see the client’s progress at a glance.' },
      {
        solve: {
          title: 'How many sessions in the program',
          prompt: 'Your client trains 3 days a week for 12 weeks. If he attends every session, how many sessions is that?',
          answer: 36,
          hints: [
            'Multiply sessions a week by the number of weeks.',
            '3 × 12.',
          ],
          solution: '3 sessions a week × 12 weeks = 36 sessions, the number many programs use for Phase 2.',
          after: 'Your log needs 36 rows to cover a full program. Make the sheet that long.',
        },
      },
      {
        lab: {
          title: 'A dry run with Dev',
          at: 2,
          intro: 'Come over to the treadmill. Dev will play your client, and you will run the first session from your packet, line by line. A practice run.',
          steps: [
            {
              do: 'Read the plan aloud',
              see: 'You say the dose: 3 days a week, 5-minute warm-up, 20 minutes at RPE 11 to 14, 5-minute cool-down. Dev says he can follow it, but asks what happens if his chest feels tight.',
            },
            {
              do: 'Answer Dev’s question',
              ask: 'Where in your packet should the answer to “what if my chest feels tight?” be?',
              replies: [
                'In the stop list, with the action and the emergency plan',
                'Nowhere; he should know',
                'Only in the client profile',
              ],
              right: 0,
              why: 'It belongs in the stop list, where a trainer under stress can find it in seconds. The client should hear it too, before the first session.',
            },
            {
              do: 'Begin the warm-up',
              see: 'Dev warms up at an easy pace. You write his pulse and effort in the first row of the log. The numbers are in range and he looks comfortable.',
            },
            {
              do: 'Spot a gap',
              see: 'Halfway through, Dev says, “Where do I note that my knee ached?” Your log has no column for it. The dry run found a gap before a real client did.',
            },
            {
              do: 'Fix it',
              ask: 'What is the simplest fix?',
              replies: [
                'Ask clients not to mention aches',
                'Add a notes column to the log',
                'Remove the symptom column',
              ],
              right: 1,
              why: 'A notes column catches the things you did not plan for. A dry run exists to find holes like this one.',
            },
          ],
          record: 'In your own words: what did running the plan out loud show you that reading it did not?',
          after: 'Running your own packet is the fastest way to find its holes. Add what you learned to the page.',
        },
      },
      {
        check: {
          ask: 'Your dose section says “exercise at 70% of maximum.” For a client on a beta blocker, what is the problem?',
          replies: [
            'The percent is too low',
            'His maximum cannot be trusted and there is no effort guide, so he could overshoot',
            'Percents should never be used',
            'It should say 100%',
          ],
          right: 1,
          why: 'A blunted pulse makes the maximum unreliable. The packet should use RPE 11 to 14, or a peak measured on his medicine.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does your packet tell a trainer what to do when something goes wrong?',
          look: ['stop list', 'action', 'emergency', 'call'],
          model: 'The stop list names the signs, tells the trainer to sit the client down and follow the emergency plan, and gives the doctor’s and emergency numbers. Condition-specific lines add rules like weight gain, oxygen limits or glucose.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'When your three working parts are written, your packet is usable. Next time you try to break it, and make it stronger.' },
    ],
    recap: [
      'The dose section gives how often, how hard, how long and what type, with a range, working shown and a ceiling where needed.',
      'The stop list names the signs, the action after each, and who to call; add the condition’s own lines.',
      'The session log is a spreadsheet with one row per session, a notes column and totals.',
      'Run the packet out loud as a dry run to find holes before a real client does.',
    ],
    words: [
      { term: 'dry run', means: 'a practice run of a plan to find its problems' },
      { term: 'stop list', means: 'the signs that end a session, with the action to take' },
      { term: 'call list', means: 'the numbers to ring in an emergency or a concern' },
      { term: 'SUM formula', means: 'a spreadsheet formula that adds a column of numbers' },
    ],
    homework: {
      deed: 'Write the dose, the stop list and the session log for your packet',
      how: '1. Write the dose section for your client with the working shown. 2. Write the stop list, with an action after every line and the condition’s own rules. 3. Build the log in Sheets or Excel with at least 36 rows, a notes column and a SUM at the bottom. 4. Read it all out loud once, as a dry run, and fix anything that stumbled. 5. Save everything in your project folder.',
      link: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'exsc302-15',
    title: 'Your project: test the packet and make it better',
    minutes: 14,
    goals: [
      'Test a packet against scenario cards and score it',
      'Check its numbers, scope and privacy with a checklist',
      'Revise from a reviewer’s feedback and keep a change note',
    ],
    steps: [
      {
        say: 'A packet nobody has tried to break is a guess. Today you break yours on purpose, then repair it, which is how real clinical documents get good.',
        board: {
          title: 'EXSC 302 · Lesson 15: Test and improve',
          lines: [
            'Scenario cards: what would the packet say?',
            'A four-point checklist',
            'A reviewer’s eyes',
            'The change note',
          ],
        },
      },
      { say: 'This is called testing a protocol. Hospitals and clinics drill their checklists against made-up trouble before real trouble comes.' },
      { say: 'Write six scenario cards, each one situation a trainer might meet in your client’s sessions. Then see whether your packet answers each one.' },
      {
        say: 'Cover a mix: a number out of range, a symptom, a bad day, a medicine question, a missed week and an emergency.',
        board: {
          title: 'Six scenario cards',
          lines: [
            'A reading is just outside the plan, or a new symptom',
            'The client is tired and wants to skip',
            'The client asks about changing a medicine',
            'The client missed two weeks, then returns',
            'The client collapses: what does the page say?',
          ],
        },
      },
      { say: 'Write each card in one or two sentences, in the voice of the client or the trainer. Short cards are easier to answer and easier to keep.' },
      { say: 'For each card, find the line in your packet that answers it. If you cannot point to a line, that is a gap, and gaps are what this lesson is for.' },
      {
        check: {
          ask: 'A scenario card says, “The client misses two weeks, then returns.” Your packet has no line for it. What do you do?',
          replies: [
            'Nothing; it probably will not happen',
            'Add a line: restart at an easier level and check how he feels first',
            'Delete the card',
            'Tell the client not to miss sessions',
          ],
          right: 1,
          why: 'A card with no answering line is a gap, and returns after a break are common. Adding a restart rule closes it.',
        },
      },
      {
        say: 'Then check the packet with four questions, taken one by one. They catch most errors in clinical writing.',
        board: {
          title: 'The four-point checklist',
          lines: [
            'Numbers: is every figure worked, between rest and max?',
            'Scope: does anything diagnose or change a medicine?',
            'Privacy: is any real person’s detail in it?',
            'Clarity: could a stranger follow it under stress?',
          ],
        },
      },
      {
        solve: {
          title: 'Score your cards',
          prompt: 'Your packet answered 5 of the 6 scenario cards. What percent of the cards did it handle, to one decimal place?',
          answer: 83.3,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide 5 by 6, then multiply by 100.',
            '5 ÷ 6 = 0.833.',
          ],
          solution: '5 ÷ 6 = 0.8333, so the packet handled 83.3 percent of the cards. The one it missed is the next thing to write.',
          after: 'Do not hide the miss. A scored test with a known gap is more trustworthy than a perfect-looking one.',
        },
      },
      {
        lab: {
          title: 'Break the packet',
          at: 0,
          intro: 'Come over to the demonstration table. Four scenario cards are laid out against a sample packet. Find what each one breaks.',
          steps: [
            {
              do: 'Turn the first card',
              ask: 'The card says the client’s pulse is 12 beats above his ceiling at minute 15. The packet says only “watch the pulse.” What is the gap?',
              replies: [
                'No rule says what to do when the ceiling is passed',
                'The pulse should not be measured',
                'The packet is perfect',
              ],
              right: 0,
              why: 'A packet must say what to do, not only what to watch. Add: slow down, recheck in two minutes, and stop if still over.',
            },
            {
              do: 'Turn the second card',
              ask: 'The client asks, “Should I take my pill before or after the session?” What does the packet need?',
              replies: [
                'An answer from the trainer',
                'A line sending medicine questions to the doctor or pharmacist',
                'A note that the client should skip the pill',
              ],
              right: 1,
              why: 'It is outside a trainer’s scope. The packet should say that medicine questions go to the doctor or pharmacist, and be recorded in the log.',
            },
            {
              do: 'Turn the third card',
              see: 'It reads: “The client forgot his water and his fast carbohydrate, and the gym is a mile from a shop.” The sample packet has no checklist for what to bring.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best change to the packet?',
              replies: [
                'Tell the client to be more careful',
                'Add a one-line bring list: water, fast carbohydrate, medicine, phone',
                'Cancel the session',
              ],
              right: 1,
              why: 'A bring list prevents the problem and takes five seconds to read. Blaming the client fixes nothing.',
            },
          ],
          record: 'In your own words: what kind of gap does a scenario card find that rereading never does?',
          after: 'Gaps hide in what the packet does not say. The cards make them visible.',
        },
      },
      { say: 'Fix the gaps in order of danger. A missing emergency line matters far more than a clumsy sentence in the profile.' },
      { say: 'Next, a fresh pair of eyes. Ask a friend or family member to read your packet and mark the first spot where they got lost. Lost readers are valuable.' },
      {
        say: 'Do not defend. Listen, write down every place they hesitated, and fix the clear ones. Ask a clinician if you know one, and thank them.',
        board: {
          title: 'Taking a review',
          lines: [
            'Ask: where did you first get lost?',
            'Ask: what would you do if this happened to you?',
            'Do not explain; fix the page instead',
            'Thank the reader, and note what changed',
          ],
        },
      },
      {
        check: {
          ask: 'A reviewer says your stop list is confusing. What is the best response?',
          replies: [
            'Explain what you meant until they understand',
            'Ask which line confused them, and rewrite it so it needs no explanation',
            'Ignore it; they are not a clinician',
            'Remove the stop list',
          ],
          right: 1,
          why: 'A page that needs your voice to be understood has failed in an emergency, when you are not there. Fix the line itself.',
        },
      },
      {
        note: {
          prompt: 'Write the change note for your packet: the gaps you found, and what you changed for each.',
          example: 'Gap: no restart rule after a missed week. Fix: added a line to restart at an easier level.',
        },
      },
      { say: 'Date every version and keep the old one. If a change makes things worse, you can go back, and your change note shows your thinking.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Testing and revising is what turns a school exercise into something an employer would trust. Next time, you finish it and show it.' },
    ],
    recap: [
      'Write six scenario cards and find the line in your packet that answers each; a card with no answer is a gap.',
      'Score the test honestly, such as 5 of 6 cards, and fix the miss.',
      'Use a four-point checklist: numbers, scope, privacy and clarity.',
      'Ask a reviewer where they got lost, fix the page rather than explain, and keep a change note.',
    ],
    words: [
      { term: 'scenario', means: 'a made-up situation used to test a plan' },
      { term: 'gap', means: 'a situation the document does not cover' },
      { term: 'peer review', means: 'having someone else read your work and say what is unclear' },
      { term: 'change note', means: 'a short record of what was fixed and why' },
    ],
    homework: {
      deed: 'Test your packet with six scenario cards and revise it',
      how: '1. Write six scenario cards, one on each of the types in this lesson. 2. For each, mark the line in your packet that answers it, and note any gap. 3. Score the packet as a percent. 4. Ask a friend or family member to read it and note where they got lost. 5. Fix the gaps and write a change note listing each fix. Do not ask anyone to act as a patient.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'exsc302-16',
    title: 'Your project: finish it, show it, and what comes next',
    minutes: 14,
    goals: [
      'Assemble the packet with a one-page summary and send it as a PDF',
      'Describe the project honestly on a résumé and in an interview',
      'Name the next steps toward a career in clinical exercise',
    ],
    steps: [
      {
        say: 'This is the last sitting. You will pull the packet together, write the page that opens it and learn to describe it truthfully to an employer.',
        board: {
          title: 'EXSC 302 · Lesson 16: Finish and show it',
          lines: [
            'Assemble the packet and the summary page',
            'Save it as a PDF and share it well',
            'A résumé line, and a 60-second answer',
            'What to learn and do next',
          ],
        },
      },
      { say: 'First write the missing parts: the SBAR handoff and a mock report, numbers marked MOCK. Then assemble: summary page first, change note last.' },
      {
        say: 'The summary page is for a reader with thirty seconds. It says what the packet is, who it is for and where to find each part.',
        board: {
          title: 'The summary page',
          lines: [
            'Title, your name, the date',
            'One line: a practice packet for an invented client',
            'The client in one sentence',
            'A contents list with page numbers',
            'One line on how it was tested, with the score',
          ],
        },
      },
      { say: 'Name the file clearly, such as Packet_YourName.pdf. A tidy file name is the first thing a reader sees, before a single word.' },
      { say: 'Check the pages for the little things: a title on every page, numbers aligned, units written, and no real person’s name or detail anywhere.' },
      { say: 'Then export it as a PDF. Google Docs and Word both do it in two clicks, and a PDF looks the same on every screen.' },
      {
        check: {
          ask: 'Where should the line “tested against six scenario cards, handled five” go?',
          replies: [
            'Nowhere, since it makes the packet look weaker',
            'On the summary page, where a reader sees how it was tested and trusts it more',
            'Only in a private diary',
            'On every page',
          ],
          right: 1,
          why: 'Reporting your test, even with a known miss, shows care. Readers trust a packet more when it states how it was checked.',
        },
      },
      {
        say: 'Now the résumé. The rule is simple: say exactly what the project was, and never claim clinical work you did not do.',
        board: {
          title: 'The honest résumé line',
          lines: [
            'Start with a verb: designed, built, wrote',
            'Say it was a practice project, with an invented client',
            'Name what you made, in three or four parts',
            'Add one number: scenario cards, sessions, pages',
            'Never claim to have treated or diagnosed anyone',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one honest résumé sentence for your project. Say it was a practice case with an invented client, what you built and one number, and claim no clinical work.',
          starter: 'Treated heart patients at a clinic and cured diabetes.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 18 and 60 words', words: [18, 60] },
            { name: 'Starts from what you did: built, designed, wrote or created', uses: '\\b(designed|built|created|wrote|developed)\\b', flags: 'i' },
            { name: 'Says it was a practice or case-study project', uses: '\\b(practice|invented|case study|case-study|simulated)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Claims no clinical work', lacks: '\\b(treated|diagnosed|patients|cured|certified)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb: “Built a practice packet for…”.',
            'Say “invented client” and list the parts: range, stop list, log, handoff.',
            'End with a number, such as “tested against 6 scenario cards”. Avoid the words treated, diagnosed, patients and cured.',
          ],
          solution: 'Built a practice case-study packet for an invented cardiac rehab client: target heart-rate range, stop list, session log and SBAR handoff, tested against 6 scenario cards.',
          review: 'The professor looks for honesty: a verb, the word practice or invented, what was built, a number, and no claim of treating real patients.',
          after: 'That line is true, specific and checkable, which is exactly what an employer wants.',
        },
      },
      {
        say: 'In an interview you may be asked, “Tell me about a project.” Use sixty seconds: the problem, what you did, what you found and what you would do next.',
        board: {
          title: 'A 60-second answer',
          lines: [
            'Problem: a client with a heart condition needs a safe plan',
            'What I did: wrote the dose, stop list, log and handoff',
            'What I found: my test caught a gap in the restart rule',
            'Next: I would learn from a real rehab team',
          ],
        },
      },
      { say: 'Notice the third line. Telling a gap you found and fixed makes you sound like a careful professional, not someone who has never been wrong.' },
      {
        say: 'What comes next? Most clinical exercise roles want a degree in exercise science or a related field, and a current CPR certification.',
        board: {
          title: 'Next steps',
          lines: [
            'Degree: exercise science, kinesiology or similar',
            'CPR and AED certification, kept current',
            'Shadow or volunteer at a cardiac or pulmonary rehab',
            'Look at ACSM’s clinical exercise physiologist credential',
            'Go to a student club, or an AACVPR or ACSM event',
          ],
        },
      },
      { say: 'Credential requirements, such as hours of experience, change and differ by employer. Read the current ones on the organization’s own site.' },
      {
        check: {
          ask: 'You are asked in an interview whether you have worked with patients. You have only done this project. What do you say?',
          replies: [
            'Yes, I have treated heart patients',
            'No clinical work yet, but I built and tested a practice packet and want to learn',
            'Say nothing',
            'Yes, but only a few',
          ],
          right: 1,
          why: 'Honesty protects clients and your reputation. A practice project, described truthfully with a plan to learn more, is a strong answer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to describe your project honestly, including the gap you found?',
          look: ['honest', 'trust', 'gap', 'learn'],
          model: 'Employers in health work trust people who are honest about what they have done. Mentioning a gap I found and fixed shows care and learning, and it keeps me from claiming experience I do not have.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have built something real: a packet, a test of it and an honest way to describe it. That is the class, in one file. Well done.' },
    ],
    recap: [
      'Assemble the packet with a summary page first, a PDF export and no real person’s detail anywhere.',
      'State how it was tested, such as 5 of 6 cards handled; honest tests build trust.',
      'On a résumé say it was a practice project with an invented client, name what you built, add a number and claim no clinical work.',
      'Next steps: a degree in exercise science or similar, CPR and AED certification, shadowing a rehab team and checking current credentials.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show a reader or employer' },
      { term: 'résumé', means: 'a one-page summary of your education, skills and experience' },
      { term: 'credential', means: 'a certificate or license showing training or qualification' },
      { term: 'ACSM', means: 'the American College of Sports Medicine, which sets exercise-science standards and certifications' },
      { term: 'shadowing', means: 'watching a professional work to learn the job' },
    ],
    homework: {
      deed: 'Finish the packet as a PDF and write your résumé line and 60-second answer',
      how: '1. Write the SBAR handoff (four lines, from your profile) and a one-page mock progress report for week 12, using invented numbers marked MOCK, in the formats from Lessons 9 and 12. 2. Assemble the packet: summary page, profile, dose, stop list, log, handoff, mock progress report, change note. 3. Check for any real person’s details and remove them. 4. Export it as a PDF and read it once on a phone. 5. Write one honest résumé line about it. 6. Write and say aloud your 60-second answer, and record it on your phone. 7. Look up the current requirements for a clinical exercise physiologist credential.',
      link: 'https://www.acsm.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A rehab patient is 50, resting heart rate 80, maximum estimated as 220 − age. What is the target at 50% of heart-rate reserve?',
    replies: ['125 bpm', '85 bpm', '135 bpm', '170 bpm'],
    right: 0,
    why: 'HRmax = 170 and HRR = 170 − 80 = 90. 50% of 90 is 45, and adding back the resting 80 gives 125 bpm.',
  },
  {
    ask: 'Why is perceived exertion used alongside heart rate for a rehab patient taking a beta blocker?',
    replies: [
      'Beta blockers raise the heart rate too much',
      'The pulse no longer tracks effort, so it is not a reliable guide',
      'RPE is more accurate than any monitor',
      'Beta blockers stop the ECG from working',
    ],
    right: 1,
    why: 'Beta blockers hold the pulse down, so a heart-rate target can lead to overexertion. How hard the patient feels they work is still a valid guide.',
  },
  {
    ask: 'Which finding during a treadmill test is a reason to stop the test right away?',
    replies: [
      'A slightly higher heart rate at each stage',
      'Systolic pressure falling as the workload rises, with dizziness',
      'Mild leg tiredness',
      'A rising systolic pressure with each stage',
    ],
    right: 1,
    why: 'A drop in systolic pressure as workload rises, especially with dizziness, suggests the heart cannot keep up. A rising pulse and pressure are normal responses.',
  },
  {
    ask: 'A client on insulin starts a long run with glucose at 80 mg/dL. What is the best advice?',
    replies: [
      'Start now, since 80 is in range',
      'Take extra insulin first',
      'Eat 15–30 g of carbohydrate, recheck, then start',
      'Skip carbohydrate to burn more fat',
    ],
    right: 2,
    why: 'Under about 90 mg/dL, a long run on insulin can drop the person into a low. Carbohydrate first, then recheck. Extra insulin would raise the risk.',
  },
  {
    ask: 'Which medicine class most clearly raises the risk of low blood sugar during exercise?',
    replies: ['Metformin alone', 'A GLP-1 medicine alone', 'A sulfonylurea', 'A statin'],
    right: 2,
    why: 'Sulfonylureas, such as glipizide, push the pancreas to release insulin whether or not sugar is high. Insulin itself carries the same risk. Metformin and GLP-1 drugs alone rarely cause lows.',
  },
  {
    ask: 'A meter reads 108 mg/dL. About what is that in mmol/L?',
    replies: ['1.7', '19.4', '60', '6.0'],
    right: 3,
    why: 'Divide mg/dL by 18: 108 ÷ 18 = 6.0 mmol/L. Multiplying instead would give a number in the thousands.',
  },
  {
    ask: 'Spirometry after a bronchodilator shows FEV1 1.5 L and FVC 3.0 L. What does the ratio suggest?',
    replies: [
      'A ratio of 0.50, which fits airflow obstruction such as COPD',
      'A ratio of 2.0, which is normal',
      'A ratio of 0.50, which is normal',
      'A ratio of 4.5, which means asthma only',
    ],
    right: 0,
    why: '1.5 ÷ 3.0 = 0.50, which is below 0.70 and fits obstruction. A normal healthy adult blows out most of the air in the first second, a ratio above 0.70.',
  },
  {
    ask: 'A teenager has exercise-induced asthma. Which plan is most appropriate before a hard run on a cold day?',
    replies: [
      'No warm-up, so the airways stay cool',
      'Warm up gradually, use the rescue inhaler as prescribed, cover the mouth, keep the inhaler close',
      'Run only in dry cold air',
      'Hold breath during the effort',
    ],
    right: 1,
    why: 'A gradual warm-up, a prescribed inhaler before exercise and warming the air with a scarf or mask lower the chance of an attack. The inhaler should always be close.',
  },
  {
    ask: 'A patient has a T-score of −3.1 at the hip. Which statement is correct?',
    replies: [
      'Normal bone density',
      'Low bone mass but not osteoporosis',
      'Osteoporosis, so avoid loaded spinal flexion and work on balance and bone loading',
      'It means the scan failed',
    ],
    right: 2,
    why: 'A T-score of −2.5 or lower is osteoporosis. Safe exercise loads bone through weight-bearing and resistance work, trains balance to prevent falls and avoids loaded spinal flexion.',
  },
  {
    ask: 'A patient on chemotherapy has a fever of 101 °F and wants to do her usual walk. What do you do?',
    replies: [
      'Walk slowly for ten minutes',
      'Walk indoors in a warm room',
      'Do strength work instead',
      'Skip the walk and have her call the oncology team right away',
    ],
    right: 3,
    why: 'A fever of 100.4 °F or higher during chemotherapy can mean a serious infection, so it is a same-day call to the care team. No exercise until she has been seen.',
  },
  {
    ask: 'A client on a beta blocker has a resting pulse of 60 and a peak of 130 measured on her medicine. What is her target at 50% of reserve?',
    replies: ['65 bpm', '90 bpm', '95 bpm', '125 bpm'],
    right: 2,
    why: 'HRR = 130 − 60 = 70. Half of 70 is 35, and adding back the resting 60 gives 95 bpm. Using her measured peak, not 220 minus age, is right on a beta blocker.',
  },
  {
    ask: 'A client with type 1 diabetes reads 240 mg/dL, and a ketone strip shows a moderate level. What is the right call?',
    replies: [
      'Hold the exercise and follow her care plan for the ketones',
      'Do a hard session to burn the sugar down',
      'Take extra juice and go ahead',
      'Walk gently, since 240 is fine',
    ],
    right: 0,
    why: 'High glucose with ketones means the body lacks insulin, and exercise can push both higher. Hold, and follow her care plan or call her clinic.',
  },
  {
    ask: 'A patient’s FEV1 is 1.5 L and her predicted FEV1 is 2.5 L. By the GOLD grades in this class, what grade is she in, given a low ratio?',
    replies: [
      'Grade 1, mild (80% or more)',
      'Grade 2, moderate (50 to 79%)',
      'Grade 3, severe (30 to 49%)',
      'Grade 4, very severe (under 30%)',
    ],
    right: 1,
    why: '1.5 ÷ 2.5 = 0.60, or 60 percent of predicted. That falls in the 50 to 79 percent band, which is grade 2, moderate.',
  },
  {
    ask: 'A heart failure client weighed 171 lb yesterday and 174 lb today, with new ankle swelling, and feels fine. What is the call?',
    replies: [
      'Go ahead, since he feels fine',
      'Do a harder session to burn the fluid',
      'Change to a longer warm-up and proceed',
      'Hold the session and tell the team the same day',
    ],
    right: 3,
    why: 'A gain of 3 lb in a day with swelling can mean fluid is building up. Hold and report, even though he feels fine.',
  },
  {
    ask: 'A client asks, “Should I take less of my insulin on days I exercise?” What do you say?',
    replies: [
      'Yes, take about half on exercise days',
      'That is a question for your doctor; I will note it and pass it on',
      'No, never change it, and I will tell you the right dose',
      'Ask a friend with diabetes',
    ],
    right: 1,
    why: 'Medicine doses belong to the prescriber. You record the question and your readings and pass them to the clinic, without giving a dose.',
  },
  {
    ask: 'In an SBAR handoff, which line belongs under Background?',
    replies: [
      'Please confirm his pulse limit with the cardiologist',
      'His walk test today was 430 meters',
      'He had a heart attack and a stent three weeks ago and takes metoprolol',
      'He seems tired today',
    ],
    right: 2,
    why: 'Background is the history and context: the event, the procedure and the medicines. Your findings are the Assessment and your request is the Recommendation.',
  },
  {
    ask: 'A colleague collapses and has no normal breathing. After calling for help and the AED, what do you do with your hands?',
    replies: [
      'Compress the center of the chest about 2 inches deep at 100 to 120 a minute',
      'Wait for the doctor to arrive before touching him',
      'Give water and prop him up',
      'Compress gently, about half an inch, once a second',
    ],
    right: 0,
    why: 'With no normal breathing, start CPR: center of the chest, hard and fast, about 2 inches deep and 100 to 120 a minute, until the AED or help arrives.',
  },
  {
    ask: 'A client walked 380 meters at baseline and 437 meters at week 12. What is the percent change in distance?',
    replies: ['5%', '10%', '13%', '15%'],
    right: 3,
    why: 'The gain is 437 − 380 = 57 meters. 57 ÷ 380 = 0.15, so the distance rose 15 percent over baseline.',
  },
  {
    ask: 'A progress report’s bar chart shows 380 m and 437 m with the vertical axis starting at 370. What is wrong with it?',
    replies: [
      'Nothing; it shows the gain clearly',
      'The axis is cut, so the gain looks much bigger than it is; start at zero',
      'It should show only the second bar',
      'The bars should be thinner',
    ],
    right: 1,
    why: 'A cut axis exaggerates change. Starting at zero keeps the bars in proportion, so a 15 percent gain looks like a 15 percent gain.',
  },
  {
    ask: 'Your project was a practice packet for an invented cardiac rehab client. Which résumé line is honest?',
    replies: [
      'Treated cardiac rehab patients and improved their outcomes',
      'Managed a cardiac rehab program for a hospital',
      'Built a practice packet for an invented cardiac rehab client and tested it against 6 scenarios',
      'Certified clinical exercise physiologist, project experience',
    ],
    right: 2,
    why: 'It says exactly what it was: a practice packet, an invented client and a test with a number. The other lines claim clinical work or credentials the project did not give.',
  },
];
