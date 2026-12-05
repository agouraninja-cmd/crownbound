// NURS 302 — Maternal & Child Health. Professor Meera Tiwari, the Nursing Ward
// (the Teaching Infirmary at Heartsease). Pregnancy and prenatal care; labor,
// birth and the newborn; infants, children and growth; pediatric safety and
// family teaching — nursing care of a family from the first prenatal visit to
// the school-age child, as it is practiced in the U.S. today. Its stations: 0 the
// demonstration table (the prenatal visit with Rina, the newborn simulator, the
// growth chart), 1 the patient bed (Mr. Alder, not used here), 2 the medication
// cart (Caleb, the pediatric dose check). Doses and ranges here teach the idea;
// a nurse always follows the order, a drug reference and the hospital’s policy.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs302-1',
    title: 'Pregnancy and prenatal care',
    minutes: 13,
    goals: [
      'Date a pregnancy and read a history in gravida and para',
      'Say what is checked at a prenatal visit and why',
      'Teach what a pregnant patient should do, avoid and report',
    ],
    steps: [
      {
        say: 'Welcome to the Nursing Ward. Starting today you care for two people at once, and often a whole family. We begin before the baby is born.',
        board: {
          title: 'NURS 302 · Lesson 1: Pregnancy and prenatal care',
          lines: [
            'Dating a pregnancy: weeks, trimesters, due date',
            'Gravida and para: a history in two numbers',
            'The prenatal visit: what we check',
            'Teaching: what to do, avoid and report',
          ],
        },
      },
      { say: 'Prenatal care works because small checks catch big problems early. A blood pressure here, a lab there, and a bad outcome is often prevented.' },
      {
        say: 'A pregnancy is counted in weeks from the first day of the last menstrual period, the LMP, not from conception. That adds about two weeks.',
        board: {
          title: 'Counting a pregnancy',
          lines: [
            'Gestational age = weeks since the first day of the LMP',
            'Full pregnancy: about 40 weeks (280 days)',
            'First trimester: up to 13 weeks 6 days',
            'Second: 14 weeks to 27 weeks 6 days',
            'Third: 28 weeks until birth',
          ],
        },
      },
      { say: 'Term does not mean exactly 40. Birth at 39 to 40 weeks 6 days is full term. Before 37 weeks is preterm, and 42 weeks or later is post-term.' },
      {
        say: 'To estimate the due date, use Naegele’s rule: take the LMP, count back three months, then add seven days. It is an estimate, not a promise.',
        board: {
          title: 'Naegele’s rule',
          lines: [
            'LMP − 3 months + 7 days = due date',
            'Example: LMP Jan 1 → Oct 1 → Oct 8',
            'Close to adding 280 days to the LMP, give or take a few',
            'Early ultrasound may adjust the date',
            'Most babies arrive within 2 weeks of it',
          ],
        },
      },
      {
        solve: {
          title: 'Find the due date',
          prompt: 'A patient’s last menstrual period began on March 10. Using Naegele’s rule, her due date falls in December. On what day of the month?',
          answer: 17,
          unit: 'December',
          hints: [
            'Count back three months from March 10. March, February, January… which month and day do you land on?',
            'March 10 back three months is December 10 of the year before. Now add seven days.',
          ],
          solution: 'March 10 minus 3 months is December 10. Plus 7 days is December 17. The due date is December 17 of the next year.',
          after: 'Now you can answer the first question every mother is asked: when are you due?',
        },
      },
      {
        say: 'Next, the shorthand every chart uses. Gravida is how many times she has been pregnant, counting this one. Para is births at 20 weeks or later.',
        board: {
          title: 'Gravida and para',
          lines: [
            'G = pregnancies, including the current one',
            'P (para) = births at 20 weeks or later (twins count once)',
            'GTPAL splits para: Term, Preterm; then Abortions, Living',
            'Losses before 20 weeks are “A”: miscarriages count',
            'Example: G3 T1 P0 A1 L1 (G3 and P1 in two numbers)',
          ],
        },
      },
      {
        check: {
          ask: 'A woman is pregnant now. She had twins at 38 weeks and one miscarriage at 10 weeks. What are her gravida and para?',
          replies: ['G2 P2', 'G3 P1', 'G3 P2', 'G4 P1'],
          right: 1,
          why: 'Three pregnancies in all: the twins, the miscarriage and this one, so G3. Para counts births past 20 weeks, and twins are one birth, so P1.',
        },
      },
      { say: 'A typical schedule: a visit every 4 weeks until 28 weeks, every 2 weeks until 36, then weekly until birth. High-risk patients come more often.' },
      { say: 'At each visit the nurse checks weight, blood pressure, urine for protein and sugar, the size of the uterus, and the baby’s heartbeat.' },
      {
        lab: {
          title: 'A prenatal visit',
          at: 0,
          intro: 'Come to the demonstration table. Our simulator is playing Rina, 34 weeks along, here for her routine visit. Work through it.',
          steps: [
            {
              do: 'Read her chart',
              see: 'Rina, age 29. G2 P1. Due in six weeks. Every earlier visit was normal, including her last blood pressure, 112/70.',
            },
            {
              do: 'Take her blood pressure',
              ask: 'It reads 148/94. What is the best next step?',
              replies: [
                'Write it down and see her next visit',
                'Tell her stress is normal in pregnancy',
                'Recheck her seated and rested, then report the readings',
              ],
              right: 2,
              why: 'After 20 weeks, 140/90 or higher is a warning for preeclampsia. Recheck properly to rule out a bad reading, then report. Never wait.',
            },
            {
              do: 'Measure her fundal height',
              ask: 'The tape from her pubic bone to the top of the uterus reads 34 cm. At 34 weeks, what does that mean?',
              replies: ['On track: within about 2 cm of her weeks', 'The baby is too big', 'The baby is too small'],
              right: 0,
              why: 'From about 20 weeks, fundal height in centimeters roughly equals weeks of pregnancy, give or take 2. A tape of 34 cm at 34 weeks is a match.',
            },
            {
              do: 'Listen with the Doppler',
              see: 'A fast, galloping swish fills the room. You count 148 beats a minute. A baby’s normal range is 110 to 160.',
            },
            {
              do: 'Ask what she has noticed',
              ask: 'She has had a headache for two days, sees sparkles, and her face looks puffy. What do you do?',
              replies: [
                'Report to the provider right away: headache, vision change and high pressure together',
                'Suggest rest and a recheck next week',
                'Give her acetaminophen and let her go home',
              ],
              right: 0,
              why: 'A high pressure with a headache and vision changes can mean preeclampsia, which can turn dangerous fast. It cannot wait for next week.',
            },
          ],
          record: 'In your own words: which three findings, taken together, worried you about Rina?',
          after: 'No one number was the problem. The pattern was. Spotting a pattern is what prenatal nursing is.',
        },
      },
      {
        check: {
          ask: 'A pregnant patient is Rh-negative and her partner is Rh-positive. Which treatment is given because she is Rh-negative?',
          replies: ['A Tdap vaccine', 'A glucose challenge test', 'An Rh immune globulin injection', 'Nothing until labor'],
          right: 2,
          why: 'Her body could make antibodies against an Rh-positive baby’s blood. The injection, given about 28 weeks and again after birth if the baby is Rh-positive, prevents it.',
        },
      },
      {
        say: 'Now teaching. These are things you will say to nearly every pregnant patient, in plain words, more than once.',
        board: {
          title: 'Teach every pregnant patient',
          lines: [
            'Folic acid: at least 400 mcg daily, ideally from before',
            'No alcohol, no tobacco or vaping, ask before any medicine',
            'Caffeine under 200 mg a day: one 12 oz coffee',
            'Flu shot and Tdap (27 to 36 weeks); no live vaccines',
            'Diabetes screening around 24 to 28 weeks',
          ],
        },
      },
      { say: 'Folic acid lowers the risk of spina bifida, a defect of the spine that forms in the first weeks, often before a woman knows she is pregnant.' },
      {
        say: 'Last, what to report. Teach it before she needs it, and tell her it is always fine to call.',
        board: {
          title: 'Call the provider right away',
          lines: [
            'Vaginal bleeding or leaking fluid',
            'Severe headache, blurred vision, spots',
            'Sudden swelling of face or hands, pain under the ribs',
            'Baby moving much less than usual',
            'Regular contractions before 37 weeks, fever, burning urine',
          ],
        },
      },
      {
        check: {
          ask: 'At 33 weeks a patient says her baby has hardly moved all day. What do you teach her?',
          replies: [
            'Babies move less near the end, so wait for her next visit',
            'Wait until tomorrow and see if it changes',
            'Eat a large meal and call next week if it has not changed',
            'Call the provider the same day, because less movement can signal a problem',
          ],
          right: 3,
          why: 'A clear drop in movement is a warning that needs checking today. Babies do not move less near the end of pregnancy, they just run out of room to roll.',
        },
      },
      {
        note: {
          prompt: 'Write three things you would teach a patient at her first prenatal visit, in the plainest words you can.',
          example: 'Take folic acid every day. Skip alcohol and cigarettes completely. Call right away if you bleed, leak fluid, or get a bad headache.',
        },
      },
      { pause: PAUSE },
      { say: 'Count the weeks, know the history, check the numbers, teach the warnings. That is a prenatal visit, and it is where nursing starts to prevent things.' },
    ],
    recap: [
      'Pregnancy is counted in weeks from the LMP. Naegele’s rule: LMP, minus three months, plus seven days.',
      'G is every pregnancy, P is births at 20 weeks or later, and twins are one birth.',
      'Each visit checks weight, blood pressure, urine, fundal height and the baby’s heartbeat. Patterns matter.',
      'Teach folic acid, what to avoid and the warning signs, and never wait on headache, vision change or less movement.',
    ],
    words: [
      { term: 'gestational age', means: 'how many weeks a pregnancy has lasted, counted from the first day of the last period' },
      { term: 'trimester', means: 'one third of a pregnancy: first, second or third' },
      { term: 'gravida', means: 'the number of times a woman has been pregnant, including the current one' },
      { term: 'para', means: 'the number of births at 20 weeks or later' },
      { term: 'fundal height', means: 'the distance from the pubic bone to the top of the uterus, in centimeters' },
      { term: 'preeclampsia', means: 'high blood pressure after 20 weeks, with signs such as protein in the urine, headache or vision change' },
      { term: 'Rh immune globulin', means: 'an injection that keeps an Rh-negative mother from making antibodies against an Rh-positive baby' },
    ],
    homework: {
      deed: 'Check Naegele’s rule on three dates and write a warning-signs card',
      how: 'Pick three LMP dates, such as your birthday, a holiday and a friend’s. Work out each due date by Naegele’s rule, then add 280 days on a calendar and compare. Then write a one-page card of the pregnancy warning signs in plain words, and read it aloud to someone who is not a nurse. Ask what was unclear and fix it.',
      link: 'https://www.cdc.gov/pregnancy/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs302-2',
    title: 'Labor, birth and the newborn',
    minutes: 14,
    goals: [
      'Describe the stages of labor and read a pattern of contractions',
      'Recognize a worrying fetal heart pattern and respond',
      'Score and assess a newborn in the first hour',
    ],
    steps: [
      {
        say: 'Today is the day everything happens fast. We follow one birth, from the first contraction to the baby’s first hour in the world.',
        board: {
          title: 'NURS 302 · Lesson 2: Labor, birth and the newborn',
          lines: [
            'Labor: signs, contractions and four stages',
            'Watching the baby’s heart during labor',
            'The first minutes: warmth and Apgar scores',
            'Assessing a newborn',
          ],
        },
      },
      { say: 'Real labor has a rhythm. Contractions come regularly, grow stronger, last longer and come closer. Practice contractions, called Braxton Hicks, do not.' },
      { say: 'Time contractions from the start of one to the start of the next. That is frequency. How long one lasts, start to end, is duration.' },
      {
        solve: {
          title: 'How often are the contractions?',
          prompt: 'A first-time mother’s contractions begin at 3:10, 3:16 and 3:22 PM. Each lasts about 60 seconds. How often are they coming, in minutes, from the start of one to the start of the next?',
          answer: 6,
          unit: 'minutes',
          hints: [
            'Frequency is start to start. Look at the gap between 3:10 and 3:16.',
            '3:10 to 3:16 is six minutes, and 3:16 to 3:22 is six minutes again.',
          ],
          solution: 'Start to start: 3:10 to 3:16 is 6 minutes, and 3:16 to 3:22 is 6 minutes. They come every 6 minutes and last 1 minute. Many first-time mothers are told to come in at about every 5 minutes, lasting 1 minute, for an hour.',
          after: 'That is the “5-1-1” rule of thumb. Her unit’s own advice rules, so teach what her provider told her.',
        },
      },
      {
        say: 'Labor is divided into four stages. The cervix opens from 0 to 10 centimeters in the first stage. Pushing is the second.',
        board: {
          title: 'The four stages of labor',
          lines: [
            '1st: start of labor to full dilation (10 cm)',
            '   latent, then active labor (about 6 cm on)',
            '2nd: full dilation to the birth of the baby',
            '3rd: birth of the baby to the placenta',
            '4th: recovery, about the first 1 to 2 hours',
          ],
        },
      },
      { say: 'Three words describe the cervix: effacement is how thin it is, in percent. Dilation is how open, in centimeters. Station is how low the head sits.' },
      {
        check: {
          ask: 'A patient is 10 cm dilated, her baby’s head is crowning, and she is pushing hard. Which stage is she in?',
          replies: ['First stage', 'Third stage', 'Second stage', 'Fourth stage'],
          right: 2,
          why: 'The second stage runs from full dilation until the baby is born, and pushing is its work. The third ends with the placenta, and the fourth is recovery.',
        },
      },
      {
        say: 'A monitor draws the baby’s heart rate against the mother’s contractions. Normal baseline is 110 to 160. Then you read the dips.',
        board: {
          title: 'Reading the dips: VEAL CHOP',
          lines: [
            'Variable decelerations → Cord compression',
            'Early decelerations → Head compression (usually fine)',
            'Accelerations → Okay: the baby is well',
            'Late decelerations → Placenta not delivering enough',
            'Late means the dip comes after the contraction peaks',
          ],
        },
      },
      { say: 'For late decelerations, you help the baby breathe. Turn the mother onto her side, give fluids and oxygen, stop oxytocin, and call the provider.' },
      {
        check: {
          ask: 'The monitor shows the heart rate falling after each contraction peaks and recovering late. The oxytocin drip is running. What do you do?',
          replies: [
            'Turn her onto her side, stop the oxytocin, give oxygen and call the provider',
            'Increase the oxytocin to speed things up',
            'Record it and recheck in an hour',
            'Ask her to sit up and walk around',
          ],
          right: 0,
          why: 'Late decelerations mean the baby is short of oxygen. You act at once: reposition, stop what stresses the baby, support breathing, and call for help.',
        },
      },
      {
        say: 'Then the baby is born. In the first minute, the nurse dries the baby, stimulates, warms, and checks. Newborns lose heat fast, in four ways.',
        board: {
          title: 'How a newborn loses heat',
          lines: [
            'Evaporation: wet skin → dry and rub with a warm towel',
            'Conduction: cold surfaces → warm blanket on the scale',
            'Convection: drafts → close doors, wrap',
            'Radiation: cold walls nearby → skin-to-skin, warmer',
            'Hat on the head, baby on the mother’s chest',
          ],
        },
      },
      { say: 'Cold stress is not a minor problem. A cold baby burns sugar, breathes harder and can become dangerously low on blood sugar.' },
      {
        say: 'At 1 and 5 minutes, someone scores the baby by Apgar. It is a quick check on how the baby is doing, not a prediction of the future.',
        board: {
          title: 'Apgar score: 0, 1 or 2 for each, total 10',
          lines: [
            'Heart rate: none 0 · under 100 → 1 · 100 or more → 2',
            'Breathing: none 0 · weak or slow → 1 · good cry → 2',
            'Muscle tone: limp 0 · some bend → 1 · active → 2',
            'Reflex (stimulated): none 0 · grimace → 1 · cry → 2',
            'Color: blue or pale 0 · pink body, blue hands → 1 · pink 2',
          ],
        },
      },
      { say: '7 to 10 is reassuring. 4 to 6 is moderately low. 0 to 3 is critically low. Help never waits for the score: it starts with breathing and heart rate.' },
      {
        solve: {
          title: 'Score this baby',
          prompt: 'At 1 minute: heart rate 130, a slow, weak cry, arms and legs moving actively, a grimace when the foot is flicked, a pink body with blue hands and feet. What is the Apgar score?',
          answer: 7,
          unit: 'points',
          hints: [
            'Score each part: heart rate 130 earns 2, a weak cry earns 1, active movement earns 2.',
            'Grimace is 1, and a pink body with blue hands and feet is 1. Add 2 + 1 + 2 + 1 + 1.',
          ],
          solution: 'Heart rate 130: 2. Weak cry: 1. Active movement: 2. Grimace: 1. Pink body, blue hands and feet: 1. Total 7, which is reassuring, though the 5-minute score will be checked too.',
          after: 'A 7 at one minute that climbs by five minutes is a baby adjusting well.',
        },
      },
      {
        lab: {
          title: 'Assess a newborn in the first hour',
          at: 0,
          intro: 'Come to the demonstration table. The newborn simulator is two minutes old, wet, and crying. Dry her, warm her, and check her.',
          steps: [
            {
              do: 'Dry her and put on a hat',
              see: 'You rub her dry with a warm towel, swap the wet towel for a dry one and put a cap on. Her cry stays strong, her trunk and lips turn pink, and her hands and feet stay blue.',
            },
            {
              do: 'Look at her color',
              ask: 'Her hands and feet are bluish, but her lips and trunk are pink. What does that mean?',
              replies: [
                'Normal in the first day: acrocyanosis from slow circulation in the hands and feet',
                'Heart failure; call a code',
                'She needs oxygen right now',
              ],
              right: 0,
              why: 'Blue hands and feet with pink lips and trunk are common for the first day. Blue lips, tongue or trunk are not, and that is an emergency.',
            },
            {
              do: 'Count breaths and heartbeats',
              ask: 'Her belly rises 46 times in a full minute, and her heart beats 138 times. What do those mean?',
              replies: [
                'Both are normal: breathing 30 to 60, heart 110 to 160',
                'Both are too fast',
                'Her breathing is too slow',
              ],
              right: 0,
              why: 'A newborn breathes 30 to 60 times a minute, mostly with the belly, and the heart beats 110 to 160 when awake. Count a full minute, because newborns breathe unevenly.',
            },
            {
              do: 'Take an armpit temperature',
              ask: 'It reads 96.9 °F (36.1 °C). A normal newborn is 97.7 to 99.5 °F. What do you do?',
              replies: [
                'Bathe her in warm water',
                'Put her skin-to-skin under a blanket and hat, then recheck in about 30 minutes',
                'Nothing; newborns run cool',
              ],
              right: 1,
              why: 'She is cold, and skin-to-skin warms a baby best. Delay the first bath for at least six hours, 24 if you can, because bathing chills her.',
            },
            {
              do: 'Count the second baby’s breathing',
              ask: 'A second baby breathes 74 times a minute, grunts, flares her nostrils and her chest pulls in below the ribs. What do you do?',
              replies: [
                'Reassure the mother: this is just newborn breathing',
                'Keep her warm and call for help at once: she is in respiratory distress',
                'Feed her and watch for an hour',
              ],
              right: 1,
              why: 'Fast breathing, grunting, flaring and chest pulling in are signs of respiratory distress. She needs help now, not later.',
            },
          ],
          record: 'In your own words: how would you tell normal newborn breathing from a baby in trouble?',
          after: 'Warm, count, listen, look. You do these in the first hour for every baby, and you do them calmly.',
        },
      },
      { say: 'In the first day babies get three standard things: a vitamin K shot to prevent bleeding, eye ointment against infection, and a hepatitis B vaccine.' },
      { say: 'Place the baby skin-to-skin right away, if both are well, and help with the first breastfeeding. Check that the mother’s and baby’s bands match.' },
      {
        explain: {
          ask: 'In your own words: why do we dry a newborn and place her skin-to-skin on her mother right after birth?',
          look: ['heat', 'warm', 'evaporation', 'sugar'],
          model: 'A wet newborn loses heat fast by evaporation, and cold stress burns sugar and makes breathing harder. Drying and skin-to-skin keep her warm, steady her breathing, and start feeding.',
        },
      },
      { pause: PAUSE },
      { say: 'A birth is a handoff from the mother’s body to the baby’s own. Your job is to keep that handoff warm, watched and calm.' },
    ],
    recap: [
      'Four stages: dilation to 10 cm, pushing, the placenta, and recovery. Time contractions start to start.',
      'VEAL CHOP: late decelerations mean low oxygen, so reposition, stop oxytocin, give oxygen and call for help.',
      'Keep the newborn warm: dry, hat, skin-to-skin. Apgar scores five signs from 0 to 2, at 1 and 5 minutes.',
      'Normal newborn: breathing 30 to 60, heart 110 to 160, armpit temperature 97.7 to 99.5 °F. Grunting and flaring mean trouble.',
    ],
    words: [
      { term: 'contraction frequency', means: 'the time from the start of one contraction to the start of the next' },
      { term: 'dilation', means: 'how far the cervix has opened, from 0 to 10 centimeters' },
      { term: 'effacement', means: 'how thin the cervix has become, in percent' },
      { term: 'late deceleration', means: 'a dip in the baby’s heart rate that comes after the contraction peaks, a sign of low oxygen' },
      { term: 'Apgar score', means: 'a 0 to 10 check of a newborn’s heart rate, breathing, tone, reflex and color at 1 and 5 minutes' },
      { term: 'acrocyanosis', means: 'normal blue color of a newborn’s hands and feet in the first day' },
      { term: 'cold stress', means: 'a newborn’s heat loss, which burns sugar and strains breathing' },
    ],
    homework: {
      deed: 'Time ten contractions and learn the newborn’s normal numbers',
      how: 'Use a free contraction timer app or a clock to practice timing on a recorded video of labor, or on a friend tapping a table at irregular beats. Write the frequency and duration for ten of them. Then write on a card the newborn’s normal breathing, heart rate and armpit temperature, and quiz yourself until you can say them without looking.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs302-3',
    title: 'Infants, children and growth',
    minutes: 14,
    goals: [
      'Read a growth chart as a trend, not a single dot',
      'Work out a newborn’s weight change and a baby’s daily feeding',
      'Match a child’s age to typical milestones and the way you talk to them',
    ],
    steps: [
      {
        say: 'Children are not small adults. Their bodies and minds change every month, and growth is the closest thing childhood has to a vital sign.',
        board: {
          title: 'NURS 302 · Lesson 3: Infants, children and growth',
          lines: [
            'Weight, length and head: growth in the first year',
            'Reading a growth chart as a trend',
            'Feeding: milk, solids, and what to keep out',
            'Milestones and how a child thinks',
          ],
        },
      },
      {
        say: 'Every newborn loses weight in the first days, then gains it back. Knowing what is normal keeps you from panicking, and from missing a problem.',
        board: {
          title: 'The first weeks',
          lines: [
            'Most newborns lose 5 to 7 percent of birth weight',
            'Up to about 10 percent can be normal',
            'More than 10 percent needs a closer look',
            'Back to birth weight by about 10 to 14 days',
            'Percent change = (change ÷ birth weight) × 100',
          ],
        },
      },
      {
        solve: {
          title: 'How much weight has she lost?',
          prompt: 'A baby was born at 3,500 g. On day 3 she weighs 3,185 g. What percent of her birth weight has she lost?',
          answer: 9,
          unit: 'percent',
          hints: [
            'First find the change: 3,500 − 3,185 = ?',
            'The change is 315 g. Now divide by the birth weight, 3,500, and multiply by 100.',
          ],
          solution: 'Change: 3,500 − 3,185 = 315 g. 315 ÷ 3,500 = 0.09, so 9 percent. That is near the top of the usual range, so you watch feeding closely and reweigh.',
          after: 'Nine is not an alarm, but it is a reason to check on feeding and wet diapers.',
        },
      },
      {
        say: 'After the first weeks, growth is steady. Weight roughly doubles by 5 to 6 months and triples by a year. Length grows about half again.',
      },
      { say: 'Head size is measured at every visit until age 2, because it tracks the brain’s growth. Babies are measured lying down, not standing, until age 2.' },
      {
        say: 'A growth chart compares a child with many children of the same age. The 50th percentile is the middle. At the 30th, 30 in 100 children weigh less.',
        board: {
          title: 'Reading a growth chart',
          lines: [
            'U.S. practice: WHO charts birth to 2 yr, CDC charts 2 to 20',
            'Plot weight, length and head size, then connect the dots',
            'The child’s own curve over time matters most',
            'Falling across two or more major lines: report it',
            'Look for causes: feeding, illness, sleep, family stress',
          ],
        },
      },
      {
        check: {
          ask: 'A 9-month-old has plotted on the 20th percentile for weight at every visit since birth, and is active and feeding well. What does that mean?',
          replies: [
            'She is underweight and needs a feeding plan',
            'She is growing along her own steady curve, which is reassuring',
            'She should be moved up to the 50th',
            'Her chart cannot be trusted',
          ],
          right: 1,
          why: 'A steady track along one line is healthy growth for that child. Concern comes from a fall across lines or from a child who looks unwell, not from being below average.',
        },
      },
      {
        lab: {
          title: 'Plot a baby on the growth chart',
          at: 0,
          intro: 'Come to the demonstration table. A growth chart is pinned up, and two babies’ records are in front of you. Measure, plot, and decide.',
          steps: [
            {
              do: 'Measure length and weight',
              see: 'Tessa, 6 months, lies on a length board with her head against the fixed end. You slide the foot piece up to her heels, then weigh her on the baby scale with no diaper.',
            },
            {
              do: 'Measure her head',
              see: 'You wrap a paper tape snugly above her eyebrows and ears, around the widest part of the back of her head. You repeat it and use the largest number.',
            },
            {
              do: 'Read her earlier dots',
              see: 'On the weight chart: at 2 months near the 50th percentile, at 4 months near the 25th, and today near the 10th. She feeds less than before and has been fussy.',
            },
            {
              do: 'Decide what it means',
              ask: 'What does this trend mean?',
              replies: [
                'Normal: every baby is different',
                'She is above average',
                'She has fallen across lines: tell the provider and look at feeding and illness',
              ],
              right: 2,
              why: 'Tessa started near the middle and slid down, crossing lines. A drop across lines is a signal even if no single dot is alarming. Report it and review her feeding.',
            },
            {
              do: 'Read Owen’s record',
              ask: 'Owen has tracked along the 15th percentile at every visit, and is alert and active. Is he a concern?',
              replies: [
                'Yes, he is below the 50th',
                'Yes, 15th means underweight',
                'No, he is following his own steady curve',
              ],
              right: 2,
              why: 'Fifteen percent of babies his age weigh less, and he has stayed on the same line. A steady curve and a thriving child are what you want.',
            },
          ],
          record: 'In your own words: why is one dot on a growth chart less useful than the line of dots?',
          after: 'The chart is a trend. A single dot is only a snapshot, and snapshots mislead.',
        },
      },
      {
        say: 'Feeding drives growth. For about the first six months, breast milk or iron-fortified formula is all a baby needs, with vitamin D for breastfed babies.',
        board: {
          title: 'Feeding the first year',
          lines: [
            'Breastfed babies feed 8 to 12 times in 24 hours',
            'Formula: about 2.5 oz per pound per day (up to 32 oz)',
            'Vitamin D 400 IU daily if breastfed (AAP)',
            'Solid foods start about 6 months, when ready',
            'Readiness: sits with help, holds head up, shows interest',
          ],
        },
      },
      {
        solve: {
          title: 'Formula for one day',
          prompt: 'A formula-fed baby weighs 12 pounds. Use the rule of about 2.5 oz of formula per pound per day. About how many ounces does she take in a day?',
          answer: 30,
          unit: 'oz',
          hints: [
            'Multiply the weight by the rule: 12 pounds × 2.5 oz.',
            '12 × 2.5 = 30 ounces in a day. Divided by 6 feeds, that is 5 ounces a feed.',
          ],
          solution: '12 lb × 2.5 oz/lb = 30 oz a day. Spread over 6 feeds, that is 5 oz a feed. It is a guide: babies set their own appetite, and the total should not pass about 32 oz.',
          after: 'A rule of thumb is a starting point. The baby’s hunger cues and weight gain tell you whether it fits.',
        },
      },
      { say: 'Hunger cues: rooting, hands to mouth, lip smacking. Crying is late. Never prop a bottle, and stop when she turns away or slows down.' },
      { say: 'Two things stay out of the first year. No honey, because spores in it can cause infant botulism. No cow’s milk as a drink until 12 months.' },
      { say: 'And watch for choking: whole grapes, nuts, popcorn, hard candy and hot dog rounds are dangerous until about age four.' },
      {
        check: {
          ask: 'A mother wants to stir a little honey into her 7-month-old’s cereal to help him sleep. What do you tell her?',
          replies: [
            'It is fine in small amounts',
            'Honey only helps if it is cooked',
            'Do not give honey before age one, because it can cause infant botulism',
            'Use it only if the baby has a cough',
          ],
          right: 2,
          why: 'Honey can carry botulism spores, and an infant’s gut cannot stop them from growing. Cooking does not make it safe. Wait until after 12 months.',
        },
      },
      {
        say: 'Milestones tell you whether a child is learning to do what most children do, in roughly the usual order. The ages are ranges, not deadlines.',
        board: {
          title: 'Typical milestones (ranges are wide)',
          lines: [
            '2 months: smiles at people',
            '4 months: holds head steady, pushes up on arms',
            '6 months: rolls over, sits with support',
            '9 to 12 months: sits alone, pulls to stand, waves',
            '18 months: walks alone · 2 years: two-word phrases',
          ],
        },
      },
      { say: 'Losing a skill a child had, at any age, is always worth a call. So is no smile, no babble, or no eye contact. Early help works best.' },
      {
        say: 'Children also think differently at each age, and you must talk to them that way. Erikson described each age’s task.',
        board: {
          title: 'Erikson’s tasks and how you help',
          lines: [
            'Infant: trust → be consistent, answer cries',
            'Toddler: autonomy → give limited choices',
            'Preschool: initiative → let them play with equipment',
            'School age: industry → explain how and why',
            'Teen: identity → respect privacy and choices',
          ],
        },
      },
      {
        check: {
          ask: 'A toddler says “No!” to everything before you listen to her chest. What works best?',
          replies: [
            'Say “It is time, and I will hold you still”',
            'Say “Be a good girl”',
            'Offer a limited choice: “Do you want to hold the stethoscope or shall I?”',
            'Ask her mother to leave the room',
          ],
          right: 2,
          why: 'A toddler is learning to say no, and a limited choice lets her feel in charge without giving up the exam. Never offer a choice that is not a choice, such as “Can I look?”',
        },
      },
      {
        note: {
          prompt: 'Write one thing you would say to a four-year-old about a shot, in words that child would understand.',
          example: 'It will pinch for a second, like a bee pinch. It is not a punishment. You can squeeze my hand and hold your teddy.',
        },
      },
      { pause: PAUSE },
      { say: 'Growth, feeding, milestones and the way a child thinks. They are your tools to tell whether a child is doing well, whatever the number says.' },
    ],
    recap: [
      'Newborns lose 5 to 7 percent of birth weight, up to about 10 percent can be normal, and they regain it by 10 to 14 days.',
      'A growth chart is a trend: steady along a line is healthy, and a fall across lines needs a look.',
      'Formula is about 2.5 oz per pound per day, no honey or cow’s milk drink in the first year, and solids at about 6 months.',
      'Milestone ages are ranges. Lost skills are a red flag. Talk to a child in the way that child’s age thinks.',
    ],
    words: [
      { term: 'percentile', means: 'a child’s rank among children of the same age: the 30th means 30 in 100 weigh less' },
      { term: 'growth chart', means: 'a chart that plots a child’s weight, length and head size over time against many children' },
      { term: 'head circumference', means: 'the distance around the widest part of the head, measured in babies to track brain growth' },
      { term: 'milestone', means: 'a skill most children learn by a typical age, such as smiling, sitting or walking' },
      { term: 'infant botulism', means: 'a dangerous illness from bacteria spores in honey or soil; the reason infants get no honey' },
      { term: 'failure to thrive', means: 'growth that falls well behind a child’s earlier pattern' },
      { term: 'autonomy', means: 'Erikson’s toddler task: learning to do things on their own and say no' },
    ],
    homework: {
      deed: 'Plot a made-up baby’s growth on a real chart',
      how: 'Download the CDC’s free WHO growth chart for girls or boys, birth to 24 months. Invent four visits: birth, 2, 4 and 6 months, with plausible weights. Plot the dots, connect them, and decide whether the curve is steady. Then change the last weight so the baby falls across two lines and write what you would report and look into.',
      link: 'https://www.cdc.gov/growthcharts/who-growth-charts.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs302-4',
    title: 'Pediatric safety and family teaching',
    minutes: 14,
    goals: [
      'Match a safety message to a child’s age: sleep, car seat, poison, water',
      'Check a child’s dose by weight, in kilograms',
      'Teach a family clearly, and know when you must report concern',
    ],
    steps: [
      {
        say: 'This is the lesson where you can save the most lives. Most serious injuries to children are preventable, and families listen to a calm, plain nurse.',
        board: {
          title: 'NURS 302 · Lesson 4: Safety and family teaching',
          lines: [
            'Safety fits the age: sleep, car, home',
            'Fever, medicine and dosing by weight',
            'When to call: illness and vaccines',
            'Teaching families, and reporting concern',
          ],
        },
      },
      {
        say: 'Safety follows the child. Infants face suffocation and falls, toddlers poison, drowning and burns, older children bikes and cars, teens crashes.',
      },
      {
        say: 'Sleep first. The American Academy of Pediatrics teaches the ABCs: Alone, on the Back, in a Crib. A firm flat surface, and nothing else in it.',
        board: {
          title: 'Safe sleep: Alone, Back, Crib',
          lines: [
            'Alone: no sharing a bed, sofa or chair',
            'Back: put the baby down on her back every sleep',
            'Crib: firm, flat, with a fitted sheet only',
            'No pillows, blankets, bumpers or stuffed toys',
            'Crib in the parents’ room, not the parents’ bed: 6 to 12 months',
          ],
        },
      },
      {
        check: {
          ask: 'A new mother says she puts a soft bumper and a stuffed bear in the crib so the baby feels cozy. What do you teach?',
          replies: [
            'Bumpers are fine, but remove the bear',
            'Take both out: a bare crib with a fitted sheet is the safe way',
            'Both are fine until three months',
            'Add a blanket instead, since it can be pulled away',
          ],
          right: 1,
          why: 'Soft items can block a baby’s breathing. The bare crib may look empty, but it is the one that protects her.',
        },
      },
      { say: 'Cars next. Babies ride rear-facing as long as the seat allows, then forward-facing with a harness, then a booster, and under 13 sits in the back.' },
      { say: 'Poison is the toddler’s danger. Lock up medicines and cleaners, and keep Poison Control in the phone: 1-800-222-1222, free, any hour.' },
      { say: 'Water is the quiet one. Never leave a small child alone in a bath, even for a moment, and set the water heater at 120 °F (49 °C) or lower.' },
      {
        say: 'Fever is the call every parent makes. In a baby under three months it is an emergency, but in an older child the child’s behavior matters more.',
        board: {
          title: 'Fever and medicine',
          lines: [
            'Under 3 months: rectal 100.4 °F (38 °C) or higher → emergency',
            'Take a baby’s temperature rectally',
            'No fever medicine under 12 weeks without the provider',
            'Ibuprofen only from 6 months. Never aspirin (Reye syndrome)',
            'Doses go by weight in kilograms, not by age',
          ],
        },
      },
      {
        check: {
          ask: 'A mother calls: her 6-week-old feels warm, and a rectal temperature reads 100.8 °F. What do you tell her?',
          replies: [
            'Give acetaminophen and call if it is still there in the morning',
            'Come to the emergency department now: a fever this young is urgent',
            'Wrap her in a blanket to sweat it out',
            'Give a lukewarm bath and recheck in an hour',
          ],
          right: 1,
          why: 'In babies under three months, a rectal temperature of 100.4 °F or more may mean serious infection and needs immediate evaluation. Do not treat it at home.',
        },
      },
      {
        say: 'Children’s doses are calculated from their weight. First change pounds to kilograms: divide the pounds by 2.2.',
        board: {
          title: 'Dosing by weight',
          lines: [
            'kg = pounds ÷ 2.2',
            'Dose = mg per kg × weight in kg',
            'Example: 10 mg/kg for a 20 kg child → 200 mg',
            'Check the order against the safe range per dose',
            'Volume (mL) = dose ÷ mg in the liquid × mL of the liquid',
          ],
        },
      },
      {
        solve: {
          title: 'The highest safe dose',
          prompt: 'A toddler weighs 33 pounds. In this problem the safe range of a pain medicine is 10 to 15 mg per kg per dose. What is the highest safe single dose, in mg? Use 2.2 lb per kg.',
          answer: 225,
          unit: 'mg',
          hints: [
            'First change pounds to kilograms: 33 ÷ 2.2 = ?',
            'The child is 15 kg. The top of the range is 15 mg per kg, so 15 × 15.',
          ],
          solution: '33 lb ÷ 2.2 = 15 kg. The top of the range is 15 mg/kg, so 15 mg × 15 kg = 225 mg. An order of 300 mg would be too much for this child.',
          after: 'Always do both ends of the range. A dose outside it needs a call to the prescriber before you give anything.',
        },
      },
      {
        lab: {
          title: 'A pediatric dose check',
          at: 2,
          intro: 'Come to the medication cart. Caleb has a fever medicine order for a toddler and wants you to double-check his math before he gives it.',
          steps: [
            {
              do: 'Read the order and the chart',
              see: 'Order: acetaminophen 180 mg by mouth now. The patient is Mateo, 2 years old, weight 12 kg. The liquid on the cart is 160 mg in each 5 mL.',
            },
            {
              do: 'Check the dose against his weight',
              ask: 'The safe range is 10 to 15 mg per kg. What is 180 mg for 12 kg?',
              replies: [
                '15 mg/kg, at the top of the safe range',
                '30 mg/kg, far too much',
                '1.5 mg/kg, far too little',
              ],
              right: 0,
              why: '180 ÷ 12 = 15 mg per kg. It is at the top of the range, so it is safe. A weight in pounds mistaken for kilograms would give a very wrong answer.',
            },
            {
              do: 'Work out the volume',
              ask: 'The liquid is 160 mg per 5 mL. How many mL is 180 mg?',
              replies: ['1.8 mL', '5.6 mL', '11.3 mL'],
              right: 1,
              why: '180 ÷ 160 × 5 = 5.625, which you measure as about 5.6 mL. Check that the answer is a little over one 5 mL dose, since 180 is a little over 160.',
            },
            {
              do: 'Ask about the last dose',
              ask: 'Which question must you ask the mother before you give it?',
              replies: [
                'When was his last fever medicine, and does any other medicine have acetaminophen?',
                'Nothing more: the dose is right',
                'What flavor does he like?',
              ],
              right: 0,
              why: 'Too much acetaminophen can harm the liver, and many cold medicines also contain it. Timing and other medicines matter as much as the math.',
            },
            {
              do: 'Give it and teach the mother',
              see: 'You draw 5.6 mL into an oral syringe and squirt it slowly into his cheek. You write the time on a card for the mother: wait at least four hours, and give no more than five doses in 24 hours.',
            },
          ],
          record: 'In your own words: name two checks besides the math that make a child’s dose safe.',
          after: 'Weight, range, math, label, last dose. Five checks, every time. Caleb does them, and so will you.',
        },
      },
      {
        say: 'Teach the parents what an emergency looks like, before it happens. Two lists matter most: dehydration, and trouble breathing.',
        board: {
          title: 'Call right away',
          lines: [
            'Dehydration: no wet diaper in 6 to 8 hours, dry mouth, no tears',
            '   sunken soft spot, very sleepy',
            'Breathing: fast, grunting, flaring, chest pulling in',
            '   blue lips, can’t drink or talk',
            'Anything that makes a parent say “something is wrong”',
          ],
        },
      },
      { say: 'Vaccines are the most powerful prevention you will give. In the U.S. a parent must get the Vaccine Information Statement before each dose.' },
      { say: 'You document the date, vaccine, lot number, site and who gave it. Babies get shots in the front of the thigh. A cold does not stop a vaccine.' },
      {
        say: 'Teaching works when you check that it landed. Do not ask “Do you understand?” Ask the family to teach it back to you.',
        board: {
          title: 'Teach-back',
          lines: [
            'Use plain words, a few points at a time',
            'Say: “I want to be sure I explained it well”',
            'Ask them to show you or say it in their own words',
            'If they miss it, you explain again differently',
            'Write it down and give it to them',
          ],
        },
      },
      {
        say: 'One more duty. In every state of the U.S., nurses must report reasonable suspicion of child abuse. You do not need proof, only a real concern.',
      },
      {
        check: {
          ask: 'A 2-month-old has a broken thigh bone. The parent says she rolled off the bed. She cannot roll yet. What is your best action?',
          replies: [
            'Say nothing and trust the parent',
            'Accuse the parent in front of others',
            'Wait for a second injury',
            'Record the parent’s exact words and report suspected abuse by your hospital’s process',
          ],
          right: 3,
          why: 'The story does not fit what a 2-month-old can do. That mismatch is a reasonable suspicion. Report it, record facts, and let the trained team investigate. Do not accuse.',
        },
      },
      {
        code: {
          title: 'Teach safe sleep to a new parent',
          kind: 'write',
          prompt: 'Write what you would say to a new parent about safe sleep, in plain words. End by asking her one question that checks she understood.',
          starter: 'Babies should follow SIDS prevention guidelines.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Says the baby sleeps on her back', uses: '\\bback\\b' },
            { name: 'Names a crib or bassinet', uses: '\\b(crib|bassinet)\\b' },
            { name: 'Says nothing else in the crib: names pillows, blankets, bumpers or toys', uses: '\\b(pillow|blanket|bumper|toy)s?\\b' },
            { name: 'Says the baby sleeps alone', uses: '\\balone\\b' },
            { name: 'Asks a question to check understanding', uses: '\\?' },
          ],
          hints: [
            'Say it the way you would to a friend: “Put her down on her back, alone, in her own crib.”',
            'Name what stays out of the crib, then ask: “Can you show me how you will set up her crib tonight?”',
          ],
          solution: 'The safest way for your baby to sleep is alone, on her back, in her own crib or bassinet. Use a firm, flat mattress with only a fitted sheet. Please keep pillows, blankets, bumpers and stuffed toys out of the crib. She can sleep in your room, but not in your bed. Can you tell me how you will set up her crib tonight?',
          review: 'The professor looks for plain words, the three key messages (back, alone, bare crib), at least one item that stays out of the crib, and a real teach-back question rather than “Do you understand?”.',
          after: 'Plain words, three messages and a question. That is a teaching moment a parent will remember.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “show me how you will do it” a better check than “do you understand?”',
          look: ['understand', 'show', 'own words', 'explain'],
          model: 'Most people say yes to “do you understand?” even when they do not. Asking them to show or say it back tells you what actually landed, and gives you a chance to explain it differently.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Maternal and Child Health. Families remember the nurse who was calm, plain and on their side. Be that nurse from the first prenatal visit on.' },
    ],
    recap: [
      'Match the safety message to the age. Safe sleep is Alone, on the Back, in a Crib, with nothing else in it.',
      'Under 3 months, a rectal fever of 100.4 °F or more is an emergency. Doses go by weight: kg = pounds ÷ 2.2.',
      'Check every dose five ways: weight, range, math, label and last dose. Teach families what dehydration and trouble breathing look like.',
      'Use teach-back, in plain words. In the U.S., nurses must report reasonable suspicion of child abuse.',
    ],
    words: [
      { term: 'safe sleep', means: 'putting a baby alone, on her back, in a bare crib, to lower the risk of sudden infant death' },
      { term: 'SIDS', means: 'sudden infant death syndrome: the unexplained death of a baby under one, usually in sleep' },
      { term: 'rear-facing seat', means: 'a car seat with the baby facing the back of the car, kept as long as the seat allows' },
      { term: 'dehydration', means: 'a dangerous shortage of body water: few wet diapers, dry mouth, no tears' },
      { term: 'Vaccine Information Statement', means: 'the federal sheet a parent must receive before each dose of a vaccine in the U.S.' },
      { term: 'teach-back', means: 'checking teaching by asking the person to show or say it back in their own words' },
      { term: 'mandated reporter', means: 'a person the law requires to report suspected child abuse; in every state this includes nurses' },
    ],
    homework: {
      deed: 'Walk through one home for child dangers and teach one family',
      how: 'Using a checklist from the American Academy of Pediatrics or the CDC, walk through a home with a young child, yours or a relative’s with permission. Note the poisons within reach, the water heater setting, the sleep space and the car seat. Then use teach-back to teach one safety point to a parent, and write what they said back to you.',
      link: 'https://www.healthychildren.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs302-5',
    title: 'Prenatal cases: routine, today or now?',
    minutes: 13,
    goals: [
      'Date a pregnancy and read a history without mistakes',
      'Sort a prenatal concern into routine, today or now',
      'Catch the common errors in dating and in reading numbers',
    ],
    steps: [
      {
        say: 'Welcome back to the Nursing Ward. In unit one you learned the prenatal tools. Now you use them on fresh cases until they feel automatic.',
        board: {
          title: 'NURS 302 · Lesson 5: Prenatal cases',
          lines: [
            'Dating: due date and weeks on any day',
            'GTPAL on a fresh history',
            'Fundal height that does not match',
            'Sorting a concern: routine, today or now',
          ],
        },
      },
      { say: 'Real prenatal nursing is mostly phone calls and short visits. You hear a few facts, and you must decide how fast the provider needs to know.' },
      {
        say: 'I use three levels. Routine means teach and note it for the next visit. Today means the provider hears before the day ends.',
        board: {
          title: 'Three levels',
          lines: [
            'ROUTINE: teach the comfort measure, note it for the visit',
            'TODAY: tell the provider before the end of the day',
            'NOW: come in immediately, or call 911 if she is unwell',
            'When unsure, go one level higher',
            'Always say why, and what to watch for next',
          ],
        },
      },
      { say: 'Now means she comes in immediately, or calls 911 if she feels unwell. When you are unsure, you go one level higher, and you say why.' },
      { say: 'First, dating, because a wrong date spoils every later decision. Do this one on paper, using Naegele’s rule from unit one.' },
      {
        solve: {
          title: 'A due date, again',
          prompt: 'A patient’s last menstrual period began on September 14. By Naegele’s rule, her due date falls in June of the next year. On what day of June?',
          answer: 21,
          unit: 'June',
          hints: [
            'Count back three months from September 14. Which month and day is that?',
            'September 14 back three months is June 14. Now add seven days.',
          ],
          solution: 'September 14 minus 3 months is June 14. Plus 7 days is June 21 of the next year. Check: adding 280 days to September 14 also lands on June 21.',
          after: 'Always check with a second method. Two methods that agree are worth far more than one that feels right.',
        },
      },
      { say: 'Now the other date question: how far along is she today? Count the days from the LMP to the visit, then divide by seven.' },
      {
        solve: {
          title: 'How many weeks today?',
          prompt: 'Her LMP began January 1. The visit is March 12 of the same year, which is not a leap year. How many full weeks pregnant is she?',
          answer: 10,
          unit: 'weeks',
          hints: [
            'Count days: January has 31, February has 28, and March 12 adds 11 more after the first of March.',
            'Jan 1 to Mar 12 is 31 + 28 + 11 = 70 days. Divide by 7.',
          ],
          solution: 'From January 1 to March 1 is 31 + 28 = 59 days. Add 11 more days to reach March 12: 70 days. 70 ÷ 7 = 10 weeks exactly, written 10w0d.',
          after: 'Ten weeks, zero days. The usual mistake is counting from the date she thinks she conceived.',
        },
      },
      { say: 'Next, the history. GTPAL is the chart’s shorthand: gravida, term births, preterm births, abortions (any loss before 20 weeks), and living children.' },
      {
        check: {
          ask: 'She is pregnant now. Before: one term birth, one birth at 33 weeks, and one miscarriage at 8 weeks. Both children are living. Her GTPAL?',
          replies: ['G3 T1 P1 A1 L2', 'G4 T2 P0 A1 L2', 'G4 T1 P1 A1 L2', 'G4 T1 P1 A0 L2'],
          right: 2,
          why: 'Gravida counts every pregnancy including this one: 4. One term (T1), one preterm at 33 weeks (P1), one loss before 20 weeks (A1), and two living children (L2).',
        },
      },
      {
        say: 'Now a measurement that does not match. From about 20 weeks, fundal height in centimeters should be within 2 of the weeks. A larger gap is a clue.',
        board: {
          title: 'When fundal height does not match',
          lines: [
            'Expected: centimeters ≈ weeks, give or take 2',
            'Much larger: twins, extra fluid, a big baby, wrong dates',
            'Much smaller: slow growth, low fluid, wrong dates',
            'The nurse does not guess the cause',
            'Measure again carefully, then tell the provider',
          ],
        },
      },
      {
        check: {
          ask: 'At 30 weeks the tape reads 38 cm, measured twice. What is the best next step?',
          replies: [
            'Larger than expected: tell the provider, who may order an ultrasound',
            'Reassure her: bigger babies are healthier',
            'Write it down and measure again at 36 weeks',
            'Tell her she must have the wrong due date',
          ],
          right: 0,
          why: 'Eight centimeters over is far outside the 2 cm margin. The cause could be harmless or not, and an ultrasound tells. You report it today. You do not guess the cause aloud.',
        },
      },
      { say: 'One more screen. Between 24 and 28 weeks most patients have a glucose test for gestational diabetes.' },
      { say: 'A result above the clinic’s cutoff, often 130 to 140 mg/dL, means more testing. It is a screen, not a diagnosis.' },
      {
        lab: {
          title: 'Three calls to triage',
          at: 0,
          intro: 'Come to the demonstration table. Three patients are calling the prenatal line. Decide how fast each one needs the provider.',
          steps: [
            {
              do: 'Take call one',
              ask: 'At 12 weeks she has mild nausea, vomits once a day, keeps fluids down and her weight is steady. Which level?',
              replies: [
                'Routine: small meals, sips, mention it at her visit',
                'Today: the provider must hear before tonight',
                'Now: send her in immediately',
              ],
              right: 0,
              why: 'Mild nausea is very common in early pregnancy. You teach small frequent meals and fluids. It becomes urgent if she cannot keep fluids down, loses weight or feels faint.',
            },
            {
              do: 'Take call two',
              ask: 'At 34 weeks her face and hands have swollen since yesterday, with a mild headache. Home pressure 132/84. Which level?',
              replies: [
                'Routine: swelling is normal near the end',
                'Today, the same day: face and hand swelling with a headache needs an evaluation',
                'Now: call 911',
              ],
              right: 1,
              why: 'The pressure is under 140/90, but sudden swelling of the face and hands plus a headache can come before preeclampsia shows on a cuff. She needs same-day evaluation.',
            },
            {
              do: 'Take call three',
              ask: 'At 36 weeks clear fluid began leaking an hour ago, with mild cramps. Which level?',
              replies: [
                'Routine: it is probably urine',
                'Today: mention it at tomorrow’s visit',
                'Now: she should come in, because her water may have broken',
              ],
              right: 2,
              why: 'Leaking fluid may be broken membranes. Infection risk rises once they break, and labor may be starting. She comes in now, and does not wait for a visit.',
            },
            {
              do: 'Give each caller your teaching',
              see: 'You tell each one what you think, why, and what would make it more urgent. You ask each to repeat the plan, and write the call in her chart with the time.',
            },
          ],
          record: 'In your own words: what made call two harder than the other two?',
          after: 'Call two had no frightening number. The pattern of swelling and headache was the clue. That is the skill.',
        },
      },
      {
        say: 'Now the mistakes I see most. Three of them cause most of the trouble, and all three are easy to catch once you know them.',
        board: {
          title: 'Mistakes to catch in yourself',
          lines: [
            'Dating from conception instead of the LMP',
            'Forgetting a miscarriage in gravida',
            'Trusting one number when the symptoms say otherwise',
            '“It’s normal” said before you have asked questions',
            'No time or plan written in the chart',
          ],
        },
      },
      { say: 'Notice that two are about numbers and one is about attitude. Saying “that’s normal in pregnancy” before you ask questions is the most dangerous one.' },
      {
        check: {
          ask: 'A patient’s pressure is 118/76 but she has a severe headache and flashing lights. What does the normal pressure tell you?',
          replies: [
            'She is fine, so send her home',
            'It is not enough: symptoms still need a report to the provider',
            'She is anxious, not ill',
            'Recheck her pressure in a week',
          ],
          right: 1,
          why: 'Symptoms count as much as numbers. A normal reading can change within hours, and a severe headache with visual change is a reason to call the provider whatever the cuff says.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write what routine, today and now mean, with one example of each.',
          example: 'Routine: mild nausea, teach small meals. Today: swollen face and headache. Now: fluid leaking at 36 weeks.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Date it twice, write the history exactly, and sort the call by how fast the baby or mother could be hurt. Practice makes the sorting quick.' },
    ],
    recap: [
      'Date a pregnancy by the LMP and check it a second way. Count days, then divide by seven for weeks.',
      'GTPAL counts every pregnancy and every loss exactly. Twins are one birth.',
      'A fundal height more than 2 cm off the weeks is reported, not guessed about.',
      'Sort concerns into routine, today or now, and trust symptoms as much as numbers.',
    ],
    words: [
      { term: 'LMP', means: 'last menstrual period: the first day of it starts the count of weeks' },
      { term: 'GTPAL', means: 'chart shorthand: gravida, term, preterm, abortions and living children' },
      { term: 'triage', means: 'sorting by how urgent: routine, today or now' },
      { term: 'gestational diabetes', means: 'high blood sugar that first shows in pregnancy, usually screened at 24 to 28 weeks' },
      { term: 'ruptured membranes', means: 'the bag of water has broken, so fluid leaks from the vagina' },
    ],
    homework: {
      deed: 'Write six prenatal cases and sort each as routine, today or now',
      how: '1. Open the CDC pregnancy warning signs page and read it once. 2. On paper or in a document, write six short cases, each two or three sentences, two for each level. Include one that needs a date or GTPAL worked out. 3. Write an answer key with one sentence of why for each. 4. Ask someone to sort them without the key, and mark where you disagree. 5. Keep the page. These are practice cases, not advice to any real person.',
      link: 'https://www.cdc.gov/pregnancy/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs302-6',
    title: 'Labor strips and postpartum checks',
    minutes: 14,
    goals: [
      'Work out contraction timing and rest between them',
      'Name a fetal heart pattern and the first response',
      'Do a postpartum check and spot early bleeding',
    ],
    steps: [
      {
        say: 'Today we practice the two places where minutes matter most: labor, and the first hours after birth. Both are about patterns, so we drill them.',
        board: {
          title: 'NURS 302 · Lesson 6: Labor and postpartum',
          lines: [
            'Contraction timing: frequency, duration, rest',
            'The monitor strip: the four dips',
            'Categories I, II and III',
            'The postpartum check: BUBBLE-LE',
          ],
        },
      },
      { say: 'Start with timing. Frequency is start to start. Duration is how long one lasts. The rest lies between them, and the baby recovers in it.' },
      {
        solve: {
          title: 'How much rest between?',
          prompt: 'Contractions begin every 4 minutes and each lasts 70 seconds. How many seconds of rest does she get between the end of one and the start of the next?',
          answer: 170,
          unit: 'seconds',
          hints: [
            'Change 4 minutes into seconds first: 4 × 60.',
            '240 seconds from start to start. Take away the 70 seconds the contraction itself lasts.',
          ],
          solution: '4 minutes is 240 seconds. 240 − 70 = 170 seconds of rest. If the rest shrinks a lot, the baby gets little time to recover, so the nurse watches the monitor closely.',
          after: 'Long or very close contractions leave short rests. That is why we count rest, not just frequency.',
        },
      },
      {
        say: 'Now the strip. You met the dips as VEAL CHOP. In practice you match each dip to its shape and its timing against the contraction.',
        board: {
          title: 'Match the dip to its picture',
          lines: [
            'EARLY: smooth, mirrors the contraction, same timing',
            'LATE: smooth, starts after the contraction peaks',
            'VARIABLE: abrupt, jagged, any timing, any depth',
            'ACCELERATION: a brief rise: a good sign',
            'First read the baseline, 110 to 160, then the dips',
          ],
        },
      },
      {
        check: {
          ask: 'The heart rate falls suddenly with sharp edges, at different times from one contraction to the next. Which pattern is it, and what first?',
          replies: [
            'Early deceleration: no action',
            'Late deceleration: stop oxytocin and ask her to sit up',
            'Variable deceleration: change her position, then tell the provider if it repeats',
            'Acceleration: increase oxytocin',
          ],
          right: 2,
          why: 'Abrupt, irregular dips are variable decelerations, usually from the cord being squeezed. Changing her position often relieves it. If it keeps happening, the provider needs to know.',
        },
      },
      {
        say: 'Many hospitals sort the whole strip into three categories. Know what each one means for what you do.',
        board: {
          title: 'Three categories',
          lines: [
            'Category I: normal: routine watching continues',
            'Category II: unclear: closer watching, fix what you can',
            'Category III: abnormal: call for help right now',
            'Typical Category III: no variability with repeated dips',
            'Your unit’s own policy sets the exact steps',
          ],
        },
      },
      {
        check: {
          ask: 'The strip is labeled Category III. What is your first move?',
          replies: [
            'Wait ten minutes to see if it settles',
            'Call the provider at once, turn her on her side and start the unit’s emergency steps',
            'Document it and recheck at the next visit',
            'Ask the family to leave the room',
          ],
          right: 1,
          why: 'Category III means the baby may be in trouble. You call for help immediately and begin the measures your unit uses. Documenting comes right after, not before.',
        },
      },
      { say: 'Now the baby is born and the mother enters the fourth stage. The check you do every 15 minutes for the first hour has a mnemonic: BUBBLE-LE.' },
      {
        say: 'Breasts, Uterus, Bladder, Bowel, Lochia, Episiotomy or perineum, Legs, Emotions. Each letter is something you look at, in order, every time.',
        board: {
          title: 'BUBBLE-LE',
          lines: [
            'Breasts: soft, filling? Nipples intact?',
            'Uterus: fundus firm, midline, near the navel',
            'Bladder: empty? A full one pushes the fundus up',
            'Bowel, Lochia: bleeding amount, color, clots',
            'Episiotomy or perineum, Legs, Emotions',
          ],
        },
      },
      { say: 'The fundus should feel firm, like a grapefruit. A soft, boggy uterus cannot squeeze its blood vessels shut.' },
      { say: 'That is the most common cause of heavy bleeding after birth, and it is the one you can fix fastest with your hands.' },
      {
        lab: {
          title: 'A postpartum check at 2 hours',
          at: 0,
          intro: 'Come to the demonstration table. Our simulator mother gave birth two hours ago. Do your BUBBLE-LE check and watch for early trouble.',
          steps: [
            {
              do: 'Read the chart and take her vitals',
              see: 'Vaginal birth 2 hours ago. Pressure 118/74, pulse 84, temperature 98.4 °F. Bleeding was moderate at birth.',
            },
            {
              do: 'Feel the fundus',
              ask: 'It is soft, above the navel, and pushed to the right. What do you do first?',
              replies: [
                'Massage the fundus until firm, help her empty her bladder, and recheck',
                'Press once hard and leave the room',
                'Document it and recheck in four hours',
              ],
              right: 0,
              why: 'A soft fundus pushed to one side often means a full bladder stops it squeezing. Massage firms it, and an empty bladder lets it stay firm. Recheck, and call if it will not.',
            },
            {
              do: 'Check the pad',
              ask: 'The pad is soaked through in 20 minutes with a clot the size of an egg. What now?',
              replies: [
                'Change the pad and see her at the next check',
                'Call the provider right away: this is heavy bleeding',
                'Tell her this is normal after birth',
              ],
              right: 1,
              why: 'A pad soaked in under an hour, or a large clot, is heavy bleeding. Postpartum hemorrhage can worsen fast, so you stay with her, massage the fundus and call for help.',
            },
            {
              do: 'Take vitals again',
              ask: 'Now pulse 112 and pressure 96/58, from 84 and 118/74. What does the trend suggest?',
              replies: [
                'She is simply tired',
                'Blood loss: the body is racing the heart to make up for it',
                'Normal pain after birth',
              ],
              right: 1,
              why: 'A rising pulse with a falling pressure suggests she is losing blood. The pulse rises first. A low pressure is a late sign, so you act on the pulse trend.',
            },
          ],
          record: 'In your own words: why do we watch the pulse trend before the blood pressure?',
          after: 'The pulse climbs first and the pressure falls last. Catch the trend and you catch the bleed early.',
        },
      },
      {
        say: 'Remember the four causes of heavy bleeding as the four Ts. Tone is a soft uterus. Tissue is placenta left behind.',
        board: {
          title: 'Why she bleeds: the four Ts',
          lines: [
            'Tone: a soft uterus: the most common cause',
            'Tissue: placenta or clots left behind',
            'Trauma: a tear or a cut',
            'Thrombin: a clotting problem',
            'Your job: find it early, call, and stay with her',
          ],
        },
      },
      { say: 'Trauma is a tear, and thrombin is a clotting problem. You will not fix the last two, but you will be the first to see the bleeding.' },
      {
        explain: {
          ask: 'In your own words: why does a full bladder make the uterus bleed more?',
          look: ['bladder', 'uterus', 'firm', 'squeeze', 'bleed'],
          model: 'A full bladder pushes the uterus up and to one side and keeps it from contracting firmly. A soft uterus cannot squeeze its vessels shut, so it bleeds. Emptying the bladder lets it firm up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In real life you do all of this while talking kindly to a frightened patient. Practice the checks until your hands know them.' },
      { say: 'Time the contractions, name the dip, feel the fundus, and trust the trend. Four habits that every maternity nurse repeats all shift long.' },
    ],
    recap: [
      'Frequency is start to start. Rest is what is left between contractions, and the baby needs it.',
      'Late dips mean low oxygen. Variable dips mean the cord is squeezed. Category III means call for help now.',
      'BUBBLE-LE is the postpartum check. A soft, displaced fundus often means a full bladder.',
      'A rising pulse with falling pressure means bleeding, and the four Ts name the causes.',
    ],
    words: [
      { term: 'frequency', means: 'how often contractions come, timed from the start of one to the start of the next' },
      { term: 'fundus', means: 'the top of the uterus, felt through the belly after birth' },
      { term: 'boggy', means: 'soft and relaxed, a uterus that is not squeezing shut' },
      { term: 'lochia', means: 'the bleeding and discharge after birth: red at first, then pink-brown, then pale' },
      { term: 'postpartum hemorrhage', means: 'heavy bleeding after birth; the nurse watches for it closely in the first hours' },
      { term: 'variable deceleration', means: 'a sudden, jagged drop in the baby’s heart rate, often from the cord being squeezed' },
    ],
    homework: {
      deed: 'Make a “when to come in” sheet and time 10 practice contractions',
      how: '1. On one page, write plain-word advice for when a patient in labor should call or come in: contraction timing your hospital might use, water breaking, bleeding, less movement. Mention that her own provider’s rule comes first. 2. Open a stopwatch app. Have a friend tap start at random moments to pretend a contraction begins and ends, ten times. 3. Work out the frequency and the rest each time and write them down. 4. Keep the page and the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs302-7',
    title: 'Newborn numbers: weight, feeds, diapers',
    minutes: 13,
    goals: [
      'Calculate weight loss as a percent and judge it',
      'Use diaper and feeding counts to judge intake',
      'Recognize jaundice that needs a report',
    ],
    steps: [
      {
        say: 'A newborn cannot tell you what is wrong. So the nurse listens through numbers: weight, feeds, diapers and color. Today we practice reading them.',
        board: {
          title: 'NURS 302 · Lesson 7: Newborn numbers',
          lines: [
            'Weight loss as a percent',
            'Wet and dirty diapers by day of life',
            'Feeding counts and a good latch',
            'Jaundice: when it is a warning',
          ],
        },
      },
      { say: 'Almost every newborn loses some weight in the first days, then regains it by about two weeks. The question is how much, and which way it is heading.' },
      {
        say: 'Percent loss is birth weight minus today’s weight, divided by birth weight, times 100. Do the subtraction before the division.',
        board: {
          title: 'Percent weight loss',
          lines: [
            '(birth weight − today’s weight) ÷ birth weight × 100',
            'Use the same unit for both: grams or pounds',
            'Common watch point: 10% or more',
            'Most babies regain birth weight in 10 to 14 days',
            'The trend matters more than a single day',
          ],
        },
      },
      {
        solve: {
          title: 'Percent weight loss',
          prompt: 'A baby weighed 3,400 g at birth and 3,162 g on day 3. What percent of her birth weight has she lost?',
          answer: 7,
          unit: '%',
          hints: [
            'Subtract first: 3,400 − 3,162 = ?',
            'She lost 238 g. Now divide by the birth weight, 3,400, then multiply by 100.',
          ],
          solution: '3,400 − 3,162 = 238 g. 238 ÷ 3,400 = 0.07. Times 100 is 7%. That is within what is often seen on day 3, as long as feeding is going well.',
          after: 'Seven percent on day three, feeding well, is reassuring. The same weight with poor feeding would not be.',
        },
      },
      {
        solve: {
          title: 'Is this too much?',
          prompt: 'A baby weighed 3,000 g at birth and 2,640 g at 3 days old. What percent has he lost?',
          answer: 12,
          unit: '%',
          hints: [
            'Find the loss in grams, then divide by 3,000.',
            '3,000 − 2,640 = 360 g. 360 ÷ 3,000 = 0.12.',
          ],
          solution: '3,000 − 2,640 = 360 g. 360 ÷ 3,000 = 0.12, which is 12%. That is above the common 10% watch point, so you tell the provider and look at feeding.',
          after: 'Twelve percent is a reason to act. You report it, help with feeding, and recheck soon.',
        },
      },
      {
        say: 'Diapers tell the same story. A baby who is drinking enough makes more wet and dirty diapers each day, until about day five.',
        board: {
          title: 'Expected diapers by day of life',
          lines: [
            'Day 1: 1 wet, 1 stool (first stool is black-green)',
            'Day 2: 2 wet, 2 stools',
            'Day 3: 3 wet, stools turning green-brown',
            'Day 4: 4 wet, stools turning yellow',
            'Day 5 on: 6 or more wet, 3 or more yellow stools',
          ],
        },
      },
      {
        check: {
          ask: 'A breastfed baby is 4 days old and has had only 2 wet diapers in the last day. What does this suggest?',
          replies: [
            'She is probably getting enough, so nothing to do',
            'Below the expected 4, so she may not be getting enough: report it and check the feeding',
            'It is normal until day 7',
            'She needs water between feeds',
          ],
          right: 1,
          why: 'By day 4 you expect about 4 wet diapers. Two suggests low intake. Newborns do not need water, so the answer is to look at feeding and tell the provider.',
        },
      },
      { say: 'Breastfed babies feed about 8 to 12 times in 24 hours, with hungry cues like rooting and hands to mouth.' },
      { say: 'A formula-fed baby needs roughly 2.5 ounces per pound per day in the early months. That is a rule of thumb, not an order.' },
      {
        solve: {
          title: 'Formula for one feed',
          prompt: 'A formula-fed baby weighs 8 pounds. Using about 2.5 ounces of formula per pound per day, and 8 equal feeds a day, how many ounces is each feed?',
          answer: 2.5,
          unit: 'ounces',
          hints: [
            'First find the day’s total: 2.5 ounces × 8 pounds.',
            'That is 20 ounces in a day. Share it across 8 feeds.',
          ],
          solution: '2.5 × 8 = 20 ounces a day. 20 ÷ 8 feeds = 2.5 ounces a feed. This is a common rule of thumb, and the pediatric provider’s plan comes first.',
          after: 'A rule of thumb gets you close. The baby’s cues and the provider’s order finish the job.',
        },
      },
      { say: 'A good latch is wide, deep and quiet. You hear swallowing, not clicking, and it should not hurt after the first seconds.' },
      { say: 'Cracked nipples and a clicking sound suggest a shallow latch. It is fixable, and she should not be left to suffer through it.' },
      { say: 'In the lab, do each number twice: once by the formula and once by a rough estimate. If the two disagree, something is wrong.' },
      {
        lab: {
          title: 'A day-three newborn check',
          at: 0,
          intro: 'Come to the demonstration table. Our newborn simulator is three days old. Read her numbers and decide who needs to hear about them.',
          steps: [
            {
              do: 'Weigh her and work out the loss',
              ask: 'Birth 3,300 g. Today 3,102 g. What is her percent loss?',
              replies: ['6%', '0.6%', '16%'],
              right: 0,
              why: '3,300 − 3,102 = 198 g. 198 ÷ 3,300 = 0.06, which is 6%. Check by estimating: 10% of 3,300 is 330, and 198 is a little over half that.',
            },
            {
              do: 'Read the diaper log',
              see: 'Last 24 hours: 3 wet diapers, 2 green-brown stools. For day 3 that matches what you expect.',
            },
            {
              do: 'Watch a feed',
              ask: 'Her mother winces, and you hear clicking at the breast. What do you do?',
              replies: [
                'Help her re-latch and offer a lactation consultant',
                'Tell her to push through the pain',
                'Switch to formula without asking her',
              ],
              right: 0,
              why: 'Clicking and pain suggest a shallow latch. A calm re-latch and a lactation consultant usually fix it. It is her choice how she feeds, and you support it.',
            },
            {
              do: 'Look at her skin',
              ask: 'The yellow color reaches her chest at 52 hours of age. What do you do?',
              replies: [
                'Tell the provider so a bilirubin level can be checked',
                'Wait: all babies turn yellow',
                'Put her in sunlight by the window',
              ],
              right: 0,
              why: 'Yellow that is spreading down the body needs a bilirubin check. Sunlight is not a safe treatment. A skin meter or a blood test tells how high it is.',
            },
          ],
          record: 'In your own words: which two numbers, taken together, tell you a baby is feeding well?',
          after: 'Weight, diapers, feeds and color: four small numbers, one healthy baby.',
        },
      },
      {
        say: 'Jaundice is a yellow color from bilirubin building up. Most of it is harmless. Yellow in the first 24 hours never is.',
        board: {
          title: 'Jaundice: when to report',
          lines: [
            'Yellow in the first 24 hours of life: report at once',
            'Yellow spreading to the belly, arms or legs',
            'Very sleepy, feeding poorly, pale stools',
            'Treatment may be light therapy, called phototherapy',
            'Teach parents: feed often, watch the color, report',
          ],
        },
      },
      {
        check: {
          ask: 'A baby looks yellow at 20 hours old. What do you do?',
          replies: [
            'Nothing: newborn jaundice is always normal',
            'Wait until she is 3 days old',
            'Tell the provider now, because early jaundice needs a bilirubin check',
            'Tell the mother to put her in the sun',
          ],
          right: 2,
          why: 'Jaundice that appears before 24 hours is a warning that may point to blood problems. It needs a prompt bilirubin check, not waiting.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the formula for percent weight loss and the point at which you would tell the provider.',
          example: '(birth minus today) divided by birth times 100. At 10% or more, or if the baby is feeding poorly, tell the provider.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Parents will ask, “Is this normal?” Give them the number, what it means, and what you will watch next. That calms people.' },
      { say: 'A newborn speaks in numbers. Weigh, count diapers, count feeds and look at the color. When two of the four disagree with the baby’s age, ask why.' },
    ],
    recap: [
      'Percent loss is (birth − today) ÷ birth × 100. Watch at 10% or more, and watch the trend.',
      'Diapers rise day by day: about 1, 2, 3, 4 wet, then 6 or more from day 5.',
      'Breastfed babies feed 8 to 12 times a day. A good latch is deep and quiet.',
      'Yellow in the first 24 hours, or spreading yellow with poor feeding, is reported at once.',
    ],
    words: [
      { term: 'percent weight loss', means: 'how much of the birth weight has been lost, as a percent' },
      { term: 'latch', means: 'how the baby’s mouth takes the breast; a deep latch is comfortable and effective' },
      { term: 'lactation consultant', means: 'a specialist who helps with breastfeeding' },
      { term: 'jaundice', means: 'a yellow color of the skin and eyes from bilirubin' },
      { term: 'bilirubin', means: 'a yellow substance made when old red blood cells break down' },
      { term: 'phototherapy', means: 'treatment with special light to lower bilirubin' },
    ],
    homework: {
      deed: 'Build a spreadsheet that works out weight loss and flags 10%',
      how: '1. Open Excel or Google Sheets. 2. Make columns for birth weight, today’s weight, loss in grams and percent loss. 3. Write a formula for the percent, and a fifth column that says “tell provider” if the loss is 10% or more. 4. Test it with five made-up babies, one at exactly 10%. 5. Save the file. These are practice numbers, not real patients.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs302-8',
    title: 'Pediatric doses: fresh cases, caught errors',
    minutes: 14,
    goals: [
      'Work a children’s dose from weight to milliliters',
      'Catch unit, decimal and weight mistakes',
      'Run the five checks on a fresh case',
    ],
    steps: [
      {
        say: 'Children are dosed by weight, and the margin for error is small. Today you work fresh cases and catch mistakes.',
        board: {
          title: 'NURS 302 · Lesson 8: Pediatric doses',
          lines: [
            'Pounds to kilograms to milligrams to milliliters',
            'Daily doses split into smaller ones',
            'Three mistakes: unit, decimal, weight',
            'The five checks, on a fresh order',
          ],
        },
      },
      { say: 'A wrong dose in an adult is a problem. In a toddler the same slip can be dangerous, because there is so little room.' },
      { say: 'You know the five checks from unit one: weight, range, math, label and last dose. Now we use them in order, every time, with no skipping.' },
      {
        solve: {
          title: 'Pounds to kilograms',
          prompt: 'A baby weighs 8 pounds 6 ounces, which is 8.375 pounds. What is her weight in kilograms? Divide by 2.2 and round to one decimal.',
          answer: 3.8,
          tolerance: 0.05,
          unit: 'kg',
          hints: [
            'Divide 8.375 by 2.2.',
            '8.375 ÷ 2.2 is about 3.807. Round to one decimal.',
          ],
          solution: '8.375 ÷ 2.2 = 3.807, which rounds to 3.8 kg. A quick sense check: a kilogram is a bit over two pounds, so 8 pounds is under 4 kg.',
          after: 'Most hospitals weigh in kilograms directly. When you must convert, always sense-check it.',
        },
      },
      {
        say: 'Now a full dose. An order gives mg per kilogram. Find the dose in mg, then change it to mL by the bottle’s strength.',
        board: {
          title: 'From order to syringe',
          lines: [
            'Weight in kg (from the chart)',
            'Dose in mg = mg per kg × kg',
            'Compare with the safe range, both ends',
            'mL = dose ÷ strength in mg × volume it comes in',
            'Does the number of mL make sense?',
          ],
        },
      },
      {
        solve: {
          title: 'A dose in milliliters',
          prompt: 'A child weighs 44 pounds (20 kg). The order is 15 mg per kg of acetaminophen. The liquid is 160 mg in each 5 mL. How many mL do you draw up? Round to one decimal.',
          answer: 9.4,
          tolerance: 0.1,
          unit: 'mL',
          hints: [
            'First the dose in mg: 15 mg × 20 kg.',
            'That is 300 mg. Now 300 ÷ 160 × 5.',
          ],
          solution: '15 × 20 = 300 mg. 300 ÷ 160 = 1.875. 1.875 × 5 mL = 9.375, about 9.4 mL. Sense check: 300 mg is nearly two 160 mg doses, so a little under 10 mL.',
          after: 'Nearly two doses, a little under 10 mL. A sense check like that catches most slips.',
        },
      },
      { say: 'Always work in this order and say each step aloud. Skipping a step is how a careful nurse makes a careless mistake.' },
      { say: 'Some orders give a total per day, to be split. “40 milligrams per kilogram per day, divided every 8 hours” means three equal doses.' },
      {
        solve: {
          title: 'A daily dose split three ways',
          prompt: 'A child weighs 15 kg. The order (a made-up drug for this problem) is 40 mg per kg per day, divided every 8 hours. How many mg is each single dose?',
          answer: 200,
          unit: 'mg',
          hints: [
            'First the whole day: 40 × 15.',
            '600 mg a day. Every 8 hours is three doses in 24 hours.',
          ],
          solution: '40 × 15 = 600 mg per day. Every 8 hours is 3 doses a day, so 600 ÷ 3 = 200 mg a dose. Never give the whole daily amount in one dose.',
          after: 'Per day and per dose are different numbers. Reading that one word carefully protects the child.',
        },
      },
      {
        say: 'Three mistakes hurt children most: a wrong unit, a misplaced decimal and the wrong weight. Hospitals ban risky abbreviations.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Pounds typed where kilograms belong: about 2.2 times off',
            'Decimal slip: 0.5 mg read as 5 mg is ten times too much',
            'Write 0.5, with a leading zero; never write .5',
            'Never write a trailing zero: 5, not 5.0',
            'Write “mcg”, not the symbol µg, and write out “units”',
          ],
        },
      },
      {
        check: {
          ask: 'An order reads “.5 mg”. What is the safest thing to do?',
          replies: [
            'Give 5 mg, because the dot is probably a smudge',
            'Give it as 0.5 and say nothing',
            'Ignore the order and wait for the next shift',
            'Clarify with the prescriber and ask for it to be written 0.5 mg',
          ],
          right: 3,
          why: 'A missing leading zero is how 0.5 gets read as 5, ten times too much. You clarify and ask for the order to be rewritten, instead of guessing.',
        },
      },
      {
        check: {
          ask: 'Your math says to draw up 94 mL of liquid medicine for a toddler. What do you do?',
          replies: [
            'Draw it up, since the math says so',
            'Stop: a dose that large is a red flag, so recalculate and ask for a second check',
            'Round it to 90 mL and give it in two parts',
            'Give a half dose to be safe',
          ],
          right: 1,
          why: 'A teaspoon is about 5 mL, so 94 mL is far too much for a child. A decimal slip is likely. Recalculate, and have another nurse check before you go on.',
        },
      },
      { say: 'Hospitals ask for a second nurse to check many children’s doses. The second nurse must work the dose alone, not just nod.' },
      { say: 'Ask pharmacy or the prescriber whenever a number looks wrong. A careful question about a child’s dose is never a bother.' },
      {
        lab: {
          title: 'The second check at the cart',
          at: 2,
          intro: 'Come to the medication cart. Caleb has done his math and asks you to check it independently, which is exactly how a hospital double check works.',
          steps: [
            {
              do: 'Read the order and the chart',
              see: 'Order: acetaminophen 300 mg by mouth now. The order lists 44 lb. The chart weight is 20 kg, and the allergy band reads: none known. The liquid is 160 mg in 5 mL.',
            },
            {
              do: 'Choose the dosing weight',
              ask: 'Which weight do you dose from?',
              replies: [
                'The chart’s kilogram weight, and check that it matches the pounds',
                'Guess by looking at the child',
                'Whichever is smaller',
              ],
              right: 0,
              why: 'Dose from the measured weight in kilograms. 44 lb ÷ 2.2 = 20 kg, so the two match. If they did not, you would stop and recheck the weight.',
            },
            {
              do: 'Work the volume yourself',
              ask: 'Without looking at Caleb’s answer: how many mL is 300 mg?',
              replies: ['9.4 mL', '0.94 mL', '94 mL'],
              right: 0,
              why: '300 ÷ 160 × 5 = 9.375, about 9.4 mL. Doing it independently and then comparing is the point: two separate answers that match are strong evidence.',
            },
            {
              do: 'Ask about the last dose',
              ask: 'What must the parent tell you before you give it?',
              replies: [
                'The time of the last dose, and any other medicine with acetaminophen in it',
                'Nothing: the order is enough',
                'Only what flavor she prefers',
              ],
              right: 0,
              why: 'A recent dose or a cold medicine that also contains acetaminophen can lead to too much. Last dose and the other medicines are part of the check, as the math is.',
            },
            {
              do: 'Compare with Caleb and document',
              see: 'Your 9.4 mL matches his. You both initial the check, and he gives it with an oral syringe. You chart the dose, the time and the child’s response.',
            },
          ],
          record: 'In your own words: why is it better to work the dose yourself than to read Caleb’s answer first?',
          after: 'An independent check is only independent if you do not look at the answer first. Caleb and you both did it right.',
        },
      },
      {
        say: 'For families at home: use the syringe that came with the medicine, never a kitchen spoon, and write down each dose.',
        board: {
          title: 'Teach families about medicine',
          lines: [
            'Use the dosing syringe that came with it, in mL',
            'Write down the time of each dose',
            'Do not give two medicines with the same ingredient',
            'No aspirin for a child with a viral illness',
            'Ask the provider or pharmacist before cold medicines',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we sense-check every dose even when the math looks right?',
          look: ['sense', 'decimal', 'error', 'child', 'check'],
          model: 'Because one slipped decimal or a wrong weight can turn a safe dose into a ten-times overdose. A quick sense check, like a teaspoon being about 5 mL, catches mistakes that careful arithmetic still can make.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Never rush a children’s dose because the unit is busy. A calm no, a recheck, and a question are part of the job.' },
      { say: 'Weight, range, math, label, last dose, and a sense check on top. It takes two minutes, and it is the slowest and the most important thing you do.' },
    ],
    recap: [
      'Dose from the measured weight in kilograms: kg = pounds ÷ 2.2. Check the range at both ends.',
      'Per-day orders are divided into single doses. Read “per day” and “per dose” carefully.',
      'Write 0.5, never .5, and never a trailing zero. Clarify any doubtful order before acting.',
      'Sense-check every volume. An independent second check only counts if you do not read the first answer.',
    ],
    words: [
      { term: 'mg per kg', means: 'milligrams of a medicine for each kilogram the child weighs' },
      { term: 'safe range', means: 'the lowest and highest doses that are safe and useful for a given weight' },
      { term: 'independent double check', means: 'a second nurse works the dose alone and then compares answers' },
      { term: 'leading zero', means: 'the zero written before a decimal point, as in 0.5, so it is not misread' },
      { term: 'oral syringe', means: 'a needleless syringe that measures liquid medicine in milliliters' },
    ],
    homework: {
      deed: 'Write eight dose problems with an answer key and a five-check card',
      how: '1. Write eight pediatric dose problems like today’s: some in pounds, one per-day split, one with a mistake on purpose (a wrong decimal or unit). 2. Solve them yourself on paper and write the answer key. 3. Write a card with the five checks and the sense check. 4. Ask a friend to solve two, and see where they slip. 5. Keep the page. These are practice problems only, never real doses for a real child.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs302-9',
    title: 'On the job: the prenatal intake and an SBAR call',
    minutes: 14,
    goals: [
      'Do a first-visit intake and reconcile a medicine list',
      'Name what to screen for privately and with an interpreter',
      'Give a clear SBAR report to a provider',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. This unit follows real cases the way a nurse meets them on a shift, starting with a first prenatal visit.',
        board: {
          title: 'NURS 302 · Lesson 9: The prenatal intake',
          lines: [
            'The case: Ms. Cole, first visit, 9 weeks',
            'The intake form and the medicine list',
            'Screening, privacy and interpreters',
            'Reporting it: SBAR to the provider',
          ],
        },
      },
      { say: 'Ms. Cole is 31 and pregnant for the first time. By her last period she is 9 weeks along. She has had high blood pressure for three years.' },
      {
        say: 'A nurse in a clinic or office does the intake. It is the first full picture of her, and most of it goes into the electronic health record, the EHR.',
        board: {
          title: 'What an intake gathers',
          lines: [
            'Dates: LMP, due date, GTPAL',
            'Health history, surgeries, allergies',
            'Every medicine, vitamin and supplement',
            'Family history, habits, home and support',
            'Today’s vitals, weight and a urine sample',
          ],
        },
      },
      { say: 'Ms. Cole says she takes lisinopril for her blood pressure, started a prenatal vitamin last week, and takes ibuprofen for headaches.' },
      { say: 'Listing every medicine is medication reconciliation. Compare what she says, the bottles and the chart. Ask about herbs and store-bought products too.' },
      {
        say: 'Some medicines are unsafe in pregnancy. Lisinopril is an ACE inhibitor, a class that can harm a baby, so providers usually change it early.',
        board: {
          title: 'Ms. Cole’s list',
          lines: [
            'Lisinopril: an ACE inhibitor: the provider will review it',
            'Ibuprofen: generally avoided in pregnancy: ask the provider',
            'Prenatal vitamin: good: folic acid is in it',
            'The nurse does not change a medicine alone',
            'The patient does not stop one before she is told how',
          ],
        },
      },
      {
        check: {
          ask: 'You see lisinopril on Ms. Cole’s list. What do you tell her and the provider?',
          replies: [
            'Tell her to stop it today, since pregnancy makes it unsafe',
            'Say nothing, because the provider already knows',
            'Tell the provider now, and ask her not to change anything until she hears the plan',
            'Tell her to take half the dose',
          ],
          right: 2,
          why: 'The list needs a prompt review, but stopping blood pressure medicine suddenly can be dangerous too. The provider picks a safer plan. You report it and keep her safe in the meantime.',
        },
      },
      {
        say: 'Typical first-visit labs: blood type and Rh, blood count, rubella immunity, hepatitis B, syphilis, HIV and a urine culture. The clinic’s list rules.',
        board: {
          title: 'Common first-visit tests',
          lines: [
            'Blood type and Rh, antibody screen',
            'Blood count (CBC): anemia?',
            'Rubella immunity, hepatitis B, syphilis, HIV',
            'Urine culture, and a sexually transmitted infection test',
            'Each one is offered with a plain reason why',
          ],
        },
      },
      { say: 'Two rules shape how you talk. First, anyone who prefers another language is offered a qualified interpreter, not a family member.' },
      { say: 'Second, a patient’s information belongs to her. Share it only with those on the care team who need it. HIPAA is the law behind that.' },
      {
        check: {
          ask: 'Ms. Cole speaks mainly Spanish. Her teenage niece offers to translate the intake. What is the best choice?',
          replies: [
            'Accept: she knows her best',
            'Use a qualified medical interpreter, in person or by phone or video',
            'Skip the questions she cannot answer in English',
            'Ask her husband to decide for her',
          ],
          right: 1,
          why: 'A trained interpreter is accurate and keeps private details private. A minor should never interpret a medical visit, and a family member may change or soften what is said.',
        },
      },
      {
        say: 'Some questions must be asked when she is alone with you: safety at home, drugs and alcohol, and mood. Say it is routine for every patient.',
        board: {
          title: 'Ask privately, ask everyone',
          lines: [
            'Do you feel safe at home?',
            'Alcohol, tobacco, vaping, other drugs?',
            'How is your mood? (a short depression screen)',
            'Say: “We ask every patient these questions”',
            'Know your clinic’s steps if the answer is not safe',
          ],
        },
      },
      {
        check: {
          ask: 'Her husband will not leave the room during the intake. Which is the best way to get a private moment?',
          replies: [
            'Skip the questions about safety',
            'Ask the questions in front of him',
            'Walk her to give a urine sample and ask privately on the way',
            'Tell him he is not allowed to stay in the clinic',
          ],
          right: 2,
          why: 'A routine reason to walk with her gives a private moment without a confrontation. Never ask about abuse in front of a partner, who may be the cause.',
        },
      },
      {
        lab: {
          title: 'Intake for Ms. Cole',
          at: 0,
          intro: 'Come to the demonstration table. Our simulator is Ms. Cole. Walk through the intake the way a clinic nurse would.',
          steps: [
            {
              do: 'Read the intake form',
              see: 'Age 31. LMP 9 weeks ago. G1 P0. Hypertension for 3 years. No known allergies. Today’s blood pressure is 134/86.',
            },
            {
              do: 'Reconcile her medicines',
              ask: 'She names three items. Which one do you report first?',
              replies: [
                'The prenatal vitamin',
                'Lisinopril, because of the risk to the baby',
                'None: the provider will see the chart',
              ],
              right: 1,
              why: 'Lisinopril carries the clearest risk for a developing baby, so it comes first. Ibuprofen goes on your list too. The vitamin is the one thing here you are glad to see.',
            },
            {
              do: 'Choose a lab explanation',
              ask: 'She asks why she is having an HIV test. What do you say?',
              replies: [
                'It is routine for every pregnant patient, and treatment can protect the baby if needed',
                'We think you are at risk',
                'It is required, and you cannot refuse',
              ],
              right: 0,
              why: 'It is offered to everyone, and care can prevent passing HIV to the baby. In most places she may decline. A calm plain reason respects her.',
            },
            {
              do: 'Make the call',
              see: 'You have a clear picture. You are ready to give an SBAR report to the provider.',
            },
          ],
          record: 'In your own words: what are two risks on Ms. Cole’s list you must report?',
          after: 'You reported the one with the clearest risk first. That is how a busy provider wants it.',
        },
      },
      {
        say: 'SBAR is how nurses talk to providers: Situation, Background, Assessment, Recommendation. Put the point first, in under a minute.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: who and what, in one sentence',
            'Background: the history that matters',
            'Assessment: what you found, and what you think',
            'Recommendation: what you ask for, and when',
            'Say your numbers. Never say “she looks off”',
          ],
        },
      },
      {
        code: {
          title: 'Write the SBAR for Ms. Cole',
          kind: 'write',
          prompt: 'Write the SBAR you would give the provider about Ms. Cole. Use the four labels, name her medicines and her blood pressure, and end with your request.',
          starter: 'Patient is here for her first visit.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Has a Situation line', uses: 'Situation' },
            { name: 'Has a Background line', uses: 'Background' },
            { name: 'Has an Assessment line', uses: 'Assessment' },
            { name: 'Has a Recommendation line', uses: 'Recommend' },
            { name: 'Names lisinopril', uses: 'lisinopril', flags: 'i' },
            { name: 'Names ibuprofen', uses: 'ibuprofen', flags: 'i' },
            { name: 'Gives her blood pressure', uses: '134/86' },
          ],
          hints: [
            'Start with “Situation:” and say who she is, her weeks and why you are calling.',
            'In Background, list the high blood pressure and the medicines. In Recommendation, ask the provider to review them before she leaves.',
          ],
          solution: 'Situation: Ms. Cole, 31, is here for her first prenatal visit at 9 weeks and takes lisinopril. Background: She has had high blood pressure for three years, takes ibuprofen for headaches, and started a prenatal vitamin last week. Assessment: Her blood pressure today is 134/86 and she feels well. Recommendation: I recommend you review the lisinopril and ibuprofen before she leaves. I asked her not to change any medicine until you decide.',
          review: 'The professor looks for the four labeled parts, the point stated first, the actual numbers and medicines, and a specific request rather than a vague worry.',
          after: 'Four parts, real numbers, one clear ask. A provider can act on that in thirty seconds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is SBAR better than just describing everything you noticed?',
          look: ['point', 'first', 'short', 'ask', 'provider'],
          model: 'SBAR puts the main point first and keeps the story short, so a busy provider hears what matters and knows exactly what you need. A rambling report buries the problem.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A good intake gathers the whole picture, protects her privacy, and ends in a clear report. That is what clinics hire nurses to do every day.' },
    ],
    recap: [
      'An intake covers dates, history, allergies, every medicine, home life and vitals. Reconcile the medicine list with care.',
      'Report medicines that may harm a pregnancy. Never change one yourself, and never tell her to stop on her own.',
      'Use a qualified interpreter, protect privacy, and ask about safety and mood privately, of every patient.',
      'Give SBAR: Situation, Background, Assessment, Recommendation, with real numbers and a clear request.',
    ],
    words: [
      { term: 'intake', means: 'the first full gathering of a patient’s history, medicines and vitals at a visit' },
      { term: 'EHR', means: 'electronic health record: the patient’s chart kept on a computer' },
      { term: 'medication reconciliation', means: 'comparing every medicine a patient takes against the chart to find mistakes' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a way to report to a provider' },
      { term: 'interpreter', means: 'a trained person who translates between a patient and the care team' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of a patient’s health information' },
    ],
    homework: {
      deed: 'Record a 60-second SBAR about a made-up prenatal patient',
      how: '1. Invent a patient: age, weeks, one problem, one medicine, one vital sign. Use no real person. 2. Write the SBAR in four short parts, with the numbers in it. 3. Record yourself saying it on your phone and keep it under 60 seconds. 4. Listen once: did you say the point first, and make a clear request? 5. Record it again and keep the better one with your written version.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs302-10',
    title: 'On the job: postpartum rounds and discharge',
    minutes: 14,
    goals: [
      'Run a postpartum morning round on a real case',
      'Score a mood screen and respond to it correctly',
      'Teach discharge warning signs with teach-back',
    ],
    steps: [
      {
        say: 'Today is a postpartum floor, early morning. The mothers are tired, the babies are rooming in, and a nurse’s job is part checking and part teaching.',
        board: {
          title: 'NURS 302 · Lesson 10: Postpartum rounds',
          lines: [
            'The case: Dana, day 2 after a vaginal birth',
            'Morning checks and the charting',
            'The mood screen: baby blues or more?',
            'Discharge teaching: what makes her call',
          ],
        },
      },
      { say: 'Dana is 28 and gave birth to her first baby two days ago. Her baby sleeps in the room with her. Her partner has gone home to shower.' },
      {
        say: 'Rounds begin with the same BUBBLE-LE check you practiced, plus vitals, pain and a look at how she is coping. All of it is charted in the EHR.',
        board: {
          title: 'Postpartum morning round',
          lines: [
            'Vitals: pressure, pulse, temperature, breathing',
            'BUBBLE-LE: uterus, bleeding, bladder, legs, mood',
            'Pain, scored 0 to 10, and what helped',
            'Feeding, sleep, and how she is coping',
            'Chart it with times, in plain facts',
          ],
        },
      },
      { say: 'By day 2 the fundus has dropped, about one fingerbreadth a day below the navel, and the bleeding lightens. Ask about pain too.' },
      { say: 'You treat pain as ordered and record what helped. A mother in pain cannot feed, sleep or bond well, so pain is never a small thing.' },
      {
        check: {
          ask: 'On day 2 the fundus is firm and about one to two fingers below the navel, with moderate red bleeding. What does this suggest?',
          replies: [
            'A serious problem: call at once',
            'About what you expect: a firm uterus shrinking on schedule',
            'The uterus is boggy',
            'She needs a second check in the next minute',
          ],
          right: 1,
          why: 'A firm fundus that descends a fingerbreadth or so a day, with bleeding that is lighter each day, is the normal path. A boggy uterus, or bleeding that grows heavy, would be the worry.',
        },
      },
      { say: 'Dana is tearful this morning. She says she cries for no reason and is not hungry, but feels fine. Nearly everyone is emotional after giving birth.' },
      {
        say: 'Baby blues are tearfulness and mood swings in the first days, easing by about two weeks. Postpartum depression lasts longer and needs treatment.',
        board: {
          title: 'Blues or depression?',
          lines: [
            'Baby blues: first days, tearful, eases within 2 weeks',
            'Depression: lasts longer or grows worse',
            'Can’t sleep when the baby sleeps, can’t eat, no joy',
            'Fear that she can’t care for the baby',
            'Any thought of self-harm is an emergency',
          ],
        },
      },
      { say: 'Many hospitals use the Edinburgh Postnatal Depression Scale: ten questions, each scored 0 to 3, so the total runs 0 to 30.' },
      { say: 'A total of 10 or more is reported to the provider. Any answer about self-harm is reported at once, whatever the total.' },
      {
        solve: {
          title: 'Score the screen',
          prompt: 'Dana’s ten answers, already scored, are 2, 1, 1, 2, 1, 2, 0, 1, 1 and 0. What is her total score?',
          answer: 11,
          hints: [
            'Add them in order, keeping a running total.',
            '2 + 1 + 1 + 2 + 1 + 2 = 9, then add 0, 1, 1 and 0.',
          ],
          solution: '2 + 1 = 3, + 1 = 4, + 2 = 6, + 1 = 7, + 2 = 9, + 0 = 9, + 1 = 10, + 1 = 11, + 0 = 11. The total is 11. Many clinics use 10 or more as the line to report.',
          after: 'Eleven is over the line, so it is reported. The screen finds people who need help. It does not diagnose.',
        },
      },
      {
        check: {
          ask: 'Dana’s total is 11, and her answer to the last question, about thoughts of harming herself, is 0. What do you do?',
          replies: [
            'Nothing: she seems cheerful',
            'Tell her she is just tired and move on',
            'Wait and screen again at her six-week visit',
            'Tell the provider before discharge, offer support, and teach her where to get help',
          ],
          right: 3,
          why: 'A total of 10 or more means she should be evaluated, and an early plan helps. Not every high score involves self-harm, but you report it, support her, and make sure she knows how to ask for help.',
        },
      },
      {
        check: {
          ask: 'A different mother marks “sometimes” on the question about thoughts of harming herself. What is the right response?',
          replies: [
            'Tell her it is normal and give her a handout',
            'Stay with her, tell the provider right away, and follow your unit’s safety steps',
            'Document it and mention it at her next visit',
            'Ask her to promise she will not hurt herself',
          ],
          right: 1,
          why: 'Any sign of self-harm is an emergency. Do not leave her alone, tell the provider immediately, and use your unit’s steps. In the U.S. the 988 line is a crisis number for her and for her family.',
        },
      },
      {
        say: 'Now discharge. The CDC lists warning signs that need care at once, even weeks after birth. A mother may feel ordinary and still need help quickly.',
        board: {
          title: 'Urgent warning signs after birth',
          lines: [
            'Heavy bleeding: soaking a pad every hour',
            'A headache that will not go away, or vision changes',
            'Fever of 100.4 °F or higher',
            'Trouble breathing, chest pain, one swollen painful leg',
            'Thoughts of harming herself or the baby',
          ],
        },
      },
      { say: 'Preeclampsia can appear after birth, often in the first week and up to six weeks later. Teach her to say, “I recently had a baby.”' },
      {
        lab: {
          title: 'Rounds and discharge for Dana',
          at: 0,
          intro: 'Come to the demonstration table. Our simulator is Dana. Do the rounds, then her discharge teaching, using teach-back.',
          steps: [
            {
              do: 'Read her morning chart',
              see: 'Pressure 122/78, pulse 80, temperature 98.2 °F. Pain 4 out of 10 on her stitches. Fundus firm, one to two fingers below the navel. Moderate red bleeding.',
            },
            {
              do: 'Compare the numbers',
              ask: 'Which finding, if it changed, would you report right away?',
              replies: [
                'Pain of 4 out of 10 on her stitches',
                'A new pressure of 150/96 with a headache',
                'A firm fundus',
              ],
              right: 1,
              why: 'A new high pressure with a headache after birth can mean preeclampsia, which needs urgent evaluation. The other two are expected today.',
            },
            {
              do: 'Teach the warning signs',
              ask: 'Which request best checks that she understood?',
              replies: [
                'Do you have any questions?',
                'Tell me three things that would make you call us.',
                'Was that clear?',
              ],
              right: 1,
              why: 'Asking her to say it back shows what she heard. “Any questions?” invites a polite “no”. Teach-back puts the burden on you to explain well.',
            },
            {
              do: 'Plan her follow-up',
              ask: 'When should she see her provider after going home?',
              replies: [
                'Only if something goes wrong',
                'Contact her within the first weeks, and have a full visit by 12 weeks after birth',
                'At her baby’s first birthday',
              ],
              right: 1,
              why: 'Current guidance is early contact with the provider in the first three weeks, then a full postpartum visit, no later than 12 weeks. A single visit at six weeks is no longer the whole plan.',
            },
            {
              do: 'Chart and hand off',
              see: 'You write the visit, her score, the teaching and her teach-back in the EHR. Then you give the oncoming nurse a short SBAR report.',
            },
          ],
          record: 'In your own words: which three warning signs would you teach Dana first, and why those?',
          after: 'Rounds, a mood screen, discharge teaching and a handoff: that is a postpartum shift, start to finish.',
        },
      },
      {
        say: 'Two habits keep this work ethical. Ask her before visitors hear her health details. And support her choice of how to feed her baby, without judgment.',
        board: {
          title: 'Ethics at the bedside',
          lines: [
            'Ask who may stay in the room before you talk',
            'Use an interpreter for her teaching, always',
            'Support her feeding choice, with real information',
            'Never leave her alone after a self-harm sign',
            'Write facts and her own words, not opinions',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you would say to a new mother about when to call after she goes home.',
          example: 'Call us or your provider right away if you bleed through a pad in an hour, have a bad headache, a fever, trouble breathing, or any thought of hurting yourself.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A calm check, a kind question about her mood, and a clear plan she can say back. That is what a mother takes home with her.' },
    ],
    recap: [
      'Postpartum rounds repeat BUBBLE-LE, vitals and pain, and look at coping. A fundus shrinks about a fingerbreadth a day.',
      'Baby blues ease in about two weeks. A mood screen total of 10 or more is reported, and any self-harm sign is an emergency.',
      'Discharge teaching names the urgent signs: heavy bleeding, bad headache, fever, trouble breathing, leg pain, thoughts of self-harm.',
      'Check teaching with teach-back, protect her privacy, support her feeding choice, and hand off with SBAR.',
    ],
    words: [
      { term: 'baby blues', means: 'tearfulness and mood swings in the first days after birth that ease within about two weeks' },
      { term: 'postpartum depression', means: 'a deeper or longer low mood after birth that needs evaluation and treatment' },
      { term: 'Edinburgh scale', means: 'a ten-question mood screen scored 0 to 30, used after birth' },
      { term: 'rooming-in', means: 'the baby stays in the mother’s room instead of a nursery' },
      { term: 'handoff', means: 'the report given to the next nurse at the change of shift' },
    ],
    homework: {
      deed: 'Make a plain-words warning-signs sheet and check its reading level',
      how: '1. Use the CDC page on urgent warning signs after birth. 2. Write a one-page sheet for a new mother in plain words, with the signs and who to call. Mention 911 and the 988 line. 3. Paste it into Word or Google Docs, or a free online readability checker, and aim for about a 6th to 8th grade level. 4. Shorten long words and sentences until it fits. 5. Keep the sheet and note the grade level.',
      link: 'https://www.cdc.gov/hearher/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs302-11',
    title: 'On the job: newborn screening and safe discharge',
    minutes: 14,
    goals: [
      'Run the newborn discharge checklist on a real case',
      'Read the pulse oximetry and hearing screens',
      'Hand off a newborn to the baby’s doctor in writing',
    ],
    steps: [
      {
        say: 'A newborn nurse does one job more than any other: she decides whether a baby is ready to go home safely, and then tells the next caregiver.',
        board: {
          title: 'NURS 302 · Lesson 11: The nursery and discharge',
          lines: [
            'The case: a baby girl, 36 hours old',
            'Treatments given at birth',
            'The screens: heart, hearing, blood',
            'Safe discharge, and the handoff note',
          ],
        },
      },
      { say: 'Baby Reyes is 36 hours old, born at term, and her mother wants to go home tomorrow. You have a checklist, and every box has a reason.' },
      {
        say: 'At birth most newborns get three things. Vitamin K prevents bleeding. Eye ointment prevents infection. A first hepatitis B vaccine is offered.',
        board: {
          title: 'Given at or soon after birth',
          lines: [
            'Vitamin K shot: prevents serious bleeding',
            'Eye ointment: prevents newborn eye infection',
            'Hepatitis B vaccine, dose 1: offered within the first day',
            'Parents may decline: document it and tell the provider',
            'Never shame a refusal: give the facts and respect',
          ],
        },
      },
      { say: 'Newborn care has many hands: the delivery nurse, the nursery nurse, the lactation consultant, the doctor. The handoff holds them together.' },
      { say: 'When a parent declines, you give the facts calmly, use the information sheet, and record it. Then the provider can talk with the family.' },
      {
        say: 'Then the screens. The heart screen uses a pulse oximeter, a light clipped on the right hand and on a foot, after the baby is at least 24 hours old.',
        board: {
          title: 'Heart screen: pulse oximetry',
          lines: [
            'Done at 24 hours of age or later',
            'Right hand, then a foot, both when calm',
            'Pass: both 95% or higher, and within 3 points',
            'Below 90%: a fail, tell the provider now',
            'In between: repeat after an hour, per the protocol',
          ],
        },
      },
      {
        check: {
          ask: 'Baby Reyes reads 98% on her right hand and 96% on her foot. What does this mean?',
          replies: [
            'A fail: the foot is lower',
            'A pass: both are 95% or higher, and only 2 points apart',
            'Repeat in a week',
            'Tell the provider immediately',
          ],
          right: 1,
          why: 'Both readings are 95% or higher and within 3 points, so the screen is passed. If a reading were 90 to 94, or the two were more than 3 apart, you would repeat it by protocol.',
        },
      },
      { say: 'The hearing screen is painless. A soft sound is played while she sleeps, and a sensor listens for her response. “Pass” or “refer” are the two answers.' },
      {
        check: {
          ask: 'One ear says “refer” on the hearing screen. What is the right response?',
          replies: [
            'It is nothing, since the other ear passed',
            'Tell the parents to rescreen in a year',
            'Repeat it in an hour and forget it if it passes',
            'Tell the provider and the parents, and arrange the follow-up hearing test before discharge',
          ],
          right: 3,
          why: 'A refer is not a diagnosis, because fluid or noise often causes it. But it must be followed up quickly, because hearing early shapes speech. Make sure the follow-up is arranged.',
        },
      },
      { say: 'Then the heel-stick. A few drops of blood on a card, usually between 24 and 48 hours, test for rare conditions that are easy to treat if found early.' },
      {
        solve: {
          title: 'Weight loss at 36 hours',
          prompt: 'Baby Reyes weighed 3,300 g at birth and 3,069 g now. What percent of her birth weight has she lost?',
          answer: 7,
          unit: '%',
          hints: [
            'Subtract: 3,300 − 3,069.',
            'She lost 231 g. Divide 231 by 3,300, then multiply by 100.',
          ],
          solution: '3,300 − 3,069 = 231 g. 231 ÷ 3,300 = 0.07, or 7%. That is under the usual 10% watch point, and if she is feeding well it fits her age.',
          after: 'Seven percent is on the checklist as a tick, not as a worry.',
        },
      },
      {
        say: 'Safety goes home with her too. Her parents need a rear-facing car seat in the back seat, installed the way its manual says, and a safe place to sleep.',
        board: {
          title: 'Going home safely',
          lines: [
            'Rear-facing car seat in the back seat, installed by the manual',
            'Harness snug: no slack at the collarbone',
            'Chest clip level with the armpits; no bulky coats',
            'Sleep: alone, on her back, in a bare crib',
            'First checkup in the first days, by your unit’s rule',
          ],
        },
      },
      { say: 'In the nursery itself, baby security is strict. Bands are matched at every handoff, the baby is moved in a bassinet, and staff badges are checked.' },
      {
        lab: {
          title: 'The 36-hour discharge checklist',
          at: 0,
          intro: 'Come to the demonstration table. Our newborn is Baby Reyes. Go down the discharge checklist box by box and decide if she is ready.',
          steps: [
            {
              do: 'Check feeding and diapers',
              see: 'Breastfeeding 10 times in 24 hours with a deep latch. Four wet diapers and three stools, turning green-brown. Temperature 98.6 °F.',
            },
            {
              do: 'Check the bilirubin',
              ask: 'Her skin looks slightly yellow on the face only. Which step is right?',
              replies: [
                'Do nothing: all babies turn yellow',
                'Check her bilirubin level and compare it with the chart for her age in hours',
                'Send her home and look again next month',
              ],
              right: 1,
              why: 'Jaundice is judged by a measured level and by her age in hours, not by the look of her skin. Teach the family to watch the color and report spreading yellow.',
            },
            {
              do: 'Read the screens',
              ask: 'Pulse oximetry passed, hearing passed both ears, heel-stick done. What is still missing?',
              replies: [
                'Her first car seat check and the hepatitis B decision documented',
                'Nothing at all',
                'A second birth certificate',
              ],
              right: 0,
              why: 'The car seat is part of a safe ride home, and the hepatitis B dose, given or declined, must be recorded. A checklist is only finished when every box has an answer.',
            },
            {
              do: 'Verify identity at handoff',
              see: 'You match her wrist and ankle bands with her mother’s band and the discharge papers, and the mother signs. Mismatched bands would stop the discharge.',
            },
          ],
          record: 'In your own words: name three things on the checklist that must be done before she leaves.',
          after: 'Every box has a reason, and every reason has a baby behind it. Now you tell her doctor.',
        },
      },
      {
        say: 'The handoff to the baby’s doctor is short and complete: her weights, how she feeds, her bilirubin, her screens, and when you need her seen next.',
        board: {
          title: 'A newborn handoff note',
          lines: [
            'Age, term, birth weight and weight today',
            'Feeding and diapers',
            'Jaundice and its level',
            'Screens done and results',
            'What follow-up is needed, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff to the pediatric office',
          kind: 'write',
          prompt: 'Write a short handoff note for Baby Reyes to her pediatric office. Include her weights, feeding, jaundice, the screens, and the follow-up you want.',
          starter: 'Baby is doing well and going home.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives her weights', uses: '3,?300|3,?069' },
            { name: 'Mentions feeding', uses: 'feed|breast', flags: 'i' },
            { name: 'Mentions jaundice or bilirubin', uses: 'jaundice|bilirubin', flags: 'i' },
            { name: 'Mentions the hearing screen', uses: 'hearing', flags: 'i' },
            { name: 'Asks for a follow-up visit', uses: 'follow|see her|seen', flags: 'i' },
          ],
          hints: [
            'Open with who she is: age in hours, term, and the two weights.',
            'Close with what you want: a follow-up visit within the first few days, with a reason.',
          ],
          solution: 'Baby Reyes, a term girl, is 36 hours old and going home tomorrow. Birth weight was 3,300 g and today 3,069 g, a loss of 7%. She breastfeeds about 10 times a day with a good latch, with 4 wet diapers and 3 stools. Jaundice is mild and her bilirubin is below the treatment line. Her hearing screen and heart screen passed, and the heel-stick was sent. Please see her within the first few days for a weight check and jaundice recheck.',
          review: 'The professor looks for the numbers, the plain order of feeding, jaundice, screens and follow-up, and a specific request for a visit.',
          after: 'Short, numbered, and complete. A pediatrician can act on that note before the family arrives.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a hearing “refer” be followed up even though many babies pass the second test?',
          look: ['hearing', 'early', 'speech', 'follow', 'refer'],
          model: 'A refer is not a diagnosis, but a hearing loss found early can be helped, and a late one affects speech. Following up quickly makes sure the small chance is not missed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A checklist, a few small screens, and a clear note. That is how a baby leaves the nursery safely, and how her family is sure what comes next.' },
    ],
    recap: [
      'Newborns get a vitamin K shot, eye ointment, and a hepatitis B vaccine offer. A refusal is respected and documented.',
      'The heart screen passes at 95% or higher in both places and within 3 points. A hearing “refer” needs quick follow-up.',
      'Discharge needs feeding, diapers, weight, jaundice and screens checked, bands matched, and a safe car seat and bed.',
      'A newborn handoff note gives the numbers, the screens and the follow-up wanted.',
    ],
    words: [
      { term: 'pulse oximetry screen', means: 'a light sensor test of blood oxygen on a newborn’s hand and foot to find heart defects' },
      { term: 'heel-stick', means: 'a few drops of the baby’s blood taken from the heel for the newborn screen' },
      { term: 'refer', means: 'a screening result that needs a follow-up test; it is not a diagnosis' },
      { term: 'vitamin K', means: 'a shot given at birth to help blood clot and prevent serious bleeding' },
      { term: 'informed refusal', means: 'a parent’s documented choice to decline care after hearing the facts' },
      { term: 'infant security', means: 'matched bands, bassinet transport and badge checks that keep every baby safe' },
    ],
    homework: {
      deed: 'Make a one-page car seat and safe sleep guide from official sources',
      how: '1. Read the NHTSA car seat pages and the American Academy of Pediatrics safe sleep advice. 2. Write one page for new parents with rear-facing rules, harness fit, and the safe sleep setup. 3. Look up where to find a certified car seat inspection station near you and add the details. 4. Read it to someone and fix any word they stumble on. 5. Keep the page. Take no medical or installation advice beyond what the official pages say.',
      link: 'https://www.nhtsa.gov/equipment/car-seats-and-booster-seats',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs302-12',
    title: 'On the job: the pediatric unit, admission to handoff',
    minutes: 14,
    goals: [
      'Admit a child safely and use family-centered care',
      'Track intake, output and fluids with real formulas',
      'Recognize a worsening child and hand off clearly',
    ],
    steps: [
      {
        say: 'Last case in this unit: the children’s floor. The patient is small, scared, and cannot tell you what hurts, so the whole family is part of your team.',
        board: {
          title: 'NURS 302 · Lesson 12: The pediatric unit',
          lines: [
            'The case: Leo, 4 years old, 16 kg',
            'Admission: who he is, what he weighs',
            'Fluids in, urine out',
            'A worsening child, and the handoff',
          ],
        },
      },
      { say: 'Children’s bodies hold little reserve. A small child can go from a little dry to seriously dehydrated within a day, so speed matters.' },
      { say: 'Leo has had vomiting and diarrhea for two days, he is sleepy, and he has not peed since morning. He is admitted for dehydration.' },
      {
        say: 'Admission starts with identity. His name and birthday are checked on his band against the chart. He gets an allergy band and a weight in kg.',
        board: {
          title: 'Admitting a child',
          lines: [
            'Two identifiers: name and date of birth',
            'Allergy band, and ask the parent about allergies',
            'Weigh him: dosing and fluids start from kilograms',
            'Parent or guardian gives consent for care',
            'Parents stay at the bedside whenever they can',
          ],
        },
      },
      { say: 'Normal heart rate and breathing change with age. An awake 4-year-old typically has a pulse of about 80 to 120 and breathes 20 to 28 times a minute.' },
      { say: 'Charts differ a little, so your unit’s ranges rule. But a child whose heart is racing and who is sleepy, with dry lips, is losing fluid.' },
      {
        check: {
          ask: 'Leo’s heart rate is 150 and his lips are dry. He has no tears when he cries. What does this suggest?',
          replies: [
            'He is simply upset',
            'He is dehydrated and needs to be reported and treated',
            'Normal for a 4-year-old',
            'Only a fever causes a fast heart rate',
          ],
          right: 1,
          why: 'A fast heart rate with dry lips and no tears points to dehydration. Crying alone raises the pulse briefly, but dry lips and no tears do not come from upset.',
        },
      },
      {
        say: 'Mild to moderate dehydration is treated first by mouth, with an oral rehydration drink in tiny, frequent amounts. IV fluids follow if it fails.',
        board: {
          title: 'Fluids, in and out',
          lines: [
            'Oral rehydration: a teaspoon every minute or two',
            'IV fluids if he cannot drink or is very ill',
            'Record everything in, by mL',
            'Weigh wet diapers: 1 gram is about 1 mL',
            'Goal: at least about 1 mL per kg per hour of urine',
          ],
        },
      },
      {
        solve: {
          title: 'The urine he should make',
          prompt: 'Leo weighs 16 kg. A common goal is at least 1 mL of urine per kg per hour. What is the least urine, in mL, he should make over 8 hours?',
          answer: 128,
          unit: 'mL',
          hints: [
            'One hour: 1 mL × 16 kg.',
            'That is 16 mL an hour. Multiply by 8 hours.',
          ],
          solution: '1 mL × 16 kg = 16 mL an hour. 16 × 8 hours = 128 mL. Less than that over 8 hours is a reason to tell the provider.',
          after: 'Urine out is your window into whether the fluid is getting where it should.',
        },
      },
      { say: 'If IV fluids are ordered, the 4-2-1 rule estimates a maintenance rate. The provider orders the rate, and you check that it makes sense.' },
      {
        solve: {
          title: 'The 4-2-1 rule',
          prompt: 'The rule is 4 mL per hour for each of the first 10 kg, plus 2 mL per hour for each of the next 10 kg. For a 16 kg child, how many mL per hour of maintenance fluid?',
          answer: 52,
          unit: 'mL per hour',
          hints: [
            'First 10 kg: 4 mL × 10 = 40 mL an hour.',
            'The remaining 6 kg are at 2 mL each: 12 more. Add them.',
          ],
          solution: 'First 10 kg: 4 × 10 = 40 mL/h. Next 6 kg: 2 × 6 = 12 mL/h. Total 52 mL per hour. This is an estimate for maintenance; the provider’s order and the pump setting rule.',
          after: 'If an order read 520 mL an hour, you would stop and ask. The rule helps you notice.',
        },
      },
      {
        say: 'Many children’s units use an early warning score. Heart rate, breathing, color and behavior add points. A rising score calls for help.',
        board: {
          title: 'A worsening child',
          lines: [
            'Heart rate and breathing rise or fall past the range',
            'Color turns pale, gray or blue',
            'Behavior: very sleepy, hard to wake, or limp',
            'The score rises: call for help, per your unit',
            'A parent’s worry is a reason to call',
          ],
        },
      },
      {
        check: {
          ask: 'Leo’s mother says, “He just isn’t himself,” and his score has risen from 1 to 4. What do you do?',
          replies: [
            'Reassure her and recheck at the next scheduled time',
            'Say the score is within the usual range',
            'Call for help by your unit’s process, stay with him and tell the provider',
            'Wait to see if it goes up again',
          ],
          right: 2,
          why: 'A rising score plus a parent’s worry is exactly what these systems exist to catch. You call, stay with him, and say your numbers. Waiting costs time a sick child may not have.',
        },
      },
      {
        say: 'Talking to a child is a skill. Tell him the truth at his level, offer small choices, and use play. A child life specialist can help when you have one.',
        board: {
          title: 'Talking with a child',
          lines: [
            'Be honest: “It will pinch, and then it’s done”',
            'Never promise it will not hurt',
            'Offer a choice: which arm, which sticker',
            'Let the parent hold and comfort him',
            'Praise what he did, not that it was “easy”',
          ],
        },
      },
      {
        lab: {
          title: 'Admit Leo and watch him through the night',
          at: 0,
          intro: 'Come to the demonstration table. Our small simulator is Leo. Admit him, start fluids and watch for change.',
          steps: [
            {
              do: 'Verify who he is',
              ask: 'Which pair of checks proves it is Leo?',
              replies: [
                'His room number and bed',
                'His name and birth date on the band, matched to the chart',
                'His mother says so',
              ],
              right: 1,
              why: 'Two identifiers that you read from the band and the chart. Room numbers and a parent’s word help, but they are never the check.',
            },
            {
              do: 'Start oral rehydration',
              see: 'A teaspoon of the drink every minute, from a syringe. Leo grimaces but keeps it down. You write the time and the amount of each interval.',
            },
            {
              do: 'Check the hourly numbers',
              ask: 'In 4 hours he has made 48 mL of urine. Is that on target for 16 kg?',
              replies: [
                'Yes: it is far above the goal',
                'No: the goal is at least 64 mL in 4 hours, so tell the provider',
                'It does not matter',
              ],
              right: 1,
              why: 'At least 16 mL an hour is 64 mL in 4 hours. Forty-eight is below it, so you report it. One low period may be nothing, but the provider decides.',
            },
            {
              do: 'Explain the next step to Leo',
              ask: 'The provider orders an IV. What do you say to Leo?',
              replies: [
                'It won’t hurt at all',
                'You’ll feel a pinch, then it stays in. You can pick which sticker to hold',
                'Look away. Don’t cry',
              ],
              right: 1,
              why: 'Truthful words at his level build trust. “It won’t hurt” is untrue, and he will not believe you next time. A real choice gives him some control.',
            },
          ],
          record: 'In your own words: what are two ways you made Leo and his parents part of the team?',
          after: 'Honest words, careful numbers, and parents at the bedside. That is pediatric nursing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a parent’s sense that “something is wrong” worth acting on, even when the numbers look fine?',
          look: ['parent', 'know', 'child', 'change', 'call'],
          model: 'Parents know their child’s normal better than anyone. Their sense of a change can show up before the numbers do, and a quick check costs little compared with missing a child who is getting worse.',
        },
      },
      { say: 'At the end of your shift you hand off Leo with SBAR or your unit’s own method. Give his weight, his plan, his numbers, and what you want watched.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Four cases, one habit: check the person, check the numbers, tell the right person, and keep the family close.' },
    ],
    recap: [
      'Admit a child with two identifiers, an allergy band and a weight in kilograms. Parents stay and consent.',
      'Track fluids in and out. A common urine goal is about 1 mL per kg per hour, and 4-2-1 estimates maintenance fluid.',
      'A rising warning score or a worried parent means call for help, stay and report with numbers.',
      'Talk to children honestly at their level, offer choices, and hand off with SBAR.',
    ],
    words: [
      { term: 'oral rehydration', means: 'drinking a special fluid in small sips to replace water and salts lost' },
      { term: 'intake and output', means: 'a record of everything a patient takes in and passes out, in mL' },
      { term: 'maintenance fluid', means: 'the amount of fluid a child needs each hour to stay balanced' },
      { term: 'early warning score', means: 'a point score of vital signs and behavior that flags a child getting worse' },
      { term: 'child life specialist', means: 'a professional who uses play and teaching to help children cope with hospital care' },
      { term: 'family-centered care', means: 'care that treats parents as partners at the child’s bedside' },
    ],
    homework: {
      deed: 'Log your own drinks and bathroom trips for one day in mL',
      how: '1. Skip this if you are sick or have a health condition that limits your fluids. 2. Use a measuring cup to log everything you drink for one day, in mL (a cup is about 240 mL). 3. Note each bathroom trip with the time. 4. At the end, add up your totals and compare the pattern with what a nurse would chart. 5. Keep the log, and write two sentences on what was hard to measure. This is an exercise only, not a medical measure.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs302-13',
    title: 'Your project: plan a family safety guide',
    minutes: 13,
    goals: [
      'Choose an audience and a short list of key messages',
      'Pick trustworthy sources and set goals you can measure',
      'Write a one-paragraph plan for the project',
    ],
    steps: [
      {
        say: 'For the last four lessons you build something real: a family safety and warning-signs guide, two pages, made for a real household and yours to keep.',
        board: {
          title: 'NURS 302 · Lesson 13: Plan the guide',
          lines: [
            'The project: a two-page family safety guide',
            'Lesson 13: plan it',
            'Lesson 14: write it',
            'Lesson 15: test and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'A good project is small enough to finish. A finished two-page guide that works beats an unfinished twenty-page binder every time.' },
      { say: 'Why this? Nurses teach families every day, and a clear handout is part of the job. A guide that a worried parent can actually use is a real skill.' },
      {
        say: 'First, who is it for? Pick a real person or family if you can: new parents, a couple expecting, a family with a toddler, or a babysitter.',
        board: {
          title: 'Choose your audience',
          lines: [
            'A real household you know, with their agreement',
            'One life stage: pregnancy, newborn, toddler or school age',
            'What they already know, and what worries them',
            'Their language and reading comfort',
            'No real names or private health details in the guide',
          ],
        },
      },
      { say: 'No real family handy? Use a pretend one, and let a friend or relative play the reader when you test. The skills are the same.' },
      { say: 'Ask your reader one question: “What worries you most about this stage?” Their answer tells you which messages to put first.' },
      {
        say: 'Keep the scope small. Five to seven key messages fit on two pages, and a family remembers a short list far better than a long one.',
        board: {
          title: 'What belongs in the guide',
          lines: [
            'Five to seven key safety messages for their stage',
            'A “call right away” box: 911, poison help, provider',
            'Warning signs in plain words',
            'Medicine basics: use the label and ask a pharmacist',
            'Where to find official help, with your sources listed',
          ],
        },
      },
      { say: 'What stays out: diagnoses, doses, brand advice and scary statistics. You are a student writing information, not treating anyone.' },
      {
        say: 'Every fact needs a source you can name. Good ones are the American Academy of Pediatrics, the CDC, the federal car seat pages, and Poison Help.',
        board: {
          title: 'Trusted sources',
          lines: [
            'HealthyChildren.org, from the American Academy of Pediatrics',
            'CDC pages on pregnancy, babies and child safety',
            'NHTSA pages on car seats',
            'Poison Help: 1-800-222-1222 in the U.S.',
            'Keep a source log: the claim, the page, the date',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best source for a safe sleep claim in your guide?',
          replies: [
            'A parenting blog with many readers',
            'A page from the American Academy of Pediatrics',
            'A friend who is a mother of three',
            'A product advertisement',
          ],
          right: 1,
          why: 'Professional bodies base their advice on reviewed evidence and keep it up to date. A blog, a friend or an advertisement may be kind or mistaken, and you cannot tell which.',
        },
      },
      {
        say: 'Next, decide how you will know the guide worked. A goal you can measure keeps you honest. “Make it good” cannot be checked, but “two pages” can.',
        board: {
          title: 'Success you can measure',
          lines: [
            'No more than two pages',
            'Reads at about a 6th to 8th grade level',
            'Every key message backed by two official sources',
            'A reader can say back at least 4 of 5 messages',
            'The reader tells you what is still confusing',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a goal you could actually measure?',
          replies: [
            'The guide will be really helpful',
            'The guide will look professional',
            'Parents will love it',
            'Three readers can each name at least 4 of the 5 key messages afterward',
          ],
          right: 3,
          why: 'You can count how many messages a reader remembers. “Helpful”, “professional” and “loved” are feelings with no number behind them, so you could never say whether you met them.',
        },
      },
      { say: 'Plan your four sittings: plan, write, test, finish. Forty minutes each is enough.' },
      { say: 'Put them on your calendar now. A plan without dates is only a wish.' },
      {
        lab: {
          title: 'Scope the guide for one family',
          at: 0,
          intro: 'Come to the demonstration table. A new family, the Park household, wants a guide for their 4-month-old. Scope it before you write a word.',
          steps: [
            {
              do: 'Read the family’s note',
              see: 'The Parks have a 4-month-old, Mia. Her father worries about sleep and about fever. Her mother has questions about when to start solid food. Both read English well.',
            },
            {
              do: 'Pick a key message',
              ask: 'Which message belongs in the guide for this family?',
              replies: [
                'Safe sleep: alone, on her back, in a bare crib',
                'How to treat a fever with adult medicine',
                'A diet plan to make her grow faster',
              ],
              right: 0,
              why: 'Safe sleep matches the father’s worry and is a major safety message at this age. Dosing and diets give medical advice, which a student guide does not.',
            },
            {
              do: 'Choose what to leave out',
              ask: 'What stays out of this guide?',
              replies: [
                'A chart of how much medicine to give her',
                'Phone numbers for 911 and Poison Help',
                'The signs that mean call the provider',
              ],
              right: 0,
              why: 'A dose depends on weight and a provider’s order, so it is never written into a general handout. Emergency numbers and warning signs are exactly what such a guide is for.',
            },
            {
              do: 'Choose the source',
              see: 'You note HealthyChildren.org for sleep and fever, the CDC for vaccines, and Poison Help for poisons. Each goes in your source log with the date you read it.',
            },
          ],
          record: 'In your own words: list the five messages you would put in the Parks’ guide.',
          after: 'A small scope, trusted sources and measurable goals. That is a plan an employer would recognize.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a short plan for your guide: who it is for, what stage, how many key messages, your sources, and how you will measure that it worked.',
          starter: 'I will make a guide about child safety.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says who it is for', uses: 'for a|for my|audience|family|parents', flags: 'i' },
            { name: 'Gives a number of messages', uses: '\\b(five|six|seven|[5-7])\\b', flags: 'i' },
            { name: 'Names its sources', uses: 'Academy of Pediatrics|AAP|CDC|HealthyChildren', flags: 'i' },
            { name: 'Says how success is measured', uses: 'teach[- ]?back|say back|name|recall', flags: 'i' },
            { name: 'Mentions two pages', uses: 'two pages|2 pages|two-page|2-page', flags: 'i' },
          ],
          hints: [
            'Start with the audience: “I am writing a two-page guide for…”',
            'End with your measure: how many readers should name how many messages?',
          ],
          solution: 'I am writing a two-page guide for new parents of a 4-month-old, a family I know. It has five key messages: safe sleep, car seat use, when to call the provider, poison safety and safe medicine use. My sources are the American Academy of Pediatrics, the CDC and Poison Help. I will test it with teach-back: three readers should each name at least four of the five messages. I will fix the ones they miss.',
          review: 'The professor looks for a specific audience, a short list of messages, named official sources and a measure that could really be counted.',
          after: 'Who, what, from where and how you will know. That paragraph is the spine of your project.',
        },
      },
      {
        note: {
          prompt: 'Write the audience you chose, the one worry they told you, and the first message you will write.',
          example: 'New parents with a 4-month-old. Dad worries about sleep. First message: alone, on her back, in a bare crib.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A real audience, a small scope, official sources and a measure. Plan it well and the next three lessons are only doing what the plan says.' },
    ],
    recap: [
      'Choose a real audience and one life stage, and ask what worries them most.',
      'Keep it to five to seven messages on two pages, and leave out diagnoses and doses.',
      'Use official sources and keep a source log of each claim, the page and the date.',
      'Set measurable goals, such as a reader naming 4 of 5 messages, and put four sittings on the calendar.',
    ],
    words: [
      { term: 'scope', means: 'what a project includes and what it leaves out' },
      { term: 'key message', means: 'one short, important idea you want the reader to remember' },
      { term: 'source log', means: 'a list of each claim, where you found it and the date you read it' },
      { term: 'measurable goal', means: 'a goal with a number, so you can say clearly whether you reached it' },
      { term: 'audience', means: 'the particular people a piece of writing is made for' },
    ],
    homework: {
      deed: 'Finish your project plan: audience, five messages, sources and goals',
      how: '1. Choose your audience and ask them the one question about what worries them most. Use no real names in anything you write. 2. Choose five to seven key messages for their stage. 3. Open HealthyChildren.org and the CDC site and write a source log: each claim, the page and today’s date. 4. Write your measurable goals and put four sittings on your calendar. 5. Save it all as one page: your plan.',
      link: 'https://www.healthychildren.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs302-14',
    title: 'Your project: write it in plain words',
    minutes: 14,
    goals: [
      'Turn clinic language into plain words',
      'Lay out a guide so a worried parent can use it fast',
      'Write the call-right-away box for your guide',
    ],
    steps: [
      {
        say: 'Today you write the guide. The hard part is not knowing the facts. It is saying them so a tired, frightened parent gets them in one reading.',
        board: {
          title: 'NURS 302 · Lesson 14: Write the guide',
          lines: [
            'Plain words, short sentences',
            'A layout that works at 3 a.m.',
            'The call-right-away box',
            'Drafting in time-boxed sittings',
          ],
        },
      },
      {
        say: 'Plain language has rules you can follow like a recipe. Short sentences, everyday words, one idea each, and tell the reader what to do.',
        board: {
          title: 'Plain-language rules',
          lines: [
            'About 15 words a sentence, at most',
            'Everyday words: “use”, not “utilize”',
            'Say what to DO: “Put her on her back”',
            'Active voice: “Call us”, not “we should be called”',
            'Numbers and times, not “soon” or “a lot”',
          ],
        },
      },
      { say: 'Clinic words slip in without notice. “Supine”, “ensure”, “administer” and “monitor” mean something to you now, but not to a worried reader.' },
      {
        say: 'Lay the page out for a hurry. The urgent box goes at the top, then safety messages with headings. Sources and the date go last.',
        board: {
          title: 'A layout that works fast',
          lines: [
            'Title, who it is for, and the date',
            'Call right away: the boxed list at the top',
            'Five to seven short messages, each with a heading',
            'Bullets, white space and big enough type',
            'Sources and “not a substitute for your provider”',
          ],
        },
      },
      {
        check: {
          ask: 'Which version is the best plain-language sentence?',
          replies: [
            'It is recommended that infants be placed supine for sleep',
            'Caregivers should ensure appropriate sleep positioning',
            'Put your baby to sleep on her back, alone, in a crib',
            'Infant sleep position is an important safety variable',
          ],
          right: 2,
          why: 'It uses short everyday words, speaks to the reader, and says exactly what to do. The others describe the idea in a way a tired parent would have to decode.',
        },
      },
      { say: 'Make each heading a question or an action: “Where should she sleep?” or “Keep medicine up high.” A heading is the part a tired parent reads.' },
      { say: 'Use the real number, not a vague word. Write “100.4 °F” and “every hour”, not “a high fever” or “often”. A number is something a parent can act on.' },
      { say: 'Do not scare. “Call right away if…” works better than numbers about how many children get hurt. People act on a clear next step.' },
      {
        lab: {
          title: 'Rewrite clinic words',
          at: 0,
          intro: 'Come to the demonstration table. Three sentences from a clinic handout are too hard to read. Pick the best plain version for each.',
          steps: [
            {
              do: 'Fix the first sentence',
              ask: 'Original: “Ensure adequate hydration with frequent small volumes.” Best plain version?',
              replies: [
                'Hydrate appropriately at intervals',
                'Give small sips of fluid every few minutes',
                'Fluids are important for health',
              ],
              right: 1,
              why: 'The best one says what to do, how much, and how often. “Hydrate appropriately” is still clinic talk, and “important for health” tells her nothing to do.',
            },
            {
              do: 'Fix the second sentence',
              ask: 'Original: “Monitor for signs of respiratory distress.” Best plain version?',
              replies: [
                'Watch for fast breathing, grunting, or the skin pulling in at the ribs',
                'Keep an eye on breathing',
                'Respiratory issues should be observed',
              ],
              right: 0,
              why: 'It names what to look for in words a parent can see. “Keep an eye on breathing” is plain but vague, and she cannot tell what counts as a problem.',
            },
            {
              do: 'Fix the third sentence',
              ask: 'Original: “Antipyretics should be administered per weight-based dosing.” Best plain version?',
              replies: [
                'Give medicine for fever by weight',
                'Ask the provider or pharmacist how much to give, and use the syringe it came with',
                'Fever medicine is not recommended',
              ],
              right: 1,
              why: 'A guide never tells a parent a dose. It sends her to the provider or pharmacist and to the dosing tool in the box. “By weight” without the right person could lead to a mistake.',
            },
            {
              do: 'Read it aloud',
              see: 'You read your three new sentences aloud. If you stumble or run out of breath, the sentence is too long, and you cut it in two.',
            },
          ],
          record: 'In your own words: which clinic word from today do you most need to watch for in your own writing?',
          after: 'Plain does not mean childish. It means every sentence works the first time it is read.',
        },
      },
      {
        say: 'The call-right-away box is the most important thing on the page. It lists who to call, and for which signs. It must be complete, plain and at the top.',
        board: {
          title: 'The call-right-away box',
          lines: [
            '911: trouble breathing, blue lips, will not wake, a seizure',
            'Poison Help, 1-800-222-1222, for a swallowed medicine or cleaner',
            'Emergency room: fever of 100.4 °F or higher under 3 months',
            'Few wet diapers, dry mouth, no tears: call the provider',
            'Trust your worry: if it feels wrong, call',
          ],
        },
      },
      {
        code: {
          title: 'Write your call-right-away box',
          kind: 'write',
          prompt: 'Write the call-right-away box for a parent in plain words: when to call 911, Poison Help at 1-800-222-1222, and when to call the provider the same day.',
          starter: 'Ensure the infant is supine. Administer fluids and monitor for distress.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names 911', uses: '911' },
            { name: 'Gives the Poison Help number', uses: '1-800-222-1222' },
            { name: 'Says to call the provider', uses: 'provider|doctor|pediatrician', flags: 'i' },
            { name: 'Names a sign of trouble breathing', uses: 'breath', flags: 'i' },
            { name: 'Avoids clinic words', lacks: 'supine|ensure|administer|monitor|utiliz', flags: 'i' },
          ],
          hints: [
            'Start with the worst case: “Call 911 right away if your child…”',
            'Then Poison Help and its number, then the same-day provider list. Keep each sentence short.',
          ],
          solution: 'Call 911 right away if your child is struggling to breathe, has blue lips, will not wake up, or has a seizure. Call Poison Help at 1-800-222-1222 if your child may have swallowed a medicine or cleaner. Go to the emergency room right away for a fever of 100.4 °F or higher in a baby under 3 months. Call your child’s provider the same day for no wet diaper in 6 to 8 hours, or for dry lips with no tears. If you feel something is wrong, trust your worry and call.',
          review: 'The professor looks for the order of urgency, the real numbers, no clinic words, and short sentences a frightened parent can follow.',
          after: 'Plain, ordered and complete. If a parent reads only this box, she is still safer.',
        },
      },
      { say: 'A picture or icon can help, but the words must make sense without it. Many families read on a phone, so keep the page simple and the type large.' },
      { say: 'Read every sentence aloud as you finish it. If you stumble or run out of breath, cut it in two. Your ear catches what your eye misses.' },
      { say: 'Draft in time-boxed sittings. Write the ugly first version in forty minutes, with no editing. You fix it in lesson fifteen, with other people’s eyes.' },
      {
        check: {
          ask: 'You are drafting and you cannot confirm a claim in an official source. What do you do?',
          replies: [
            'Leave it in, since it sounds right',
            'Find it in a second blog',
            'Take it out, or ask a teacher, nurse or pharmacist, until an official source backs it',
            'Rewrite it so it sounds less sure',
          ],
          right: 2,
          why: 'A guide is only as safe as its weakest claim. If you cannot confirm it in an official source, it comes out until you can, or a professional helps you decide.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we put the call-right-away box at the top, and not at the end?',
          look: ['urgent', 'top', 'first', 'read', 'emergency'],
          model: 'A parent in a hurry may read only the first thing on the page. The most urgent information should be there, so even a quick glance can save a life.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your draft does not need to be perfect today. It needs to exist, with every claim sourced. Tomorrow’s is better for it.' },
    ],
    recap: [
      'Plain language uses short sentences, everyday words, active voice and numbers, and says what to do.',
      'Lay the guide out for speed: urgent box first, headed messages, bullets, sources and the date at the end.',
      'Never write a dose into a handout. Send the reader to the provider or pharmacist.',
      'Draft quickly, source every claim, and remove any claim an official source does not back.',
    ],
    words: [
      { term: 'plain language', means: 'writing that a reader can understand the first time, with short sentences and everyday words' },
      { term: 'jargon', means: 'special words of a trade that outsiders do not know' },
      { term: 'active voice', means: 'a sentence where the doer comes first, as in “Call us”' },
      { term: 'time-boxed', means: 'worked on for a set amount of time, then stopped' },
      { term: 'call-right-away box', means: 'the boxed list at the top of a guide naming who to call and for which signs' },
    ],
    homework: {
      deed: 'Write the first full draft of your guide, two pages, every claim sourced',
      how: '1. Open your plan and source log from last time. 2. Set a timer for 40 minutes and write the whole first draft with no editing: title, call-right-away box, five to seven headed messages, and a source list at the bottom. 3. Check Poison Help’s page for its number and wording. 4. Add the line “This guide gives general information and does not replace your provider.” 5. Save the draft. It will be rough, and that is correct.',
      link: 'https://www.poison.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs302-15',
    title: 'Your project: test it and make it better',
    minutes: 13,
    goals: [
      'Fact-check every claim against two official sources',
      'Test the guide with real readers by teach-back',
      'Use what the test finds to improve the guide',
    ],
    steps: [
      {
        say: 'Your first draft is done. Now comes the part that separates a student exercise from real work: testing it, on facts, on words and on real people.',
        board: {
          title: 'NURS 302 · Lesson 15: Test and improve',
          lines: [
            'Test 1: are the facts right?',
            'Test 2: are the words easy enough?',
            'Test 3: can real people use it?',
            'Fix the biggest problem first, then test again',
          ],
        },
      },
      {
        say: 'Fact check first. Take each claim in the draft and find it in two official sources. If you cannot, the claim is cut or changed.',
        board: {
          title: 'The fact check',
          lines: [
            'Highlight every claim a reader could act on',
            'Find each one in two official sources',
            'Write the page and the date in your source log',
            'If sources differ, use the more careful one',
            'Cannot confirm it? Remove it, or ask a professional',
          ],
        },
      },
      { say: 'Advice changes. Safe sleep, vaccine schedules and car seat rules are updated, so your guide gets a date and a yearly review.' },
      { say: 'A readability score is a hint, not a verdict. A short sentence can still be confusing, so use the score to find hard spots and then listen to people.' },
      {
        say: 'Then the words. Paste the draft into Word, Google Docs or a free readability checker. Aim for about a 6th to 8th grade level, and cut long sentences.',
      },
      {
        say: 'Last, people. Teach-back works on a guide too. Hand it to a reader for two minutes, take it back, and ask what the main points were. Do not help them.',
        board: {
          title: 'A teach-back test of your guide',
          lines: [
            'Pick a reader who is like your audience',
            'Give them two minutes to read it',
            'Take it back; ask: “What are the main things in it?”',
            'Count the key messages they can say back',
            'Ask what was confusing, and say nothing in your defense',
          ],
        },
      },
      {
        solve: {
          title: 'Score your teach-back',
          prompt: 'Three readers test a guide with 5 key messages. They recall 4, 3 and 5 of them. Overall, what percent of the messages did the readers recall?',
          answer: 80,
          unit: '%',
          hints: [
            'Add up what they recalled: 4 + 3 + 5.',
            'That is 12. The most they could recall in all is 3 × 5 = 15. Divide 12 by 15.',
          ],
          solution: '4 + 3 + 5 = 12 messages recalled. The most possible is 3 readers × 5 messages = 15. 12 ÷ 15 = 0.80, which is 80%. The goal “at least 4 of 5” is met by two readers, and not by the one who recalled 3.',
          after: 'Eighty percent overall, but one reader fell short. The overall number hides who needs help.',
        },
      },
      {
        check: {
          ask: 'Two of three readers could not recall the message about poison. What do you do?',
          replies: [
            'Ignore it: most people know about poison',
            'Defend the message to the readers',
            'Make that message clearer, shorter or more visible, then test it again with a new reader',
            'Delete every message about poison',
          ],
          right: 2,
          why: 'A message that readers miss is a problem with the guide, not with the readers. Clearer words or a better place on the page usually fix it, and a new reader tests the fix.',
        },
      },
      { say: 'Choose testers who are like your audience, not the friend who already knows the topic. A reader who knows too much hides your problems.' },
      { say: 'When you test, keep quiet. If you explain what you meant, you are no longer testing the guide, you are rescuing it. A reader’s confusion is data.' },
      {
        lab: {
          title: 'Review a flawed draft',
          at: 0,
          intro: 'Come to the demonstration table. A classmate’s draft has three lines with problems. Find each one and decide the fix.',
          steps: [
            {
              do: 'Read line one',
              ask: '“A little honey will soothe an 8-month-old’s cough.” What is wrong?',
              replies: [
                'Nothing: honey is a natural remedy',
                'Honey is not safe under 12 months, because of infant botulism',
                'It should say a spoonful, not a little',
              ],
              right: 1,
              why: 'Honey can carry botulism spores that a baby’s gut cannot handle. The line must come out, and the guide can say what to do instead: call the provider about the cough.',
            },
            {
              do: 'Read line two',
              ask: '“Put soft pillows around your baby so she cannot roll.” What is wrong?',
              replies: [
                'Soft items in the crib raise the risk of suffocation: the crib should be bare',
                'The pillows should be firmer',
                'Nothing: it prevents rolling',
              ],
              right: 0,
              why: 'Alone, on the Back, in a Crib: nothing else in it. Pillows, blankets and bumpers are a suffocation risk, so the line says the opposite of safe sleep.',
            },
            {
              do: 'Read line three',
              ask: '“Measure children’s medicine with a kitchen spoon.” What is wrong?',
              replies: [
                'A teaspoon is better than a tablespoon',
                'Kitchen spoons vary a lot: use the dosing syringe or cup that came with the medicine',
                'Nothing wrong with it',
              ],
              right: 1,
              why: 'Kitchen spoons differ in size, so a dose can be far too small or too large. The dosing syringe that came with the medicine is the safe tool, and it measures in mL.',
            },
            {
              do: 'Write your review note',
              see: 'You write: remove line one and replace with “Call your provider for a cough in a baby.” Fix line two to a bare crib. Fix line three to the dosing syringe. You add the sources.',
            },
          ],
          record: 'In your own words: which of the three mistakes could most easily slip into your own guide?',
          after: 'Three confident-sounding lines, three real hazards. This is why every claim needs two sources.',
        },
      },
      {
        say: 'Then fix the biggest problem first. List what the tests found, rank them by risk, and start with any fact that is wrong. Words and layout come second.',
        board: {
          title: 'Improving the guide',
          lines: [
            '1. A wrong or unconfirmed fact: fix or cut it',
            '2. A message readers missed: move or simplify it',
            '3. A hard word or long sentence: shorten it',
            '4. Layout: bigger type, more white space',
            'Test again with a new reader',
          ],
        },
      },
      { say: 'Keep every version. Name them version one, two, three, with a line on what changed and why. That log is part of the evidence you show later.' },
      { say: 'If your reader speaks another language, a qualified translator should do the translation. Never trust a machine translation alone for health advice.' },
      {
        check: {
          ask: 'Your tests found a wrong fact, two missed messages and one long sentence. What do you fix first?',
          replies: [
            'The long sentence: it is the easiest',
            'The layout, since looks come first',
            'The wrong fact: it could hurt someone',
            'The missed messages, then the fact if there is time',
          ],
          right: 2,
          why: 'A wrong fact in a safety guide can cause harm, so it always comes first. Missed messages come next, and wording and layout last.',
        },
      },
      {
        note: {
          prompt: 'Write the results of your first teach-back test and the one change you will make because of it.',
          example: 'Reader 1 named 3 of 5 messages and missed the poison one. I will move poison up and bold the number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Test the facts, test the words, test with people, and fix what they find. A guide that has survived a test is worth more than a clever one.' },
    ],
    recap: [
      'Fact-check each actionable claim against two official sources, log the page and date, and cut what you cannot confirm.',
      'Check readability, aiming for about a 6th to 8th grade level, and date the guide with a note to review it yearly.',
      'Teach-back a guide: give a reader two minutes, take it back, and count the messages they recall, without helping.',
      'Fix a wrong fact first, then missed messages, then wording and layout, and test again with a new reader.',
    ],
    words: [
      { term: 'fact check', means: 'confirming each claim in more than one trusted source' },
      { term: 'readability', means: 'how easy a text is to read, often given as a school grade level' },
      { term: 'teach-back test', means: 'asking a reader to say the main points back, to see what actually landed' },
      { term: 'revision', means: 'changing a draft based on what testing found' },
      { term: 'infant botulism', means: 'a serious illness from spores that can be in honey, a reason none is given before age 1' },
    ],
    homework: {
      deed: 'Fact-check your draft, test it on two readers and revise it',
      how: '1. Highlight every claim in your draft that a reader could act on. 2. Find each in two official sources and update your source log. Remove any claim you cannot confirm. 3. Check readability in Word, Google Docs or a free online tool, and shorten hard parts. 4. Give the draft to two readers for two minutes each, take it back, and ask for the main points without helping. Count what they recall. 5. Revise the worst problems and save version two, with a short log of what changed and why.',
      link: 'https://www.cdc.gov/health-literacy/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs302-16',
    title: 'Your project: finish it, show it, move on',
    minutes: 13,
    goals: [
      'Finish and deliver the guide to a real reader',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose the next step in nursing or health care',
    ],
    steps: [
      {
        say: 'Final lesson of the course. You have a tested guide. Now you finish it, put it into someone’s hands, and learn to talk about it honestly.',
        board: {
          title: 'NURS 302 · Lesson 16: Finish and show it',
          lines: [
            'Final checks and delivery',
            'The portfolio page',
            'A résumé line, written honestly',
            'The interview story, and what comes next',
          ],
        },
      },
      {
        say: 'Finishing is a checklist. Read the guide once out loud, check each number and each source, and save it as a PDF so it looks the same on any phone.',
        board: {
          title: 'Final checklist',
          lines: [
            'Title, audience and date on the first page',
            'Call-right-away box at the top',
            'Every number and phone number checked once more',
            'Sources listed, with “not a substitute for your provider”',
            'Saved as a PDF with a clear file name',
          ],
        },
      },
      { say: 'Then deliver it. Give it to the family you wrote it for. Offer five minutes to talk it through, and ask what they would change. That feedback is gold.' },
      {
        check: {
          ask: 'The family says one box is still confusing. What do you do?',
          replies: [
            'Thank them, explain what you meant, and leave it',
            'Thank them, fix the box and send the new version',
            'Tell them the guide is already approved',
            'Delete the box',
          ],
          right: 1,
          why: 'Feedback from the real reader is the final test. Fixing it, and sending the new version, shows the guide is a living tool and that you care about the people using it.',
        },
      },
      {
        say: 'A portfolio page tells the story on one sheet: the problem, what you did, the evidence, and what you learned. Numbers beat adjectives.',
        board: {
          title: 'A portfolio page',
          lines: [
            'The problem: a worried family needed a clear guide',
            'What you did: planned, wrote, tested, improved',
            'The evidence: sources checked, teach-back scores',
            'Before and after: recall of 60%, then 80%',
            'What you learned, and what you would do next',
          ],
        },
      },
      {
        solve: {
          title: 'Show the improvement',
          prompt: 'Round one: three readers recalled 3, 2 and 4 of 5 messages (9 of 15). After revising, three new readers recalled 4, 4 and 4 (12 of 15). By how many percentage points did overall recall rise?',
          answer: 20,
          unit: 'points',
          hints: [
            'Round one: 9 of 15 is 60%.',
            'Round two: 12 of 15 is 80%. Subtract the two percents.',
          ],
          solution: 'Round one: 9 ÷ 15 = 60%. Round two: 12 ÷ 15 = 80%. 80 − 60 = 20 percentage points. “Recall rose from 60% to 80%” is a sentence an interviewer can picture.',
          after: 'Say both numbers, not just the gain. “From 60% to 80%” is more honest and clearer than “improved a lot”.',
        },
      },
      { say: 'Practice saying the story out loud before any interview. Your voice needs the words as much as your hand does, and it gets easier each time.' },
      { say: 'Now the résumé. A good line starts with an action verb, says what you made, for whom, and what happened. Keep it true and keep it short.' },
      {
        say: 'Be honest about who you are. You are a student who wrote an educational guide. You were not a clinician, and a résumé must never suggest you were.',
        board: {
          title: 'A résumé line: action, what, proof',
          lines: [
            'Start with a verb: wrote, tested, revised',
            'Say what and for whom: a safety guide for new parents',
            'Add a number: 3 readers, 5 messages, 60% to 80%',
            'Name your sources if space allows',
            'Never claim a title or a license you do not hold',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one or two résumé lines about your guide. Start with a verb, include numbers, and name your sources. Do not claim to be a licensed nurse.',
          starter: 'Did a project about babies and safety for a class.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Mentions the guide', uses: 'guide', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a source', uses: 'Academy of Pediatrics|AAP|CDC|Poison Help', flags: 'i' },
            { name: 'Does not claim a license', lacks: 'licensed|\\bRN\\b|registered nurse', flags: 'i' },
          ],
          hints: [
            'Start with a verb: “Wrote and tested…”',
            'Add your numbers: how many readers, how many messages, the percents before and after.',
          ],
          solution: 'Wrote and tested a two-page home safety guide for new parents, with every claim sourced to the American Academy of Pediatrics and CDC. Raised teach-back recall of 5 key messages from 60% to 80% across 2 rounds of testing with 6 readers.',
          review: 'The professor looks for a strong verb, real numbers, named sources and an honest description of the student’s role.',
          after: 'A verb, a number, a source and the truth. Employers read dozens of résumés, and this one gets noticed.',
        },
      },
      {
        say: 'In an interview, tell the story in four beats: the Situation, the Task, what you did, and the Result. About a minute and a half is plenty.',
        board: {
          title: 'Tell it as a story: STAR',
          lines: [
            'Situation: a family needed clear safety information',
            'Task: write a two-page guide I could prove worked',
            'Action: sourced it, tested it, revised it',
            'Result: recall rose from 60% to 80%',
            'End with what you learned',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your own four-sentence STAR answer to “Tell me about a time you taught someone something.”',
          example: 'A new family needed a safety guide. I wrote one from official sources. I tested it with readers and fixed the parts they missed. Recall rose from 60% to 80%, and I learned to listen without defending.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Did you work as a nurse on this?” What is the honest answer?',
          replies: [
            'Yes, I taught families like a nurse does',
            'Yes, since I know the material',
            'No: I am a student who wrote and tested an educational guide from official sources',
            'Say it was a hospital project',
          ],
          right: 2,
          why: 'Honesty protects you and the people you work for. A real student project, described with real numbers, is more impressive than an exaggeration that falls apart on one follow-up question.',
        },
      },
      {
        say: 'What next? A CPR and first aid class from the Red Cross or the American Heart Association is a strong step. Classes usually charge a fee.',
        board: {
          title: 'What to learn next',
          lines: [
            'A CPR and first aid class (Red Cross or AHA)',
            'Volunteer where families are: a clinic, a school, a shelter',
            'Next courses: Mental Health Nursing, Leadership and NCLEX',
            'A nursing assistant course, or a nursing program',
            'Update your guide yearly and keep it in your portfolio',
          ],
        },
      },
      { say: 'Everything in this course is a beginning. Explaining clearly and checking your own work will serve you in any health job.' },
      { say: 'Put a reminder on your calendar for a year from now to review the guide against the newest advice. A guide with a date and a plan stays trustworthy.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You planned it, wrote it, tested it and finished it. Keep it, update it, and put it in someone’s hands. That is what a nurse does with knowledge.' },
    ],
    recap: [
      'Finish with a checklist, deliver the guide to the real family, and fix what they find confusing.',
      'A portfolio page tells the problem, your actions, the evidence and the before-and-after numbers.',
      'A résumé line is a verb, what and for whom, a number and a source, and never claims a license you do not hold.',
      'Tell it as a STAR story in about a minute and a half, be honest about your role, and plan your next step.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that shows what you can do' },
      { term: 'action verb', means: 'a strong verb that opens a résumé line, such as wrote, tested or led' },
      { term: 'STAR', means: 'a way to answer interview questions: Situation, Task, Action, Result' },
      { term: 'percentage points', means: 'the plain difference between two percents, such as 60% to 80% is 20 points' },
      { term: 'CPR', means: 'cardiopulmonary resuscitation: chest compressions and breaths that keep blood moving in an emergency' },
    ],
    homework: {
      deed: 'Finish and deliver your guide, then write the portfolio page and résumé line',
      how: '1. Run the final checklist and save the guide as a PDF with a clear file name. 2. Give it to the family you wrote it for, and ask what they would change. Make one more fix and save the final version. 3. Write a one-page portfolio sheet: the problem, your steps, the teach-back numbers before and after, and what you learned. 4. Write one résumé line with a verb, numbers and your sources, and an honest description of your role. 5. Say your STAR story out loud twice and keep the notes.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient’s last menstrual period began on June 20. Using Naegele’s rule, what is her estimated due date?',
    replies: ['April 3', 'September 27', 'March 27', 'March 13'],
    right: 2,
    why: 'Count back three months from June 20 to March 20, then add seven days: March 27 of the next year. It is an estimate, and most babies arrive within two weeks of it.',
  },
  {
    ask: 'A woman is pregnant now. She had one full-term birth, one set of twins at 36 weeks and no losses. What are her gravida and para?',
    replies: ['G3 P2', 'G3 P3', 'G2 P2', 'G4 P2'],
    right: 0,
    why: 'Three pregnancies in all, counting this one: G3. Para counts births at 20 weeks or later, and twins are one birth, so her two births make P2.',
  },
  {
    ask: 'At 35 weeks a patient’s blood pressure is 150/96, up from 110/70. She has a bad headache and sees spots. What do you do?',
    replies: [
      'Tell her to rest at home and return next week',
      'Give acetaminophen and recheck at the next visit',
      'Reassure her that blood pressure rises near term',
      'Report to the provider right away: this may be preeclampsia',
    ],
    right: 3,
    why: 'After 20 weeks a pressure of 140/90 or higher, with a headache and vision change, is a classic preeclampsia warning. It needs same-day evaluation.',
  },
  {
    ask: 'During labor the fetal heart rate dips after each contraction peaks and recovers late. What does the nurse do first?',
    replies: [
      'Increase the oxytocin',
      'Turn the mother onto her side, give oxygen and fluids, stop oxytocin and call the provider',
      'Wait and watch for another hour',
      'Have her sit up and walk',
    ],
    right: 1,
    why: 'Late decelerations mean the placenta is not delivering enough oxygen. Reposition, stop what stresses the baby, give oxygen, and call for help at once.',
  },
  {
    ask: 'At 1 minute a baby has heart rate 140, a strong cry, active movement, a cry when stimulated, and a pink body with blue hands and feet. What is the Apgar score?',
    replies: ['10', '8', '9', '7'],
    right: 2,
    why: 'Heart rate 2, breathing 2, tone 2, reflex 2, and color 1 for blue hands and feet: 9. Only the color lost a point.',
  },
  {
    ask: 'A newborn’s armpit temperature is 96.8 °F (36 °C). What is the best response?',
    replies: [
      'Give her a warm bath now',
      'Skin-to-skin under a blanket and hat, then recheck in about 30 minutes',
      'Leave her alone: newborns run cool',
      'Remove the hat so she can cool evenly',
    ],
    right: 1,
    why: 'Below 97.7 °F is cold stress, which burns sugar and strains breathing. Skin-to-skin warms best. Delay bathing for at least six hours.',
  },
  {
    ask: 'A girl’s weight was on the 50th percentile at 2 and 4 months, but today it is near the 10th. She is feeding less and fussy. What does this mean?',
    replies: [
      'A normal shift: all babies vary',
      'She is above average',
      'The chart is unreliable',
      'She has fallen across lines: tell the provider and look into feeding and illness',
    ],
    right: 3,
    why: 'A fall across percentile lines is a trend worth acting on, even if no single dot is alarming. A steady curve is reassuring. A drop is the signal.',
  },
  {
    ask: 'A father wants to give his 8-month-old a spoon of honey to soothe a cough. What do you tell him?',
    replies: [
      'A small amount is fine',
      'No honey before 12 months, because it can cause infant botulism',
      'Honey is fine if it is cooked',
      'Honey is fine if it is organic',
    ],
    right: 1,
    why: 'Honey can carry botulism spores, which an infant’s gut cannot fight. Cooking and organic labels do not make it safe. Wait until after the first birthday.',
  },
  {
    ask: 'Which sleep setup do you teach a new parent for a 3-month-old?',
    replies: [
      'In a bed with the parents, with a thick blanket',
      'On her stomach, in a crib with a soft bumper',
      'Alone, on her back, in a bare crib with a fitted sheet',
      'On the sofa, propped on pillows',
    ],
    right: 2,
    why: 'Alone, on the Back, in a Crib with nothing else in it lowers the risk of sudden infant death. Sharing a bed, soft items and stomach sleeping raise it.',
  },
  {
    ask: 'A 6-week-old has a rectal temperature of 100.6 °F. What should the parent be told?',
    replies: [
      'Come to the emergency department now: a fever this young needs immediate evaluation',
      'Give acetaminophen and watch for 24 hours',
      'Give a lukewarm bath and recheck in an hour',
      'Wait until the next scheduled visit',
    ],
    right: 0,
    why: 'In infants under three months, a rectal temperature of 100.4 °F or higher may mean serious infection. It is an emergency, not a home-care problem.',
  },
  {
    ask: 'A patient’s last menstrual period began on October 5. Using Naegele’s rule, what is her estimated due date?',
    replies: ['July 5', 'July 12', 'July 19', 'April 12'],
    right: 1,
    why: 'Count back three months from October 5 to July 5, then add seven days: July 12 of the next year. It is an estimate, and you can confirm it a second way by adding 280 days.',
  },
  {
    ask: 'A baby weighed 3,500 g at birth and weighs 3,080 g on day 3. What percent of her birth weight has she lost?',
    replies: ['1.2%', '8%', '10%', '12%'],
    right: 3,
    why: '3,500 − 3,080 = 420 g. 420 ÷ 3,500 = 0.12, or 12%. That is over the usual 10% watch point, so you tell the provider and look at feeding.',
  },
  {
    ask: 'Contractions start every 5 minutes and each lasts 60 seconds. How many seconds of rest lie between the end of one and the start of the next?',
    replies: ['60 seconds', '120 seconds', '240 seconds', '300 seconds'],
    right: 2,
    why: '5 minutes is 300 seconds from start to start. Taking away the 60 seconds the contraction lasts leaves 240 seconds of rest, which is when the baby recovers.',
  },
  {
    ask: 'A child weighs 22 pounds. The order is 15 mg per kg of acetaminophen. The liquid is 160 mg in 5 mL. About how many mL do you draw up?',
    replies: ['4.7 mL', '1.5 mL', '3.4 mL', '47 mL'],
    right: 0,
    why: '22 ÷ 2.2 = 10 kg. 15 × 10 = 150 mg. 150 ÷ 160 × 5 = 4.7 mL. Sense check: 150 is a little under one 160 mg dose, so a little under 5 mL. 47 mL would be a decimal slip.',
  },
  {
    ask: 'Two hours after birth a mother’s pulse has risen from 84 to 110, her pressure has fallen from 118/74 to 98/60, and her pad is soaked. What do you do?',
    replies: [
      'Recheck in an hour, because her numbers are within normal range',
      'Give her fluids and let her rest',
      'Tell her this is normal after birth',
      'Stay with her, massage the fundus and call the provider at once: this may be a hemorrhage',
    ],
    right: 3,
    why: 'A rising pulse with a falling pressure and heavy bleeding suggests significant blood loss. The pulse trend shows it early. You stay, massage the fundus and call for help right away.',
  },
  {
    ask: 'At a first prenatal visit you see lisinopril, an ACE inhibitor, on a patient’s medicine list. What is the best response?',
    replies: [
      'Tell her to stop it today',
      'Say nothing, since the provider probably knows',
      'Report it to the provider promptly, and ask her not to change any medicine until the plan is made',
      'Tell her to take half the dose',
    ],
    right: 2,
    why: 'ACE inhibitors can harm a developing baby, so the provider must review it quickly. But stopping blood pressure medicine suddenly can also be unsafe, so she keeps it until she has a plan.',
  },
  {
    ask: 'On a postpartum mood screen a mother marks “sometimes” on the question about thoughts of harming herself. What is the right response?',
    replies: [
      'Stay with her, tell the provider immediately and follow your unit’s safety steps',
      'Give her a handout about baby blues',
      'Rescreen her at her six-week visit',
      'Tell her it is normal after birth and move on',
    ],
    right: 0,
    why: 'Any sign of self-harm is an emergency. She is not left alone, the provider is told at once, and the unit’s safety steps are used. The 988 line is the crisis number in the U.S.',
  },
  {
    ask: 'A newborn’s hearing screen reads “refer” in one ear. What is the best next step?',
    replies: [
      'Nothing: the other ear passed',
      'Tell the provider and the parents, and arrange the follow-up hearing test',
      'Retest in a year',
      'Tell the parents the baby is deaf',
    ],
    right: 1,
    why: 'A refer is not a diagnosis, since fluid or noise often causes it. But hearing found early can be helped, so the follow-up must be arranged and not left to chance.',
  },
  {
    ask: 'Three readers test your guide with 5 key messages and recall 4, 4 and 2 of them. What percent of messages did the readers recall overall?',
    replies: ['40%', '67%', '80%', '100%'],
    right: 1,
    why: '4 + 4 + 2 = 10 recalled out of 3 × 5 = 15 possible. 10 ÷ 15 = 0.67, about 67%. The reader who recalled only 2 shows which message needs work.',
  },
  {
    ask: 'While fact-checking your guide you cannot confirm one claim in any official source. What should you do?',
    replies: [
      'Leave it in, because it sounds right',
      'Find a friendly blog that says the same',
      'Reword it so it sounds less certain',
      'Cut it, or ask a professional, until an official source backs it',
    ],
    right: 3,
    why: 'A safety guide is only as reliable as its weakest claim. Unconfirmed claims come out until an official source supports them, or a nurse or pharmacist helps you decide.',
  },
];
