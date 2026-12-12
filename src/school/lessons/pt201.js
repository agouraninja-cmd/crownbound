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

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pt201-5',
    title: 'Measuring with confidence: catching the errors',
    minutes: 13,
    goals: [
      'Measure shoulder flexion with a goniometer',
      'Spot the substitutions and tester errors that fake a number',
      'Decide whether a change is real or measurement noise',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In lesson one you measured Walt’s knee. Today: a harder joint, the errors people really make, and how to trust a change.',
        board: {
          title: 'Measuring with confidence',
          lines: ['Shoulder flexion, measured right', 'The mistakes that fake a number', 'Is the change real, or noise?'],
        },
      },
      {
        say: 'The shoulder is harder than the knee. The arm can borrow motion from the back and the shoulder blade, so set the patient up with care.',
        board: {
          title: 'Shoulder flexion',
          lines: [
            'On the back, knees bent, low back flat on the table',
            'Fulcrum: side of the shoulder, just below the bony tip',
            'Stationary arm: along the side of the trunk',
            'Moving arm: along the upper arm toward the elbow',
            'Normal: about 0 to 180 degrees',
          ],
        },
      },
      { say: 'The most common error is a cheat the patient does not know they are doing. We call it substitution: the body borrows motion from somewhere else.' },
      {
        say: 'Learn the usual ones, and watch the whole body, not just the limb you are measuring.',
        board: {
          title: 'Common substitutions',
          lines: [
            'Shoulder flexion: the low back arches',
            'Shoulder abduction: the trunk leans or the shoulder hikes',
            'Hip flexion: the pelvis tilts back',
            'Knee bend lying down: the hip lifts or rolls',
          ],
        },
      },
      {
        check: {
          ask: 'A patient lifts his arm to 170 degrees, but his low back arches off the table. What is going on?',
          replies: [
            'His shoulder is unusually flexible',
            'His back is adding motion, so the true shoulder number is lower',
            'The goniometer is broken',
          ],
          right: 1,
          why: 'The arch tilts the whole trunk back, and the arm looks higher than the shoulder really moved. Cue a flat back and measure again.',
        },
      },
      {
        say: 'Testers make errors too. These five turn up in real clinics every week.',
        board: {
          title: 'Tester errors',
          lines: [
            'The fulcrum drifts off the joint as the limb moves',
            'Reading the wrong scale on the dial',
            'A different position from last visit',
            'Guessing landmarks through thick clothing',
            'Writing the number later, from memory',
          ],
        },
      },
      { say: 'Write the method in the note every time: position, side, active or passive. Then anyone can repeat it, including you next week.' },
      { say: 'Now, is a change real? Every measurement has error. For one careful tester with a goniometer, it is about 5 degrees. Between two testers, more.' },
      {
        say: 'The smallest change bigger than the error is called the minimal detectable change. Below it, you cannot tell progress from noise.',
        board: {
          title: 'Real change, or noise?',
          lines: [
            'Same tester, same method: about 5 degrees of noise',
            'Different testers: often 5 to 10 degrees',
            'A change bigger than the noise: likely real',
            'Measure three times and use the average',
          ],
        },
      },
      {
        lab: {
          title: 'Measuring Dana’s shoulder',
          at: 2,
          intro: 'Come to the treatment table. Dana, 52, has a stiff right shoulder. She lies on her back. Let’s measure flexion and catch any cheating.',
          steps: [
            {
              do: 'Set her up',
              see: 'Knees bent, feet flat, low back resting on the table. You find the bony tip of her shoulder and set the fulcrum just below it, on the side.',
            },
            {
              do: 'Ask her to raise her arm overhead',
              see: 'Her arm rises. Near the top, her low back lifts off the table and her ribs flare. The goniometer reads 150 degrees.',
            },
            {
              do: 'Decide what to do',
              ask: 'Her back arched at the top. What do you do?',
              replies: ['Record 150 and move on', 'Cue her to keep her back flat, then measure again', 'Push her arm higher'],
              right: 1,
              why: 'The arch added motion that was not her shoulder. A cue to keep the ribs down and the back flat makes the number her shoulder’s alone.',
            },
            {
              do: 'Measure three times, back flat',
              see: 'With her ribs down and her back flat, the arm stops earlier. You read 138, then 136, then 140 degrees.',
            },
            {
              do: 'Choose the number to record',
              ask: 'Three readings: 138, 136 and 140. What do you record?',
              replies: ['140, her best', '138, the average', '136, her worst'],
              right: 1,
              why: 'The average smooths out small errors. Write the method beside it: on her back, knees bent, back flat, active.',
            },
          ],
          record: 'In your own words: how did you spot the substitution, and how did you stop it?',
          after: 'That one cue changed the number by 12 degrees. Without it, next week’s "progress" could have been her back, not her shoulder.',
        },
      },
      {
        check: {
          ask: 'Last week you measured a knee bend of 102 degrees. Today, the same way, it is 105. What do you tell the patient?',
          replies: [
            'You gained 3 degrees: great progress',
            'That is within measurement error, so we will look again next week',
            'You are getting worse',
          ],
          right: 1,
          why: 'Three degrees is inside the roughly 5 degrees of error. Honest numbers keep trust. A trend over a few visits will show the truth.',
        },
      },
      {
        solve: {
          title: 'Percent of normal',
          prompt: 'Normal shoulder flexion is about 180 degrees. Two weeks later, Dana reaches 153 degrees with her back flat. What percent of normal is that, to the nearest whole percent?',
          answer: 85,
          unit: '%',
          hints: [
            'Divide her number by the normal number.',
            '153 ÷ 180 = 0.85. Turn that into a percent.',
          ],
          solution: '153 ÷ 180 = 0.85, so 85% of normal. She has gone from 138 to 153, a 15-degree gain, which is well past the 5 degrees of error.',
          after: 'A percent of normal is easy for a patient to understand. Compare to her other shoulder, too.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list three errors that can fake a range-of-motion number, and one fix for each.',
          example: 'Back arches: cue a flat back. Fulcrum drifts: recheck it at the end. Different position: write the position down.',
        },
      },
      { pause: PAUSE },
      { say: 'Strength tests have the same traps. A patient can lean, twist or hold her breath to win a muscle test. Watch the whole body.' },
      { say: 'Use the same tool each visit too. A phone app and a goniometer can differ by a few degrees on the same arm.' },
      { say: 'And measure the other side first. A "limited" 160 degrees may be normal for her if the good shoulder reaches only 165.' },
      { say: 'Next, we put the same care into dosing strength: how to choose a load, rate the effort, and breathe.' },
    ],
    recap: [
      'Set up the same way every time and write the method: position, side, active or passive.',
      'Watch for substitution: the back, pelvis or shoulder blade adding motion that is not the joint’s.',
      'One careful tester has about 5 degrees of error. Smaller changes are not yet proof of progress.',
      'Measure three times and use the average. Compare with the other side.',
    ],
    words: [
      { term: 'substitution', means: 'motion borrowed from another body part that makes a joint look like it moves more' },
      { term: 'measurement error', means: 'the normal scatter between repeated measurements of the same thing' },
      { term: 'minimal detectable change (MDC)', means: 'the smallest change larger than measurement error, so likely real' },
      { term: 'landmark', means: 'a bony point used to line up a measuring tool the same way each time' },
      { term: 'shoulder flexion', means: 'raising the arm forward and up overhead' },
    ],
    homework: {
      deed: 'Measure your own shoulder three times and log the average',
      how: '1. Use a free phone goniometer or inclinometer app. 2. Lie on your back, knees bent, low back flat. Raise one arm overhead as far as is comfortable, and measure it with the phone on your upper arm. 3. Do three tries on each side and average them. 4. Do one more try letting your back arch, and write the difference. Save the log with the date and the setup.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pt201-6',
    title: 'Dosing strength: load, effort and breathing',
    minutes: 13,
    goals: [
      'Estimate a starting load without testing a true maximum',
      'Use RPE and reps in reserve to set and check effort',
      'Catch the common mistakes: momentum, breath holding and too light a load',
    ],
    steps: [
      {
        say: 'In lesson two you learned the dose: one to three sets of eight to twelve. Today you practice choosing the load and catching the mistakes.',
        board: {
          title: 'Dosing strength',
          lines: ['Find a load without a max lift', 'Rate the effort: RPE and reps in reserve', 'Form, tempo and breathing'],
        },
      },
      { say: 'Few patients should try a true one-rep max. It is risky after an injury and tells you little. Estimate it from a set of more reps instead.' },
      {
        say: 'One common estimate is the Epley formula. Have the patient do a load they can lift three to ten times, then do the math.',
        board: {
          title: 'Estimating a one-rep max',
          lines: [
            'Pick a load they can lift 3 to 10 times, good form',
            'Epley: 1RM = load × (1 + reps ÷ 30)',
            'Estimates get rough above about 10 reps',
            'Then train at a share of it, or by effort',
          ],
        },
      },
      {
        say: 'Effort is the other half of the dose. Two simple scales let the patient tell you how hard it was.',
        board: {
          title: 'Effort scales',
          lines: [
            'RPE 0 to 10: 0 is rest, 10 is the hardest possible',
            'Strength sets: often RPE 6 to 8 on the last rep',
            'Reps in reserve (RIR): reps left in the tank',
            'RIR 2 means "I could have done two more"',
          ],
        },
      },
      {
        check: {
          ask: 'A patient finishes 10 squats and says she could have done about 3 more. What is her reps in reserve?',
          replies: ['10', '3', '13', '0'],
          right: 1,
          why: 'Reps in reserve is how many more she could have done with good form: 3. That is a moderate effort, about RPE 7.',
        },
      },
      { say: 'Asking "how many more could you do?" works with almost anyone. It is free, fast, and much safer than testing a maximum.' },
      { say: 'For most adults, U.S. guidelines advise muscle-strengthening work on two or more days a week, for all the major muscle groups.' },
      {
        say: 'Now the mistakes. You will see every one of these in a real gym or clinic.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'A load so light that nothing adapts',
            'Speed and momentum doing the work',
            'Holding the breath and straining',
            'Chasing pain as proof of hard work',
            'Letting the strong side do the job',
          ],
        },
      },
      { say: 'Straining with the breath held is the Valsalva maneuver. It drives blood pressure up sharply. Cue: breathe out as you lift, in as you lower.' },
      {
        say: 'Tempo removes the bounce. Count the reps out loud, and the patient cannot cheat with speed.',
        board: {
          title: 'Tempo',
          lines: [
            'Count it: 2 seconds up, 2 seconds down',
            'A slower lowering adds eccentric work',
            'A pause at the hardest point removes bounce',
            'Same tempo every set, so sets can be compared',
          ],
        },
      },
      {
        lab: {
          title: 'Coaching Marcus’s sit-to-stand',
          at: 0,
          intro: 'Come to the demonstration table. Marcus, 61, wants stronger legs for hiking. Watch his sit-to-stand and fix what you see.',
          steps: [
            {
              do: 'Watch his first set',
              see: 'Marcus rocks back, throws his trunk forward and pops up. He drops back into the chair with a thump. His face goes red by rep 8.',
            },
            {
              do: 'Choose the first fix',
              ask: 'What is the most important fix first?',
              replies: [
                'Breathe out as he stands, and lower slowly to a count of two',
                'Add a heavy weight right away',
                'Do the reps faster',
              ],
              right: 0,
              why: 'The red face says he is holding his breath, and the thump says he has no control on the way down. Breathing and a slow lowering fix both. Load waits.',
            },
            {
              do: 'Watch the coached set',
              see: 'He breathes out as he rises, pauses standing, and sits in two seconds. He does 12 and says he could do about 4 more.',
            },
            {
              do: 'Choose the next step',
              ask: 'He has 4 reps in reserve after 12 reps. What do you change?',
              replies: [
                'Nothing, it is perfect',
                'Make it harder: hold a weight at the chest, or use a lower seat',
                'Stop strength work for now',
              ],
              right: 1,
              why: 'Four in reserve is easy for strength work. A light weight or a lower seat brings the last reps to about RPE 7 or 8.',
            },
          ],
          record: 'In your own words: what told you Marcus was holding his breath?',
          after: 'Notice the order: control and breathing first, load second. Get that order right and most problems never start.',
        },
      },
      {
        solve: {
          title: 'Estimate a one-rep max',
          prompt: 'On the leg press, Marcus does 8 good reps with 120 lb, and then cannot do another. Estimate his one-rep max with the Epley formula: `1RM = load × (1 + reps ÷ 30)`. Round to the nearest pound.',
          answer: 152,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            'First work out reps ÷ 30: 8 ÷ 30.',
            '8 ÷ 30 = 0.267. Then 120 × 1.267.',
          ],
          solution: '8 ÷ 30 = 0.267. 1 + 0.267 = 1.267. 120 × 1.267 = 152 lb. Training at about 70% of that would be roughly 105 lb.',
          after: 'Remember it is an estimate. Effort ratings on the next sets tell you if it was close.',
        },
      },
      {
        check: {
          ask: 'A patient strains with a red face and holds his breath on every lift. Why does it matter?',
          replies: [
            'It makes the muscle stronger faster',
            'Straining with the breath held spikes blood pressure',
            'It has no effect',
          ],
          right: 1,
          why: 'The Valsalva maneuver raises pressure in the chest and sends blood pressure up sharply. That is a real risk for people with heart disease or high blood pressure.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you choose a starting load for a new patient without testing a true maximum?',
          look: ['reps', 'estimate', 'effort', 'form', 'reserve'],
          model: 'I would have the patient lift a load they can do several times with good form, estimate the max from the reps, and start lighter. Then I would ask how many reps were left in reserve and adjust the load to reach a moderate, hard-but-safe effort.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the dose so the next visit can compare it: load, sets, reps, tempo and effort. "3 × 10 at 20 lb, RPE 7" says it all.' },
      { say: 'If the effort rating climbs from week to week at the same load, ask why: poor sleep, illness, or a flare. Then adjust.' },
      { say: 'Next lesson, the same care for stretching: test, stretch, then test again.' },
    ],
    recap: [
      'Estimate a one-rep max from a set of 3 to 10 reps, such as with Epley: load × (1 + reps ÷ 30).',
      'Set effort with RPE or reps in reserve. Strength sets usually end near RPE 6 to 8.',
      'Breathe out on the effort. Breath-holding under strain sends blood pressure up.',
      'Control and form first, load second. Write load, sets, reps, tempo and effort every time.',
    ],
    words: [
      { term: 'one-repetition maximum (1RM)', means: 'the most weight a person can lift once with good form' },
      { term: 'rating of perceived exertion (RPE)', means: 'a person’s own rating of how hard an effort feels, on a number scale' },
      { term: 'reps in reserve (RIR)', means: 'how many more good reps a person could have done at the end of a set' },
      { term: 'Valsalva maneuver', means: 'straining with the breath held, which raises blood pressure' },
      { term: 'tempo', means: 'the speed of each rep, counted in seconds up, pause and down' },
    ],
    homework: {
      deed: 'Log two strength exercises with RPE and reps in reserve',
      how: '1. Pick two exercises you can do safely at home, such as sit-to-stand from a sturdy chair and a wall push-up. 2. Warm up for five minutes. 3. Do 2 sets of each at a 2-up, 2-down tempo, breathing out on the effort. 4. After each set, write the reps, your RPE from 0 to 10 and your reps in reserve. 5. From your numbers, choose next week’s dose and write it down. Stop short of pain or strain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pt201-7',
    title: 'Stretching that works: test, stretch, retest',
    minutes: 13,
    goals: [
      'Test whether a "tight" muscle is really short before you stretch it',
      'Spot the signs that a pull is a nerve, a joint or an injury instead',
      'Retest after stretching and say honestly what changed',
    ],
    steps: [
      {
        say: 'In lesson two you learned the kinds of stretching. Today you practice deciding when to stretch, and proving that it helped.',
        board: {
          title: 'Stretching that works',
          lines: ['Is it really tight? Test first', 'Choose the stretch and the dose', 'Retest, and spot the cheats'],
        },
      },
      { say: 'Not every stiff feeling is a short muscle. Weakness, pain, a stiff joint or an irritated nerve can all feel "tight". So test before you stretch.' },
      {
        say: 'Here is a hamstring test you can repeat. It holds the hip still, so only the knee and the hamstrings are in play.',
        board: {
          title: 'Active knee extension test',
          lines: [
            'On the back, hip bent to 90 degrees, thigh held there',
            'Straighten the knee as far as it will go',
            'Measure how far short of straight it stops',
            'Results vary a lot: compare sides, and over time',
          ],
        },
      },
      {
        say: 'Then ask whether it is the muscle at all. These signs point somewhere else.',
        board: {
          title: 'Signs it is not the muscle',
          lines: [
            'Tingling, burning or numbness: likely a nerve',
            'The pull changes when the ankle or neck moves: a nerve',
            'A hard, sudden stop: often the joint',
            'Sharp pain at one spot: an injury, not tightness',
          ],
        },
      },
      {
        check: {
          ask: 'During a hamstring stretch, a patient feels tingling down to her foot. What do you do?',
          replies: [
            'Hold longer so it releases',
            'Ease off: tingling suggests a nerve, not a tight muscle',
            'Bounce gently through it',
          ],
          right: 1,
          why: 'Nerves do not like to be stretched hard. Tingling means ease off, note it, and check the nerve rather than push the muscle.',
        },
      },
      {
        say: 'If it is the muscle, dose it. Gains come slowly, over weeks, and fade if the stretching stops.',
        board: {
          title: 'The stretching dose',
          lines: [
            'About 30 seconds a hold, 2 to 4 times',
            'Aim near 60 seconds a muscle in a day, in total',
            'Most days of the week',
            'Gains build over weeks and fade if you stop',
          ],
        },
      },
      { say: 'Before sport, long static holds can cut power a little for a short time. Warm up with dynamic moves then, and keep the long holds for later.' },
      {
        say: 'Like strength work, stretching has its cheats. The body finds the easy way, and the target muscle gets little stretch.',
        board: {
          title: 'Common stretching cheats',
          lines: [
            'Hamstring: rounding the low back instead of hinging',
            'Calf: the heel lifts or the foot turns out',
            'Hip flexor: arching the back instead of tucking',
            'Chest: shrugging the shoulders up',
          ],
        },
      },
      {
        check: {
          ask: 'A man reaches for his toes by rounding his back hard, knees straight. What is mostly happening?',
          replies: [
            'His hamstrings are getting a good stretch',
            'His low back is bending, and the hamstrings get little stretch',
            'Nothing at all is moving',
          ],
          right: 1,
          why: 'Rounding lets the spine do the bending. Hinging at the hips with a flat back puts the stretch where you want it, in the hamstrings.',
        },
      },
      { say: 'Write the stretch like any dose: which stretch, how long, how many, how often. And the stop sign: tingling or sharp pain.' },
      { say: 'Then teach it, watch it done back, and fix the cheat before it becomes a habit.' },
      {
        lab: {
          title: 'Testing and stretching Leo’s hamstrings',
          at: 2,
          intro: 'Come to the treatment table. Leo, 34, is a runner who says his hamstrings are always tight. Let’s test before we stretch.',
          steps: [
            {
              do: 'Test both knees',
              see: 'Hip held at 90 degrees, Leo straightens his right knee. It stops 38 degrees short of straight, with a pull behind the thigh. The left stops 22 short.',
            },
            {
              do: 'Check for a nerve',
              ask: 'Pointing his foot or pulling his toes up does not change the pull at all. What does that suggest?',
              replies: ['A nerve is the problem', 'The muscle itself is the limit', 'His knee joint is fused'],
              right: 1,
              why: 'A nerve’s pull changes with the ankle’s position. When it does not change, a short muscle is the likely limit.',
            },
            {
              do: 'Teach the strap stretch',
              see: 'Leo lies with a strap around his right foot and lifts the straight leg until he feels a mild pull. Back flat, he holds 30 seconds, three times.',
            },
            {
              do: 'Retest the right knee',
              see: 'The right knee now stops 33 degrees short of straight. Leo grins: "Five degrees already."',
            },
            {
              do: 'Read the retest',
              ask: 'From 38 to 33 degrees right after stretching. What can you honestly say?',
              replies: [
                'He is cured',
                'A short-term gain: lasting change takes weeks of stretching',
                'The stretch made it worse',
              ],
              right: 1,
              why: 'Right after a stretch, much of the gain is tolerance to the pull, and 5 degrees is near the error. Lasting change needs weeks. Retest then.',
            },
          ],
          record: 'In your own words: why test, then stretch, then retest?',
          after: 'Test, treat, retest. It is how you know your treatment did anything at all.',
        },
      },
      {
        solve: {
          title: 'A week of stretching',
          prompt: 'Leo stretches each hamstring 3 times for 30 seconds, 6 days a week. How many minutes a week does he spend holding stretches, both legs together?',
          answer: 18,
          unit: 'minutes',
          hints: [
            'One leg, one day: 3 × 30 seconds. Then double it for both legs.',
            '180 seconds a day is 3 minutes. Multiply by 6 days.',
          ],
          solution: '3 × 30 = 90 seconds per leg per day. Both legs: 180 seconds = 3 minutes a day. 3 × 6 days = 18 minutes a week.',
          after: 'Eighteen minutes a week. A dose a busy runner can actually keep.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name two signs that a "tight" feeling is not a short muscle, and what you would do instead.',
          example: 'Tingling means a nerve: ease off. A hard stop means a joint: do not force it.',
        },
      },
      { pause: PAUSE },
      { say: 'Stretching and strengthening often go together. A muscle holds new range better when it is strong through that range.' },
      { say: 'After surgery or an injury, check the surgeon’s or the PT’s limits before any stretch. Some new joints and repairs must not be pushed.' },
      { say: 'Next, balance: two tests that predict falls, and how to check your own plan before it leaves your hands.' },
    ],
    recap: [
      'Test before you stretch: a "tight" feeling can be weakness, a joint, a nerve or an injury.',
      'Tingling or a pull that changes with the ankle or neck points to a nerve. Ease off.',
      'Stretch dose: about 30 seconds, 2 to 4 times, near 60 seconds a muscle a day, most days.',
      'Retest after stretching. Quick gains are partly tolerance; lasting change takes weeks.',
    ],
    words: [
      { term: 'active knee extension test', means: 'a hamstring test: hip held at 90 degrees, the knee straightened as far as it goes' },
      { term: 'neural tension', means: 'a nerve being pulled tight, often felt as tingling or burning' },
      { term: 'stretch tolerance', means: 'how much pull a person accepts; it rises quickly and makes early gains look bigger' },
      { term: 'dynamic warm-up', means: 'controlled movements through the range to prepare for activity' },
      { term: 'test-retest', means: 'measuring before and after a treatment, the same way, to see its effect' },
    ],
    homework: {
      deed: 'Test, stretch and retest your own hamstrings, and log it',
      how: '1. Lie on your back, hold one thigh straight up with your hands, and straighten the knee as far as it goes without pain. 2. Measure how far short of straight it stops with a phone app or a helper, on both sides. 3. Stretch each hamstring 3 times for 30 seconds with a towel or strap, back flat. 4. Retest and log all the numbers. Stop for tingling or sharp pain. Put a retest date two weeks out on your calendar.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pt201-8',
    title: 'Balance tests and checking your own plan',
    minutes: 14,
    goals: [
      'Run the 30-second chair stand and the 4-stage balance test',
      'Turn test results into the right exercise level',
      'Check a plan for safety and clarity before it leaves your hands',
    ],
    steps: [
      {
        say: 'In lesson three you used the TUG and the balance dials. Today: two more tests, and a way to check your own plans.',
        board: {
          title: 'Balance tests and your own plan',
          lines: ['The 30-second chair stand', 'The 4-stage balance test', 'Check a plan before you use it'],
        },
      },
      { say: 'Both tests come from STEADI, a free fall-prevention toolkit from the CDC, the U.S. Centers for Disease Control and Prevention.' },
      {
        say: 'The chair stand tests leg strength, which is what lets a person catch a stumble and get up from a chair.',
        board: {
          title: '30-second chair stand',
          lines: [
            'A chair about 17 inches high, against a wall',
            'Arms crossed on the chest',
            'Count full stands in 30 seconds',
            'Below average for age points to fall risk',
            'Ages 70–74: below 12 for men, below 10 for women',
          ],
        },
      },
      {
        check: {
          ask: 'A 72-year-old woman does 8 full stands in 30 seconds. What does that suggest?',
          replies: [
            'Above average for her age',
            'Below average, so leg strength is part of her fall risk',
            'The test does not apply to women',
          ],
          right: 1,
          why: 'For women aged 70 to 74, under 10 stands is below average. Weak legs are one of the risks you can actually train.',
        },
      },
      {
        say: 'The 4-stage balance test narrows the base step by step. Each stage is held for 10 seconds, without help.',
        board: {
          title: 'The 4-stage balance test',
          lines: [
            '1: feet side by side',
            '2: one foot half ahead (semi-tandem)',
            '3: heel to toe (tandem)',
            '4: stand on one leg',
            'Cannot hold tandem 10 seconds: higher fall risk',
          ],
        },
      },
      { say: 'Stand beside the person, close enough to catch, and stop at the first stage they cannot hold. Do not hold them up during it.' },
      { say: 'Use the same chair, the same words and the same counting every time, or a change in the result means nothing.' },
      { say: 'Tests point to the plan. A low chair-stand count says train the legs. A failed tandem stance says train a narrow base.' },
      {
        lab: {
          title: 'Balance tests with Ruth',
          at: 1,
          intro: 'Come to the parallel bars. Ruth, 76, has tripped twice this year. Gait belt on. You run her chair stand and her 4-stage test.',
          steps: [
            {
              do: 'Run the chair stand',
              see: 'Arms crossed, Ruth stands and sits as fast as she safely can. In 30 seconds she makes 9 full stands, slowing near the end.',
            },
            {
              do: 'Score it',
              ask: 'Ruth is 76 and made 9 stands. For women aged 75 to 79, below 10 is below average. What does it show?',
              replies: [
                'Below average: leg weakness is part of her fall risk',
                'Above average for her age',
                'Nothing: the test is for younger people',
              ],
              right: 0,
              why: 'Nine is under the cutoff of 10, so her legs are weaker than most women her age. Strength work goes in her plan.',
            },
            {
              do: 'Run the 4-stage test',
              see: 'Feet together: 10 seconds, steady. Semi-tandem: 10 seconds. Heel to toe: she steps out at 6 seconds and grabs a bar.',
            },
            {
              do: 'Read the result',
              ask: 'She held heel to toe for only 6 seconds. What now?',
              replies: [
                'Try stage 4 anyway',
                'Stop the test: not holding tandem for 10 seconds means higher fall risk',
                'Her balance is normal',
              ],
              right: 1,
              why: 'Failing stage 3 ends the test, and it is linked to a higher risk of falling. Testing one-leg standing next would only add danger.',
            },
          ],
          record: 'In your own words: which result would you show Ruth first, and why?',
          after: 'Two tests, five minutes, and her plan now has reasons: leg strength, and a narrow-base balance ladder at the counter.',
        },
      },
      {
        solve: {
          title: 'Ruth’s TUG after six weeks',
          prompt: 'Ruth’s Timed Up and Go was 15.6 seconds at her first visit and 12.4 seconds six weeks later. By what percent did her time improve? Round to the nearest whole percent.',
          answer: 21,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'First find the drop: 15.6 − 12.4.',
            'The drop is 3.2 seconds. Divide it by the starting time, 15.6.',
          ],
          solution: '15.6 − 12.4 = 3.2 seconds. 3.2 ÷ 15.6 = 0.205, about 21%. She is now close to the 12-second marker.',
          after: 'A percent change is easy to explain to a patient, and it shows whether the plan is working.',
        },
      },
      { say: 'Now the second skill: checking your own work. A plan can look fine on paper and still fail at home. Read it as the patient will live it.' },
      {
        say: 'Ask five questions of every plan before it leaves your hands.',
        board: {
          title: 'Check a plan before it leaves you',
          lines: [
            'Does each exercise answer a test result?',
            'Is each dose written out in full?',
            'Is only one dial turned at a time?',
            'Is it safe where they will do it, alone?',
            'Does it lead to the goal?',
          ],
        },
      },
      {
        check: {
          ask: 'A home plan reads: "Balance on one leg on a pillow with your eyes closed." What is wrong with it?',
          replies: [
            'Nothing, it is a good challenge',
            'Several hard dials at once, and it is unsafe alone at home',
            'It is too easy',
          ],
          right: 1,
          why: 'One leg, a soft surface and closed eyes together, with no support, is a fall waiting to happen. One dial at a time, at a counter.',
        },
      },
      {
        code: {
          title: 'Fix a balance exercise',
          kind: 'write',
          prompt: 'Rewrite this home balance exercise for Ruth so it is safe and clear: one level, where to stand, a full dose, and when to stop.',
          starter: 'Stand on one leg on a pillow with your eyes closed for as long as you can.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Names a support to stand at', uses: 'counter|sink|sturdy chair|wall', flags: 'i' },
            { name: 'Gives a hold in seconds', uses: '\\d+\\s*seconds', flags: 'i' },
            { name: 'Gives how many times', uses: '\\b(times|reps?|sets?)\\b', flags: 'i' },
            { name: 'Says when to stop', uses: 'stop|call', flags: 'i' },
            { name: 'Drops the pillow and closed eyes', lacks: 'pillow|eyes closed', flags: 'i' },
          ],
          hints: [
            'Pick the level she can nearly do: heel-to-toe stance, with the counter for support.',
            'Then add: how long to hold, how many times, how often, and when to stop.',
          ],
          solution: 'Heel-to-toe stand. Stand at your kitchen counter with both hands resting on it. Put one foot right in front of the other, heel touching toe. Hold for 10 seconds, then switch feet. Do it 3 times each way, once a day. Keep a hand on the counter if you sway. Stop and call me if you feel dizzy.',
          review: 'Look for one safe level matched to her test, a support named, a full dose, and a clear stop rule, in words she could follow alone.',
          after: 'That is a plan you could hand to Ruth and sleep well that night.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check a plan "as the patient will live it" before you hand it over?',
          look: ['alone', 'safe', 'home', 'dose', 'goal'],
          model: 'At home the patient is alone, with no therapist to catch mistakes. If a dose is missing or a level is too hard, they may do it wrong or fall. Reading it as they will live it catches that before it happens.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the results in the note with the date and any help given, such as "arms crossed, no help". Then the next tester can repeat it.' },
      { say: 'Then read your plan twice: once as the therapist who wrote it, once as the patient alone in her kitchen.' },
      { say: 'That ends Practice. Next unit, On the Job: real cases, the forms of the trade, and the result told to someone.' },
    ],
    recap: [
      '30-second chair stand: arms crossed, count full stands. Below average for age points to fall risk.',
      '4-stage balance test: 10 seconds a stage. Not holding tandem for 10 seconds means higher fall risk.',
      'Let the results choose the plan: weak legs, train strength; failed tandem, train a narrow base.',
      'Check every plan: matched to a test, full dose, one dial, safe alone, leading to the goal.',
    ],
    words: [
      { term: 'STEADI', means: 'the CDC’s free toolkit for screening and preventing falls in older adults' },
      { term: '30-second chair stand', means: 'a leg-strength test: full stands from a chair in 30 seconds, arms crossed' },
      { term: '4-stage balance test', means: 'four standing positions, each held 10 seconds, from feet together to one leg' },
      { term: 'tandem stance', means: 'standing heel to toe, one foot directly in front of the other' },
      { term: 'semi-tandem stance', means: 'standing with one foot half a step ahead of the other' },
    ],
    homework: {
      deed: 'Run the chair stand and 4-stage test on yourself, and log them',
      how: '1. Set a sturdy chair against a wall, next to a kitchen counter. 2. Do the 30-second chair stand, arms crossed, and count your stands. 3. Do the 4-stage balance test with the counter in reach, 10 seconds a stage, and stop at the first stage you cannot hold. 4. Log the date, the setup and your results. 5. Write a two-line balance exercise for yourself and check it against the five questions. Stop if you feel dizzy or unsteady.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pt201-9',
    title: 'On the job: from evaluation to plan of care',
    minutes: 14,
    goals: [
      'Turn evaluation findings into a list of problems',
      'Write functional goals with a task, a number and a date',
      'Pick exercises that each answer a problem on the list',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson is a real kind of case. Today: Carla Mendes, 66, three weeks after a left knee replacement.',
        board: {
          title: 'On the job: a plan of care',
          lines: ['A referral after knee surgery', 'Findings to problems to goals', 'Goals a payer will accept'],
        },
      },
      {
        say: 'She comes to an outpatient clinic with a referral from her surgeon. The PT evaluates her. Here is what the evaluation found.',
        board: {
          title: 'Carla’s evaluation',
          lines: [
            'Left knee: 12 to 88 degrees, active',
            'Thigh (quad) strength: grade 3, with a lag on leg raise',
            'TUG: 18 seconds with a walker',
            'Her goal: climb 14 stairs to her bedroom, no walker',
          ],
        },
      },
      { say: 'In the U.S., the evaluation leads to a plan of care: the problems, the goals, the treatment, how often, and for how long. The PT signs it.' },
      { say: 'For Medicare patients, a physician or another allowed provider must also certify the plan. Other payers have their own rules, so check them.' },
      {
        say: 'First, turn each finding into a problem that matters to her life.',
        board: {
          title: 'Findings to problems',
          lines: [
            'Knee bends to 88: stairs need roughly 90 or more',
            'Knee lacks 12 degrees: a bent-knee limp',
            'Weak quad: the knee may buckle on a step',
            'TUG 18 seconds: fall risk, still needs the walker',
          ],
        },
      },
      {
        say: 'Then write goals. A goal that works has four parts. The board shows them, and one good example.',
        board: {
          title: 'A goal that works',
          lines: [
            'Who: the patient',
            'Does what: a task she cares about',
            'How well: a number, and how much help',
            'By when: a date or a number of weeks',
            'Climbs 14 stairs, one rail, no walker, in 6 weeks',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is written well?',
          replies: [
            'Improve knee strength',
            'Patient will feel better soon',
            'In 4 weeks, she will bend her left knee to 105 degrees actively, to manage stairs',
            'Patient will do her exercises',
          ],
          right: 2,
          why: 'It has a task, a number, a time and a reason tied to her life. The others give no way to tell whether the goal was met.',
        },
      },
      { say: 'Short-term goals are steps toward the long-term one. Knee bending to 105 degrees in four weeks. Stairs with a rail in six.' },
      { say: 'Insurers pay for skilled care that is needed and is making progress. Measured goals are how you show both, visit after visit.' },
      { say: 'Use her own words too. "To sleep in my own bed upstairs" tells everyone why the goal matters, and it keeps her coming back.' },
      {
        lab: {
          title: 'Choosing Carla’s first exercises',
          at: 2,
          intro: 'Come to the treatment table. Carla lies on her back. Every exercise you pick must answer a problem on her list.',
          steps: [
            {
              do: 'Watch her straight leg raise',
              see: 'She tightens her thigh and lifts, but the knee sags about 10 degrees as the leg rises. That is a quad lag.',
            },
            {
              do: 'Pick an exercise for the lag',
              ask: 'Which exercise answers the quad lag first?',
              replies: [
                'Quad sets with a towel under the knee, then leg raises',
                'A heavy leg press right away',
                'Hamstring stretches only',
              ],
              right: 0,
              why: 'Quad sets train the last degrees of straightening. Once she can lock the knee straight, the leg raise follows.',
            },
            {
              do: 'Work on her bend',
              see: 'Heel slides on a sheet: she reaches 92 degrees after a few reps, breathing through the pull. Pain is 4 out of 10 and eases with rest.',
            },
            {
              do: 'Pick a task exercise',
              ask: 'Her goal is stairs. Which exercise practices it most directly?',
              replies: ['Step-ups on a 4-inch step, holding a rail', 'Ankle circles', 'Hip stretches'],
              right: 0,
              why: 'A low step-up trains the bend and the strength stairs need, in the stair motion itself. Raise the step as she gets stronger.',
            },
          ],
          record: 'In your own words: link each of Carla’s problems to one exercise.',
          after: 'Every exercise in her plan now has a reason you could defend to a supervisor or an insurer.',
        },
      },
      {
        code: {
          title: 'Write Carla’s long-term goal',
          kind: 'write',
          prompt: 'Write one long-term goal for Carla: who, the task she wants, how well, and by when. One or two sentences.',
          starter: 'Improve strength and ROM.',
          tests: [
            { name: 'Between 12 and 60 words', words: [12, 60] },
            { name: 'Names the task: stairs', uses: 'stairs?|steps', flags: 'i' },
            { name: 'Gives a time in weeks', uses: '\\d+\\s*(weeks?|wk)', flags: 'i' },
            { name: 'Says how much help', uses: 'rail|walker|cane|without|no help|independent', flags: 'i' },
            { name: 'Names who', uses: 'Carla|patient|\\bshe\\b', flags: 'i' },
          ],
          hints: [
            'Start with when: "In 6 weeks, Carla will…"',
            'Then the task with a number (14 stairs) and how much help (one rail, no walker).',
          ],
          solution: 'In 6 weeks, Carla will climb the 14 stairs to her bedroom using one rail and no walker, without her knee buckling.',
          review: 'A good goal names the patient, a real task, a number, the help needed and a time frame. It should be easy to say met or not met.',
          after: 'In six weeks anyone can watch her climb and say met or not met. That is the test of a goal.',
        },
      },
      {
        solve: {
          title: 'Degrees a week',
          prompt: 'Carla’s knee bends to 88 degrees today. Her short-term goal is 105 degrees in 4 weeks. How many degrees a week must she gain, on average?',
          answer: 4.25,
          tolerance: 0.05,
          unit: 'degrees',
          hints: [
            'Find the total gain needed: 105 − 88.',
            '17 degrees over 4 weeks: divide.',
          ],
          solution: '105 − 88 = 17 degrees. 17 ÷ 4 = 4.25 degrees a week. That is close to the 5-degree measurement error, so judge progress over two weeks, not one.',
          after: 'Knowing the weekly target tells you early if she is falling behind.',
        },
      },
      {
        check: {
          ask: 'A goal says only "patient will walk better." Why might an insurer push back?',
          replies: [
            'It has no number, task or date, so progress cannot be shown',
            'It is too short to read',
            'Insurers never read goals',
          ],
          right: 0,
          why: 'Payers look for measurable progress toward functional goals. "Better" cannot be measured, so the need for skilled care is hard to show.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four parts of a goal that can be measured?',
          example: 'Who, does what, how well, by when.',
        },
      },
      { pause: PAUSE },
      { say: 'Every visit, you remeasure, compare with the goals, and write it in the note. When a goal is met, you set the next one.' },
      { say: 'Watch her surgeon’s protocol too. After a knee replacement, the surgeon may set limits for the first weeks, and the plan must follow them.' },
      { say: 'Next case: an office worker with low back pain, and how exercise fits a guideline.' },
    ],
    recap: [
      'An evaluation leads to a plan of care: problems, goals, treatment, how often and how long.',
      'Turn each finding into a problem that matters to the patient’s life.',
      'A good goal has who, does what, how well, and by when. Use the patient’s own words for why.',
      'Every exercise should answer a problem on the list.',
    ],
    words: [
      { term: 'plan of care', means: 'the written plan of problems, goals, treatment, frequency and duration' },
      { term: 'long-term goal', means: 'the outcome expected by the end of the plan, such as climbing stairs alone' },
      { term: 'short-term goal', means: 'a step toward the long-term goal, usually in 2 to 4 weeks' },
      { term: 'quad lag', means: 'the knee sagging bent during a leg raise because the thigh muscle cannot fully straighten it' },
      { term: 'medical necessity', means: 'the need for skilled care that a payer requires before it pays' },
      { term: 'functional goal', means: 'a goal stated as a real-life task, not just a number on a test' },
    ],
    homework: {
      deed: 'Write a one-page plan of care for a made-up knee patient',
      how: '1. Invent a patient with a made-up name and a knee replacement, with realistic numbers: knee range, strength grade and TUG. 2. List three problems. 3. Write one long-term goal and two short-term goals, each with a task, a number and a time. 4. Name one exercise for each problem, with a full dose. Keep it to one page, and use no real person’s information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pt201-10',
    title: 'On the job: exercise for low back pain',
    minutes: 14,
    goals: [
      'Screen for the red flags that need a doctor or emergency care',
      'Explain what current guidelines recommend for low back pain',
      'Teach graded activity and calm, honest reassurance',
    ],
    steps: [
      {
        say: 'Low back pain is one of the most common reasons people see a physical therapist. Most of it is not dangerous, and most of it gets better.',
        board: {
          title: 'On the job: low back pain',
          lines: ['Screen for red flags first', 'What the guidelines recommend', 'Exercise, pacing and plain teaching'],
        },
      },
      { say: 'Today’s case: Jordan, 41, an office worker. Eight weeks of low back pain after moving apartments. No leg pain. He is scared to bend.' },
      {
        say: 'Before any exercise, screen for red flags: signs that something more serious may be going on.',
        board: {
          title: 'Red flags: stop and refer',
          lines: [
            'Saddle numbness, or new bladder or bowel trouble',
            'Leg weakness that keeps getting worse',
            'Fever, or weight loss with no reason',
            'A history of cancer, or a major fall or crash',
            'The first two: emergency care now',
          ],
        },
      },
      {
        check: {
          ask: 'A patient with back pain mentions new numbness between her legs and trouble passing urine. What do you do?',
          replies: ['Start core exercises', 'Send her for emergency care right away', 'Tell her to rest for a week'],
          right: 1,
          why: 'Those signs can mean cauda equina syndrome, pressure on the nerves at the base of the spine. It needs emergency care within hours.',
        },
      },
      { say: 'Jordan has none. So what helps? The American College of Physicians’ 2017 guideline favors non-drug care first, and exercise as pain lingers.' },
      {
        say: 'Here is what the evidence supports, in plain words.',
        board: {
          title: 'What the evidence supports',
          lines: [
            'Stay active: bed rest slows recovery',
            'Exercise helps; no one type is clearly best',
            'Pick what the patient enjoys and will keep doing',
            'Teach that hurt does not always mean harm',
            'Scans are rarely needed without red flags',
          ],
        },
      },
      { say: 'That last line surprises people. Many scans of people with no pain at all show disc bulges. A finding on a scan is not always the cause.' },
      {
        say: 'Graded activity is how you build him back up. It replaces "do what you can on a good day" with a steady plan.',
        board: {
          title: 'Graded activity',
          lines: [
            'Find a baseline he can do even on a bad day',
            'Do that amount, even on good days',
            'Add about 10 percent a week',
            'Some pain may rise, settling within a day',
          ],
        },
      },
      {
        check: {
          ask: 'Jordan walks 15 minutes a day without a flare. Using graded activity, what is next week’s walk?',
          replies: ['About 16 to 17 minutes', '45 minutes', 'No walking until the pain is gone'],
          right: 0,
          why: 'About 10 percent more is a step his back can adapt to. A jump to 45 risks a flare; stopping teaches him that moving is dangerous.',
        },
      },
      {
        lab: {
          title: 'Teaching Jordan to move again',
          at: 0,
          intro: 'Come to the demonstration table. Jordan is nervous to bend. You will teach two exercises and watch how he does them.',
          steps: [
            {
              do: 'Teach the bird dog',
              see: 'On hands and knees, Jordan reaches one arm forward and the opposite leg back, holding for five seconds. His low back sags on the left side.',
            },
            {
              do: 'Give a cue',
              ask: 'His back sags as he reaches. What cue helps most?',
              replies: ['Reach shorter, and keep your back flat as a table', 'Go faster', 'Hold your breath'],
              right: 0,
              why: 'A smaller reach he can control beats a big one he cannot. Breathing stays normal throughout.',
            },
            {
              do: 'Teach a hip hinge',
              see: 'With a stick held along his spine, he bends at the hips to touch a counter. "That did not hurt," he says, and his shoulders drop.',
            },
            {
              do: 'Answer his fear',
              ask: 'He asks, "Will bending damage my back?" What do you say?',
              replies: [
                'Yes, never bend again',
                'Backs are strong. We will build bending up step by step, and some soreness is OK',
                'Only if you are unlucky',
              ],
              right: 1,
              why: 'Fear of moving slows recovery. Calm, honest teaching that backs are strong and adapt helps him move again.',
            },
          ],
          record: 'In your own words: what did Jordan need more today, exercise or reassurance? Why?',
          after: 'He needed both. Most of today’s work was teaching, and teaching is real therapy too.',
        },
      },
      {
        solve: {
          title: 'Building the walk',
          prompt: 'Jordan starts at 15 minutes of walking a day and adds 10 percent each week. After three increases, how many minutes a day will he walk? Round to the nearest whole minute.',
          answer: 20,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'Each week multiply by 1.1.',
            '15 × 1.1 × 1.1 × 1.1 = 15 × 1.331.',
          ],
          solution: '15 × 1.1 = 16.5. 16.5 × 1.1 = 18.15. 18.15 × 1.1 = 19.97, about 20 minutes a day.',
          after: 'Small steps add up. In about seven weeks, the walk will have doubled.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do guidelines tell most people with back pain to stay active rather than rest?',
          look: ['active', 'rest', 'stiff', 'fear', 'recover'],
          model: 'Resting in bed makes the back stiffer and weaker and teaches fear of moving, so recovery is slower. Staying active, within reason, keeps the body strong and shows the person that moving is safe.',
        },
      },
      { pause: PAUSE },
      { say: 'A handout helps: two exercises, a walking plan and when to call. Patients forget much of what is said in a visit.' },
      { say: 'Write it down the same way: red-flag screen negative, the goals, the exercises and doses, and what you taught. Teaching counts.' },
      { say: 'If he is not improving in four to six weeks, or new signs appear, the PT re-evaluates and may send him back to his doctor.' },
      { say: 'Ask what he enjoys. If he likes swimming or cycling, those count. The exercise he will keep doing is the one that works.' },
      { say: 'Next: an older adult who has fallen, and an exercise program proven to cut falls.' },
    ],
    recap: [
      'Screen for red flags first. Saddle numbness or new bladder or bowel trouble means emergency care.',
      'Guidelines favor staying active and exercise. No one type of exercise is clearly best.',
      'Graded activity: start at a baseline he can do on a bad day, then add about 10 percent a week.',
      'Calm, honest teaching that hurt is not always harm is part of the treatment.',
    ],
    words: [
      { term: 'red flag', means: 'a sign that pain may come from a serious problem needing a doctor' },
      { term: 'cauda equina syndrome', means: 'pressure on the nerve roots at the base of the spine; an emergency' },
      { term: 'graded activity', means: 'raising activity in small, planned steps from a safe baseline' },
      { term: 'fear avoidance', means: 'avoiding movement out of fear of pain or harm, which slows recovery' },
      { term: 'hip hinge', means: 'bending forward at the hips with the back kept long and steady' },
      { term: 'bird dog', means: 'on hands and knees, reaching one arm and the opposite leg out while the trunk stays still' },
    ],
    homework: {
      deed: 'Write a one-page back pain handout in plain language',
      how: '1. Read a free patient page on low back pain, such as the one on MedlinePlus. 2. Write one page for a made-up patient: why staying active helps, two simple exercises with a dose, a walking plan that grows about 10 percent a week, and the red flags that mean call a doctor or go to the emergency room. 3. Read it to a friend and fix whatever was unclear. It is a writing exercise; do not use it to treat anyone.',
      link: 'https://medlineplus.gov/backpain.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pt201-11',
    title: 'On the job: an older adult who falls',
    minutes: 14,
    goals: [
      'Build a home program from a proven fall-prevention model',
      'Sort fall risks into those you treat and those you pass on',
      'Write a clear note to the patient’s doctor',
    ],
    steps: [
      {
        say: 'Back to Ruth, 76, who tripped twice this year. Chair stand 9, tandem stance only 6 seconds, TUG 15.6 seconds. She lives alone.',
        board: {
          title: 'On the job: preventing falls',
          lines: ['Ruth’s results, and what they mean', 'A proven program: Otago', 'Home safety, and the note to her doctor'],
        },
      },
      { say: 'In the U.S., falls are the leading cause of injury deaths in adults 65 and older. Exercise is one of the best-proven ways to prevent them.' },
      {
        say: 'One program has strong evidence behind it: the Otago Exercise Program, first tested in New Zealand. It is built to be done at home.',
        board: {
          title: 'The Otago program',
          lines: [
            'Leg strength: ankle weights, sit-to-stands',
            'Balance: tandem stance, heel and toe walks, steps',
            'At home, about three times a week',
            'A walk on about two days a week',
            'In trials: roughly a third fewer falls',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a fall program train strength, and not only balance?',
          replies: [
            'Strong legs catch a stumble and lift you from a chair',
            'Strength has nothing to do with falls',
            'It makes the plan look longer',
          ],
          right: 0,
          why: 'Balance is sensing a wobble; strength is correcting it. Weak hips and ankles cannot catch a stumble in time.',
        },
      },
      {
        say: 'Falls have many causes, and a good plan looks at all of them.',
        board: {
          title: 'Falls have many causes',
          lines: [
            'Weak legs and poor balance',
            'Medicines that cause dizziness or sleepiness',
            'Poor vision',
            'Hazards at home: rugs, dim light, no rails',
            'Blood pressure that drops on standing',
          ],
        },
      },
      { say: 'You treat the first. The others you screen for and pass on. A medicine review belongs to her doctor or pharmacist, not to you.' },
      { say: 'Ask about fear of falling too. People who fear falling often move less, grow weaker and fall more. Confidence is part of the plan.' },
      {
        lab: {
          title: 'Ruth’s first Otago session',
          at: 1,
          intro: 'Come to the parallel bars. Ruth starts her program today, gait belt on. Choose each level and teach it so she can do it alone.',
          steps: [
            {
              do: 'Start her sit-to-stands',
              see: 'From a firm chair, arms crossed, she does 8 stands with good control before slowing. She rates it a 6 out of 10.',
            },
            {
              do: 'Pick her balance level',
              ask: 'She held tandem stance only 6 seconds. Which home exercise fits?',
              replies: [
                'Tandem stance at the counter, working toward 10 seconds',
                'One-leg stand with eyes closed',
                'No balance work until she is stronger',
              ],
              right: 0,
              why: 'Train just at her limit, with support. One leg with eyes closed is far past it, and leaving balance out ignores the problem.',
            },
            {
              do: 'Teach the heel-to-toe walk',
              see: 'Along the bars, hands hovering over them, she takes eight heel-to-toe steps and touches a bar twice. "Harder than it looks," she laughs.',
            },
            {
              do: 'Plan her walking',
              ask: 'Ruth wants to walk outdoors. What do you suggest first?',
              replies: [
                'A 10-minute walk with her cane, on even sidewalks, in daylight',
                'A trail hike alone',
                'Walking only at night, when it is cooler',
              ],
              right: 0,
              why: 'Start short, safe and regular: even ground, good light, her cane. Then add a few minutes each week.',
            },
          ],
          record: 'In your own words: what made each choice safe for Ruth to do alone at home?',
          after: 'She can do every part of that in her own kitchen and street. That is the point of a home program.',
        },
      },
      {
        say: 'Then the home itself. The CDC’s free checklist goes room by room. Most fixes are cheap.',
        board: {
          title: 'Home safety, room by room',
          lines: [
            'Floors: remove loose rugs and cords',
            'Stairs: rails on both sides, lights top and bottom',
            'Bathroom: grab bars, a non-slip mat',
            'Bedroom: a lamp within reach, a night light',
          ],
        },
      },
      { say: 'Ask permission before you talk with family. With Ruth’s OK, her daughter can help check the house and fit a night light.' },
      { say: 'Give her a plan for a fall, too: how to get up safely if she can, and how to call for help if she cannot. A phone within reach helps.' },
      {
        solve: {
          title: 'Ruth’s week of exercise',
          prompt: 'Ruth’s plan: home exercises 3 times a week, about 30 minutes each, plus a walk 2 times a week, 30 minutes each. How many minutes of exercise is that in a week?',
          answer: 150,
          unit: 'minutes',
          hints: [
            'Home exercise: 3 × 30 minutes.',
            '90 minutes of home exercise plus 2 × 30 minutes of walking.',
          ],
          solution: '3 × 30 = 90 minutes of home exercise. 2 × 30 = 60 minutes of walking. 90 + 60 = 150 minutes a week.',
          after: 'U.S. guidelines ask adults for 150 minutes of moderate aerobic activity a week. Her walks count toward that; build them slowly.',
        },
      },
      {
        check: {
          ask: 'Ruth says she started a new sleeping pill and feels groggy in the morning. What do you do?',
          replies: [
            'Tell her to stop taking it',
            'Note it and ask her doctor or pharmacist to review it',
            'Ignore it: medicines are not your concern',
          ],
          right: 1,
          why: 'Changing a medicine is outside a PT’s scope. But a drug that causes grogginess raises fall risk, so you report it to the person who can act.',
        },
      },
      {
        code: {
          title: 'A note to Ruth’s doctor',
          kind: 'write',
          prompt: 'Write a short message to Ruth’s doctor: her test results, the program you started, and one concern for the doctor to review.',
          starter: 'Ruth is doing great, thanks.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names a test', uses: 'chair stand|TUG|Timed Up|tandem', flags: 'i' },
            { name: 'Gives a result in seconds', uses: '\\d+(\\.\\d+)?\\s*seconds', flags: 'i' },
            { name: 'Says what program you started', uses: 'Otago|program|exercises', flags: 'i' },
            { name: 'Asks the doctor to review something', uses: 'review|medicine|medication|blood pressure', flags: 'i' },
          ],
          hints: [
            'Open with who she is and why you saw her. Then three results with numbers.',
            'Then the program in one sentence, and one clear question for the doctor, such as reviewing a medicine.',
          ],
          solution: 'Dear Dr. Patel, I saw Ruth Greene, 76, for fall prevention after two falls this year. Her TUG was 15.6 seconds, her 30-second chair stand was 9, and she held tandem stance only 6 seconds. All three point to a higher fall risk. We started the Otago program: leg strength and balance at home three times a week, plus a short walk. She reports feeling groggy since starting a new sleeping pill. Could you review her medications? Thank you.',
          review: 'Look for a short, professional message: who and why, results with numbers, the plan, and one specific request the doctor can act on.',
          after: 'Short, factual, with one clear ask. Doctors read hundreds of messages; that is the kind they answer.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of Ruth’s fall risks do you treat yourself, and which do you pass on, and to whom?',
          example: 'I treat weak legs and balance. Medicines go to her doctor or pharmacist; vision to her eye doctor.',
        },
      },
      { pause: PAUSE },
      { say: 'Write her plan with a retest date. In four to six weeks you repeat the same three tests, the same way, and show her the numbers.' },
      { say: 'Ask about vision too. If she has not had her eyes checked in a year, suggest it. Glasses that fit the task matter on stairs.' },
      { say: 'Next: the rules that keep exercise safe, how the time is billed, and the handoff.' },
    ],
    recap: [
      'Falls are the leading cause of injury death in U.S. adults 65 and older, and exercise prevents many.',
      'Otago: home leg strength and balance about three times a week, plus walking, cut falls by about a third.',
      'Treat strength and balance; pass medicines, vision and blood pressure on to the right person.',
      'Check the home, plan for a fall, and retest the same way in four to six weeks.',
    ],
    words: [
      { term: 'Otago Exercise Program', means: 'a home program of leg strength, balance and walking shown to reduce falls in older adults' },
      { term: 'fall risk', means: 'how likely a person is to fall, judged from tests, history and health' },
      { term: 'fear of falling', means: 'worry about falling that leads a person to move less, which raises the risk' },
      { term: 'home hazard', means: 'something in a home that makes a fall more likely, such as a loose rug' },
      { term: 'orthostatic hypotension', means: 'a drop in blood pressure on standing up, which can cause dizziness' },
    ],
    homework: {
      deed: 'Do a home safety check of your own home and fix one thing',
      how: '1. Get the CDC’s free "Check for Safety" checklist from the STEADI pages. 2. Walk through your home room by room and mark each item yes or no. 3. Fix one easy thing, such as taping down a cord, moving a loose rug or adding a night light. 4. Keep the checklist and a photo of the fix. No ladders or electrical work: ask a qualified person to fit rails, grab bars or wiring.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pt201-12',
    title: 'On the job: safety, billing and the handoff',
    minutes: 14,
    goals: [
      'Decide when not to start exercise, and when to stop it',
      'Bill timed exercise correctly under the 8-minute rule',
      'Hand off a safety event clearly with SBAR',
    ],
    steps: [
      {
        say: 'Today’s case: Victor Hale, 70, here for leg strengthening. He has high blood pressure and takes medicine for it.',
        board: {
          title: 'Safety, billing and the handoff',
          lines: ['When not to start, and when to stop', 'Effort by the numbers', 'Billing the time, and handing off'],
        },
      },
      { say: 'Check vital signs before exercise when there is a reason: heart or lung disease, diabetes, high blood pressure, or new symptoms.' },
      {
        say: 'Clinics write their own limits, and you follow them. Many are based on guidance like this, from the American College of Sports Medicine.',
        board: {
          title: 'Before you start',
          lines: [
            'Resting BP over 200/110: do not start; report it',
            'Check heart rate, and how he feels today',
            'Took his medicines? Eaten, if diabetic?',
            'Follow your clinic’s written limits',
          ],
        },
      },
      {
        say: 'And during exercise, know the stop signs by heart.',
        board: {
          title: 'Stop and get help',
          lines: [
            'Chest pain, pressure or tightness',
            'Unusual shortness of breath, or wheezing',
            'Dizziness, confusion, pale and clammy skin',
            'Systolic BP over 250, or diastolic over 115',
            'Blood pressure falling as the work gets harder',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Hale’s resting blood pressure today is 210/112. What do you do?',
          replies: [
            'Exercise him gently anyway',
            'Do not start; let him rest, recheck, and report it to the PT and his doctor',
            'Give him water and push on',
          ],
          right: 1,
          why: 'Above 200/110 at rest is a reason not to start. Rest and recheck, and his doctor needs to know the same day.',
        },
      },
      {
        say: 'During the work, effort can be measured even without machines.',
        board: {
          title: 'Effort by the numbers',
          lines: [
            'Borg RPE 6 to 20: 12 to 14 is "somewhat hard"',
            'Talk test: can talk but not sing, about moderate',
            'Heart rate rises with work, then settles',
            'Some BP medicines blunt the heart rate',
          ],
        },
      },
      { say: 'If he takes a beta-blocker, his heart rate will not climb as usual. Then RPE and the talk test are better guides than his pulse.' },
      {
        lab: {
          title: 'Checking Mr. Hale before and during',
          at: 2,
          intro: 'Come to the treatment table. Mr. Hale has rested, seated, for five minutes. Take his blood pressure, then watch him exercise.',
          steps: [
            {
              do: 'Take his resting blood pressure',
              see: 'Cuff on the bare upper arm, arm supported at heart level, feet flat. The monitor reads 148/86, pulse 68. He took his pills this morning.',
            },
            {
              do: 'Decide whether to start',
              ask: '148/86 at rest, and he feels well. What do you do?',
              replies: ['Start, and keep watching him', 'Send him to the emergency room', 'Cancel exercise for good'],
              right: 0,
              why: 'It is above ideal but well under the usual limits to start. Begin, watch for symptoms, and recheck if anything changes.',
            },
            {
              do: 'Watch his third set of step-ups',
              see: 'He breathes harder but talks in full sentences and rates it 13. Then he stops and says his chest feels tight.',
            },
            {
              do: 'Act',
              ask: 'He reports chest tightness. What now?',
              replies: [
                'Stop, sit him down, check vitals, and follow the clinic’s emergency plan',
                'Finish the set first',
                'Tell him to breathe through it',
              ],
              right: 0,
              why: 'Chest tightness is a stop sign every time. Stop, sit, check, and follow the plan. Call 911 if it does not ease quickly or he looks unwell.',
            },
          ],
          record: 'In your own words: what told you it was safe to start, and what told you to stop?',
          after: 'Here it eased in two minutes of rest. It still goes to the PT and to his doctor the same day.',
        },
      },
      {
        say: 'Now the business side. In the U.S., therapeutic exercise has its own billing code, and it is billed by time.',
        board: {
          title: 'Billing the time (U.S.)',
          lines: [
            'Therapeutic exercise: CPT code 97110',
            'Billed in 15-minute units',
            'Medicare: the "8-minute rule" for timed codes',
            '8–22 min = 1 unit, 23–37 = 2, 38–52 = 3',
          ],
        },
      },
      {
        solve: {
          title: 'Units for the visit',
          prompt: 'Under Medicare’s 8-minute rule, Mr. Hale had 40 minutes of therapeutic exercise (97110) and no other timed treatment. How many units are billed?',
          answer: 3,
          unit: 'units',
          hints: [
            'Find which band 40 minutes falls in: 8–22, 23–37, or 38–52.',
            '40 is between 38 and 52.',
          ],
          solution: '40 minutes falls in the 38–52 band, so 3 units of 97110. The minutes in the note must match the time actually spent.',
          after: 'Right. Billing staff will check that the note’s minutes support those units.',
        },
      },
      {
        check: {
          ask: 'Why must the exercise minutes in the note match the units billed?',
          replies: [
            'Billing for time not given can be fraud, and the note is a legal record',
            'It makes the note longer',
            'Insurers never read notes',
          ],
          right: 0,
          why: 'The note is the proof of the service. Knowingly billing for care not given is fraud under U.S. law, and careless errors must be paid back.',
        },
      },
      { say: 'A word on scope. In the U.S., PT aides help but cannot evaluate or write plans. Rules for aides and assistants differ: check your state.' },
      { say: 'The handoff. When another PT, an assistant or the next shift takes over, give the facts in order. SBAR from PT 101 still works.' },
      {
        code: {
          title: 'Hand off the chest tightness',
          kind: 'write',
          prompt: 'Write an SBAR message to the supervising PT about Mr. Hale’s chest tightness today: situation, background, assessment, recommendation.',
          starter: 'Mr. Hale had a weird moment. He is fine now.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Says what happened', uses: 'chest', flags: 'i' },
            { name: 'Gives a blood pressure', uses: '\\d{2,3}/\\d{2,3}' },
            { name: 'Says what he was doing', uses: 'step-ups?|exercise|set', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|please|request', flags: 'i' },
          ],
          hints: [
            'Situation: who, what and when. Background: his blood pressure history and today’s resting reading.',
            'Assessment: what you did and how he is now. Recommendation: what you want the PT to do next.',
          ],
          solution: 'Situation: Mr. Hale, 70, reported chest tightness during his third set of step-ups today at 10:20. Background: he has high blood pressure and takes medicine; his resting BP was 148/86. Assessment: we stopped at once. After two minutes seated, the tightness was gone and his BP was 152/88. Recommendation: please review before his next visit. I suggest we call his doctor today and hold step-ups until he is cleared.',
          review: 'Look for SBAR in order, facts with numbers and times, no guessing at a diagnosis, and a clear request.',
          after: 'Anyone could pick up his care from that message. That is the test of a handoff.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the steps of safe exercise, from before the patient starts to after he leaves?',
          look: ['check', 'watch', 'stop', 'record', 'report'],
          model: 'Before, I check his vital signs and how he feels against the clinic’s limits. During, I watch effort and stop signs. After, I write what happened with numbers, and I report anything unusual to the PT and his doctor.',
        },
      },
      { pause: PAUSE },
      { say: 'Notice the pattern: check before, watch during, record after, and tell the right person. That is safe practice everywhere.' },
      { say: 'Know where the emergency plan, the phone and the defibrillator, or AED, are in your clinic before you ever need them.' },
      { say: 'Next unit is yours: one real project, your own exercise program, carried from plan to finish.' },
    ],
    recap: [
      'Do not start exercise with a resting BP over about 200/110, and follow your clinic’s own written limits.',
      'Stop for chest pain, unusual breathlessness, dizziness or confusion, and follow the emergency plan.',
      'With beta-blockers, use RPE and the talk test instead of heart rate.',
      'U.S. billing: 97110 in 15-minute units; under Medicare’s 8-minute rule, notes must match the units.',
    ],
    words: [
      { term: 'vital signs', means: 'heart rate, blood pressure, breathing rate, temperature and oxygen level' },
      { term: 'Borg RPE scale', means: 'a 6-to-20 scale of how hard exercise feels' },
      { term: 'talk test', means: 'judging effort by whether a person can talk or sing while exercising' },
      { term: 'beta-blocker', means: 'a blood pressure or heart medicine that keeps the heart rate lower' },
      { term: 'CPT 97110', means: 'the U.S. billing code for therapeutic exercise, billed in 15-minute units' },
      { term: '8-minute rule', means: 'Medicare’s way of counting timed minutes into billing units' },
    ],
    homework: {
      deed: 'Take your resting pulse and log a talk-test walk',
      how: '1. Sit quietly for five minutes, then count your pulse at the wrist for 30 seconds and double it. Do it twice and write both. 2. Take a brisk 15-minute walk. Every five minutes, say a sentence aloud and rate your effort on the Borg 6-to-20 scale. 3. Log your pulse, the times and the ratings. Stop and get medical care for chest pain, fainting or unusual breathlessness.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pt201-13',
    title: 'Project: plan your own four-week program',
    minutes: 13,
    goals: [
      'Screen yourself before starting a new exercise program',
      'Test a baseline and set goals with numbers',
      'Write a one-page plan with doses, a progression rule and stop rules',
    ],
    steps: [
      {
        say: 'Your project is real: a four-week exercise program for yourself, built the way a PT builds one, from screening to the final retest.',
        board: {
          title: 'Your project: a four-week program',
          lines: ['Your own body, your own goal', 'Screen, test, set goals, write the plan', 'Four lessons: plan, do, check, show'],
        },
      },
      { say: 'You are the patient, so you practice on no one else. That keeps it legal, and it teaches you what your patients will feel.' },
      { say: 'Pick a goal that matters to you: hiking a steep hill, carrying groceries upstairs, or getting down to the floor and up with a child.' },
      {
        say: 'Step one is screening. The PAR-Q+ is a free, widely used questionnaire that asks whether you should check with a doctor first.',
        board: {
          title: 'Step 1: screen first',
          lines: [
            'Fill in the free PAR-Q+ questionnaire',
            'Any "yes": follow its advice, maybe a doctor visit',
            'Choose exercises well within your fitness',
            'Pain, injury or recent surgery: see a professional',
          ],
        },
      },
      {
        check: {
          ask: 'You answer yes to a PAR-Q+ question about chest pain during activity. What do you do?',
          replies: ['Start anyway, slowly', 'Talk to a doctor before you start the program', 'Skip that question'],
          right: 1,
          why: 'Chest pain with activity needs a doctor’s check before a new program. The project can wait a week; your heart comes first.',
        },
      },
      {
        say: 'Step two is the baseline: the numbers you will compare against in four weeks. Use tests you already know.',
        board: {
          title: 'Step 2: baseline tests',
          lines: [
            '30-second chair stand',
            '4-stage balance test, or one-leg stand, at a counter',
            'A range of motion you want to change',
            'One task you care about, timed or counted',
            'Write the setup, so you can repeat it exactly',
          ],
        },
      },
      {
        say: 'Step three: goals, written the way you wrote Carla’s. Tie each one to a test or a task.',
        board: {
          title: 'Step 3: goals',
          lines: [
            'One long-term goal for week 4, with a number',
            'Two short-term goals for week 2',
            'Each tied to a test or a real task',
            'Example: chair stand from 13 to 16 in 4 weeks',
          ],
        },
      },
      {
        say: 'Step four: the plan itself. Everything you practiced in units one to three goes on this page.',
        board: {
          title: 'Step 4: the plan',
          lines: [
            'Four to six exercises, each tied to a goal',
            'A full dose: sets, reps, hold, load, days',
            'Strength 2 to 3 days a week, not two days in a row',
            'A progression rule, such as two-for-two',
            'Stop rules, written on the page',
          ],
        },
      },
      {
        lab: {
          title: 'Checking Sam’s draft plan',
          at: 0,
          intro: 'Come to the demonstration table. Sam, a student like you, brings her draft plan. Help her check it before she starts.',
          steps: [
            {
              do: 'Read her goal',
              see: 'Sam’s goal reads: "Get fitter." Her baseline: 14 chair stands in 30 seconds, and 8 seconds standing on her right leg.',
            },
            {
              do: 'Fix the goal',
              ask: 'Which is the better goal?',
              replies: [
                'Get much fitter soon',
                'In 4 weeks: 18 chair stands in 30 seconds, and a 20-second one-leg stand',
                'Exercise more often',
              ],
              right: 1,
              why: 'It uses numbers from her own tests and has a date. In four weeks she will know for sure whether she met it.',
            },
            {
              do: 'Read her schedule',
              see: 'Her plan: squats, lunges and step-ups every day, 4 sets of 15 each, starting tomorrow.',
            },
            {
              do: 'Fix the dose',
              ask: 'What is the main problem with the schedule?',
              replies: ['Hard leg work every day leaves no rest days', 'There is too little work', 'Nothing: more is better'],
              right: 0,
              why: 'Muscles adapt during rest. Two or three strength days a week, not in a row, at a sensible start, beats seven hard days.',
            },
          ],
          record: 'In your own words: what makes your own goal measurable?',
          after: 'Sam’s plan is now testable and safe. Yours will be the same by the end of this week.',
        },
      },
      {
        solve: {
          title: 'Planning the four weeks',
          prompt: 'Your plan has 3 strength days and 2 balance days a week, for 4 weeks. Each strength day takes 25 minutes and each balance day 10 minutes. How many minutes of exercise is that over all four weeks?',
          answer: 380,
          unit: 'minutes',
          hints: [
            'One week: 3 × 25 plus 2 × 10.',
            'One week is 75 + 20 = 95 minutes. Multiply by 4.',
          ],
          solution: '3 × 25 = 75 minutes of strength and 2 × 10 = 20 of balance, 95 minutes a week. 95 × 4 = 380 minutes in four weeks.',
          after: 'About an hour and a half a week. Small enough to keep doing, big enough to change your numbers.',
        },
      },
      {
        check: {
          ask: 'Which progression rule fits your strength exercises?',
          replies: [
            'Add a little load when you beat the rep goal by two, two sessions in a row',
            'Double the weight every week',
            'Never change anything',
          ],
          right: 0,
          why: 'The two-for-two rule from lesson two keeps the overload going in small, safe steps. Doubling is a recipe for injury; never changing stalls progress.',
        },
      },
      {
        note: {
          prompt: 'Write your project goal now: what you will measure, your number today, and your number in four weeks.',
          example: 'Chair stand: 13 today, 16 by week 4.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan backward from your goal. If week 4 needs 16 stands, what must week 2 look like? Write that as your short-term goal.' },
      { say: 'Keep it small enough to finish. Thirty to forty minutes, three times a week, done in real life, beats a perfect plan never started.' },
      { say: 'Write the plan on one page. If it does not fit on one page, a patient would not follow it, and neither will you.' },
      { say: 'Choose exercises you already know from this class: sit-to-stands, step-ups, bridges, heel raises, a stretch, a balance ladder.' },
      { say: 'Next lesson, you do the work and keep the log that proves it.' },
    ],
    recap: [
      'Screen first with the PAR-Q+, and follow its advice before you start.',
      'Test a baseline you can repeat exactly, and write the setup down.',
      'Set one long-term and two short-term goals, each with a number and a date.',
      'Write a one-page plan: exercises tied to goals, full doses, a progression rule and stop rules.',
    ],
    words: [
      { term: 'PAR-Q+', means: 'the Physical Activity Readiness Questionnaire for Everyone, a free pre-exercise screen' },
      { term: 'baseline', means: 'the first measurement, taken before a program, that later results are compared with' },
      { term: 'measurable goal', means: 'a goal with a number and a date, so anyone can say whether it was met' },
      { term: 'progression rule', means: 'a rule written in advance that says when to make an exercise harder' },
      { term: 'stop rule', means: 'a written sign that means stop the exercise and get help' },
    ],
    homework: {
      deed: 'Screen yourself, test your baseline and write your one-page plan',
      how: '1. Fill in the free PAR-Q+ and follow its advice; if it says to check with a doctor, do that before you start. 2. Do your baseline tests: the 30-second chair stand, a balance test at a counter, and one more measure you care about. Write the setup and the numbers. 3. Write one long-term and two short-term goals. 4. Write your one-page plan: 4 to 6 exercises, full doses, the days, a progression rule and stop rules.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pt201-14',
    title: 'Project: do the work and keep the log',
    minutes: 13,
    goals: [
      'Run a full session: warm-up, the plan, cool-down',
      'Keep a log good enough to compare sessions',
      'Review your own form on video and tell soreness from warning pain',
    ],
    steps: [
      {
        say: 'This week you do the plan, and you log it honestly. The log is your evidence. A plan alone proves nothing.',
        board: {
          title: 'Do the work',
          lines: ['Warm up, work, cool down', 'Log every session', 'Film one exercise to check your form'],
        },
      },
      {
        say: 'Every session has the same shape. Doing it the same way each time also makes your numbers comparable.',
        board: {
          title: 'One session',
          lines: [
            'Warm-up: 5 minutes of easy movement',
            'The exercises, in the order written',
            'Rest 1 to 2 minutes between strength sets',
            'Cool-down: an easy walk, then your stretches',
          ],
        },
      },
      {
        say: 'Then the log. Fill it in right after the session, not from memory days later.',
        board: {
          title: 'One log entry',
          lines: [
            'Date, time, and how you felt before',
            'Each exercise: load, sets, reps, tempo',
            'RPE or reps in reserve on the last set',
            'Any pain: where, 0 to 10, and the next morning',
            'One line: what to change next time',
          ],
        },
      },
      {
        check: {
          ask: 'Your log says "squats: did them." What is missing?',
          replies: ['Nothing', 'The load, sets, reps and effort', 'The weather'],
          right: 1,
          why: 'Without numbers you cannot apply your progression rule or show progress. "2 × 12, body weight, RPE 6" takes five seconds to write.',
        },
      },
      { say: 'Keep the setup the same as your baseline: the same chair, the same counter, the same shoes. Then later numbers can be compared.' },
      { say: 'Soreness a day or two after new exercise is normal. It is called delayed-onset muscle soreness, and it fades as you adapt.' },
      {
        say: 'But some pain is a warning. Learn the difference, for yourself now and for patients later.',
        board: {
          title: 'Soreness or a warning?',
          lines: [
            'Dull, in the muscles, peaks at 24–72 hours: normal',
            'Sharp, in a joint, or worse each session: back off',
            'Swelling, or pain that wakes you: see a professional',
            'Chest pain or fainting: stop and get care now',
          ],
        },
      },
      {
        check: {
          ask: 'Two days after your first session, both thighs ache dully when you walk downstairs. What is it most likely?',
          replies: ['A torn muscle', 'Normal delayed soreness that will fade', 'A reason to quit the program'],
          right: 1,
          why: 'Dull, two-sided ache in the worked muscles, peaking a day or two later, is classic delayed-onset soreness. It eases as you adapt.',
        },
      },
      { say: 'Now film one exercise from the side, with the phone propped on books. Watch it at half speed, compare it with your cues, and write one fix.' },
      {
        lab: {
          title: 'Reviewing a form video',
          at: 0,
          intro: 'Come to the demonstration table. Here is a video of Sam’s first session: split squats. Let’s review it like a therapist.',
          steps: [
            {
              do: 'Play it at normal speed',
              see: 'Sam does 10 split squats on her right leg. At first glance it looks fine.',
            },
            {
              do: 'Play it at half speed',
              see: 'Now you see it: her front knee drifts inward on the way up, and she drops through the last third of each rep.',
            },
            {
              do: 'Choose one fix',
              ask: 'Which fix comes first?',
              replies: [
                'Lower for a slow count of two, the knee in line with the middle toes',
                'Add a heavy backpack',
                'Do twice as many reps',
              ],
              right: 0,
              why: 'Control and alignment first. One clear cue at a time; load waits until the form holds.',
            },
            {
              do: 'Read her log',
              ask: 'Her log: 2 × 10, RPE 5, 5 reps in reserve. What does that suggest?',
              replies: [
                'It is easy: once form is solid she can add reps or a little load',
                'Stop the exercise',
                'Cut it to 2 reps',
              ],
              right: 0,
              why: 'Five in reserve is light for strength work. With the form fixed, she can add reps toward 12, then a little load.',
            },
          ],
          record: 'In your own words: what did half speed show you that normal speed hid?',
          after: 'That is how therapists review form: slow it down, pick one fix, recheck.',
        },
      },
      {
        solve: {
          title: 'Volume for the week',
          prompt: 'Sam did split squats 3 times this week: 2 sets of 10 on each leg each time, holding a 10 lb weight. Volume load = sets × reps × load. What was her total volume load for the week, both legs?',
          answer: 1200,
          unit: 'lb',
          hints: [
            'One leg, one session: 2 × 10 × 10 lb.',
            '200 lb per leg per session. Two legs, three sessions.',
          ],
          solution: '2 × 10 × 10 = 200 lb per leg per session. Both legs: 400 lb. Three sessions: 400 × 3 = 1,200 lb for the week.',
          after: 'Volume load lets you compare weeks even when sets, reps and load all change.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an honest log, missed sessions and all, worth more than a perfect-looking one?',
          look: ['honest', 'missed', 'change', 'evidence', 'plan'],
          model: 'An honest log shows what really happened, so I can see why my numbers changed or did not. Missed sessions tell me the plan does not fit my week, and I can fix it. A perfect-looking log hides the problems I need to solve.',
        },
      },
      { pause: PAUSE },
      { say: 'Missed a session? Log it, with the reason. Adherence is data too. Patients miss sessions, and their reasons shape the plan.' },
      { say: 'Use a notebook or a simple spreadsheet, one row a session. A spreadsheet will draw your chart for you in lesson sixteen.' },
      { say: 'Protect your privacy as you would a patient’s. Your log and videos are yours; share them only when, and with whom, you choose.' },
      { say: 'If an exercise hurts in a sharp way, swap it for an easier version and note the swap. Do not just drop it in silence.' },
      { say: 'Next lesson you retest, compare the numbers, and improve the plan.' },
    ],
    recap: [
      'Every session: warm-up, the exercises in order, rest between sets, cool-down.',
      'Log right away: load, sets, reps, effort, pain, and one change for next time.',
      'Dull muscle soreness at 24 to 72 hours is normal; sharp, joint or worsening pain means back off or get checked.',
      'Review form on video at half speed and fix one thing at a time.',
    ],
    words: [
      { term: 'delayed-onset muscle soreness (DOMS)', means: 'muscle ache that peaks a day or two after new or harder exercise' },
      { term: 'training log', means: 'a written record of each session: exercises, dose, effort and pain' },
      { term: 'volume load', means: 'sets × reps × load, a way to total the work done' },
      { term: 'warm-up', means: 'easy movement before exercise that raises heart rate and loosens joints' },
      { term: 'cool-down', means: 'easy movement and stretching after exercise' },
    ],
    homework: {
      deed: 'Do and log your first session, and review one exercise on video',
      how: '1. Do one full session of your plan today: warm-up, exercises, cool-down, about 30 minutes. 2. Log the date, each exercise’s load, sets, reps and effort, and any pain. 3. Film one exercise from the side, watch it at half speed, and write one fix. 4. Put your next sessions on your calendar, with rest days between strength days. Stop and get care for sharp, worsening or chest pain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pt201-15',
    title: 'Project: retest, check and improve',
    minutes: 13,
    goals: [
      'Retest exactly the way you tested the baseline',
      'Tell real progress from measurement noise',
      'Adjust the plan and write a short progress note',
    ],
    steps: [
      {
        say: 'You have worked your plan for a while. Today we check it as a therapist would at a re-evaluation: retest, compare, adjust.',
        board: {
          title: 'Check and improve',
          lines: ['Retest the same way', 'Real change, or noise?', 'Fix the plan, and write what changed'],
        },
      },
      {
        say: 'A retest is only worth something if nothing changed but you. So copy your baseline setup exactly.',
        board: {
          title: 'Retest the same way',
          lines: [
            'Same tests, same chair, same counter, same shoes',
            'Same time of day, rested, same warm-up',
            'Three tries where you can, then the average',
            'Write the setup next to the numbers',
          ],
        },
      },
      {
        check: {
          ask: 'Your baseline chair stand was done at night, tired. Your retest is in the morning, fresh. What is the problem?',
          replies: ['There is none', 'The change may come from the conditions, not the training', 'Morning tests are not allowed'],
          right: 1,
          why: 'Fatigue and time of day change results. If the conditions differ, you cannot tell how much of the gain came from your program.',
        },
      },
      {
        check: {
          ask: 'Your one-leg stand went from 9 to 10 seconds, a single try each time. What can you honestly say?',
          replies: ['A big, proven gain', 'Too small to be sure: retest with three tries and look for a trend', 'Your balance is worse'],
          right: 1,
          why: 'One second on one try is well within the normal scatter of the test. Three tries averaged, and a trend over weeks, tell the truth.',
        },
      },
      { say: 'Remember measurement error. One more chair stand, or a few degrees of range, may be noise. Look for bigger changes, or a steady trend.' },
      {
        say: 'Then read the result. There are only four answers, and each has a next step.',
        board: {
          title: 'Reading the result',
          lines: [
            'Goal met: well done, set the next goal',
            'Improving, not there yet: keep going, maybe add',
            'No change: dose too low, or missed days?',
            'Worse, or new pain: back off and find the cause',
          ],
        },
      },
      {
        say: 'Then adjust the dose with the rules you wrote. Change one thing at a time where you can, so you know what made the difference.',
        board: {
          title: 'Adjust the dose',
          lines: [
            'Two-for-two met: add 5–10% load or a harder version',
            'Effort too high: lower the load, keep the form',
            'Missed days: fix the schedule first',
            'Balance easy: turn one dial',
          ],
        },
      },
      { say: 'Pain that grows from session to session is a signal to stop that exercise and get it looked at, not to push through.' },
      {
        lab: {
          title: 'Sam’s two-week recheck',
          at: 1,
          intro: 'Come to the parallel bars. Sam is back after two weeks. She will retest, and you will help her read the numbers.',
          steps: [
            {
              do: 'Retest her chair stand',
              see: 'Arms crossed, same chair, same time of day: 16 stands in 30 seconds. Her baseline was 14. Her week-4 goal is 18.',
            },
            {
              do: 'Retest her one-leg stand',
              see: 'Three tries on her right leg, near the bar: 14, 17 and 15 seconds. Her baseline was 8 seconds.',
            },
            {
              do: 'Read the balance',
              ask: 'Her one-leg stand went from 8 seconds to an average of about 15. What do you tell her?',
              replies: [
                'A real gain: keep the plan and turn one dial, such as head turns',
                'No change',
                'Stop balance work',
              ],
              right: 0,
              why: 'Nearly double is far beyond test noise. She can turn one dial, such as head turns or a cushion, still near the counter.',
            },
            {
              do: 'Read her log',
              ask: 'Her log shows she skipped every Friday session. What do you change?',
              replies: [
                'Move Friday to a day she can keep, such as Saturday',
                'Add two more Friday sessions',
                'Nothing: logs do not matter',
              ],
              right: 0,
              why: 'A plan has to fit her real week. Moving the session respects her life and keeps the dose.',
            },
          ],
          record: 'In your own words: what is one change you will make to your own plan, and why?',
          after: 'Retest, read, adjust, write it down. That is a re-evaluation in miniature.',
        },
      },
      {
        solve: {
          title: 'How far to the goal?',
          prompt: 'Sam’s chair stand went from 14 at baseline to 16 now. Her goal is 18. What percent of the way from her baseline to her goal has she come?',
          answer: 50,
          unit: '%',
          hints: [
            'The whole distance is 18 − 14. The distance covered is 16 − 14.',
            '2 out of 4. Turn it into a percent.',
          ],
          solution: 'Whole distance: 18 − 14 = 4 stands. Covered: 16 − 14 = 2. 2 ÷ 4 = 0.5, so 50% of the way, halfway through the plan.',
          after: 'Halfway at the halfway point: she is on track.',
        },
      },
      {
        code: {
          title: 'Write a progress note',
          kind: 'write',
          prompt: 'Write a short progress note on Sam: her retest numbers against baseline and goal, what you changed, and the plan for the next two weeks.',
          starter: 'Doing better. Keep going.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Compares with the baseline', uses: 'baseline|at the start|started at', flags: 'i' },
            { name: 'Names the goal', uses: 'goal', flags: 'i' },
            { name: 'At least four numbers', count: '\\d+', min: 4 },
            { name: 'Says what changed', uses: 'chang|moves?|added|adds|progress', flags: 'i' },
            { name: 'No empty praise', lacks: 'great|awesome|amazing', flags: 'i' },
          ],
          hints: [
            'One line per measure: the number now, the baseline, and the goal.',
            'Then what you changed and why, and when you will retest.',
          ],
          solution: 'Two-week recheck. Chair stand: 16 in 30 seconds, up from a baseline of 14; goal 18 by week 4. Right one-leg stand: average 15 seconds, up from 8; goal 20. She missed both Friday sessions, so Friday moves to Saturday. Split squats progress from 2 sets of 10 to 2 sets of 12 with a 10 lb weight. Balance adds head turns at the counter. Retest the same way in two weeks.',
          review: 'Look for numbers against baseline and goal, each change with its reason, and a retest date. Facts, not cheerleading.',
          after: 'Facts, changes and a date. Any reader can see where she is and where she is going.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell real progress from measurement noise?',
          look: ['same', 'average', 'error', 'noise', 'trend'],
          model: 'I test the same way every time and average several tries. Then I compare the change with the usual error of the test. A change much bigger than the error, or a steady trend over several tests, is likely real.',
        },
      },
      { pause: PAUSE },
      { say: 'Get one outside view. Show your plan and log to a coach, a teacher, or a PT if you know one, and ask what they would change.' },
      { say: 'Ask yourself the five plan-check questions from lesson eight again: matched, full dose, one dial, safe alone, leads to the goal.' },
      { say: 'Write down what you changed and why, with dates. A reader trusts a plan that shows its own corrections.' },
      { say: 'Look back at your log beside the numbers. Weeks with missed sessions often explain a flat result better than the exercises do.' },
      { say: 'If you met a goal early, set the next one now. A met goal is a reason to raise the bar, not to stop.' },
      { say: 'Next lesson you finish the project and learn to show it.' },
    ],
    recap: [
      'Retest exactly as you tested the baseline: same setup, time and warm-up, and average several tries.',
      'Small changes may be noise. Trust big changes and steady trends.',
      'Adjust one thing at a time with the rules you wrote, and fix the schedule before the dose.',
      'Write a progress note: numbers against baseline and goal, what changed, and the next retest.',
    ],
    words: [
      { term: 're-evaluation', means: 'a formal retest that checks progress against the goals and updates the plan' },
      { term: 'progress note', means: 'a short record of results, changes and the next steps' },
      { term: 'trend', means: 'a steady direction across several measurements' },
      { term: 'adherence', means: 'how closely a person actually follows the plan' },
    ],
    homework: {
      deed: 'Retest your baseline, revise your plan, and write a progress note',
      how: '1. Repeat your baseline tests exactly: the same setup, time of day and warm-up, with three tries where you can. 2. Compare with your baseline and goals. 3. Use your progression rule to change the dose, and fix anything your log shows does not fit your week. 4. Write a progress note of about 100 words with the numbers, the changes and the next retest date. 5. Show your plan to one person and write down one thing they suggested.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pt201-16',
    title: 'Project: finish it, show it, and look ahead',
    minutes: 13,
    goals: [
      'Finish the project with a final retest and a results summary',
      'Describe the project honestly on a résumé and in an interview',
      'Name the next steps toward work in therapy or fitness',
    ],
    steps: [
      {
        say: 'Last lesson. You finish your four weeks with a final retest, put the work in one tidy file, and practice telling someone about it.',
        board: {
          title: 'Finish and show',
          lines: ['The final retest', 'A one-page results summary', 'Naming it on a résumé, and what comes next'],
        },
      },
      {
        say: 'The finished project is a short file anyone can read in five minutes.',
        board: {
          title: 'The finished project',
          lines: [
            'Your one-page plan, with its changes and dates',
            'Baseline, midpoint and final test results',
            'A chart of one measure over time',
            'A short summary: what worked, what did not',
          ],
        },
      },
      { say: 'Make the chart in a spreadsheet: one measure, such as chair stands, at weeks 0, 2 and 4. Label both axes and give it a title.' },
      {
        solve: {
          title: 'Your final change',
          prompt: 'Sam’s chair stand was 14 at baseline, 16 at week 2 and 19 at week 4. By what percent did it improve from baseline? Round to the nearest whole percent.',
          answer: 36,
          tolerance: 0.4,
          unit: '%',
          hints: [
            'The gain is 19 − 14. Divide it by the baseline.',
            '5 ÷ 14 = 0.357. Turn it into a percent and round.',
          ],
          solution: '19 − 14 = 5 stands. 5 ÷ 14 = 0.357, about 36%. She passed her goal of 18, and the gain is far bigger than test noise.',
          after: 'A number like that is what makes a summary worth reading.',
        },
      },
      { say: 'Check the file before you share it: no one else’s name, face or details, and nothing that suggests you treated anyone.' },
      {
        say: 'Now the résumé. Say what you really did, with numbers, and claim nothing you are not licensed to do.',
        board: {
          title: 'Honest résumé lines',
          lines: [
            'Say what you did, with numbers',
            'Never imply you treated or diagnosed anyone',
            'True verbs: designed, tested, tracked, revised',
            'Link the file if it is in a portfolio',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is honest and strong for a résumé?',
          replies: [
            'Designed and completed a 4-week exercise program; chair stand rose from 14 to 19',
            'Treated patients with therapeutic exercise',
            'Expert in physical therapy',
          ],
          right: 0,
          why: 'It says what you did, with a number, and claims nothing you are not licensed to do. Never imply you treated patients.',
        },
      },
      {
        code: {
          title: 'Write your project summary',
          kind: 'write',
          prompt: 'Write a short summary of the project for your portfolio: the goal, what you did, the results with numbers, and one thing you would do differently.',
          starter: 'I did an exercise program and it went well.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'States the goal', uses: 'goal', flags: 'i' },
            { name: 'At least three numbers', count: '\\d+', min: 3 },
            { name: 'Gives the length in weeks', uses: '\\b(weeks?|four-week|4-week)\\b', flags: 'i' },
            { name: 'Says what you would change', uses: 'would|next time|differently', flags: 'i' },
            { name: 'Claims no treatment of others', lacks: 'treated|diagnosed|patients', flags: 'i' },
          ],
          hints: [
            'Start with the goal and the numbers you began with.',
            'Then what you did, the final numbers, and one thing you would do differently next time.',
          ],
          solution: 'My goal was to raise my 30-second chair stand from 14 to 18 in four weeks, and to stand on one leg for 20 seconds. I screened myself with the PAR-Q+, tested a baseline, and followed a one-page plan three days a week, logging every session. At week 2 I moved a missed Friday session to Saturday and added reps. By week 4 my chair stand was 19 and my one-leg stand averaged 21 seconds. Next time I would film every exercise in the first week, not just one.',
          review: 'Look for a goal with numbers, the method in a sentence or two, the results, and one honest lesson. Nothing should claim clinical work.',
          after: 'Clear, honest and measured. That paragraph does more for you than a page of adjectives.',
        },
      },
      { say: 'In an interview, tell it as a short story: the goal, what you measured, one problem you fixed, and the result. Under a minute.' },
      {
        check: {
          ask: 'An interviewer asks, "What was hard about your project?" Which answer works best?',
          replies: [
            'Nothing was hard',
            'I kept skipping Fridays. My log showed it, so I moved the session and stayed on track',
            'I do not remember',
          ],
          right: 1,
          why: 'It names a real problem, shows how you found it with data, and what you did. Interviewers listen for exactly that.',
        },
      },
      {
        say: 'And what comes next? There are several real paths from here, and this class counts toward all of them.',
        board: {
          title: 'What comes next',
          lines: [
            'PT 301: orthopedic and sports rehabilitation',
            'A PT aide or tech job: real clinic hours',
            'Fitness certifications: ACE, ACSM, NASM, NSCA',
            'The DPT: prerequisites, observation hours',
            'U.S. PTs: a DPT, then the NPTE and a state license',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: write the one-minute story of your project, as you would tell it in an interview.',
          example: 'I wanted stronger legs for hiking. I tested 14 chair stands, wrote a plan, logged it, fixed my schedule, and reached 19.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask one person to look it over: a coach, a teacher, a PT, or a friend. Ask them what was clear and what was not.' },
      { say: 'Keep the raw log too. If someone asks how you got a number, you can show them.' },
      { say: 'Keep your program going after the class. The best result of this project may be a stronger you a year from now.' },
      { say: 'Put the project on one line of your résumé under projects, and keep the PDF ready to send if someone asks.' },
      { say: 'You can now measure, choose, dose, progress, document and explain exercise. That is the core of therapeutic exercise. Well done.' },
    ],
    recap: [
      'Finish with a final retest done the same way, a chart of one measure, and a short summary.',
      'Check the file for anyone else’s details, and for any claim that you treated someone.',
      'On a résumé, say what you did with numbers. In an interview, tell the goal, a problem fixed and the result.',
      'Next steps: PT 301, aide or tech work, a fitness certification, and the DPT path to a license.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'results summary', means: 'a short paragraph giving the goal, the method and the measured outcome' },
      { term: 'PT aide', means: 'an unlicensed helper in a therapy clinic who works under a PT’s supervision' },
      { term: 'Doctor of Physical Therapy (DPT)', means: 'the graduate degree U.S. physical therapists earn before licensing' },
      { term: 'NPTE', means: 'the National Physical Therapy Examination, which U.S. PTs pass to be licensed' },
    ],
    homework: {
      deed: 'Finish your project file, chart your results and write three résumé lines',
      how: '1. Do your final retest the same way as before. 2. Put your plan, log, test results and a chart of one measure into one PDF. 3. Write a 100-word summary and three honest résumé lines with numbers. 4. Record your one-minute interview story on your phone. 5. Show the file to one person and write down one thing they said.',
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
  {
    ask: 'A patient raises her arm overhead for a shoulder measurement, and her low back arches off the table. What should you do before recording the number?',
    replies: ['Cue her to keep her back flat, then measure again', 'Record the higher number', 'Push her arm further', 'Measure only the other arm'],
    right: 0,
    why: 'The arch is a substitution: the back adds motion that is not the shoulder’s. A cue and a remeasure make the number honest.',
  },
  {
    ask: 'Using the Epley formula, 1RM = load × (1 + reps ÷ 30), what is the estimated one-rep max for 10 reps with 60 lb?',
    replies: ['70 lb', '90 lb', '80 lb', '66 lb'],
    right: 2,
    why: '10 ÷ 30 = 0.333. 60 × 1.333 = 80 lb. It is an estimate, so effort ratings on the next sets check it.',
  },
  {
    ask: 'During a hamstring stretch, a patient feels tingling down into her foot. What does it most likely mean?',
    replies: ['The stretch is working well', 'A nerve is being stretched, so ease off', 'She should bounce to loosen it', 'The muscle is now fully lengthened'],
    right: 1,
    why: 'Tingling points to a nerve, not a short muscle. Ease off, note it, and check the nerve instead of pushing harder.',
  },
  {
    ask: 'In the CDC’s 4-stage balance test, which result points to a higher risk of falling?',
    replies: ['Holding feet side by side for 10 seconds', 'Passing the first three stages', 'Rising from a chair 15 times in 30 seconds', 'Not holding the heel-to-toe stance for 10 seconds'],
    right: 3,
    why: 'Each stage is held 10 seconds. Not holding tandem, heel to toe, for 10 seconds is linked to a higher fall risk.',
  },
  {
    ask: 'Which goal for a patient after a knee replacement is measurable?',
    replies: ['Improve her walking', 'In 6 weeks, she will climb 14 stairs with one rail and no walker', 'She will feel stronger soon', 'She will do her exercises'],
    right: 1,
    why: 'It has who, a real task, a number, the help needed and a time. Anyone can say whether it was met.',
  },
  {
    ask: 'A patient with low back pain reports new numbness in the groin area and trouble passing urine. What is the right action?',
    replies: ['Begin core strengthening', 'Rest for a week and recheck', 'Send her for emergency care at once', 'Teach her a hip hinge'],
    right: 2,
    why: 'Saddle numbness and new bladder trouble are red flags for cauda equina syndrome, which needs emergency care within hours.',
  },
  {
    ask: 'Which home program of leg strength, balance and walking has cut falls in older adults by about a third in trials?',
    replies: ['The Otago Exercise Program', 'The Epley program', 'The Borg program', 'The 8-minute program'],
    right: 0,
    why: 'The Otago Exercise Program, done at home about three times a week with walking, reduced falls by roughly 35 percent in trials.',
  },
  {
    ask: 'A patient’s resting blood pressure is 212/114 just before his exercise session. What do you do?',
    replies: ['Start with light exercise', 'Exercise hard to bring it down', 'Go ahead if he feels fine', 'Do not start; let him rest, recheck, and report it'],
    right: 3,
    why: 'A resting pressure over about 200/110 is a reason not to start. Rest, recheck, and tell the PT and his doctor the same day.',
  },
  {
    ask: 'Under Medicare’s 8-minute rule, how many 15-minute units are billed for 25 minutes of therapeutic exercise and nothing else timed?',
    replies: ['1', '3', '2', '0'],
    right: 2,
    why: '23 to 37 minutes counts as 2 units. The minutes in the note must support the units billed.',
  },
  {
    ask: 'A patient takes a beta-blocker for his heart. What is a better guide to his exercise effort than heart rate?',
    replies: ['His body weight', 'The RPE scale and the talk test', 'The room temperature', 'The number of exercises done'],
    right: 1,
    why: 'Beta-blockers keep the heart rate low, so it under-reports effort. How hard it feels and whether he can talk are better guides.',
  },
];
