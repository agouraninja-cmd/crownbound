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
];
