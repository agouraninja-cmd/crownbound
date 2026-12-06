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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin301-5',
    title: 'Practice: screening the hard cases',
    minutes: 13,
    goals: [
      'Screen messy, realistic intake forms quickly and correctly',
      'Catch the screening mistakes people really make',
      'Take resting heart rate and blood pressure the careful way',
    ],
    steps: [
      {
        say: 'Unit one taught you the screen. In this unit we practice it on messier cases, the kind real clients bring, until you are quick and sure.',
        board: {
          title: 'KIN 301 · Lesson 5: Screening the hard cases',
          lines: [
            'A worked case, then cases of your own',
            'The mistakes people really make',
            'Resting measures done carefully',
            'Checking your own decision',
          ],
        },
      },
      { say: 'Real forms are messy. A client ticks "no" to every box, then mentions a symptom while you fit the cuff. Your job is to listen past the form.' },
      {
        say: 'Here is a worked case. Read it the way I do: activity first, then disease, then symptoms.',
        board: {
          title: 'Worked case: Linda, 58',
          lines: [
            'Walks 20 minutes, twice a week',
            'Takes lisinopril for high blood pressure',
            'Mentions she gets breathless on stairs "lately"',
            'Regular exerciser? No: under 30 min × 3 days',
            'A symptom is present: medical clearance first',
          ],
        },
      },
      { say: 'Linda walks, but not enough to count as regular by the ACSM rule. High blood pressure is a risk factor, not one of the three disease groups.' },
      { say: 'What decides her case is the new breathlessness on stairs. That is a symptom, so she sees a clinician before you test or train her.' },
      {
        check: {
          ask: 'Which fact sends Linda to medical clearance?',
          replies: ['Her blood pressure medicine', 'Her new breathlessness on the stairs', 'Her age, 58'],
          right: 1,
          why: 'In the current ACSM screen, age and high blood pressure alone do not require clearance. A sign or symptom always does, and new breathlessness with light effort is one.',
        },
      },
      {
        say: 'These are the mistakes I see students and new trainers make most. Learn them now and you will not make them with a real client.',
        board: {
          title: 'Common screening mistakes',
          lines: [
            'Calling someone "active" by feel, not 30 min × 3 days × 3 months',
            'Treating high blood pressure as heart disease',
            'Missing a symptom said out loud but not written',
            'Not asking about medicines',
            'Screening once and never again',
          ],
        },
      },
      { say: 'Risk factors like smoking, high cholesterol or family history do not need clearance alone. They still shape the plan and how closely you watch.' },
      { say: 'Re-screen when anything changes: a new diagnosis, a new medicine, a new symptom, or a long break. A screen is a snapshot, not a pass for life.' },
      {
        lab: {
          title: 'Two tricky intake forms',
          at: 0,
          intro: 'Come to the demonstration table. Two more forms are waiting, and each has a trap in it. Screen them yourself this time.',
          steps: [
            {
              do: "Read Jorge's form",
              see: 'Jorge is 41. He swims 45 minutes four days a week and has for years. He has type 1 diabetes and uses insulin. No symptoms. He wants to add hard intervals.',
            },
            {
              do: 'Decide for Jorge',
              ask: 'What does the ACSM screen say for Jorge?',
              replies: ['Stop all exercise until he sees a doctor', 'Continue at moderate; get clearance before vigorous intervals', 'No limits at all; diabetes does not count'],
              right: 1,
              why: 'Active, known metabolic disease, no symptoms: he may carry on at moderate effort. Clearance is recommended before he steps up to vigorous work.',
            },
            {
              do: "Read Beth's form",
              see: 'Beth is 66 and inactive, with no known disease. Every box says "no". As you chat, she says she fainted once last month while gardening.',
            },
            {
              do: 'Decide for Beth',
              ask: 'What should happen with Beth?',
              replies: ['Start light walking today', 'Medical clearance first: fainting is a symptom', 'Run a submaximal test to check'],
              right: 1,
              why: 'Fainting is one of the symptoms on the list, even when it is only said out loud. She sees a clinician first. Write down what she told you.',
            },
          ],
          record: 'In your own words: what would you say to Beth so she sees a doctor without feeling turned away?',
          after: 'The form said no to everything, and the conversation said otherwise. Always trust the conversation.',
        },
      },
      {
        say: 'Now the resting measures, done the careful way. Small errors here travel into every number that follows.',
        board: {
          title: 'Resting measures, carefully',
          lines: [
            'Seated, back supported, feet flat, no talking',
            'Arm supported at heart level',
            'Pulse: count 30 s and double; 60 s if irregular',
            'Cuff size by the arm: too small reads high',
            'Write the arm, the time and the position',
          ],
        },
      },
      {
        check: {
          ask: 'A trainer uses a standard adult cuff on a client with a very large upper arm. What happens to the reading?',
          replies: ['It reads falsely high', 'It reads falsely low', 'It does not change'],
          right: 0,
          why: 'A cuff too small for the arm needs extra pressure to close the artery, so it reads high. Measure the arm and use the size range printed on the cuff.',
        },
      },
      {
        solve: {
          title: 'A resting pulse',
          prompt: 'After five quiet minutes seated, you count a client\'s radial pulse for 30 seconds and get 37 beats. The rhythm is regular. What is the resting heart rate in beats per minute?',
          answer: 74,
          unit: 'bpm',
          hints: [
            'A 30-second count covers half a minute.',
            'Double it: 37 × 2.',
          ],
          solution: '37 beats in 30 seconds × 2 = 74 beats per minute. If the rhythm had been irregular, you would count a full 60 seconds instead.',
          after: '74. Write it down with the time and position, so the retest can match it.',
        },
      },
      { say: 'If a blood pressure reading is high, rest five more minutes and repeat. If it stays over the limit, hold the test, refer, and write it down.' },
      { say: 'Check your own work with a second read. Cover your decision, read the form again top to bottom, and see whether you would decide the same way.' },
      {
        note: {
          prompt: 'Write the three screening questions from memory, and the one mistake from today you are most likely to make.',
          example: 'Regular exercise? Known disease? Symptoms? My risk: not asking about medicines...',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice the aerobic tests on harder cases: hills, steady states, and the errors that quietly creep into a result.' },
    ],
    recap: [
      'Read a case in order: regular activity, known disease, then symptoms. A symptom always means clearance first.',
      'High blood pressure, smoking and family history are risk factors: they shape the plan but do not require clearance alone.',
      'Listen past the form: a symptom said out loud counts. Re-screen whenever something changes.',
      'Take resting measures seated and quiet, with the right cuff, and write down how they were taken.',
    ],
    words: [
      { term: 'risk factor', means: 'something that raises the chance of disease, such as smoking or high cholesterol' },
      { term: 'regular exerciser', means: 'in the ACSM screen: planned, at least moderate exercise, 30 min, 3 days a week, for 3 months' },
      { term: 'radial pulse', means: 'the pulse felt at the wrist, on the thumb side' },
      { term: 're-screen', means: 'running the screen again after a change in health, medicine or activity' },
    ],
    homework: {
      deed: 'Write and screen three made-up intake forms',
      how: '1. Invent three clients on paper or in a document: one who should go ahead, one who needs clearance because of a symptom, and one with a known disease. 2. Hide one trap in each (a symptom in a note, a missing medicine). 3. Screen each with the ACSM three questions and write your decision and why. 4. Swap with a classmate or friend and check each other\'s answers. Keep the page.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin301-6',
    title: 'Practice: aerobic tests and their errors',
    minutes: 13,
    goals: [
      'Work the treadmill equation on steeper and faster cases',
      'Recognize a steady state and the errors that spoil a test',
      'Score a walk test and turn the result into METs',
    ],
    steps: [
      {
        say: 'Today we practice aerobic testing on harder material. You will work the equations yourself, then watch for the errors that spoil a result.',
        board: {
          title: 'KIN 301 · Lesson 6: Aerobic tests in practice',
          lines: [
            'The treadmill equation on a steep grade',
            'Steady state: when a heart rate counts',
            'Errors that spoil a test',
            'From mL/kg/min to METs',
          ],
        },
      },
      { say: 'Recall the walking equation from lesson two: 0.1 times speed, plus 1.8 times speed times grade, plus 3.5. Speed in meters per minute.' },
      {
        say: 'Here is a worked example on a steeper hill. Watch where the grade term grows.',
        board: {
          title: 'Worked: 3.0 mph at 12% grade',
          lines: [
            'Speed = 3.0 × 26.8 = 80.4 m/min',
            'Horizontal: 0.1 × 80.4 = 8.04',
            'Vertical: 1.8 × 80.4 × 0.12 = 17.37',
            'VO₂ = 8.04 + 17.37 + 3.5 = 28.9 mL/kg/min',
            'METs = 28.9 ÷ 3.5 = 8.3',
          ],
        },
      },
      { say: 'At 12 percent the climbing costs more than the walking. That is why hills are such an efficient way to raise effort without running.' },
      { say: 'Now you do one. Write each term on paper before you add them. Most wrong answers come from forgetting to turn the grade into a fraction.' },
      {
        solve: {
          title: 'Your turn: a brisk hill walk',
          prompt: 'A client walks at 3.5 mph on a 10% grade. Using VO₂ = 0.1 × speed + 1.8 × speed × grade + 3.5 (speed in m/min, 1 mph = 26.8 m/min), what is the oxygen cost in mL/kg/min?',
          answer: 29.8,
          tolerance: 0.2,
          unit: 'mL/kg/min',
          hints: [
            'Speed = 3.5 × 26.8 = 93.8 m/min. Grade = 0.10.',
            '0.1 × 93.8 = 9.38. 1.8 × 93.8 × 0.10 = 16.88. Add 3.5.',
          ],
          solution: 'Speed = 93.8 m/min. 0.1 × 93.8 = 9.38. 1.8 × 93.8 × 0.10 = 16.884. VO₂ = 9.38 + 16.884 + 3.5 = 29.76, about 29.8 mL/kg/min, or 8.5 METs.',
          after: 'Right. About 8.5 METs: vigorous work for most adults.',
        },
      },
      { say: 'The walking equation holds for about 1.9 to 3.7 mph. Faster than that, most people run, and ACSM has a separate running equation.' },
      {
        say: 'A heart rate only counts once the body has caught up with the load. That is a steady state.',
        board: {
          title: 'Steady state',
          lines: [
            'Each stage lasts long enough for HR to settle',
            'Usually 2–3 minutes or more a stage',
            'Steady: HR within about 5–6 bpm minute to minute',
            'Not steady? Extend the stage a minute',
          ],
        },
      },
      {
        lab: {
          title: 'Dana on a steady grade',
          at: 1,
          intro: 'Come to the running frame. Dana will walk two stages, and you decide when each heart rate is ready to record.',
          steps: [
            {
              do: 'Start stage 1: 3.0 mph, 5% grade',
              see: 'At minute 1 her heart rate reads 104. At minute 2, 112. At minute 3, 114.',
            },
            {
              do: 'Decide whether stage 1 is steady',
              ask: 'Can you record stage 1 at minute 3?',
              replies: ['Yes: minutes 2 and 3 differ by 2 bpm', 'No: it rose from 104', 'No: you must wait 10 minutes'],
              right: 0,
              why: 'The last two minutes are within a few beats, so the heart rate has settled. The rise from minute 1 is the normal climb at the start of a stage.',
            },
            {
              do: 'Start stage 2: she grips the handrails',
              see: 'Dana grabs the rails as the grade rises and leans back. Her heart rate is lower than you expected for the load.',
            },
            {
              do: 'Decide what to do',
              ask: 'What does holding the rails do to the test?',
              replies: ['Nothing important', 'It lowers the real oxygen cost, so the equation overestimates her', 'It makes her look less fit'],
              right: 1,
              why: 'Leaning on the rails takes weight off her legs, so she uses less oxygen than the equation says. Ask her to let go, swing her arms, and redo the stage.',
            },
          ],
          record: 'In your own words: how will you tell a client not to hold the rails without making them feel unsafe?',
          after: 'Steady states and hands off the rails. Those two habits make treadmill numbers you can trust.',
        },
      },
      {
        say: 'These are the errors that quietly creep in. Each one moves the number, and none of them shows up on the printout.',
        board: {
          title: 'Errors that spoil an aerobic test',
          lines: [
            'Holding the handrails',
            'Recording HR before a steady state',
            'Caffeine, a big meal or a hard workout beforehand',
            'Heat, poor sleep, illness, stress',
            'A different protocol at the retest',
          ],
        },
      },
      {
        check: {
          ask: 'A client drank two coffees and slept four hours before a submaximal test. What is the likely effect on the estimate?',
          replies: ['Higher heart rates, so fitness looks lower than it is', 'Lower heart rates, so fitness looks higher', 'No effect'],
          right: 0,
          why: 'Caffeine and poor sleep both push the heart rate up at each load. A higher line projects a lower maximum, so the client looks less fit. Reschedule if you can.',
        },
      },
      { say: 'Give the client written instructions before test day: no caffeine for a few hours, a light meal, no hard workout the day before, comfortable shoes.' },
      { say: 'Then the retest matches the first test: same protocol, same time of day, same pre-test rules. Only then is a change a real change.' },
      { say: 'Check your arithmetic the quick way: estimate first. Three miles an hour on the flat is about 3 METs, so 18 METs would tell you a slip was made.' },
      {
        check: {
          ask: 'Last time a client did the Rockport walk on a track. This time she wants the treadmill. What is the best answer?',
          replies: ['Fine, any surface works', 'Keep the same test and surface so the results compare', 'Switch to a maximal test'],
          right: 1,
          why: 'A retest only shows change if it is done the same way. A different surface or protocol changes the result for reasons that are not fitness.',
        },
      },
      { say: 'Turning results into METs makes them easy to use. A client at 30 mL/kg/min has a capacity of about 8.6 METs, and that guides what activities suit her.' },
      {
        explain: {
          ask: 'In your own words: name two errors that can spoil a submaximal test, and how you would prevent each one.',
          look: ['handrails', 'steady state', 'caffeine', 'same protocol', 'instructions'],
          model: 'Holding the rails lowers the true oxygen cost, so I ask the client to swing their arms. Recording heart rate too early misses the steady state, so I wait until it settles within a few beats.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'On a grade the vertical term grows fast: at 12% climbing costs more oxygen than walking.',
      'Record heart rate only at a steady state, when it changes by no more than about 5–6 bpm a minute.',
      'Handrails, caffeine, poor sleep and a changed protocol all spoil a result. Prevent them with clear pre-test rules.',
      'Divide mL/kg/min by 3.5 to get METs, a number that is easy to use when choosing activities.',
    ],
    words: [
      { term: 'steady state', means: 'when heart rate and oxygen use have settled at a constant workload' },
      { term: 'stage', means: 'one step of a graded test, held at a set speed and grade' },
      { term: 'MET', means: 'metabolic equivalent: 1 MET is resting oxygen use, 3.5 mL/kg/min' },
      { term: 'pre-test instructions', means: 'the rules a client follows before a test, such as no caffeine or hard exercise' },
      { term: 'protocol', means: 'the exact procedure of a test, followed the same way every time' },
    ],
    homework: {
      deed: 'Write a one-page pre-test sheet and work three treadmill problems',
      how: '1. Write a one-page sheet a client would get before a fitness test: what to eat and avoid, sleep, clothing, what will happen, and that they may stop at any time. 2. On paper, work the ACSM walking equation for 2.5 mph at 0%, 3.0 mph at 8%, and 3.5 mph at 15%. Turn each into METs. 3. Keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin301-7',
    title: 'Practice: strength, power and body fat data',
    minutes: 13,
    goals: [
      'Compare 1RM estimates and judge how far to trust them',
      'Work out a side-to-side difference from force plate data',
      'Keep skinfold and tape measures consistent from test to retest',
    ],
    steps: [
      {
        say: 'Today we practice with strength, power and body makeup data, the numbers trainers collect most, and the ways they mislead.',
        board: {
          title: 'KIN 301 · Lesson 7: Strength and body data',
          lines: [
            'Two 1RM formulas, one lifter',
            'Left against right on the force plates',
            'Measurement error in skinfolds and tapes',
            'What change is real?',
          ],
        },
      },
      {
        say: 'Two common formulas estimate a 1RM from a heavy set. Here they are on the same lift.',
        board: {
          title: 'Worked: 155 lb for 8 reps',
          lines: [
            'Brzycki: 155 × 36 ÷ (37 − 8) = 192.4 lb',
            'Epley: 155 × (1 + 8 ÷ 30) = 196.3 lb',
            'They agree within about 2%',
            'Under 10 reps the formulas stay close',
          ],
        },
      },
      { say: 'The formulas drift apart as reps climb past ten. So use a set of ten or fewer, and always use the same formula for the same client.' },
      {
        check: {
          ask: 'A client did 95 pounds for 20 reps. Why is a 1RM estimate from that set weak?',
          replies: ['Formulas lose accuracy past about 10 reps', 'Twenty reps is illegal in testing', 'It always gives the exact max'],
          right: 0,
          why: 'Most 1RM equations were built on sets of 10 or fewer. Past that, endurance matters more than strength, and the estimates spread apart.',
        },
      },
      { say: 'Now try one in your head: 200 pounds for 3 reps. Brzycki gives 200 × 36 ÷ 34, about 212. Epley gives 200 × 1.1, which is 220.' },
      { say: 'Power is often tested on force plates. Comparing legs tells you more than a total does. We usually express the gap as a percent of the stronger side.' },
      {
        lab: {
          title: "Kofi's legs, side by side",
          at: 2,
          intro: 'Come to the force plates. Kofi will do three single-leg jumps on each side. Read the plates and work out the gap.',
          steps: [
            {
              do: 'Record his left-leg jumps',
              see: 'Peak forces: 2,080, 2,120 and 2,100 newtons. The jumps look smooth and he lands quietly.',
            },
            {
              do: 'Record his right-leg jumps',
              see: 'Peak forces: 1,790, 1,820 and 1,790 newtons. He hesitates a little before each push-off.',
            },
            {
              do: 'Choose which numbers to compare',
              ask: 'Which number should you use for each leg?',
              replies: ['The single highest jump', 'The average of the three trials', 'The lowest jump'],
              right: 1,
              why: 'Averaging the trials smooths out one lucky or poor jump. Left averages 2,100 N; right averages 1,800 N. Whatever you choose, use it the same way at the retest.',
            },
            {
              do: 'Note what a trainer does next',
              see: 'The gap goes into his program as extra single-leg work on the right side. If he had pain, he would be referred to a physical therapist or athletic trainer.',
            },
          ],
          record: 'In your own words: why might Kofi hesitate on the right leg, and why is that not yours to diagnose?',
          after: 'A trainer measures and programs. A clinician diagnoses. Knowing that line keeps you and your client safe.',
        },
      },
      {
        solve: {
          title: 'The gap between legs',
          prompt: 'Kofi\'s left leg averages 2,100 newtons and his right leg 1,800 newtons. Expressed as a percent of the stronger leg, what is the gap between them? (Round to one decimal place.)',
          answer: 14.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The gap is 2,100 − 1,800 = 300 newtons.',
            'Divide 300 by the stronger side, 2,100, and multiply by 100.',
          ],
          solution: '2,100 − 1,800 = 300 N. 300 ÷ 2,100 = 0.143. × 100 = 14.3%. Many practitioners look more closely at gaps above about 10 to 15 percent.',
          after: '14.3 percent. Worth tracking, and worth building into his program.',
        },
      },
      {
        say: 'Now body makeup. The biggest error in skinfolds is not the formula, it is the tester. Small habits move the number a lot.',
        board: {
          title: 'Skinfolds done consistently',
          lines: [
            'Right side of the body, the same sites each time',
            'Mark the site; calipers 1 cm from the fingers; read in 1–2 s',
            'Two readings a site; a third if they differ > 1–2 mm',
            'Same tester and same calipers at the retest',
          ],
        },
      },
      { say: 'Even done well, a skinfold estimate is off by about 3 to 4 percent body fat for a given person. A change smaller than that may be just noise.' },
      { say: 'Practice on the same few people until your two readings at a site agree within a millimeter. Testers get good only with many pinches.' },
      {
        check: {
          ask: 'A client\'s body fat estimate goes from 24% to 23% in six weeks, by a different tester. What should you tell her?',
          replies: ['She lost exactly 1% fat', 'The change is within the error; look at the tape and her training too', 'The test failed'],
          right: 1,
          why: 'A 1% change is smaller than the method\'s error, and a different tester adds more. Use the same tester, and look at waist, weight and performance together.',
        },
      },
      {
        say: 'This is how a careful professional decides whether a change is real.',
        board: {
          title: 'Is the change real?',
          lines: [
            'Same test, same tester, same time of day',
            'Is the change bigger than the test\'s error?',
            'Do other measures agree?',
            'Report the trend, not one number',
          ],
        },
      },
      { say: 'The tape is often more useful than the calipers. A waist that shrinks two centimeters, measured the same way, is a change a client can see and feel.' },
      { say: 'Write every measure down with the date, time and who took it. A clean record is what lets the next person, or you, compare fairly.' },
      { say: 'Next time you put every test together and write a full program from the results, then check it the way a supervisor would.' },
      {
        note: {
          prompt: 'List the habits you will keep to make your measurements match from test to retest.',
          example: 'Same tester, same sites marked, two readings each, same time of day...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Brzycki and Epley agree closely for sets of 10 or fewer reps. Pick one formula and keep it for each client.',
      'Compare legs as the gap over the stronger side: (2,100 − 1,800) ÷ 2,100 = 14.3%.',
      'Skinfolds carry about 3–4% error even when done well. Same tester, same sites, two readings each.',
      'A change is real only if it beats the test\'s error and other measures agree. Report trends.',
    ],
    words: [
      { term: 'Epley formula', means: '1RM = weight × (1 + reps ÷ 30)' },
      { term: 'asymmetry', means: 'a difference between the left and right sides, often given as a percent' },
      { term: 'measurement error', means: 'how far a measured value can be from the true one by chance' },
      { term: 'intra-tester reliability', means: 'how closely one tester gets the same result twice' },
      { term: 'trial', means: 'one attempt at a test, usually repeated two or three times' },
    ],
    homework: {
      deed: 'Measure your own waist three times and work two 1RM estimates',
      how: '1. With a soft tape, measure your own waist just above the hip bones after a normal breath out, three times a minute apart, and write each. How far apart are they? That spread is your own measurement error. 2. On paper, estimate a 1RM with both Brzycki and Epley for 135 lb × 6 and 100 lb × 10. 3. Write two sentences on which number you would trust more and why. Do not test a real max at home.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin301-8',
    title: 'Practice: from test results to a checked program',
    minutes: 14,
    goals: [
      'Turn a client\'s test results into a FITT-VP prescription',
      'Use RPE when heart rate cannot be trusted',
      'Check a program against a list before it goes to the client',
    ],
    steps: [
      {
        say: 'This lesson closes the practice unit. You take a full set of test results and write the program, then check it the way a supervisor would.',
        board: {
          title: 'KIN 301 · Lesson 8: Results to a checked program',
          lines: [
            'A worked case from test sheet to program',
            'When heart rate fails: RPE and the talk test',
            'Write one yourself',
            'The checklist before it goes out',
          ],
        },
      },
      {
        say: 'Here is the case. Read the results and ask what each one changes in the plan.',
        board: {
          title: 'Case: Carla, 40',
          lines: [
            'Screen: inactive, no disease, no symptoms',
            'Resting HR 70; BP 124/78',
            'Rockport VO₂max ≈ 29 (below average for her age)',
            'Push-ups: 6 (below average); sit-and-reach: average',
            'Goal: hike a 6-mile trail in 3 months',
          ],
        },
      },
      { say: 'No clearance is needed. She is inactive, so she starts light to moderate. Her aerobic fitness and upper-body endurance are what to build first.' },
      { say: 'Her flexibility is average, so it gets maintenance, not priority. Her blood pressure is in the elevated range: note it, and recheck it at each visit.' },
      {
        solve: {
          title: "Carla's target heart rate",
          prompt: 'Carla is 40 with a resting heart rate of 70. Using 220 − age for the maximum, what is her target heart rate at 50% of heart rate reserve, in beats per minute?',
          answer: 125,
          unit: 'bpm',
          hints: [
            'Max = 220 − 40 = 180. HRR = 180 − 70 = 110.',
            '50% of 110 is 55. Add the resting rate.',
          ],
          solution: 'Max = 180. HRR = 180 − 70 = 110. 0.50 × 110 = 55. Target = 70 + 55 = 125 bpm. At 60% it would be 70 + 66 = 136, so her range is about 125–136.',
          after: '125. A light-to-moderate start for a beginner, rising toward 60% over the weeks.',
        },
      },
      {
        say: 'Heart rate targets fail for some clients: those on beta-blockers, or with an irregular rhythm. Then you prescribe by feel.',
        board: {
          title: 'When heart rate fails',
          lines: [
            'RPE 6–20: moderate is about 12–13, vigorous 14–17',
            'Talk test: moderate, can talk but not sing',
            'Use for beta-blockers, irregular rhythms, heat',
            'Teach the scale before the first session',
          ],
        },
      },
      {
        check: {
          ask: 'A client on a beta-blocker is given a target of 130–145 bpm. What is the problem?',
          replies: ['There is none', 'The medicine holds her heart rate down, so she may push too hard chasing it', 'Targets should be higher for her'],
          right: 1,
          why: 'Beta-blockers blunt the heart rate response, so a standard target may be out of reach and chasing it can mean over-exertion. Use RPE or the talk test instead.',
        },
      },
      {
        code: {
          title: "Write Carla's week",
          kind: 'write',
          prompt: 'Write week 1 of Carla\'s program in 70 to 150 words: her aerobic FITT with a heart-rate range or RPE, her strength work with sets and reps, flexibility, and how it progresses.',
          starter: 'Carla should do cardio and some weights.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Gives days a week', uses: '\\d\\s*(days|times)|days a week', flags: 'i' },
            { name: 'Gives a heart rate or RPE', uses: 'bpm|RPE|heart rate', flags: 'i' },
            { name: 'Gives sets and reps', uses: '\\d+\\s*sets?[^.]*\\d+\\s*(reps|repetitions)', flags: 'i' },
            { name: 'Names flexibility or stretching', uses: 'stretch|flexib', flags: 'i' },
            { name: 'Says how it progresses', uses: 'progress|increase|add|each week', flags: 'i' },
          ],
          hints: [
            'Start with walking: how many days, how long, and the 125–136 bpm range or RPE 12–13.',
            'Then strength 2 days with 1–2 sets of 10–12 reps, stretching after, and "add 5 minutes each week".',
          ],
          solution: 'Week 1: brisk walking on 3 days a week for 20 minutes at 125 to 136 bpm, about RPE 12, with a 5-minute warm-up and cool-down. Strength on 2 non-consecutive days: 1 to 2 sets of 10 to 12 reps of wall or knee push-ups, rows with a band, squats to a chair and step-ups. Stretch the major muscle groups after each session, holding each stretch 10 to 30 seconds. Each week add 5 minutes to the walks, and when she does 12 good reps twice in a row, increase the challenge a little.',
          after: 'Days, intensity, sets and reps, flexibility, progression. A supervisor would sign that.',
        },
      },
      { say: 'Now the habit that separates a professional: check before you send. A supervisor in a clinic reads every new program against a list like this.' },
      {
        say: 'Read your own plan against each line. If a line fails, fix it before the client ever sees the page.',
        board: {
          title: 'The program checklist',
          lines: [
            'Matches the screen and any clearance limits',
            'Every part has F, I, T and type',
            'Starts near current fitness; rises ≤ about 10% a week',
            'Rest days between strength sessions for the same muscles',
            'Retest date and what will be retested',
          ],
        },
      },
      {
        check: {
          ask: 'A plan has the client walking 20 minutes in week 1 and 45 minutes in week 2. What is wrong?',
          replies: ['Nothing; faster is better', 'The jump is too big; raise it gradually', 'Walking should never go above 20 minutes'],
          right: 1,
          why: 'More than doubling in a week invites soreness, injury and dropout. Small weekly steps, often about 5–10 minutes or 10 percent, are safer and keep clients coming back.',
        },
      },
      { say: 'The commonest errors: a start too hard for a beginner, no rest days, a target heart rate for someone on a beta-blocker, and no retest date.' },
      { say: 'Also check the plan fits her life. A beautiful five-day plan fails if she can only train three days. Ask before you write.' },
      { say: 'Then read it aloud to yourself as if you were Carla. Any word she would not understand, like HRR or 1RM, gets plain words beside it.' },
      { say: 'Her goal is a 6-mile hike, so specificity says add hills and longer weekend walks over the weeks, with a pack in the last month.' },
      {
        explain: {
          ask: 'In your own words: how do you know a program is ready to give to a client?',
          look: ['screen', 'FITT', 'progression', 'rest', 'retest'],
          model: 'It matches the screen, every part has frequency, intensity, time and type, it starts near her fitness and rises gradually, strength days have rest between, and a retest is planned.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next we go on the job: real clients, real paperwork, and the people you report to.' },
    ],
    recap: [
      'Read every test result for what it changes: the start, the targets, and what to build first.',
      'Use RPE (12–13 moderate) or the talk test when heart rate cannot be trusted, as with beta-blockers.',
      'A program names FITT for every part, starts near current fitness and rises gradually.',
      'Check it before it goes out: screen, FITT, progression, rest days, retest date, and the client\'s real schedule.',
    ],
    words: [
      { term: 'talk test', means: 'a check of intensity: at moderate effort you can talk but not sing' },
      { term: 'exercise prescription', means: 'a written plan of what exercise to do, how hard, how long and how often' },
      { term: 'program checklist', means: 'a list a plan is checked against before it is given to a client' },
      { term: 'non-consecutive days', means: 'days with at least one day between them, such as Monday and Thursday' },
    ],
    homework: {
      deed: 'Write a one-week program for a made-up client and check it',
      how: '1. Invent a client on paper with screen results, resting heart rate, a walk test result, a push-up count and a goal. 2. Write week 1 with FITT for aerobic, strength and flexibility work, and a heart-rate range or RPE. 3. Check it line by line against the program checklist from class, and fix what fails. 4. Keep both drafts so you can see what the check caught.',
    },
  },

  // ═════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin301-9',
    title: 'On the job: the new member intake',
    minutes: 13,
    goals: [
      'Run a fitness center intake with the real forms of the trade',
      'Stay inside a trainer\'s scope of practice and keep records private',
      'Write a clear, polite request for medical clearance',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the work as people are paid to do it. Today you are a trainer at a fitness center, and a new member walks in.',
        board: {
          title: 'KIN 301 · Lesson 9: The new member intake',
          lines: [
            'The case: Robert, 55, a new member',
            'The paperwork of an intake',
            'Scope of practice and privacy',
            'Asking a physician for clearance',
          ],
        },
      },
      {
        say: 'Here is Robert. Read his intake the way you practiced in unit two.',
        board: {
          title: 'Case: Robert, 55',
          lines: [
            'Walks "now and then"; no planned exercise',
            'Had a stent placed in a heart artery 3 years ago',
            'Takes a statin and aspirin; no symptoms now',
            '5 ft 10 in, 210 lb; wants to lose weight and lift',
            'PAR-Q+: "yes" to a heart condition',
          ],
        },
      },
      {
        check: {
          ask: 'Robert is inactive and has known heart disease, with no symptoms. What is the next step?',
          replies: ['Train him hard to strengthen his heart', 'Medical clearance first, then a light to moderate start', 'Refuse him membership'],
          right: 1,
          why: 'Not active plus known cardiovascular disease means clearance is recommended before he starts. After clearance he begins light to moderate. Refusing him is never the goal.',
        },
      },
      {
        say: 'These are the papers of a real intake. Gyms name them differently, but nearly every one uses some version of each.',
        board: {
          title: 'The intake paperwork',
          lines: [
            'PAR-Q+ and a health history form',
            'Informed consent for any fitness testing',
            'Waiver and release (a legal form from the gym)',
            'Medical clearance form, sent with the client',
            'Goals sheet and emergency contact',
          ],
        },
      },
      { say: 'Fill in the forms with the client, not for them. Read each question aloud if they want, and write their answer in their words.' },
      { say: 'A form signed in a hurry protects no one. Give him time to read the consent, and answer his questions before he signs.' },
      {
        solve: {
          title: "Robert's BMI",
          prompt: 'Robert is 5 ft 10 in (70 inches) and weighs 210 pounds. Using BMI = 703 × pounds ÷ inches², what is his BMI? (One decimal place.)',
          answer: 30.1,
          tolerance: 0.1,
          unit: 'kg/m²',
          hints: [
            'Inches squared: 70 × 70 = 4,900.',
            '703 × 210 = 147,630. Divide by 4,900.',
          ],
          solution: '70² = 4,900. 703 × 210 = 147,630. 147,630 ÷ 4,900 = 30.1. That is in the obese range by BMI, though BMI cannot tell muscle from fat.',
          after: '30.1. A waist measure will tell you more about where his weight sits.',
        },
      },
      {
        say: 'Next, scope of practice: what a trainer may and may not do. Stepping outside it can hurt a client and end a career.',
        board: {
          title: 'A trainer\'s scope of practice',
          lines: [
            'Yes: screen, test, write and coach exercise',
            'Yes: share public guidelines on healthy eating',
            'No: diagnose, or tell anyone to change a medicine',
            'No: treat an injury or write a diet for a disease',
            'Refer: to physicians, dietitians, physical therapists',
          ],
        },
      },
      { say: 'If Robert asks whether he can stop his statin because he is exercising now, the answer is: "That is a question for your doctor."' },
      { say: 'Saying that is not unhelpful. It is the most helpful answer you can give, and it keeps both of you safe.' },
      {
        check: {
          ask: 'Robert asks you for a meal plan to lower his cholesterol. What is the best answer?',
          replies: ['Write him a 1,500-calorie plan', 'Share general healthy-eating guidelines and refer him to a registered dietitian', 'Tell him to skip breakfast'],
          right: 1,
          why: 'Medical nutrition therapy for a disease is a dietitian\'s work, and many states license it. A trainer can share public guidelines and refer.',
        },
      },
      { say: 'Privacy matters too. Many gyms are not covered by HIPAA, the U.S. health privacy law. Treat every form as confidential anyway.' },
      { say: 'Lock paper files away, keep digital files behind a password, and share a client\'s health details only with his written permission.' },
      { say: 'Now the clearance request. Robert carries it to his doctor, or you send it with his permission. It should be short, clear and easy to answer.' },
      {
        code: {
          title: 'Ask for clearance',
          kind: 'write',
          prompt: 'Write a short email (70 to 150 words) to Robert\'s physician asking for medical clearance. Say who you are, what Robert wants to do, what you need, and how to reach you.',
          starter: 'Hi doc, Robert wants to work out. Is that ok?',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Opens politely with "Dear"', uses: '^\\s*Dear', flags: 'i' },
            { name: 'Says Robert gave permission', uses: 'permission|consent|agreed', flags: 'i' },
            { name: 'Describes the planned exercise', uses: 'walk|strength|resistance|moderate|light', flags: 'i' },
            { name: 'Asks for limits or restrictions', uses: 'limit|restriction|precaution', flags: 'i' },
            { name: 'Gives a way to reach you', uses: 'phone|call|email|reach|contact', flags: 'i' },
          ],
          hints: [
            'Start "Dear Dr. ..." and say who you are and where you work, and that Robert asked you to write.',
            'Name the plan in a line (light walking and light strength work), ask for clearance and any limits, and give your phone or email.',
          ],
          solution: 'Dear Dr. Alvarez,\n\nI am a certified personal trainer at Northside Fitness. Robert Hale, your patient, has joined our gym, and with his permission I am writing to ask for medical clearance before he begins exercising. He has a heart stent from three years ago and has no symptoms now. We plan light to moderate walking three days a week and light strength training two days a week, building up slowly. Could you confirm he may begin, and note any limits, restrictions or heart rate precautions? You can reach me by phone at 555-0142 or by email.\n\nThank you,\nJordan Lee',
          after: 'Short, respectful, specific. A busy doctor can answer that in a minute.',
        },
      },
      { say: 'While you wait for the reply, Robert can still come in. Teach him the machines, the talk test and the warm-up. Hold off on testing and hard work.' },
      {
        explain: {
          ask: 'In your own words: why does a trainer refer instead of answering every health question a client asks?',
          look: ['scope', 'diagnose', 'safety', 'refer', 'license'],
          model: 'A trainer is trained to coach exercise, not to diagnose or treat. Answering outside that scope can hurt the client and break the law. Referring gets the right expert and keeps the client safe.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An intake uses real papers: PAR-Q+, health history, informed consent, a waiver, a clearance form and goals.',
      'Inactive with known heart disease means clearance first. Meanwhile, teach and coach light work only.',
      'Scope of practice: screen, test and coach exercise. Never diagnose, change medicines or prescribe a diet for disease.',
      'Keep health records confidential and share them only with the client\'s written permission.',
    ],
    words: [
      { term: 'scope of practice', means: 'the tasks a professional is trained and allowed to do' },
      { term: 'waiver', means: 'a legal form in which a client accepts the normal risks of using a facility' },
      { term: 'health history form', means: 'a detailed form about a client\'s illnesses, medicines, surgeries and injuries' },
      { term: 'HIPAA', means: 'the U.S. law that protects health information held by health providers and insurers' },
      { term: 'registered dietitian', means: 'a credentialed nutrition expert, licensed in many states, who can plan diets for medical conditions' },
      { term: 'stent', means: 'a small mesh tube placed in an artery to hold it open' },
    ],
    homework: {
      deed: 'Write an intake packet checklist and a clearance request template',
      how: '1. Look up the free PAR-Q+ and a sample medical clearance form from a gym or your campus recreation center. 2. Write a one-page checklist of everything a new member intake should cover, in order. 3. Write a clearance request email template with blanks for the client and physician. 4. Keep both. Do not fill them in with a real person\'s health details.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin301-10',
    title: 'On the job: a workplace screening day',
    minutes: 13,
    goals: [
      'Plan the stations and flow of a group fitness screening',
      'Check equipment before testing and run the YMCA step test',
      'Report group results to an employer without exposing anyone',
    ],
    steps: [
      {
        say: 'Today you work in corporate wellness. A company has asked your team to screen its staff at a lunchtime health day. Fifty people, three hours.',
        board: {
          title: 'KIN 301 · Lesson 10: A workplace screening day',
          lines: [
            'The request: a lunchtime screening for 50 staff',
            'Stations and flow',
            'Checking the equipment',
            'Reporting to the employer, privately',
          ],
        },
      },
      { say: 'The manager\'s email asks for "a health check for everyone." Your first job is to turn that into a plan with clear stations and times.' },
      { say: 'Reply with questions first: how many people, which room, how long, and what they hope to learn. A clear request saves a messy day.' },
      {
        say: 'This is a common layout. Each station has one job and one person, so the line keeps moving.',
        board: {
          title: 'Stations',
          lines: [
            '1. Check-in: PAR-Q+ and consent (voluntary)',
            '2. Height, weight and waist',
            '3. Seated blood pressure, after 5 minutes\' rest',
            '4. YMCA 3-minute step test (if screen allows)',
            '5. Results: a private card for each person',
          ],
        },
      },
      { say: 'Taking part is voluntary, and anyone who screens "yes" skips the step test. They still get blood pressure and measures, and a referral note.' },
      {
        say: 'The step test is popular because it needs only a 12-inch step, a metronome and a stopwatch.',
        board: {
          title: 'YMCA 3-minute step test',
          lines: [
            '12-inch step; metronome at 96 bpm (24 steps a min)',
            'Up, up, down, down for 3 minutes',
            'Sit at once; count pulse for 1 full minute',
            'Start the count within 5 seconds of stopping',
            'Lower recovery HR = better fitness (compare norms)',
          ],
        },
      },
      {
        lab: {
          title: 'Checking the kit before the doors open',
          at: 0,
          intro: 'Come to the demonstration table. The kit for the screening day is packed here. Before anyone is tested, we check every piece.',
          steps: [
            {
              do: 'Put a 20 kg test weight on the scale',
              see: 'The scale reads 20.4 kilograms. You try again and it reads 20.4 again.',
            },
            {
              do: 'Decide about the scale',
              ask: 'The scale reads 0.4 kg high on a known 20 kg weight. What do you do?',
              replies: ['Use it; 0.4 kg is nothing', 'Recalibrate it or use a spare that reads true, and note it', 'Subtract a guess from each person'],
              right: 1,
              why: 'That is 2 percent high, a steady error. Calibrate it or swap it before anyone is weighed, and log the check. Guessing a correction later invites mistakes.',
            },
            {
              do: 'Check the metronome against a stopwatch',
              see: 'You count its clicks for 30 seconds: 48. That is 96 a minute, as the protocol needs.',
            },
            {
              do: 'Check the blood pressure monitor',
              see: 'The automatic monitor is on the list of validated devices, and its cuffs come in three sizes. You pack all three.',
            },
          ],
          record: 'In your own words: why check equipment before every screening day, not once a year?',
          after: 'Ten minutes of checks protect fifty people\'s numbers. Log the checks with the date and your initials.',
        },
      },
      {
        check: {
          ask: 'During the step test, a man says he feels dizzy at 2 minutes. What do you do?',
          replies: ['Encourage him to finish the 3 minutes', 'Stop the test, sit him down, and watch him; get help if it does not pass', 'Let him walk it off outside'],
          right: 1,
          why: 'Dizziness is a stop sign. Stop, sit him down, stay with him and check him. If it does not pass quickly, or anything worse appears, call for medical help.',
        },
      },
      { say: 'Every event needs an emergency plan: who calls 911, where the AED is, and who meets the ambulance. Staff hold current CPR and AED certification.' },
      { say: 'Fifty people in three hours is one every three and a half minutes. Time each station in a practice run, and add a second BP table if needed.' },
      { say: 'Each person gets a private card with their own numbers and what they mean, and a note to see a clinician if something was high. Never a diagnosis.' },
      {
        say: 'The employer gets something different: group numbers only, with no names. Small groups are hidden so no one can be picked out.',
        board: {
          title: 'The employer\'s report',
          lines: [
            'How many took part',
            'Group results: e.g. % with BP in the stage 1+ range',
            'No names, no individual numbers',
            'Hide groups under about 10 people',
            'Ideas for the program: walking groups, stairs',
          ],
        },
      },
      {
        solve: {
          title: 'A group result',
          prompt: 'Of 52 employees screened, 13 had an average blood pressure in the stage 1 range or higher. What percent of those screened is that?',
          answer: 25,
          unit: '%',
          hints: [
            'Divide the 13 by the 52 who were screened.',
            '13 ÷ 52 = 0.25. Multiply by 100.',
          ],
          solution: '13 ÷ 52 = 0.25 = 25%. A screening finds readings to follow up, not diagnoses. The report says "25% had a reading in the stage 1 range or higher; each was advised to see a clinician."',
          after: 'One in four. That gives the company a reason to fund a walking program.',
        },
      },
      {
        check: {
          ask: 'The manager asks to see the blood pressure of one employee he is worried about. What do you say?',
          replies: ['Send it; he is the manager', 'Explain that individual results are private, and offer the group report', 'Send it with the name blurred'],
          right: 1,
          why: 'Each person\'s results belong to that person. The employer sees only group numbers. The worried manager can encourage everyone to see a clinician.',
        },
      },
      { say: 'In the U.S., workplace wellness programs have legal rules on staying voluntary and keeping data private. Ask the company\'s HR team to confirm them.' },
      { say: 'End the day by writing what went wrong while it is fresh: the line at the blood pressure table, a missing cuff size. The next event will run better.' },
      {
        note: {
          prompt: 'Draw the five stations and how people move between them. Where would the line build up, and how would you fix it?',
          example: 'BP needs 5 minutes\' rest, so I would seat people in a waiting row...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plan a screening as stations with one job each: check-in and consent, measures, blood pressure, a step test, results.',
      'Check every piece of kit before testing (scale with a known weight, metronome, validated BP monitor) and log it.',
      'Each person gets a private card and referrals. The employer gets only group numbers, with no names.',
      'Have an emergency plan and CPR/AED-certified staff, and stop any test for a stop sign.',
    ],
    words: [
      { term: 'corporate wellness', means: 'health and fitness programs an employer offers its staff' },
      { term: 'YMCA step test', means: 'a 3-minute step test scored by the heart rate in the minute after' },
      { term: 'recovery heart rate', means: 'how fast the heart rate falls after exercise stops' },
      { term: 'calibration', means: 'checking and setting an instrument against a known standard' },
      { term: 'aggregate data', means: 'numbers for a whole group, with no one person identified' },
      { term: 'AED', means: 'automated external defibrillator: a device that can shock a stopped heart' },
    ],
    homework: {
      deed: 'Plan a mock screening day on one page',
      how: '1. Write a one-page plan for screening 30 people in two hours: the stations, who staffs each, the order, the kit list and the equipment checks. 2. Add an emergency plan: who calls 911, where the AED is, who meets the ambulance. 3. Write a sample employer report with made-up group numbers and no names. 4. Find where the nearest AED is in a building you use every week, and add it to the page.',
      link: 'https://www.validatebp.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin301-11',
    title: 'On the job: a referral to cardiac rehab',
    minutes: 14,
    goals: [
      'Describe how a monitored cardiac rehab session is run',
      'Set an intensity when there is no exercise test',
      'Write a short session note a care team can use',
    ],
    steps: [
      {
        say: 'Today you work in a hospital\'s cardiac rehabilitation program. This is the clinical end of the field, and the stakes are higher.',
        board: {
          title: 'KIN 301 · Lesson 11: A referral to cardiac rehab',
          lines: [
            'The case: a heart attack, five weeks ago',
            'Who does what on a rehab team',
            'Intensity without a test',
            'Watching, stopping, and writing it down',
          ],
        },
      },
      {
        say: 'A cardiologist has referred Mr. Okoye to outpatient cardiac rehab. Here is what the referral says.',
        board: {
          title: 'Case: Mr. Okoye, 62',
          lines: [
            'Heart attack 5 weeks ago; a stent placed',
            'Beta-blocker, aspirin, a statin; nitroglycerin if needed',
            'No exercise test yet; resting HR 68',
            'Goal: walk to the market and play with grandchildren',
          ],
        },
      },
      { say: 'Outpatient cardiac rehab is often 36 sessions over about 12 weeks. In the U.S., Medicare and most insurers cover it with a referral.' },
      { say: 'The team works under a physician\'s direction. Nurses and clinical exercise physiologists run the sessions. Many physiologists hold the ACSM-CEP.' },
      { say: 'As a student or new hire you would observe and assist under supervision. This lesson shows you what the work is, not a license to do it alone.' },
      { say: 'Before any session, know the emergency plan: where the crash cart and AED are, who calls the code, and your own part in it.' },
      {
        say: 'Mr. Okoye has had no exercise test, and his beta-blocker blunts his heart rate. So the team sets intensity a traditional, careful way.',
        board: {
          title: 'Intensity without a test',
          lines: [
            'RPE about 11–14 on the 6–20 scale',
            'Upper HR limit: resting + 20 to 30 bpm, to begin',
            'Below any level that brought on symptoms',
            'Long warm-up and cool-down: 5–10 minutes each',
          ],
        },
      },
      {
        solve: {
          title: 'A first heart rate ceiling',
          prompt: 'Mr. Okoye\'s seated resting heart rate is 68 bpm. With no exercise test, the team sets a starting upper limit of resting + 30 bpm. What is that limit?',
          answer: 98,
          unit: 'bpm',
          hints: [
            'Start with his resting rate, 68.',
            'Add 30: 68 + 30.',
          ],
          solution: '68 + 30 = 98 bpm. The team pairs it with RPE 11–14 and his symptoms, and raises it as he progresses or once an exercise test is done.',
          after: '98. A ceiling, read together with how he feels and looks.',
        },
      },
      { say: 'Every session has the same rhythm: check in, resting vitals, warm-up, monitored exercise, cool-down, vitals again, and a note.' },
      { say: 'Rehab is also teaching: how to read his own effort, which symptoms mean stop, and how to keep moving once the program ends.' },
      { say: 'Ask at check-in every time: any chest pain, breathlessness or dizziness since last time? Any change in medicines? His answers shape the session.' },
      {
        lab: {
          title: 'A monitored session on the frame',
          at: 1,
          intro: 'Come to the running frame. Dana will play a rehab patient. She wears a heart monitor, and we take her blood pressure as she walks.',
          steps: [
            {
              do: 'Take her resting vitals',
              see: 'Seated: heart rate 70, blood pressure 128/80. She says she slept well and took her pills this morning.',
            },
            {
              do: 'Start her walking at RPE 11',
              see: 'At 6 minutes her heart rate is 92 and her blood pressure 146/82. She chats easily and rates the walk a 12.',
            },
            {
              do: 'Judge her blood pressure response',
              ask: 'Her systolic rose from 128 to 146 as she walked. What does that mean?',
              replies: ['A normal rise with effort', 'A danger sign; stop now', 'The cuff is broken'],
              right: 0,
              why: 'Systolic pressure normally rises with effort while diastolic stays about the same. A drop in systolic as work rises would be the warning sign.',
            },
            {
              do: 'Minute 14: she slows and touches her chest',
              ask: 'Dana says she feels a tightness in her chest. What do you do first?',
              replies: ['Ask her to finish the last minute', 'Stop, sit her down, and call the nurse at once', 'Raise the grade to test it'],
              right: 1,
              why: 'Chest tightness is a stop sign. Stop, sit her down, get the nurse and follow the program\'s emergency plan. Nitroglycerin is given by the clinical team, not by you.',
            },
          ],
          record: 'In your own words: what changed in Dana that told you to stop, and how would you write it in the note?',
          after: 'In a real program the nurse takes over and the physician is told. Your part was to notice, stop and call. That is the job.',
        },
      },
      {
        check: {
          ask: 'Why does a rehab team use RPE as well as a heart rate limit for Mr. Okoye?',
          replies: ['RPE is more fun', 'His beta-blocker holds his heart rate down, so heart rate alone can mislead', 'Heart rate cannot be measured during walking'],
          right: 1,
          why: 'A beta-blocker blunts the heart rate response. How hard he feels he is working, and his symptoms, fill the gap. A test later gives a safer, more precise range.',
        },
      },
      {
        check: {
          ask: 'At check-in Mr. Okoye says his doctor doubled his beta-blocker dose yesterday. What should you expect?',
          replies: ['A lower heart rate at the same work', 'A higher heart rate at the same work', 'No change at all'],
          right: 0,
          why: 'A bigger beta-blocker dose blunts the heart rate further. Note the change, lean on RPE and symptoms, and tell the supervising nurse or physiologist.',
        },
      },
      {
        say: 'Then you write a session note. Many programs use a SOAP format, so every member of the team can read it fast.',
        board: {
          title: 'A SOAP session note',
          lines: [
            'S, subjective: what the patient says',
            'O, objective: what you measured',
            'A, assessment: how the session went (no diagnosis)',
            'P, plan: what happens next session',
          ],
        },
      },
      {
        code: {
          title: 'Write the session note',
          kind: 'write',
          prompt: 'Write a SOAP note (60 to 140 words) for Mr. Okoye\'s third session: he walked 20 minutes at 2.5 mph, RPE 12, heart rate up to 90, blood pressure 124/78 at rest and 142/80 walking, no symptoms.',
          starter: 'Mr. Okoye did well today.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Has an S line', uses: '(^|\\n)\\s*S\\b|Subjective', flags: 'i' },
            { name: 'Has an O line', uses: '(^|\\n)\\s*O\\b|Objective', flags: 'i' },
            { name: 'Has an A line', uses: '(^|\\n)\\s*A\\b|Assessment', flags: 'i' },
            { name: 'Has a P line', uses: '(^|\\n)\\s*P\\b|Plan', flags: 'i' },
            { name: 'Gives the blood pressure', uses: '\\d{2,3}\\s*/\\s*\\d{2,3}' },
            { name: 'Gives RPE', uses: 'RPE', flags: 'i' },
          ],
          hints: [
            'Write four labeled lines: Subjective, Objective, Assessment, Plan.',
            'Put his words in S, the numbers (minutes, speed, HR, BP, RPE) in O, "tolerated well, no symptoms" in A, and the next step in P.',
          ],
          solution: 'Subjective: Patient reports feeling well, slept well, took morning medicines. No chest discomfort or breathlessness.\nObjective: Resting HR 66, BP 124/78. Treadmill walk 20 minutes at 2.5 mph, 0% grade. Peak HR 90, BP 142/80 during exercise, RPE 12. Recovery BP 126/78.\nAssessment: Tolerated session well with a normal blood pressure response and no symptoms. Effort within prescribed range.\nPlan: Next session increase walk to 25 minutes at the same speed if RPE stays at or below 13. Continue monitoring.',
          after: 'Plain, numbered, no diagnosis. A nurse or physician can read that in thirty seconds.',
        },
      },
      { say: 'The rule of notes: if it was not written down, it did not happen. Write it the same day, sign it, and never change it later without marking it.' },
      {
        explain: {
          ask: 'In your own words: how is working in cardiac rehab different from training a healthy client at a gym?',
          look: ['physician', 'monitor', 'supervision', 'symptoms', 'note'],
          model: 'Rehab patients have known heart disease, so sessions are monitored, run under a physician\'s direction, and set by RPE and symptoms as well as heart rate. Every session is recorded in a note the team reads.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Outpatient cardiac rehab is monitored exercise, often 36 sessions, run by nurses and exercise physiologists under a physician.',
      'Without an exercise test, start at RPE about 11–14 and resting heart rate + 20 to 30 bpm, below any symptom level.',
      'Systolic pressure rising with effort is normal; chest pain, dizziness or a falling systolic means stop and get help.',
      'Write a SOAP note every session: what he said, what you measured, how it went, what comes next.',
    ],
    words: [
      { term: 'cardiac rehabilitation', means: 'a supervised program of exercise and education after a heart event or procedure' },
      { term: 'clinical exercise physiologist', means: 'a professional who designs and leads exercise for people with chronic disease' },
      { term: 'SOAP note', means: 'a record in four parts: subjective, objective, assessment, plan' },
      { term: 'nitroglycerin', means: 'a medicine that relieves chest pain by widening blood vessels' },
      { term: 'telemetry', means: 'heart monitoring sent wirelessly to a screen during exercise' },
    ],
    homework: {
      deed: 'Find a local cardiac rehab program and write a mock SOAP note',
      how: '1. Search for a cardiac rehabilitation program at a hospital near you, and read its page: who runs it, how many sessions, how patients are referred. Write three facts down. 2. Write a SOAP note for a made-up rehab patient\'s session, with numbers you invent. 3. If the program offers student observation or volunteering, write down how to ask. Do not treat or advise anyone yourself.',
      link: 'https://millionhearts.hhs.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin301-12',
    title: 'On the job: the retest and the progress report',
    minutes: 13,
    goals: [
      'Run a fair retest and work out the percent change',
      'Explain results honestly, including the ones that did not move',
      'Write a progress email to a client and a handoff to a colleague',
    ],
    steps: [
      {
        say: 'Today closes the job unit. Carla, the client you programmed in lesson eight, is back for her eight-week retest. Now you report.',
        board: {
          title: 'KIN 301 · Lesson 12: Retest and report',
          lines: [
            'A fair retest',
            'Percent change, and what it means',
            'Telling a client honestly',
            'The progress email and the handoff',
          ],
        },
      },
      { say: 'First, make the retest fair. Same tests, same order, same time of day, same tester, and the same pre-test rules you gave her before.' },
      { say: 'Book the retest when you write the program, so it is on both calendars. A retest that is never scheduled rarely happens.' },
      {
        say: 'Here are her results, side by side. Always show the client the first number next to the new one.',
        board: {
          title: 'Carla: week 0 and week 8',
          lines: [
            'Rockport VO₂max: 29.0 → 32.5 mL/kg/min',
            'Push-ups: 6 → 12',
            'Waist: 88 → 85 cm',
            'Resting HR: 70 → 66; sit-and-reach: no change',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change in fitness',
          prompt: 'Carla\'s estimated VO₂max went from 29.0 to 32.5 mL/kg/min. What is the percent change? (One decimal place.)',
          answer: 12.1,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The change is 32.5 − 29.0 = 3.5.',
            'Divide the change by the starting value, 29.0, and multiply by 100.',
          ],
          solution: '32.5 − 29.0 = 3.5. 3.5 ÷ 29.0 = 0.1207. × 100 = 12.1%. Always divide by the starting value, not the new one.',
          after: '12.1 percent in eight weeks. Real, and bigger than the test\'s usual wobble.',
        },
      },
      { say: 'A common mistake: dividing by the new value. 3.5 over 32.5 gives 10.8 percent, which understates her gain. Percent change starts from where she began.' },
      {
        check: {
          ask: 'Her sit-and-reach did not change. How should you report it?',
          replies: ['Leave it out so she stays motivated', 'Report it honestly, note it was not the focus, and suggest a change if she cares', 'Say it improved a little'],
          right: 1,
          why: 'Honest reporting builds trust. Her plan only maintained flexibility, so no change is the expected result. If she wants it to improve, adjust the plan.',
        },
      },
      {
        say: 'Tell results in plain words and connect them to her goal. Numbers matter less to her than what she can now do.',
        board: {
          title: 'Telling a client results',
          lines: [
            'Start with what improved, in her terms',
            'Show before and after side by side',
            'Name what did not change, honestly',
            'Link it to her goal: the 6-mile hike',
            'End with the next step and the next retest',
          ],
        },
      },
      { say: 'A good line: "Your fitness test went up 12 percent. In plain terms, the same hill now costs your heart less. You are on track for the hike."' },
      {
        code: {
          title: "Carla's progress email",
          kind: 'write',
          prompt: 'Write a progress email to Carla (80 to 170 words): her results compared with week 0, what they mean for her hike, what did not change, and the plan for the next four weeks.',
          starter: 'Hi Carla, your VO2 went up. Keep going.',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'Greets her by name', uses: '^\\s*(Hi|Hello|Dear)\\s+Carla', flags: 'i' },
            { name: 'Gives a percent', uses: '\\d+(\\.\\d+)?\\s*(%|percent)', flags: 'i' },
            { name: 'Mentions the hike', uses: 'hike|trail', flags: 'i' },
            { name: 'Names what did not change', uses: 'not change|didn.t change|did not improve|stayed|same', flags: 'i' },
            { name: 'Gives the next step', uses: 'next|plan|week', flags: 'i' },
          ],
          hints: [
            'Open "Hi Carla," and lead with the 12 percent fitness gain, her push-ups and her waist.',
            'Say her flexibility stayed the same as expected, link the results to the hike, then give the next four weeks and the retest date.',
          ],
          solution: 'Hi Carla,\n\nGreat work over the last eight weeks. Your walking fitness test went up 12 percent, from 29.0 to 32.5. In plain terms, hills now cost your heart less. Your push-ups doubled from 6 to 12, and your waist is 3 cm smaller. Your flexibility stayed the same, which is what we expected, since we only aimed to maintain it.\n\nYou are on track for the 6-mile hike. For the next four weeks we will add a longer weekend walk with hills each week, and a light daypack in the last two weeks. We will retest at week 12.\n\nSee you Thursday,\nJordan',
          after: 'Honest, specific, tied to her goal. That email keeps a client for a year.',
        },
      },
      { say: 'Sometimes a result goes the wrong way. Check the test first: was it done the same way? Then check the plan and her life: sleep, illness, missed weeks.' },
      {
        check: {
          ask: 'A client\'s retest is worse, and she missed four of eight weeks with the flu. What is the best response?',
          replies: ['Blame her effort', 'Explain the illness likely accounts for it, restart gently, and retest later', 'Double the program to catch up'],
          right: 1,
          why: 'Illness and missed weeks explain a dip, and reversibility says fitness fades without training. Restart near her current level and build again. Doubling up invites injury.',
        },
      },
      { say: 'Last, the handoff. When a client moves to another trainer, you pass on a short summary so nothing is lost and she does not start over.' },
      { say: 'Store the results where the next person can find them: the gym\'s client software or a locked file, never a note on your phone.' },
      {
        say: 'A good handoff fits on half a page. With her permission, it goes to the new trainer.',
        board: {
          title: 'A handoff summary',
          lines: [
            'Screen result and any clearance limits',
            'Latest test results with dates',
            'Current program and how she responds',
            'Goals, likes and dislikes, what keeps her coming',
            'Anything to watch',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you would say to a client whose main result did not improve, so they stay motivated and you stay honest.',
          example: 'This number held steady, and here is what we will change so it moves...',
        },
      },
      { pause: PAUSE },
      { say: 'Next is your project: you will carry one real assessment and program through four lessons, with yourself as the client.' },
    ],
    recap: [
      'A retest is fair only if it matches the first test: same tests, order, time, tester and pre-test rules.',
      'Percent change = (new − old) ÷ old × 100. Carla: 3.5 ÷ 29.0 = 12.1%.',
      'Report honestly: lead with gains in her terms, name what did not change, link to her goal, give the next step.',
      'A handoff summary passes on screen, results, program, goals and cautions, with the client\'s permission.',
    ],
    words: [
      { term: 'retest', means: 'repeating a test the same way to measure change' },
      { term: 'percent change', means: 'the change divided by the starting value, times 100' },
      { term: 'progress report', means: 'a short summary to a client of results and next steps' },
      { term: 'handoff', means: 'passing a client\'s key information to another professional' },
      { term: 'reversibility', means: 'fitness gains fade when training stops' },
    ],
    homework: {
      deed: 'Write a progress email and a handoff summary from made-up results',
      how: '1. Invent a client\'s week-0 and week-8 results for four tests, with one that did not change. 2. Work out the percent change for each. 3. Write the progress email to the client (under 200 words). 4. Write a half-page handoff summary for a new trainer. 5. Keep both. Use made-up details, never a real person\'s health information.',
    },
  },

  // ═══════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin301-13',
    title: 'Project: plan your own fitness assessment',
    minutes: 13,
    goals: [
      'Screen yourself and choose tests you can run safely on your own',
      'Write a test protocol sheet anyone could follow the same way',
      'Set dates for the baseline, the program and the retest',
    ],
    steps: [
      {
        say: 'Unit four is your project. You will assess one real client, test them, write a program, retest and report. The client is you.',
        board: {
          title: 'KIN 301 · Lesson 13: Plan your assessment',
          lines: [
            'The project: assess, program, retest, report',
            'Step 1: screen yourself',
            'Choose safe tests you can do alone',
            'A protocol sheet and a calendar',
          ],
        },
      },
      { say: 'Why yourself? You can test yourself safely and legally, you know exactly how the program felt, and the case report is yours to show.' },
      { say: 'Everything you learned comes in: the screen from lesson one, the tests from two and three, the program from four and eight, the report from twelve.' },
      {
        say: 'Start where every client starts. Fill out the PAR-Q+ for yourself, honestly, and run the ACSM three questions.',
        board: {
          title: 'Step 1: your own screen',
          lines: [
            'PAR-Q+ for yourself, every question',
            'ACSM: regular exercise? known disease? symptoms?',
            'Any "yes" or symptom: see a clinician first',
            'Write the result at the top of your project file',
          ],
        },
      },
      { say: 'If your screen says clearance, get it before you test. That is not a failure of the project. It is the project done right.' },
      {
        say: 'Now choose your tests. Pick ones you can do alone, with little gear, and without a maximal effort.',
        board: {
          title: 'Tests you can run on yourself',
          lines: [
            'Resting heart rate (and BP, with a validated cuff)',
            'Waist with a soft tape; weight and BMI',
            'Rockport one-mile walk on a track',
            'Push-up test to form failure',
            'Sit-and-reach, if you can set up a box or ruler',
          ],
        },
      },
      { say: 'Leave out the 1RM. A true max needs a trained spotter and a coach watching. Your push-ups and walk test give a fair picture without that risk.' },
      {
        check: {
          ask: 'Which test should you leave out of a project you run on yourself at home?',
          replies: ['A resting heart rate', 'A true one-rep max squat with no spotter', 'A waist measurement'],
          right: 1,
          why: 'A maximal lift alone is a real injury risk. Resting heart rate and a tape measure are safe, and the push-up test covers muscular endurance.',
        },
      },
      { say: 'A standard 400-meter track is four laps to 1,600 meters, close to a mile. Use the inside lane, and write down which track you used for the retest.' },
      { say: 'The Rockport formula was built on adults 30 to 69. If you are younger, it still works for tracking your own change, which is all this project needs.' },
      {
        solve: {
          title: 'Practice scoring a walk test',
          prompt: 'A 35-year-old woman weighing 150 lb walks the mile in 16.0 minutes with a finishing heart rate of 140. Using Rockport: 132.853 − 0.0769×lb − 0.3877×age + 6.315×(1 male, 0 female) − 3.2649×min − 0.1565×HR, what is her VO₂max?',
          answer: 33.6,
          tolerance: 0.2,
          unit: 'mL/kg/min',
          hints: [
            '0.0769 × 150 = 11.535; 0.3877 × 35 = 13.570; the sex term is 0.',
            '3.2649 × 16 = 52.238; 0.1565 × 140 = 21.91. Subtract all four from 132.853.',
          ],
          solution: '132.853 − 11.535 − 13.570 − 0 − 52.238 − 21.910 = 33.6 mL/kg/min. Practice on this before you score your own walk.',
          after: '33.6. Now you can score your own walk next lesson without a slip.',
        },
      },
      {
        say: 'Then the protocol sheet: how each test is done, written so you, or anyone, could repeat it the same way in four weeks.',
        board: {
          title: 'Your protocol sheet',
          lines: [
            'Order: resting, body, walk, push-ups, flexibility',
            'For each: equipment, steps, what to record',
            'Pre-test rules: sleep, caffeine, meals, no hard day before',
            'Stop signs, and who to call',
          ],
        },
      },
      { say: 'Choose your dates now. Baseline this week, four weeks of program, then a retest on the same weekday and at the same time of day.' },
      {
        check: {
          ask: 'You test on a Monday morning before coffee. When should the retest be?',
          replies: ['Whenever is convenient', 'A Monday morning before coffee, four weeks on', 'Friday evening after a workout'],
          right: 1,
          why: 'Matching the day, time and pre-test conditions removes changes that are not fitness. That is what makes the comparison fair.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan in 80 to 160 words: your screen result, the tests you chose and their order, your pre-test rules, and your baseline and retest dates.',
          starter: 'I will test myself sometime.',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: 'Gives the screen result', uses: 'PAR-Q|screen', flags: 'i' },
            { name: 'Names at least three tests', count: 'heart rate|waist|walk|push-up|sit-and-reach|BMI|blood pressure', min: 3, flags: 'i' },
            { name: 'Gives pre-test rules', uses: 'caffeine|coffee|sleep|meal', flags: 'i' },
            { name: 'Names a retest', uses: 'retest|four weeks later', flags: 'i' },
            { name: 'Names a day', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday', flags: 'i' },
          ],
          hints: [
            'Start with your screen: "My PAR-Q+ was all no, and I have no symptoms."',
            'List your tests in order, your rules (no caffeine, sleep, a light meal), then the baseline day and the retest four weeks later.',
          ],
          solution: 'My PAR-Q+ answers were all no and I have no symptoms, so I can test without clearance. I will test in this order: resting heart rate, waist and BMI, the Rockport one-mile walk on the school track, and a push-up test to form failure. Before each test day I will sleep at least seven hours, skip caffeine that morning, eat a light breakfast two hours before, and do no hard workout the day before. My baseline is Monday at 8 AM, and I will retest four weeks later, on a Monday at 8 AM, the same way.',
          after: 'Screen, tests, order, rules, dates. That is a professional\'s plan.',
        },
      },
      {
        note: {
          prompt: 'What is your goal for the four weeks, in one sentence, and which of your tests will show it best?',
          example: 'Walk faster up hills: my Rockport time and heart rate will show it...',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you run the baseline for real and write the program your results call for. Bring your protocol sheet.' },
    ],
    recap: [
      'Your project: assess, program, retest and report on one real client, yourself.',
      'Screen yourself first with the PAR-Q+. Any yes or symptom means a clinician before you test.',
      'Choose safe tests you can run alone: resting HR, waist, the Rockport walk, push-ups. Skip a true 1RM.',
      'Write a protocol sheet and fix your baseline and retest dates, at the same time and conditions.',
    ],
    words: [
      { term: 'project file', means: 'the folder or document that holds your screen, protocol, results and program' },
      { term: 'protocol sheet', means: 'a written list of how each test is done, so it can be repeated the same way' },
      { term: 'baseline test', means: 'the first test, before the program starts' },
      { term: 'push-up test', means: 'a count of good push-ups done without rest until form breaks' },
    ],
    homework: {
      deed: 'Project step 1: screen yourself and write your test protocol',
      how: '1. Fill out the PAR-Q+ for yourself; if any answer is yes, see a clinician before testing. 2. Write your protocol sheet: the tests you chose, their order, equipment, steps and what to record, your pre-test rules and stop signs. 3. Find a track or a measured mile and write where it is. 4. Put your baseline and retest dates on your calendar. Keep it all in your project file.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin301-14',
    title: 'Project: run your baseline and write your program',
    minutes: 14,
    goals: [
      'Run your baseline tests by your protocol and record them cleanly',
      'Score your results and find the one or two things to build',
      'Write your own four-week program with FITT-VP',
    ],
    steps: [
      {
        say: 'This lesson is the doing. You run your baseline by your protocol, score it, and write the program the results call for.',
        board: {
          title: 'KIN 301 · Lesson 14: Baseline and program',
          lines: [
            'Rehearse the session',
            'Run the tests by your protocol',
            'Score them and pick what to build',
            'Write four weeks with FITT-VP',
          ],
        },
      },
      { say: 'Rehearse before the real day. A walk-through finds the missing stopwatch and the push-up rule you were not sure of, before they cost you a result.' },
      {
        lab: {
          title: 'Rehearsing a test session with Kofi',
          at: 0,
          intro: 'Come to the demonstration table. Kofi will be your practice client. Run your protocol on him, start to finish, and I will watch.',
          steps: [
            {
              do: 'Take his resting heart rate',
              see: 'You seat Kofi, wait five minutes, and count 31 beats in 30 seconds. You write 62 bpm, seated, with the time.',
            },
            {
              do: 'Measure his waist',
              see: 'Tape just above the hip bones, level, after a normal breath out: 82.0 cm. A second measure reads 82.5 cm. You record the average, 82.3.',
            },
            {
              do: 'Count his push-ups',
              ask: 'At rep 24 his hips sag and his chest stops short of the floor. What do you record?',
              replies: ['24, counting the sagging one', '23, the last rep with good form', 'Keep counting until he stops'],
              right: 1,
              why: 'The test counts good reps only and ends when form breaks. Rep 24 was not a good rep, so the score is 23. Decide your form rule before the test, and keep it.',
            },
            {
              do: 'Check the order you used',
              see: 'Rest, body, then effort: the resting rate before any effort, the walk before the push-ups, so tired arms do not slow the walk.',
            },
          ],
          record: 'In your own words: what did the rehearsal catch that you would have missed on the real day?',
          after: 'Now run it for real on yourself, the same way, and write every number with its date and time.',
        },
      },
      {
        say: 'On your real test day, record everything in one table. You will copy it straight into your report in lesson sixteen.',
        board: {
          title: 'Your results table',
          lines: [
            'Date, time, conditions (sleep, caffeine, weather)',
            'Each test: result, unit, how taken',
            'Compare with a norm table for your age and sex',
            'One line: what stands out',
          ],
        },
      },
      { say: 'Compare with norms, but gently. ACSM and others publish tables by age and sex. A rating tells you where to start, not what you are worth.' },
      { say: 'Then pick one or two things to build. If your walk test is low and your push-ups are average, aerobic work leads the program.' },
      {
        check: {
          ask: 'Your walk test is below average for your age, your push-ups are good, and your waist is in the healthy range. What leads your program?',
          replies: ['Aerobic work, with strength kept up', 'Heavy strength training only', 'Flexibility only'],
          right: 0,
          why: 'Build what the test shows is lowest and what matters most to health and your goal. Keep the rest at a maintenance dose.',
        },
      },
      {
        say: 'Now set your own target heart rate. Use the Karvonen method from lesson four, with your own resting rate.',
        board: {
          title: 'Your aerobic intensity',
          lines: [
            'Max ≈ 220 − age (an estimate)',
            'HRR = max − resting',
            'Target = resting + % × HRR',
            'Check it against RPE 12–14 and the talk test',
          ],
        },
      },
      {
        solve: {
          title: 'A target for a 22-year-old',
          prompt: 'A 22-year-old has a resting heart rate of 62. Using 220 − age for the maximum, what is the target heart rate at 55% of heart rate reserve? (Nearest whole beat.)',
          answer: 137,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'Max = 220 − 22 = 198. HRR = 198 − 62 = 136.',
            '0.55 × 136 = 74.8. Add the resting rate, 62.',
          ],
          solution: 'Max = 198. HRR = 136. 0.55 × 136 = 74.8. Target = 62 + 74.8 = 136.8, about 137 bpm. Now do the same with your own age and resting rate.',
          after: '137. Work yours out the same way and write it in your program.',
        },
      },
      {
        say: 'Then write the four weeks. Every part gets FITT, and the weeks rise gently.',
        board: {
          title: 'Your four-week program',
          lines: [
            'Aerobic: days, minutes, HR range or RPE, type',
            'Strength: 2–3 days, exercises, sets × reps, rest',
            'Flexibility: after sessions, 10–30 s holds',
            'Progression week by week; retest in week 5',
          ],
        },
      },
      { say: 'Fit it to your real week. Look at your calendar first, then choose the days. A plan you can keep beats a perfect plan you cannot.' },
      { say: 'Write the strength exercises you can do with what you have: body weight, a band, a backpack with books. Gear is not what makes a program work.' },
      { say: 'Then run it against the program checklist from lesson eight. Your own plan gets the same check you would give a client\'s.' },
      {
        check: {
          ask: 'Your plan has strength training for the same muscles on Monday and Tuesday. What does the checklist say?',
          replies: ['Fine, more is better', 'Move one day so the same muscles get about 48 hours of rest', 'Drop strength training'],
          right: 1,
          why: 'Muscles need about 48 hours between resistance sessions that train them. Monday and Thursday, or a split of upper and lower body, solves it.',
        },
      },
      { say: 'Start a log today: date, what you did, minutes, heart rate or RPE, and one line on how it felt. You will need it in the next lesson.' },
      {
        explain: {
          ask: 'In your own words: how did your test results decide what your program puts first?',
          look: ['baseline', 'lowest', 'goal', 'FITT', 'progression'],
          model: 'My walk test was my weakest result, and my goal is hiking, so aerobic work leads with a target from my own heart rate reserve. Strength and flexibility are kept up, and everything rises a little each week.',
        },
      },
      { pause: PAUSE },
      { say: 'Train by the plan for a week or two and fill in the log every day. Next time we read it together.' },
    ],
    recap: [
      'Rehearse the session first, then run the baseline exactly by your protocol and record every number with its conditions.',
      'Count only good reps, and test in order: rest, body, aerobic, strength, flexibility.',
      'Build what the results show is lowest and matters to your goal; keep the rest at a maintenance dose.',
      'Write four weeks with FITT-VP and your own target heart rate, check it, and start a log.',
    ],
    words: [
      { term: 'norm table', means: 'a table of typical results by age and sex, used to rate a score' },
      { term: 'form failure', means: 'the point where a repetition can no longer be done with good technique' },
      { term: 'maintenance dose', means: 'just enough training to keep a quality from fading' },
      { term: 'training log', means: 'a record of each session: date, what was done, how hard, how it felt' },
    ],
    homework: {
      deed: 'Project step 2: run your baseline tests and write your 4-week program',
      how: '1. On your baseline day, follow your protocol sheet: resting heart rate, waist, the Rockport walk on your measured mile, push-ups to form failure. Stop for any stop sign. 2. Record each result with the date, time and conditions; score the walk test. 3. Write your four-week program with FITT-VP and your own target heart rate. 4. Check it against the program checklist. 5. Start your training log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin301-15',
    title: 'Project: check your log and improve the plan',
    minutes: 13,
    goals: [
      'Read your own training log for adherence and response',
      'Change one thing in the plan for a clear reason',
      'Get a second pair of eyes on your work',
    ],
    steps: [
      {
        say: 'You have a week or two of your program in your log. Today you check it the way you would check a client\'s, and improve the plan.',
        board: {
          title: 'KIN 301 · Lesson 15: Check and improve',
          lines: [
            'Adherence: did you do it?',
            'Response: how did it feel?',
            'Change one thing, for a reason',
            'A second pair of eyes',
          ],
        },
      },
      { say: 'Open your log. Be honest and kind. The log is data, not a verdict on you, and a client\'s log would get the same respect.' },
      {
        say: 'Start with adherence: the sessions done, divided by the sessions planned. It is the first thing every coach checks.',
        board: {
          title: 'Adherence',
          lines: [
            'Adherence = sessions done ÷ sessions planned × 100',
            '80% or more: the plan fits; progress it',
            'Lower: the plan does not fit your life yet',
            'Look for the pattern: which days were missed?',
          ],
        },
      },
      {
        solve: {
          title: 'Your adherence',
          prompt: 'A student planned 12 sessions over two weeks and did 10. What is the adherence, as a percent? (One decimal place.)',
          answer: 83.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Divide the sessions done by the sessions planned.',
            '10 ÷ 12 = 0.833. Multiply by 100.',
          ],
          solution: '10 ÷ 12 = 0.8333 × 100 = 83.3%. Above 80 percent: the plan fits, and it can progress as written. Now work out your own.',
          after: '83.3. Work out yours, and look at which sessions were the ones missed.',
        },
      },
      { say: 'If you missed the same day each week, the plan is the problem, not you. Move that session, or make it shorter. Adjust the plan to the life.' },
      {
        say: 'Next, the response: how did the work feel against what you planned? Your heart rate and RPE columns tell you.',
        board: {
          title: 'Reading your response',
          lines: [
            'RPE steady or falling at the same work: adapting',
            'RPE above plan, poor sleep, lasting soreness: too much',
            'Everything easy, every time: ready to progress',
            'Pain in a joint: stop that exercise; see a clinician',
          ],
        },
      },
      {
        check: {
          ask: 'Your log shows RPE 16 on walks planned at RPE 12–13, and you are sore for days. What do you change?',
          replies: ['Push harder to toughen up', 'Lower the intensity back into the planned range and progress more slowly', 'Add a second session each day'],
          right: 1,
          why: 'RPE far above plan and lingering soreness say the dose is too high. Bring it back into range and progress more gently. Overload works only when recovery keeps up.',
        },
      },
      {
        say: 'Change one thing at a time, and write down why. If you change three things at once, the retest cannot tell you which one mattered.',
        board: {
          title: 'Changing the plan',
          lines: [
            'One change at a time',
            'A reason you can point to in the log',
            'Written down with the date',
            'Judged at the next check or the retest',
          ],
        },
      },
      { say: 'The usual changes, smallest first: the time of day, the length of a session, the intensity, and last, the type of exercise.' },
      {
        check: {
          ask: 'Your adherence is 50% because evening sessions keep slipping. Which single change fits best?',
          replies: ['Add more evening sessions', 'Move sessions to a time that has worked, like mornings, or shorten them', 'Quit the program'],
          right: 1,
          why: 'The pattern says the evening slot does not fit your life. Move or shorten those sessions, keep the rest, and see whether adherence rises.',
        },
      },
      {
        lab: {
          title: 'A second pair of eyes',
          at: 0,
          intro: 'Come to the demonstration table. Lay out your program and log. I will read them as a supervisor would, and you will read mine back.',
          steps: [
            {
              do: 'Hand over your program and log',
              see: 'The professor reads with the program checklist beside her, ticking each line. She stops at your progression column and taps it.',
            },
            {
              do: 'Hear what she found',
              see: 'Week 3 jumps your walks from 25 to 45 minutes. Everything else passes: the screen, FITT, rest days, retest date.',
            },
            {
              do: 'Choose the fix',
              ask: 'How should week 3 change?',
              replies: ['Keep 45; you can handle it', 'Go to about 30 minutes, then 35 in week 4', 'Drop the walks'],
              right: 1,
              why: 'Steps of about 5 minutes a week are safe and sustainable. A jump of 20 minutes invites soreness and a missed week, which is what the log is warning about.',
            },
          ],
          record: 'In your own words: what did the second reader see that you did not, and why do we miss things in our own work?',
          after: 'Everyone needs a second reader. Ask a classmate, a coach or a friend in the field to read your plan with the checklist.',
        },
      },
      { say: 'Write a short "changes" note in your project file: what you changed, why, and the date. It is version control for a program.' },
      { say: 'Keep the retest date where it is. Moving it to dodge a bad week breaks the fair comparison you set up in lesson thirteen.' },
      { say: 'A quick mid-point check is fine: your resting heart rate in the morning. A slowly falling resting rate is often an early sign of aerobic gains.' },
      { say: 'But a resting rate well above your usual for several mornings can mean poor sleep, illness or too much training. Ease off and watch it.' },
      {
        note: {
          prompt: 'Write your one change: what it is, the evidence in your log that called for it, and how you will know it worked.',
          example: 'Moved Thursday\'s walk to Saturday morning, because I missed it twice...',
        },
      },
      { pause: PAUSE },
      { say: 'Keep training to the plan, with your one change, until your retest day. Then we finish and show it.' },
    ],
    recap: [
      'Adherence = sessions done ÷ planned × 100. Under about 80%, change the plan to fit your life.',
      'Read RPE and soreness: well above plan means too much; easy every time means ready to progress.',
      'Change one thing at a time, for a reason in the log, and write it down with the date.',
      'Have someone read your plan against the checklist, and keep the retest date fixed.',
    ],
    words: [
      { term: 'adherence', means: 'how much of a planned program a person actually does' },
      { term: 'dose-response', means: 'how the body\'s response changes with the amount of training' },
      { term: 'peer review', means: 'having a colleague check your work before it is final' },
      { term: 'change log', means: 'a dated record of what was changed in a plan and why' },
    ],
    homework: {
      deed: 'Project step 3: review your log, change one thing, get a second reader',
      how: '1. Work out your adherence from your log, and note which sessions were missed. 2. Read your RPE and soreness against your plan. 3. Change one thing in the program for a reason the log shows, and write it in a dated change note. 4. Ask a classmate, coach or friend to read your program with the program checklist, and write down what they found. Keep training, and keep your retest date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin301-16',
    title: 'Project: retest, report and show your work',
    minutes: 14,
    goals: [
      'Retest fairly and report your results as a case report',
      'Name the project on a résumé and tell it in an interview',
      'Choose the next credential or class on your road',
    ],
    steps: [
      {
        say: 'The last lesson of the course. You retest, write your case report, and learn to show the work to the people who hire for it.',
        board: {
          title: 'KIN 301 · Lesson 16: Retest, report, show',
          lines: [
            'The fair retest',
            'The one-page case report',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Retest on your fixed date, by your protocol sheet, with the same pre-test rules. Then put old and new side by side and work out the percent change.' },
      {
        solve: {
          title: 'Percent change in push-ups',
          prompt: 'A student did 14 push-ups at baseline and 18 at the retest. What is the percent change? (One decimal place.)',
          answer: 28.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The change is 18 − 14 = 4.',
            'Divide by the starting value, 14, and multiply by 100.',
          ],
          solution: '18 − 14 = 4. 4 ÷ 14 = 0.2857 × 100 = 28.6%. Now do the same for each of your own tests.',
          after: '28.6. Work yours out for every test, including the ones that did not move.',
        },
      },
      {
        say: 'Then write the case report. In a clinic or a gym this is the document your supervisor reads. Keep it to a page or two.',
        board: {
          title: 'A case report',
          lines: [
            'Client: age, goal, screen result (here, you)',
            'Tests and results: baseline, retest, % change',
            'Program: FITT-VP, and the one change you made',
            'What worked, what did not, what you would do next',
          ],
        },
      },
      { say: 'Write it as a professional would: plain words, numbers with units, no exaggeration. A result that did not change is reported like any other.' },
      { say: 'Your health numbers are yours. Before you put the report in a portfolio, decide what to share. You may give percent changes instead of raw numbers.' },
      {
        check: {
          ask: 'Your walk test rose 4% and your push-ups 29%. Which sentence belongs in your case report?',
          replies: ['I transformed my fitness completely', 'Estimated VO₂max rose 4% and push-ups 29% over four weeks', 'My results were great'],
          right: 1,
          why: 'A case report gives the measure, the size of the change and the time it took, in plain numbers. Big words without numbers tell a reader nothing.',
        },
      },
      {
        say: 'Now name it on a résumé. A strong line says what you did, with what methods, and what came of it.',
        board: {
          title: 'On a résumé',
          lines: [
            'Conducted a fitness assessment (PAR-Q+, Rockport walk,',
            '  push-up test) and wrote a 4-week ACSM-based program;',
            '  retest showed a 29% gain in muscular endurance',
            'List it under Projects; keep the report in a portfolio',
          ],
        },
      },
      { say: 'In an interview, tell it as a story with the STAR shape: the situation, the task, the actions you took, and the result, with a number.' },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short interview answer (STAR) to "Tell me about a program you designed." 80 to 170 words in all.',
          starter: 'I made a workout.',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'Names a test you used', uses: 'PAR-Q|Rockport|push-up|walk test|waist|heart rate', flags: 'i' },
            { name: 'Names the program method', uses: 'FITT|ACSM|heart rate reserve|Karvonen', flags: 'i' },
            { name: 'Gives a result with a number', uses: '\\d+(\\.\\d+)?\\s*(%|percent)', flags: 'i' },
            { name: 'Says what you changed or learned', uses: 'changed|adjusted|learned', flags: 'i' },
          ],
          hints: [
            'Résumé: "Conducted ... and designed ...; retest showed ... %."',
            'Interview: the situation (a project), the task, what you did (screen, tests, FITT, one change from your log) and the result with a number.',
          ],
          solution: 'Résumé: Conducted a fitness assessment (PAR-Q+, Rockport walk, push-up test) and designed a 4-week ACSM-based program; retest showed a 29% gain in push-ups and a 4% rise in estimated VO2max.\n\nInterview: In my exercise testing course I ran a full project with myself as the client. My task was to assess, program, retest and report. I screened with the PAR-Q+, ran a Rockport walk and a push-up test, and wrote a FITT program with a target from heart rate reserve. My log showed I kept missing evening walks, so I adjusted them to mornings. At the retest my push-ups rose 29 percent and my walk test 4 percent, and I learned how much adherence decides results.',
          after: 'Methods, numbers and a lesson learned. That answer sounds like someone ready to work with clients.',
        },
      },
      {
        say: 'And what next? In the U.S., these are the common steps for people who do this work. Check each one\'s current rules on its own site.',
        board: {
          title: 'What to learn next',
          lines: [
            'CPR/AED: required by every certification; renew it',
            'ACSM-CPT or NSCA-CPT: personal training',
            'ACSM-EP: a bachelor\'s in exercise science or related field',
            'NSCA-CSCS: strength coaching; a bachelor\'s degree',
            'ACSM-CEP: clinical work; a degree and clinical hours',
          ],
        },
      },
      { say: 'Start with CPR and AED. The American Red Cross and the American Heart Association both teach it, often in an afternoon.' },
      { say: 'Then ask a trainer or exercise physiologist if you may shadow them for a day. Bring your case report. It shows you already speak their language.' },
      {
        check: {
          ask: 'Which credential is a first step every exercise certification asks for?',
          replies: ['A current CPR and AED certificate', 'A medical license', 'A nutrition degree'],
          right: 0,
          why: 'ACSM and NSCA certifications all require current CPR and AED training. It is quick to get, and it may save a life on any gym floor.',
        },
      },
      { say: 'In this school, KIN 302 takes you next into physical activity in health and disease. It builds straight on what you did here.' },
      {
        explain: {
          ask: 'In your own words: what is the most important thing your project taught you about testing and prescribing exercise?',
          look: ['screen', 'protocol', 'adherence', 'retest', 'honest'],
          model: 'Fair testing needs a protocol followed the same way each time, and a program only works if the person actually does it. My log showed adherence mattered as much as the plan itself.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this course learning to screen. You end it able to screen, test, prescribe, check and report. That is the work. Well done.' },
    ],
    recap: [
      'Retest on your fixed date by your protocol, and give every result with its percent change.',
      'A case report states the client, tests, results, program and what you would change, in plain numbers.',
      'On a résumé: what you did, the methods, a result with a number. In an interview: situation, task, actions, result.',
      'Next steps: CPR/AED first, then a certification such as ACSM-CPT, ACSM-EP or NSCA-CSCS, and KIN 302.',
    ],
    words: [
      { term: 'case report', means: 'a short written account of one client\'s assessment, program and results' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'portfolio', means: 'a collection of your work samples to show employers' },
      { term: 'certification', means: 'a credential from a professional body, earned by an exam and kept current' },
      { term: 'CPR/AED', means: 'training in chest compressions, rescue breathing and using a defibrillator' },
    ],
    homework: {
      deed: 'Project step 4: retest, write your case report and résumé line',
      how: '1. Retest on your fixed date, by your protocol sheet and pre-test rules. 2. Work out the percent change for every test. 3. Write a one- to two-page case report: client (you), screen, results, program, the change you made, what you would do next. 4. Write your résumé line and practice your STAR answer aloud once. 5. Look up a CPR/AED class near you and write down its date. Keep it all in your portfolio.',
      link: 'https://www.redcross.org/take-a-class/cpr',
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
  {
    ask: 'A client on intake ticks "no" to every PAR-Q+ question, then mentions she fainted last month while gardening. What should you do?',
    replies: ['Go ahead; the form was all no', 'Run a submaximal test to check her', 'Start her on light exercise only', 'Recommend medical clearance first: fainting is a symptom'],
    right: 3,
    why: 'A symptom counts whether it is written or said out loud. Fainting is on the list, so she sees a clinician before testing or training. Write down what she told you.',
  },
  {
    ask: 'During a treadmill test a client leans on the handrails as the grade rises. What does this do to the ACSM equation\'s estimate of her oxygen cost?',
    replies: ['It overestimates her real oxygen use', 'It underestimates her real oxygen use', 'It has no effect', 'It only changes her blood pressure'],
    right: 0,
    why: 'Holding the rails takes weight off her legs, so she uses less oxygen than the equation predicts. Ask her to let go and swing her arms, and repeat the stage.',
  },
  {
    ask: 'A client walks at 3.5 mph on a 10% grade. Using VO₂ = 0.1 × speed + 1.8 × speed × grade + 3.5 (1 mph = 26.8 m/min), about how many METs is that?',
    replies: ['About 3.5 METs', 'About 5.4 METs', 'About 8.5 METs', 'About 12 METs'],
    right: 2,
    why: 'Speed = 93.8 m/min. 9.38 + 16.88 + 3.5 = 29.8 mL/kg/min. Divided by 3.5, that is about 8.5 METs.',
  },
  {
    ask: 'A body fat estimate by skinfolds falls from 24% to 23% over six weeks, measured by a different tester. What is the best reading of it?',
    replies: ['She lost exactly 1% body fat', 'The change is within the method\'s error; check other measures', 'The calipers are broken', 'She gained muscle'],
    right: 1,
    why: 'Skinfolds carry about 3–4% error even done well, and a different tester adds more. A 1% change may be noise. Use the same tester and look at the tape and performance too.',
  },
  {
    ask: 'A client\'s left leg averages 2,000 N on the force plate and the right leg 1,700 N. Expressed over the stronger leg, what is the gap?',
    replies: ['17.6%', '300%', '85%', '15%'],
    right: 3,
    why: 'The gap is 300 N. 300 ÷ 2,000 = 0.15, or 15%. Dividing by the weaker leg gives 17.6%, which overstates it against the usual convention.',
  },
  {
    ask: 'A new gym member with a heart stent asks you for a meal plan to lower his cholesterol. What is within a trainer\'s scope?',
    replies: ['Write him a calorie-counted plan', 'Tell him to stop his statin', 'Share general healthy-eating guidelines and refer him to a registered dietitian', 'Tell him exercise alone will fix it'],
    right: 2,
    why: 'Planning a diet for a disease is a dietitian\'s work and licensed in many states. A trainer shares public guidelines and refers. Medicines are always the doctor\'s call.',
  },
  {
    ask: 'After a workplace screening day, a manager asks for one employee\'s blood pressure result. What should you give him?',
    replies: ['Group results only, with no names', 'The result, since the company paid', 'The result with the name blurred', 'All results in a spreadsheet'],
    right: 0,
    why: 'Each person\'s results are private. The employer gets only group numbers, with small groups hidden so no one can be picked out.',
  },
  {
    ask: 'A cardiac rehab patient on a beta-blocker has no exercise test yet. His resting heart rate is 70. Which starting intensity fits traditional guidance?',
    replies: ['85% of 220 minus age', 'RPE about 11–14, with an upper heart rate near 90–100 bpm', 'As hard as he can go for 20 minutes', 'Heart rate of 160 bpm'],
    right: 1,
    why: 'Without a test, programs often start at RPE 11–14 and a ceiling of resting + 20 to 30 bpm (here 90–100), below any symptom level. The beta-blocker makes age-based targets unreliable.',
  },
  {
    ask: 'A client\'s estimated VO₂max rose from 30.0 to 33.0 mL/kg/min. What is the percent change?',
    replies: ['3%', '9.1%', '33%', '10%'],
    right: 3,
    why: '(33.0 − 30.0) ÷ 30.0 × 100 = 10%. Dividing by the new value gives 9.1%, a common mistake: percent change always starts from the first value.',
  },
  {
    ask: 'Your log shows you did 6 of 12 planned sessions, and every missed one was an evening. What is the best single change?',
    replies: ['Add more evening sessions to catch up', 'Double the length of the morning sessions', 'Move or shorten the evening sessions to fit your life', 'Change every part of the plan at once'],
    right: 2,
    why: 'Adherence of 50% with a clear pattern says the evening slot does not fit. Change that one thing, keep the rest, and see whether adherence rises.',
  },
];
