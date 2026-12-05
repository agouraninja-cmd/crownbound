// KIN 301 — Exercise Testing & Prescription. Professor Ingrid Haugstad, the
// Performance Lab (the Fieldhouse, Laurelcrest). Screening and risk before
// exercise, testing aerobic fitness and body makeup, testing strength, power
// and flexibility, and writing a safe, progressive program, following ACSM
// guidelines. Its stations: 0 the demonstration table (client cards, the
// bench, the calipers), 1 the running frame (Dana: the walking test, her
// zones), 2 the force plates (Kofi: a jump and his two legs). Needs KIN 201.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin301-1',
    title: 'Screening and risk before exercise',
    minutes: 13,
    goals: [
      'Run a client through the ACSM pre-exercise screening questions',
      'Decide whether a client needs medical clearance first',
      'Take resting measures and name the signs that stop a test',
    ],
    steps: [
      {
        say: "Welcome to the part of the course where you start doing the work of a professional. Before any client lifts or runs for you, you screen them.",
        board: {
          title: 'KIN 301 · Lesson 1: Screening and risk',
          lines: [
            'Why we screen',
            'The ACSM screening questions',
            'Medical clearance: who needs it',
            'Resting measures and stop signs',
          ],
        },
      },
      { say: 'Exercise is safe for nearly everyone. But hard effort briefly raises the chance of a heart event in people with hidden heart disease.' },
      { say: 'The event is rare. Screening is how a professional finds the few people who need a doctor first, and sends the rest on their way with confidence.' },
      {
        say: 'The American College of Sports Medicine, ACSM, uses a short screen. It asks three things. First: does the person already exercise?',
        board: {
          title: 'The ACSM screen: three questions',
          lines: [
            '1. Do they exercise regularly? (planned, at least moderate,',
            '   30+ min, 3+ days a week, for the last 3 months)',
            '2. Known heart, metabolic or kidney disease?',
            '3. Any signs or symptoms of those diseases?',
          ],
        },
      },
      { say: 'Cardiovascular disease means heart, blood vessel or stroke disease. Metabolic means diabetes, type 1 or type 2. Renal means kidney.' },
      {
        say: 'Signs and symptoms are what the body says. A client who reports any of these needs a medical opinion before exercise.',
        board: {
          title: 'Signs and symptoms to ask about',
          lines: [
            'Chest pain, pressure or tightness',
            'Shortness of breath at rest or with light effort',
            'Dizziness or fainting; a racing or skipping heartbeat',
            'Swollen ankles; calf pain when walking that eases at rest',
            'Unusual fatigue or breathlessness with usual activity',
          ],
        },
      },
      {
        say: 'Put the answers together. This is the logic of the ACSM screen. Check the current ACSM edition, because guidance gets revised.',
        board: {
          title: 'What the answers mean',
          lines: [
            'Any symptom: medical clearance before exercising',
            'Not active + known disease: clearance first, then start light',
            'Active + known disease, no symptoms: carry on at moderate;',
            '   clearance first before any vigorous work',
            'No known disease, no symptoms: go ahead; build up gradually',
          ],
        },
      },
      { say: 'Many gyms use a form called the PAR-Q+, with seven general yes-or-no questions. A yes leads to follow-ups, and sometimes a note from a doctor.' },
      {
        check: {
          ask: 'Maria, 34, has run 40 minutes three times a week for a year. No disease, no symptoms. She wants to train for a 10K. What does the screen say?',
          replies: ['Get a stress test first', 'Clearance is needed because she is a woman over 30', 'No medical clearance needed; she can continue and build up gradually'],
          right: 2,
          why: 'She is a regular exerciser with no known disease and no symptoms. The ACSM screen says she can continue and progress gradually. A stress test is not routine for someone like her.',
        },
      },
      { say: 'The health history goes deeper. Ask about medicines, injuries, surgeries and family heart history. Some medicines change how the heart responds.' },
      { say: 'Beta-blockers hold the heart rate down. Insulin changes blood sugar with exercise. Blood pressure pills can cause dizziness when standing up fast.' },
      { say: 'Next, informed consent. The client learns what the tests involve, the risks and the benefits, and signs. They can stop at any time.' },
      {
        say: 'Then the resting measures. Take heart rate and blood pressure seated, after five quiet minutes. Take blood pressure twice or more and average.',
        board: {
          title: 'Resting vitals before a test',
          lines: [
            'Seated 5 minutes first; cuff of the right size',
            'Two or more readings, a minute apart; average them',
            'ACSM: resting BP above 200/110 is a reason to hold off',
            'Acute illness or fever: postpone',
          ],
        },
      },
      { say: 'U.S. categories (2017, kept in 2025): normal is under 120/80. Elevated, 120–129 and under 80. Stage 1, 130–139 or 80–89. Stage 2, 140 or 90 and up.' },
      { say: 'Above 180 or 120 is a crisis range: no exercise, and get medical help at once. One session never makes a diagnosis. A clinician confirms over time.' },
      {
        check: {
          ask: 'Sam, 30, has not exercised in years. No known disease, no symptoms. He wants to start walking and light lifting. What does the screen say?',
          replies: ['He needs a stress test first', 'He can start light to moderate and build up gradually', 'He should wait until he is more fit'],
          right: 1,
          why: 'No known disease and no symptoms: no clearance is needed. An inactive person starts at light to moderate effort and progresses gradually, rather than jumping in hard.',
        },
      },
      {
        lab: {
          title: 'Screening three clients',
          at: 0,
          intro: 'Come over to the demonstration table. Three intake forms are laid out. We are going to screen each client the way a clinic would.',
          steps: [
            {
              do: "Read Marcus's form",
              see: 'Marcus is 49. He sits at a desk all day, takes metformin for type 2 diabetes, and has had no chest pain or dizziness. He wants to start jogging.',
            },
            {
              do: 'Decide what happens next for Marcus',
              ask: 'By the ACSM screen, what is the next step for Marcus?',
              replies: ['Start him on hard intervals today', 'Recommend medical clearance, then begin light to moderate and progress slowly', 'Send him home; it is unsafe'],
              right: 1,
              why: 'Not active, known metabolic disease, no symptoms: clearance is recommended first. Then a light to moderate start, building gradually. It is neither a hard start nor a refusal.',
            },
            {
              do: "Read Ed's form",
              see: 'Ed is 64 and walks daily. He mentions, almost in passing, a pressure in his chest when he climbs the hill by his house. It eases when he stops to rest.',
            },
            {
              do: 'Decide what happens next for Ed',
              ask: 'What should you do with Ed?',
              replies: ['Tell him to push through it to build his heart', 'Stop and refer him for a medical evaluation before any testing or training', 'Run a hard test to see what happens'],
              right: 1,
              why: 'Chest pressure with effort that eases at rest is a symptom that needs a medical evaluation. A professional never tests or trains through it. Ed gets a doctor first.',
            },
            {
              do: "Read Priya's form",
              see: 'Priya is 27. She runs four days a week and lifts twice. No disease, no symptoms, no medicines. She wants to add speed work.',
            },
            {
              do: 'Decide what happens next for Priya',
              ask: 'What does the screen say for Priya?',
              replies: ['Medical clearance first', 'No clearance is needed; she may progress gradually', 'Only light exercise is allowed'],
              right: 1,
              why: 'She is a regular exerciser with no disease and no symptoms. She can continue and progress gradually. The professional watches how she responds as the work gets harder.',
            },
          ],
          record: 'In your own words: why is a client who says "it eases when I rest" not a reason to relax?',
          after: 'Three clients, three paths. Screening is not about saying no. It is about getting the right start.',
        },
      },
      {
        say: 'Even with a clean screen, you watch during the test. These are signs to stop it.',
        board: {
          title: 'Stop the test when',
          lines: [
            'Chest pain or pressure; unusual shortness of breath',
            'Dizziness, confusion, pale or bluish skin',
            'Blood pressure drops as the workload rises',
            'The client asks to stop; equipment fails',
          ],
        },
      },
      { say: 'A client can always stop. A professional should too. If you are unsure whether a sign is serious, stop, sit them down, and get help. Never diagnose.' },
      {
        solve: {
          title: 'Average the readings',
          prompt: 'A client\'s seated blood pressure is taken three times: 146/94, 138/90 and 142/92. What is the average systolic pressure in mmHg?',
          answer: 142,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: [
            'Add the three top numbers: 146 + 138 + 142.',
            'The sum is 426. Divide by 3.',
          ],
          solution: '146 + 138 + 142 = 426. 426 ÷ 3 = 142 mmHg. The diastolic average is (94 + 90 + 92) ÷ 3 = 92, so the average is 142/92.',
          after: '142/92 is in the stage 2 range of the 2017 U.S. categories. One session is never a diagnosis. Send the client to a clinician for confirmation.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do professionals screen before testing, even though exercise is safe for most people?',
          look: ['risk', 'heart', 'hidden', 'clearance', 'symptoms'],
          model: 'Exercise is safe for most people, but hard effort can trigger a problem in someone with hidden heart disease. Screening finds the few who need a doctor first, and lets everyone else begin with confidence.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The ACSM screen asks about current activity, known heart, metabolic or kidney disease, and symptoms.',
      'Any symptom means medical clearance first. Known disease in an inactive person also means clearance first.',
      'Take heart rate and blood pressure seated after rest, and average at least two blood pressure readings.',
      'Stop a test for chest pain, dizziness, unusual breathlessness or a falling blood pressure. Never diagnose; refer.',
    ],
    words: [
      { term: 'pre-exercise screening', means: 'questions and checks to find out whether a person should see a doctor before exercising' },
      { term: 'medical clearance', means: 'a clinician\'s approval to begin or step up exercise' },
      { term: 'PAR-Q+', means: 'a standard yes-or-no health questionnaire used before exercise' },
      { term: 'informed consent', means: 'a client\'s signed agreement after hearing the risks and benefits of testing' },
      { term: 'cardiovascular disease', means: 'disease of the heart or blood vessels, including stroke' },
      { term: 'beta-blocker', means: 'a medicine that slows the heart and lowers its response to exercise' },
    ],
    homework: {
      deed: 'Screen yourself, then a friend, with the PAR-Q+',
      how: 'Search for the PAR-Q+ (it is free and made by the PAR-Q+ Collaboration). Fill it out for yourself. Then ask a friend, who agrees, to fill it out, and walk through the ACSM three questions with them: do they exercise regularly, any known disease, any symptoms? Write down what you would recommend. Do not give medical advice. Refer to a clinician if anything is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin301-2',
    title: 'Testing aerobic fitness and body makeup',
    minutes: 14,
    goals: [
      'Explain how a submaximal test estimates fitness and where it can go wrong',
      'Estimate oxygen use on a treadmill from speed and grade',
      'Measure waist, BMI and body fat, and say what each can and cannot tell you',
    ],
    steps: [
      {
        say: 'Last time you learned to decide whether a client may test. Today we do the testing: first the heart and lungs, then body makeup.',
        board: {
          title: 'KIN 301 · Lesson 2: Aerobic fitness and body makeup',
          lines: [
            'Maximal vs submaximal testing',
            'The walking test and the treadmill equation',
            'Waist, BMI and body fat',
            'What each number can and cannot say',
          ],
        },
      },
      { say: 'Why test at all? To set a baseline, to guide the program, and to show the client progress. A number they can see keeps them going.' },
      { say: 'The gold standard is a maximal test with a gas analyzer, like Dana\'s in this lab. It needs equipment and an exhausted client, so it is rarely used.' },
      {
        say: 'Most professionals use a submaximal test. The client works at one or more easy loads, and you estimate fitness from the heart rate.',
        board: {
          title: 'How a submaximal test works',
          lines: [
            'Heart rate rises in a straight line with workload',
            'Measure HR at one or two steady loads',
            'Extend the line to age-predicted max (220 − age)',
            'Read off the load, then the VO₂max',
          ],
        },
      },
      { say: 'Notice the assumptions: a steady heart rate, a rested client, no heart-rate medicine. And the predicted maximum is rough, often off by 10 beats.' },
      { say: 'So a submaximal result is an estimate. Use it to compare a client with themselves over time, not to rank them against others.' },
      { say: 'For safety, a submaximal test usually ends when the heart rate reaches 85 percent of the age-predicted maximum, or earlier for any stop sign.' },
      {
        check: {
          ask: 'A client who takes a beta-blocker does a submaximal test. Her heart rate stays low at each load. What happens to the estimate?',
          replies: ['It underestimates her fitness', 'It is unaffected', 'It overestimates her fitness'],
          right: 2,
          why: 'The medicine holds her heart rate down, so the line projects a higher max workload than she can do. The estimate comes out too fit. This is why you ask about medicines first.',
        },
      },
      {
        say: 'One simple field test is the one-mile walk. The client walks a mile as fast as they can, and you record the time and the heart rate at the end.',
        board: {
          title: 'The Rockport one-mile walk',
          lines: [
            'Walk 1 mile, fast, no running',
            'Record time (min) and HR at the end (bpm)',
            'VO₂max = 132.853 − 0.0769 × weight (lb)',
            '  − 0.3877 × age + 6.315 × (1 male, 0 female)',
            '  − 3.2649 × time (min) − 0.1565 × HR',
          ],
        },
      },
      {
        lab: {
          title: 'Dana walks a mile on the frame',
          at: 1,
          intro: 'Come over to the running frame. Dana will do the one-mile walk, and we will score it with the formula on the board.',
          steps: [
            {
              do: 'Set the belt and start the walk',
              see: 'Dana walks briskly and never breaks into a run. Her arms swing and her breathing is steady and deep, with a little effort in her face.',
            },
            {
              do: 'Stop the clock at one mile',
              see: 'The belt reads one mile at 15 minutes flat. Dana grabs a pulse monitor at once: 130 beats per minute.',
            },
            {
              do: 'Choose the readings for the formula',
              ask: 'Besides her age, weight and sex, which two readings go into the formula?',
              replies: ['Time to finish the mile and heart rate at the end', 'Resting heart rate and blood pressure', 'Distance and belt speed'],
              right: 0,
              why: 'The Rockport formula uses the time to finish the mile and the heart rate right at the end. A slower, harder walk means lower fitness.',
            },
            {
              do: 'Score it',
              see: 'Dana is a 32-year-old woman, 140 pounds. The formula gives 40.4 mL/kg/min. For a woman her age that is a good result.',
            },
          ],
          record: 'In your own words: what might make a client\'s walk test result unfair on a given day?',
          after: 'A field test needs only a measured mile. Built on adults 30 to 69, it fits them best. Do it the same way each time and the trend is trustworthy.',
        },
      },
      {
        say: 'Sometimes the load is a treadmill, and you want the oxygen it demands. ACSM has an equation for walking. Speed is in meters per minute.',
        board: {
          title: 'ACSM walking equation',
          lines: [
            'VO₂ (mL/kg/min) = 0.1 × speed + 1.8 × speed × grade + 3.5',
            'Speed in m/min. 1 mph = 26.8 m/min',
            'Grade as a fraction: 5% = 0.05',
            '1 MET = 3.5 mL/kg/min (rest)',
          ],
        },
      },
      {
        solve: {
          title: 'Oxygen cost of a treadmill walk',
          prompt: 'A client walks at 3.0 mph on a 5% grade. Using the ACSM walking equation (1 mph = 26.8 m/min), what is the oxygen cost in mL/kg/min?',
          answer: 18.8,
          tolerance: 0.2,
          unit: 'mL/kg/min',
          hints: [
            'Speed: 3.0 × 26.8 = 80.4 m/min.',
            '0.1 × 80.4 = 8.04. 1.8 × 80.4 × 0.05 = 7.236. Add 3.5.',
          ],
          solution: 'Speed = 3.0 × 26.8 = 80.4 m/min. 0.1 × 80.4 = 8.04. 1.8 × 80.4 × 0.05 = 7.236. VO₂ = 8.04 + 7.236 + 3.5 = 18.8 mL/kg/min, about 5.4 METs.',
          after: 'About 5.4 METs: a brisk, moderate effort. Add grade and the cost climbs quickly.',
        },
      },
      {
        say: 'Now body makeup. The simplest number is BMI, body mass index: weight in kilograms divided by height in meters, squared.',
        board: {
          title: 'BMI and waist',
          lines: [
            'BMI = kg ÷ m² (U.S.: 703 × lb ÷ in²)',
            'Under 18.5 underweight · 18.5–24.9 normal',
            '25–29.9 overweight · 30 and over obese',
            'Waist above 102 cm (40 in) men, 88 cm (35 in) women: more risk',
          ],
        },
      },
      { say: 'BMI is quick, but it only knows weight and height. It cannot tell muscle from fat, or where the fat sits.' },
      { say: 'Belly fat carries more risk than hip fat. Measure the waist with a tape just above the hip bones, after a normal breath out. Snug, not squeezing.' },
      {
        check: {
          ask: 'A muscular lifter has a BMI of 31 but looks lean. What is the best conclusion?',
          replies: ['He is obese by any measure', 'BMI cannot separate muscle from fat, so check waist and body fat', 'BMI is useless for everyone'],
          right: 1,
          why: 'BMI counts muscle as weight. For him it overstates fat. Waist and a body fat measure give a better picture. For most people, BMI is still a useful screen.',
        },
      },
      { say: 'To estimate body fat directly, you can pinch skinfolds with calipers at set sites. You add the folds, then a formula turns the sum into body density.' },
      { say: 'Density becomes percent fat with the Siri equation: 495 divided by density, minus 450. Skinfolds can be off by a few points, even in good hands.' },
      {
        lab: {
          title: 'Skinfold measurements at the table',
          at: 0,
          intro: 'Come to the demonstration table. We have a set of calipers, and Kofi has agreed to be measured at three sites, the way a lab does it.',
          steps: [
            {
              do: 'Pick up the fold at the first site',
              see: 'You pinch the skin and fat at the chest, on a diagonal fold, about a centimeter from where the calipers go. The calipers close on the fold. Hold for two seconds and read.',
            },
            {
              do: 'Measure all three sites',
              see: 'Kofi\'s chest is 10 mm, abdomen 20 mm and thigh 15 mm, always on his right side. You measure each site twice and average; if the two differ by more than 2 mm, you measure again.',
            },
            {
              do: 'Read the sum and the density',
              see: 'The sum is 45 mm. The Jackson-Pollock equation for a 24-year-old man gives a body density of about 1.07.',
            },
            {
              do: 'Convert density to percent fat',
              ask: 'Using Siri (495 ÷ density − 450), what is the body fat at a density of 1.07?',
              replies: ['4.4%', '12.6%', '21.4%'],
              right: 1,
              why: '495 ÷ 1.07 = 462.6, and 462.6 − 450 = 12.6 percent. Treat it as about 12 to 13 percent, give or take a few points.',
            },
          ],
          record: 'In your own words: why should the same person measure the folds each time you retest a client?',
          after: 'Skinfolds are cheap and portable, but only as good as the tester. A trained, consistent hand makes them useful.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a submaximal test an estimate, and when should you doubt it?',
          look: ['heart rate', 'predicted', 'maximum', 'medicine', 'estimate'],
          model: 'A submaximal test projects the heart rate line to a predicted maximum, which is rough, and it assumes a steady heart rate. A heart-rate medicine, caffeine, illness or poor pacing would throw it off.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A submaximal test estimates fitness from the heart rate at easy loads. It can be off, and a beta-blocker makes it overestimate fitness.',
      'The Rockport mile walk uses time and the ending heart rate. The ACSM walking equation turns speed and grade into oxygen cost.',
      'BMI = kg ÷ m². It cannot tell muscle from fat. Waist above 102 cm (men) or 88 cm (women) adds risk.',
      'Skinfolds give density, and Siri turns density into percent fat: 495 ÷ density − 450. Expect an error of a few points.',
    ],
    words: [
      { term: 'submaximal test', means: 'a test at less than all-out effort, used to estimate maximal fitness' },
      { term: 'age-predicted maximum heart rate', means: 'the estimate 220 minus age; it can be off by 10 or more beats' },
      { term: 'MET', means: 'a unit of effort; 1 MET is resting oxygen use, about 3.5 mL/kg/min' },
      { term: 'BMI', means: 'body mass index: weight in kg divided by height in meters, squared' },
      { term: 'skinfold', means: 'a pinch of skin and fat measured with calipers at a set site' },
      { term: 'body density', means: 'mass divided by volume; higher density means leaner' },
    ],
    homework: {
      deed: 'Find your BMI, waist and an estimated VO₂ from a mile walk',
      how: 'Measure your height and weight and work out BMI (kg ÷ m², or 703 × lb ÷ in²). Measure your waist just above the hip bones after a normal breath out. Then walk one mile as fast as you can on a track, noting time and heart rate at the end, and plug them into the Rockport formula. The formula was built on adults 30 to 69, so it is rougher for a young adult. Do not use the number to judge yourself. Keep it as a baseline.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin301-3',
    title: 'Testing strength, power and flexibility',
    minutes: 14,
    goals: [
      'Run the one-repetition-max test safely and estimate it from a lighter set',
      'Pick tests of muscular endurance, grip, power and flexibility',
      'Order a test session so one test does not spoil the next',
    ],
    steps: [
      {
        say: 'Heart and lungs are done. Now the muscles and joints: how strong, how powerful, how bendy. These tests are quick, and clients get hurt if you rush.',
        board: {
          title: 'KIN 301 · Lesson 3: Strength, power, flexibility',
          lines: [
            'Test order and good testing',
            'The one-repetition max (1RM)',
            'Endurance, grip and power tests',
            'Measuring flexibility',
          ],
        },
      },
      { say: 'A good test is valid: it measures what you want. It is reliable: it gives the same answer twice. And it is standardized: done the same way every time.' },
      {
        say: 'When you test several things in one visit, order matters. Tired muscles spoil the strength tests, and cold muscles spoil flexibility.',
        board: {
          title: 'A typical order for a testing session',
          lines: [
            '1. Resting heart rate and blood pressure',
            '2. Body composition',
            '3. Aerobic fitness',
            '4. Muscular strength and endurance',
            '5. Flexibility (muscles warm)',
          ],
        },
      },
      {
        check: {
          ask: 'A client has a 1RM test, a sit-and-reach and a resting blood pressure on the list. Which goes first?',
          replies: ['Resting blood pressure', 'The 1RM test', 'The sit-and-reach'],
          right: 0,
          why: 'Resting measures come first because effort changes them. Strength comes before flexibility because stretching first can reduce force.',
        },
      },
      { say: 'Strength is the most force a muscle can make. The classic test is the one-repetition max, or 1RM: the heaviest weight lifted once with good form.' },
      {
        say: 'You do not jump to a max. You warm up, build in stages, and rest between tries. A spotter is required.',
        board: {
          title: '1RM test steps',
          lines: [
            'Warm up: 5–10 easy reps, rest 1 min',
            'Light set of 3–5 reps (about 60–80% of a guess), rest 2 min',
            'Add a bit: about 5–10% upper body, 10–20% lower',
            'Rest 3–5 min between tries; find the max in 3–5 tries',
          ],
        },
      },
      { say: 'The result is the heaviest lift done with full range of motion and good form. A lift that fails, or that you have to rescue, does not count.' },
      { say: 'A 1RM is not for everyone. A novice, an older client or someone with high blood pressure is better tested with a lighter weight and more reps.' },
      {
        lab: {
          title: 'A bench press 1RM with Kofi',
          at: 0,
          intro: 'Come to the demonstration table. Kofi is about to find his bench press max with you spotting. We will follow the steps on the board.',
          steps: [
            {
              do: 'Warm him up',
              see: 'Kofi does 8 slow reps with 95 pounds and rests a minute. Then he does 4 reps at 135 pounds and rests two minutes. His form is clean and the bar speed is good.',
            },
            {
              do: 'First max attempt at 155 pounds',
              see: 'The bar goes up smoothly, with plenty to spare. Kofi smiles. You write down: 155 lb, made.',
            },
            {
              do: 'Choose the next load',
              ask: 'After a smooth 155, which load comes next?',
              replies: ['About 165 pounds, roughly 5 to 10% more', '225 pounds, nearly 50% more', '155 pounds again'],
              right: 0,
              why: 'Upper body jumps of about 5 to 10 percent keep the test safe and finish it in 3 to 5 tries. A huge jump risks a failed lift and an injury. Repeating wastes tries.',
            },
            {
              do: 'Try 165, then 175',
              see: 'He makes 165 easily. After a three-minute rest he makes 175, and the bar slows on the way up. You are close.',
            },
            {
              do: 'Try 185 pounds',
              see: 'The bar stalls halfway. You help him rack it. Kofi is fine. That attempt does not count.',
            },
            {
              do: 'Record his 1RM',
              ask: 'What do you write down as his bench press 1RM?',
              replies: ['185 lb', '175 lb', '180 lb'],
              right: 1,
              why: '175 is the heaviest weight he lifted with good form. The 185 failed, and 180 was never lifted. A 1RM is a measured number, never a guess.',
            },
          ],
          record: 'In your own words: why do we not just guess a big number to start a 1RM test?',
          after: 'The steps look slow, but they find the max and keep the lifter safe. That is the job.',
        },
      },
      {
        say: 'When a max is not safe, estimate it. The client lifts a lighter weight for as many good reps as possible, up to 10. Then use a formula: Brzycki.',
        board: {
          title: 'Estimating a 1RM',
          lines: [
            'Brzycki: 1RM = weight × 36 ÷ (37 − reps)',
            'Reps = the most done with good form; best at 10 or fewer',
            'Example: 100 lb for 5 reps = 100 × 36 ÷ 32 = 112.5 lb',
            'Relative strength = 1RM ÷ body weight',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate a 1RM',
          prompt: 'A client squats 185 pounds for 5 reps, the most she can do with good form. Using Brzycki (weight × 36 ÷ (37 − reps)), what is the estimated 1RM, in pounds?',
          answer: 208.1,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            '37 − 5 reps = 32.',
            '185 × 36 = 6,660. Divide by 32.',
          ],
          solution: '37 − 5 = 32. 185 × 36 = 6,660. 6,660 ÷ 32 = 208.1 lb. Treat it as an estimate: the formulas are rough, and a different formula would give a slightly different number.',
          after: 'About 208 pounds. If she weighs 160 pounds, her relative strength is about 1.3.',
        },
      },
      { say: 'Muscular endurance is how many times you can repeat a force. The push-up test counts clean reps until form breaks, then compares to age and sex norms.' },
      { say: 'Grip strength uses a hand dynamometer. The client squeezes hard for two or three seconds, and you record the best of two or three tries on each hand.' },
      { say: 'Power is force times speed. A simple test is the vertical jump: reach up standing, then jump and touch. The difference is the jump height.' },
      {
        check: {
          ask: 'A 68-year-old with high blood pressure has never lifted weights and wants a strength test. What is the best choice?',
          replies: ['A true 1RM with heavy attempts', 'A lighter multiple-repetition test or a grip test', 'No test; strength cannot be tested at that age'],
          right: 1,
          why: 'A heavy max effort raises blood pressure sharply and is hard on a novice. A lighter multiple-rep test or a grip test gives useful numbers with far less risk.',
        },
      },
      {
        lab: {
          title: 'A jump on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi is going to jump and push off, one foot on each plate. We will read how hard each leg pushed.',
          steps: [
            {
              do: 'Have him jump off both feet',
              see: 'The two lines rise together as he pushes off. The left plate peaks at 1,050 newtons and the right at 900 newtons.',
            },
            {
              do: 'Compare the legs',
              ask: 'The right leg pushed 900 N and the left 1,050 N. How much less is the right, relative to the left?',
              replies: ['About 14% less', 'About 5% less', 'About 25% less'],
              right: 0,
              why: '900 ÷ 1,050 = 0.857, so the right is about 14 percent below the left. A gap of more than about 10 percent is worth a closer look.',
            },
            {
              do: 'Ask about his history',
              see: 'Kofi says he sprained his right ankle a year ago. The gap may be a leftover from that, and a trainer would build single-leg work into his program.',
            },
          ],
          record: 'In your own words: why is the gap between legs a useful result even when the jump itself was high?',
          after: 'A total can hide a weak side. Testing each leg is how you find it.',
        },
      },
      {
        say: 'Flexibility is range of motion at a joint, and it is specific to each joint. A person can have loose shoulders and tight hamstrings.',
        board: {
          title: 'Flexibility tests',
          lines: [
            'Sit-and-reach: mainly the hamstrings (one region only)',
            'Goniometer: a protractor for joint angles, in degrees',
            'Fulcrum on the joint; one arm along each bone',
            'Warm up first; test the same way each time',
          ],
        },
      },
      { say: 'The sit-and-reach is the popular one. Check where your box puts the zero mark, since boxes differ. It measures one region, not all flexibility.' },
      { say: 'Pull it all together. Resting vitals, body makeup, aerobic test, strength, then flexibility. The record is a profile, not a score.' },
      {
        note: {
          prompt: 'Write the order you would test a new client in, and one reason for each step.',
          example: 'Resting heart rate and BP first, because effort would change them...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Order a session: resting vitals, body composition, aerobic test, strength and endurance, then flexibility.',
      'A 1RM is built up in stages with a spotter, rests of 3 to 5 minutes, and a count of 3 to 5 tries. The record is the heaviest good lift.',
      'When a max is not safe, estimate it: Brzycki 1RM = weight × 36 ÷ (37 − reps), best at 10 reps or fewer.',
      'Test endurance with push-ups, grip with a dynamometer, power with jumps, and flexibility with a sit-and-reach or goniometer.',
    ],
    words: [
      { term: '1RM', means: 'one-repetition maximum: the heaviest weight lifted once with good form' },
      { term: 'spotter', means: 'a helper who stands ready to take the bar if a lift fails' },
      { term: 'relative strength', means: 'strength divided by body weight' },
      { term: 'dynamometer', means: 'a tool that measures squeezing force, as in a grip test' },
      { term: 'goniometer', means: 'a tool like a protractor that measures a joint angle' },
      { term: 'validity', means: 'how well a test measures what it is supposed to measure' },
      { term: 'reliability', means: 'how consistent a test is when repeated' },
    ],
    homework: {
      deed: 'Estimate a 1RM and a push-up count, safely',
      how: 'Pick one lift you already do, such as a goblet squat or bench press, and have a spotter or partner stand by. Choose a weight you can lift about 5 times with good form but not a sixth, do that set, then use Brzycki (weight × 36 ÷ (37 − reps)) to estimate the 1RM. Also count how many good push-ups you can do. Write down the numbers and the date. Retest in 6 to 8 weeks.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin301-4',
    title: 'Writing a safe, progressive program',
    minutes: 14,
    goals: [
      'Write the FITT parts of an aerobic, strength and flexibility program',
      'Find a target heart rate range with the heart rate reserve method',
      'Progress a client safely and know when to retest',
    ],
    steps: [
      {
        say: 'Screening, testing and now the point of it all: writing the program. Every number you have measured helps you set it.',
        board: {
          title: 'KIN 301 · Lesson 4: A safe, progressive program',
          lines: [
            'The principles behind every plan',
            'FITT: the parts of a prescription',
            'Target heart rate and intensity',
            'Progressing, and when to retest',
          ],
        },
      },
      {
        say: 'A good program rests on a few ideas. They are old and well tested.',
        board: {
          title: 'Training principles',
          lines: [
            'Overload: ask for a little more than the body does now',
            'Progression: raise it gradually, not suddenly',
            'Specificity: the body adapts to what you do',
            'Individuality: people respond differently',
            'Reversibility: stop training and you lose it',
          ],
        },
      },
      { say: 'Specificity means a runner gets better at running. A client who only cycles gets cycling fitness and only some carry-over to running.' },
      {
        say: 'FITT tells you what to write down. ACSM adds volume and progression to it, so the full set is FITT-VP.',
        board: {
          title: 'FITT-VP',
          lines: [
            'Frequency: days a week',
            'Intensity: how hard',
            'Time: how long a session',
            'Type: which activity',
            'Volume and Progression: total amount, and how it grows',
          ],
        },
      },
      { say: 'For aerobic work, ACSM recommends at least 150 minutes a week of moderate effort, or 75 of vigorous, or a mix. Spread across 3 to 5 days.' },
      {
        say: 'Intensity can be set from heart rate. ACSM prefers the heart rate reserve, or HRR, the room between rest and max. This is the Karvonen method.',
        board: {
          title: 'Target heart rate: heart rate reserve',
          lines: [
            'HRmax = 220 − age (or a measured max)',
            'HRR = HRmax − resting HR',
            'Target = resting HR + (% × HRR)',
            'Moderate 40–59% · vigorous 60–89%',
          ],
        },
      },
      { say: 'Example: a 40-year-old with a resting rate of 70. Max is 180, HRR is 110. At 50 percent the target is 70 + 55 = 125 beats a minute.' },
      { say: 'Heart rate is not always usable: beta-blockers hold it down. So pair it with the talk test, or a 6-to-20 effort rating, where moderate is 12 to 13.' },
      {
        check: {
          ask: 'A 30-year-old, resting HR 60, is told to train at 50% of HRR. Max is 190. What is the target heart rate?',
          replies: ['95 bpm', '125 bpm', '160 bpm'],
          right: 1,
          why: 'HRR = 190 − 60 = 130. Half is 65. Target = 60 + 65 = 125 bpm. If you forgot the resting rate and took 50% of 190, you got 95: that is the common slip.',
        },
      },
      {
        lab: {
          title: "Dana's zones on the running frame",
          at: 1,
          intro: 'Come over to the running frame. Dana has her measured numbers, and we will read how her heart rate falls into the zones.',
          steps: [
            {
              do: 'Read her numbers',
              see: 'Her resting heart rate is 58 and her measured max is 190. Her heart rate reserve is 190 − 58 = 132 beats.',
            },
            {
              do: 'Start a steady jog',
              see: 'At an easy jog her heart rate settles at 137. She talks in full sentences. She can talk, but she would not want to sing.',
            },
            {
              do: 'Place the jog in a zone',
              ask: 'Dana\'s 137 is (137 − 58) ÷ 132 of her reserve. About what percent?',
              replies: ['About 60%', 'About 40%', 'About 85%'],
              right: 0,
              why: '137 − 58 = 79, and 79 ÷ 132 is about 0.60. That is the bottom of the vigorous band and the top of the moderate, and her ease of talking matches.',
            },
            {
              do: 'Raise the belt hard',
              see: 'Her heart rate climbs to 175 and she can say only a word or two. Her face is flushed and she is breathing loudly.',
            },
            {
              do: 'Name the intensity',
              ask: 'Her heart rate is 175. Is that moderate or vigorous?',
              replies: ['Moderate', 'Vigorous', 'Light'],
              right: 1,
              why: '175 − 58 = 117, and 117 ÷ 132 is about 89 percent. That is vigorous, near the top of the band. She is also unable to talk, which fits.',
            },
          ],
          record: 'In your own words: how would you teach a client to use the talk test instead of a heart rate monitor?',
          after: 'Numbers and feel agree. Teach both, so the client can adjust when a monitor is missing.',
        },
      },
      {
        solve: {
          title: 'Set a target heart rate',
          prompt: 'A 40-year-old client has a resting heart rate of 70. Use HRmax = 220 − age and the heart rate reserve method. What is the target at 60% of HRR, in beats per minute?',
          answer: 136,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'HRmax = 220 − 40 = 180. HRR = 180 − 70.',
            'HRR = 110. 60% of 110 = 66. Add the resting rate.',
          ],
          solution: 'HRmax = 220 − 40 = 180. HRR = 180 − 70 = 110. 60% × 110 = 66. Target = 70 + 66 = 136 beats per minute.',
          after: '136 beats a minute, the start of the vigorous band. A new client usually starts lower.',
        },
      },
      {
        say: 'Strength work. ACSM suggests training each major muscle group two or three days a week, with at least 48 hours between sessions for the same group.',
        board: {
          title: 'Resistance training, novice adult',
          lines: [
            'Each major muscle group 2–3 days a week; 48 h between',
            'Strength: 2–4 sets of 8–12 reps at about 60–70% of 1RM',
            'Endurance: 15–20 reps at a lighter load',
            'Rest 2–3 minutes between sets of heavy lifts',
          ],
        },
      },
      {
        say: 'Flexibility goes in too. After a warm-up, stretch each major muscle group two or three days a week: hold 10 to 30 seconds, two to four times.',
        board: {
          title: 'Flexibility, plus warm-up and cool-down',
          lines: [
            'Static stretch to mild tightness, never pain',
            'Hold 10–30 seconds; repeat 2–4 times',
            'Warm-up: 5–10 minutes of easy movement',
            'Cool-down: 5–10 minutes, then stretch',
          ],
        },
      },
      { say: 'Progression is where programs succeed or fail. Do not raise everything at once. Add a little time or intensity, let the body adapt, then add again.' },
      { say: 'A common rule of thumb is not to raise weekly volume by more than about ten percent. It is a guide, not a law: beginners often need less.' },
      { say: 'For lifting, use a two-for-two rule. When a client beats the target by two reps on the last set twice running, raise the load 2 to 10 percent.' },
      {
        check: {
          ask: 'A client\'s target is 3 sets of 10 reps. On the last set she does 12 reps with good form, twice in a row. What now?',
          replies: ['Raise the load a little and hold the reps at 10', 'Add 5 sets next week', 'Change nothing; she is not ready'],
          right: 0,
          why: 'Two reps over the target on two sessions in a row means the load is now too light. A small increase brings the reps back to the target. Adding sets all at once is a big jump.',
        },
      },
      { say: 'Retest every four to eight weeks, with the same tests done the same way. A real change shows you the program works. Then adjust the plan.' },
      {
        explain: {
          ask: 'In your own words: why is progression gradual, and what would you change first for a client who has stopped improving?',
          look: ['overload', 'gradual', 'adapt', 'injury', 'retest'],
          model: 'The body adapts to a slightly higher load over weeks, so raising it a little at a time is safe and works. For a plateau, check adherence and recovery first, then adjust one variable and retest.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A program rests on overload, progression, specificity, individuality and reversibility. FITT-VP says what to write down.',
      'Aerobic target: at least 150 minutes a week of moderate effort. Target heart rate = resting + % × (HRmax − resting).',
      'Novice strength: each muscle group 2–3 days a week, 2–4 sets of 8–12 reps at about 60–70% of 1RM, with 48 hours between.',
      'Progress gradually, use the two-for-two rule for loads, and retest every 4 to 8 weeks.',
    ],
    words: [
      { term: 'FITT-VP', means: 'frequency, intensity, time, type, volume and progression: the parts of an exercise prescription' },
      { term: 'overload', means: 'asking the body to do a little more than it is used to, so that it adapts' },
      { term: 'specificity', means: 'the body adapts to the particular demands placed on it' },
      { term: 'heart rate reserve', means: 'the difference between maximal and resting heart rate' },
      { term: 'Karvonen method', means: 'target heart rate = resting + a percent of the heart rate reserve' },
      { term: 'progression', means: 'gradually raising the amount or intensity of training over time' },
      { term: 'rating of perceived exertion', means: 'a 6-to-20 scale on which a person scores how hard the effort feels' },
    ],
    homework: {
      deed: 'Write a one-page 4-week program for a friend or yourself',
      how: 'Choose a real person (a friend who agrees, or yourself) and screen them with the ACSM three questions first. Then write one page: the weekly FITT for aerobic work, a strength plan for 2 or 3 days with sets, reps and rest, a flexibility plan and the warm-up. Show how each week goes up a little, and plan a retest at week 4. Share it only if they ask, and refer to a clinician if the screen says so.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 45-year-old has jogged four days a week for two years. She has no known disease and no symptoms, and she wants to run a half marathon. What does the ACSM screen say?',
    replies: ['She needs a stress test first', 'She may only do light exercise', 'She can continue and progress gradually without clearance', 'She must have a physician approve every step'],
    right: 2,
    why: 'A regular exerciser with no known disease and no symptoms can continue and progress gradually. Routine clearance and stress tests are not part of the screen for her.',
  },
  {
    ask: 'A man who has not exercised in years mentions that he sometimes feels pressure in his chest when he climbs stairs. What should you do?',
    replies: ['Refer him for a medical evaluation before testing or training', 'Start with light stretching and see', 'Run a graded test to find out more', 'Tell him it is likely nothing'],
    right: 0,
    why: 'Chest pressure with effort is a symptom of possible heart disease. A professional never tests or trains through it. He needs a medical evaluation first.',
  },
  {
    ask: 'A client\'s average seated blood pressure on three readings is 144/92. Which U.S. 2017 category is that?',
    replies: ['Elevated', 'Stage 2 hypertension range', 'Normal', 'Hypertensive crisis'],
    right: 1,
    why: 'A systolic of 140 or more, or a diastolic of 90 or more, is the stage 2 range. It is not a crisis, which starts above 180 or 120. The client should see a clinician to confirm.',
  },
  {
    ask: 'A client on a beta-blocker does a submaximal bike test and her heart rate stays low at each stage. How will the estimate of her fitness be wrong?',
    replies: ['Too low, it underestimates her fitness', 'It will not be wrong at all', 'It will be wrong only on hot days', 'Too high, it overestimates her fitness'],
    right: 3,
    why: 'A low heart rate at each load projects a higher maximum workload, so the test makes her look fitter than she is. This is why medicines are asked about before a test.',
  },
  {
    ask: 'A client walks 2.0 mph on a flat treadmill. Using VO₂ = 0.1 × speed + 1.8 × speed × grade + 3.5 (speed in m/min, 1 mph = 26.8 m/min), what is the oxygen cost?',
    replies: ['5.4 mL/kg/min', '3.5 mL/kg/min', '8.9 mL/kg/min', '17.8 mL/kg/min'],
    right: 2,
    why: 'Speed = 2.0 × 26.8 = 53.6 m/min. With no grade the second term is zero. 0.1 × 53.6 = 5.36, and adding 3.5 gives 8.86, about 8.9 mL/kg/min.',
  },
  {
    ask: 'A skinfold test gives a body density of 1.04 g/mL. Using Siri (495 ÷ density − 450), what is the percent body fat?',
    replies: ['About 26%', 'About 12%', 'About 45%', 'About 4%'],
    right: 0,
    why: '495 ÷ 1.04 = 475.96, and 475.96 − 450 = 25.96. The answer is about 26 percent. Lower density means more fat.',
  },
  {
    ask: 'A client\'s best set is 135 pounds for 6 reps, the most he can do with good form. Using Brzycki (weight × 36 ÷ (37 − reps)), what is the estimated 1RM?',
    replies: ['145 lb', '162 lb', '180 lb', '156.8 lb'],
    right: 3,
    why: '37 − 6 = 31. 135 × 36 = 4,860. 4,860 ÷ 31 = 156.8 pounds. It is an estimate, and it works best with 10 reps or fewer.',
  },
  {
    ask: 'A testing day includes a sit-and-reach, a 1RM squat and a resting heart rate. In which order should they go?',
    replies: ['Sit-and-reach, 1RM, resting heart rate', 'Resting heart rate, 1RM squat, sit-and-reach', '1RM, resting heart rate, sit-and-reach', 'Any order works'],
    right: 1,
    why: 'Resting measures come first because effort would change them. Strength comes before flexibility because stretching first can lower force.',
  },
  {
    ask: 'A novice adult wants to build strength. Which resistance prescription matches ACSM guidance for a beginner?',
    replies: ['Daily training of every muscle group', '1 set of 30 reps at a very light load', '2–4 sets of 8–12 reps at about 60–70% of 1RM, 2–3 days a week', '10 sets of 1 rep at 100% of 1RM'],
    right: 2,
    why: 'For novice strength, 2–4 sets of 8–12 reps at moderate loads, each group 2–3 days a week with rest between, is the usual start. Max loads and daily training invite injury.',
  },
  {
    ask: 'A 50-year-old has a resting heart rate of 65. Using 220 minus age for the max, what is the target heart rate at 40% of heart rate reserve?',
    replies: ['107 bpm', '68 bpm', '136 bpm', '170 bpm'],
    right: 0,
    why: 'Max = 170, HRR = 170 − 65 = 105. 40% of 105 = 42. Target = 65 + 42 = 107 bpm. Taking 40% of the max alone gives 68, which forgets the resting rate.',
  },
];
