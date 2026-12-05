// PT 201 — Therapeutic Exercise. Professor Wendell Ostrander, the
// Rehabilitation Gym (the Teaching Infirmary). Measuring motion and strength,
// stretching and strengthening, balance and walking training, and writing a
// home exercise program. Its stations: 0 the demonstration table (the
// contractions and a stretch), 1 the parallel bars (Walt's balance, cane and
// steps), 2 the treatment table (the goniometer; Priya's bridge). The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pt201-1',
    title: 'Measuring motion and strength',
    minutes: 14,
    goals: [
      'Measure and record a joint’s range of motion with a goniometer',
      'Grade a muscle’s strength from 0 to 5',
      'Explain why the same method must be used every time',
    ],
    steps: [
      {
        say: 'Welcome back. In PT 101 you learned to watch. Now we measure, because "better" is a feeling and degrees are evidence.',
        board: {
          title: 'Measuring motion and strength',
          lines: ['Range of motion with a goniometer', 'Strength graded 0 to 5', 'Same method, every visit'],
        },
      },
      { say: 'Why measure at all? To know where the patient starts, to see progress, to set a goal with a number in it, and to tell when something is wrong.' },
      {
        say: 'Range of motion, or ROM, is how far a joint moves. There are two kinds, and the difference tells you a lot.',
        board: {
          title: 'Two kinds of ROM',
          lines: [
            'Active (AROM): the patient moves it with their own muscles',
            'Passive (PROM): the therapist moves it, patient relaxed',
            'Test active first, then passive if it is limited',
          ],
        },
      },
      {
        say: 'We measure with a goniometer. It is a protractor with two long arms. Three placements matter, and you do them the same way every time.',
        board: {
          title: 'Using the goniometer',
          lines: [
            'Fulcrum (the pivot) over the joint’s axis',
            'Stationary arm along the bone above the joint',
            'Moving arm along the bone below the joint',
            'Start at 0 degrees: the straight, neutral position',
          ],
        },
      },
      {
        say: 'For the knee, the fulcrum goes on the outer side of the joint. The stationary arm points toward the hip bump, the moving arm toward the ankle bone.',
        board: {
          title: 'Typical normal ranges',
          lines: [
            'Knee: 0 to about 135 degrees of flexion',
            'Elbow: 0 to about 150',
            'Shoulder, arm forward or sideways: 0 to about 180',
            'Ankle, toes up: 0 to about 20',
            'Textbooks differ by a few degrees',
          ],
        },
      },
      { say: 'How to write it down. A knee 5 degrees short of straight that bends to 110 is recorded "5 to 110". The first number is where motion starts.' },
      {
        check: {
          ask: 'A knee lacks 10 degrees of full straightening and bends to 95. How do you record the range?',
          replies: ['0 to 95', '10 to 95', '95 to 10', '10 to 105'],
          right: 1,
          why: 'Motion starts 10 degrees short of straight and ends at 95, so 10 to 95. Recording "0 to 95" would hide the missing 10 degrees, which matters for walking.',
        },
      },
      {
        say: 'Strength is graded by manual muscle testing, 0 to 5. The key is grade 3: the muscle moves the limb through full range against gravity.',
        board: {
          title: 'Manual muscle test grades',
          lines: [
            '0: no contraction. 1: a flicker only',
            '2: full range, gravity removed (lying on his side)',
            '3: full range against gravity, no extra resistance',
            '4: holds against moderate resistance',
            '5: holds against strong resistance (normal)',
          ],
        },
      },
      {
        check: {
          ask: 'A patient lifts her leg through full range against gravity, but gives way at the lightest push. What grade?',
          replies: ['2', '3', '4', '5'],
          right: 1,
          why: 'Full range against gravity with no resistance tolerated is grade 3. Grade 4 needs her to hold against a moderate push, grade 2 means gravity had to be removed.',
        },
      },
      { say: 'Manual testing depends on the tester: one person’s 4 can be another’s 5. A handheld dynamometer gives a number in pounds or kilograms.' },
      { say: 'Pain matters too. If it stops the motion, write that down, and where. "Limited by pain" and "limited by stiffness" lead to different treatment.' },
      { say: 'Whatever the tool: same position, same landmarks, same instructions every visit, and measure the other side first. Then changes are real.' },
      {
        lab: {
          title: 'Measuring Walt’s knee',
          at: 2,
          intro: 'Come to the treatment table. Walt lies on his back, six weeks after his right knee replacement. Priya hands you the goniometer.',
          steps: [
            {
              do: 'Place the fulcrum',
              ask: 'Where does the center of the goniometer go?',
              replies: [
                'Over the outer side of the knee joint',
                'On top of the kneecap',
                'At the ankle',
              ],
              right: 0,
              why: 'The fulcrum sits on the joint’s axis, the outer side of the knee. The arms then follow the thigh and shin bones.',
            },
            {
              do: 'Line up the two arms',
              see: 'The stationary arm points up the thigh toward the hip bump. The moving arm lies along the shin toward the ankle bone. Walt’s leg is straight and the reading is 0.',
            },
            {
              do: 'Ask Walt to bend his knee on his own',
              see: 'Walt slides his heel toward his hip and stops, wincing a little. The moving arm settles at 100 degrees: that is his AROM.',
            },
            {
              do: 'Now bend it for him, gently',
              see: 'With Walt relaxed, you ease the knee further. It stops at 112 degrees, with a firm feeling at the end. That is his PROM.',
            },
            {
              do: 'Read the gap',
              ask: 'AROM is 100, PROM is 112. What does a gap of 12 degrees suggest?',
              replies: [
                'The joint can move further than his muscles or pain let it',
                'His joint is fused',
                'The goniometer is wrong',
              ],
              right: 0,
              why: 'The joint moves more than he can move it himself, so muscle weakness or pain limits him. Differences under about 5 degrees are within measurement error, but 12 is real.',
            },
            {
              do: 'Test his thigh muscle',
              ask: 'Walt straightens his knee fully and holds when you push moderately, but gives way to a strong push. What grade?',
              replies: ['3', '4', '5'],
              right: 1,
              why: 'Holding against moderate resistance but not strong resistance is grade 4. Grade 5 would hold against a strong push.',
            },
          ],
          record: 'In your own words: why do we measure both active and passive motion?',
          after: 'Now we have numbers: 100 degrees active, 112 passive, strength 4. Each one points to a different part of the treatment plan.',
        },
      },
      {
        solve: {
          title: 'The range of a knee',
          prompt: 'A knee lacks 8 degrees of full extension and bends to 118 degrees. What is the total arc of motion, in degrees?',
          answer: 110,
          unit: 'degrees',
          hints: [
            'The arc runs from where motion starts to where it ends.',
            'Subtract the missing 8 degrees: 118 minus 8.',
          ],
          solution: 'Motion starts at 8 degrees and ends at 118, so the arc is 118 − 8 = 110 degrees. A normal knee has an arc of about 135.',
          after: 'Tracking that arc week to week shows whether treatment works.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you use the same landmarks and position at every visit?',
          look: ['same', 'compare', 'error', 'change', 'real'],
          model: 'If the method changes, the number changes, so I could not tell whether the patient improved or I measured differently. Keeping position and landmarks fixed makes a change in the number a real change.',
        },
      },
      { pause: PAUSE },
      { say: 'Numbers also help the patient. "Your knee bent 88 degrees last week and 100 now" is encouragement they can trust.' },
      { say: 'Now that we can measure what is wrong, we can pick the exercise. That is next.' },
    ],
    recap: [
      'Active ROM is moved by the patient, passive by the therapist. A gap between them points to weakness or pain.',
      'Goniometer: fulcrum on the joint axis, one arm along each bone, starting from 0.',
      'Record a limited range as start to end, such as 10 to 95.',
      'Manual muscle test grades run 0 to 5: grade 3 is full range against gravity. Use the same method every visit.',
    ],
    words: [
      { term: 'range of motion (ROM)', means: 'how far a joint can move, measured in degrees' },
      { term: 'goniometer', means: 'a protractor with two arms used to measure joint angles' },
      { term: 'active ROM', means: 'motion the patient produces with their own muscles' },
      { term: 'passive ROM', means: 'motion produced by the therapist while the patient relaxes' },
      { term: 'manual muscle test', means: 'grading strength from 0 to 5 by moving against gravity and resistance' },
      { term: 'dynamometer', means: 'a device that measures force as a number' },
    ],
    homework: {
      deed: 'Measure your own elbow or knee range with a phone app',
      how: 'Use a free phone goniometer app, or a printed protractor. Measure the bend of your elbow or knee on both sides, with the same position each time, and write the numbers down. Repeat tomorrow in the same way and compare. Is the difference within about 5 degrees?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pt201-2',
    title: 'Stretching and strengthening',
    minutes: 14,
    goals: [
      'Tell isometric, concentric and eccentric contractions apart',
      'Choose a sensible dose for a stretch and for strengthening',
      'Apply a rule for when to add resistance',
    ],
    steps: [
      {
        say: 'Two tools do most of the work in therapeutic exercise: stretching for stiffness, strengthening for weakness. First, figure out which problem you have.',
        board: {
          title: 'Stretching and strengthening',
          lines: ['Stretches: dose and manner', 'Muscle contractions: three kinds', 'Strengthening: overload and progression'],
        },
      },
      {
        say: 'Stretching improves flexibility, how far a joint can move. There are several ways to do it, and each has a place.',
        board: {
          title: 'Kinds of stretching',
          lines: [
            'Static: ease in and hold',
            'Dynamic: controlled movement through the range',
            'PNF contract-relax: tighten, relax, stretch further',
          ],
        },
      },
      {
        say: 'A common starting dose for a static stretch: hold about thirty seconds, repeat two to four times, on most days. Older adults may hold longer.',
        board: {
          title: 'A static stretch',
          lines: [
            'Hold at mild tension, never sharp pain',
            'About 30 seconds, 2–4 repeats',
            'Breathe. Do not bounce',
            'Stop for tingling or numbness',
          ],
        },
      },
      { say: 'Whichever you choose, check the patient’s precautions first. After surgery or injury, the surgeon’s limits come first.' },
      { say: 'Strengthening works by overload. The muscle must work harder than it is used to, and then, with rest, it adapts and gets stronger.' },
      { say: 'Early gains come mostly from the nervous system learning to use the muscle. Size follows over weeks. Early progress is real, unseen or not.' },
      {
        say: 'Muscles contract in three ways. Learn the names, because you will use them to choose and to explain every exercise.',
        board: {
          title: 'Three contractions',
          lines: [
            'Isometric: muscle tightens, no joint movement',
            'Concentric: muscle shortens, as in lifting',
            'Eccentric: muscle lengthens under load, as in lowering',
          ],
        },
      },
      {
        check: {
          ask: 'A patient slowly lowers herself into a chair. How are her thigh muscles working?',
          replies: ['Isometrically', 'Concentrically', 'Eccentrically', 'They are resting'],
          right: 2,
          why: 'She is controlling the descent, so the muscles lengthen while holding the load. That is an eccentric contraction, and it is a key skill for stairs and sitting.',
        },
      },
      {
        say: 'A patient just after surgery often cannot move the joint. Then you begin with isometrics, tightening without moving, and add motion as healing allows.',
      },
      {
        lab: {
          title: 'Three exercises, three contractions',
          at: 0,
          intro: 'Come to the demonstration table. I will show three exercises and a stretch. Name the contraction in each, and judge the stretch.',
          steps: [
            {
              do: 'Show a quad set',
              see: 'Lying with the leg straight, you press the back of the knee down into the table and tighten the thigh. The knee does not move. Hold five seconds.',
            },
            {
              do: 'Show a straight leg raise',
              see: 'With the knee kept straight, you lift the leg slowly about a foot off the table, hold a moment, and then begin to lower it.',
            },
            {
              do: 'Name the lowering',
              ask: 'As the leg lowers slowly, how are the muscles that lifted it working?',
              replies: ['Eccentrically', 'Isometrically only', 'Concentrically'],
              right: 0,
              why: 'Those muscles lengthen under load while they control the lowering: eccentric. Lifting was concentric, and the pause at the top was isometric.',
            },
            {
              do: 'Show a hamstring stretch',
              see: 'You lie on your back, raise one leg, hold the thigh with both hands, and straighten the knee until a pull appears behind it.',
            },
            {
              do: 'Judge the right feeling',
              ask: 'What should a patient feel when stretching correctly?',
              replies: [
                'A mild, steady pull in the muscle with no sharp pain or tingling',
                'A strong pain that makes her stop breathing',
                'Tingling down the leg',
              ],
              right: 0,
              why: 'Mild tension means the muscle is lengthening. Sharp pain or tingling means stop: the tissue or a nerve is being overstretched.',
            },
          ],
          record: 'In your own words: which contraction was the hardest to notice, and why?',
          after: 'Seen once, these three stay with you. Every exercise you will ever prescribe uses at least one of them.',
        },
      },
      {
        say: 'Now dose. For strength, a typical start is two or three days a week on each muscle group, one to three sets, eight to twelve repetitions.',
        board: {
          title: 'Strengthening dose',
          lines: [
            '2–3 days a week, with rest days between',
            '1–3 sets of 8–12 reps (older adults: 10–15, lighter)',
            'The last reps hard, with good form',
            'RM = the most you can lift for that many reps',
          ],
        },
      },
      {
        say: 'Progress keeps the overload going. A rule of thumb: if the last set beats the goal by two reps, two sessions in a row, add a little load.',
        board: {
          title: 'The two-for-two rule',
          lines: [
            'Goal: 10 reps. Last set: 12 reps',
            'Twice in a row? Add about 5–10% load',
            'Then the next set is hard again',
            'Form first, then load',
          ],
        },
      },
      { say: 'One more distinction. Closed chain: the foot is planted, as in a squat. Open chain: the limb moves free, as in a seated knee lift. Both have uses.' },
      {
        solve: {
          title: 'Walt’s leg press',
          prompt: 'Walt’s estimated one-rep max on the leg press is 90 lb. His first program uses 50% of that. Two sessions later he meets the two-for-two rule. You add 10% of his load. What is the new load?',
          answer: 49.5,
          tolerance: 1,
          unit: 'lb',
          hints: [
            'First load: 50% of 90 lb.',
            'He starts at 45 lb. Add 10% of 45, which is 4.5.',
          ],
          solution: '50% of 90 = 45 lb. 10% of 45 = 4.5 lb. 45 + 4.5 = 49.5 lb, in practice about 50 lb.',
          after: 'Small, steady steps keep the muscle challenged without injuring it.',
        },
      },
      {
        check: {
          ask: 'A patient’s goal is 10 reps. On two visits in a row, her last set was 12 reps. What do you do?',
          replies: [
            'Keep the same load forever',
            'Cut the load in half',
            'Add a small amount of load, about 5 to 10 percent',
            'Add 20 more reps',
          ],
          right: 2,
          why: 'She is two reps past the goal twice, so the load is too light. A small increase keeps the work hard without a big jump that risks injury.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is overload, and why must we keep adding to it?',
          look: ['harder', 'adapt', 'stronger', 'rest', 'progress'],
          model: 'Overload means asking a muscle to do more than it is used to. It adapts and becomes stronger, and then the old load is no longer hard, so we add a little more to keep it improving.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a different kind of strength: staying upright. We train balance and walking.' },
    ],
    recap: [
      'Stretch to mild tension, hold about 30 seconds, repeat two to four times. Never bounce, never push into sharp pain.',
      'Isometric: tighten, no movement. Concentric: shortening. Eccentric: lengthening under load.',
      'Strengthening needs overload, rest days, and a sensible dose, such as 1–3 sets of 8–12 reps.',
      'Two-for-two: two more reps than the goal, twice in a row, means add about 5–10% load.',
    ],
    words: [
      { term: 'isometric', means: 'a contraction with no change in the joint’s angle' },
      { term: 'concentric', means: 'a contraction in which the muscle shortens' },
      { term: 'eccentric', means: 'a contraction in which the muscle lengthens while holding a load' },
      { term: 'overload', means: 'working a muscle harder than it is used to so that it adapts' },
      { term: 'repetition maximum (RM)', means: 'the heaviest load you can lift for a given number of reps' },
      { term: 'closed chain', means: 'an exercise in which the foot or hand stays planted, like a squat' },
    ],
    homework: {
      deed: 'Do a stretch and a strength set, and write the dose',
      how: 'Choose a calf stretch and a sit-to-stand from a chair. Hold the stretch 30 seconds, three times each side. Do 2 sets of 10 sit-to-stands. Write the dose and notice what you feel, and where, in the muscles. Do it again tomorrow and see if you can add one rep.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pt201-3',
    title: 'Balance and walking training',
    minutes: 14,
    goals: [
      'Name the systems that keep a person balanced',
      'Use a timed test and a progression plan for balance',
      'Set up a cane and teach the stairs rule',
    ],
    steps: [
      {
        say: 'About one in four adults over 65 falls every year. Balance and walking training is how therapy cuts those numbers.',
        board: {
          title: 'Balance and walking training',
          lines: ['What keeps us upright', 'Testing and progressing balance', 'Canes, walkers and stairs'],
        },
      },
      {
        say: 'Balance is not one thing. The brain blends three kinds of information, then tells muscles to react. If one fails, the others pick up the slack.',
        board: {
          title: 'The balance inputs',
          lines: [
            'Vision: where the world is',
            'Vestibular: the inner ear’s sense of head motion',
            'Somatosensation: touch and joint sense from feet and legs',
            'Plus muscles strong and fast enough to react',
          ],
        },
      },
      { say: 'Weak hips and ankles matter too. Strong legs are what let a person catch a stumble, so strengthening is part of every balance plan.' },
      { say: 'That tells you how to treat it. Train the inputs the patient has, make the muscles stronger, and make the reactions faster.' },
      {
        say: 'First, test. One simple test: Timed Up and Go, or TUG. The patient stands from a chair, walks three meters, turns, returns, and sits. You time it.',
        board: {
          title: 'Two quick tests',
          lines: [
            'TUG: stand, walk 3 m, turn, back, sit',
            '12 seconds or longer: higher risk of falling (CDC)',
            'Single-leg stand: under 5 seconds is linked to more falls',
            'Same chair, same instruction, each time',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Alvarez finishes the TUG in 14 seconds. What does the result suggest?',
          replies: [
            'He is at the safe level, so no action is needed',
            'He is slower than the 12-second marker, so a fall-risk plan makes sense',
            'The test cannot be used with older adults',
          ],
          right: 1,
          why: '12 seconds or more is the CDC’s marker for a higher fall risk, and he took 14. It does not prove he will fall, but it justifies balance work and a closer look.',
        },
      },
      {
        say: 'To train balance, make it a little harder in one way at a time. The board lists the dials you can turn.',
        board: {
          title: 'Progressing balance',
          lines: [
            'Narrow the base: feet apart, together, one ahead, one leg',
            'Change the surface: floor, then cushion or foam',
            'Remove a sense: eyes open, then closed (carefully)',
            'Add movement, then add a task, such as counting',
          ],
        },
      },
      { say: 'The right level of difficulty has some sway but full recovery. If he cannot recover, it is too hard. If nothing wobbles, it is too easy.' },
      { say: 'Turn only ONE dial at a time. Stay safe: gait belt on, stand beside him, a counter or the bars within reach. Challenge him, never let him fall.' },
      {
        check: {
          ask: 'A patient stands with feet together, eyes open, steady for 30 seconds. What is the best next step?',
          replies: [
            'Foam, eyes closed and one leg at once',
            'End balance training',
            'Move his feet into a semi-tandem stance, one foot slightly ahead',
            'Ask him to walk away',
          ],
          right: 2,
          why: 'Narrowing the base is one small change, and he can try it safely. Stacking three hard changes together can topple him and teaches nothing.',
        },
      },
      {
        say: 'Walking aids. A cane goes in the hand opposite the weaker or painful leg, because that is how the body naturally swings its arms and legs.',
        board: {
          title: 'The cane',
          lines: [
            'Hold it in the hand OPPOSITE the weaker leg',
            'Top of the cane at the wrist crease, elbow slightly bent',
            'Move the cane with the weaker leg',
            'Walker: move it, step the weaker leg in, then the other',
          ],
        },
      },
      {
        say: 'Stairs have an old rule. Going up, lead with the good leg. Going down, lead with the weaker one. "Up with the good, down with the bad."',
        board: {
          title: 'Stairs',
          lines: [
            'Up: the stronger leg steps first',
            'Down: the weaker leg steps first',
            'The cane moves with the weaker leg. Use a rail if there is one',
            'Guard behind and below going up, in front going down',
          ],
        },
      },
      {
        lab: {
          title: 'Balance, cane and steps with Walt',
          at: 1,
          intro: 'Come to the parallel bars. Walt will do a short balance sequence and then be fitted with a cane. Guard him as we go, a hand near the belt.',
          steps: [
            {
              do: 'Stand with feet together, eyes open',
              see: 'Walt holds for thirty seconds with only a small sway. He lets go of the bars and smiles.',
            },
            {
              do: 'Move into a tandem stance',
              see: 'One foot directly in front of the other, heel to toe. He sways sooner and one hand floats toward the bar. After ten seconds, he steps out.',
            },
            {
              do: 'Choose where to stand',
              ask: 'Where do you stand to guard him?',
              replies: [
                'Right beside him, slightly behind, a hand near the belt',
                'Across the room, watching',
                'Directly in front, holding his hands',
              ],
              right: 0,
              why: 'Close, slightly behind, and ready at the belt, you can catch a stumble. Standing far away or in front leaves him without help.',
            },
            {
              do: 'Fit a cane for his right knee',
              ask: 'Walt had his right knee replaced. Which hand holds the cane?',
              replies: ['His right hand', 'His left hand', 'Either one'],
              right: 1,
              why: 'The cane goes opposite the weaker leg: left hand for a right knee. The cane then shares the load as the right leg takes weight.',
            },
            {
              do: 'Practice the steps',
              ask: 'Walt goes up a practice step. Which leg moves first?',
              replies: ['The right (weaker) leg', 'The left (stronger) leg'],
              right: 1,
              why: 'Up with the good: the stronger left leg lifts him, and the right follows. Going down, the weaker right leg steps first.',
            },
          ],
          record: 'In your own words: why do we change one balance challenge at a time?',
          after: 'Safe, steady challenges are what make a nervous patient confident. That is a lot of therapy in one short sequence.',
        },
      },
      {
        solve: {
          title: 'Progress on the TUG',
          prompt: 'Mrs. Chen’s first TUG time was 18 seconds. Six weeks later it is 13.5 seconds. By what percent did her time drop?',
          answer: 25,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Find how many seconds faster she is: 18 minus 13.5.',
            'She improved 4.5 seconds. Divide by her first time, 18, and multiply by 100.',
          ],
          solution: '18 − 13.5 = 4.5 seconds. 4.5 ÷ 18 = 0.25, which is 25%. She is still above the 12-second marker, so the work continues.',
          after: 'Numbers like these show a patient that she is improving even when it does not feel like it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four ways you can make a balance exercise harder.',
          example: 'Narrower base, softer surface, eyes closed, add movement or a task.',
        },
      },
      { pause: PAUSE },
      { say: 'Fear of falling is part of the problem. Patients who fear it move less and get weaker. Each success in therapy rebuilds confidence.' },
      { say: 'Last lesson: put it all on paper so the patient can do it at home without you.' },
    ],
    recap: [
      'Balance uses vision, the inner ear and the feel from feet and joints, plus muscles that react quickly.',
      'TUG of 12 seconds or more marks a higher fall risk in older adults.',
      'Progress balance by narrowing the base, softening the surface, removing a sense, then adding movement or a task, one at a time.',
      'Cane in the hand opposite the weaker leg. Stairs: up with the good, down with the bad.',
    ],
    words: [
      { term: 'vestibular system', means: 'the inner ear’s sense of head motion and position' },
      { term: 'somatosensation', means: 'touch and joint-position sense from the body' },
      { term: 'Timed Up and Go (TUG)', means: 'a test: stand, walk 3 meters, turn, return and sit, timed' },
      { term: 'base of support', means: 'the area under and between the feet' },
      { term: 'tandem stance', means: 'standing with one foot directly in front of the other, heel to toe' },
      { term: 'assistive device', means: 'a cane, walker or other aid that helps a person walk' },
    ],
    homework: {
      deed: 'Try a balance progression at home, with a counter nearby',
      how: 'Stand by a kitchen counter within reach. Try feet together for 30 seconds, then one foot slightly ahead, then heel to toe, resting between. Write the longest time you reached. Then do the three-meter Timed Up and Go on yourself with a stopwatch. If you feel unsteady, stop.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pt201-4',
    title: 'Writing a home exercise program',
    minutes: 14,
    goals: [
      'Write a clear, safe home exercise program',
      'Give each exercise a dose in sets, repetitions and days',
      'Plan how to progress a program over the weeks',
    ],
    steps: [
      {
        say: 'A patient may see you for an hour or two a week. The other hundred-plus waking hours are where the home program does its work.',
        board: {
          title: 'Writing a home exercise program',
          lines: ['What a good program contains', 'A dose, and safety rules', 'How to progress it'],
        },
      },
      { say: 'The trouble: many people skip their exercises. They forget, do not understand, find them too many, or see no point. We write programs to fix that.' },
      {
        say: 'A good program is small and clear. A handful of exercises, each matched to the goal, each simple enough to do alone.',
        board: {
          title: 'A good home program',
          lines: [
            'A few exercises: about three to six',
            'Each tied to the patient’s goal',
            'Easy to do alone, with little equipment',
            'Clear pictures or steps, a dose and a safety line',
          ],
        },
      },
      {
        say: 'Every exercise needs a dose. A handy way to remember it is FITT: how often, how hard, how long, and what kind.',
        board: {
          title: 'FITT: the dose',
          lines: [
            'Frequency: how many days, or times a day',
            'Intensity: how hard (load, hold, effort)',
            'Time: sets and reps, or minutes',
            'Type: which exercise',
          ],
        },
      },
      {
        say: 'A complete card for one exercise reads like this. Each line answers a question the patient would otherwise guess at.',
        board: {
          title: 'Heel raises',
          lines: [
            'Stand at the counter, hands on it',
            'Rise onto your toes, lower slowly',
            '2 sets of 10, with a minute rest between',
            'Once a day, 5 days a week',
            'Stop for sharp pain, dizziness or chest pain',
          ],
        },
      },
      {
        check: {
          ask: 'Which instruction contains a complete dose?',
          replies: [
            'Do these exercises often',
            'Heel raises: 2 sets of 10, once a day, 5 days a week',
            'Do heel raises until you feel tired',
            'Do what we practiced',
          ],
          right: 1,
          why: 'It says the exercise, the sets and reps, and how often. The others leave the patient to guess how much, which is how programs fail or hurt.',
        },
      },
      {
        say: 'Safety goes on the card too. Tell patients which feelings are fine and which are not.',
        board: {
          title: 'Pain and stop signs',
          lines: [
            'Muscle effort or mild soreness: usually fine',
            'Sharp or sudden pain: stop',
            'Pain still worse the next morning: do less, then call',
            'Dizziness, chest pain, trouble breathing: stop, get help',
            'After surgery: new calf swelling or pain, call right away',
          ],
        },
      },
      { say: 'Fit the program to the real home: the stairs they have, the equipment on hand, the time they can give. A program that does not fit gets dropped.' },
      { say: 'To help patients keep going, tie the exercises to something they already do. "After you brush your teeth." A simple checklist on the fridge helps too.' },
      { say: 'Use positive cues: say what to do, such as "squeeze and lift", more than what not to do. Short and simple works best.' },
      { say: 'Teach each exercise and have the patient show it back. Give it in writing, with a picture or a video, so they are not working from memory.' },
      {
        say: 'And plan the future. Patients get stronger, so the program has to change. Change ONE thing at a time, and check in after a week or two.',
        board: {
          title: 'Progression ladder',
          lines: [
            'More reps',
            'More sets, or a longer hold',
            'More load or a harder version',
            'A more complex movement',
            'One change at a time, then recheck',
          ],
        },
      },
      {
        check: {
          ask: 'After two weeks, a patient says the heel raises are now easy. What do you do first?',
          replies: [
            'Drop the exercise',
            'Add one small step, such as a third set or a slower lowering, and recheck',
            'Change every exercise on the card',
            'Tell her to do 100 a day',
          ],
          right: 1,
          why: 'One small change keeps the exercise challenging and lets you see its effect. Huge jumps or a total rewrite risk injury and confuse the patient.',
        },
      },
      {
        lab: {
          title: 'Teaching a bridge to Priya',
          at: 2,
          intro: 'Come to the treatment table. Priya will play a patient learning the bridge exercise, and you will teach and correct her.',
          steps: [
            {
              do: 'Show the bridge',
              see: 'You lie on your back, knees bent, feet flat. You tighten your buttocks, lift your hips until shoulders, hips and knees make a straight line, hold, and lower.',
            },
            {
              do: 'Let Priya try it',
              see: 'Priya lifts, but she arches her lower back and holds her breath. Her hips are high, but her ribs flare up.',
            },
            {
              do: 'Give a correction',
              ask: 'What cue helps most?',
              replies: [
                'Squeeze your buttocks, lift until your body is a straight line, and keep breathing',
                'Lift as high as you can',
                'Hold your breath so you stay still',
              ],
              right: 0,
              why: 'A short, positive cue tells her what to do. Lifting as high as possible encourages the back arch. Breath-holding raises blood pressure, so we want breathing.',
            },
            {
              do: 'Check her understanding',
              see: 'Priya repeats it back: "I lie on my back, squeeze, lift to a straight line, breathe, and lower." Then she says she will do "as many as I can" each day.',
            },
            {
              do: 'Write the dose',
              ask: 'What do you say to "as many as I can"?',
              replies: [
                'That is fine, keep it open',
                'Write it exactly: 2 sets of 10, hold 3 seconds, once a day',
                'Do 50 so you get strong faster',
              ],
              right: 1,
              why: 'A specific dose protects her from doing too little or too much, and gives you a number to progress. "As many as I can" cannot be tracked.',
            },
          ],
          record: 'In your own words: why is a cue like "squeeze and lift to a straight line" better than a long explanation?',
          after: 'Short cues, teach-back, and an exact dose: that is what turns a good exercise into a good program.',
        },
      },
      {
        solve: {
          title: 'Counting the work',
          prompt: 'A card says: heel raises, 2 sets of 15, twice a day, 5 days a week. How many heel raises is that in one week?',
          answer: 300,
          unit: 'reps',
          hints: [
            'Reps in one session: 2 sets of 15.',
            '30 reps a session, twice a day is 60 a day. Multiply by 5 days.',
          ],
          solution: '2 × 15 = 30 reps per session. Twice a day = 60 a day. 60 × 5 days = 300 reps a week.',
          after: 'Multiply the card out. If the number looks like too much for a real person, trim it.',
        },
      },
      {
        code: {
          title: 'Write Walt’s home card',
          kind: 'write',
          prompt: 'Write a home card for ONE exercise for Walt, who is recovering from a knee replacement. Give the steps, the dose and when to stop. Use plain words.',
          starter: '',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Gives a number of sets or times', uses: '\\b(sets?|times|reps?)\\b', flags: 'i' },
            { name: 'Says how often', uses: 'once|twice|daily|every day|a day|days a week|per day', flags: 'i' },
            { name: 'Tells him when to stop', uses: 'stop|call' , flags: 'i' },
            { name: 'Avoids the jargon', lacks: 'repetition|bilateral|extension|flexion', flags: 'i' },
          ],
          hints: [
            'Pick one exercise, such as sit-to-stand or sliding the heel in. Say how to do it in two or three short steps.',
            'Then add: how many sets and reps, how often, and one line about when to stop.',
          ],
          solution: 'Sit to stand. Sit in a sturdy chair with your feet flat. Lean forward and stand up slowly, then sit down slowly. Do 2 sets of 8, with a short rest between. Do this once a day, 5 days a week. Stop and call me if you feel sharp pain, dizziness or calf swelling.',
          review: 'Look for a safe, clear card: steps in plain words, a real dose, how often, and a stop rule. It should read as if a patient could follow it alone.',
          after: 'If you could hand that to a stranger and know they would do it right, it works.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the five parts of a good card for one exercise?',
          example: 'Name, steps, dose, how often, and when to stop.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the loop of therapeutic exercise: measure, choose, dose, teach, and progress. Next up, PT 301 puts it to work on real injuries.' },
    ],
    recap: [
      'A good home program is short, tied to the goal, and simple enough to do alone.',
      'Give every exercise a dose with FITT: frequency, intensity, time and type.',
      'Teach it, have the patient show it back, and put it in writing with a picture. Include stop rules.',
      'Progress one variable at a time: reps, sets, hold, load, or difficulty. Recheck in a week or two.',
    ],
    words: [
      { term: 'home exercise program (HEP)', means: 'the written exercises a patient does on their own between visits' },
      { term: 'FITT', means: 'frequency, intensity, time and type: the parts of an exercise dose' },
      { term: 'dose', means: 'how much of an exercise to do: sets, reps, holds and days' },
      { term: 'adherence', means: 'how well a patient follows the program' },
      { term: 'progression', means: 'making the program harder step by step as the patient improves' },
      { term: 'cue', means: 'a short instruction that tells the patient how to do the movement' },
    ],
    homework: {
      deed: 'Write a one-page home program for a friend or yourself',
      how: 'Choose a goal, such as stronger legs or better balance. Write three exercises with the steps, a dose for each (sets, reps, days a week), and a stop line. Ask someone to follow it for three days and tell you what was unclear. Rewrite one line that confused them.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Where does the fulcrum of the goniometer go when you measure knee bending?',
    replies: ['Over the outer side of the knee joint', 'On the center of the kneecap', 'At the ankle bone', 'On the hip'],
    right: 0,
    why: 'The fulcrum sits on the joint’s axis, the outer side of the knee. The two arms then line up with the thigh and the shin.',
  },
  {
    ask: 'A knee cannot straighten the last 5 degrees and bends to 110. How is the range written?',
    replies: ['0 to 110', '5 to 110', '110 to 5', '5 to 105'],
    right: 1,
    why: 'Motion starts at 5 and ends at 110. Writing 0 would hide the missing extension.',
  },
  {
    ask: 'A patient lifts her arm fully against gravity but gives way at the lightest push. What muscle grade is this?',
    replies: ['2 out of 5', '5 out of 5', '3 out of 5', '4 out of 5'],
    right: 2,
    why: 'Full range against gravity without resistance is grade 3. Grade 4 would hold against a moderate push.',
  },
  {
    ask: 'What is a sound way to do a static hamstring stretch?',
    replies: ['Bounce at the end of the range', 'Push into sharp pain for five seconds', 'Hold until the leg tingles', 'Hold at mild tension for about 30 seconds, breathe, repeat 2 to 4 times'],
    right: 3,
    why: 'Mild steady tension, a hold, and a few repeats lengthens the muscle. Bouncing, sharp pain and tingling are signs of overdoing it.',
  },
  {
    ask: 'A man slowly lowers himself down the last step of a staircase. How are his thigh muscles working?',
    replies: ['Isometrically only', 'Eccentrically', 'Concentrically', 'Not at all'],
    right: 1,
    why: 'They lengthen while holding his weight, controlling the descent. That is eccentric work.',
  },
  {
    ask: 'A patient’s goal is 10 reps. Her last set was 12 on two visits in a row. What should you do?',
    replies: ['Keep the same load for a month', 'Halve the load', 'Add a small amount of load, about 5 to 10 percent', 'Add 20 more reps'],
    right: 2,
    why: 'The two-for-two rule says the load is now too easy, and a small increase keeps the challenge safe.',
  },
  {
    ask: 'Which set of information does the brain use to keep balance?',
    replies: ['Hearing, smell and taste', 'Vision, taste and touch', 'Muscle size only', 'Vision, the inner ear, and the feel of the feet and joints'],
    right: 3,
    why: 'Vision, the vestibular system and somatosensation are the three inputs. Muscles then react to them.',
  },
  {
    ask: 'Mr. Lee had his left hip replaced. In which hand does he hold his cane?',
    replies: ['His right hand', 'His left hand', 'Either one is the same', 'He should not use a cane'],
    right: 0,
    why: 'The cane goes in the hand opposite the weaker side. It moves with the weaker leg and shares the load.',
  },
  {
    ask: 'A patient stands steadily with feet together, eyes open, for 30 seconds. What is a good next step?',
    replies: ['Foam, eyes closed and one leg all at once', 'Stop balance training', 'Move to a semi-tandem stance, changing one thing', 'Walk away and let her try'],
    right: 2,
    why: 'Narrowing the base is one safe small change. Stacking several hard changes risks a fall.',
  },
  {
    ask: 'Which instruction is a complete dose for a home exercise?',
    replies: ['Do these often', 'Heel raises: 2 sets of 10, once a day, 5 days a week', 'Do heel raises until you are tired', 'Do what we practiced'],
    right: 1,
    why: 'It names the exercise, the sets and reps, and how often. The others leave the patient to guess.',
  },
];
