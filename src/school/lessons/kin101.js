// KIN 101 — Intro to Kinesiology. Professor Ingrid Haugstad, the Performance Lab
// (the Fieldhouse, Laurelcrest). What the science of movement is and who uses
// it, how much activity the body needs, measuring heart, lungs and strength,
// and the careers and credentials that grow from it. Its stations: 0 the
// demonstration table, 1 the running frame (Dana), 2 the force plates (Kofi).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin101-1',
    title: 'What kinesiology is and who uses it',
    minutes: 11,
    goals: [
      'Say what kinesiology studies in one sentence',
      'Name the main subfields and the question each one asks',
      'Match a real movement problem to the subfield that works on it',
    ],
    steps: [
      {
        say: "Welcome to the Performance Lab. I'm Professor Haugstad. Every number you see in here is a story about someone's effort.",
        board: {
          title: 'KIN 101 · Lesson 1: What kinesiology is',
          lines: [
            'Kinesiology: the science of human movement',
            'Its subfields ask different questions of the same body',
            'Today: the map of the field',
            'Then: who hires people who know it',
          ],
        },
      },
      { say: 'I tested distance runners for fifteen years. Same runner, same track, and a dozen different people with a dozen different questions.' },
      {
        say: 'The word comes from the Greek for movement. Kinesiology studies how people move, what that does to the body, and how to help people move better.',
        board: {
          title: 'Kinesiology',
          lines: [
            'kinesis = movement (Greek)',
            'Studies how people move and why',
            'Covers sport, exercise, work, rehab and everyday life',
            'A science: measure, compare, test an idea',
          ],
        },
      },
      { say: "It is not just fitness. A therapist helping a stroke patient walk, and an engineer fitting a chair to a desk worker, are doing kinesiology too." },
      {
        say: 'Picture one athlete making one jump. Each subfield looks at the jump in its own way. Here are the main ones.',
        board: {
          title: 'The main subfields',
          lines: [
            'Exercise physiology: how the body responds and adapts',
            'Biomechanics: the forces and motion of the body',
            'Motor learning & control: how skills are learned',
            'Sport & exercise psychology: the mind in movement',
            'Athletic training & sports medicine: injury and care',
          ],
        },
      },
      { say: 'Two more you will meet: physical education, which teaches movement to others, and sport management, the business of teams and facilities.' },
      {
        check: {
          ask: "A researcher films a pitcher and calculates how much force his shoulder takes on every throw. Which subfield is that?",
          replies: ['Exercise physiology', 'Biomechanics', 'Sport psychology', 'Sport management'],
          right: 1,
          why: 'Forces and the motion of the body are biomechanics. A physiologist would measure his oxygen use or heart rate instead.',
        },
      },
      { say: 'Naming the subfield tells you which tools to pick up: a force plate, a heart monitor, a stopwatch or a survey. Come see them used.' },
      {
        lab: {
          title: 'One jump, four questions',
          at: 0,
          intro: 'Come over to the demonstration table. Dana will do one vertical jump, and four of us will each ask a different question about it.',
          steps: [
            {
              do: 'Watch Dana jump once',
              see: 'Dana drops into a crouch, swings her arms and leaps. She lands softly on the balls of her feet and is back standing in a second.',
            },
            {
              do: 'Read the physiologist’s note',
              see: 'It reads: "How much energy did that take, and which fuel supplied it? I would measure her breathing and heartbeat."',
            },
            {
              do: 'Read the biomechanist’s note',
              see: 'It reads: "How hard did she push on the floor, and how did her hips, knees and ankles bend? I would use a force plate and slow video."',
            },
            {
              do: 'Read the motor learning note',
              see: 'It reads: "How did she learn to land so quietly? Would a hundred more jumps improve her, and what kind of practice works best?"',
            },
            {
              do: 'Match a new question',
              ask: 'Which question would a sport psychologist ask about Dana’s jump?',
              replies: [
                'How many newtons went into the floor?',
                'Did nerves before the jump change how she moved?',
                'How many calories did it burn?',
              ],
              right: 1,
              why: 'Nerves, confidence and focus are the mind side of movement. Force is biomechanics. Calories are exercise physiology.',
            },
          ],
          record: 'In your own words: what would each of the four people learn about Dana that the others would miss?',
          after: 'One movement, many questions. Good kinesiologists know which question they are asking.',
        },
      },
      { say: 'The fields overlap all the time. A strength coach uses physiology to plan the week and biomechanics to fix a squat in the same hour.' },
      {
        say: 'Now, who uses all this? More people than you would guess.',
        board: {
          title: 'Who uses kinesiology',
          lines: [
            'Coaches and strength & conditioning staff',
            'Personal trainers and fitness directors',
            'Physical therapists, athletic trainers, physicians',
            'Physical education teachers and school coaches',
            'Researchers, shoe and gear designers, ergonomists',
          ],
        },
      },
      { say: 'Real kinesiology runs on evidence. When someone says a trick makes you faster, ask: measured how, in whom, and compared with what?' },
      { say: 'Hospitals run cardiac rehab with it. Companies use it to design safer warehouse jobs. A coach in the next town uses it Saturday morning.' },
      {
        check: {
          ask: 'A company wants to reduce back injuries among its warehouse workers by redesigning how they lift. Who might help?',
          replies: ['A kinesiologist who studies lifting mechanics', 'Only a physician', 'Only a personal trainer'],
          right: 0,
          why: 'Studying how people lift, and redesigning the job around the body, is kinesiology applied to work. A clinician or trainer may help too, but the question is about movement.',
        },
      },
      {
        note: {
          prompt: 'Pick a movement from your own week (a jump shot, carrying groceries). Write one question that two different subfields would ask about it.',
          example: 'Walking up the hill to class: physiology asks how hard my heart works; biomechanics asks how much my knee is loaded on each step.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we ask a practical question: how much activity does a body need? There are real numbers, and you will learn them.' },
    ],
    recap: [
      'Kinesiology is the science of human movement, in sport, exercise, work, rehab and daily life.',
      'Main subfields: exercise physiology, biomechanics, motor learning, sport psychology, athletic training and sports medicine.',
      'The same movement raises different questions in each subfield, and the fields often work together.',
      'Kinesiology leads to coaching, training, therapy, teaching, research and design jobs.',
    ],
    words: [
      { term: 'kinesiology', means: 'the science of human movement' },
      { term: 'exercise physiology', means: 'the study of how the body responds and adapts to exercise' },
      { term: 'biomechanics', means: 'the study of the forces and motion of the body' },
      { term: 'motor learning', means: 'the study of how people learn and improve movement skills' },
      { term: 'sport psychology', means: 'the study of how thoughts and feelings affect movement and performance' },
      { term: 'athletic training', means: 'the health care profession that prevents, treats and rehabilitates injuries' },
    ],
    homework: {
      deed: 'Interview someone who works with movement for a living',
      how: 'Pick a coach, trainer, PE teacher, physical therapist or athletic trainer you know, or one at your school. Ask for ten minutes. Ask three things: what a normal day looks like, which part of the science they use most, and what they wish they had learned sooner. Write down their answers and which subfield each one belongs to.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin101-2',
    title: 'How much activity the body needs',
    minutes: 12,
    goals: [
      'State the U.S. physical activity guidelines for adults and for children',
      'Tell moderate from vigorous activity with the talk test',
      'Add up a week of activity and say whether it meets the guideline',
    ],
    steps: [
      {
        say: 'Today: how much movement is enough? The U.S. government publishes an answer, built from decades of studies. Copy the adult numbers.',
        board: {
          title: 'KIN 101 · Lesson 2: How much is enough',
          lines: [
            'Physical Activity Guidelines for Americans (2nd ed., 2018)',
            'Adults: 150–300 min a week, moderate, or',
            '75–150 min a week, vigorous, or a mix',
            'Plus muscle strengthening 2 or more days a week',
          ],
        },
      },
      { say: 'Those studies link regular activity to lower risk of heart disease, type 2 diabetes, falls and depression, and to better sleep and thinking.' },
      { say: "So what counts as moderate? Intensity is how hard you work, and there are two simple ways to judge it. The first needs no equipment at all." },
      {
        say: 'The talk test. It is crude, and it works well in real life. A scale called METs gives the same idea in numbers.',
        board: {
          title: 'Intensity',
          lines: [
            'Moderate: you can talk, but not sing (3 to under 6 METs)',
            'Vigorous: a few words, then you need a breath (6+ METs)',
            '1 MET = energy at rest, sitting quietly',
            'Brisk walk ≈ moderate · running ≈ vigorous',
          ],
        },
      },
      { say: 'Why count vigorous minutes double? Studies find about the same health benefit from half as many hard minutes.' },
      { say: 'A MET is a multiple of your resting energy use. Something at 4 METs costs about four times what sitting does.' },
      { say: 'Vigorous minutes count double, so 75 vigorous minutes equals 150 moderate ones. Any bout counts; the old ten-minute minimum is gone.' },
      {
        lab: {
          title: 'The talk test on the running frame',
          at: 1,
          intro: "Come over to the running frame. Dana will go from a walk to a jog, and we will listen to her breathe and talk.",
          steps: [
            {
              do: 'Start a brisk walk',
              see: 'The belt runs at 3.5 mph. Dana swings her arms and chats in full sentences about her weekend. Her breathing is a little deeper than at rest.',
            },
            {
              do: 'Ask her to sing',
              see: 'She starts a song and runs out of air by the second line. She can talk easily, but singing is a stretch.',
            },
            {
              do: 'Name her intensity',
              ask: 'Dana can talk but cannot sing. Which intensity is that?',
              replies: ['Light', 'Moderate', 'Vigorous'],
              right: 1,
              why: 'Talking but not singing is the moderate zone. Light activity lets you sing; vigorous activity leaves you able to say only a few words.',
            },
            {
              do: 'Speed the belt up to a jog',
              see: 'At 6 mph her stride changes and her breathing gets loud. She answers your question in three words and then has to take a breath.',
            },
            {
              do: 'Name her intensity again',
              ask: 'Now Dana says only a few words before she needs a breath. Which intensity is that?',
              replies: ['Vigorous', 'Moderate', 'Light'],
              right: 0,
              why: 'A few words per breath is vigorous. The jog is also above 6 METs, which is the same line in numbers.',
            },
          ],
          record: 'In your own words: how could you use the talk test on a walk or a run, with no gadgets?',
          after: 'You can run this test anywhere. Use it on yourself this week.',
        },
      },
      {
        say: 'Strength counts too. Adults need muscle-strengthening work on two or more days a week, covering all the major muscle groups.',
        board: {
          title: 'Muscle strengthening',
          lines: [
            '2+ days a week, all major muscle groups',
            'Weights, bands, push-ups, squats, hill climbs',
            'Work until another rep is hard to do',
            'It does not need a gym membership',
          ],
        },
      },
      {
        check: {
          ask: 'An adult jogs hard for 30 minutes on three days a week and does no other exercise. Does this meet the aerobic guideline?',
          replies: ['No, it takes 150 vigorous minutes', 'Yes, 90 vigorous minutes is in the 75–150 range', 'No, jogging does not count as exercise'],
          right: 1,
          why: 'Vigorous activity needs 75–150 minutes a week, and 3 × 30 = 90. The guideline also asks for strength work two days a week, which this plan lacks.',
        },
      },
      {
        say: 'Children need more. Kids and teens ages 6 to 17 should get an hour a day, and it should include bones and muscles, not only running around.',
        board: {
          title: 'Children and teens, ages 6–17',
          lines: [
            '60 minutes or more every day, moderate to vigorous',
            'Mostly aerobic: running, biking, swimming, games',
            'Vigorous on at least 3 days a week',
            'Muscle- and bone-strengthening on at least 3 days',
          ],
        },
      },
      { say: 'Ages 3 to 5: be active throughout the day. Adults 65 and over: the adult amounts, plus balance work, because falls are the big danger.' },
      { say: 'Sitting is its own risk. The guidelines say to move more and sit less. Even short walks that break up long sitting help.' },
      { say: 'Pregnant adults are advised about 150 moderate minutes a week. Anyone with a health condition should ask their clinician about the plan.' },
      {
        solve: {
          title: 'Does this week count?',
          prompt: 'Maya walks briskly for 60 minutes in total this week (moderate) and runs hard for 40 minutes on each of 2 days (vigorous). Count a vigorous minute as 2 moderate minutes. How many moderate-equivalent minutes did she do?',
          answer: 220,
          unit: 'minutes',
          hints: [
            'First add her vigorous time: 2 days × 40 minutes.',
            '80 vigorous minutes count double, so 160. Now add her 60 moderate minutes.',
          ],
          solution: 'Vigorous: 2 × 40 = 80 minutes, which count as 160 moderate-equivalent minutes. Add the walk: 160 + 60 = 220. That is inside the 150–300 range, so Maya meets the aerobic guideline.',
          after: 'Over 150, so she is covered. Over 300 would bring still more benefit.',
        },
      },
      {
        check: {
          ask: 'A 10-year-old plays soccer and tag for an hour most days and never does any strength or jumping work. What is missing?',
          replies: ['Nothing, 60 minutes a day is the whole rule', 'Muscle and bone strengthening on at least 3 days', 'More than 3 hours a day'],
          right: 1,
          why: 'The guideline for ages 6–17 has three parts: 60 minutes daily, vigorous on 3 days and muscle and bone strengthening on 3 days. Jumping and climbing count for bones.',
        },
      },
      {
        explain: {
          ask: 'A friend says they cannot find 150 minutes a week. In your own words, what would you tell them?',
          look: ['short', 'bouts', 'any', 'brisk', 'vigorous', 'some'],
          model: 'It does not need to be one long block. Any bout counts, so ten minutes of brisk walking a few times a day adds up. Vigorous minutes count double. And some activity is always better than none.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'U.S. adults: 150–300 minutes of moderate activity a week, or 75–150 vigorous, or a mix, and muscle strengthening 2 or more days.',
      'Moderate means you can talk but not sing. Vigorous means a few words, then a breath. Vigorous minutes count double.',
      'Children 6–17 need 60 minutes a day, with vigorous work and muscle and bone work on at least 3 days a week.',
      'Older adults add balance work. Any bout counts, and some activity beats none.',
    ],
    words: [
      { term: 'moderate intensity', means: 'effort at which you can talk but not sing; 3 to under 6 METs' },
      { term: 'vigorous intensity', means: 'effort at which you can say only a few words per breath; 6 or more METs' },
      { term: 'MET', means: 'a multiple of the energy you use at rest; 1 MET is sitting quietly' },
      { term: 'aerobic activity', means: 'activity that raises heart rate and breathing for a sustained time' },
      { term: 'muscle strengthening', means: 'work that makes muscles act against resistance, on 2 or more days a week for adults' },
      { term: 'sedentary', means: 'sitting or lying with very little movement' },
    ],
    homework: {
      deed: 'Log one week of your activity and compare it to the guideline',
      how: 'For seven days, write down every bout of walking, sports, biking or lifting: minutes and talk-test level. At the end, count moderate minutes, double the vigorous minutes, and add them. Compare to 150. Then note how many days included muscle strengthening. Write one change you will make next week.',
      link: 'https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin101-3',
    title: 'Measuring fitness: heart, lungs and strength',
    minutes: 13,
    goals: [
      'Take a resting heart rate and read a blood pressure',
      'Name the five parts of health-related fitness and a test for each',
      'Estimate maximal heart rate and aerobic fitness from simple numbers',
    ],
    steps: [
      {
        say: "Fitness is not one number. In this lab we measure it in parts, with simple tests you can do yourself. Let's start with the heart.",
        board: {
          title: 'KIN 101 · Lesson 3: Measuring fitness',
          lines: [
            'Five parts of health-related fitness',
            'Resting heart rate and blood pressure',
            'A field test for aerobic fitness',
            'Strength and flexibility tests',
          ],
        },
      },
      { say: 'A safety note. Before hard testing, anyone with chest pain, dizziness or a heart condition should see a clinician. Stop any test that feels wrong.' },
      {
        say: 'Health-related fitness has five parts. Each has its own test, and a person can be strong in one and weak in another.',
        board: {
          title: 'Five parts of fitness',
          lines: [
            'Cardiorespiratory endurance: heart and lungs over time',
            'Muscular strength: the most force you can produce',
            'Muscular endurance: repeating a force',
            'Flexibility: range of motion at a joint',
            'Body composition: fat vs lean mass',
          ],
        },
      },
      {
        say: 'Your resting heart rate is the beat when you are calm and still. Most healthy adults sit between 60 and 100 beats per minute.',
        board: {
          title: 'Resting heart rate',
          lines: [
            'Sit quietly 5 minutes first',
            'Two fingers on the thumb side of the wrist (radial pulse)',
            'Count 30 seconds × 2, or a full 60 seconds',
            'Typical adult: 60–100 beats per minute (bpm)',
            'Well-trained people often sit lower, even in the 40s–50s',
          ],
        },
      },
      { say: 'Your resting rate shifts with sleep, stress, caffeine, illness and heat. Watch the trend over several days, not one reading.' },
      {
        say: 'Blood pressure is two numbers: the top (systolic) is the pressure as the heart beats, the bottom (diastolic) is between beats.',
        board: {
          title: 'Blood pressure, adults (U.S. 2017 categories)',
          lines: [
            'Normal: under 120 and under 80',
            'Elevated: 120–129 and under 80',
            'Stage 1 high: 130–139 or 80–89',
            'Stage 2 high: 140+ or 90+',
            'Above 180 and/or 120: urgent medical care',
          ],
        },
      },
      { say: 'Blood pressure is read with the cuff snug on the bare upper arm, at heart level, seated and still. A cuff that is too small reads falsely high.' },
      {
        lab: {
          title: 'Resting heart rate and blood pressure',
          at: 0,
          intro: 'Come to the demonstration table. We will take a pulse and a blood pressure the way a clinic does, in the right order.',
          steps: [
            {
              do: 'Sit quietly for five minutes',
              see: 'You sit with feet flat and your back supported. No talking, no phone. Coffee, a run or a fright would all make the numbers read high.',
            },
            {
              do: 'Find the radial pulse',
              see: 'Two fingers, never the thumb, rest in the groove on the thumb side of the wrist. You feel a steady tap, tap, tap.',
            },
            {
              do: 'Count for 30 seconds',
              ask: 'You count 34 beats in 30 seconds. What is the resting heart rate?',
              replies: ['17 bpm', '34 bpm', '68 bpm', '136 bpm'],
              right: 2,
              why: 'Thirty seconds is half a minute, so double it: 34 × 2 = 68 bpm. That sits in the typical 60–100 range.',
            },
            {
              do: 'Wrap the cuff and read the monitor',
              see: 'The cuff inflates, then slowly lets go. The display reads 128 over 78 millimeters of mercury (mmHg).',
            },
            {
              do: 'Classify the reading',
              ask: 'By the 2017 U.S. adult categories, what is 128/78?',
              replies: ['Normal', 'Elevated', 'Stage 1 high blood pressure', 'Stage 2 high blood pressure'],
              right: 1,
              why: 'The top number is 120–129 and the bottom is under 80, which is "elevated." One reading is not a diagnosis; clinicians average readings taken on different days.',
            },
          ],
          record: 'In your own words: why do the five minutes of quiet sitting matter before you measure anything?',
          after: 'Resting numbers only mean something when you measure them the same careful way each time.',
        },
      },
      { say: 'Maximal heart rate is the fastest your heart can beat. A quick estimate is 220 minus your age. A 20-year-old gets about 200, give or take 10 or more.' },
      { say: 'The CDC calls 64–76% of that moderate effort and 77–93% vigorous. For the 20-year-old, moderate is about 128 to 152 beats a minute.' },
      {
        check: {
          ask: 'What is the estimated maximal heart rate of a 30-year-old, using 220 minus age?',
          replies: ['150 bpm', '190 bpm', '220 bpm', '30 bpm'],
          right: 1,
          why: '220 − 30 = 190 bpm. It is only an estimate: two 30-year-olds can differ by 20 beats either way.',
        },
      },
      {
        say: 'To estimate aerobic fitness, the classic field test is the 12-minute run. You cover as much distance as you can, and farther means fitter.',
        board: {
          title: 'The 12-minute run test (Cooper)',
          lines: [
            'Run or walk as far as you can in 12 minutes',
            'Estimated VO₂max = (distance in m − 504.9) ÷ 44.73',
            'Answer in mL of oxygen per kg of body weight per minute',
            'VO₂max: your top rate of oxygen use',
          ],
        },
      },
      {
        lab: {
          title: 'A 12-minute test on the running frame',
          at: 1,
          intro: 'Over at the running frame, Dana is about to do a 12-minute distance test. The belt keeps count of how far she goes.',
          steps: [
            {
              do: 'Start the 12-minute clock',
              see: 'Dana starts easy and settles into a pace she can hold. Her breathing is deep and steady, and she keeps her eyes on the display.',
            },
            {
              do: 'Watch the last two minutes',
              see: 'Her stride shortens a little and her breathing turns loud. With 30 seconds left she lifts the pace again and finishes hard.',
            },
            {
              do: 'Read the belt’s distance counter',
              see: 'The counter reads 2,400 meters. Keep that number. You will turn it into an estimate on paper.',
            },
            {
              do: 'Pick what the test measures',
              ask: 'Which part of fitness does this 12-minute test mostly measure?',
              replies: ['Flexibility', 'Muscular strength', 'Cardiorespiratory endurance', 'Body composition'],
              right: 2,
              why: 'Holding a hard pace for 12 minutes depends mostly on how well your heart, lungs and muscles deliver and use oxygen.',
            },
          ],
          record: 'In your own words: what would make a 12-minute test an unfair measure of one person from one day to the next?',
          after: 'Field tests are rough, but they cost nothing and repeat well. That is why coaches use them.',
        },
      },
      {
        solve: {
          title: 'Dana’s estimated VO₂max',
          prompt: 'Dana covered 2,400 m in 12 minutes. Using `VO₂max = (distance − 504.9) ÷ 44.73`, with distance in meters, what is her estimated VO₂max in mL/kg/min?',
          answer: 42.4,
          tolerance: 0.3,
          unit: 'mL/kg/min',
          hints: [
            'Subtract first: 2,400 − 504.9.',
            '2,400 − 504.9 = 1,895.1. Now divide by 44.73.',
          ],
          solution: '2,400 − 504.9 = 1,895.1. Then 1,895.1 ÷ 44.73 = 42.4 mL/kg/min. A field estimate like this is usually within a few units of a lab measure.',
          after: 'About 42. A mask in the lab would give a sharper number, but you can run this test on any track.',
        },
      },
      { say: 'A 42 is a decent number. Untrained young adults are often in the 30s or low 40s, and elite endurance athletes reach the 70s and 80s.' },
      {
        say: 'Strength and flexibility have simple tests too. Strength is often the most weight you can lift once (a one-rep max), tested with a coach.',
        board: {
          title: 'Strength and flexibility tests',
          lines: [
            'Muscular endurance: most push-ups in a row',
            'Muscular strength: one-rep max, or hand grip squeeze',
            'Power (skill-related): jump height on a force plate',
            'Flexibility: sit-and-reach',
            'Compare to norms for your age and sex',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a jump on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi will jump on them, and the plates will draw the force of his push into the floor.',
          steps: [
            {
              do: 'Have Kofi stand still on the plates',
              see: 'The line runs flat at about 800 newtons. That is his body weight, pressing on the floor. It is the baseline for everything else.',
            },
            {
              do: 'Have him jump as high as he can',
              see: 'The line dips, then climbs sharply to a peak over 1,800 newtons as he pushes off. In the air the line falls to zero.',
            },
            {
              do: 'Read the air time',
              ask: 'While Kofi is in the air, what does the plate read?',
              replies: ['His body weight, about 800 N', 'Zero, since nothing is pressing on it', 'More than 1,800 N'],
              right: 1,
              why: 'With his feet off the plate, nothing pushes on it, so it reads zero. The length of that gap in time shows how high he jumped.',
            },
            {
              do: 'Compare his two legs',
              see: 'On the two separate plates, the left reads a little higher than the right. Kofi says the right ankle was sprained a year ago.',
            },
          ],
          record: 'In your own words: why is a number like peak force more informative than just "he jumped high"?',
          after: 'Force plates turn a movement into a record you can compare from week to week.',
        },
      },
      { say: 'Whatever the test, repeat it the same way each time: same warm-up, same surface, same time of day. Only then do changes mean something.' },
      {
        check: {
          ask: 'A person wants a quick, free test of upper-body muscular endurance at home. Which fits best?',
          replies: ['Sit-and-reach', 'Most push-ups in a row, with good form', 'Resting pulse count'],
          right: 1,
          why: 'Repeating a force until you cannot continue is muscular endurance, and push-ups test the upper body. Sit-and-reach measures flexibility, and pulse count is a resting heart rate.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is one fitness test never enough to say how fit someone is?',
          look: ['five', 'parts', 'strength', 'endurance', 'flexibility'],
          model: 'Fitness has several parts: heart and lungs, strength, muscular endurance, flexibility and body makeup. A person can score well on one and poorly on another, so a good picture needs more than one test.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Health-related fitness has five parts: cardiorespiratory endurance, muscular strength, muscular endurance, flexibility and body composition.',
      'Take resting heart rate after five quiet minutes. Typical adults run 60–100 bpm. Blood pressure runs from normal (under 120/80) to stage 2 (140/90+).',
      'Estimated max heart rate is 220 − age, and it can be off by 10 beats or more.',
      'Field tests like the 12-minute run estimate fitness cheaply, and a force plate reads force in newtons.',
    ],
    words: [
      { term: 'resting heart rate', means: 'beats per minute when you are calm and still' },
      { term: 'systolic', means: 'the top blood pressure number: pressure as the heart beats' },
      { term: 'diastolic', means: 'the bottom blood pressure number: pressure between beats' },
      { term: 'VO₂max', means: 'the highest rate at which your body can use oxygen' },
      { term: 'muscular endurance', means: 'the ability to repeat a muscle force many times' },
      { term: 'flexibility', means: 'the range of motion available at a joint' },
      { term: 'newton', means: 'the unit of force; a 1 kg mass weighs about 9.8 newtons' },
    ],
    homework: {
      deed: 'Take your own resting pulse and run a 12-minute test',
      how: 'Part one: sit for five minutes and take your pulse for 30 seconds, then double it. Do it on three mornings and write the numbers. Part two: on a track or a measured route, walk or run as far as you can in 12 minutes. Use a phone app for the distance. Work out your estimated VO₂max with the Cooper formula. If you have a heart or health condition, ask a clinician before testing hard.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin101-4',
    title: 'Careers, credentials and your road',
    minutes: 12,
    goals: [
      'Name six careers that grow from kinesiology and what each one does',
      'Tell a degree, a certification and a license apart',
      'Write a first-step plan for the path you are leaning toward',
    ],
    steps: [
      {
        say: 'Last lesson of the course. You know the science and the measurements. Now: where could it take you, and what does each road ask?',
        board: {
          title: 'KIN 101 · Lesson 4: Careers and credentials',
          lines: [
            'Fitness and performance paths',
            'Health care paths',
            'Teaching, coaching and business paths',
            'Degree vs certification vs license',
          ],
        },
      },
      { say: 'I chose research. Dana wants clinical work. Kofi is headed for coaching. There is no single right road, only roads with different steps.' },
      {
        say: 'First, fitness and performance. These jobs work with healthy people who want to get better, and many start with a certification.',
        board: {
          title: 'Fitness and performance',
          lines: [
            'Personal trainer: programs for clients; certification',
            'Strength & conditioning coach: teams; bachelor’s + CSCS',
            'Clinical exercise physiologist: heart and lung patients',
            'Group fitness instructor, wellness coordinator',
          ],
        },
      },
      { say: 'Personal trainer certifications, such as those from ACSM, NSCA, NASM or ACE, usually need you to be 18, hold CPR and AED training and pass an exam.' },
      { say: 'Look for a certifying body accredited by NCCA. A strength and conditioning coach in college sport also needs a bachelor’s degree to sit for the CSCS.' },
      {
        say: 'Second, health care. These roles treat injury and illness, so a government license protects patients, and the training is longer.',
        board: {
          title: 'Health care paths',
          lines: [
            'Athletic trainer: master’s degree + BOC exam + state license',
            'Physical therapist: bachelor’s + 3-year DPT + license',
            'Sports medicine physician: medical school + residency',
            'Occupational therapist: graduate degree + license',
          ],
        },
      },
      { say: 'Ask about cost and time at every step. A certification costs hundreds of dollars, a graduate degree far more. Plan with real numbers.' },
      {
        say: 'Pre-PT students often major in kinesiology, then take prerequisites such as biology, chemistry and physics. Each school sets its own requirements.',
      },
      {
        check: {
          ask: 'Which of these jobs generally requires a government license, not just a certification?',
          replies: ['Personal trainer', 'Group fitness instructor', 'Physical therapist', 'Strength coach'],
          right: 2,
          why: 'Physical therapists must pass the national exam and hold a state license. The other three are usually certified by private professional bodies, which employers may require.',
        },
      },
      {
        say: 'Third, teaching, coaching and business. Rules differ by state and level, so you check yours.',
        board: {
          title: 'Teaching, coaching and business',
          lines: [
            'PE teacher: bachelor’s + state teaching license',
            'School or club coach: varies by state and league',
            'Sport management: facilities, teams, events',
            'Sports analytics: data on performance',
            'Research and gear design: graduate degree usual',
          ],
        },
      },
      {
        say: 'Three words people mix up. Keep them straight and you will not be misled by a job ad or a sales pitch.',
        board: {
          title: 'Three words',
          lines: [
            'Degree: awarded by a college after a program of study',
            'Certification: an exam passed, given by a private body',
            'License: legal permission from a state to practice',
          ],
        },
      },
      {
        check: {
          ask: 'A gym says a trainer is "state certified." You want to know what that really tells you. What is the smart move?',
          replies: [
            'Nothing is needed; the word is regulated everywhere',
            'Ask which organization certified them, and whether it is NCCA accredited',
            'Ask only for their age',
          ],
          right: 1,
          why: 'In most states, personal training is not licensed, so a certificate is only as good as the group behind it. NCCA accreditation is a common quality sign.',
        },
      },
      {
        say: 'Whichever road, three steps help: talk to someone who does the job, get hands-on hours, and take the right classes early.',
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a certification and a license?',
          look: ['exam', 'state', 'legal', 'private', 'law', 'practice'],
          model: 'A certification is an exam from a professional organization, and you can usually work without one if an employer agrees. A license is legal permission from the state, and it is illegal to practice without it.',
        },
      },
      {
        code: {
          title: 'Your first-step plan',
          kind: 'write',
          prompt: 'Write five to seven sentences: the career you lean toward, the degree or credential it asks for, one step you can take this semester, and one question you will ask a person who does the job. Put the question in a sentence that ends in a question mark.',
          starter: '',
          tests: [
            { name: 'Five to seven sentences', sentences: [5, 7] },
            { name: 'At least 60 words', words: [60, null] },
            { name: 'Names a degree, certification or license', uses: 'degree|certif|licens|credential', flags: 'i' },
            { name: 'Gives a time: this semester, week or month', uses: 'semester|week|month|summer|fall|spring', flags: 'i' },
            { name: 'Includes a question', uses: '\\?' },
          ],
          hints: [
            'Start with the career and why it appeals to you.',
            'Next, name the degree or credential the job asks for. Then give one action with a time, like "this month I will..."',
            'End with a question for a professional: "What do you wish you had studied earlier?"',
          ],
          solution: 'I lean toward strength and conditioning coaching because I like turning data into a plan. The usual road is a bachelor’s degree in kinesiology and then the CSCS certification. This semester I will email the coach at my school about shadowing a practice. I will also take the biomechanics class next term. Before I commit, I want to ask her something specific. What do you wish you had learned before you started coaching?',
          review: 'Look for a specific career, the right type of credential (degree, certification or license), a concrete step with a time, and one honest question for a professional.',
          after: 'A plan is a start. Show it to an advisor this month and revise it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Intro to Kinesiology. You can name the field, measure a body, and read the guidelines. The upper classes teach you to explain why.' },
    ],
    recap: [
      'Fitness paths often rest on certifications; health care paths ask for graduate degrees and a state license.',
      'Athletic trainers need a master’s degree and the BOC exam. Physical therapists earn a DPT after a bachelor’s degree.',
      'A degree is awarded by a college, a certification is an exam from a private body, and a license is legal permission from a state.',
      'Rules for teaching and coaching differ by state: check yours, and talk to people who do the work.',
    ],
    words: [
      { term: 'certification', means: 'a credential earned by passing an exam from a professional organization' },
      { term: 'license', means: 'legal permission from a state to practice a profession' },
      { term: 'degree', means: 'an award from a college after a program of study' },
      { term: 'NCCA', means: 'the accrediting body that reviews many fitness certifications' },
      { term: 'athletic trainer', means: 'a licensed health care professional who prevents and treats injuries in active people' },
      { term: 'DPT', means: 'Doctor of Physical Therapy, the degree needed to become a physical therapist' },
    ],
    homework: {
      deed: 'Map the steps for one career and book a conversation',
      how: 'Choose one career from today. Find its credential requirements on the website of the certifying body or your state board. List each step in order, with the cost and time. Then email or ask one person who does the job for ten minutes to talk. Write down the date you asked.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin101-5',
    title: 'Logging pulse and pressure like a pro',
    minutes: 11,
    goals: [
      'Take resting readings the same careful way every time',
      'Average several readings and classify the result',
      'Spot a bad reading in a log and say what likely caused it',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you took a pulse once. Today you learn to do it well, again and again, so the numbers can be trusted.',
        board: {
          title: 'KIN 101 · Lesson 5: Logging like a pro',
          lines: [
            'One reading is a snapshot; a log is a trend',
            'Same time, same posture, same method',
            'Average, then classify',
            'Find the readings you should not trust',
          ],
        },
      },
      { say: 'A clinic never decides anything from one number. Pulse and pressure bounce around with sleep, coffee, stress and a fast walk up the stairs.' },
      {
        say: 'So you fix everything you can. Copy this routine for resting pulse. The point is that Monday and Friday are measured the same way.',
        board: {
          title: 'Resting pulse routine',
          lines: [
            'Same time each day, such as right after you wake',
            'Before coffee, food or exercise',
            'Sit or lie still for 5 minutes first',
            'Count 30 seconds and double, or count a full minute',
            'Write the number down at once',
          ],
        },
      },
      { say: 'Blood pressure has its own routine. Most of the errors people make come from skipping a step, not from a broken cuff.' },
      { say: 'Cuff size matters. A cuff that is too small reads falsely high. Measure around your upper arm and check the size chart on the box.' },
      {
        say: 'This is the home routine health groups teach. Use an upper-arm monitor, not a wrist one, and a cuff that fits your arm.',
        board: {
          title: 'Blood pressure routine',
          lines: [
            'No caffeine, exercise or smoking for 30 minutes before',
            'Sit 5 minutes, back supported, feet flat, legs uncrossed',
            'Arm resting on a table at heart level, cuff on bare skin',
            'No talking during the reading',
            'Take 2 readings, a minute apart, and write both',
          ],
        },
      },
      { say: 'Why two readings? The first is often a little high from tension. Clinicians average readings from two or more days before they label anything.' },
      {
        say: 'Here is the math, and it is just averaging. Three morning readings are 126/78, 122/76 and 130/80. Average the tops, then the bottoms.',
        board: {
          title: 'Average, then classify',
          lines: [
            'Tops: (126 + 122 + 130) ÷ 3 = 126',
            'Bottoms: (78 + 76 + 80) ÷ 3 = 78',
            'Average 126/78 → top is 120–129, bottom is under 80',
            'That is "elevated" by the 2017 U.S. adult categories',
          ],
        },
      },
      { say: 'Notice that the label comes from the average, never from your best or your worst day. A fair label needs fair data.' },
      {
        check: {
          ask: 'You take blood pressure right after climbing three flights of stairs and get 148/92. What is the best next step?',
          replies: ['Rest and sit quietly 5 minutes, then measure again', 'Decide that you have stage 2 high blood pressure', 'Ignore it, since blood pressure never matters'],
          right: 0,
          why: 'Exertion pushes pressure up for a few minutes. Rest first, then remeasure. A true high reading shows up again when you do it right, and then you tell a clinician.',
        },
      },
      {
        lab: {
          title: 'Spot the bad reading in Sam’s log',
          at: 0,
          intro: 'Come to the demonstration table. Sam kept a pulse log for a week. One day does not belong, and your job is to find out why.',
          steps: [
            {
              do: 'Read the first four mornings',
              see: 'Sam’s resting pulse: Monday 62, Tuesday 64, Wednesday 63, Thursday 61. Each note says "right after waking, lying still."',
            },
            {
              do: 'Read Friday’s entry',
              see: 'Friday says 79, with the note "took it after my morning coffee and a rush to catch the bus." Saturday and Sunday read 62 and 63.',
            },
            {
              do: 'Name the likely cause',
              ask: 'Why is Friday’s 79 not a fair resting reading?',
              replies: ['Sam’s heart changed for one day', 'Caffeine and rushing raised it, so the routine was broken', 'Friday pulses always run high'],
              right: 1,
              why: 'Coffee and a run for the bus both raise heart rate. The reading is real, but it is not a resting one. Keep it in the log with a note, and leave it out of the average.',
            },
            {
              do: 'Average the good days',
              ask: 'Average Sam’s six good mornings: 62, 64, 63, 61, 62, 63. What is it?',
              replies: ['62.5 bpm', '63 bpm', '64 bpm'],
              right: 0,
              why: 'The six add up to 375, and 375 ÷ 6 = 62.5. Dropping Friday kept the average honest.',
            },
          ],
          record: 'In your own words: what would you write in a log next to a reading you do not trust?',
          after: 'Good data keeps its bad days labeled. Never erase them, and never hide them in an average.',
        },
      },
      { say: 'Look at what you just did. You kept the odd reading, labeled it and averaged only the clean ones. Analysts call that cleaning the data.' },
      { say: 'You now have two jobs: take clean readings, and handle the odd one. Try one on paper. Remember that a classification needs an average.' },
      {
        solve: {
          title: 'Average a pressure log',
          prompt: 'Three morning readings are 134/82, 128/80 and 132/84. What is the average systolic (top) number, to one decimal place?',
          answer: 131.3,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: [
            'Add only the three top numbers: 134 + 128 + 132.',
            'They add up to 394. Divide by 3.',
          ],
          solution: 'Systolic: 134 + 128 + 132 = 394, and 394 ÷ 3 = 131.3. Diastolic: 82 + 80 + 84 = 246, and 246 ÷ 3 = 82. The average 131/82 is stage 1 range by the 2017 categories, a reason to take the log to a clinician.',
          after: 'Stage 1 range on average. That is worth showing to a clinician. It is not for you to diagnose.',
        },
      },
      {
        check: {
          ask: 'A friend’s home reading is 185/125 with a bad headache and chest pressure. What is right to do?',
          replies: ['Get emergency help now', 'Wait a week and take it again', 'Drink water and keep exercising'],
          right: 0,
          why: 'Readings above 180 and/or 120, especially with chest pain, severe headache or trouble breathing, need urgent medical care. A kinesiologist never waits on that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do clinicians average readings from different days before judging blood pressure?',
          look: ['one', 'varies', 'stress', 'caffeine', 'average', 'trend'],
          model: 'One reading can be high from stress, caffeine, a rush or a poor cuff fit. Readings vary during the day and between days. Averaging several careful readings shows the real trend.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn a heart rate into training zones, with the number your log just gave you as the starting point.' },
    ],
    recap: [
      'Take resting readings the same way each time: same time, quiet for 5 minutes, before caffeine or exercise.',
      'For blood pressure sit supported, arm at heart level, no talking, and take two readings a minute apart.',
      'Average readings from several days, then classify. One reading is a snapshot, not a diagnosis.',
      'Keep a bad reading in the log with a note about its cause, but leave it out of the average.',
    ],
    words: [
      { term: 'trend', means: 'the direction numbers move over days or weeks' },
      { term: 'average', means: 'the sum of readings divided by how many there are' },
      { term: 'protocol', means: 'the fixed steps you follow so each measurement is done the same way' },
      { term: 'mmHg', means: 'millimeters of mercury, the unit of blood pressure' },
      { term: 'reading', means: 'one measurement taken with an instrument' },
    ],
    homework: {
      deed: 'Log three mornings of resting pulse, and pressure if you can',
      how: '1. For three mornings, take your pulse the same way: right after waking, lying still, 30 seconds doubled. 2. If you or your family own an upper-arm blood pressure monitor, also take two readings a minute apart after 5 quiet minutes. 3. Write each reading, the time and one note about how you slept. 4. Average each measure and classify the pressure with the lesson’s categories. 5. Save the page or file. If any pressure reads above 180/120 or you feel unwell, get medical help.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin101-6',
    title: 'Heart rate zones, worked step by step',
    minutes: 12,
    goals: [
      'Work out a target heart rate range from age and resting pulse',
      'Say which zone a given heart rate falls in',
      'List the reasons a heart rate number can mislead you',
    ],
    steps: [
      {
        say: 'You can say moderate from vigorous with the talk test. Today you put numbers on it, so a runner can train at the same effort tomorrow.',
        board: {
          title: 'KIN 101 · Lesson 6: Heart rate zones',
          lines: [
            'Two ways to find a target range',
            'Percent of maximal heart rate',
            'Heart rate reserve (the Karvonen method)',
            'Why the number can mislead',
          ],
        },
      },
      {
        say: 'Method one is the simple one from unit one. Estimate the maximum with 220 minus your age, then take a percent of it.',
        board: {
          title: 'Percent of maximal heart rate',
          lines: [
            'Estimated max = 220 − age',
            'Moderate: about 64–76% of max',
            'Vigorous: about 77–93% of max',
            'Example, age 40: max 180',
            'Moderate 115–137 bpm; vigorous 139–167 bpm',
          ],
        },
      },
      { say: 'These percent bands come from public health guidance. They are a good yardstick for planning, not a law of nature.' },
      { say: 'Method two uses your resting pulse too. It treats the gap between rest and max as your working room. That gap is your heart rate reserve.' },
      {
        say: 'Take the same 40-year-old with a resting pulse of 60. Reserve is max minus rest. Then the target is rest plus a percent of the reserve.',
        board: {
          title: 'Heart rate reserve (Karvonen)',
          lines: [
            'Reserve = max − resting',
            'Target = resting + (% × reserve)',
            'Age 40, rest 60: reserve = 180 − 60 = 120',
            '60% → 60 + 72 = 132 bpm',
            '70% → 60 + 84 = 144 bpm',
          ],
        },
      },
      { say: 'Notice that method two gives a higher target for the same percent. It makes sense: someone fit, with a low resting pulse, has more room to work.' },
      { say: 'Do the steps in order and write each line: max, then reserve, then the percent of it, and only then add resting. Skipping a line is the usual slip.' },
      {
        check: {
          ask: 'A 40-year-old has a resting pulse of 60. Using reserve, what is a 50% effort?',
          replies: ['90 bpm', '120 bpm', '150 bpm', '180 bpm'],
          right: 1,
          why: 'Reserve is 180 − 60 = 120. Half of that is 60, and adding rest gives 60 + 60 = 120 bpm.',
        },
      },
      {
        lab: {
          title: 'Dana’s zones on the running frame',
          at: 1,
          intro: 'Come over to the running frame. Dana is 20, with an estimated max of 200. We will read her heart rate at three speeds and name each zone.',
          steps: [
            {
              do: 'Start a brisk walk',
              see: 'At 3.5 mph the monitor on the frame shows 105 beats per minute. Dana is breathing easily and talking in full sentences.',
            },
            {
              do: 'Raise the belt to a steady jog',
              see: 'At 6 mph the monitor settles at 150. She can say a short sentence, then needs a breath.',
            },
            {
              do: 'Name the jog’s zone',
              ask: '150 is what percent of Dana’s estimated max of 200, and which zone is that?',
              replies: ['75%, moderate', '75%, vigorous', '50%, light'],
              right: 0,
              why: '150 ÷ 200 = 0.75. The moderate band is 64–76%, so 75% sits at its top edge. She is close to the line, and the talk test agrees.',
            },
            {
              do: 'Raise the belt to a hard run',
              see: 'At 9 mph the monitor reads 185. Dana answers in two words and gets a breath between each.',
            },
            {
              do: 'Name the hard run’s zone',
              ask: '185 ÷ 200 is 92.5%. Which zone is that?',
              replies: ['Moderate', 'Vigorous', 'Light'],
              right: 1,
              why: 'The vigorous band is 77–93%, so 92.5% is inside it, near the top. Almost nobody can hold that for long.',
            },
          ],
          record: 'In your own words: how did the talk test and the heart rate agree for Dana, and where were they close to disagreeing?',
          after: 'Two different tools, one answer. When they disagree, trust the talk test and look for a reason.',
        },
      },
      { say: 'Your turn on paper. Reserve is the step people forget, so write it as its own line each time.' },
      { say: 'Two checks catch most mistakes. The answer must land between resting and max, and it must rise when the percent rises.' },
      {
        solve: {
          title: 'A target with heart rate reserve',
          prompt: 'Alex is 30 with a resting pulse of 60. Use max = 220 − age and target = resting + (% × reserve). What is Alex’s heart rate at 70% of reserve?',
          answer: 151,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'Max is 220 − 30 = 190. Reserve is 190 − 60.',
            'Reserve is 130. Seventy percent of 130 is 91. Now add resting.',
          ],
          solution: 'Max = 220 − 30 = 190. Reserve = 190 − 60 = 130. 70% of 130 = 91. Target = 60 + 91 = 151 bpm.',
          after: '151. As a share of max that is 151 ÷ 190, about 79%, so Alex would be in the vigorous zone.',
        },
      },
      {
        solve: {
          title: 'Another one, a little different',
          prompt: 'Rosa is 50 with a resting pulse of 70. What is her heart rate at 60% of reserve? Use the same method.',
          answer: 130,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'Max is 220 − 50 = 170. Reserve is 170 − 70.',
            'Reserve is 100, and 60% of 100 is 60. Add resting.',
          ],
          solution: 'Max = 220 − 50 = 170. Reserve = 170 − 70 = 100. 60% of 100 = 60. Target = 70 + 60 = 130 bpm.',
          after: 'Right. And note that this is a starting target, not a promise about how she will feel.',
        },
      },
      {
        say: 'Why can the number mislead? These are the real-life reasons, and they are why coaches still ask how the effort feels.',
        board: {
          title: 'Why the number can mislead',
          lines: [
            '220 − age can be off by 10 or more beats',
            'Heat, dehydration, stress and caffeine raise heart rate',
            'Some medicines slow it: ask a clinician or pharmacist',
            'Wrist sensors lag in hard intervals; chest straps do better',
            'Always pair it with the talk test',
          ],
        },
      },
      { say: 'That is why a good coach asks how the effort feels, then looks at the monitor. Two measures beat one.' },
      {
        check: {
          ask: 'On a hot day your heart rate runs 10 beats above your usual number at the same pace. What does that most likely mean?',
          replies: ['The heat is adding strain, so you may need to ease off', 'Your fitness got worse overnight', 'The monitor is always wrong'],
          right: 0,
          why: 'Heat makes the heart work harder for the same pace. Ease the pace and drink, and judge by effort rather than chasing the number.',
        },
      },
      {
        note: {
          prompt: 'Write your own moderate range two ways: percent of max, and heart rate reserve (use your resting pulse from your log). How far apart are they?',
          example: 'Age 20, rest 62. Max 200: moderate 128–152. Reserve 138: 60% is 145, 70% is 159.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we take on strength. You will compare one side of the body with the other, and learn what a gap between them means.' },
    ],
    recap: [
      'Estimated max heart rate is 220 − age. Moderate is about 64–76% of it, vigorous about 77–93%.',
      'Reserve is max minus resting. Target = resting + (% × reserve), which gives a higher number for the same percent.',
      'Heat, caffeine, stress, medicines and sensor type can all push a heart rate away from its usual value.',
      'Pair the number with the talk test, and trust effort when the two disagree.',
    ],
    words: [
      { term: 'heart rate reserve', means: 'maximal heart rate minus resting heart rate' },
      { term: 'Karvonen method', means: 'finding a target as resting rate plus a percent of the reserve' },
      { term: 'zone', means: 'a range of heart rates matched to an effort level' },
      { term: 'bpm', means: 'beats per minute' },
    ],
    homework: {
      deed: 'Find your zones and test them on one brisk walk or jog',
      how: '1. Write your age and the average resting pulse from your log. 2. Work out your estimated max, then your moderate and vigorous ranges by percent of max. 3. Work out the 60% and 70% targets by heart rate reserve and write them beside the first set. 4. On one 20-minute walk or jog, check your pulse at 10 minutes (stop and count for 15 seconds, times 4). 5. Write the number, your talk-test level and whether they agree. If you have a heart condition or take heart medicine, ask a clinician first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin101-7',
    title: 'Strength tests and finding a weak side',
    minutes: 12,
    goals: [
      'Run a simple strength or endurance test with a fixed protocol',
      'Work out a limb symmetry index from two numbers',
      'Name the testing mistakes that make a result unfair',
    ],
    steps: [
      {
        say: 'Last lesson was the heart. Today the muscles. The skill that matters is comparing, to your past self and your other side, with a fair test.',
        board: {
          title: 'KIN 101 · Lesson 7: Strength tests',
          lines: [
            'A fixed protocol makes a test fair',
            'Compare to yourself first, norms second',
            'Limb symmetry index: weaker ÷ stronger × 100',
            'Mistakes that spoil a test',
          ],
        },
      },
      { say: 'You cannot compare Tuesday’s push-ups with Friday’s unless you did them the same way. A test is only a number plus the rules you followed.' },
      {
        say: 'Take the push-up test as an example. Write down these rules before you start, and follow them every time.',
        board: {
          title: 'Push-up test protocol',
          lines: [
            'Same start: hands under shoulders, body in a line',
            'Same depth: lower until elbows bend to about 90°',
            'Same pace: steady, no rests on the floor',
            'Stop at the first two reps with poor form',
            'Count good reps only',
          ],
        },
      },
      { say: 'Write the protocol on paper and tape it where you test. Memory drifts over weeks, and a written rule does not.' },
      { say: 'Choose a version you can do with good form. If a full push-up is too hard, do it on your knees or against a wall, and always use that same version.' },
      {
        say: 'Left and right matter too. A much weaker side may come from an old injury the body protects without telling you. A simple index shows the gap.',
        board: {
          title: 'Limb symmetry index (LSI)',
          lines: [
            'LSI = weaker side ÷ stronger side × 100',
            'Left 1,000 N, right 880 N → 880 ÷ 1,000 = 88%',
            'A common rule of thumb: 90% or better',
            'It is a flag to look further, not a diagnosis',
          ],
        },
      },
      {
        check: {
          ask: 'Two legs push 900 N and 810 N on a force plate. What is the limb symmetry index?',
          replies: ['81%', '90%', '110%', '9%'],
          right: 1,
          why: 'Divide the weaker by the stronger: 810 ÷ 900 = 0.90, or 90%. The weaker leg is 10% down, right at the common line.',
        },
      },
      { say: 'The same index works for any pair: jump force, hop distance or single-leg squats. Always put the weaker side on top.' },
      {
        lab: {
          title: 'Kofi’s single-leg jump on the plates',
          at: 2,
          intro: 'Come to the force plates. Kofi will push off each leg in turn, and the plates will record the peak force of each.',
          steps: [
            {
              do: 'Follow the warm-up first',
              see: 'Kofi jogs in place for three minutes and does five easy hops on each leg. Same warm-up, every test day.',
            },
            {
              do: 'Test the left leg',
              see: 'He stands on one leg, drops into a short crouch and jumps. The plate peaks at 1,000 newtons.',
            },
            {
              do: 'Test the right leg',
              see: 'Same crouch, same speed, same rest between. The right leg peaks at 880 newtons.',
            },
            {
              do: 'Work out the index',
              ask: 'What is Kofi’s limb symmetry index?',
              replies: ['88%', '12%', '114%'],
              right: 0,
              why: 'The weaker leg is 880 N and the stronger 1,000 N. 880 ÷ 1,000 = 0.88, so 88%. The gap is 12%, over the common 10% flag.',
            },
          ],
          record: 'In your own words: what else would you need to know before saying why Kofi’s right leg is weaker?',
          after: 'The number only raises the question. It does not say why. Kofi should tell his athletic trainer.',
        },
      },
      {
        solve: {
          title: 'A hop test, by hand',
          prompt: 'After a knee injury a runner hops 150 cm on the left leg and 168 cm on the right. Use the weaker side over the stronger. What is the limb symmetry index as a percent, to one decimal place?',
          answer: 89.3,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Weaker over stronger. Which hop is shorter?',
            '150 is the weaker. Divide 150 by 168, then multiply by 100.',
          ],
          solution: 'The weaker side hops 150 cm and the stronger 168 cm. 150 ÷ 168 = 0.893, so the index is 89.3%. That is just under the common 90% line.',
          after: 'Just under 90. Close to the line is not the same as far past it.',
        },
      },
      { say: 'Rules of thumb like 90 percent are used in rehab alongside many other tests, and the clinician in charge makes the call.' },
      {
        say: 'Here are the mistakes that make a result unfair. Every coach has made at least one of them, and now you can catch them.',
        board: {
          title: 'How a test goes wrong',
          lines: [
            'Testing when tired, sick or after a hard day',
            'Counting sloppy reps on one day and clean ones the next',
            'A different warm-up, surface or time of day',
            'Always testing the strong side first, fresh',
            'Trying a max with no spotter or no warm-up',
          ],
        },
      },
      { say: 'Safety first on the last one. Never go for a true max lift alone, without a warm-up, or past what a coach would approve.' },
      { say: 'Order matters too. If you test both legs, alternate which goes first so fatigue does not always land on the same side.' },
      {
        check: {
          ask: 'You did 24 push-ups on Monday with the last six very shallow, and 20 on Friday, all deep. Which is the better performance?',
          replies: ['Monday, because 24 is more', 'Friday, because the reps were done the same way every time', 'They cannot be compared at all'],
          right: 1,
          why: 'Shallow reps do not meet the protocol. Count only good reps: Monday would be about 18. Friday’s 20 is the real improvement.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a strength test fair from one day to the next?',
          look: ['same', 'protocol', 'warm-up', 'form', 'rest', 'compare'],
          model: 'Doing it the same way each time: the same warm-up, form, depth, rest and time of day. Then a change in the number reflects a real change in the person.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put it all together into a week. You will count what you did and plan what you will do, with real numbers.' },
    ],
    recap: [
      'A test is a number plus the rules you followed. Write the protocol down and follow it every time.',
      'Count only good reps, and use a version of the test you can do with good form.',
      'Limb symmetry index is weaker ÷ stronger × 100. A common flag is below 90%, and it only raises a question.',
      'Tired testing, changing the rules and unsafe maximum attempts all spoil results.',
    ],
    words: [
      { term: 'protocol', means: 'the fixed set of steps that makes a test the same each time' },
      { term: 'limb symmetry index', means: 'the weaker side divided by the stronger side, times 100' },
      { term: 'repetition', means: 'one complete lift or movement; also called a rep' },
      { term: 'spotter', means: 'a person who stands ready to help during a heavy lift' },
    ],
    homework: {
      deed: 'Write a protocol and run a fair push-up or plank test twice',
      how: '1. Choose a push-up version you can do well (full, knees or wall) or a forearm plank. 2. Write the protocol in five lines: start position, depth or stop rule, pace, warm-up and the time of day. 3. Do the test once, rest at least 30 minutes, then do it a second time the same way. 4. Record both results and the date. 5. Write one sentence on what changed between the two tries. Skip it if you feel pain, and never work to total exhaustion.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin101-8',
    title: 'Planning a week that meets the guideline',
    minutes: 12,
    goals: [
      'Count a week in moderate-equivalent minutes and find the gap',
      'Fill the gap with a realistic plan, including strength days',
      'Write a plan with a backup for a bad day',
    ],
    steps: [
      {
        say: 'Time to use everything. Unit one gave you the guideline. Now you turn a real week into numbers and fix its weak spots.',
        board: {
          title: 'KIN 101 · Lesson 8: Planning a week',
          lines: [
            'Count the week in moderate-equivalent minutes',
            'Find the gap to 150',
            'Add strength on 2 or more days',
            'Write a plan with a backup',
          ],
        },
      },
      { say: 'A guideline is only useful when it fits a calendar. Most people fail the plan before the exercise, by picking a week they do not have.' },
      {
        say: 'Start with an honest count. Here is the audit, in three steps, and it is the same method you used in the homework of lesson two.',
        board: {
          title: 'The weekly audit',
          lines: [
            '1. List every bout: minutes and talk-test level',
            '2. Double each vigorous minute',
            '3. Add moderate + doubled vigorous',
            'Compare to 150; check strength days (need 2+)',
          ],
        },
      },
      {
        say: 'Here is one worked case. Sam walks briskly for 20 minutes on 5 days, and runs hard for 25 minutes on 2 days. That is 100 moderate and 50 vigorous.',
        board: {
          title: 'Sam’s week',
          lines: [
            'Walks: 5 × 20 = 100 moderate minutes',
            'Runs: 2 × 25 = 50 vigorous minutes',
            'Vigorous doubled: 50 × 2 = 100',
            'Total: 100 + 100 = 200 moderate-equivalent',
            'Meets 150. Strength days: none yet',
          ],
        },
      },
      { say: 'Strength work is any resistance on the big muscle groups: legs, hips, back, chest, shoulders, arms and core. Bands and body weight count.' },
      { say: 'Sam clears the aerobic bar easily, and still fails the guideline. Strength days are the usual miss. Two days, all the major muscle groups.' },
      {
        check: {
          ask: 'Sam has 200 moderate-equivalent minutes and no strength work. What does Sam still need?',
          replies: ['More aerobic minutes', 'Muscle strengthening on 2 or more days', 'Nothing, 200 is above the target'],
          right: 1,
          why: 'The guideline has two parts. Sam’s aerobic part is covered, but strengthening on 2 or more days a week is missing. Fifteen to twenty minutes on two days would close it.',
        },
      },
      {
        solve: {
          title: 'Find the gap',
          prompt: 'Dev runs hard for 25 minutes on 2 days and does nothing else aerobic. Count a vigorous minute as 2 moderate minutes. How many more moderate minutes does Dev need to reach 150?',
          answer: 50,
          unit: 'minutes',
          hints: [
            'First turn the runs into moderate minutes: 2 × 25 × 2.',
            'The runs count as 100 moderate-equivalent minutes. Subtract from 150.',
          ],
          solution: 'Runs: 2 × 25 = 50 vigorous minutes, which count as 100. Gap: 150 − 100 = 50 moderate minutes, for example two 25-minute brisk walks.',
          after: 'Fifty. Two brisk walks and the week is complete.',
        },
      },
      { say: 'Check your own math the same way each time. Does the total clear 150, and did you double only the vigorous minutes?' },
      {
        say: 'Now the planning part. A plan names days, minutes and intensity, and it has a backup. The backup is what keeps a bad day from becoming a lost week.',
        board: {
          title: 'A plan that survives a bad day',
          lines: [
            'Name days and times, not "more often"',
            'Pick activities you will really do',
            'Plan B: a shorter version for a bad day',
            'Short bouts count; any bout counts',
            'Start where you are, then add a little',
          ],
        },
      },
      { say: 'Tie each bout to a cue already in your day, like after lunch or after class. A cue makes the habit easier to start.' },
      { say: 'Adding a little is the rule that protects you. Jumping from almost nothing to a big week is how people get hurt or quit by day four.' },
      {
        solve: {
          title: 'Is that jump too big?',
          prompt: 'Last week Lena did 100 moderate-equivalent minutes, and this week she plans 150. By what percent does she plan to raise her activity?',
          answer: 50,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Find the increase first: 150 − 100.',
            'The increase is 50. Divide it by last week’s 100 and multiply by 100.',
          ],
          solution: 'Increase = 150 − 100 = 50 minutes. 50 ÷ 100 = 0.5, so a 50% rise. That is big, and a gradual climb over a few weeks, like 100, 115, 130, 150, is safer.',
          after: 'A 50% jump. A smoother climb of a few weeks would be kinder to her legs.',
        },
      },
      { say: 'Coaches often use about ten percent a week as a rule of thumb for adding to a program. It is a guide, and you go slower if anything hurts.' },
      {
        code: {
          title: 'Write a week that works',
          kind: 'write',
          prompt: 'Write five to seven sentences: a real week for yourself or a friend. Name the days and minutes, say which are moderate or vigorous, put in two strength days, and give a plan B for a bad day.',
          starter: '',
          tests: [
            { name: 'Five to seven sentences', sentences: [5, 7] },
            { name: 'At least 60 words', words: [60, null] },
            { name: 'Gives minutes as numbers', count: '\\d+', min: 3 },
            { name: 'Mentions strength work', uses: 'strength|push-up|squat|weights|bands', flags: 'i' },
            { name: 'Includes a backup plan', uses: 'plan b|backup|if i|if it|instead|bad day', flags: 'i' },
          ],
          hints: [
            'Start with the aerobic part: days, minutes and how hard.',
            'Add two strength days with exact days named.',
            'End with: "On a bad day I will..." and a shorter version.',
          ],
          solution: 'On Monday, Wednesday and Friday I will walk briskly for 30 minutes after class, which is moderate effort. On Saturday I will jog for 25 minutes, and that counts as vigorous, so it is double. That makes 90 moderate plus 50, or 140, and I will add a 15-minute walk on Sunday to reach 155. On Tuesday and Thursday I will do 20 minutes of push-ups, squats and band rows. If I am tired or short on time, my plan B is a 10-minute walk, because any bout counts.',
          review: 'Look for named days and exact minutes, an honest split of moderate and vigorous, two strength days and a believable backup.',
          after: 'A plan with days and a plan B is the real thing. Put it where you will see it.',
        },
      },
      {
        check: {
          ask: 'Which plan will most likely survive a stressful week?',
          replies: ['"I will exercise more"', '"Walk 20 minutes after lunch Monday to Friday; on busy days, walk 10"', '"Run 90 minutes every Sunday"'],
          right: 1,
          why: 'It names days, minutes and a smaller backup. The first has no numbers, and the third puts the whole week into one hard session that one cancelled Sunday ruins.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a good plan need a plan B?',
          look: ['bad day', 'shorter', 'backup', 'quit', 'habit', 'any'],
          model: 'A bad day will come. With a shorter backup, you still do something, and the habit survives. With no backup, one missed session often turns into a missed week.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the practice unit. Next you step into a trainer’s shoes: a real client, a screening form and a first meeting.' },
    ],
    recap: [
      'Audit a week by listing bouts, doubling vigorous minutes and adding them up, then compare to 150 and check strength days.',
      'A guideline has two parts: aerobic minutes and muscle strengthening on 2 or more days. People often miss the second.',
      'A good plan names days, minutes and intensity, and has a shorter plan B for a bad day.',
      'Raise activity gradually: a jump of 50% in one week is too big for most people.',
    ],
    words: [
      { term: 'audit', means: 'a careful count of what you actually did' },
      { term: 'gap', means: 'the amount still needed to reach a target' },
      { term: 'plan B', means: 'a smaller backup version of a plan for a hard day' },
      { term: 'gradual progression', means: 'adding a small amount at a time so the body can adapt' },
    ],
    homework: {
      deed: 'Audit your last week and write next week’s plan with a plan B',
      how: '1. List last week’s activity bouts: minutes, day and talk-test level. 2. Count moderate-equivalent minutes (vigorous doubled) and strength days. 3. Write the gap to 150 minutes and to 2 strength days. 4. Write next week as a table: day, activity, minutes, intensity. 5. Add a plan B in one line. Raise your minutes gradually: about 10% a week is the usual rule of thumb, and a little more is fine if you are starting very low. Ask a clinician first if you have a health condition.',
      link: 'https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin101-9',
    title: 'The first meeting: screening a new client',
    minutes: 13,
    goals: [
      'Walk a new client through screening before any testing begins',
      'Tell when a client needs a clinician’s clearance first',
      'Write a clear, kind reply that stays inside your role',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now we leave practice and look at the real job. Today a new client walks in, and the first hour has nothing to do with sweat.',
        board: {
          title: 'KIN 101 · Lesson 9: The first meeting',
          lines: [
            'The case: Marcus, 52, wants to start training',
            'Screening comes before testing',
            'Informed consent and scope of practice',
            'The answer you send back, in writing',
          ],
        },
      },
      { say: 'Marcus emailed a gym. He has not exercised in years and wants to lose weight and keep up with his grandkids. Good goals, and a reason to be careful.' },
      {
        say: 'Trainers and exercise professionals screen first. The point is to find out who can safely start now, and who needs a clinician’s okay first.',
        board: {
          title: 'Why screen first',
          lines: [
            'Hard exercise is safe for most people',
            'But for a few it can trigger a heart problem',
            'A short form finds who needs a check-up first',
            'It also records what you were told',
          ],
        },
      },
      { say: 'Screening protects the client and it protects you. Most people pass it, and the few who do not are the ones you are glad you caught.' },
      {
        say: 'The common tool is the PAR-Q+, a free questionnaire. It asks about heart trouble, chest pain, dizziness, bone or joint problems and more.',
        board: {
          title: 'The PAR-Q+ and the screening idea',
          lines: [
            'The client answers yes or no to a short list',
            'All no: usually fine to start with easy progress',
            'Any yes: follow the form’s next steps',
            'Often that means talking with a clinician first',
          ],
        },
      },
      { say: 'The guidance of the American College of Sports Medicine looks at three things: how active the person is, any known disease and any symptoms.' },
      {
        say: 'So: an inactive person with known heart, lung, kidney or metabolic disease (diabetes counts), or with symptoms, gets clearance first.',
        board: {
          title: 'When clearance comes first',
          lines: [
            'Not active now, and',
            'Known heart, lung, kidney or metabolic disease, or',
            'Symptoms: chest pain or tightness, dizziness, odd breathlessness',
            'Then: see a clinician before starting or testing',
          ],
        },
      },
      {
        check: {
          ask: 'A client who rarely exercises says stairs give him chest tightness. What does a trainer do before any testing?',
          replies: ['Start with a hard fitness test to see his limits', 'Ask him to get a clinician’s clearance first', 'Tell him it is probably just being out of shape'],
          right: 1,
          why: 'Chest tightness on exertion is a symptom that needs a clinician’s look first. A trainer does not test or guess. A trainer asks for clearance.',
        },
      },
      {
        lab: {
          title: 'Screening Marcus step by step',
          at: 0,
          intro: 'Come to the demonstration table. Dana will play Marcus, and the form sits in front of you. Work through his answers.',
          steps: [
            {
              do: 'Read his first answers',
              see: 'Marcus checks no for heart condition and bone problems. He says he has type 2 diabetes, takes medicine for it and has not exercised in about four years.',
            },
            {
              do: 'Read the symptom questions',
              see: 'He says his chest feels tight when he climbs two flights of stairs, and it goes away when he rests. He has never mentioned it to anyone.',
            },
            {
              do: 'Decide what the form says',
              ask: 'Marcus is inactive, has diabetes and has chest tightness on stairs. What is the right call?',
              replies: ['Start him tomorrow on light work', 'Get clinician clearance before he starts', 'Test his fitness today, but gently'],
              right: 1,
              why: 'Inactive with a known metabolic condition and a symptom: clearance comes first. A kind, easy workout is still not the place to start.',
            },
            {
              do: 'Read the consent sheet',
              see: 'It lists what tests you will do, what risks they have, that he can stop at any time and how his information will be kept private. He signs after reading it.',
            },
            {
              do: 'Check what you do not do',
              ask: 'Marcus asks, "So do I have heart disease?" What is the right answer?',
              replies: ['"Yes, it sounds like it"', '"No, you are fine"', '"I cannot say. That is a question for your clinician."'],
              right: 2,
              why: 'Diagnosing is outside a fitness professional’s role. You can see that something needs a check, and you send him to a clinician.',
            },
          ],
          record: 'In your own words: why is it kind, and not unkind, to send Marcus to a clinician before his first workout?',
          after: 'That is scope of practice. You know the edge of your job, and you refer people across it.',
        },
      },
      { say: 'Notice the order Dana’s answers came in: facts, then symptoms, then the decision. Keep that order and you will not skip a question.' },
      {
        say: 'Informed consent means the client knows what will happen, what the risks are and that he can stop. He decides, in writing, with a copy kept.',
        board: {
          title: 'Scope of practice, in plain words',
          lines: [
            'You may: screen, test, coach, give general advice',
            'You may not: diagnose, treat or change medicine',
            'You refer anything outside your role',
            'Keep a written record of what you did and said',
          ],
        },
      },
      { say: 'A good reply does three things. It is warm, it is specific about what Marcus needs, and it says what happens next. Let us write one.' },
      {
        code: {
          title: 'Reply to Marcus',
          kind: 'write',
          prompt: 'Marcus told you about his diabetes and chest tightness on stairs. Write four to six sentences to him: thank him, ask for a clinician’s clearance, say why, and say what you will do next.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'At least 50 words', words: [50, null] },
            { name: 'Greets Marcus by name', uses: 'Marcus' },
            { name: 'Asks for a clinician’s clearance', uses: 'clinician|doctor|physician', flags: 'i' },
            { name: 'Says what happens next', uses: 'once|after|then|when you|next', flags: 'i' },
            { name: 'Does not give a diagnosis', lacks: 'you have (a )?(heart|disease|diabetes)|diagnos', flags: 'i' },
          ],
          hints: [
            'Start by thanking him for being honest about his health.',
            'Say that because of the chest tightness you want a clinician to clear him before you begin.',
            'Close with what you will do next, like booking his first session once he has the go-ahead.',
          ],
          solution: 'Hi Marcus, thank you for telling me about your health. It helps me look after you well. Because of the chest tightness you feel on stairs, I would like a clinician to check you and clear you for exercise before we begin. Please ask your doctor whether it is safe to start a program. Once I have their okay, we will book your first session and start with an easy plan.',
          review: 'Look for warmth, a clear request for clinician clearance with the reason, no diagnosis and a concrete next step.',
          after: 'Warm, clear and in your lane. An employer would be glad to send that.',
        },
      },
      { say: 'Tone matters as much as content. Marcus may feel embarrassed. Start with thanks and end with a next step, so he leaves with a plan, not a no.' },
      {
        check: {
          ask: 'Which sentence in a reply to a client is outside a trainer’s role?',
          replies: ['"Please get your doctor’s okay before we start."', '"Your pressure readings sound like you need blood pressure medicine."', '"We can start with 10-minute walks after you are cleared."'],
          right: 1,
          why: 'Saying what medicine someone needs is practicing medicine. The other two stay on screening, referral and a general plan.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask any new client before a first workout. Then name one answer that would make you pause and ask for clearance.',
          example: 'How active are you now? Do you have any heart, lung or diabetes diagnosis? Do you ever get chest pain or dizziness when you exert yourself? Chest pain would make me pause.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time Marcus’s cousin Priya arrives, already cleared by her doctor. We run her first baseline session and put the numbers in a spreadsheet.' },
    ],
    recap: [
      'Screen before you test: how active is the person, what conditions do they have, and do they have symptoms?',
      'An inactive person with known heart, lung, kidney or metabolic disease, or with symptoms, needs a clinician’s clearance first.',
      'Informed consent means the client knows the tests, the risks and that he may stop, and signs it.',
      'Fitness professionals do not diagnose, treat or change medicine. They refer, and they write it down.',
    ],
    words: [
      { term: 'screening', means: 'questions asked before exercise to find out who needs a check-up first' },
      { term: 'PAR-Q+', means: 'a standard free questionnaire that checks readiness for physical activity' },
      { term: 'medical clearance', means: 'a clinician’s okay to begin exercise' },
      { term: 'informed consent', means: 'a client’s signed agreement after learning the tests and risks' },
      { term: 'scope of practice', means: 'the work your role allows, and what it does not' },
      { term: 'referral', means: 'sending a client to the right professional' },
    ],
    homework: {
      deed: 'Fill out a PAR-Q+ for yourself and write your own consent line',
      how: '1. Find the PAR-Q+ at the website below and answer it honestly for yourself; it is private and nobody has to see it. 2. Note every yes answer, and what the form says to do about it. 3. If any answer says to see a clinician, book that visit before hard exercise. 4. Write a three-sentence consent note you might give a client: what the tests are, the risks, and that they may stop at any time. 5. Save both pages.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin101-10',
    title: 'The baseline session and the spreadsheet',
    minutes: 13,
    goals: [
      'Run a baseline session in a sensible order and record it',
      'Build a simple log with an average and a percent change',
      'Turn a result into a plain sentence a client understands',
    ],
    steps: [
      {
        say: 'Priya is Marcus’s cousin. Her doctor has cleared her, and today is her baseline: the starting numbers every later change is measured against.',
        board: {
          title: 'KIN 101 · Lesson 10: The baseline session',
          lines: [
            'The case: Priya, 34, desk job, goal is stairs without gasping',
            'Test in a careful order',
            'Record in Excel or Google Sheets',
            'Explain the result in plain words',
          ],
        },
      },
      { say: 'Without a baseline, progress is a feeling. With one, it is a number. Employers like the second kind, and so do clients.' },
      {
        say: 'There is a standard order. Measures that need her calm come first, and the tests that tire her come last, so one test does not spoil the next.',
        board: {
          title: 'Order of a baseline session',
          lines: [
            '1. Consent and screening review',
            '2. Resting heart rate and blood pressure',
            '3. Body measures if wanted, such as weight and waist',
            '4. Strength and endurance: push-ups (a version she can do)',
            '5. Flexibility, then the aerobic test last',
          ],
        },
      },
      { say: 'Why the aerobic test last? It leaves her breathing hard and her heart rate up, so any resting reading after it would be wrong.' },
      { say: 'Write the date, time and conditions on each line as you go. Filling it in later from memory is how errors creep into a log.' },
      {
        lab: {
          title: 'Priya’s baseline day',
          at: 1,
          intro: 'Come to the running frame. Dana has Priya’s clipboard. Her quiet measures are done, so we run her 12-minute test and record it.',
          steps: [
            {
              do: 'Read her morning numbers',
              see: 'Resting pulse: 74, 76 and 72 over three mornings. Blood pressure average: 118 over 76. She did eight push-ups on her knees with good form.',
            },
            {
              do: 'Start the 12-minute walk-jog',
              see: 'Priya keeps a steady pace, mostly a brisk walk with short jogs. Dana calls out the time every three minutes and watches her breathing.',
            },
            {
              do: 'Read the distance',
              see: 'The counter reads 1,500 meters. Dana writes it in the log with the date, the surface and the time of day.',
            },
            {
              do: 'Choose the right record',
              ask: 'Which entry makes Priya’s test repeatable later?',
              replies: ['"Ran a bit."', '"12 min, belt, 1,500 m, 6 p.m., after work"', '"Felt fine."'],
              right: 1,
              why: 'A repeatable record names the test, the distance, the setting and the time of day. Later you retest the same way and compare like with like.',
            },
          ],
          record: 'In your own words: what could make Priya’s retest different from her baseline for reasons that have nothing to do with her fitness?',
          after: 'The notes you take today decide whether the comparison is fair in twelve weeks.',
        },
      },
      {
        say: 'Now the spreadsheet. Excel or Google Sheets, either works. One row per test, with a date, the test, the result and a note.',
        board: {
          title: 'The log sheet',
          lines: [
            'Columns: Date · Test · Result · Unit · Note',
            'Average of three pulses: =AVERAGE(C2:C4)',
            'Percent change: =(C6-C5)/C5, shown as %',
            'Never type over a formula; fix the cell it reads',
          ],
        },
      },
      { say: 'Two formulas cover most of what you will need. An average smooths a noisy measure, and a percent change tells her how far she has come.' },
      { say: 'Name the file clearly, such as priya-baseline, and keep a backup copy. A log you lose is a baseline you lose.' },
      {
        solve: {
          title: 'Priya’s estimated VO₂max',
          prompt: 'Priya covered 1,500 m in 12 minutes. Use `VO₂max = (distance − 504.9) ÷ 44.73`. What is her estimated VO₂max in mL/kg/min?',
          answer: 22.2,
          tolerance: 0.2,
          unit: 'mL/kg/min',
          hints: [
            'Subtract first: 1,500 − 504.9.',
            '1,500 − 504.9 = 995.1. Now divide by 44.73.',
          ],
          solution: '1,500 − 504.9 = 995.1. Then 995.1 ÷ 44.73 = 22.2 mL/kg/min. A field estimate like this can be a few units off, so compare her to her own retest.',
          after: 'About 22. Compare her to her future self, not to anyone else.',
        },
      },
      {
        say: 'Twelve weeks later she covers 1,720 meters in the same test, an estimate near 27. The sheet shows the change as a percent of her first number.',
        board: {
          title: 'Priya after 12 weeks',
          lines: [
            'Baseline: 1,500 m → VO₂max about 22.2',
            'Retest: 1,720 m → VO₂max about 27.2',
            'Distance change: 1,720 − 1,500 = 220 m',
            'Percent change = 220 ÷ 1,500 × 100',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change in distance',
          prompt: 'Priya went from 1,500 m to 1,720 m. By what percent did her 12-minute distance improve, to one decimal place?',
          answer: 14.7,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'First find the change: 1,720 − 1,500.',
            'The change is 220. Divide it by the baseline, 1,500, then multiply by 100.',
          ],
          solution: 'Change = 1,720 − 1,500 = 220 m. 220 ÷ 1,500 = 0.1467, so about 14.7%. Dividing by the baseline, not the new number, is what makes it a percent change.',
          after: 'Up almost 15 percent. Now say that in a way Priya will understand.',
        },
      },
      { say: 'A quick estimate catches slips. 220 is about one seventh of 1,500, so the answer should be close to 15 percent.' },
      { say: 'Say it in a sentence the client can use. Skip the formula and keep the real change. Use her words from the first meeting: stairs without gasping.' },
      {
        check: {
          ask: 'Which sentence best tells Priya what her result means?',
          replies: ['"Your VO₂max estimate rose 4.9 units."', '"You go 15% farther in 12 minutes than in week one, so stairs get easier."', '"Your test indicates improved cardiorespiratory fitness."'],
          right: 1,
          why: 'It uses her own measure and her own goal. A bare formula, or jargon, makes the client do the translation, and many will not.',
        },
      },
      {
        check: {
          ask: 'Someone changes the retest to a hilly route and gets 1,300 m. What is the problem with comparing it to the baseline?',
          replies: ['None; distance is distance', 'The conditions changed, so the comparison is not fair', 'The baseline should be thrown out'],
          right: 1,
          why: 'Hills make the same effort cover less ground. A fair comparison repeats the surface, the warm-up and the test itself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the baseline recorded with details like surface, time of day and date?',
          look: ['repeat', 'same', 'fair', 'compare', 'conditions', 'baseline'],
          model: 'The retest has to be done the same way for the comparison to be fair. Surface, time and conditions all affect the numbers. Without those details a change could be about the test, not about the person.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a different job: a school gym with thirty students and one teacher. The question is how to keep all thirty moving.' },
    ],
    recap: [
      'Run a baseline in order: screening, resting measures, strength and endurance, flexibility, then the aerobic test last.',
      'A log has a date, the test, the result, the unit and a note. Record the conditions so a retest can match them.',
      'An average smooths a noisy measure. Percent change is the change divided by the baseline, times 100.',
      'Tell clients their result in their own words and tied to their own goal, not in jargon.',
    ],
    words: [
      { term: 'baseline', means: 'the starting measurement that later results are compared with' },
      { term: 'retest', means: 'the same test done again, in the same way, later' },
      { term: 'percent change', means: 'the change divided by the starting number, times 100' },
      { term: 'spreadsheet', means: 'a grid of cells in which formulas work out totals and averages' },
      { term: 'formula', means: 'a cell instruction that calculates from other cells' },
    ],
    homework: {
      deed: 'Build a spreadsheet log with two formulas and a chart',
      how: '1. Open Google Sheets or Excel. 2. Make columns: Date, Test, Result, Unit, Note. 3. Enter your pulse readings from lesson 5 and any push-up or walk test you have done. 4. Add an AVERAGE formula for your resting pulse and a percent-change formula between two results. 5. Insert a simple line chart of one measure over time. 6. Save the file with a clear name and write one plain sentence about what the numbers say.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin101-11',
    title: 'Keeping thirty students moving: a PE class',
    minutes: 12,
    goals: [
      'Budget a 40-minute class so most of it is spent moving',
      'Find the parts of a lesson that leave students standing still',
      'Add safety and inclusion to a lesson plan',
    ],
    steps: [
      {
        say: 'A different job today. Ms. Okoro teaches PE to thirty students for forty minutes. Her real problem is how much of that time they actually move.',
        board: {
          title: 'KIN 101 · Lesson 11: The PE class',
          lines: [
            'The case: 30 students, 40 minutes, one teacher',
            'Time in moderate-to-vigorous activity (MVPA)',
            'The lesson plan and its safety line',
            'Making it work for every student',
          ],
        },
      },
      { say: 'Teachers do not just pick fun games. They plan minutes. In the U.S. a public school teacher also holds a state license, which you saw in unit one.' },
      {
        say: 'The key number is MVPA: minutes of moderate-to-vigorous physical activity. The 60-minute youth guideline is why schools care about every class minute.',
        board: {
          title: 'MVPA in class',
          lines: [
            'MVPA = time students spend at moderate or vigorous effort',
            'Youth guideline: 60 minutes a day, and school is one slice',
            'A common goal: at least half of class time in MVPA',
            'Half of 40 minutes is 20 minutes',
          ],
        },
      },
      { say: 'A real class loses minutes everywhere: taking roll, explaining a game, waiting in a line, getting equipment. Good teachers hunt those minutes.' },
      { say: 'Teachers measure it with a simple tally: glance at the class every minute or so and count who is moving. A pedometer gives a sharper picture.' },
      {
        say: 'Here is the standard form of a lesson plan. Every teacher writes one, and an administrator may ask to see it.',
        board: {
          title: 'A lesson plan, in short',
          lines: [
            'Objective: what students will be able to do',
            'Time plan: each part with its minutes',
            'Equipment, space and groups',
            'Safety check and adaptations',
            'How you will know it worked',
          ],
        },
      },
      { say: 'SHAPE America publishes national K–12 physical education standards, and many states build on them. Your plan names the standard it serves.' },
      {
        lab: {
          title: 'Count the movers in a relay',
          at: 0,
          intro: 'Come to the demonstration table. Thirty pegs stand on a model gym floor, one per student. Let us run Ms. Okoro’s relay and count who moves.',
          steps: [
            {
              do: 'Set up the relay',
              see: 'Six lines of five pegs stand behind a cone. The teacher explains for two minutes, then calls "go."',
            },
            {
              do: 'Run one round',
              see: 'One peg per line races to the far cone and back. The other four wait. At any moment six pegs of thirty are moving, and the rest are standing.',
            },
            {
              do: 'Count the movers',
              ask: 'At any moment, what share of the class is moving in this relay?',
              replies: ['20%', '50%', '80%'],
              right: 0,
              why: 'Six movers out of thirty is 6 ÷ 30 = 0.20, or 20%. Most of the class is waiting in a line, which is common and wasteful.',
            },
            {
              do: 'Change to small-sided games',
              see: 'You make five groups of six. Each group plays its own 3-on-3 game on a small court, with a quick swap rule so nobody waits long. About twenty-five of the thirty pegs move at once.',
            },
            {
              do: 'Choose the better design',
              ask: 'Which design gives the most moving time for the class?',
              replies: ['The six-line relay', 'Small games where everyone plays or rotates in quickly', 'A long lecture before the game'],
              right: 1,
              why: 'Small groups keep most students active. Short rotation turns keep the waiting short, and instructions can be given while moving.',
            },
          ],
          record: 'In your own words: name one activity you did in school gym class where most students stood in a line, and how you could fix it.',
          after: 'Cut the lines and shorten the talk. That is how you find minutes.',
        },
      },
      {
        solve: {
          title: 'MVPA as a percent of class',
          prompt: 'In a 40-minute class, the average student was at moderate-to-vigorous effort for 18 minutes. What percent of the class time is that?',
          answer: 45,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Divide the active minutes by the total minutes.',
            '18 ÷ 40 is 0.45. Multiply by 100.',
          ],
          solution: '18 ÷ 40 = 0.45, so 45% of the class was spent in moderate-to-vigorous activity. To reach half, the teacher needs 20 minutes, which is 2 more.',
          after: 'Forty-five percent. Two more minutes would reach the half-class goal.',
        },
      },
      {
        solve: {
          title: 'The time budget',
          prompt: 'Ms. Okoro’s 40-minute plan: 4 minutes for roll and instructions, 6 for a warm-up, 18 for the game, 6 for a skill drill, 2 for a cool-down. How many minutes are left over?',
          answer: 4,
          unit: 'minutes',
          hints: [
            'Add the parts: 4 + 6 + 18 + 6 + 2.',
            'They add up to 36. Subtract from 40.',
          ],
          solution: '4 + 6 + 18 + 6 + 2 = 36 minutes planned. 40 − 36 = 4 minutes left over. A real plan puts that time somewhere, often into the game or a longer cool-down.',
          after: 'Four minutes spare. A plan that adds up is the first thing an administrator looks for.',
        },
      },
      { say: 'Adding to 40 is not enough. A plan also says what you will do if the field is wet, the gym is shared or half the class is late.' },
      {
        say: 'Now safety, which every plan includes. A teacher is responsible for a room full of minors, so checks come before the whistle.',
        board: {
          title: 'The teacher’s safety line',
          lines: [
            'Check equipment and the floor before class',
            'Enough space: no crowding, clear boundaries',
            'Warm-up before hard effort; water available',
            'Know the emergency plan and where the AED is',
            'Stop any student who feels unwell; watch heat and asthma',
          ],
        },
      },
      { say: 'Inclusion is part of the job too. A good plan lets a student with a limit take part in some form, rather than sit out and watch.' },
      {
        check: {
          ask: 'A class starts every game with a five-minute talk. What is the best fix?',
          replies: ['Give the rules in one minute and coach while students play', 'Make the talk longer so the rules are perfect', 'Cut the game itself'],
          right: 0,
          why: 'Short instructions given while students move keep minutes active. A longer talk loses more of the class, and cutting the game defeats the point.',
        },
      },
      { say: 'Common adaptations: a lower net, a bigger ball, a partner, a seated version or a different role. The goal stays the same for everyone.' },
      {
        check: {
          ask: 'A student in a wheelchair cannot run the relay. What is the best teacher move?',
          replies: ['Have the student keep score and watch', 'Adapt the activity so the student takes part, such as moving through the course by chair', 'Send the student to the office'],
          right: 1,
          why: 'Inclusion means changing the activity so every student can take part. Standing aside should be the exception, not the plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a teacher raise the minutes of real activity without making the class harder?',
          look: ['lines', 'waiting', 'small', 'groups', 'instructions', 'rotate'],
          model: 'Cut waiting by using small groups instead of long lines, give instructions while students move, and rotate players in quickly. The same game then has more students active for more of the time.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a hard moment in any of these jobs: a test result that looks wrong, and what you write and say when it does.' },
    ],
    recap: [
      'A PE teacher plans minutes: a common goal is at least half of class time at moderate-to-vigorous effort.',
      'Long lines and long explanations leave students standing still. Small groups and quick rotations keep them moving.',
      'A lesson plan has an objective, a time plan that adds up, equipment, a safety line and adaptations.',
      'Safety checks and inclusion are part of the plan, and a U.S. teacher holds a state license.',
    ],
    words: [
      { term: 'MVPA', means: 'minutes of moderate-to-vigorous physical activity' },
      { term: 'lesson plan', means: 'a written plan for a class with its goal, timing, safety and materials' },
      { term: 'adaptation', means: 'a change that lets a student take part despite a limit' },
      { term: 'inclusion', means: 'designing activities so every student can take part' },
      { term: 'AED', means: 'automated external defibrillator, a device that can restart a heart in an emergency' },
    ],
    homework: {
      deed: 'Write a 40-minute PE lesson plan that adds up',
      how: '1. Choose a simple activity for about 20 students, such as small-sided basketball or tag games. 2. Write the objective in one sentence. 3. Make a time plan table that adds to exactly 40 minutes, with each part’s minutes. 4. Estimate how many minutes a student would be active and whether that reaches half the class. 5. Add three safety checks and one adaptation for a student who cannot run. Optional: try a 10-minute version at easy effort with two or three friends, and let anyone with a health issue sit out.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin101-12',
    title: 'When a result looks wrong: refer, record, report',
    minutes: 13,
    goals: [
      'Say what to do when a test shows something unexpected',
      'Write objective notes that keep facts apart from guesses',
      'Write a short referral note to the right professional',
    ],
    steps: [
      {
        say: 'Every job in this field meets a result it did not expect. Today we use Kofi’s jump, and the question is what a careful person does next.',
        board: {
          title: 'KIN 101 · Lesson 12: Refer, record, report',
          lines: [
            'The case: Kofi’s legs differ by about 12%',
            'Facts first, then the right person',
            'A note that keeps facts and guesses apart',
            'Privacy and honesty in how you share it',
          ],
        },
      },
      { say: 'Last time on the force plates, Kofi’s right leg pushed 880 newtons to his left leg’s 1,000. He mentioned a sprained ankle a year ago, nothing since.' },
      {
        say: 'Three steps, in order. Keep them in your head: observe, record, refer. Notice that "diagnose" is not on the list.',
        board: {
          title: 'Observe, record, refer',
          lines: [
            'Observe: what did you measure, exactly, and how?',
            'Record: write numbers and conditions, not guesses',
            'Refer: send it to someone who can find the cause',
            'Do not diagnose, and do not scare the athlete',
          ],
        },
      },
      { say: 'Your brain wants to explain. "It is the old ankle." Maybe. But a measurement is not an explanation, and saying more than you know can harm someone.' },
      {
        say: 'Athletic trainers and clinicians keep notes in a standard shape called SOAP. You will use the idea even if you never write the form.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S, subjective: what the athlete says',
            'O, objective: what you measured, with numbers',
            'A, assessment: what you or the clinician think it means',
            'P, plan: what happens next, and who does it',
          ],
        },
      },
      { say: 'In a fitness or student setting you write the S and O, and you leave the A to a licensed professional. That keeps your notes honest.' },
      {
        check: {
          ask: 'Which line belongs in the "objective" part of the note?',
          replies: ['"Kofi probably has a weak ankle."', '"Left leg 1,000 N, right leg 880 N, same crouch, same warm-up."', '"Kofi seems nervous."'],
          right: 1,
          why: 'Objective means measured, with numbers and conditions. A guess about the ankle is an assessment, and "nervous" is an opinion.',
        },
      },
      {
        lab: {
          title: 'Kofi’s retest and the next step',
          at: 2,
          intro: 'Come to the force plates. We will retest Kofi the same way and decide what goes in the note and who it goes to.',
          steps: [
            {
              do: 'Repeat the test the same way',
              see: 'Kofi does the same warm-up and the same crouch. The left leg peaks at 990 newtons and the right at 875. It looks like the first test.',
            },
            {
              do: 'Note what is repeatable',
              ask: 'Two tests agree. What does that tell you?',
              replies: ['The difference is probably real, not a fluke', 'The cause is a ligament injury', 'Nothing yet, since two tests are too few'],
              right: 0,
              why: 'A result that repeats is more likely real. It still does not say why. That is the part a clinician finds out.',
            },
            {
              do: 'Check the symptom question',
              see: 'You ask if the ankle hurts, swells or gives way. Kofi says no pain, but it sometimes feels "less sure" on a landing.',
            },
            {
              do: 'Decide who to tell',
              ask: 'Who is the right person to look at this?',
              replies: ['Kofi’s athletic trainer or a physical therapist', 'Kofi’s teammates', 'No one, since there is no pain'],
              right: 0,
              why: 'A leg gap and an unsure landing are worth a professional’s eyes. Teammates are not the right route, and "no pain" does not rule it out.',
            },
          ],
          record: 'In your own words: what is the difference between "Kofi’s legs differ by 12%" and "Kofi has an unstable ankle"?',
          after: 'The first is a fact you can stand behind. The second is a claim for a professional.',
        },
      },
      { say: 'Notice that a second test did not change the plan. It made the note stronger. Repeat before you refer, when it is quick and safe.' },
      {
        solve: {
          title: 'The size of the gap',
          prompt: 'On another athlete the plates read 1,150 N on the left and 1,000 N on the right. What percent smaller is the weaker leg than the stronger, to the nearest whole percent?',
          answer: 13,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Find the difference first: 1,150 − 1,000.',
            'The difference is 150. Divide by the stronger leg, 1,150, and multiply by 100.',
          ],
          solution: 'Difference = 1,150 − 1,000 = 150 N. 150 ÷ 1,150 = 0.1304, so about 13%. The same pair gives a limb symmetry index of 1,000 ÷ 1,150 = 87%.',
          after: 'About 13 percent. That is over the common 10 percent flag, so it goes in the note.',
        },
      },
      { say: 'Tell the athlete first, calmly and in plain words: what you measured, what is worth checking and what the next step is.' },
      {
        say: 'Privacy matters. In the U.S., clinics follow HIPAA, a health privacy law. Schools have rules too, and a coach keeps results private as well.',
        board: {
          title: 'Sharing results the right way',
          lines: [
            'Tell the athlete first, in plain words',
            'Share with a clinician only with his okay',
            'Do not post or discuss results with others',
            'Keep records safe: a locked file or a password',
          ],
        },
      },
      { say: 'Honesty is the last piece. Report the number you got, including a bad one, and do not round a result in your favor to keep a client happy.' },
      {
        code: {
          title: 'A referral note',
          kind: 'write',
          prompt: 'Write four to six sentences to Kofi’s athletic trainer. Report what you measured with numbers, say what you did not conclude, and ask her to look at it.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'At least 50 words', words: [50, null] },
            { name: 'Mentions Kofi', uses: 'Kofi' },
            { name: 'Gives two numbers', count: '\\d{3}', min: 2 },
            { name: 'Says what was measured', uses: 'measured|tested|force plate', flags: 'i' },
            { name: 'Asks the trainer to look', uses: 'recommend|suggest|ask|could you|please', flags: 'i' },
            { name: 'Does not diagnose', lacks: 'diagnos|torn|fracture|sprain|ligament', flags: 'i' },
          ],
          hints: [
            'Start with who you are and what you measured, with both numbers.',
            'Say what the numbers do and do not show, without naming a cause.',
            'End by asking her to look at him, and offer the test conditions.',
          ],
          solution: 'Hi, I am writing about Kofi. I measured him on the force plates last week and again today, with the same warm-up and crouch each time. His left leg peaked at 990 newtons and his right at 875, about a 12% gap, and it repeated. He reports no pain but says his right ankle feels less sure on landings. I cannot say why the legs differ, so I would like to ask you to look at him. I can send the full test conditions.',
          review: 'Look for numbers with conditions, a statement of what is not concluded, no named cause, and a polite, clear ask.',
          after: 'Facts, honest limits and a clear ask. That is what a clinician wants from a note.',
        },
      },
      { say: 'Read your note once as the receiver. Could she act on it without phoning you? If not, add the missing number or condition.' },
      {
        check: {
          ask: 'A client asks you to keep a worrying test result "just between us." What is the right reply?',
          replies: ['Agree and say nothing to anyone', 'Say you will protect his privacy, and urge him to see a clinician about it', 'Tell his coach right away'],
          right: 1,
          why: 'You keep his information private, and you do not hide a result that needs care. Encourage him to go, and offer to help him prepare.',
        },
      },
      {
        note: {
          prompt: 'Write one fact and one guess about a result you might see in a test. Then say who you would send the guess to.',
          example: 'Fact: right-leg hop was 12% shorter. Guess: an old injury. Send the guess to an athletic trainer.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of the job unit. Now you carry one project from start to finish on your own, with your own body and your own numbers.' },
    ],
    recap: [
      'When a result looks wrong, observe, record and refer. Do not diagnose, and do not scare the athlete.',
      'A SOAP note keeps what the person says, what you measured, what it might mean and the plan apart.',
      'Notes carry measured facts with conditions. Causes are for a licensed professional to assess.',
      'Keep results private, report the number you got and send the athlete to the right professional with his okay.',
    ],
    words: [
      { term: 'objective', means: 'based on measurement, not opinion' },
      { term: 'SOAP note', means: 'a note with four parts: subjective, objective, assessment and plan' },
      { term: 'asymmetry', means: 'a difference between the left and right sides' },
      { term: 'HIPAA', means: 'a U.S. federal law that protects the privacy of health information' },
      { term: 'refer', means: 'to send someone to another professional' },
    ],
    homework: {
      deed: 'Write a SOAP-style note on your own test and a referral note',
      how: '1. Take your push-up, plank or hop test results from lesson 7. 2. Write a short note with four labeled parts: S (what you feel), O (the numbers and conditions), A (leave it blank, since a professional does that) and P (what you will retest and when). 3. Then write a four-sentence referral note about a made-up athlete whose legs differ by 12%: numbers, no named cause, a polite ask. 4. Save both pages in your log folder.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin101-13',
    title: 'Project: plan your own baseline and retest',
    minutes: 12,
    goals: [
      'Choose a small set of measures you can really take',
      'Write a specific goal with a number and a date',
      'Lay out four weeks with a safety check and a place for your data',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your project. You will measure yourself, train a few weeks, measure again and write it up. It is yours to keep.',
        board: {
          title: 'KIN 101 · Lesson 13: Plan the project',
          lines: [
            'The project: a baseline, four weeks, a retest, a report',
            'Lesson 13: plan it',
            'Lesson 14: do it  ·  15: check it',
            'Lesson 16: finish and show it',
          ],
        },
      },
      { say: 'Why this project? It uses everything: screening, a fair test, a log, the guideline and a short honest report. And it gives you something real to show.' },
      {
        say: 'Step one is the measures. Pick three or four, no more. A project that tries to track twelve things dies in week two.',
        board: {
          title: 'Choose your measures',
          lines: [
            'Resting pulse: 3 mornings, averaged',
            'A 12-minute walk or run: distance in meters',
            'Muscular endurance: push-ups (your version) or a plank',
            'Weekly activity minutes, from your log',
            'Optional: sit-and-reach, or a 1-minute stair count',
          ],
        },
      },
      { say: 'Pick tests you can do at home or on a track, with no cost and no gym. If you cannot repeat it in four weeks the same way, drop it.' },
      { say: 'Write each protocol as one line now, such as: knee push-ups, elbows to 90 degrees, stop at the second poor rep. Future you will not remember.' },
      {
        say: 'Step two is the goal. A good goal has a number and a date. "Get fitter" cannot be checked, but a precise goal can be.',
        board: {
          title: 'A goal you can check',
          lines: [
            'Weak: "get fitter"',
            'Better: "raise my 12-minute distance"',
            'Best: "raise it 10% by the end of week 4"',
            'Keep it modest: a month brings small changes',
          ],
        },
      },
      { say: 'A 10 percent gain over four weeks is realistic for someone starting low. For someone already fit, a smaller change, or holding steady, is a fine goal.' },
      { say: 'Write the plan down before you start. A plan written afterward is only a story that fits the numbers.' },
      {
        solve: {
          title: 'Turn a percent goal into a number',
          prompt: 'Your baseline 12-minute distance will be 1,800 m. You set a goal of 10% farther by the retest. How many meters is the target?',
          answer: 1980,
          unit: 'meters',
          hints: [
            'Ten percent of 1,800 is 180.',
            'Add that to the baseline: 1,800 + 180.',
          ],
          solution: '10% of 1,800 is 180. The target is 1,800 + 180 = 1,980 meters. Writing the number down means you will know on retest day whether you reached it.',
          after: '1,980 meters. Now the goal can be checked, and that is what makes it a goal.',
        },
      },
      {
        say: 'Step three is safety. Fill out the PAR-Q+ from lesson nine for yourself. A yes answer means you see a clinician before you begin, not after.',
        board: {
          title: 'Safety and fairness',
          lines: [
            'Complete the PAR-Q+ for yourself first',
            'Stop at chest pain, dizziness, unusual breathlessness or pain',
            'Test only yourself; this is not for coaching others',
            'Same warm-up, route and time of day for both tests',
          ],
        },
      },
      { say: 'Step four is the schedule: baseline in week one, a mid-check at the end of week two, retest in week four, on the same weekday and hour.' },
      {
        lab: {
          title: 'Compare two project plans',
          at: 0,
          intro: 'Come to the demonstration table. Two students have pinned their plans to the board. Read both, and see which one a real person could carry out.',
          steps: [
            {
              do: 'Read the first plan',
              see: 'It says: "I will exercise a lot this month and see if I improve. I will measure my fitness sometime." No numbers, no dates, no safety line.',
            },
            {
              do: 'Read the second plan',
              see: 'It lists three measures, a goal of 10% farther in the 12-minute test by week four, Saturday 9 a.m. for both tests, a PAR-Q+ done, and a 150-minute weekly target with two strength days.',
            },
            {
              do: 'Judge them',
              ask: 'Which plan can you check for success on retest day?',
              replies: ['The first, because it is flexible', 'The second, because it has numbers, dates and a repeatable test', 'Both, since both mention exercise'],
              right: 1,
              why: 'A plan is checkable when it names the measures, the numbers and when you will test. The first cannot fail, which also means it cannot succeed.',
            },
            {
              do: 'Find what the second one lacks',
              ask: 'What small thing would most improve the second plan?',
              replies: ['A backup plan for a bad week', 'A longer list of tests', 'A harder goal'],
              right: 0,
              why: 'Real weeks go wrong. A line saying what you will do on a sick or busy week keeps the project alive. A longer list or harder goal makes it more fragile.',
            },
          ],
          record: 'In your own words: which of your own measures would be hardest to repeat exactly, and how will you handle that?',
          after: 'A plan you can fail is a plan you can learn from.',
        },
      },
      {
        say: 'Write down where the data lives. Use the spreadsheet from lesson ten, one sheet for tests and one for the weekly log. Back it up once a week.',
      },
      {
        note: {
          prompt: 'Write your goal as one sentence with a number and a date, and name the test you will use to check it.',
          example: 'Raise my 12-minute walk-run distance 10% by Saturday of week four, checked on the same track at 9 a.m.',
        },
      },
      {
        check: {
          ask: 'Which project goal is best?',
          replies: ['"Be in great shape"', '"Run more"', '"Raise my 12-minute distance 10% by Saturday of week 4"'],
          right: 2,
          why: 'It has a measure, an amount and a date, so you can tell if you met it. The other two cannot be checked.',
        },
      },
      {
        check: {
          ask: 'You plan to test on a track Saturday morning, but the retest could fall on a rainy Wednesday evening. What is the best choice?',
          replies: ['Test on Wednesday anyway, since it is in the plan', 'Change the date, or retest the same weekday, time and surface as the baseline', 'Skip the retest'],
          right: 1,
          why: 'A fair retest matches the baseline conditions. Moving the date to match is better than changing the surface and the hour.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write six to eight sentences: your measures, your goal with a number and a date, when you will test, one safety step and a backup for a hard week. It can be real or a plan you might use.',
          starter: '',
          tests: [
            { name: 'Six to eight sentences', sentences: [6, 8] },
            { name: 'At least 80 words', words: [80, null] },
            { name: 'Names at least three measures', uses: 'pulse|heart rate|push-up|plank|12-minute|minutes|distance|sit-and-reach', flags: 'i' },
            { name: 'Has a goal with a number', uses: '\\d+\\s*(%|percent|meters|m\\b|bpm|reps|push-ups)', flags: 'i' },
            { name: 'Gives a date or week', uses: 'week|saturday|sunday|monday|friday|date|by ', flags: 'i' },
            { name: 'Includes a safety step', uses: 'PAR-Q|clinician|doctor|stop if|stop when|warm-up', flags: 'i' },
            { name: 'Includes a backup', uses: 'backup|plan b|if i|if it|miss', flags: 'i' },
          ],
          hints: [
            'Start with the measures you picked and why they fit you.',
            'State the goal with a number and a date, like "10% farther by week four."',
            'Close with a safety step, and one line beginning "If I miss a week..."',
          ],
          solution: 'For my project I will track my resting pulse, my 12-minute walk-run distance and how many push-ups I can do on my knees. I will also keep a log of my weekly activity minutes. My goal is to raise my 12-minute distance by 10% by Saturday of week four. I will test on Saturday at 9 a.m. on the school track in week one and again in week four. Before I start I will complete the PAR-Q+, and I will stop at once if I feel chest pain or dizziness. If I miss a week because I am sick or busy, my backup is to repeat the week and move the retest back by seven days.',
          review: 'Look for three or four measures, a goal with a number and a date, a repeatable testing plan, a real safety step and a backup.',
          after: 'That is a project plan. Keep it where you will see it, and change it only on purpose.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson is test day. You will run the baseline, start the log, and learn how to keep the data clean from day one.' },
    ],
    recap: [
      'Pick three or four measures you can repeat exactly, such as resting pulse, a 12-minute test, push-ups and weekly activity minutes.',
      'A goal has a number and a date. A percent goal becomes a target number you can check on retest day.',
      'Complete the PAR-Q+ for yourself, set stop rules, and test only yourself.',
      'Plan the baseline, a mid-check and the retest with the same day, time and route, and add a backup for a hard week.',
    ],
    words: [
      { term: 'baseline', means: 'the starting measurement that later results are compared with' },
      { term: 'retest', means: 'the same test done again, in the same way, later' },
      { term: 'goal', means: 'a specific target with a number and a date' },
      { term: 'repeatable', means: 'able to be done the same way again, so results compare fairly' },
    ],
    homework: {
      deed: 'Write your one-page project plan and finish your PAR-Q+',
      how: '1. Choose three or four measures and write the exact protocol for each in one line. 2. Write your goal with a number and a date, such as 10% farther by the end of week four. 3. Choose a day, time and place for the baseline and the retest. 4. Complete the PAR-Q+ at eparmedx.com; if any answer says to see a clinician, book that first. 5. Write your stop rules and a backup plan for a hard week. 6. Set up a spreadsheet with a Tests sheet and a Weekly Log sheet, and save everything in one folder.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin101-14',
    title: 'Project: run the baseline and start the log',
    minutes: 12,
    goals: [
      'Run your baseline tests safely and in a sensible order',
      'Record every result with its conditions',
      'Keep a weekly activity log without falling behind',
    ],
    steps: [
      {
        say: 'This is test day. You planned in the last lesson, and now you collect the numbers. Nothing here is hard, but every step has a way to go quietly wrong.',
        board: {
          title: 'KIN 101 · Lesson 14: Run the baseline',
          lines: [
            'Before you start: checklist and safety',
            'The order of the tests',
            'Record numbers and conditions at once',
            'Start the weekly log',
          ],
        },
      },
      { say: 'Think of Dana before a test. She does the same things in the same order each time. You are going to do the same.' },
      {
        say: 'First a checklist. Run through it before you start. If any line is a no, wait a day.',
        board: {
          title: 'Test-day checklist',
          lines: [
            'PAR-Q+ done; nothing says see a clinician first',
            'Slept, ate lightly, no hard workout yesterday',
            'No caffeine before the resting measures',
            'Route measured; phone charged; water ready',
            'Someone knows where you are and when you will be back',
          ],
        },
      },
      { say: 'Stop rules apply to every test. Chest pain, dizziness, odd breathlessness or sharp pain means stop and rest. If it does not pass, get care.' },
      {
        say: 'The order matters, as it did for Priya. Quiet measures first, strength next, and the 12-minute test last, when you can afford to be tired.',
        board: {
          title: 'The order of the day',
          lines: [
            '1. Resting pulse (use your 3-morning average)',
            '2. Warm-up: 5 minutes of easy movement',
            '3. Push-ups or plank, to your stop rule',
            '4. Rest 10 minutes, with water',
            '5. 12-minute walk or run; then a 5-minute cool-down',
          ],
        },
      },
      {
        lab: {
          title: 'A model test day on the running frame',
          at: 1,
          intro: 'Come to the running frame. Dana will run through her own test-day routine, so you can see what a clean baseline looks like.',
          steps: [
            {
              do: 'Watch her warm-up',
              see: 'Dana walks, then jogs slowly for five minutes. Her breathing rises a little, and she stretches her calves and hips lightly. The belt is set flat.',
            },
            {
              do: 'Watch her pace in the first minutes',
              see: 'She starts easy and settles. A runner who goes out too fast in the first two minutes tends to fade badly after six.',
            },
            {
              do: 'Choose the better strategy',
              ask: 'What pace strategy gives the fairest 12-minute result?',
              replies: ['Sprint early and hang on', 'A steady, hard-but-sustainable pace, kept even', 'Stop to rest every few minutes'],
              right: 1,
              why: 'An even pace gives your true best for 12 minutes. Going out too fast wastes effort, and stopping makes the result hard to repeat.',
            },
            {
              do: 'Record the result',
              see: 'Dana writes the date, the distance, the time of day, the surface, her warm-up and how it felt: "hard but steady, legs heavy at the end."',
            },
          ],
          record: 'In your own words: what would a different pace plan do to your retest if you used it only the second time?',
          after: 'Plan your pace before you start, and use the same plan on retest day.',
        },
      },
      { say: 'Notice that Dana’s notes took thirty seconds. Make writing them a habit that closes every test, like putting the cap back on a pen.' },
      {
        say: 'On a track the math is easy. A standard outdoor lap is 400 meters. Count full laps, then estimate the last partial lap from the markers.',
        board: {
          title: 'Distance on a track',
          lines: [
            'One outdoor lap: 400 m',
            'Count laps; note the spot where time ends',
            'Distance = laps × 400 + the last bit',
            'A phone app or a measured route works too',
          ],
        },
      },
      { say: 'If you use a phone app, check it once against a known distance, such as a track lap. GPS can drift under trees and near tall buildings.' },
      {
        solve: {
          title: 'Distance and VO₂max from a track',
          prompt: 'A student covers 5 full laps of a 400 m track plus 150 m in 12 minutes. Using `VO₂max = (distance − 504.9) ÷ 44.73`, what is the estimated VO₂max, to one decimal place?',
          answer: 36.8,
          tolerance: 0.2,
          unit: 'mL/kg/min',
          hints: [
            'Distance first: 5 × 400 + 150.',
            'That is 2,150 m. Subtract 504.9, then divide by 44.73.',
          ],
          solution: 'Distance = 5 × 400 + 150 = 2,150 m. Then 2,150 − 504.9 = 1,645.1, and 1,645.1 ÷ 44.73 = 36.8 mL/kg/min.',
          after: '36.8. Write the distance and the estimate in your log together.',
        },
      },
      { say: 'Test in comfortable weather and drink water. Heat makes the same effort cover less ground and can make a test unsafe.' },
      { say: 'Now the weekly log. This is the habit that makes the project work. Write each bout the same day, while you remember it.' },
      {
        say: 'One line per bout is enough. Add it up on Sunday, the same way as in lesson eight.',
        board: {
          title: 'The weekly log',
          lines: [
            'Date · Activity · Minutes · Talk-test level',
            'Mark strength days with an S',
            'Sunday: moderate + 2 × vigorous = the week',
            'Write the total in your Tests sheet, row by week',
          ],
        },
      },
      {
        solve: {
          title: 'Total a week from the log',
          prompt: 'A log shows minutes of moderate activity by day, Monday to Sunday: 20, 0, 30, 15, 0, 40, 25. How many moderate minutes in all?',
          answer: 130,
          unit: 'minutes',
          hints: [
            'Add all seven numbers.',
            '20 + 0 + 30 + 15 + 0 + 40 + 25.',
          ],
          solution: '20 + 0 = 20; + 30 = 50; + 15 = 65; + 0 = 65; + 40 = 105; + 25 = 130 moderate minutes. That is 20 short of 150, which is a normal first week.',
          after: '130. Twenty short in week one is fine. The log is for learning.',
        },
      },
      {
        check: {
          ask: 'During your 12-minute test you feel chest tightness and dizziness. What is the right move?',
          replies: ['Slow down but keep going to finish the 12 minutes', 'Stop right away and rest, and get care if it does not pass', 'Speed up to get it over with'],
          right: 1,
          why: 'Chest tightness or dizziness is a stop signal. You can retest another day, but you should not push through it.',
        },
      },
      {
        check: {
          ask: 'You forgot to record yesterday’s workout details. What is the best fix?',
          replies: ['Skip it and move on', 'Write it today and label it "recalled, not logged same day"', 'Invent the numbers to look consistent'],
          right: 1,
          why: 'An honest late entry, labeled as such, keeps the log true. Inventing numbers damages the one thing the project is worth.',
        },
      },
      {
        note: {
          prompt: 'After your baseline, write three lines: what you measured, one thing that surprised you and one thing you will do differently on retest day.',
          example: 'Pulse 68, 12-minute distance 1,900 m, 11 knee push-ups. I started too fast. On retest I will pace the first two minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you look at the data you have collected, find what the numbers say and change one thing in your plan on purpose.' },
    ],
    recap: [
      'Run through a checklist before testing, and if any line is a no, wait a day.',
      'Order the day: resting measures, warm-up, strength, rest, then the 12-minute test last.',
      'Pace the test evenly and record the result with its conditions the same day.',
      'Keep a weekly log, total it on Sunday, and label any late entry honestly.',
    ],
    words: [
      { term: 'checklist', means: 'a list of steps you tick off before starting' },
      { term: 'warm-up', means: 'easy movement that prepares the body before hard effort' },
      { term: 'pacing', means: 'spreading your effort evenly across a test' },
      { term: 'cool-down', means: 'easy movement after hard effort to let the body settle' },
      { term: 'log', means: 'a dated record of what you did and measured' },
    ],
    homework: {
      deed: 'Run your baseline day and log the first week',
      how: '1. Go through the test-day checklist. If any line is a no, wait a day. 2. Warm up for five minutes, do your push-up or plank test to your stop rule, rest ten minutes, then do the 12-minute walk or run at an even pace, and cool down. 3. Record every result in your sheet with the date, time of day, surface and a note on how it felt. 4. Start the weekly log and write each activity the day you do it. 5. Add up the first week on Sunday. Stop at any chest pain, dizziness or sharp pain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin101-15',
    title: 'Project: read your data and improve the plan',
    minutes: 12,
    goals: [
      'Compare what you planned with what you actually did',
      'Find the one change most likely to help',
      'Write a short, honest note on what you changed and why',
    ],
    steps: [
      {
        say: 'You are now a couple of weeks in. You have numbers. Today you read them honestly, which is harder than it sounds, and decide on one change.',
        board: {
          title: 'KIN 101 · Lesson 15: Check and improve',
          lines: [
            'Plan versus actual',
            'Find the real reason for a gap',
            'Change one thing, on purpose',
            'Write down what you changed and why',
          ],
        },
      },
      { say: 'Professionals review on a schedule: a trainer every few weeks, a coach every block. You are doing the same thing for yourself.' },
      {
        say: 'First measure how well you followed your own plan. We call it adherence: the sessions done divided by the sessions planned, as a percent.',
        board: {
          title: 'Adherence',
          lines: [
            'Adherence = done ÷ planned × 100',
            'Example: 9 of 12 planned sessions → 75%',
            'Look at weekly minutes too, not only sessions',
            'Compare to your 150-minute and 2-strength-day goals',
          ],
        },
      },
      { say: 'Low adherence is not a moral failing. It is information about the plan, and a plan that does not fit your week is a weak plan.' },
      {
        solve: {
          title: 'Your adherence',
          prompt: 'You planned 12 sessions in the first two weeks and did 9. What is your adherence as a percent?',
          answer: 75,
          unit: '%',
          hints: [
            'Divide the sessions done by the sessions planned.',
            '9 ÷ 12 is 0.75. Multiply by 100.',
          ],
          solution: '9 ÷ 12 = 0.75, so adherence is 75%. Three sessions were missed, and the useful question is why.',
          after: '75 percent. Now find out what happened to the other three.',
        },
      },
      { say: 'A session done at half length still counts. Track minutes as well as sessions, so a short day is never scored as zero.' },
      {
        say: 'Find the reason, not the excuse. Look at the days you missed. Is there a pattern: a day of the week, a time, a mood, a place?',
        board: {
          title: 'Reasons plans fail',
          lines: [
            'The time of day clashes with something fixed',
            'The session is too long for a busy day',
            'The activity feels like a chore',
            'Soreness, poor sleep or a cold',
            'Starting too big, too fast',
          ],
        },
      },
      {
        lab: {
          title: 'Read a messy log',
          at: 0,
          intro: 'Come to the demonstration table. Jess has pinned her three-week log to the board. Look for what the numbers say that she has not noticed.',
          steps: [
            {
              do: 'Read Jess’s weekly totals',
              see: 'Moderate-equivalent minutes: week one 90, week two 110, week three 130. She planned 150 each week. Strength days: 1, 1, 2.',
            },
            {
              do: 'Read her notes column',
              see: 'Most missed sessions are Tuesday and Thursday evenings. Her notes say "late class, tired." Her Saturday and Sunday sessions were all completed.',
            },
            {
              do: 'Name the pattern',
              ask: 'What does her log suggest about her plan?',
              replies: ['Weekday evenings do not work, so move sessions to mornings or weekends', 'She lacks willpower', 'Exercise does not suit her'],
              right: 0,
              why: 'The misses cluster on late-class evenings. The plan, not her character, is the problem. Change the time and the same person succeeds.',
            },
            {
              do: 'Choose one change',
              ask: 'Which single change is best for Jess?',
              replies: ['Add three more sessions a week', 'Shift Tuesday and Thursday to a 20-minute lunchtime walk', 'Drop strength days'],
              right: 1,
              why: 'A shorter session at a time she can keep fits her real week. More sessions would fail the same way, and strength days are part of the guideline.',
            },
          ],
          record: 'In your own words: what pattern, if any, do you see in your own log so far?',
          after: 'Change one thing at a time. Then you will know what worked.',
        },
      },
      { say: 'Why only one change? If you change five things and improve, you do not know which one helped. If you fail, you do not know which one hurt.' },
      { say: 'Write the change as a sentence with a number in it. "Try harder" cannot be checked, but "walk 20 minutes at lunch" can.' },
      {
        say: 'When you add to the plan, add slowly. Coaches use a rule of thumb of about ten percent more a week, and it is a guide, not a law.',
        board: {
          title: 'Adding load safely',
          lines: [
            'About 10% more per week is a common guide',
            'Add time first, then intensity, never both at once',
            'Pain is a stop sign, not a challenge',
            'Every fourth week, hold steady or back off a little',
          ],
        },
      },
      {
        solve: {
          title: 'Is this a safe step?',
          prompt: 'Jess did 110 minutes last week and plans 130 this week. By what percent does she plan to increase, to one decimal place?',
          answer: 18.2,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The increase is 130 − 110.',
            'The increase is 20. Divide by last week, 110, and multiply by 100.',
          ],
          solution: 'Increase = 130 − 110 = 20. 20 ÷ 110 = 0.1818, so about 18.2%. That is above the common 10% guide, so a smaller step like 120 would be gentler.',
          after: '18.2 percent. A step to 120 would be nearer the rule of thumb.',
        },
      },
      { say: 'Not every measure moves at once or at the same speed, and a short test can be a little noisy.' },
      {
        check: {
          ask: 'Your resting pulse average has dropped from 70 to 66 in three weeks, but your 12-minute distance is unchanged. What is a fair reading?',
          replies: ['The program failed', 'A small improvement may be showing in one measure, and it is early to judge the rest', 'Your watch is broken'],
          right: 1,
          why: 'Measures change at different speeds, and resting pulse can move before distance does. Three weeks is short, so keep the plan and watch the trend.',
        },
      },
      {
        check: {
          ask: 'You missed two weeks because of a cold. What is the best plan for week three?',
          replies: ['Make up all the missed minutes at once', 'Restart gently at about half the planned load and rebuild', 'Quit the project'],
          right: 1,
          why: 'After an illness, return gradually. A rebuild avoids setbacks, and the project can move its retest date back.',
        },
      },
      { say: 'Be kind and exact in your note. You are your own coach, and a good coach names the problem without blaming the person.' },
      {
        code: {
          title: 'Write your improvement note',
          kind: 'write',
          prompt: 'Write four to six sentences about your own project or a pretend one: what the data showed, the reason you think a gap happened, the one change you will make and how you will know it worked.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'At least 60 words', words: [60, null] },
            { name: 'Uses at least one number', count: '\\d+', min: 2 },
            { name: 'Gives a reason for the gap', uses: 'because|reason|pattern|due to', flags: 'i' },
            { name: 'Names one change', uses: 'change|move|switch|shorten|add|replace', flags: 'i' },
            { name: 'Says how you will know it worked', uses: 'will know|check|measure|if my|compare', flags: 'i' },
          ],
          hints: [
            'Start with what the numbers show, with at least two of them.',
            'Name the reason you think it happened, and say "because."',
            'End with one change and the number you will watch.',
          ],
          solution: 'In two weeks I completed 9 of 12 planned sessions, which is 75 percent. My weekly minutes were 90 and 110, short of my 150 goal. The pattern is that I missed Tuesday and Thursday evenings because I had late classes and no energy. I will change those two sessions to a 20-minute walk at lunch instead of a 40-minute workout at night. I will know it worked if my adherence reaches 90 percent next week and my weekly minutes rise above 120.',
          review: 'Look for real numbers, a believable reason from the pattern, one specific change and a way to check it.',
          after: 'Specific data, one change and a way to check. That is how a professional writes a review.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why change only one thing in a plan at a time?',
          look: ['one', 'know', 'which', 'helped', 'change', 'test'],
          model: 'If you change several things at once, you cannot tell which one helped or hurt. Changing one thing lets you see its effect and keep what works.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson is the finish. You retest, work out the change, and shape the whole project into one page and a line for your résumé.' },
    ],
    recap: [
      'Adherence is sessions done divided by sessions planned, times 100. Low adherence is information about the plan.',
      'Look for a pattern in the missed days before you blame yourself, then change one thing.',
      'Add load slowly: about 10 percent more per week is a common guide, with time before intensity.',
      'After illness, restart gently. Write down what you changed and how you will know it worked.',
    ],
    words: [
      { term: 'adherence', means: 'how closely you followed your plan, as a percent of sessions done' },
      { term: 'pattern', means: 'something that repeats in your data, like missing the same day' },
      { term: 'progression', means: 'the gradual increase of effort or time as the body adapts' },
      { term: 'review', means: 'a planned look back at the data to decide what to change' },
    ],
    homework: {
      deed: 'Review your first weeks and change one thing in your plan',
      how: '1. Total each week’s minutes and strength days from your log. 2. Work out your adherence: sessions done divided by sessions planned, times 100. 3. Look at the days you missed and write the pattern you see. 4. Choose one change and write it as a sentence with a number, such as "move Tuesday’s session to 20 minutes at lunch." 5. Write the improvement note (four to six sentences) and save it with your log. If you feel unwell or have pain, rest and do not push the plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin101-16',
    title: 'Project: finish, show it and use it',
    minutes: 13,
    goals: [
      'Retest the same way and work out each change honestly',
      'Write a one-page report with its limits stated',
      'Turn the project into a résumé line and an interview answer',
    ],
    steps: [
      {
        say: 'The last lesson of the course. You planned it, did it and fixed it. Now you finish it, which means a fair retest and an honest page.',
        board: {
          title: 'KIN 101 · Lesson 16: Finish and show it',
          lines: [
            'Retest the same way',
            'Work out the changes',
            'One page: what you did, found and learned',
            'A résumé line and an interview answer',
          ],
        },
      },
      { say: 'Most people stop a project at the last step, and the last step is the one that gets noticed. A finished page beats a perfect plan nobody saw.' },
      {
        say: 'Retest on the day you planned, with everything matched: warm-up, route, pace plan, time of day. Then use the same two formulas from lesson ten.',
        board: {
          title: 'Retest and compare',
          lines: [
            'Match the baseline: warm-up, route, hour, pace plan',
            'Change = retest − baseline',
            'Percent change = change ÷ baseline × 100',
            'Use the same stop rules as before',
          ],
        },
      },
      {
        solve: {
          title: 'Your percent change',
          prompt: 'A student’s baseline 12-minute distance was 1,900 m, and the retest was 2,050 m. What is the percent change, to one decimal place?',
          answer: 7.9,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Change first: 2,050 − 1,900.',
            'The change is 150. Divide by the baseline, 1,900, then multiply by 100.',
          ],
          solution: 'Change = 2,050 − 1,900 = 150 m. 150 ÷ 1,900 = 0.0789, so 7.9%. If the goal was 10%, the student fell a little short, and that is still a real, honest result.',
          after: '7.9 percent. Close to the goal, and a finding either way.',
        },
      },
      { say: 'Hit the goal or miss it, report it plainly. Employers trust "I fell short, and here is why" more than padded numbers.' },
      {
        say: 'Next, the page. A one-page report has five parts, and each can be two or three sentences. Copy the shape.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and dates',
            'Goal and methods: what you measured and how',
            'Results: a small table or chart of baseline and retest',
            'What changed and why you think so',
            'Limits and next step',
          ],
        },
      },
      { say: 'Limits are not an apology. They show you understand evidence. One person over four weeks says little about others, and only hints about you.' },
      { say: 'Keep the raw log with the report. Anyone who doubts a number can look, and you can check yourself later.' },
      {
        lab: {
          title: 'Grade two result summaries',
          at: 0,
          intro: 'Come to the demonstration table. Two summaries are pinned up from past students. Read both and decide which one an employer would trust.',
          steps: [
            {
              do: 'Read the first summary',
              see: 'It says: "My fitness improved massively and my program works. Everyone should do it." No numbers, no conditions.',
            },
            {
              do: 'Read the second summary',
              see: 'It says: "My 12-minute distance rose from 1,900 m to 2,050 m, up 7.9%, on the same track and hour. One person, four weeks, so this may partly be practice with the test."',
            },
            {
              do: 'Judge the claims',
              ask: 'Which summary is more trustworthy?',
              replies: ['The first, because it is confident', 'The second, because it gives numbers, conditions and limits', 'Neither can be judged'],
              right: 1,
              why: 'The second reports measurements, says how they were made and admits what they cannot show. Confidence without evidence is not evidence.',
            },
            {
              do: 'Spot the overreach',
              ask: 'What is wrong with "Everyone should do my program"?',
              replies: ['Nothing, it is motivating', 'One person over four weeks cannot show what works for everyone', 'It is too short'],
              right: 1,
              why: 'A single trial on one person cannot say what works for others. A careful report claims only what its data can support.',
            },
          ],
          record: 'In your own words: write one limit of your own project that you would put on the page.',
          after: 'Stating a limit makes your result more believable, not less.',
        },
      },
      {
        say: 'Now the résumé. A good line has a strong verb, what you did and a number. Keep it truthful and short, and say "self-directed" when it was.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + the number',
            '"Designed and ran a 4-week self-study of fitness change:',
            'tracked pulse, a 12-minute test and weekly activity;',
            'raised distance 7.9% (1,900 m to 2,050 m)."',
            'Never claim a license, a certification or clients you never had',
          ],
        },
      },
      { say: 'Be careful with titles. A self-study is not a clinical trial, and you are not a trainer yet. Describe the work you did, in the words that are true.' },
      {
        say: 'In an interview you tell the story in four beats: the situation, the task, what you did and the result. Interviewers call it the STAR method.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: what was going on',
            'Task: what you set out to do',
            'Action: what you did, step by step',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      { say: 'Ask one honest reader to look it over: a teacher, a coach, a family member. Fix what confuses them, since a report is for readers.' },
      {
        check: {
          ask: 'Your retest came out lower than your baseline. What is the best way to report it?',
          replies: ['Leave it out of the report', 'State the lower number, give likely reasons and say what you would change', 'Retest until the number looks better'],
          right: 1,
          why: 'An honest report keeps the real result and learns from it. Hiding or re-running until it looks good destroys the trust the project is meant to earn.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: ['"Personal trainer in training"', '"Interested in fitness and health"', '"Ran a 4-week self-study; raised 12-minute distance 8% with a logged plan"'],
          right: 2,
          why: 'It uses a verb, names the work and gives a number. The first claims a role you do not have, and the second says nothing specific.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you answer "Tell me about a project you finished" using your fitness project?',
          look: ['goal', 'baseline', 'retest', 'result', 'learned', 'plan'],
          model: 'I set a goal, measured a baseline, followed a four-week plan and retested the same way. My distance rose by a few percent, and I learned that the plan failed when I scheduled evenings I could not keep.',
        },
      },
      {
        code: {
          title: 'Write your summary and résumé line',
          kind: 'write',
          prompt: 'Write four to six sentences: the summary paragraph of your project (with a baseline and retest number, a limit) and finish with one résumé line starting with a verb. Use real or sample numbers.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'At least 60 words', words: [60, null] },
            { name: 'Gives a baseline and a retest number', count: '\\d{3,4}', min: 2 },
            { name: 'Gives a percent change', uses: '\\d+(\\.\\d+)?\\s*(%|percent)', flags: 'i' },
            { name: 'States a limit', uses: 'limit|one person|only|may partly|small|not prove|cannot show', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'prove[sd]? that|everyone should|guarantee|massive', flags: 'i' },
          ],
          hints: [
            'State the baseline and retest numbers, then the percent change.',
            'Add one honest limit, like "one person, four weeks."',
            'End with a line that starts with a verb, like "Designed and ran..."',
          ],
          solution: 'For four weeks I tracked my resting pulse, a 12-minute distance test and my weekly activity minutes. My distance rose from 1,900 m to 2,050 m, a change of 7.9 percent, tested on the same track and hour. This is one person over a short time, so part of the gain may be practice with the test. I reached 85 percent of my planned sessions, and I learned that morning sessions fit my week best. Designed and ran a 4-week self-study of fitness change, raising 12-minute distance 7.9 percent with a logged, adjusted plan.',
          review: 'Look for real numbers, a percent change, an honest limit, no overclaiming and a résumé line that starts with a verb.',
          after: 'Plain, honest and specific. That is a line worth putting on a résumé.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Where next? KIN 201 explains why your numbers moved, KIN 202 is biomechanics and KIN 301 is professional testing and programs. Keep your folder.',
      },
    ],
    recap: [
      'Retest with everything matched, then work out the change and percent change from your baseline.',
      'A one-page report has a title, goal and methods, results, what changed and its limits.',
      'State limits plainly: one person over a short time may reflect practice with the test and does not show what works for everyone.',
      'A résumé line is a verb, the work and a number. Tell the interview story as situation, task, action and result.',
    ],
    words: [
      { term: 'limitation', means: 'a reason your result may not mean as much as it seems' },
      { term: 'self-study', means: 'a project you design and carry out on your own' },
      { term: 'portfolio', means: 'a folder of your work that you can show to others' },
      { term: 'STAR method', means: 'telling a story as situation, task, action and result' },
      { term: 'overclaim', means: 'saying more than your evidence supports' },
    ],
    homework: {
      deed: 'Retest, write the one-page report and a résumé line',
      how: '1. Retest using your baseline protocol on the planned day, time and route, and the same stop rules. 2. Work out the change and percent change for each measure. 3. Write a one-page report: title and dates, goal and methods, a small table or chart, what changed, and limits. 4. Write a résumé line with a verb, the work and a number, and a 60-second STAR answer. 5. Put the report, your log and the line in one portfolio folder, and show it to one person who would give honest feedback.',
      link: 'https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lab uses force plates to measure how hard a runner pushes into the ground on each step. Which subfield is this?',
    replies: ['Sport management', 'Motor learning', 'Biomechanics', 'Athletic training'],
    right: 2,
    why: 'Measuring forces and the motion of the body is biomechanics. Motor learning would ask how the runner learned the stride, and physiology would ask how the body fuels it.',
  },
  {
    ask: 'A study asks whether kids learn to throw better from many varied throws or from one repeated throw. Which subfield asks that?',
    replies: ['Motor learning', 'Exercise physiology', 'Biomechanics', 'Sports medicine'],
    right: 0,
    why: 'How people learn and improve a skill, and what practice works best, is motor learning. Physiology studies the body’s response to exercise, not the learning of a skill.',
  },
  {
    ask: 'An adult does 200 minutes of brisk walking and one day of weight training each week. Which part of the U.S. guidelines does the plan miss?',
    replies: ['Aerobic minutes: it needs at least 300', 'Vigorous minutes: it needs at least 75', 'Muscle strengthening on 2 or more days', 'Nothing, it meets every part'],
    right: 2,
    why: 'The 200 minutes of moderate activity is inside the 150–300 range. But strengthening is advised on 2 or more days a week, and the plan has one.',
  },
  {
    ask: 'While jogging, you can say only a few words before you need to breathe. Which intensity is that?',
    replies: ['Vigorous', 'Light', 'Moderate', 'Resting'],
    right: 0,
    why: 'A few words per breath is the talk test for vigorous effort. At moderate effort you can talk but not sing.',
  },
  {
    ask: 'Jordan jogs hard for 30 minutes on 2 days. Counting a vigorous minute as 2 moderate minutes, how many moderate-equivalent minutes is that?',
    replies: ['60', '90', '150', '120'],
    right: 3,
    why: '2 × 30 = 60 vigorous minutes, and they count double, so 120 moderate-equivalent minutes. Jordan is 30 short of the 150 minimum.',
  },
  {
    ask: 'You count 38 pulse beats in 30 seconds while sitting calmly. What is your resting heart rate?',
    replies: ['19 bpm', '38 bpm', '114 bpm', '76 bpm'],
    right: 3,
    why: 'Thirty seconds is half a minute, so double the count: 38 × 2 = 76 bpm. That is in the typical adult range of 60–100.',
  },
  {
    ask: 'A resting blood pressure reads 136/84. By the 2017 U.S. adult categories, which is it?',
    replies: ['Stage 1 high blood pressure', 'Normal', 'Elevated', 'Stage 2 high blood pressure'],
    right: 0,
    why: 'A top number of 130–139 or a bottom number of 80–89 is stage 1. One reading is not a diagnosis, so a clinician would repeat it on other days.',
  },
  {
    ask: 'A person scores well on push-ups but cannot touch their toes. What does that suggest about their fitness?',
    replies: ['They are unfit overall', 'Their muscular endurance is good but flexibility is limited', 'Their heart is weak', 'Their body composition is poor'],
    right: 1,
    why: 'Push-ups test muscular endurance and a reach test measures flexibility. Fitness has several parts, and one person can be strong in one and weak in another.',
  },
  {
    ask: 'Which credential is a legal permission from a state, not an exam from a private organization?',
    replies: ['A CPR card', 'A personal training certificate', 'A physical therapist license', 'A bachelor’s degree'],
    right: 2,
    why: 'A license is legal permission from a state to practice. Certificates and degrees are awarded by private bodies or colleges, and no state grants them permission to practice.',
  },
  {
    ask: 'A 16-year-old wants a plan that meets the activity guideline for ages 6–17. Which is closest?',
    replies: ['150 minutes a week, any intensity', '60 minutes a day, with vigorous days and strength and bone work on 3 days', '30 minutes a day, mostly walking', '300 minutes of strength work'],
    right: 1,
    why: 'Youth need 60 minutes or more daily, with vigorous activity and muscle- and bone-strengthening on at least 3 days a week. The adult number of 150 minutes is too little for teens.',
  },
  {
    ask: 'Three resting systolic readings taken on different mornings are 118, 124 and 121. What is the average systolic?',
    replies: ['118', '121', '124', '363'],
    right: 1,
    why: 'Add them and divide by 3: 118 + 124 + 121 = 363, and 363 ÷ 3 = 121. Averaging smooths out a day that read a bit high or low.',
  },
  {
    ask: 'You measured blood pressure right after drinking coffee and rushing to class, and it read high. What is the best next step?',
    replies: ['Treat it as your true resting pressure', 'Call it normal and skip it', 'Rest 5 quiet minutes and measure again, noting the first reading', 'Exercise to bring it down'],
    right: 2,
    why: 'Caffeine and rushing raise pressure for a short time. Rest and remeasure, and keep the first reading in the log with a note that explains it.',
  },
  {
    ask: 'A 35-year-old has a resting pulse of 55. Use max = 220 − age and target = resting + (% × reserve). What is the heart rate at 60% of reserve?',
    replies: ['111 bpm', '78 bpm', '185 bpm', '133 bpm'],
    right: 3,
    why: 'Max is 185, reserve is 185 − 55 = 130, and 60% of 130 is 78. Add resting pulse: 55 + 78 = 133 bpm.',
  },
  {
    ask: 'On a hop test a person’s two legs jump 720 cm and 800 cm of total distance. What is the limb symmetry index?',
    replies: ['90%', '10%', '80%', '111%'],
    right: 0,
    why: 'Weaker over stronger: 720 ÷ 800 = 0.90, or 90%. Always put the smaller number on top.',
  },
  {
    ask: 'Someone walks briskly for 30 minutes on 3 days, and runs hard for 20 minutes on 2 days. Counting vigorous minutes double, how many moderate-equivalent minutes is that?',
    replies: ['110', '170', '130', '210'],
    right: 1,
    why: 'Moderate: 3 × 30 = 90. Vigorous: 2 × 20 = 40 minutes, doubled to 80. The total is 90 + 80 = 170, above the 150 minimum.',
  },
  {
    ask: 'An inactive client with diabetes tells you about chest pain on stairs. What should a trainer do first?',
    replies: ['Ask for a clinician’s clearance before any testing', 'Start with a maximal fitness test', 'Tell him which medicine to take', 'Wait a month and test him'],
    right: 0,
    why: 'Inactive, with a known metabolic condition and a symptom, means clearance comes first. A trainer does not test hard, diagnose or advise on medicine.',
  },
  {
    ask: 'Which line belongs in the "objective" part of a note about an athlete’s test?',
    replies: ['He probably has a weak ankle', 'He seems unmotivated', 'He should rest for a week', 'Left 1,000 N, right 880 N, same warm-up and crouch'],
    right: 3,
    why: 'Objective means measured, with numbers and conditions. The other lines are guesses, impressions or advice, which belong elsewhere or to a professional.',
  },
  {
    ask: 'A project baseline distance was 1,600 m and the retest was 1,760 m. What is the percent change?',
    replies: ['6%', '9%', '10%', '11%'],
    right: 2,
    why: 'Change = 1,760 − 1,600 = 160 m. 160 ÷ 1,600 = 0.10, so 10%. Always divide by the baseline, not the new number.',
  },
  {
    ask: 'A PE class has 5 teams of 4 students, and in a relay only one student per team runs at a time. What share of the class is moving at any moment?',
    replies: ['5%', '25%', '50%', '80%'],
    right: 1,
    why: 'Five runners out of 20 students is 5 ÷ 20 = 0.25, or 25%. Redesigning with smaller groups or shorter waits would raise it.',
  },
  {
    ask: 'Which sentence would an employer trust most in a summary of a four-week self-study?',
    replies: ['"My program works and everyone should use it."', '"I got massively fitter."', '"Distance rose 7.9% on the same track, but this is one person and may partly be practice."', '"I am now a trainer."'],
    right: 2,
    why: 'It gives a measured result, says how it was taken and states the limit. The others overclaim or say nothing checkable.',
  },
];
