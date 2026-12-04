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
];
