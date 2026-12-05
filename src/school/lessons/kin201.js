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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin201-5',
    title: 'Fuel and energy: working the numbers',
    minutes: 12,
    goals: [
      'Turn oxygen use and METs into kilocalories burned',
      'Estimate grams of fat and carbohydrate from an RER and a calorie total',
      'Catch the common unit and reading mistakes before you trust a number',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the energy systems and the fuels. Now you put numbers on them, the way a lab tech does.',
        board: {
          title: 'KIN 201 · Lesson 5: Fuel and energy, by the numbers',
          lines: [
            'Oxygen use → kilocalories',
            'METs → kilocalories',
            'RER and calories → grams of fat and carbohydrate',
            'How to check your own arithmetic',
          ],
        },
      },
      { say: 'We start with oxygen, the most direct measure. Remember the rule from lesson one: a liter of oxygen burned is worth about 5 kilocalories.' },
      {
        say: 'Work one case slowly. A cart reads 1.8 liters of oxygen a minute during a 45-minute run. First the energy per minute, then the whole run.',
        board: {
          title: 'Oxygen to calories',
          lines: [
            'kcal per minute = VO₂ (L/min) × 5',
            '1.8 L/min × 5 = 9 kcal per minute',
            '45 minutes: 9 × 45 = 405 kcal',
            'Always write the unit beside the number',
          ],
        },
      },
      { say: 'The classic slip is units. Many carts print milliliters a minute, like 1,800 mL/min. Divide by 1,000 first, or you are off by a thousand.' },
      {
        check: {
          ask: 'A cart prints 2,400 mL/min of oxygen use. The athlete works at that rate for 20 minutes. About how many kilocalories?',
          replies: ['48 kcal', '240 kcal', '2,400 kcal', '12 kcal'],
          right: 1,
          why: '2,400 mL is 2.4 L. 2.4 × 5 = 12 kcal per minute, and 12 × 20 = 240 kcal. The 12 kcal option is only one minute’s worth.',
        },
      },
      {
        say: 'Often you have no cart, only an activity and a body weight. Then you use METs. One MET is the oxygen use of sitting quietly.',
        board: {
          title: 'METs to calories',
          lines: [
            '1 MET = 3.5 mL of oxygen per kg per minute',
            'That is about 1 kcal per kg per hour',
            'kcal ≈ MET × body kg × hours',
            'Walking 3.5 mph ≈ 4 METs; running 6 mph ≈ 10 METs',
          ],
        },
      },
      { say: 'MET values come from tables such as the Compendium of Physical Activities. They are averages. A fair estimate for a group, a rougher one for you.' },
      {
        say: 'Now fuel. RER tells you the mix. From 0.70 to 1.00, the fat share falls in a nearly straight line, so 0.85 is about half and half.',
        board: {
          title: 'RER to grams of fuel',
          lines: [
            'Fat share ≈ (1.00 − RER) ÷ 0.30',
            'Carbohydrate share = what is left',
            'Fat grams = fat kcal ÷ 9',
            'Carbohydrate grams = carb kcal ÷ 4',
          ],
        },
      },
      { say: 'Example: a 40-minute run burns 480 kcal at an RER of 0.80. Fat is 0.20 ÷ 0.30, about two-thirds: 320 kcal, or 320 ÷ 9 ≈ 36 grams of fat.' },
      { say: 'The other third, 160 kcal, is carbohydrate: 160 ÷ 4 is 40 grams. This leaves protein out, a small slice, so treat it as an estimate.' },
      { say: 'A trap near the top of an effort: RER can read above 1.0. That is not more than all carbohydrate. Extra CO₂ comes from buffering acid and panting.' },
      { say: 'Labs even use it. An RER above about 1.10 at the end of a VO₂max test is often taken as a sign the athlete really gave everything.' },
      { say: 'Let’s practice at the running frame. Dana runs three stages, the cart supplies the data, and you do the arithmetic.' },
      {
        lab: {
          title: 'Dana’s stages, worked out',
          at: 1,
          intro: 'Come to the running frame. I will read the cart and you will do the conversions. Say your numbers out loud as you go.',
          steps: [
            {
              do: 'Run stage 1',
              see: 'Dana jogs easily. The cart reads 1,500 mL/min of oxygen and an RER of 0.78.',
            },
            {
              do: 'Work out her energy use',
              ask: 'At 1,500 mL/min, how many kilocalories does Dana burn each minute?',
              replies: ['0.75 kcal', '7.5 kcal', '75 kcal'],
              right: 1,
              why: '1,500 mL is 1.5 L. 1.5 × 5 = 7.5 kcal per minute. Convert to liters before you multiply.',
            },
            {
              do: 'Run stage 3, near her top',
              see: 'The cart reads 2,600 mL/min and an RER of 1.14. Dana is red in the face and a few seconds from stopping.',
            },
            {
              do: 'Read the RER',
              ask: 'An RER of 1.14 is above 1.0. What is the best reading?',
              replies: ['She burns more than pure carbohydrate', 'She is near her maximum, and extra CO₂ comes from buffering and fast breathing', 'The mask must have leaked'],
              right: 1,
              why: 'Near maximal effort, RER rises past 1.0 because the body blows off extra CO₂. It is a sign of near-maximal effort, not a fuel reading.',
            },
          ],
          record: 'In your own words: list the three conversions you used today and the unit trap in each.',
          after: 'Oxygen to kilocalories, METs to kilocalories, RER to grams. Each one is short, and each one has a trap.',
        },
      },
      {
        solve: {
          title: 'A walk, counted with METs',
          prompt: 'A 65 kg person walks briskly for 45 minutes at about 4 METs. Use `kcal ≈ MET × body kg × hours`. About how many kilocalories?',
          answer: 195,
          tolerance: 5,
          unit: 'kcal',
          hints: [
            'Change 45 minutes into hours: 45 ÷ 60 = 0.75.',
            '4 × 65 = 260. Now multiply by 0.75.',
          ],
          solution: '45 min = 0.75 h. kcal ≈ 4 × 65 × 0.75 = 195 kcal. That is a rough figure for a typical person, not a measurement.',
          after: 'About 195 kilocalories. A small snack’s worth.',
        },
      },
      {
        solve: {
          title: 'Carbohydrate on a long ride',
          prompt: 'A 90-minute hard ride burns 900 kcal at an RER of 0.90. Use `fat share ≈ (1.00 − RER) ÷ 0.30`. About how many grams of carbohydrate were burned? Count 4 kcal per gram.',
          answer: 150,
          tolerance: 5,
          unit: 'g',
          hints: [
            'Fat share = 0.10 ÷ 0.30, which is one-third. So carbohydrate is the other two-thirds.',
            'Carbohydrate kcal = 900 × 2/3 = 600. Divide by 4 kcal per gram.',
          ],
          solution: 'Fat share = (1.00 − 0.90) ÷ 0.30 = 1/3. Carbohydrate share = 2/3 of 900 = 600 kcal. 600 ÷ 4 = 150 g of carbohydrate.',
          after: 'One hundred fifty grams. That is a lot of the body’s glycogen, which is why long events need fuel on the way.',
        },
      },
      {
        say: 'Here is how to check yourself, and it is the habit that separates careful people from fast ones.',
        board: {
          title: 'Check your own arithmetic',
          lines: [
            'Estimate first, with round numbers',
            'Write units beside every number',
            'Most workouts burn about 4–15 kcal per minute',
            'Compare a second method (a cart against METs)',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds that 2.0 L/min of oxygen for 30 minutes is 60 kcal. What went wrong?',
          replies: ['He should have divided by 5', 'He used the wrong unit for time', 'He forgot to multiply the liters of oxygen by 5 kcal per liter', 'Nothing, 60 is right'],
          right: 2,
          why: '2.0 × 30 = 60 liters of oxygen, not 60 kcal. Multiply by 5 kcal per liter and you get 300 kcal. Ten kcal a minute also passes the 4–15 sanity check; 2 does not.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how could you sanity-check a calorie figure from a watch using METs?',
          look: ['MET', 'weight', 'hours', 'estimate', 'compare'],
          model: 'Look up the MET value for what I did, then multiply MET × my weight in kg × hours. If the watch is far from that figure, one of the two is off. Both are estimates, so I expect them to be in the same range, not equal.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'kcal per minute = VO₂ in liters per minute × 5. Convert mL to L before you multiply.',
      'kcal ≈ MET × body kg × hours. MET tables are averages, so the result is an estimate.',
      'RER from 0.70 to 1.00 maps from all fat to all carbohydrate. Fat is 9 kcal per gram, carbohydrate 4.',
      'Estimate first and write units. An RER above 1.0 near maximum is not a fuel reading.',
    ],
    words: [
      { term: 'MET', means: 'metabolic equivalent: one MET is the energy cost of sitting quietly, 3.5 mL of oxygen per kg per minute' },
      { term: 'kilocalorie', means: 'the unit of food energy, usually called a calorie' },
      { term: 'metabolic cart', means: 'a mask and gas analyzer that measures oxygen use and carbon dioxide output' },
      { term: 'sanity check', means: 'a quick estimate to see whether an answer is believable' },
      { term: 'buffering', means: 'the body’s chemical way of neutralizing acid, which releases extra carbon dioxide' },
    ],
    homework: {
      deed: 'Check one calorie number three ways',
      how: '1) Choose a workout you did recently, such as a 30-minute walk or ride. 2) Look up its MET value in the Compendium of Physical Activities. 3) Work out kcal ≈ MET × your weight in kg × hours. 4) Write down what your watch or app says for the same session. 5) Write one line on the gap between the two numbers and which you trust more, and why.',
      link: 'https://pacompendium.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin201-6',
    title: 'Heart rate zones, effort and training load',
    minutes: 12,
    goals: [
      'Estimate a maximum heart rate and say how far off it can be',
      'Work out a target heart rate with the heart rate reserve method',
      'Rate a session’s effort and add up a week’s training load',
    ],
    steps: [
      {
        say: 'Heart rate is the cheapest window into effort that most people own. Today you learn to use it carefully, and to know when not to trust it.',
        board: {
          title: 'KIN 201 · Lesson 6: Zones, effort and load',
          lines: [
            'Estimating maximum heart rate',
            'Target zones by the reserve method',
            'Effort without a monitor: talk test and RPE',
            'Session load: minutes times effort',
          ],
        },
      },
      {
        say: 'To set a zone you need a maximum heart rate. The best number is a measured one. The usual stand-ins are two formulas.',
        board: {
          title: 'Estimating maximum heart rate',
          lines: [
            'Old formula: 220 − age',
            'Tanaka formula: 208 − 0.7 × age',
            'Example, age 40: 180 by Tanaka, also 180 by the old one',
            'Either can miss a person by 10 beats or more',
          ],
        },
      },
      { say: 'Check the age 40 line. 208 − 28 is 180, and 220 − 40 is 180. They agree at 40 and drift apart on either side, with Tanaka higher for older adults.' },
      { say: 'An estimate is the middle of a crowd. Your own maximum can sit 10 or more beats above or below it. So zones are a guide, not a rule.' },
      {
        say: 'The reserve method fits a zone to you. It uses your resting heart rate too, which makes the zone more personal. It is also called the Karvonen method.',
        board: {
          title: 'Heart rate reserve (Karvonen)',
          lines: [
            'Reserve = max HR − resting HR',
            'Target = resting HR + % × reserve',
            'Example: max 190, rest 60, so reserve = 130',
            'At 70%: 60 + 0.70 × 130 = 151 bpm',
          ],
        },
      },
      { say: 'Measure your resting heart rate on waking, lying quietly, over several mornings. One reading is noisy, and an average is better.' },
      { say: 'Zones are bands, not points. A 60 to 70 percent zone is a stretch of heart rates, and drifting a few beats either side is normal and fine.' },
      {
        check: {
          ask: 'A person has a max HR of 180 and a resting HR of 60. What is her target at 50% of heart rate reserve?',
          replies: ['90 bpm', '120 bpm', '150 bpm', '60 bpm'],
          right: 1,
          why: 'Reserve = 180 − 60 = 120. 50% of 120 is 60, and adding resting HR gives 120 bpm. The 90 option applies 50% of max and forgets resting HR.',
        },
      },
      {
        say: 'Heart rate can mislead. Heat, dehydration, poor sleep, caffeine and illness push it up. Some medicines, such as beta blockers, hold it down.',
        board: {
          title: 'When heart rate misleads',
          lines: [
            'Up: heat, dehydration, caffeine, poor sleep, illness',
            'Down: beta blockers and some other medicines',
            'Wrist sensors can lag or slip during hard work',
            'A chest strap is usually more accurate',
          ],
        },
      },
      { say: 'If a person takes heart medicine, heart rate zones may not apply, and their clinician, not you, should say how to judge effort.' },
      { say: 'Two tools need no monitor at all. The talk test: can you speak in full sentences, a few words, or not at all? And a rating of perceived exertion.' },
      {
        say: 'Rating of perceived exertion, or RPE, is a number you give how hard it feels. The simple 0 to 10 scale works well for logging sessions.',
        board: {
          title: 'Effort and load',
          lines: [
            'Talk test: full sentences = easy to moderate',
            'A few words at a time = hard',
            'RPE: 0 is nothing at all, 10 is maximal',
            'Session load = minutes × session RPE',
          ],
        },
      },
      { say: 'Session load compares weeks. A long easy session and a short hard one can carry a similar load, and the sum shows what your week asked.' },
      {
        lab: {
          title: 'Dana and the talk test',
          at: 1,
          intro: 'Come to the running frame. Dana runs three speeds. At each one I will ask her a question and listen to how she answers.',
          steps: [
            {
              do: 'Run stage 1, 6 km/h',
              see: 'Heart rate 128. Dana chats in whole paragraphs about her weekend. She rates it 3 out of 10.',
            },
            {
              do: 'Run stage 2, 9 km/h',
              see: 'Heart rate 158. She answers in short sentences, a breath between each. She rates it 6 out of 10.',
            },
            {
              do: 'Run stage 3, 12 km/h',
              see: 'Heart rate 182. She can say only one or two words. She rates it 9 out of 10.',
            },
            {
              do: 'Read the talk test',
              ask: 'At which stage would a coach call the effort moderate, with talking still possible in short sentences?',
              replies: ['Stage 1', 'Stage 2', 'Stage 3'],
              right: 1,
              why: 'Short sentences with a breath between them marks a moderate-to-hard effort. Whole paragraphs mean easy, and one or two words mean hard.',
            },
          ],
          record: 'In your own words: how did Dana’s speech, rating and heart rate change from stage 1 to stage 3?',
          after: 'Three signals that agree: speech, rating and heart rate. When they disagree, trust the pattern, not one number.',
        },
      },
      {
        solve: {
          title: 'A heart rate reserve target',
          prompt: 'A 30-year-old has a resting heart rate of 60. Use `max = 220 − age`, and `target = rest + % × (max − rest)`. What is the target heart rate at 60% of reserve?',
          answer: 138,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            'Max = 220 − 30 = 190. Reserve = 190 − 60.',
            'Reserve = 130. 60% of 130 is 78. Add the resting rate.',
          ],
          solution: 'Max = 220 − 30 = 190. Reserve = 190 − 60 = 130. 0.60 × 130 = 78. Target = 60 + 78 = 138 bpm.',
          after: '138 beats a minute. A moderate effort for most people that age.',
        },
      },
      {
        solve: {
          title: 'Add up a week’s load',
          prompt: 'In a week a runner logs three sessions: 40 minutes at RPE 4, 30 minutes at RPE 7 and 60 minutes at RPE 3. Use `load = minutes × RPE`. What is the week’s total load?',
          answer: 550,
          tolerance: 0,
          hints: [
            'Work out each session on its own: 40 × 4, 30 × 7 and 60 × 3.',
            '160 + 210 + 180. Add them up.',
          ],
          solution: '40 × 4 = 160. 30 × 7 = 210. 60 × 3 = 180. Total = 160 + 210 + 180 = 550 units of load.',
          after: '550 units. Now you can compare it with next week’s number.',
        },
      },
      {
        check: {
          ask: 'On a hot, humid afternoon a runner’s heart rate at her usual easy pace is 15 beats higher than normal. What is the best move?',
          replies: ['Slow down and use effort, since heat raises heart rate', 'Speed up to get the heart rate back to normal', 'Stop training for the season', 'Decide her fitness has dropped'],
          right: 0,
          why: 'Heat pushes heart rate up without meaning she is less fit. Pace by effort that day, and compare heart rates on days with similar weather.',
        },
      },
      {
        check: {
          ask: 'Which is the best use of a formula for maximum heart rate?',
          replies: ['An exact limit that must never be passed', 'A starting guide, adjusted by how the effort feels', 'A test of fitness', 'A way to diagnose a heart problem'],
          right: 1,
          why: 'The formulas describe a crowd’s average and can miss one person by 10 beats or more. Use them to begin, and let the talk test and RPE correct them.',
        },
      },
      {
        note: {
          prompt: 'Work out your own heart rate reserve target for an easy session, with the numbers you used and the one thing that might make them wrong.',
          example: 'Age 20, rest 62: max 200, reserve 138. 50% = 62 + 69 = 131. It may be off if my true max is far from 200.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Maximum heart rate formulas are crowd averages and can miss a person by 10 beats or more.',
      'Heart rate reserve method: target = resting HR + % × (max − resting HR).',
      'Heat, dehydration, caffeine and poor sleep raise heart rate, and some medicines lower it. Use the talk test and RPE alongside it.',
      'Session load = minutes × session RPE. Add up a week to compare it with another.',
    ],
    words: [
      { term: 'heart rate reserve', means: 'the gap between maximum and resting heart rate' },
      { term: 'Karvonen method', means: 'setting a target heart rate as resting HR plus a percent of the reserve' },
      { term: 'RPE', means: 'rating of perceived exertion: a number for how hard an effort feels' },
      { term: 'talk test', means: 'judging effort by how well a person can speak while exercising' },
      { term: 'session load', means: 'minutes of a session multiplied by its effort rating' },
      { term: 'beta blocker', means: 'a medicine that slows the heart and lowers its heart rate during exercise' },
    ],
    homework: {
      deed: 'Find your resting heart rate and set one zone',
      how: '1) For three mornings, on waking and before getting up, count your pulse for 60 seconds. 2) Average the three numbers. 3) Estimate your max with 208 − 0.7 × age. 4) Work out the heart rate for 60% of your reserve. 5) If you are healthy and cleared for exercise, do a 20-minute walk at that rate and note the talk test and an RPE. Write all the numbers down.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin201-7',
    title: 'Reading test data: threshold, VO₂max, recovery',
    minutes: 13,
    goals: [
      'Find a lactate threshold on a sheet of stage data',
      'Compare athletes with relative VO₂max, and estimate it from a field test',
      'Tell a real change from ordinary test-to-test noise',
    ],
    steps: [
      {
        say: 'A test is only as good as the person reading it. Today: a lactate sheet, a VO₂max, a field test, and the noise that comes with them.',
        board: {
          title: 'KIN 201 · Lesson 7: Reading test data',
          lines: [
            'Finding a threshold on a lactate sheet',
            'Absolute against relative VO₂max',
            'A field test: the Cooper 12-minute run',
            'Real change against noise',
          ],
        },
      },
      {
        say: 'In a graded test, stages get harder every few minutes, and a drop of blood is tested for lactate after each. The sheet lists speed and lactate.',
        board: {
          title: 'Reading a lactate sheet',
          lines: [
            'Early stages: lactate near rest, about 1 mmol/L',
            'Then it turns up. The turn is the threshold',
            'A fixed 4 mmol/L line is also used by some labs',
            'A later turn = a faster pace held in comfort',
          ],
        },
      },
      { say: 'Labs draw the line differently, so never compare one lab’s threshold with another’s. Compare an athlete with her own earlier test.' },
      { say: 'Lactate readings also depend on diet, stage length and how fresh the athlete is, so a good sheet records those too.' },
      { say: 'Now VO₂max. A big athlete uses more oxygen in total than a small one. To compare bodies fairly, divide by body weight.' },
      {
        say: 'Absolute VO₂max is in liters a minute. Relative VO₂max is in milliliters per kilogram a minute. Multiply by 1,000 to change liters to milliliters.',
        board: {
          title: 'Absolute and relative VO₂max',
          lines: [
            'Absolute: L/min (the whole body)',
            'Relative: mL/kg/min = (L/min × 1,000) ÷ body kg',
            'Example: 4.2 L/min at 70 kg = 60 mL/kg/min',
            'Running is weight-bearing, so relative matters most',
          ],
        },
      },
      {
        check: {
          ask: 'Athlete A has a VO₂max of 4.0 L/min at 80 kg. Athlete B has 3.3 L/min at 60 kg. Who has the higher relative VO₂max?',
          replies: ['Athlete A, 50 mL/kg/min', 'Athlete B, 55 mL/kg/min', 'They are equal', 'It cannot be told without a lactate test'],
          right: 1,
          why: 'A: 4,000 ÷ 80 = 50. B: 3,300 ÷ 60 = 55. A has more total oxygen use, but B has more per kilogram, which matters for running.',
        },
      },
      { say: 'Most people have no lab nearby, so a field test gives an estimate. The best known is the Cooper test: cover as much ground as you can in 12 minutes.' },
      {
        say: 'The estimate comes from the distance. It assumes a best effort on level ground, so it is a rough guide and best used to compare you with you.',
        board: {
          title: 'The Cooper 12-minute test',
          lines: [
            'Flat track or road, same course each time',
            'VO₂max ≈ (distance in meters − 504.9) ÷ 44.73',
            'Example: 2,400 m gives about 42.4 mL/kg/min',
            'It is an estimate, not a measurement',
          ],
        },
      },
      { say: 'Every test has noise. Sleep, food, weather, motivation and even the time of day shift results. A few percent from day to day is ordinary.' },
      { say: 'Record the conditions with every test: date, time, weather, last meal and the last two days of training. Those notes make the next test comparable.' },
      { say: 'So a small difference between two tests may mean nothing. Ask whether a change is bigger than the noise before you celebrate or panic.' },
      { say: 'Practice the reading at the demonstration table. Two athletes, two lactate sheets. Look for the turn.' },
      {
        lab: {
          title: 'Two lactate sheets',
          at: 0,
          intro: 'Come to the demonstration table. These are two athletes’ test sheets. Each has four stages, and lactate in mmol/L after each.',
          steps: [
            {
              do: 'Read athlete A’s sheet',
              see: 'At 10, 12, 14 and 16 km/h, lactate is 1.2, 1.3, 2.1 and 4.8. The curve bends upward at 14 km/h.',
            },
            {
              do: 'Read athlete B’s sheet',
              see: 'At 10, 12, 14 and 16 km/h, lactate is 1.1, 1.2, 1.3 and 2.6. The curve stays flat until 14 and bends at 16 km/h.',
            },
            {
              do: 'Compare the two thresholds',
              ask: 'Whose lactate threshold is at the faster speed?',
              replies: ['Athlete A', 'Athlete B', 'They are the same'],
              right: 1,
              why: 'B stays flat until 14 km/h and turns up at 16. A turns up at 14. A later turn means the athlete can hold a faster pace before lactate piles up.',
            },
            {
              do: 'Read a retest',
              ask: 'After eight weeks of training, B’s lactate at 14 km/h is 1.2 instead of 1.3. What does this tell you?',
              replies: ['Training clearly failed', 'A big change in fitness', 'Almost nothing, since 0.1 is within normal test noise'],
              right: 2,
              why: 'A change of 0.1 mmol/L is too small to trust. Look for a shift of the whole curve, such as a threshold moving up a whole stage, not one point.',
            },
          ],
          record: 'In your own words: how do you find a threshold on a lactate sheet, and what would make you trust a change?',
          after: 'Find the turn, compare it with her own past tests, and look for a change bigger than the noise.',
        },
      },
      {
        solve: {
          title: 'Absolute to relative',
          prompt: 'A cyclist reaches 3.6 L/min of oxygen use at her max. She weighs 72 kg. Use `relative = (L/min × 1,000) ÷ kg`. What is her VO₂max in mL/kg/min?',
          answer: 50,
          tolerance: 0.5,
          unit: 'mL/kg/min',
          hints: [
            'First change liters into milliliters: 3.6 L = 3,600 mL.',
            'Now divide 3,600 by 72.',
          ],
          solution: '3.6 L/min = 3,600 mL/min. 3,600 ÷ 72 = 50 mL/kg/min.',
          after: 'Fifty. A solid number for a recreational athlete.',
        },
      },
      {
        solve: {
          title: 'A Cooper test estimate',
          prompt: 'On the Cooper test a runner covers 2,400 meters in 12 minutes. Use `VO₂max ≈ (distance − 504.9) ÷ 44.73`. What is her estimated VO₂max?',
          answer: 42.4,
          tolerance: 0.5,
          unit: 'mL/kg/min',
          hints: [
            'Subtract first: 2,400 − 504.9.',
            'That gives 1,895.1. Divide by 44.73.',
          ],
          solution: '2,400 − 504.9 = 1,895.1. 1,895.1 ÷ 44.73 = 42.37, so about 42.4 mL/kg/min.',
          after: 'About 42. An estimate, so call it 42 give or take a few.',
        },
      },
      {
        check: {
          ask: 'A runner’s Cooper test improves from 2,400 m to 2,430 m after a month. What should she conclude?',
          replies: ['Her VO₂max has surely jumped by 10%', 'The change is small, near test noise, so look at the trend over more tests', 'The test is broken', 'Her training has no effect on endurance'],
          right: 1,
          why: 'About 1% in the distance is within ordinary day-to-day variation. One more test, and the direction of several results, says much more than one pair.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you compare a person with her own earlier test and not with another lab’s numbers?',
          look: ['lab', 'method', 'same', 'compare', 'noise'],
          model: 'Labs differ in method, equipment and where they draw the line, so their numbers do not match. A person tested the same way each time gives a fair comparison. Then a change bigger than the noise is likely real.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A lactate threshold is the turn in the curve. A later turn means a faster pace held in comfort.',
      'Relative VO₂max = (L/min × 1,000) ÷ body kg. It is the fair way to compare people of different sizes.',
      'The Cooper 12-minute test estimates VO₂max as (distance in m − 504.9) ÷ 44.73. It is a guide.',
      'Tests have noise of a few percent. Compare with yourself, the same way, and trust trends.',
    ],
    words: [
      { term: 'lactate threshold', means: 'the effort where blood lactate starts to climb faster than the body clears it' },
      { term: 'absolute VO₂max', means: 'maximal oxygen use for the whole body, in liters per minute' },
      { term: 'relative VO₂max', means: 'maximal oxygen use per kilogram of body weight, in mL/kg/min' },
      { term: 'field test', means: 'a fitness test done outside a lab, such as a timed run' },
      { term: 'test noise', means: 'the ordinary variation between two tests of the same person' },
    ],
    homework: {
      deed: 'Run a Cooper-style 12-minute test on yourself',
      how: '1) Only if you are healthy and active. If you have any health concern, skip this and ask a clinician first. 2) Pick a flat route you can measure, such as a track. 3) Warm up for five minutes. 4) Walk or jog as far as you can in 12 minutes at a hard but steady pace you could hold the whole way, and stop at once for chest pain, dizziness or sharp pain. 5) Measure the distance in meters and work out the estimate. 6) Write down the weather, the time and how you felt, so you can repeat it later.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin201-8',
    title: 'Load, recovery and left-right balance',
    minutes: 12,
    goals: [
      'Spot the mistakes in a training plan that raises load too fast',
      'Work out a weekly progression and a left-right difference',
      'Read a jump test from the force plates',
    ],
    steps: [
      {
        say: 'Most training injuries do not come from one bad workout. They come from a plan that asks for too much, too soon. Today we practice catching that.',
        board: {
          title: 'KIN 201 · Lesson 8: Load, recovery and balance',
          lines: [
            'Raising load without breaking the body',
            'Recovery: what to watch for',
            'Force plates: jump height and left-right balance',
            'Reading numbers as a screen, not a diagnosis',
          ],
        },
      },
      {
        say: 'Progression is overload in practice. A common rule of thumb is to raise weekly volume by no more than about 10 percent. A guide, not a law.',
        board: {
          title: 'Progression',
          lines: [
            'Raise load in small steps, not jumps',
            'A common guide: about +10% a week or less',
            'Newer or returning people: smaller steps',
            'Every third or fourth week: ease off (a lighter week)',
          ],
        },
      },
      { say: 'Why a lighter week? Muscle and heart adapt fast, but tendons, bones and joints adapt more slowly. An easy week lets them catch up.' },
      { say: 'When in doubt, take the smaller step. A week that is too easy costs a little progress. A week that is too hard can cost a month.' },
      { say: 'Sleep is the other half of recovery. Most adults do better with seven or more hours, and hard training on short sleep feels worse and recovers slower.' },
      { say: 'Here is a plan with mistakes. Week one: 20 minutes, three days. Week two: 40 minutes, six days, all hard. Look for what is wrong before I say.' },
      {
        check: {
          ask: 'What is the main mistake in a plan that doubles the time and goes from three days to six hard days in one week?',
          replies: ['The load rises far faster than the body can adapt', 'There is too much rest', 'The runner is not warming up', 'The plan is too easy'],
          right: 0,
          why: 'The week jumps from about 60 minutes to 240. Overuse injuries and illness rise when load climbs this fast, and with no easy days there is no recovery.',
        },
      },
      {
        say: 'Recovery is part of the plan, and your body signals when it is short. No sign is a diagnosis, but a cluster is a reason to back off.',
        board: {
          title: 'Signs you may need more recovery',
          lines: [
            'Resting heart rate up several beats for days',
            'Poor sleep, low mood, low motivation',
            'Heavy legs, and paces that feel harder than usual',
            'Soreness that lingers beyond three days',
            'Chest pain, fainting or sharp pain: stop and see a clinician',
          ],
        },
      },
      { say: 'Food matters too. Heavy training on too little food slows recovery. If that sounds like you or a client, see a registered dietitian.' },
      { say: 'Now balance. Most people push harder with one leg. A force plate shows how much, and a big gap is worth a look. It is a screen, not a verdict.' },
      {
        say: 'The usual number is the difference between the legs, as a percent of the stronger one. Many coaches look more closely above about 10 percent.',
        board: {
          title: 'Left-right difference',
          lines: [
            'Difference % = (stronger − weaker) ÷ stronger × 100',
            'Example: 1,200 N and 1,080 N: 120 ÷ 1,200 = 10%',
            'Above about 10%: worth a look, not a diagnosis',
            'Compare with the person’s own earlier tests',
          ],
        },
      },
      { say: 'Jump height is another number from the plate. The time in the air gives it: jump height equals gravity times flight time squared, divided by eight.' },
      { say: 'The flight-time method assumes you land as you left. Bending the knees on landing stretches the time in the air and inflates the height.' },
      {
        lab: {
          title: 'Kofi on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi will do a one-legged hop on each plate, and I will read the peak force each leg pushed with.',
          steps: [
            {
              do: 'Test the left leg',
              see: 'Kofi hops on the left plate. Peak force: 1,050 newtons.',
            },
            {
              do: 'Test the right leg',
              see: 'He hops on the right plate. Peak force: 1,200 newtons.',
            },
            {
              do: 'Work out the gap',
              ask: 'What is the left-right difference, as a percent of the stronger leg?',
              replies: ['12.5%', '14.3%', '1.5%'],
              right: 0,
              why: 'The gap is 1,200 − 1,050 = 150 newtons. Divide by the stronger leg, 1,200, to get 0.125, which is 12.5%. Using the weaker leg gives 14.3%, a common slip.',
            },
            {
              do: 'Decide what it means',
              ask: 'A coach sees 12.5%. What is the best next step?',
              replies: ['Say he has an injury and tell him to rest', 'Do nothing, because forces always match', 'Note it, ask about past injuries, retest, and send him to a clinician if it matters'],
              right: 2,
              why: 'A single reading is a screen. A coach asks about history, repeats the test, and refers a person to a clinician when needed. Coaches do not diagnose.',
            },
          ],
          record: 'In your own words: how do you work out a left-right difference, and why is it a screen and not a diagnosis?',
          after: 'The number starts a conversation. It does not finish one.',
        },
      },
      {
        solve: {
          title: 'Jump height from flight time',
          prompt: 'On a force plate an athlete is in the air for 0.50 seconds. Use `height = 9.81 × time² ÷ 8`, with time in seconds and the answer in meters. How high did she jump, in centimeters?',
          answer: 30.7,
          tolerance: 0.5,
          unit: 'cm',
          hints: [
            'Square the time: 0.50 × 0.50 = 0.25.',
            '9.81 × 0.25 = 2.4525. Divide by 8, then multiply by 100 for centimeters.',
          ],
          solution: '0.50² = 0.25. 9.81 × 0.25 = 2.4525. ÷ 8 = 0.3066 m, which is about 30.7 cm.',
          after: 'About 31 centimeters. A typical result for a fit adult.',
        },
      },
      {
        solve: {
          title: 'A week-by-week plan',
          prompt: 'A runner covers 30 km this week. She wants to raise her weekly distance by 10%. Then the following week she raises it by 10% again. How many kilometers is her plan for the week after next?',
          answer: 36.3,
          tolerance: 0.2,
          unit: 'km',
          hints: [
            'Next week: 30 × 1.10 = 33 km.',
            'The week after: take 33 and raise it by 10% again.',
          ],
          solution: 'Week 2: 30 × 1.10 = 33 km. Week 3: 33 × 1.10 = 36.3 km. Raising by 10% twice is 21%, not 20%, because each step builds on the last.',
          after: 'Thirty-six point three. A slow climb adds up, which is the point.',
        },
      },
      {
        check: {
          ask: 'A runner’s resting heart rate is 8 beats higher than usual for four days. She also sleeps badly and her easy pace feels hard. What fits best?',
          replies: ['She is certainly ill and must see a doctor today', 'She may need an easier few days and more recovery', 'She should train harder to adapt', 'Her heart rate is meaningless'],
          right: 1,
          why: 'A cluster of signs, raised resting heart rate, poor sleep and heavy effort, suggests she needs recovery. If she has chest pain or other severe symptoms, that is different: stop and see a clinician.',
        },
      },
      {
        note: {
          prompt: 'Look at your own last two weeks of exercise. Write the load for each week, the percent change, and whether you would change next week.',
          example: 'Week 1: 90 minutes. Week 2: 120 minutes. That is +33%, too fast. Next week: 100 minutes, and one easy day.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Raise load in small steps: a common guide is about 10% a week or less, with an easier week every third or fourth week.',
      'Signs of too little recovery: higher resting heart rate, poor sleep, low mood, heavy legs. Chest pain or fainting: stop and see a clinician.',
      'Left-right difference % = (stronger − weaker) ÷ stronger × 100. Above about 10% is worth a look, not a diagnosis.',
      'Jump height = 9.81 × flight time² ÷ 8. Raising 10% twice is 21%, since each step builds on the last.',
    ],
    words: [
      { term: 'progression', means: 'raising training load gradually' },
      { term: 'overuse injury', means: 'an injury from repeated stress that builds up faster than the body can adapt' },
      { term: 'recovery', means: 'the rest, sleep and easy days that let the body adapt to training' },
      { term: 'force plate', means: 'a floor plate that measures how hard and in which direction a person pushes' },
      { term: 'asymmetry', means: 'a difference between the left and right sides' },
      { term: 'flight time', means: 'how long an athlete is in the air during a jump' },
    ],
    homework: {
      deed: 'Audit a week of training and fix one mistake',
      how: '1) Write down the last two weeks of your own exercise: days, minutes and how hard (RPE 0 to 10). 2) Add up the minutes and the load (minutes × RPE) for each week. 3) Work out the percent change. 4) Mark any week with no easy day. 5) Write one change you would make to next week, such as an easy day or a smaller step. If you do not exercise yet, plan a gentle first two weeks with the same fields.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin201-9',
    title: 'Case: a new client’s first visit',
    minutes: 13,
    goals: [
      'Screen a new client with the PAR-Q+ and know when to pause and refer',
      'Take and record resting heart rate and blood pressure the standard way',
      'Stay inside your scope of practice and write a clear note to a client',
    ],
    steps: [
      {
        say: 'Unit three is the job. Each lesson follows a real case, uses the real forms, and ends with something you hand to a person. Start with a first visit.',
        board: {
          title: 'KIN 201 · Lesson 9: A new client’s first visit',
          lines: [
            'The case: Marcus, 45, wants to start running',
            'Screening before any testing',
            'Resting numbers, taken the standard way',
            'Scope of practice, privacy and referral',
          ],
        },
      },
      { say: 'Meet Marcus. He is 45, sits at a desk all day, and wants to run a 5K. He books a first gym session. Before he runs, someone must ask good questions.' },
      {
        say: 'The first tool is a form. The PAR-Q+ is a free, standard health questionnaire used by trainers and clinics around the world.',
        board: {
          title: 'Step 1: Screen',
          lines: [
            'PAR-Q+: a free questionnaire about heart, chest pain, dizziness',
            'It also asks about bones, joints and medical conditions',
            'All answers “no”: start light and build gradually',
            'Any “yes”: follow-up questions, maybe a clinician first',
            'Informed consent is signed before any testing',
          ],
        },
      },
      { say: 'Its purpose is not to scare anyone. Most people answer no to every question and can start light activity right away.' },
      { say: 'A yes is not a ban. It opens a short set of follow-up questions, and the outcome may be to check with a doctor or other qualified professional first.' },
      { say: 'Informed consent means the client knows what a test involves, what could go wrong, and that he may stop at any time. He signs before the first test.' },
      {
        check: {
          ask: 'A new client answers yes to “chest pain when you do physical activity” on the PAR-Q+. What should the trainer do?',
          replies: ['Start with a hard fitness test to see', 'Pause testing and ask him to see a health care provider first', 'Give him a heart-healthy meal plan', 'Tell him he has heart disease'],
          right: 1,
          why: 'A yes to chest pain during activity calls for a medical check before testing or training. The trainer does not guess at causes, and does not diagnose.',
        },
      },
      {
        say: 'Step two is the resting numbers. These are the baseline everything else is compared with, so take them the same careful way every time.',
        board: {
          title: 'Step 2: Resting numbers',
          lines: [
            'Sit quietly for five minutes first, feet flat, back supported',
            'Pulse: count at the wrist for 30–60 seconds',
            'Blood pressure: cuff at heart level, arm supported',
            'Two readings, a minute or two apart',
            'Write the date, time and both numbers down',
          ],
        },
      },
      { say: 'An adult’s resting heart rate is typically 60 to 100 beats a minute, and fit people are often lower. One number means little. The trend means a lot.' },
      { say: 'A normal adult blood pressure is under 120 over 80. In the U.S., readings of 130 over 80 or higher on repeated visits count as high blood pressure.' },
      { say: 'Only a clinician diagnoses high blood pressure. A trainer measures, records and refers.' },
      { say: 'Readings near 180 over 120, or any reading with chest pain or confusion, need medical help the same day.' },
      {
        say: 'That brings us to scope of practice: what your job is, and what it is not. Exercise professionals test and coach. Clinicians diagnose and treat.',
        board: {
          title: 'Step 3: Scope and privacy',
          lines: [
            'Test, coach and teach: that is your work',
            'Never name a condition or change a medicine',
            'Refer with a plain, kind note when it is outside you',
            'A client’s health details are private',
            'Share them only with his consent, and store them safely',
          ],
        },
      },
      { say: 'Privacy is part of the job. Marcus’s numbers and conditions belong to Marcus. You share them with his doctor only if he agrees.' },
      { say: 'Let me show you what a filled-in intake sheet looks like at the demonstration table. It is Marcus’s.' },
      {
        lab: {
          title: 'Marcus’s intake sheet',
          at: 0,
          intro: 'Come to the demonstration table. The sheet has his PAR-Q+ answers and the numbers taken at the front desk.',
          steps: [
            {
              do: 'Read the PAR-Q+ answers',
              see: 'No to chest pain, dizziness and bone problems. Yes to “has a doctor said you have high blood pressure.” He takes a daily medicine for it.',
            },
            {
              do: 'Decide the next step',
              ask: 'Marcus answered yes to the blood pressure question. What does the trainer do?',
              replies: ['Begin hard training right away', 'Complete the follow-up questions and get a clinician’s clearance as the form directs', 'Tell him to stop his medicine'],
              right: 1,
              why: 'A yes opens the follow-up questions, and the form may advise clearance first. A trainer never changes a medicine. That is for his doctor.',
            },
            {
              do: 'Read the resting numbers',
              see: 'After five quiet minutes, seated: pulse 78. Blood pressure 138/86, then 134/84 two minutes later.',
            },
            {
              do: 'Write the note',
              ask: 'Which line belongs on the sheet?',
              replies: ['“Marcus has hypertension.”', '“Seated resting pulse 78, BP 138/86 and 134/84; takes BP medicine; clearance requested.”', '“Marcus is unfit.”'],
              right: 1,
              why: 'Record what you measured, with conditions, and what the client told you. A diagnosis or a judgment of the person does not belong on a trainer’s sheet.',
            },
          ],
          record: 'In your own words: what did you measure, what did you leave to a clinician, and why?',
          after: 'Measure carefully, record plainly, refer when it is not yours. That sheet is a professional’s sheet.',
        },
      },
      {
        check: {
          ask: 'Marcus rushes in from the parking lot and his pulse reads 96. What should you do before recording a resting rate?',
          replies: ['Record 96 as his resting rate and move on', 'Tell him his heart is unhealthy', 'Have him sit quietly for five minutes, then measure again', 'Skip the pulse'],
          right: 2,
          why: 'Rushing raises heart rate. A resting number must come after five quiet minutes, or it is not a resting number and the baseline is wrong.',
        },
      },
      {
        code: {
          title: 'A note to a client who needs clearance',
          kind: 'write',
          prompt: 'Sam booked a first session. On the PAR-Q+ he answered yes to chest pain during activity. Write a short, kind email to Sam, 3 to 8 sentences. Say you cannot start testing yet, ask him to see a doctor or other health care provider, and say you will be glad to begin once he has their clearance. Do not say what might be wrong with him.',
          starter: 'Sam, you answered yes to chest pain, so we can’t do anything.',
          tests: [
            { name: 'Between 45 and 140 words', words: [45, 140] },
            { name: '3 to 8 sentences', sentences: [3, 8] },
            { name: 'Uses his name', uses: '\\bSam\\b' },
            { name: 'Asks him to see a doctor or other health care provider', uses: '\\b(doctor|physician|health care provider|healthcare provider|clinician|nurse practitioner)\\b', flags: 'i' },
            { name: 'Says you will start once he is cleared', uses: '\\b(clearance|cleared|okay to|all clear|go-ahead|go ahead)\\b', flags: 'i' },
            { name: 'Does not guess what he has', lacks: '\\b(you have|you probably have|sounds like you have)\\b[^.]{0,30}(heart|angina|disease|condition|problem)', flags: 'i' },
          ],
          hints: [
            'Open with his name and thank him for filling out the form carefully.',
            'Say plainly that you cannot start testing yet, and why: the form answer needs a medical check first.',
            'Close warmly: once a doctor or health care provider clears him, you will be glad to begin at an easy pace.',
          ],
          solution: 'Hi Sam, thank you for filling out the health form so carefully. You answered yes to chest pain during activity, and that means I cannot start any testing or training with you yet. Please see a doctor or other health care provider and show them what you wrote on the form. Once you have their clearance, I will be glad to start with you at an easy pace. If you ever feel chest pain, stop and call for help. Take care, Maya',
          review: 'Is it kind and clear? Does it name the next step, a health care provider, without guessing at a cause? Does it keep the door open once he is cleared?',
          after: 'Clear, kind and inside your scope. That is exactly what a client needs to hear.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between screening a client and diagnosing him?',
          look: ['screen', 'refer', 'diagnose', 'clinician', 'scope'],
          model: 'Screening means asking questions and taking measurements to decide whether it is safe to begin and when to refer. Diagnosing means naming a medical condition, and that belongs to a clinician. A trainer screens and refers, and never diagnoses.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The PAR-Q+ is the standard free screen. All “no” means start light and build up. Any “yes” leads to follow-up questions, perhaps a clinician first.',
      'Take resting numbers the standard way: five quiet minutes, seated, two readings, with the date and time written down.',
      'Trainers measure, record and refer. They never diagnose, and they never change a medicine.',
      'A client’s health details are private. Share them only with his consent, and put referrals in a plain, kind note.',
    ],
    words: [
      { term: 'PAR-Q+', means: 'a free health questionnaire used to screen people before they start exercising' },
      { term: 'informed consent', means: 'a client’s signed agreement, given after he understands what a test involves and its risks' },
      { term: 'scope of practice', means: 'the work a professional is trained and allowed to do' },
      { term: 'referral', means: 'sending a person to a qualified clinician for something outside your scope' },
      { term: 'clearance', means: 'a clinician’s agreement that a person may start exercising' },
      { term: 'intake sheet', means: 'the form where a new client’s answers and first measurements are recorded' },
    ],
    homework: {
      deed: 'Fill out the PAR-Q+ for yourself and take your resting numbers',
      how: '1) Find the PAR-Q+ online and fill it out for yourself. 2) If any answer in the first set is yes, do not start new hard exercise: ask a health care provider and write down what they say. 3) Sit quietly for five minutes, then count your pulse for 60 seconds, twice. 4) If you have a home blood pressure cuff, take two readings a minute apart. 5) Write all of it on one page with the date, time and conditions, as an intake sheet.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin201-10',
    title: 'Case: test day for a 10K runner',
    minutes: 13,
    goals: [
      'Run a graded test safely: calibration, briefing, stopping rules and emergency plan',
      'Set up the data in a spreadsheet and find the key numbers',
      'Turn the data into zones and a one-page report in plain words',
    ],
    steps: [
      {
        say: 'Today’s case is a test day. The athlete is Lena, a 10K runner who wants to know her real training zones.',
        board: {
          title: 'KIN 201 · Lesson 10: Test day',
          lines: [
            'The case: Lena, a 10K runner, books a graded test',
            'Before: calibrate, brief, screen',
            'During: stages, safety, stopping rules',
            'After: spreadsheet, zones, one-page report',
          ],
        },
      },
      {
        say: 'Good tests are won before the athlete steps on. The machine, the room and the person all need checking first.',
        board: {
          title: 'Before the test',
          lines: [
            'Calibrate the cart on the day: known gas and a 3-liter syringe',
            'Log room temperature and humidity',
            'Athlete: rested, fed normally, hydrated, her usual shoes',
            'Screen again: PAR-Q+ done, any illness today?',
            'Know the emergency plan and where the AED is',
          ],
        },
      },
      { say: 'An AED is an automated defibrillator. Testing staff should be trained in CPR and AED use, and know the emergency plan before the test starts.' },
      { say: 'Lena gets a briefing: what the stages are, how the mask feels, how to signal that she wants to stop, and that she may stop at any time for any reason.' },
      {
        check: {
          ask: 'Why is the gas analyzer calibrated on the day of the test, not just once a year?',
          replies: ['It is a legal formality only', 'Readings drift, and a drifted cart gives wrong oxygen numbers', 'Calibration makes the athlete run faster', 'It is only needed for new athletes'],
          right: 1,
          why: 'Analyzers and flow sensors drift with temperature, humidity and use. Checking against known gas and a syringe on the day catches it before bad data are collected.',
        },
      },
      {
        say: 'During the test, one person runs the machine and one watches the athlete. The athlete can always stop. Staff can stop too, and must.',
        board: {
          title: 'Stopping rules',
          lines: [
            'The athlete may stop at any time',
            'Staff stop the test for chest pain, dizziness, pallor',
            'Also for unsteadiness, confusion or unusual breathlessness',
            'Also if the equipment fails',
            'Stop the belt safely, then cool down and watch the athlete',
          ],
        },
      },
      { say: 'After a hard test the athlete keeps walking for a few minutes. Standing still at once can make blood pool in the legs and leave her light-headed.' },
      { say: 'Now Lena’s test, at the running frame. Pay attention to the order: calibrate, brief, stages, safety, cool-down.' },
      {
        lab: {
          title: 'Lena’s graded test',
          at: 1,
          intro: 'Come to the running frame. Lena runs four stages of three minutes. I will read the cart, the heart rate strap and the lactate at each stage.',
          steps: [
            {
              do: 'Calibrate the cart',
              see: 'The analyzer is checked with known gas and a 3-liter syringe. It reads within tolerance. Only then does Lena step on.',
            },
            {
              do: 'Run stages 1 and 2',
              see: '10 km/h: HR 140, lactate 1.2, RPE 3. 12 km/h: HR 156, lactate 1.3, RPE 5, oxygen use 44 mL/kg/min.',
            },
            {
              do: 'Run stages 3 and 4',
              see: '14 km/h: HR 170, lactate 2.4, RPE 7. 16 km/h: HR 184, lactate 4.6, RPE 9. She stops after 90 seconds, hands on her knees.',
            },
            {
              do: 'Care for the athlete',
              ask: 'Lena stops and bends over, breathing hard. What does the assistant do?',
              replies: ['Leaves her to stand still', 'Walks her through a slow cool-down and watches her color', 'Starts another stage'],
              right: 1,
              why: 'A slow walk keeps blood returning to the heart, and watching her color and responses is part of the safety job.',
            },
            {
              do: 'Find the turn in lactate',
              ask: 'Lactate was 1.2, 1.3, 2.4 and 4.6. At which speed is the first clear rise?',
              replies: ['10 km/h', '14 km/h', '16 km/h'],
              right: 1,
              why: 'The curve was flat through 12 km/h and first clearly rose at 14 km/h, so Lena’s threshold is around there. Her heart rate at that stage, 170, is her threshold heart rate.',
            },
          ],
          record: 'In your own words: list what you checked before Lena ran, and what you watched for while she ran.',
          after: 'Equipment, athlete, emergency plan, stopping rules. Then the numbers mean something.',
        },
      },
      {
        say: 'After the test comes the spreadsheet. Excel or Google Sheets is the real tool of the trade, and the layout is simple: one row per stage.',
        board: {
          title: 'After: the spreadsheet',
          lines: [
            'Columns: speed, HR, VO₂, RER, lactate, RPE',
            'One row per stage; units in the header',
            'Chart HR and lactate against speed',
            'Mark the threshold and the maximum',
            'Running economy = VO₂ (mL/kg/min) ÷ speed (km/min)',
          ],
        },
      },
      { say: 'Running economy is the oxygen it costs to run a kilometer. Two runners at the same speed can differ, and the one using less oxygen is more economical.' },
      {
        solve: {
          title: 'Lena’s running economy',
          prompt: 'At 12 km/h, which is 0.2 km per minute, Lena uses 44 mL/kg/min of oxygen. Use `economy = VO₂ ÷ speed in km per minute`. What is her cost in mL of oxygen per kg per km?',
          answer: 220,
          tolerance: 2,
          unit: 'mL/kg/km',
          hints: [
            'The speed is 0.2 km per minute. The oxygen use is per minute.',
            'Divide 44 by 0.2. Dividing by a fifth is the same as multiplying by 5.',
          ],
          solution: 'Economy = 44 mL/kg/min ÷ 0.2 km/min = 220 mL of oxygen per kg per km. A lower number at the same speed means a runner who is more economical.',
          after: '220. Retest later: a drop at the same speed is real progress.',
        },
      },
      {
        say: 'Zones come next. Many coaches set them as percentages of threshold heart rate.' },
      { say: 'One common system puts the top of the easy zone at about 89 percent of it. Systems differ, so check your coach’s.',
        board: {
          title: 'Zones from threshold HR',
          lines: [
            'Threshold HR = HR at the lactate turn (Lena: 170)',
            'One common system: Zone 1 under 85% of it',
            'Zone 2: 85–89%. Zone 3: 90–94%. Zone 4: 95–99%',
            'Systems differ: say which one you used in the report',
          ],
        },
      },
      {
        solve: {
          title: 'The top of Lena’s easy zone',
          prompt: 'Lena’s threshold heart rate is 170 bpm. Using a system where Zone 2 tops out at 89% of threshold heart rate, what is the top of her Zone 2? Round to a whole beat.',
          answer: 151,
          tolerance: 1,
          unit: 'bpm',
          hints: [
            '89% means 0.89 times 170.',
            '0.89 × 170 = 151.3. Round to a whole beat.',
          ],
          solution: '0.89 × 170 = 151.3, which rounds to 151 bpm. Her easy running should sit at or below about 151.',
          after: '151. Easy days stay under that number.',
        },
      },
      {
        say: 'The last step is the one the athlete sees: a one-page report. Three numbers, her zones, one next step, in plain words.',
        board: {
          title: 'The one-page report',
          lines: [
            'Plain words, no jargon without a gloss',
            'Three numbers: threshold pace and HR, VO₂max, max HR',
            'Her zones, as heart rate and pace',
            'One next step, and when to retest',
          ],
        },
      },
      {
        check: {
          ask: 'During a test, Lena says she feels dizzy and unsteady at stage 3. What should the tester do?',
          replies: ['Tell her to push through', 'Raise the speed to finish sooner', 'Note it and carry on to the end', 'Safely stop the test and look after her'],
          right: 3,
          why: 'Dizziness and unsteadiness are stopping signs. The test is not worth the risk. Stop the belt safely, have her sit or walk slowly, and keep watching her.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences you would send Lena after the test: what we measured, what it means for her, and one thing to do.',
          example: 'We found your threshold at 14 km/h with a heart rate of 170. That means easy runs belong under about 151. This month, do two runs a week below that number.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Test day starts before the athlete steps on: calibrate on the day, log the room, brief her, screen her, and know the emergency plan.',
      'The athlete may stop at any time. Staff stop for chest pain, dizziness, pallor, unsteadiness, confusion or equipment failure.',
      'In the spreadsheet, one row per stage, then chart and mark the threshold and maximum. Economy = VO₂ (mL/kg/min) ÷ speed (km/min).',
      'Zones as percentages of threshold heart rate depend on the system. The report is one page, plain words, three numbers and one next step.',
    ],
    words: [
      { term: 'graded test', means: 'a test where the work gets harder in stages until the athlete stops' },
      { term: 'calibration', means: 'checking an instrument against a known standard so its readings can be trusted' },
      { term: 'AED', means: 'automated external defibrillator, a device that can restart a heart in cardiac arrest' },
      { term: 'running economy', means: 'the oxygen it costs to run a given distance' },
      { term: 'threshold heart rate', means: 'the heart rate at the lactate turn, used to set training zones' },
      { term: 'cool-down', means: 'easy movement after hard work that lets heart rate and blood flow settle' },
    ],
    homework: {
      deed: 'Build a test-day spreadsheet from sample numbers',
      how: '1) Open Excel or Google Sheets. 2) Make columns for speed, heart rate, lactate and RPE, with units in the header. 3) Type in Lena’s four stages from today’s lab (10, 12, 14 and 16 km/h). 4) Chart heart rate and lactate against speed. 5) Mark the stage where lactate turns up, and write her threshold heart rate under the chart. 6) Add two sentences for her report. Save or screenshot the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin201-11',
    title: 'Case: a summer marathon and a mountain trip',
    minutes: 13,
    goals: [
      'Build a heat plan from the forecast, a sweat rate and a fluid target',
      'Spot the signs of over-drinking, heat illness and altitude sickness',
      'Hand a runner a one-page race-day plan',
    ],
    steps: [
      {
        say: 'Today’s case puts lesson four to work. Dev is training for a July marathon, and later that summer he flies to a mountain town at 3,000 meters.',
        board: {
          title: 'KIN 201 · Lesson 11: Heat, altitude and a plan',
          lines: [
            'The case: Dev, a July marathon and a mountain trip',
            'Reading the forecast and the race rules',
            'A fluid plan from his own sweat rate',
            'Warning signs, and what to do about them',
          ],
        },
      },
      {
        say: 'Start with the forecast. A temperature alone is a poor guide. Race directors and sports medicine teams use WBGT, the wet bulb globe temperature.',
        board: {
          title: 'Reading the heat',
          lines: [
            'WBGT blends temperature, humidity, sun and wind',
            'Many events use it to set warning flags',
            'Higher WBGT: slow down, cool more, drink to a plan',
            'Follow the race officials and the medical team',
          ],
        },
      },
      { say: 'When the heat is serious, the smart goal changes.' },
      { say: 'A runner who slows down in the heat usually finishes better than one who holds his goal pace and fades.' },
      { say: 'Fluid next. Dev has measured his sweat rate on a training run: 1.2 liters an hour. A marathon at his pace takes about three and a half hours.' },
      {
        say: 'One common planning approach: aim to finish within about 2 percent of starting weight. Then work out how much he must drink to stay inside that line.',
        board: {
          title: 'A fluid plan',
          lines: [
            'Total sweat = sweat rate × hours',
            'Allowed loss ≈ 2% of body weight',
            'Drink = total sweat − allowed loss',
            'Per hour = drink ÷ hours',
            'Never plan to drink more than you sweat',
          ],
        },
      },
      { say: 'Drinking more than you sweat for hours can dilute the blood’s sodium: hyponatremia, which can be serious. If unsure, drink to thirst.' },
      {
        solve: {
          title: 'Dev’s drinking plan',
          prompt: 'Dev weighs 70 kg and sweats 1.2 L/h. His marathon takes 3.5 hours. He wants to lose no more than 2% of body weight, 1.4 kg, counting 1 kg as 1 L. How many liters per hour should he drink?',
          answer: 0.8,
          tolerance: 0.05,
          unit: 'L/h',
          hints: [
            'Total sweat = 1.2 L/h × 3.5 h.',
            'Total sweat is 4.2 L. He can lose 1.4 L, so he must drink the other 2.8 L over 3.5 hours.',
          ],
          solution: 'Total sweat = 1.2 × 3.5 = 4.2 L. Allowed loss = 1.4 L. Drink = 4.2 − 1.4 = 2.8 L. Per hour = 2.8 ÷ 3.5 = 0.8 L/h, which is below what he sweats.',
          after: '0.8 liters an hour, in sips from aid stations. He will test it on a long run first.',
        },
      },
      {
        check: {
          ask: 'The forecast WBGT for race day is very high. What should Dev’s plan do?',
          replies: ['Ignore it and race at goal pace', 'Slow the target pace, plan extra cooling and fluids, and follow race officials’ guidance', 'Wear extra layers to get used to the heat', 'Skip drinking to avoid cramps'],
          right: 1,
          why: 'In serious heat the plan adjusts: slower pace, more cooling, fluid to a plan, and attention to officials’ instructions. Extra layers and skipping fluids make it worse.',
        },
      },
      {
        say: 'Now altitude. The trip is a vacation, not a race, but he still wants to run. The rules from lesson four apply, and a few more help planning.',
        board: {
          title: 'Altitude planning',
          lines: [
            'Expect slower paces and faster breathing at first',
            'Arrive early and go easy for the first days',
            'Above about 2,500–3,000 m, climb slowly',
            'Sleeping height matters most',
            'Headache, nausea, poor sleep: rest, do not climb higher',
          ],
        },
      },
      { say: 'A rule for high mountains: above roughly 3,000 meters, raise your sleeping height by no more than about 300 to 500 meters a day.' },
      { say: 'Take a rest day every few days as well.' },
      { say: 'Worsening symptoms, such as confusion, trouble walking straight or severe breathlessness at rest, need descent and medical help. Do not wait.' },
      { say: 'Back to the demonstration table. Three runners finished a hot half marathon and weighed in before and after.' },
      {
        lab: {
          title: 'Three weigh-in sheets',
          at: 0,
          intro: 'Come to the demonstration table. Each runner weighed in before and after, and the sheet says how much each drank during the race.',
          steps: [
            {
              do: 'Read runner A',
              see: 'A weighed 70.0 kg before and 68.6 kg after, and felt fine at the finish.',
            },
            {
              do: 'Read runners B and C',
              see: 'B weighed 60.0 kg before and 61.5 kg after. She has a headache and nausea. C weighed 80.0 kg before and 75.2 kg after. He is dizzy and hot.',
            },
            {
              do: 'Find the over-drinker',
              ask: 'Who is most likely to have drunk too much, and what is the danger?',
              replies: ['Runner A, from dehydration', 'Runner B: she gained weight, a sign of too much fluid and low sodium', 'Runner C, from too much sweating'],
              right: 1,
              why: 'Finishing heavier than the start, with headache and nausea, points to over-drinking and possible hyponatremia. She needs medical help, not more water.',
            },
            {
              do: 'Find the heat risk',
              ask: 'Runner C lost 6% of his weight and is dizzy and hot. What comes first?',
              replies: ['Another run to cool down', 'Cool him, give medical help and call emergency services if confused', 'Salty snacks only'],
              right: 1,
              why: 'A large fluid loss with dizziness and heat is a medical situation. Move him to shade, cool him and get the medical tent. Confusion or collapse means call for help at once.',
            },
          ],
          record: 'In your own words: what do a runner’s weights before and after tell you, and what are the two opposite mistakes?',
          after: 'Too little fluid and too much fluid both hurt. The weigh-in shows which side a runner fell off.',
        },
      },
      {
        solve: {
          title: 'Percent of body weight lost',
          prompt: 'Runner C weighed 80.0 kg before the race and 75.2 kg after. What percent of his body weight did he lose?',
          answer: 6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Weight lost = 80.0 − 75.2.',
            'That is 4.8 kg. Divide by the starting weight, 80.0, and multiply by 100.',
          ],
          solution: 'Loss = 80.0 − 75.2 = 4.8 kg. 4.8 ÷ 80.0 = 0.06, which is 6%. Divide by the starting weight, as you did with the stronger leg in lesson eight.',
          after: 'Six percent, three times the 2% line.',
        },
      },
      {
        check: {
          ask: 'At 3,200 meters on day two, a runner has a worsening headache, vomits and walks unsteadily. What is the right move?',
          replies: ['Climb higher to adapt faster', 'Take a hard workout to sweat it out', 'Descend and get medical help', 'Wait and see if it passes on its own'],
          right: 2,
          why: 'These are signs of serious altitude illness. Going down is the main treatment, and a clinician should see him. Climbing or hard exercise makes it worse.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines of Dev’s race-day plan: his pace in the heat, his drinking plan per hour and one warning sign that means stop.',
          example: 'Start 15 seconds a mile slower than goal. Drink about 0.8 L an hour in sips. Stop and find the medical tent for confusion or a pounding headache.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'WBGT blends temperature, humidity, sun and wind. In serious heat, slow the target pace, plan extra cooling and follow race officials.',
      'A fluid plan: total sweat = rate × hours, allowed loss about 2%, drink = the difference. Never plan to drink more than you sweat.',
      'Finishing heavier with headache and nausea suggests over-drinking and low sodium. Heat illness with confusion is an emergency.',
      'At altitude, arrive early, go easy, climb slowly. Worsening symptoms mean going down and getting medical help.',
    ],
    words: [
      { term: 'WBGT', means: 'wet bulb globe temperature, a heat measure that blends temperature, humidity, sun and wind' },
      { term: 'hyponatremia', means: 'dangerously low blood sodium, often from drinking more than you sweat' },
      { term: 'sweat rate', means: 'liters of sweat lost per hour of exercise' },
      { term: 'acute mountain sickness', means: 'headache, nausea and poor sleep after going too high too fast' },
      { term: 'sleeping altitude', means: 'the height at which a climber spends the night' },
    ],
    homework: {
      deed: 'Write a one-page heat plan for a real workout',
      how: '1) Pick a real workout or event you might do in warm weather. 2) Look up a forecast for that day with temperature and humidity. 3) If you can, weigh yourself before and after a one-hour workout, and add what you drank, to find your sweat rate. 4) Work out a drinking amount per hour, never more than you sweat. 5) Write three warning signs that mean stop, and what you would do. Keep it to one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin201-12',
    title: 'Case: the watch, the fat zone and the claim',
    minutes: 12,
    goals: [
      'Say what a wearable can and cannot tell a client',
      'Check a “fat-burning zone” claim with arithmetic',
      'Read a product claim critically and answer a client honestly',
    ],
    steps: [
      {
        say: 'Every trainer hears “My watch says…” Today’s case is Rosa. Her watch says her VO₂max is 38, her HRV is low, and she should stay in the fat zone.',
        board: {
          title: 'KIN 201 · Lesson 12: The watch, the zone and the claim',
          lines: [
            'The case: Rosa and her watch',
            'What wearables estimate, and how well',
            'The “fat-burning zone” checked with arithmetic',
            'Reading a claim, and answering honestly',
          ],
        },
      },
      {
        say: 'Start with what the watch really does. It does not measure oxygen. It estimates VO₂max from heart rate, pace and your profile.',
        board: {
          title: 'What a wearable estimates',
          lines: [
            'VO₂max: an estimate from heart rate, pace and profile',
            'Heart rate: a wrist light sensor; a chest strap is steadier',
            'Calories: from heart rate, weight and movement',
            'Best used for your own trend, not for a verdict',
          ],
        },
      },
      { say: 'The estimates can miss by several points, and wrist sensors can slip on hard intervals or in cold weather. A watch is a good diary and a poor referee.' },
      {
        say: 'HRV is the variation in time between heartbeats. Many watches report it. A lower-than-usual reading can follow stress, poor sleep, illness or alcohol.',
        board: {
          title: 'HRV, kept in its place',
          lines: [
            'It varies a lot between people, so compare only to yourself',
            'A trend over weeks says more than one morning',
            'A low reading is a nudge to rest, not a diagnosis',
            'Worry about symptoms, not numbers: refer if you see them',
          ],
        },
      },
      {
        check: {
          ask: 'Rosa’s watch shows a low HRV this morning and she feels fine. What is the best reading?',
          replies: ['She is sick and must stop exercising', 'It is one reading, so note it, watch the trend, and keep an eye on sleep and stress', 'The watch has failed', 'Her heart is damaged'],
          right: 1,
          why: 'One low HRV reading means little on its own. A trend plus how she feels says more. A trainer does not read a heart condition from a wrist number.',
        },
      },
      { say: 'Now the fat-burning zone. It is true that at low effort a larger share of your energy comes from fat. The trouble is the next step in the argument.' },
      { say: 'The fat you burn is the share times the total calories. A harder session burns far more calories in the same time, and that can mean more fat.' },
      {
        say: 'Look at the arithmetic. Same thirty minutes, two efforts. Easy burns 240 kcal with 60 percent from fat. Hard burns 400 kcal with 40 percent from fat.',
        board: {
          title: 'The fat-burning zone, by arithmetic',
          lines: [
            'Easy 30 min: 240 kcal × 60% fat = 144 kcal of fat',
            'Hard 30 min: 400 kcal × 40% fat = 160 kcal of fat',
            'The harder session burned more fat and more total',
            'Over weeks, total energy balance does the work',
          ],
        },
      },
      { say: 'Easy exercise still has its place: it is sustainable and builds endurance. There is no single magic zone. The best plan is one she will actually do.' },
      {
        solve: {
          title: 'Fat burned, two ways',
          prompt: 'A 40-minute jog burns 320 kcal with 55% from fat. A 40-minute hard run burns 560 kcal with 35% from fat. How many kcal of fat does the hard run burn?',
          answer: 196,
          tolerance: 2,
          unit: 'kcal',
          hints: [
            '35% is 0.35. Multiply it by the total calories, 560.',
            '0.35 × 560 = 196.',
          ],
          solution: 'Hard run: 0.35 × 560 = 196 kcal from fat. The jog: 0.55 × 320 = 176 kcal. The hard run burned a smaller share of fat but more fat in total.',
          after: '196 against 176. A share is not an amount.',
        },
      },
      {
        say: 'Rosa also saw an ad for a pill that “boosts fat burning by 30 percent.” Learn to read such claims. The questions are the same for any product.',
        board: {
          title: 'Reading a claim',
          lines: [
            'Who says so, and who profits?',
            'Was it tested in people, with a comparison group?',
            'How many people, and for how long?',
            'Did it change what matters, or only a lab marker?',
            'Where can you check? PubMed, position stands',
          ],
        },
      },
      { say: 'PubMed, run by the U.S. National Library of Medicine, lists the abstracts of published studies.' },
      { say: 'Position stands from groups like the American College of Sports Medicine sum up the evidence.' },
      { say: 'Your ethical job: say what you know, say what you do not, and send her to a doctor or dietitian for medical or diet questions. Never promise a result.' },
      {
        check: {
          ask: 'Which finding best supports a supplement’s claim to help runners?',
          replies: ['A testimonial from a famous runner', 'A study in mice that showed a change in a blood marker', 'A well-run study in people, with a comparison group, showing faster times', 'A slick website'],
          right: 2,
          why: 'Good support comes from controlled studies in people that show the outcome you care about, such as performance. Testimonials, animal studies and websites are weak evidence.',
        },
      },
      {
        code: {
          title: 'A reply to Rosa',
          kind: 'write',
          prompt: 'Rosa asks whether she should stay in her watch’s fat-burning zone. Write a short, honest reply, 3 to 9 sentences. Use her name, explain that low effort uses a bigger share of fat but total calories matter, say she can mix easy and harder days, and mention the talk test or effort. Do not promise weight loss.',
          starter: 'Rosa, the fat zone is real, stay in it and you will lose weight guaranteed.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: '3 to 9 sentences', sentences: [3, 9] },
            { name: 'Uses her name', uses: '\\bRosa\\b' },
            { name: 'Mentions fat', uses: '\\bfat\\b', flags: 'i' },
            { name: 'Says total calories or overall energy matter', uses: '\\b(total|overall)\\b', flags: 'i' },
            { name: 'Mentions the talk test or effort', uses: '\\b(talk test|effort|how hard)\\b', flags: 'i' },
            { name: 'Promises nothing', lacks: '\\b(guarantee|guaranteed|promise|you will lose|you’ll lose)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with her name and say the zone idea is partly true: easy effort uses a bigger share of fat.',
            'Explain that what counts is total calories, and a harder session can burn more fat in total.',
            'Suggest mixing easy and harder days, judged by effort or the talk test, and promise no result.',
          ],
          solution: 'Hi Rosa, good question. At an easy effort your body does burn a bigger share of its energy from fat. But what matters over weeks is your overall energy balance, and harder sessions burn more total calories in the same time. So there is no single magic zone. I would mix easy days and some harder ones, and judge them by effort or the talk test, not only the watch. The best plan is the one you will keep doing. For food questions, a dietitian is the right person.',
          review: 'Is it honest and plain? Does it give the true part of the claim and the missing part, without a promise or a scolding?',
          after: 'Honest, kind and useful, and no promises. That is the standard for the job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is staying in the fat-burning zone not the best way to lose body fat?',
          look: ['share', 'total', 'calories', 'balance', 'harder'],
          model: 'A bigger share of fat at low effort does not mean more fat burned, because a harder session burns more total calories. Over weeks, what matters most is total energy balance, and the best plan is one a person will keep doing.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A watch estimates VO₂max, calories and HRV from sensors and formulas. Use it as a diary of your own trend, not as a referee.',
      'A low HRV reading is a nudge to check sleep and stress. It is not a diagnosis.',
      'The fat-burning zone is a share, not an amount: share × total calories. A harder session can burn more fat and more calories.',
      'Read a claim by who profits, who was tested, how many, for how long and what was measured. Answer clients honestly, and never promise.',
    ],
    words: [
      { term: 'wearable', means: 'a device worn on the body, such as a watch, that records heart rate and movement' },
      { term: 'HRV', means: 'heart rate variability: the variation in time between heartbeats' },
      { term: 'fat-burning zone', means: 'a low-effort heart rate range that uses a bigger share of fat for fuel' },
      { term: 'energy balance', means: 'calories taken in compared with calories used' },
      { term: 'position stand', means: 'a professional group’s official summary of the evidence on a topic' },
      { term: 'PubMed', means: 'a free search site for the abstracts of published medical and science studies' },
    ],
    homework: {
      deed: 'Check one fitness claim and write an honest answer',
      how: '1) Find a real claim, such as a supplement ad, a gadget’s promise or a social media tip. 2) Write the claim in one line. 3) Search PubMed for studies on it and open at least two abstracts. 4) Note who was tested, how many people, and what was measured. 5) Write a five-sentence answer to a friend who asked about it: what you found, what you could not tell, and who to ask.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin201-13',
    title: 'Project: plan your own training report',
    minutes: 12,
    goals: [
      'Write a goal as a number with a date, and a prediction before you start',
      'Choose one main test and two small measures that cost nothing',
      'Lay out a safe four-week plan and the log that goes with it',
    ],
    steps: [
      {
        say: 'This unit is yours. You will run one real project on your own body: a baseline, four weeks of training, a check-up and a retest, then a report.',
        board: {
          title: 'KIN 201 · Lesson 13: Plan your training report',
          lines: [
            'The project: baseline, four weeks, retest, report',
            'Lesson 13: plan it',
            'Lesson 14: baseline test and week one',
            'Lesson 15: check the log and adjust',
            'Lesson 16: retest and show it',
          ],
        },
      },
      { say: 'It is small on purpose: one person, one main test, four weeks. Done well, it is something you can show an employer and keep for yourself.' },
      { say: 'Step one is safety. Fill out the PAR-Q+ from lesson nine for yourself.' },
      { say: 'If any answer in its first set is yes, see a health care provider before you start.' },
      {
        say: 'Step two is the goal. “Get fitter” cannot be measured. “Raise my 12-minute distance by 5 percent in four weeks” can.',
        board: {
          title: 'A goal that works',
          lines: [
            'Specific: say what you will change',
            'Measurable: a number from a test',
            'Realistic: a few percent in four weeks is common',
            'Dated: the day of the retest',
            'Written down before you start',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is best written for this project?',
          replies: ['Get a lot fitter soon', 'Raise my 12-minute distance by 5% in four weeks, retesting on day 28', 'Run every day until I feel great', 'Be faster than everyone at my gym'],
          right: 1,
          why: 'It names a measure, a size and a date. The others cannot be checked, or depend on other people.',
        },
      },
      { say: 'Pick one main test. The 12-minute walk or run from lesson seven is free and repeatable. If you cannot run, walk. Do it the same way twice.' },
      {
        say: 'Add two small measures that cost nothing: your morning resting pulse, and a log of every session with its minutes and effort rating.',
        board: {
          title: 'What you will measure',
          lines: [
            'Main test: 12-minute distance in meters',
            'Morning resting pulse, five mornings in a row',
            'Every session: minutes and effort (RPE 0–10)',
            'Sleep hours, one number a night, if you like',
            'Notes: soreness, weather, mood',
          ],
        },
      },
      { say: 'Now the plan. Three sessions a week, with a day between. Keep most sessions easy enough to talk, and make one a little longer or steadier each week.' },
      {
        say: 'Weeks one to three build. Week four is lighter, so you arrive at the retest fresh. Write down your stop rule now, while you are calm.',
        board: {
          title: 'A four-week plan',
          lines: [
            '3 sessions a week, at least a day between',
            'Weeks 1–3: add about 10% a week at most',
            'Week 4: lighter, then the retest',
            'Most sessions: you can still talk',
            'Chest pain, dizziness, sharp pain: stop and see a clinician',
          ],
        },
      },
      { say: 'Write a prediction before you start: how much you think you will gain. It teaches you how well you read your own body.' },
      {
        check: {
          ask: 'Why write a prediction before the baseline test?',
          replies: ['So the result can be changed to match later', 'Because tests do not work without one', 'It makes the plan shorter', 'To learn how well you read your body and avoid fooling yourself'],
          right: 3,
          why: 'A prediction written first cannot be bent to fit the result. Whether you were right or wrong, you learn something about your own judgment.',
        },
      },
      { say: 'Say too what you will do when life gets in the way. A missed session is data, not failure. Decide now which session you would drop first.' },
      {
        solve: {
          title: 'A target in meters',
          prompt: 'Your baseline will be about 2,000 meters in 12 minutes, and your goal is a 5% gain. Use `target = baseline × 1.05`. What distance should the retest reach?',
          answer: 2100,
          tolerance: 5,
          unit: 'm',
          hints: [
            'A 5% gain means multiplying by 1.05.',
            '2,000 × 1.05. Or find 5% of 2,000, which is 100, and add it.',
          ],
          solution: '5% of 2,000 is 100. 2,000 + 100 = 2,100 meters. Or 2,000 × 1.05 = 2,100.',
          after: '2,100 meters. A concrete number to aim at.',
        },
      },
      { say: 'Nothing here needs more than shoes, a stopwatch, a phone and paper or a free spreadsheet. Put the plan where you will see it, and tell one person.' },
      {
        code: {
          title: 'Your plan, in one paragraph',
          kind: 'write',
          prompt: 'Write the opening paragraph of your own training plan, 4 to 8 sentences. Give your goal as a number with a date, name your main test, say how many sessions a week you will do, and give one stop rule for your own safety.',
          starter: 'I want to get fitter.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Names the main test', uses: '\\b(12-minute|12 minute|twelve-minute|test)\\b', flags: 'i' },
            { name: 'Says how many sessions a week', uses: '\\b(sessions?|days)\\b', flags: 'i' },
            { name: 'Gives a safety stop rule', uses: '\\b(stop|doctor|clinician|health care provider)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the goal as a number and a date: how much, by when.',
            'Next the main test and how you will keep it the same, then the weekly pattern of sessions.',
            'Close with your stop rule, such as chest pain or dizziness.',
          ],
          solution: 'My goal is to raise the distance I cover in a 12-minute test by 5 percent in four weeks. I will do the test on day one and retest on day 28, on the same flat route at the same time of day. I will train three days a week, with a rest day between, and keep most sessions easy enough to talk. I will log minutes and effort for every session and my resting pulse each morning. If I feel chest pain, dizziness or sharp pain, I will stop and see a health care provider.',
          review: 'Is the goal a number with a date? Is the test named and repeatable? Is there a plain, specific safety rule?',
          after: 'A goal, a test, a schedule and a stop rule. That is a real plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a plan state its goal as a number with a date, and say it before the test?',
          look: ['measure', 'number', 'date', 'before', 'honest'],
          model: 'A number with a date can be checked, so you cannot quietly change what counts as success. Writing it before the test keeps you honest, because the result cannot be bent to fit the goal.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A good goal is a number from a test with a date. Fill out the PAR-Q+ first, and if any first answer is yes, see a provider before you start.',
      'Choose one repeatable main test, such as the 12-minute walk or run, plus morning resting pulse and a session log.',
      'A safe four-week plan: three sessions a week, a day between, weeks one to three building about 10% a week at most, week four lighter.',
      'Write a prediction and a stop rule before you start. A missed session is data, not failure.',
    ],
    words: [
      { term: 'baseline', means: 'your first measurement, the starting line that later results are compared with' },
      { term: 'prediction', means: 'what you expect to happen, written before it does' },
      { term: 'repeatable', means: 'done the same way each time, so two results can be compared fairly' },
      { term: 'stop rule', means: 'a sign, decided in advance, that means you stop and get help' },
      { term: 'training log', means: 'a record of each session, with its length, effort and notes' },
    ],
    homework: {
      deed: 'Screen yourself and write your one-page training plan',
      how: '1) Fill out the PAR-Q+ for yourself, and if any first answer is yes, ask a health care provider before you start. 2) Choose your main test, such as the 12-minute walk or run. 3) Write a goal as a number with a date, and a prediction. 4) Write your three-session weekly plan for four weeks, and your stop rule. 5) Set up a log in a notebook or spreadsheet with columns for date, minutes, effort, morning pulse, sleep and notes. 6) Tell one person your plan.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin201-14',
    title: 'Project: baseline test and your first week',
    minutes: 13,
    goals: [
      'Run a baseline test in a way you can repeat exactly',
      'Record your resting pulse and start the session log',
      'Do a first easy week and log it the same day',
    ],
    steps: [
      {
        say: 'Today you collect data. The baseline is the starting line, and everything later is compared with it. Do it carefully, so you can repeat it exactly.',
        board: {
          title: 'KIN 201 · Lesson 14: Baseline and week one',
          lines: [
            'Run the baseline test the careful way',
            'Why a test must be repeatable',
            'Resting pulse, and the first row of the log',
            'Week one: easy, logged sessions',
          ],
        },
      },
      {
        say: 'Start with the checklist. Most bad tests are bad before the first step, because the day was not set up well.',
        board: {
          title: 'Test day checklist',
          lines: [
            'Healthy today? If ill or sore, postpone',
            'Rested: no hard workout the day before',
            'Eat lightly two to three hours before; drink normally',
            'Same route, shoes and time of day each test',
            'Warm up easily for 5–10 minutes',
          ],
        },
      },
      { say: 'Measure the distance well. A 400-meter track is best. On a path, a phone map app is fine if you use the same app and the same route every time.' },
      { say: 'Pace the test evenly. Aim for a steady hard effort, not a sprint. Starting too fast is the classic mistake, and the last minutes will pay for it.' },
      {
        say: 'When the 12 minutes end, note where you are at once. Then walk it off. Write down the numbers while they are fresh.',
        board: {
          title: 'During and after',
          lines: [
            'Even pace: hard but steady, a few words possible',
            'Note the distance at exactly 12:00',
            'Cool down by walking for five minutes',
            'Log the date, time, weather and distance',
            'Never push through chest pain, dizziness or sharp pain',
          ],
        },
      },
      {
        check: {
          ask: 'A runner starts a 12-minute test at a sprint and is walking by minute 8. What went wrong?',
          replies: ['The test itself is flawed', 'She started too fast and paced it badly', 'She has no endurance at all', 'Distance cannot be measured'],
          right: 1,
          why: 'Starting too fast burns the fuel early and forces a slowdown. Even pacing gives a result that reflects fitness, and it can be repeated.',
        },
      },
      { say: 'A treadmill works too. Set a 1 percent incline to match outdoor effort on a flat road, and use the same machine and settings for the retest.' },
      { say: 'Next, the resting pulse. Take it on waking, before getting up or having coffee, for five mornings in a row. Their average is your baseline.' },
      { say: 'Week one is not a toughness test. Do your three sessions easy enough to talk. Its job is to start the habit and teach you what your effort feels like.' },
      { say: 'Log each session right after it, while you remember: minutes, an effort rating from 0 to 10, and one note.' },
      { say: 'A minute a day beats a long catch-up on Sunday.' },
      {
        say: 'Here is what the log should look like. One row for each session, and the same columns every time.',
        board: {
          title: 'The log, one row a session',
          lines: [
            'Date, minutes, effort (RPE 0–10)',
            'Average heart rate, if you have a monitor',
            'Morning resting pulse',
            'Sleep hours and a one-line note',
            'Session load = minutes × RPE',
          ],
        },
      },
      { say: 'Let’s see a clean baseline against a messy one. Dana ran the same 12-minute test twice, a week apart, and the two days were not alike.' },
      {
        lab: {
          title: 'Dana’s two test days',
          at: 1,
          intro: 'Come to the running frame. Dana ran the test on two days, and I want you to judge whether the two results can be compared.',
          steps: [
            {
              do: 'Read the baseline day',
              see: 'A cool 8 AM, rested, usual shoes, a light breakfast two hours before. She covers 2,600 meters at an even pace.',
            },
            {
              do: 'Read the second day',
              see: 'A hot 2 PM, after a hard workout the day before, new shoes and a hillier route. She covers 2,420 meters.',
            },
            {
              do: 'Judge the comparison',
              ask: 'Her distance fell 180 meters, about 7%. What can you conclude?',
              replies: ['Her fitness fell by 7%', 'Very little, because the two days differed in many ways', 'Her VO₂max is now zero'],
              right: 1,
              why: 'The time of day, heat, rest, shoes and route all changed. A fair comparison needs the same conditions, so this pair says almost nothing about fitness.',
            },
            {
              do: 'Fix the test',
              ask: 'What should the second test keep the same as the first?',
              replies: ['Only the goal distance', 'Route, time of day, shoes, warm-up, food and rest', 'Nothing, it is only a number'],
              right: 1,
              why: 'Anything that changes between tests can change the result. Keep everything the same except the thing you are studying, which is your training.',
            },
          ],
          record: 'In your own words: write three things you will keep the same on your own baseline and retest.',
          after: 'Same conditions, same method. Then a change in the number means something.',
        },
      },
      {
        solve: {
          title: 'Your baseline, estimated',
          prompt: 'On your baseline you cover 1,950 meters in 12 minutes. Use `VO₂max ≈ (distance − 504.9) ÷ 44.73`. What is the estimated VO₂max in mL/kg/min?',
          answer: 32.3,
          tolerance: 0.5,
          unit: 'mL/kg/min',
          hints: [
            'Subtract first: 1,950 − 504.9.',
            'That is 1,445.1. Divide by 44.73.',
          ],
          solution: '1,950 − 504.9 = 1,445.1. 1,445.1 ÷ 44.73 = 32.3 mL/kg/min. It is an estimate, so use it only to compare you with you.',
          after: 'About 32. Your own number will be your own starting line.',
        },
      },
      {
        solve: {
          title: 'Week one’s load',
          prompt: 'Week one has three sessions: 30 minutes at RPE 4, 30 minutes at RPE 5 and 35 minutes at RPE 4. Use `load = minutes × RPE`. What is the week’s total load?',
          answer: 410,
          tolerance: 0,
          hints: [
            'Work each session out on its own: 30 × 4, 30 × 5 and 35 × 4.',
            '120 + 150 + 140. Add them up.',
          ],
          solution: '30 × 4 = 120. 30 × 5 = 150. 35 × 4 = 140. Total = 120 + 150 + 140 = 410 units of load.',
          after: '410. That is the number next week gets compared with.',
        },
      },
      {
        check: {
          ask: 'Which resting pulse reading belongs in your baseline?',
          replies: ['Mornings on waking, before getting up, averaged over five days', 'One taken after climbing the stairs', 'The highest reading of the week', 'One taken after your first coffee'],
          right: 0,
          why: 'Resting means rested, and a morning average smooths out the noise. Stairs and coffee raise the pulse, and a maximum is not a baseline.',
        },
      },
      {
        note: {
          prompt: 'Write three lines for your own baseline test: the route and distance method, the day and time, and what you will keep the same.',
          example: 'The school track, counting laps. Saturday, 9 AM. Same shoes, a light breakfast at 7, and no hard workout on Friday.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A baseline must be repeatable: same route, shoes, time of day, warm-up, food and rest, with distance measured the same way each time.',
      'Pace the 12-minute test evenly. Starting too fast is the classic mistake. Never push through chest pain, dizziness or sharp pain.',
      'Resting pulse is taken on waking, before getting up, for five mornings. Their average is your baseline.',
      'Week one is easy and logged: minutes, effort and a note after each session. Session load = minutes × RPE.',
    ],
    words: [
      { term: 'repeatable test', means: 'a test done the same way each time so that its results can be compared' },
      { term: 'even pacing', means: 'keeping a steady effort throughout instead of starting too fast' },
      { term: 'resting pulse', means: 'heart rate taken after waking, lying quietly, before getting up' },
      { term: 'training load', means: 'a number for how much a session or week asked of you' },
      { term: 'log entry', means: 'one row of the training log, written soon after a session' },
    ],
    homework: {
      deed: 'Do your baseline test and log week one',
      how: '1) Only if your PAR-Q+ answers were all no, or a health care provider cleared you. 2) Do the baseline 12-minute test on your set route, with an easy warm-up and a walking cool-down. 3) Write the distance, date, time, weather and how it felt. 4) Take your resting pulse on five mornings in a row. 5) Do your three easy sessions of week one, and log each one the same day. Keep the log, or a photo of it, to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin201-15',
    title: 'Project: read your log and adjust the plan',
    minutes: 13,
    goals: [
      'Total a training log, work out changes and spot gaps or errors',
      'Use a simple decision rule to ease, hold or step up the plan',
      'Change one thing at a time and write down the reason',
    ],
    steps: [
      {
        say: 'Halfway through, you stop and read your own data as a coach would. This is the lesson where the plan becomes yours.',
        board: {
          title: 'KIN 201 · Lesson 15: Check and improve',
          lines: [
            'The midpoint review, after week two',
            'Totals, trends and gaps in the log',
            'A decision rule: ease, hold or step up',
            'Change one thing at a time',
          ],
        },
      },
      { say: 'First, tidy the log. Look for gaps, typos and odd numbers. A 400-minute session is probably a slipped decimal or a wrong cell, not a heroic effort.' },
      {
        say: 'A spreadsheet does the adding for you. These are the only four formulas you need, and they work in Excel and Google Sheets alike.',
        board: {
          title: 'Spreadsheet help',
          lines: [
            'Total a column: =SUM(C2:C4)',
            'Average: =AVERAGE(D2:D6)',
            'Percent change: =(C6-C5)/C5',
            'Chart: select the column, then insert a line chart',
          ],
        },
      },
      {
        say: 'Now run five quick checks. Look at each one, and write a line about it in your log.',
        board: {
          title: 'The midpoint review',
          lines: [
            'Totals: minutes and load for each week',
            'Change: percent from week to week',
            'Resting pulse: the morning average by week',
            'Feel: did effort match the pace?',
            'Gaps: which sessions were missed, and why?',
          ],
        },
      },
      {
        check: {
          ask: 'Week two’s load rose 22% over week one. The usual guide is about 10%. What does that suggest?',
          replies: ['It was a bigger step than planned, so watch for strain and add nothing more', 'It was perfect', 'The log must be wrong', 'Load does not matter'],
          right: 0,
          why: 'A rise of 22% is more than twice the usual guide. It is not a disaster, but it is a reason to hold or ease next week and to watch the other signs.',
        },
      },
      { say: 'Look at the morning pulse next. An average that climbs five or more beats for several days, with poor sleep or heavy legs, is a signal to ease off.' },
      { say: 'Compare effort with pace too. If the same pace now feels easier, or your heart rate at that pace is lower, that is early progress.' },
      { say: 'It shows up long before a retest does.' },
      {
        say: 'Then decide. A simple rule keeps you from guessing, and you write down which branch you chose.',
        board: {
          title: 'A decision rule',
          lines: [
            'Signs of strain: ease the next week (shorter, easier)',
            'Everything fine and easy: a small step, about 10%',
            'Mixed signals: hold the plan and keep logging',
            'Chest pain or sharp pain: stop, see a clinician',
          ],
        },
      },
      { say: 'Change one thing at a time. If you add distance, change your route and buy new shoes together, you cannot tell which change did what.' },
      { say: 'Missed sessions are data, not guilt. Look for a pattern: always the same day, the same time? Then fix the schedule, not yourself.' },
      { say: 'Let’s practice on someone else’s log. At the demonstration table are two weeks of a runner’s sessions.' },
      {
        lab: {
          title: 'A runner’s two-week log',
          at: 0,
          intro: 'Come to the demonstration table. I have the runner’s log for weeks one and two, with her mornings’ pulse and sleep.',
          steps: [
            {
              do: 'Read week one',
              see: 'Sessions: 30 min at RPE 4, 30 min at RPE 5, 35 min at RPE 4. Load 410. Morning pulse average 60. Sleep about 7.5 hours.',
            },
            {
              do: 'Read week two',
              see: 'Sessions: 35 min at RPE 5, 35 min at RPE 5, 30 min at RPE 5. Load 500. Morning pulse average 64. Sleep about 5.5 hours.',
            },
            {
              do: 'Read the pattern',
              ask: 'What do the two weeks suggest?',
              replies: ['Everything is going great, so add more', 'Load rose about 22%, resting pulse rose 4 and sleep fell, which hints at strain', 'The log is useless'],
              right: 1,
              why: 'A bigger step in load, a higher resting pulse and shorter sleep together point to strain. No one sign is proof, but the cluster matters.',
            },
            {
              do: 'Choose week three',
              ask: 'What is the best single change for week three?',
              replies: ['Add a fourth session and a new route', 'Test again early', 'Keep three sessions, make them a bit easier and protect sleep'],
              right: 2,
              why: 'Easing the load and protecting sleep addresses the strain without changing several things at once. Then watch the pulse for a few mornings.',
            },
          ],
          record: 'In your own words: which signs in the log pointed to strain, and what would you change first?',
          after: 'Read the cluster of signs, choose one branch of the rule and write down why.',
        },
      },
      {
        solve: {
          title: 'The change in load',
          prompt: 'Week one’s load was 410 and week two’s was 500. Use `percent change = (new − old) ÷ old × 100`. What is the percent change, to the nearest percent?',
          answer: 22,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Change = 500 − 410.',
            'That is 90. Divide by the old value, 410, and multiply by 100.',
          ],
          solution: 'Change = 500 − 410 = 90. 90 ÷ 410 = 0.2195, so about 22%. Divide by the starting week, not the new one.',
          after: 'Twenty-two percent, more than twice the usual guide.',
        },
      },
      {
        solve: {
          title: 'Your morning pulse average',
          prompt: 'Five mornings in a row, a runner’s resting pulse is 58, 61, 60, 63 and 63. What is the average, in beats per minute?',
          answer: 61,
          tolerance: 0.2,
          unit: 'bpm',
          hints: [
            'Add the five readings together.',
            'They total 305. Divide by 5.',
          ],
          solution: '58 + 61 + 60 + 63 + 63 = 305. 305 ÷ 5 = 61 beats per minute.',
          after: '61. Do this for each week and compare.',
        },
      },
      {
        check: {
          ask: 'A plan feels too hard halfway through. Which approach is best?',
          replies: ['Change distance, route, shoes and schedule all at once', 'Change one thing at a time and keep logging', 'Stop logging so it stops stressing you', 'Double the effort to adapt faster'],
          right: 1,
          why: 'One change at a time shows what helped. Changing everything makes the log useless, and more effort on a strained body usually backfires.',
        },
      },
      { say: 'Write your decision in the log as one sentence: what you saw, what you will change, and what you will keep the same.' },
      {
        explain: {
          ask: 'In your own words: why should you change only one thing at a time in a training plan?',
          look: ['one thing', 'cause', 'tell', 'log', 'effect'],
          model: 'If several things change together, you cannot tell which one caused an improvement or a problem. Changing one thing at a time, and writing it in the log, lets you learn from what happens.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Tidy the log, then check totals, week-to-week change, the morning pulse average, how effort matched pace, and missed sessions.',
      'A cluster of signs, such as a big jump in load, a higher resting pulse and short sleep, points to strain. No single sign proves it.',
      'A simple rule: strain means ease, fine and easy means a small step, mixed signs mean hold, and chest or sharp pain means stop and see a clinician.',
      'Change one thing at a time and write down why. Missed sessions are data, so fix the schedule, not yourself.',
    ],
    words: [
      { term: 'midpoint review', means: 'a check of your data halfway through a plan, to decide what to change' },
      { term: 'percent change', means: '(new − old) ÷ old × 100, the size of a change as a share of where you started' },
      { term: 'strain', means: 'a build-up of fatigue when training load outruns recovery' },
      { term: 'trend', means: 'the direction numbers move over several days or weeks' },
      { term: 'outlier', means: 'a number far from the rest, often an error' },
    ],
    homework: {
      deed: 'Do your midpoint review in a spreadsheet',
      how: '1) Put your log into Excel or Google Sheets. 2) Use SUM to total minutes and load for each week. 3) Work out the percent change in load from week one to week two. 4) Average your morning pulse for each week. 5) Look for gaps and odd numbers and fix them. 6) Write one sentence: what you saw, what you will change next week, and what you will keep the same. Save the sheet or take a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin201-16',
    title: 'Project: retest, report and show it',
    minutes: 13,
    goals: [
      'Retest fairly and work out what changed',
      'Say what your result does and does not show',
      'Write a one-page report, a résumé line and an interview answer',
    ],
    steps: [
      {
        say: 'This is the finish. You retest, you work out what changed, and you decide what you can and cannot claim. That honesty is what makes it professional.',
        board: {
          title: 'KIN 201 · Lesson 16: Retest, report, show it',
          lines: [
            'Retest the same way as the baseline',
            'Work out the changes, and be honest about them',
            'The one-page report',
            'Your résumé line, your interview answer, what next',
          ],
        },
      },
      { say: 'Retest at the same time of day, on the same route, with the same warm-up, shoes and food as the baseline. If anything changed, write it down.' },
      { say: 'Near the end, take five mornings of resting pulse again. Then work out three changes: test distance, resting pulse and total training load.' },
      {
        say: 'Work each change out the same way every time. Use the percent change formula from last lesson for distance and load.',
        board: {
          title: 'Working out the changes',
          lines: [
            'Percent change = (new − old) ÷ old × 100',
            'Distance: 2,100 m to 2,205 m is +5%',
            'Resting pulse: say the change in beats',
            'Load: total minutes and load, week by week',
            'Cooper VO₂max is an estimate: a guide only',
          ],
        },
      },
      { say: 'Now the hard part: what can you claim? You are one person with no comparison group. Sleep, weather and practice with the test could all have helped.' },
      {
        say: 'A good report separates what you observed from what you can explain. Keep both lists short and plain.',
        board: {
          title: 'What you can and cannot say',
          lines: [
            'Can: my distance rose 5% over four weeks',
            'Can: my resting pulse fell by 3 beats',
            'Cannot: the plan caused it',
            'Cannot: it would work the same for anyone',
            'Name the noise: a few percent from day to day',
          ],
        },
      },
      {
        check: {
          ask: 'A runner’s retest is 1% better than her baseline. What does a careful report say?',
          replies: ['It proves the plan works', 'She must have cheated', 'The change is within ordinary test noise, so the result is unclear', 'Nothing can be learned from any test'],
          right: 2,
          why: 'One percent is within the normal day-to-day variation of a field test. A careful report says so, and suggests a longer plan or another test.',
        },
      },
      {
        say: 'The report is one page. Keep it plain, and show your prediction beside your result.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and dates',
            'Goal and prediction, written before you started',
            'Methods: the test, the plan, the log',
            'Results: baseline, retest, change',
            'What I learned, the limits and my next step',
          ],
        },
      },
      { say: 'Being wrong about your prediction is fine and interesting. Saying why is the skill an employer wants to see.' },
      {
        solve: {
          title: 'The change in distance',
          prompt: 'A runner’s baseline was 2,100 meters in 12 minutes and her retest was 2,205 meters. Use `percent change = (new − old) ÷ old × 100`. What is the percent change?',
          answer: 5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Change = 2,205 − 2,100.',
            'That is 105. Divide by the old value, 2,100, and multiply by 100.',
          ],
          solution: 'Change = 2,205 − 2,100 = 105 m. 105 ÷ 2,100 = 0.05, which is 5%.',
          after: 'Five percent, as the goal said.',
        },
      },
      {
        code: {
          title: 'The results paragraph',
          kind: 'write',
          prompt: 'Kai’s baseline was 2,100 meters, his retest 2,205 meters, and his resting pulse fell from 64 to 61. Write the results paragraph of his report, 3 to 7 sentences. Give both distances and the 5 percent gain, and say honestly what one person’s result cannot show.',
          starter: 'It worked.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: 'Gives the baseline, 2,100', uses: '2,?100' },
            { name: 'Gives the retest, 2,205', uses: '2,?205' },
            { name: 'States the 5 percent gain', uses: '\\b(5\\s?%|5 percent|five percent)', flags: 'i' },
            { name: 'Says it is one person with no comparison', uses: '\\b(one person|only one|single person|no comparison|no control group)\\b', flags: 'i' },
            { name: 'Does not claim proof', lacks: '\\b(prove|proves|proved|proven|proof)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the numbers: from 2,100 meters to 2,205 meters, a gain of 5 percent.',
            'Add the resting pulse change, from 64 to 61 beats a minute.',
            'End honestly: this is one person with no comparison group, so the cause is uncertain.',
          ],
          solution: 'Kai’s 12-minute distance rose from 2,100 meters to 2,205 meters, a gain of 5 percent. His morning resting pulse fell from 64 to 61 beats a minute. These are good signs, but the result comes from only one person with no comparison group, so I cannot say the plan caused it. Sleep, weather and practice with the test could also have helped. Next I would repeat the test and see whether the trend holds.',
          review: 'Are the numbers right and plain? Does it state the limits honestly, without overclaiming or sounding dismissive?',
          after: 'Numbers first, then the limits. That is how a careful report reads.',
        },
      },
      { say: 'Now put it to work. On a résumé, the project is one line: what you did, how you measured it, and the result, in numbers and honest words.' },
      {
        say: 'Here is the shape of that line, with the skills it shows. Keep every word true, and be ready to explain every number.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Ran a 4-week endurance block with baseline and retest',
            'Measured: 12-minute test, resting pulse, session RPE log',
            'Result: distance +5% (one-person project; an estimate)',
            'Skills: testing, data logging, spreadsheets, report writing',
          ],
        },
      },
      { say: 'In an interview, tell it in four beats: the situation, your task, what you did, and the result with its limits. Thirty seconds is plenty.' },
      {
        check: {
          ask: 'Which is the best résumé line for this project?',
          replies: ['Did exercise for a month', 'Proved my training plan works', 'Became an expert in exercise physiology', 'Ran a 4-week endurance block with a retest; 12-minute distance rose 5% (one person)'],
          right: 3,
          why: 'It says what you did, how it was measured and what happened, with its honest limit. The others are vague, or claim more than a single project can show.',
        },
      },
      { say: 'What next? KIN 301, Exercise Testing & Prescription, goes further. Certifications such as ACSM’s or NSCA’s have their own requirements, so check them.' },
      {
        note: {
          prompt: 'Write the résumé line for your own project with your real numbers, or your planned ones if you have not finished.',
          example: 'Ran a 4-week walking and running block with baseline and retest; 12-minute distance rose 6% (one-person project).',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Retest under the same conditions as the baseline, then work out the changes with percent change, and report the resting pulse change in beats.',
      'You can report what you observed. You cannot say the plan caused it or that it works for anyone, since you are one person with no comparison group.',
      'The one-page report has the goal and prediction, the methods, the results, and what you learned with its limits and a next step.',
      'On a résumé say what you did, how you measured it and the result, honestly. In an interview use four beats: situation, task, action, result.',
    ],
    words: [
      { term: 'retest', means: 'repeating a baseline test under the same conditions to measure change' },
      { term: 'comparison group', means: 'a separate group not given the treatment, used to see what would happen anyway' },
      { term: 'limitation', means: 'something that limits what a result can show' },
      { term: 'one-person project', means: 'a study with a single participant, useful for learning but weak for claims about others' },
      { term: 'portfolio', means: 'a collection of work you can show an employer or school' },
    ],
    homework: {
      deed: 'Retest, write your one-page report and your résumé line',
      how: '1) Retest under the same conditions as your baseline, and only if you are healthy and your plan went safely. 2) Take five mornings of resting pulse. 3) Work out the percent change in distance, the change in pulse in beats, and the weekly load totals. 4) Write a one-page report: goal and prediction, methods, results, what you learned, limits and next step. 5) Write one résumé line and a four-beat, 30-second interview answer. Save the report where you can show it.',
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
  {
    ask: 'An 80 kg person does an activity of 5 METs for 30 minutes. About how many kilocalories, using kcal ≈ MET × kg × hours?',
    replies: ['100 kcal', '400 kcal', '200 kcal', '800 kcal'],
    right: 2,
    why: '5 × 80 × 0.5 hours = 200 kcal. The 400 kcal answer forgets that 30 minutes is half an hour.',
  },
  {
    ask: 'A person’s maximum heart rate is 190 and her resting rate is 50. What is her target at 70% of heart rate reserve?',
    replies: ['148 bpm', '133 bpm', '98 bpm', '190 bpm'],
    right: 0,
    why: 'Reserve = 190 − 50 = 140. 70% of 140 is 98, and adding the resting rate gives 148 bpm. The 133 option takes 70% of the max alone.',
  },
  {
    ask: 'A runner covers 2,500 m in a 12-minute test one day, and 2,470 m on another day in similar weather. What is the fairest conclusion?',
    replies: ['Her fitness has fallen sharply', 'The difference is about 1%, within ordinary test noise', 'The first test was wrong', 'Her maximum heart rate has fallen'],
    right: 1,
    why: '30 m is about 1.2% of 2,500 m, which is inside the usual day-to-day variation of a field test. Look at the trend over several tests.',
  },
  {
    ask: 'A jumper pushes with 900 N on the right leg and 810 N on the left. What is the difference as a percent of the stronger leg?',
    replies: ['9%', '11.1%', '1%', '10%'],
    right: 3,
    why: 'The gap is 90 N, and 90 ÷ 900 = 0.10, or 10%. Dividing by the weaker leg gives 11.1%, a common slip.',
  },
  {
    ask: 'A new client answers yes to “chest pain when you do physical activity” on the PAR-Q+. What is the trainer’s best response?',
    replies: ['Start with an easy fitness test', 'Pause testing, ask him to see a health care provider, and offer to begin after clearance', 'Explain that he has a heart condition', 'Give him a harder plan to find out'],
    right: 1,
    why: 'A yes to chest pain calls for a medical check first. The trainer refers kindly and offers to begin once cleared, and never diagnoses.',
  },
  {
    ask: 'A 60 kg runner sweats 1.0 L/h and will run for 3 hours. She wants to lose no more than 2% of her weight, 1.2 kg. How much should she drink each hour?',
    replies: ['1.0 L/h', '0.4 L/h', '0.6 L/h', '1.8 L/h'],
    right: 2,
    why: 'Total sweat = 3.0 L. She may lose 1.2 L, so she must drink 3.0 − 1.2 = 1.8 L over 3 hours, which is 0.6 L/h.',
  },
  {
    ask: 'In 30 minutes an easy run burns 250 kcal with 60% from fat. A hard run burns 420 kcal with 40% from fat. Which burns more fat?',
    replies: ['The hard run: 168 kcal of fat against 150', 'The easy run: 150 kcal of fat against 168', 'They burn the same amount', 'The easy run, because its fat share is bigger'],
    right: 0,
    why: 'Fat burned is share × total calories: 0.40 × 420 = 168 against 0.60 × 250 = 150. A larger share is not a larger amount.',
  },
  {
    ask: 'Before a retest, a runner wants a fair comparison with her baseline. What should she keep the same?',
    replies: ['Only the shoes', 'Only the goal distance', 'Nothing, since fitness is what matters', 'The route, time of day, shoes, warm-up, food and rest'],
    right: 3,
    why: 'Any condition that changes between tests can change the result. Keeping them the same means a change in the number is more likely to be a change in fitness.',
  },
  {
    ask: 'At her midpoint review a runner’s load rose 22%, her resting pulse is up 5 beats for four days and her sleep is poor. What fits best?',
    replies: ['Add a hard session to push through', 'Do the retest early', 'Ease the next week and keep logging', 'Drop the log, since it is stressing her'],
    right: 2,
    why: 'A big load jump with a higher resting pulse and poor sleep points to strain. Easing the next week, while still logging, lets the data show whether she recovers.',
  },
  {
    ask: 'A student’s four-week self-test shows a 5% gain in 12-minute distance. Which sentence is the most honest for her report?',
    replies: ['The plan proves training works for everyone', 'Distance rose 5%; it is one person with no comparison group, so the cause is uncertain', 'The gain is exact because it was measured', 'No conclusion is possible from any test'],
    right: 1,
    why: 'She can report what she saw and name the limits. One person with no comparison group cannot show that the plan caused the gain or that it works for others.',
  },
];
