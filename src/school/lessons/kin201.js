// KIN 201 — Exercise Physiology. Professor Ingrid Haugstad, the Performance Lab
// (the Fieldhouse, Laurelcrest). The three energy systems and the fuels they
// burn, the heart and lungs at work, what training does to muscle and the
// body, and heat, altitude and fatigue. Its stations: 0 the demonstration
// table (the before-and-after test sheets), 1 the running frame (Dana: the
// mask, the lactate drop, the graded test), 2 the force plates. Needs KIN 101
// and Anatomy & Physiology I. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin201-1',
    title: 'Energy systems: ATP, carbs and fat',
    minutes: 13,
    goals: [
      'Name the three energy systems and say which one leads at each effort length',
      'Read a respiratory exchange ratio (RER) as a mix of fat and carbohydrate',
      'Turn oxygen use into calories burned',
    ],
    steps: [
      {
        say: "Welcome back to the Performance Lab. Today is the engine room. How does a muscle get the energy to move, and what fuel does it burn?",
        board: {
          title: 'KIN 201 · Lesson 1: Energy systems',
          lines: [
            'ATP: the one energy currency of the cell',
            'Three ways to remake it: fast, medium, slow',
            'Two fuels: carbohydrate and fat',
            'Reading oxygen use, RER and lactate',
          ],
        },
      },
      {
        say: 'Every muscle contraction runs on one molecule: ATP. When a cell splits off a phosphate, energy comes out, and the muscle uses it.',
        board: {
          title: 'ATP',
          lines: [
            'ATP → ADP + phosphate + energy',
            'Muscles store very little ATP',
            'Enough for a second or two of all-out effort',
            'So it must be remade as fast as it is used',
          ],
        },
      },
      { say: 'There are three ways to remake ATP. They differ in speed and in how much they can supply. Copy the table.' },
      {
        say: 'Fastest first. The phosphagen system uses phosphocreatine, stored in muscle, to rebuild ATP at once. It runs out in seconds.',
        board: {
          title: 'The three energy systems (rough times)',
          lines: [
            'Phosphagen (ATP-PCr): 0–10 s, no oxygen; sprints, max lifts',
            'Glycolytic: ~10 s–2 min, no oxygen; breaks down glucose',
            'Oxidative (aerobic): 2 min on; uses oxygen; carbs and fat',
            'Fast systems: high power, small supply',
          ],
        },
      },
      { say: 'The glycolytic system splits glucose without oxygen. It makes ATP fast but nets only 2 per glucose, and lactate piles up with it.' },
      { say: 'The oxidative system burns fuel with oxygen in the mitochondria. It is slower, but one glucose yields about 30 ATP, and a fatty acid over 100.' },
      { say: 'These are not switches. All three run all the time, and the mix shifts. A 100-meter sprint is mostly phosphagen; a 5K, almost all oxidative.' },
      {
        check: {
          ask: 'A runner goes all out for a 400-meter race, about 55 seconds. Which energy system leads?',
          replies: ['Phosphagen alone', 'Glycolytic, with the oxidative system helping', 'Oxidative alone', 'None of them'],
          right: 1,
          why: 'An all-out effort of about 10 seconds to 2 minutes leans on glycolysis, though all three systems contribute. Phosphagen covers the first seconds, and the oxidative system’s share grows each second.',
        },
      },
      {
        say: 'Now the fuels. The body has two main ones, and they could hardly be more different in how much you carry.',
        board: {
          title: 'Fuel',
          lines: [
            'Carbohydrate: 4 kcal per gram',
            'Stored as glycogen in muscle and liver: ~1,500–2,000 kcal',
            'Fat: 9 kcal per gram',
            'Stored in fat tissue: tens of thousands of kcal',
            'Protein: a small, backup fuel',
          ],
        },
      },
      { say: 'You carry plenty of fat and little carbohydrate. Carbs burn faster and pay more energy per liter of oxygen, so hard efforts lean on them.' },
      {
        say: 'You can read the mix in the breath. A mask measures oxygen in and carbon dioxide out, and their ratio says which fuel is burning.',
        board: {
          title: 'RER (respiratory exchange ratio)',
          lines: [
            'RER = CO₂ out ÷ O₂ in (VCO₂ ÷ VO₂)',
            '0.70 → all fat',
            '1.00 → all carbohydrate',
            'In between → a mix; about 0.85 ≈ half and half',
          ],
        },
      },
      {
        check: {
          ask: 'Runner A has an RER of 0.78 at 6 mph. Runner B has an RER of 0.95 at the same speed. Who is burning more carbohydrate?',
          replies: ['Runner A', 'They burn the same', 'Runner B', 'It cannot be told'],
          right: 2,
          why: 'RER climbs from 0.70 (all fat) to 1.00 (all carbohydrate). Runner B’s 0.95 is much closer to 1.00, so more of B’s fuel is carbohydrate.',
        },
      },
      { say: 'The metabolic cart at the running frame does exactly this. Oxygen use also gives energy: each liter of oxygen used is worth about 5 kcal.' },
      {
        say: 'Example: 2 liters of oxygen a minute for 10 minutes is 20 liters. At 5 kcal a liter, that is 100 kilocalories. Keep that arithmetic ready.',
      },
      {
        lab: {
          title: 'Dana on the running frame, with the mask on',
          at: 1,
          intro: 'Come to the running frame. Dana will run three stages with the mask on, and we will read the fuel mix and a drop of blood for lactate at each.',
          steps: [
            {
              do: 'Run stage 1 at 5 mph',
              see: 'Dana runs easily. The cart reads an RER of 0.80, and a fingertip lactate is about 1.1 mmol/L, close to her resting value.',
            },
            {
              do: 'Read the fuel mix',
              ask: 'An RER of 0.80 sits closer to 0.70 than 1.00. What does that mean?',
              replies: ['Mostly fat, with some carbohydrate', 'Almost all carbohydrate', 'Mostly protein'],
              right: 0,
              why: 'An RER of 0.70 is all fat and 1.00 is all carbohydrate. At 0.80 the mix leans toward fat. Easy exercise is a fat-heavy effort.',
            },
            {
              do: 'Run stage 2 at 6 mph',
              see: 'RER climbs to 0.88 and lactate to 1.4 mmol/L. She is breathing harder, and still talking in short sentences.',
            },
            {
              do: 'Run stage 3 at 7 mph',
              see: 'RER reads 0.98, nearly all carbohydrate. Lactate leaps to 4.6 mmol/L. Her breathing is loud and fast, and she cannot talk.',
            },
            {
              do: 'Read the lactate curve',
              ask: 'Lactate stayed low in stages 1 and 2 and then jumped in stage 3. What is that point called?',
              replies: ['Her lactate threshold', 'Her resting point', 'Her VO₂max'],
              right: 0,
              why: 'The pace where lactate starts to climb faster than the body clears it is the lactate threshold. It is a strong marker of how fast an athlete can hold a pace.',
            },
          ],
          record: 'In your own words: what happened to Dana’s fuel mix and lactate as the pace rose, and why?',
          after: 'Faster pace, more carbohydrate and more lactate. Her threshold marks about the fastest pace she can hold for a long time.',
        },
      },
      { say: 'One myth to drop. Lactate is not waste and does not cause next-day soreness. Muscles and the heart burn it as fuel. It is a marker of effort.' },
      {
        solve: {
          title: 'Calories from oxygen',
          prompt: 'Dana uses 2.0 liters of oxygen per minute for 30 minutes of running. Use about 5 kcal per liter of oxygen. How many kilocalories did she burn?',
          answer: 300,
          tolerance: 10,
          unit: 'kcal',
          hints: [
            'First find the total oxygen: 2.0 L/min × 30 min.',
            '2.0 × 30 = 60 liters of oxygen. Now multiply by 5 kcal per liter.',
          ],
          solution: 'Total oxygen = 2.0 L/min × 30 min = 60 L. Energy = 60 L × 5 kcal/L = 300 kcal. That is about the energy in a plain bagel.',
          after: 'Three hundred kilocalories. This is how a lab measures the cost of a workout.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can the phosphagen system power a sprint start but not a marathon?',
          look: ['seconds', 'store', 'small', 'oxidative', 'fast'],
          model: 'The phosphagen system makes ATP very fast but only stores a small supply, so it runs out in about ten seconds. Longer efforts must lean on the oxidative system, which is slower but has huge fuel stores.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'ATP is the cell’s energy currency, and muscles hold very little of it, so it is remade constantly.',
      'Three systems: phosphagen (seconds), glycolytic (up to a couple of minutes) and oxidative (minutes and longer). All three run together.',
      'RER (CO₂ out ÷ O₂ in) is 0.70 for fat and 1.00 for carbohydrate; harder effort burns more carbohydrate.',
      'Each liter of oxygen burned is about 5 kcal. Lactate is a fuel and an effort marker, not waste.',
    ],
    words: [
      { term: 'ATP', means: 'adenosine triphosphate, the molecule that powers muscle contraction' },
      { term: 'phosphagen system', means: 'the fastest ATP source, using stored phosphocreatine for the first seconds of effort' },
      { term: 'glycolysis', means: 'breaking glucose down without oxygen to make ATP quickly' },
      { term: 'oxidative system', means: 'making ATP in the mitochondria with oxygen, from carbohydrate or fat' },
      { term: 'glycogen', means: 'carbohydrate stored in muscle and liver' },
      { term: 'RER', means: 'respiratory exchange ratio: CO₂ out divided by O₂ in; tells the fat/carbohydrate mix' },
      { term: 'lactate threshold', means: 'the pace where blood lactate starts to rise much faster' },
    ],
    homework: {
      deed: 'Estimate the calories of one workout two ways',
      how: 'Pick a workout you do, such as a 30-minute walk or jog. Look up the MET value of that activity in the Compendium of Physical Activities. Use calories ≈ MET × your weight in kg × hours. Then compare with a watch or app. Write down both numbers and one reason they differ, such as fitness or terrain.',
      link: 'https://pacompendium.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin201-2',
    title: 'The heart and lungs at work',
    minutes: 13,
    goals: [
      'Use cardiac output (heart rate times stroke volume) and the Fick equation',
      'Say how blood flow and breathing change with exercise',
      'Read a graded exercise test and spot VO₂max',
    ],
    steps: [
      {
        say: 'You know the heart and lungs from anatomy. Today we watch them at work. The question: how does the body deliver oxygen to a hard-working muscle?',
        board: {
          title: 'KIN 201 · Lesson 2: Heart and lungs at work',
          lines: [
            'Cardiac output = heart rate × stroke volume',
            'Blood is redirected to working muscle',
            'Breathing: tidal volume × rate',
            'VO₂max and the Fick equation',
          ],
        },
      },
      {
        say: 'Start with cardiac output, the liters of blood the heart pumps per minute. It has two factors.',
        board: {
          title: 'Cardiac output (Q)',
          lines: [
            'Q = heart rate (HR) × stroke volume (SV)',
            'SV: milliliters pumped each beat',
            'Rest: 70 bpm × 70 mL = 4,900 mL = 4.9 L/min',
            'Hard: 190 bpm × 110 mL = 20,900 mL = 20.9 L/min',
          ],
        },
      },
      { say: 'Heart rate rises almost in a straight line with effort. Stroke volume rises early, then levels off at about 40–60% of VO₂max in most people.' },
      { say: 'After that plateau, extra blood flow comes from a faster heart rate alone. Elite endurance athletes can keep raising stroke volume longer.' },
      { say: 'Why does heart rate rise? At first the vagus nerve lets go of its brake. Then the sympathetic nerves and adrenaline push the rate higher.' },
      {
        say: 'The blood does not go everywhere equally. At rest, muscle gets about a fifth of it. In hard exercise, more than four-fifths.',
        board: {
          title: 'Where the blood goes',
          lines: [
            'Rest: ~15–20% to skeletal muscle',
            'Hard exercise: over 80% to working muscle',
            'Gut and kidneys get less; skin gets some, for cooling',
            'Systolic BP rises; diastolic holds near the same',
          ],
        },
      },
      {
        check: {
          ask: 'A runner’s heart beats 150 times a minute and pumps 100 mL each beat. What is her cardiac output?',
          replies: ['1.5 L/min', '15 L/min', '150 L/min', '0.15 L/min'],
          right: 1,
          why: '150 × 100 mL = 15,000 mL, which is 15 L/min. Convert milliliters to liters by dividing by 1,000.',
        },
      },
      { say: 'Working muscles also squeeze the veins and push blood back to the heart. Stop dead after a hard run and that pump stops: that is why we cool down.' },
      {
        say: 'The lungs match it. Ventilation is the air breathed per minute: tidal volume (the size of a breath) times breaths per minute.',
        board: {
          title: 'Ventilation',
          lines: [
            'VE = tidal volume × breaths per minute',
            'Rest: 0.5 L × 12 = 6 L/min',
            'Hard: 3 L × 50 = 150 L/min',
            'Ventilatory threshold: breathing jumps out of proportion',
          ],
        },
      },
      { say: 'In most healthy people the lungs are not the limit. The heart’s delivery and the muscle’s use of oxygen are.' },
      {
        say: 'Oxygen is delivered by the blood and pulled out by muscle. The Fick equation puts the two together, and it is the heart of this class.',
        board: {
          title: 'The Fick equation',
          lines: [
            'VO₂ = Q × (a−v̄)O₂ difference',
            'Q: blood pumped per minute',
            'a−v̄ difference: oxygen the tissues remove from each mL',
            'Rest: ~4–5 mL O₂ per 100 mL blood. Max: ~15–16',
          ],
        },
      },
      { say: 'Test it at rest: 4.9 L/min × 0.05 = 0.245 L/min. For a 70 kg person that is 3.5 mL/kg/min, which is exactly 1 MET. The pieces fit.' },
      { say: 'VO₂max is the highest rate of oxygen use you can reach. It rises as the heart pumps more, and as the muscles extract more. Both matter.' },
      {
        lab: {
          title: 'A graded test on the running frame',
          at: 1,
          intro: 'Come to the running frame. Dana will run a graded test, speeding up every two minutes, and we will read her numbers at each stage.',
          steps: [
            {
              do: 'Run stage 1 at 7 km/h',
              see: 'Dana reads HR 150 and oxygen use 1.6 L/min. She is breathing easily through the mask.',
            },
            {
              do: 'Run stages 2 and 3, at 9 and 11 km/h',
              see: 'Stage 2: HR 162, 2.0 L/min. Stage 3: HR 175, 2.4 L/min. Her heart rate and oxygen use both climb steadily.',
            },
            {
              do: 'Run stage 4 at 13 km/h',
              see: 'HR is 187 and oxygen use is 2.7 L/min. Her breathing turns hard and loud: she has passed her ventilatory threshold.',
            },
            {
              do: 'Run stage 5 at 15 km/h',
              see: 'The belt is faster, and her HR reaches 192. Her oxygen use is still 2.7 L/min. She holds on for a minute and stops.',
            },
            {
              do: 'Name the plateau',
              ask: 'Speed rose from stage 4 to 5, but oxygen use stayed at 2.7 L/min. What does that show?',
              replies: ['She reached her VO₂max', 'The mask failed', 'She was resting'],
              right: 0,
              why: 'When oxygen use stops rising even though the work gets harder, you have found the ceiling. That plateau is her VO₂max, 2.7 L/min.',
            },
          ],
          record: 'In your own words: what changed in Dana from stage 1 to stage 5, and what stayed the same by the end?',
          after: 'Her top number is 2.7 liters a minute. Divide by her 60 kg and you get 45 mL per kilogram each minute, a good number for a recreational runner.',
        },
      },
      {
        solve: {
          title: 'Oxygen use from the Fick equation',
          prompt: 'At peak effort an athlete pumps `Q = 20 L/min`, and the muscles remove 15 mL of oxygen from every 100 mL of blood. Use `VO₂ = Q × (a−v̄)O₂ difference`. What is VO₂ in L/min?',
          answer: 3,
          tolerance: 0.05,
          unit: 'L/min',
          accept: ['3000', '3000 mL/min'],
          hints: [
            'There are 0.15 mL of oxygen removed per mL of blood, since 15 mL per 100 mL is 0.15.',
            '20 L is 20,000 mL. 20,000 mL × 0.15 = 3,000 mL a minute. Convert to liters.',
          ],
          solution: 'Q = 20 L/min = 20,000 mL/min. Oxygen removed per mL of blood = 15 ÷ 100 = 0.15 mL. VO₂ = 20,000 × 0.15 = 3,000 mL/min = 3.0 L/min. At 75 kg, that is 40 mL/kg/min.',
          after: 'Three liters a minute. Notice that improving either factor raises it.',
        },
      },
      {
        check: {
          ask: 'After months of training, an athlete’s maximal heart rate is the same, but VO₂max is higher. Which change explains it best?',
          replies: ['A higher maximal heart rate', 'A larger stroke volume and better oxygen extraction', 'Smaller lungs', 'Less blood in the body'],
          right: 1,
          why: 'Maximal heart rate does not rise with training. VO₂max climbs because the heart pumps more per beat and the muscles pull more oxygen from the blood.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does Dana’s oxygen use level off even though her heart rate keeps rising?',
          look: ['ceiling', 'maximum', 'delivery', 'stroke volume', 'muscle'],
          model: 'There is a limit to how much oxygen the heart can deliver and the muscles can use. When she reaches it, more speed means more work from the fast energy systems, but oxygen use stays at that ceiling.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cardiac output Q = HR × SV. Stroke volume levels off at about 40–60% of VO₂max, and after that heart rate does the work.',
      'In hard exercise over 80% of blood flow goes to working muscle. Systolic pressure rises and diastolic holds steady.',
      'Ventilation = tidal volume × breathing rate, and it can climb about twenty-five-fold, from about 6 to 150 L/min.',
      'The Fick equation, VO₂ = Q × (a−v̄)O₂ difference, shows two ways to raise VO₂max. A plateau in oxygen use as work rises marks VO₂max.',
    ],
    words: [
      { term: 'cardiac output', means: 'the liters of blood the heart pumps each minute: heart rate times stroke volume' },
      { term: 'stroke volume', means: 'the milliliters of blood pumped with each heartbeat' },
      { term: 'ventilation', means: 'the volume of air breathed per minute' },
      { term: 'tidal volume', means: 'the volume of one breath' },
      { term: 'ventilatory threshold', means: 'the effort at which breathing rises faster than the work' },
      { term: 'Fick equation', means: 'VO₂ = cardiac output × the oxygen the tissues remove from each mL of blood' },
      { term: 'VO₂max', means: 'the highest rate at which the body can use oxygen' },
    ],
    homework: {
      deed: 'Watch your own heart rate respond to a hard effort',
      how: 'Take your resting pulse after five quiet minutes. Then do three minutes of brisk stair climbing or fast marching in place. Count your pulse for 15 seconds right after (multiply by 4), then again after one minute, then after three minutes. Write the numbers and say how fast your heart rate fell. Faster recovery is a sign of good fitness.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin201-3',
    title: 'Muscle adaptations to training',
    minutes: 12,
    goals: [
      'Explain the training principles: overload, specificity, progression and reversibility',
      'Say what endurance and strength training each change in the body',
      'Read before-and-after test data and work out percent change',
    ],
    steps: [
      {
        say: 'A body is a lazy engine. It changes only when asked to. Today: what changes, when, and how to ask well.',
        board: {
          title: 'KIN 201 · Lesson 3: Adaptation to training',
          lines: [
            'Overload: ask for a little more than usual',
            'Specificity: you improve what you train',
            'Progression: raise the demand step by step',
            'Reversibility: stop and it fades',
          ],
        },
      },
      {
        say: 'Think of a workout as a small stress, followed by rest. During the rest the body rebuilds a little stronger than before.',
        board: {
          title: 'Stress, rest, adapt',
          lines: [
            'Workout: tissues stressed, fatigue',
            'Rest and food: repair and rebuild',
            'Result: a slightly higher ability',
            'Too much stress, too little rest: it goes the other way',
          ],
        },
      },
      { say: 'Specificity means the body adapts to what you ask. Run long and you get endurance. Squat heavy and you get strength. Neither builds much of the other.' },
      {
        say: 'Muscle fibers come in types. Slow-twitch resist fatigue. Fast-twitch make more force and tire sooner. The chart on the wall shows the split.',
        board: {
          title: 'Muscle fiber types',
          lines: [
            'Type I: slow-twitch, fatigue-resistant, lots of mitochondria',
            'Type IIa: fast-twitch, fairly fatigue-resistant',
            'Type IIx: fast-twitch, powerful, tires quickly',
            'Most people carry a mix; training shifts it a little',
          ],
        },
      },
      { say: 'Endurance training grows more mitochondria and more capillaries around each fiber. The heart’s stroke volume and the blood volume go up as well.' },
      {
        say: 'What shows up is a lower resting heart rate, a lower rate at the same pace and a higher VO₂max. Beginners often gain 10–20% over months.',
        board: {
          title: 'What endurance training changes',
          lines: [
            'More mitochondria and capillaries in muscle',
            'Larger stroke volume and blood volume',
            'Lower resting HR and lower HR at a set pace',
            'Higher VO₂max; lactate threshold at a faster pace',
            'Max heart rate: about the same',
          ],
        },
      },
      { say: 'Strength training works differently. Early gains are mostly neural: the brain learns to recruit more muscle fibers, and little has grown yet.' },
      { say: 'People respond differently. Genes, sleep, food and stress make some people gain far more than others from the very same plan.' },
      { say: 'Over months the fibers themselves get bigger, which is called hypertrophy. Heavy work and enough protein and calories support it.' },
      {
        check: {
          ask: 'A beginner lifts for three weeks and is much stronger, but a tape measure shows almost no muscle growth. What is the best explanation?',
          replies: ['He is imagining the gain', 'Neural adaptation: he recruits his muscle better', 'His tendons have doubled', 'His fibers have changed type'],
          right: 1,
          why: 'Early strength gains come mostly from the nervous system, from better recruitment and coordination. Real hypertrophy takes longer to show up.',
        },
      },
      {
        lab: {
          title: 'Dana’s before-and-after sheets',
          at: 0,
          intro: 'Come to the demonstration table. These are Dana’s test sheets from before and after twelve weeks of running training.',
          steps: [
            {
              do: 'Read the week 0 sheet',
              see: 'Resting heart rate 72. Heart rate at a steady 5 mph: 170. Maximal heart rate: 192. VO₂max: 38 mL/kg/min.',
            },
            {
              do: 'Read the week 12 sheet',
              see: 'Resting heart rate 62. Heart rate at the same 5 mph: 156. Maximal heart rate: 192. VO₂max: 45 mL/kg/min.',
            },
            {
              do: 'Explain the lower heart rate at 5 mph',
              ask: 'At the same pace, Dana’s heart now beats 14 fewer times a minute. Why?',
              replies: [
                'Each beat pumps more blood, so fewer beats are needed',
                'Her heart is weaker and slower',
                'Her maximal heart rate went down',
              ],
              right: 0,
              why: 'Training raised her stroke volume and blood volume. The same cardiac output needs fewer beats, so heart rate at a set pace falls.',
            },
            {
              do: 'Compare her maximal heart rate',
              ask: 'Her maximal heart rate was 192 before and 192 after. What does this teach?',
              replies: ['Training raises max heart rate', 'Training did not change her max heart rate', 'The test was wrong'],
              right: 1,
              why: 'Maximal heart rate stays about the same with training, and drifts down with age. The gains come from the heart pumping more per beat and the muscles using more oxygen.',
            },
          ],
          record: 'In your own words: which numbers on the sheet got better, which did not change, and why?',
          after: 'Resting heart rate down, VO₂max up, max heart rate unchanged. That is a textbook endurance result.',
        },
      },
      {
        solve: {
          title: 'Percent strength gain',
          prompt: 'A lifter’s one-rep max squat rises from 80 kg to 92 kg over ten weeks. What is the percent increase? Use `percent change = (new − old) ÷ old × 100`.',
          answer: 15,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Find the change first: 92 − 80.',
            'The change is 12 kg. Divide by the old value, 80, and multiply by 100.',
          ],
          solution: 'Change = 92 − 80 = 12 kg. 12 ÷ 80 = 0.15, and × 100 gives 15%. Always divide by the starting value, not the new one.',
          after: 'Fifteen percent in ten weeks is a strong gain for a new lifter.',
        },
      },
      { say: 'Delayed-onset soreness peaks one to three days after unfamiliar or lengthening work, like downhill running. The same work hurts far less next time.' },
      { say: 'Recovery is part of the plan. Leave about 48 hours before working the same muscles hard again, and alternate hard and easy days in endurance work.' },
      { say: 'The last rule is reversibility. Stop training and endurance fades within weeks, faster than strength does. You can rebuild it.' },
      {
        check: {
          ask: 'A runner takes a month off. Which result is most likely when she returns?',
          replies: ['Nothing has changed', 'Her fitness has risen from rest', 'Her endurance has dropped some, and she can rebuild it', 'Her maximal heart rate has doubled'],
          right: 2,
          why: 'Reversibility: adaptations fade without the stress that built them. A month off costs some endurance, but a careful return rebuilds it faster than starting from zero.',
        },
      },
      {
        note: {
          prompt: 'Name one thing you train. Write how you apply overload, specificity and progression in it, one line each.',
          example: 'Running 5K: overload: add 5 minutes a week. Specificity: I run, not just lift. Progression: one harder day, two easy days.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Adaptation follows stress, then rest. Overload, specificity, progression and reversibility guide training.',
      'Endurance training adds mitochondria, capillaries, stroke volume and blood volume, so resting and submaximal heart rate fall and VO₂max rises.',
      'Early strength gains are neural. Hypertrophy, bigger fibers, takes months of heavy work with enough food.',
      'Max heart rate does not rise with training. Endurance fades within weeks of stopping, and strength fades more slowly.',
    ],
    words: [
      { term: 'overload', means: 'asking the body for a little more than it is used to' },
      { term: 'specificity', means: 'the body adapts to the kind of training done' },
      { term: 'progression', means: 'raising the training demand gradually' },
      { term: 'reversibility', means: 'losing the gains when training stops' },
      { term: 'hypertrophy', means: 'growth in the size of muscle fibers' },
      { term: 'mitochondria', means: 'the cell parts that make ATP using oxygen' },
      { term: 'slow-twitch fiber', means: 'a muscle fiber that resists fatigue and favors endurance' },
      { term: 'fast-twitch fiber', means: 'a muscle fiber that makes more force and tires quickly' },
    ],
    homework: {
      deed: 'Design a four-week plan using overload and progression',
      how: 'Choose a goal such as running a longer distance or doing more push-ups. Write a four-week plan. State your starting point, how you will raise the load each week (small steps), where the easier or rest days fall, and how you will know it worked. Do the first week and note how it felt.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin201-4',
    title: 'Heat, altitude and fatigue',
    minutes: 12,
    goals: [
      'Explain how the body loses heat, and why heat and dehydration cut performance',
      'Say what changes at altitude and how people acclimatize',
      'Work out a sweat rate and name the causes of fatigue',
    ],
    steps: [
      {
        say: 'The same athlete runs differently at noon in July, at 3,000 meters, or on an empty stomach. Today we find out why.',
        board: {
          title: 'KIN 201 · Lesson 4: Heat, altitude, fatigue',
          lines: [
            'Heat: making it and losing it',
            'Dehydration and heat illness',
            'Altitude: less oxygen pressure',
            'Why muscles tire',
          ],
        },
      },
      {
        say: 'Muscles are not efficient. Only about a quarter of the energy becomes movement, and the rest comes out as heat. The body has to dump it.',
        board: {
          title: 'Heat balance',
          lines: [
            'Muscles turn ~20–25% of energy into movement',
            'The other ~75–80% leaves as heat',
            'Core temperature rises with work',
            'Cooling: sweat evaporating, plus air and radiation',
          ],
        },
      },
      { say: 'Sweat only cools when it evaporates. Humid air slows evaporation, so a humid 85-degree day can be harder than a dry 95.' },
      { say: 'Sweating costs fluid, so blood volume drops and the heart pumps less per beat. Heart rate creeps up over a long effort: cardiovascular drift.' },
      {
        say: 'Losing more than about 2% of body weight in sweat tends to hurt performance and make heat harder to handle.',
        board: {
          title: 'Sweat rate',
          lines: [
            'Sweat loss = weight before − weight after + drink − urine',
            '1 kg of weight lost ≈ 1 L of sweat',
            'Sweat rate = loss (L) ÷ time (h)',
            'Weigh before and after, in minimal clothing',
          ],
        },
      },
      { say: 'Thirst is a fair guide for most short workouts. Drinking far more than you sweat is risky too. For long efforts, plan from your own sweat rate.' },
      {
        solve: {
          title: 'How fast do you sweat?',
          prompt: 'An athlete weighs 70.0 kg before a one-hour run and 68.8 kg after. She drank 0.5 L and did not urinate. Count 1 kg as 1 L. What is her sweat rate in liters per hour?',
          answer: 1.7,
          tolerance: 0.05,
          unit: 'L/h',
          hints: [
            'She lost 70.0 − 68.8 = 1.2 kg. But she also drank 0.5 L along the way.',
            'Sweat = 1.2 + 0.5 = 1.7 L. The run took one hour.',
          ],
          solution: 'Weight lost = 70.0 − 68.8 = 1.2 kg ≈ 1.2 L. She drank 0.5 L, so she sweated 1.2 + 0.5 = 1.7 L in one hour, a rate of 1.7 L/h. Her net loss was 1.2 ÷ 70 = 1.7% of body weight.',
          after: 'Sweat rates vary widely from person to person. The only way to know yours is to measure it.',
        },
      },
      {
        check: {
          ask: 'During a hot race, a runner staggers, is confused and her skin is hot. What should helpers do first?',
          replies: ['Give a big salty snack and let her rest', 'Call emergency services and cool her fast, ideally in cold water', 'Walk her slowly to the finish line', 'Tell her to drink and keep going'],
          right: 1,
          why: 'Confusion with a very hot body suggests heat stroke, a medical emergency (core temperature over about 40 °C or 104 °F). Fast cooling in cold water and an ambulance save lives.',
        },
      },
      { say: 'The good news: the body adapts. Within about 10 to 14 days of working in the heat, sweating starts sooner, plasma volume rises and heart rate falls.' },
      {
        say: 'Altitude is a different problem. The air is still 20.9% oxygen, but the pressure falls, so each breath delivers less oxygen.',
        board: {
          title: 'Altitude',
          lines: [
            'Oxygen is 20.9% of the air at every height',
            'Air pressure falls: ~70% of sea level at 3,000 m',
            'So less oxygen reaches the blood',
            'VO₂max drops several percent per 1,000 m climbed',
          ],
        },
      },
      { say: 'The body answers. Breathing increases within hours. EPO rises, and over weeks the body makes more red blood cells. Give it time, and it feels better.' },
      { say: 'Above roughly 2,500 meters, headache, nausea and poor sleep can mean altitude sickness. The cure is to stop climbing, rest, and go down if it worsens.' },
      {
        check: {
          ask: 'At 3,000 meters, why do you get breathless faster than at sea level?',
          replies: ['The air has much less oxygen by percent', 'The air pressure is lower, so each breath carries less oxygen', 'Your lungs shrink', 'The air has more carbon dioxide'],
          right: 1,
          why: 'The mix of gases is the same, about 20.9% oxygen. The pressure is lower, so the oxygen pushes less into the blood.',
        },
      },
      {
        say: 'Last, fatigue itself. There is no single cause. Muscles tire when fuel runs low, when byproducts and heat build up, and when the brain eases off.',
        board: {
          title: 'Causes of fatigue',
          lines: [
            'Fuel: muscle glycogen runs low (the marathon "wall")',
            'Muscle: signals and calcium handling slow down',
            'Heat and dehydration: heart and brain are strained',
            'Brain: effort feels harder, and it may slow you down',
          ],
        },
      },
      { say: 'This is why a plan covers fuel, fluid, pacing and heat together. Fixing one cause can free up a lot of performance.' },
      {
        note: {
          prompt: 'You will race in hot weather next month. Write three changes to how you train and prepare, using today’s ideas.',
          example: 'Do some runs in the afternoon heat for two weeks. Weigh myself before and after to find my sweat rate. Practice drinking on the run.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'About 75–80% of the energy used by muscles becomes heat. Sweat cools only by evaporating, so humidity matters.',
      'Dehydration beyond about 2% of body weight hurts performance. Sweat rate = weight lost plus drink, divided by time.',
      'Altitude lowers air pressure, not the oxygen percent, so VO₂max falls. Acclimatization takes days to weeks.',
      'Heat stroke is a medical emergency. Fatigue has several causes: fuel, muscle, heat and brain.',
    ],
    words: [
      { term: 'core temperature', means: 'the temperature of the body’s center, which exercise raises' },
      { term: 'cardiovascular drift', means: 'a slow rise in heart rate over a long effort at a steady pace' },
      { term: 'dehydration', means: 'losing more body water than you take in' },
      { term: 'heat stroke', means: 'a medical emergency of very high body temperature with confusion or collapse' },
      { term: 'acclimatization', means: 'the body’s adjustment to heat or altitude after days to weeks' },
      { term: 'EPO', means: 'erythropoietin, a hormone that tells the body to make more red blood cells' },
    ],
    homework: {
      deed: 'Measure your own sweat rate',
      how: 'Before a one-hour workout, weigh yourself in minimal clothing after using the bathroom. Note how much you drink. After, towel off and weigh again. Work out sweat = weight lost in kg + drink in liters, then divide by hours. Do it again on a hotter or cooler day. Write both rates down.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A weightlifter makes a single maximal lift that takes about 3 seconds. Which energy system supplies most of the ATP?',
    replies: ['Oxidative', 'Phosphagen', 'Glycolytic', 'None, the muscles already hold plenty of ATP'],
    right: 1,
    why: 'The phosphagen system, which uses stored phosphocreatine, supplies the quickest ATP for efforts lasting up to about ten seconds. Muscles hold only enough ATP itself for a second or two.',
  },
  {
    ask: 'A mask reads an RER of 0.72 on a slow walk. What fuel is the body mostly burning?',
    replies: ['Mostly carbohydrate', 'Equal parts fat and carbohydrate', 'Mostly fat', 'Protein only'],
    right: 2,
    why: 'An RER of 0.70 means all fat and 1.00 means all carbohydrate. A reading of 0.72 is nearly pure fat, as expected at a slow pace.',
  },
  {
    ask: 'A cyclist uses 2.5 liters of oxygen a minute for 40 minutes. About how many kcal is that at 5 kcal per liter?',
    replies: ['200 kcal', '300 kcal', '400 kcal', '500 kcal'],
    right: 3,
    why: '2.5 L/min × 40 min = 100 L of oxygen, and 100 L × 5 kcal/L = 500 kcal.',
  },
  {
    ask: 'A runner’s stroke volume is 120 mL and her heart rate is 175 bpm. What is her cardiac output?',
    replies: ['2.1 L/min', '14.6 L/min', '295 L/min', '21.0 L/min'],
    right: 3,
    why: '175 × 120 mL = 21,000 mL, which is 21.0 L/min. Heart rate times stroke volume gives cardiac output.',
  },
  {
    ask: 'On a graded test, oxygen use stops rising even as the treadmill gets faster. What has the athlete reached?',
    replies: ['Her VO₂max', 'Her resting heart rate', 'Her lactate threshold at rest', 'Full hydration'],
    right: 0,
    why: 'The plateau in oxygen use despite harder work marks VO₂max, the ceiling of oxygen delivery and use.',
  },
  {
    ask: 'After 12 weeks of endurance training, which change would you expect in the same person at the same running speed?',
    replies: ['A lower heart rate', 'A higher heart rate', 'A higher resting body temperature', 'A lower stroke volume'],
    right: 0,
    why: 'Training raises stroke volume and blood volume, so the same cardiac output needs fewer beats. Heart rate at a set pace goes down.',
  },
  {
    ask: 'A new lifter gains a lot of squat strength in her first two months, mostly through better muscle recruitment. What is this called?',
    replies: ['Hypertrophy', 'Reversibility', 'Detraining', 'Neural adaptation'],
    right: 3,
    why: 'Early strength gains come from the nervous system learning to recruit more fibers. Hypertrophy, growth in fiber size, takes longer.',
  },
  {
    ask: 'A runner weighs 60.0 kg before a one-hour run and 59.0 kg after. She drank 1.0 L. What is her sweat rate?',
    replies: ['1.0 L/h', '0.5 L/h', '2.0 L/h', '3.0 L/h'],
    right: 2,
    why: 'She lost 1.0 kg ≈ 1.0 L, and she drank 1.0 L. So she sweated 1.0 + 1.0 = 2.0 L in one hour.',
  },
  {
    ask: 'Why is a very humid day hard for a distance runner, even if the temperature is moderate?',
    replies: ['Humid air cools the skin too fast', 'Humid air holds sweat on the skin, so it cannot evaporate and cool her', 'Humid air thickens her blood', 'Humidity lowers air pressure'],
    right: 1,
    why: 'Sweat cools only when it evaporates. In humid air it evaporates slowly, so heat builds up even though she is sweating hard.',
  },
  {
    ask: 'An athlete flies from sea level to a camp at 3,000 meters. What is the main problem during her first workouts?',
    replies: ['The air pressure is lower, so less oxygen reaches her blood', 'The air is 10% oxygen', 'Gravity is stronger', 'The air is too dry to breathe'],
    right: 0,
    why: 'Oxygen is still 20.9% of the air, but the pressure is lower, so each breath delivers less. Her aerobic power drops at first, and her body adapts over days to weeks.',
  },
];
