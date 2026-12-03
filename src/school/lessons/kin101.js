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
];
