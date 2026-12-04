// PT 302 — Neurologic & Geriatric Rehabilitation. Professor Wendell Ostrander,
// the Rehabilitation Gym (the Teaching Infirmary). Stroke and brain injury,
// walking and transfer training, preventing falls in older adults, and
// exercise with chronic conditions. Its stations: 0 the demonstration table,
// 1 the parallel bars (Walt: the walk, the fall-risk screen; Priya shows a
// foot-drop gait), 2 the treatment table (Priya as a patient after a stroke;
// the pre-exercise check). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pt302-1',
    title: 'Stroke and brain injury',
    minutes: 14,
    goals: [
      'Tell the two kinds of stroke apart and name the FAST warning signs',
      'Explain which side of the body a brain injury affects, and what spasticity is',
      'Describe the principles that drive recovery after a stroke',
    ],
    steps: [
      {
        say: 'Welcome to neurologic rehab. The injury is not in a joint or a muscle. It is in the brain, and the muscles wait for orders that never arrive.',
        board: {
          title: 'PT 302 · Lesson 1: Stroke',
          lines: ['Two kinds of stroke, and FAST', 'Which side, and what it does', 'Tone and spasticity', 'How recovery works'],
        },
      },
      { say: 'A stroke happens when blood flow to part of the brain is cut off, or a vessel in the brain bleeds. Starved brain cells begin to die within minutes.' },
      {
        say: 'Roughly eight or nine in ten strokes are ischemic: a clot blocks a vessel. The rest are hemorrhagic: a vessel bursts and bleeds into the brain.',
        board: {
          title: 'Two kinds of stroke · FAST',
          lines: [
            'Ischemic: a blocked artery (the large majority)',
            'Hemorrhagic: a bleeding vessel',
            'F Face drooping · A Arm weakness',
            'S Speech trouble · T Time: call 911',
            'Note the time the person was last known well',
          ],
        },
      },
      { say: 'Time matters: some patients can get clot-busting medicine if they arrive within about four and a half hours of when they were last known well.' },
      { say: 'Many teach BE FAST now, adding sudden loss of Balance and sudden Eye trouble. In the U.S., any of these signs means call 911.' },
      {
        check: {
          ask: 'A man at dinner suddenly slurs his words and his right mouth droops. He says he feels fine. What do you do first?',
          replies: ['Let him lie down and see how he is tomorrow', 'Call 911 and note the time it began', 'Give him aspirin and a glass of water', 'Drive him to his own doctor next week'],
          right: 1,
          why: 'Face droop and slurred speech are two of the FAST signs. Call 911 right away and note when it started. Do not give pills or wait, because the time is part of the treatment.',
        },
      },
      {
        say: 'Each side of the brain mostly runs the opposite side of the body. A stroke on one side causes weakness, called hemiparesis, on the other.',
        board: {
          title: 'Which side?',
          lines: [
            'Left brain stroke: right-side weakness',
            '  often trouble with speech and language (aphasia)',
            'Right brain stroke: left-side weakness',
            '  often neglect of the left side, poor attention',
            'Hemiparesis = weakness of one side',
          ],
        },
      },
      { say: 'In most people, language lives in the left brain. A right-brain stroke can leave a person ignoring everything on their left: neglect, not blindness.' },
      {
        check: {
          ask: 'A woman has a weak right arm and leg and struggles to find words. Which side of her brain was most likely hurt?',
          replies: ['The right side', 'Both sides equally', 'The left side', 'Her spinal cord only'],
          right: 2,
          why: 'Right-side weakness points to the left brain, and language trouble does too, since language usually lives on the left. The brain controls the opposite side of the body.',
        },
      },
      { say: 'Not every brain injury is a stroke. A traumatic brain injury, from a fall or crash, can weaken one or both sides and upset memory, attention and mood.' },
      { say: 'Muscle tone is the resistance a relaxed muscle gives when you move it. Right after a stroke the limb is often floppy. Later, many develop spasticity.' },
      { say: 'Spasticity is resistance that grows with speed. It tends to pull the arm into a bent, tucked position and the leg into a straight, pointed one.' },
      { say: 'The pointed foot, with weak muscles that should lift it, makes the toes catch: foot drop. Many swing the leg out in an arc to clear the floor.' },
      {
        say: 'The brain can reorganize: neuroplasticity. Recovery is fastest in the first weeks to three months, but it can continue for years with practice.',
        board: {
          title: 'What drives recovery',
          lines: [
            'Start early, as soon as the team says it is safe',
            'Practice the real task, not just isolated movements',
            'Many repetitions, and hard enough to be a challenge',
            'Meaningful tasks: dressing, reaching, walking',
            'Feedback, and rest between bouts',
          ],
        },
      },
      { say: 'Protect the weak shoulder. Never pull a patient up by the weak arm. Rest the arm supported on a pillow or table and handle it gently.' },
      {
        lab: {
          title: 'Signs and tone after a stroke',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing a patient with right-side weakness after a stroke. Check what you see, step by step.',
          steps: [
            {
              do: 'Check the face and the arms',
              see: 'Priya smiles and the right corner of her mouth lags. She holds both arms out, palms up, eyes closed. Within seconds her right arm drifts downward.',
            },
            {
              do: 'Read the pattern',
              ask: 'Her right side is affected. Which side of the brain was most likely hurt?',
              replies: ['The left side', 'The right side', 'Both equally'],
              right: 0,
              why: 'Each side of the brain controls the opposite side of the body. A weak right side means the left brain.',
            },
            {
              do: 'Move her right elbow slowly',
              see: 'You bend and straighten her relaxed elbow slowly. It moves almost freely, with only a small catch.',
            },
            {
              do: 'Move it fast',
              see: 'You repeat the movement quickly. This time the arm resists and catches part of the way, then gives. The faster the move, the stronger the catch.',
            },
            {
              do: 'Name what you felt',
              ask: 'What does a catch that grows with speed show?',
              replies: ['A broken bone', 'Spasticity', 'Weakness alone'],
              right: 1,
              why: 'Spasticity is resistance that depends on speed. Weakness alone would feel the same fast or slow.',
            },
            {
              do: 'Position the arm',
              ask: 'She sits at the table. Where does her weak arm rest?',
              replies: ['Hanging at her side', 'Supported on the table or a pillow', 'Pulled tight against her chest'],
              right: 1,
              why: 'A supported arm protects the shoulder from being dragged down. Hanging or pulling the arm into the chest invites pain and tightness.',
            },
          ],
          record: 'In your own words: how did you tell spasticity from plain weakness?',
          after: 'Priya was acting, but those signs are what you will see on a stroke unit: a drooping face, a drifting arm and a catch that grows with speed.',
        },
      },
      {
        solve: {
          title: 'How much of the window is left?',
          prompt: 'A woman was last seen well at 11:40 AM. She arrived at the hospital at 1:25 PM. A commonly cited window for clot-busting medicine is 4.5 hours from last known well. How many minutes of that window remain?',
          answer: 165,
          unit: 'minutes',
          hints: ['4.5 hours is 270 minutes. Find the minutes from 11:40 to 1:25.', 'From 11:40 to 1:25 is 105 minutes. Subtract from 270.'],
          solution: '11:40 AM to 1:25 PM is 1 hour 45 minutes, which is 105 minutes. The window is 4.5 × 60 = 270 minutes, and 270 − 105 = 165 minutes left. The stroke team decides who is eligible.',
          after: 'Time is brain. Every minute of delay costs neurons, which is why FAST matters.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the keys to getting good recovery of movement after a stroke?',
          look: ['practice', 'repetition', 'early', 'task', 'brain'],
          model: 'The brain can rewire, so recovery needs lots of practice of real tasks, started early and made challenging. Repetition and meaningful goals, like walking or reaching, give the brain a reason to rebuild those pathways.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we get a patient out of bed and walking safely. That is where your hands and your attention are tested.' },
    ],
    recap: [
      'Most strokes are ischemic (a blockage), and the rest are hemorrhagic (a bleed). FAST: Face, Arm, Speech, Time, call 911.',
      'A brain injury weakens the opposite side of the body. Left brain strokes often affect language, right brain strokes often cause neglect.',
      'Spasticity is resistance that grows with speed. Foot drop makes a patient catch the toes.',
      'Recovery needs early, repeated, challenging practice of real tasks. Support the weak arm and never pull on it.',
    ],
    words: [
      { term: 'ischemic stroke', means: 'a stroke caused by a blocked blood vessel' },
      { term: 'hemorrhagic stroke', means: 'a stroke caused by a bleeding vessel in the brain' },
      { term: 'hemiparesis', means: 'weakness of one side of the body' },
      { term: 'aphasia', means: 'trouble with speaking or understanding language' },
      { term: 'spasticity', means: 'muscle stiffness that grows with the speed of stretch' },
      { term: 'traumatic brain injury (TBI)', means: 'brain damage from a blow or jolt to the head, as in a fall or a crash' },
      { term: 'neuroplasticity', means: 'the brain’s ability to reorganize and learn new pathways' },
    ],
    homework: {
      deed: 'Teach someone the FAST signs and what to do',
      how: 'Choose a friend or relative. In five minutes, explain Face, Arm, Speech, Time, and say you would call 911 and note when it began. Ask them to repeat it back. Write down whether they got all four.',
      link: 'https://www.stroke.org/en/about-stroke/stroke-symptoms',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pt302-2',
    title: 'Walking and transfer training',
    minutes: 14,
    goals: [
      'Perform and guard a stand-pivot transfer safely',
      'Describe levels of assistance and common gait problems after a stroke',
      'Measure walking speed and classify what it means',
    ],
    steps: [
      {
        say: 'Before a patient can walk, they have to get up. Getting from bed to chair, called a transfer, is the first mobility task that matters.',
        board: {
          title: 'PT 302 · Lesson 2: Transfers and walking',
          lines: ['Safe transfers and guarding', 'Levels of assistance', 'Gait problems and aids', 'Walking speed'],
        },
      },
      { say: 'Safety first. Look at the room: brakes locked on the chair, a clear floor, shoes on. A gait belt goes around the waist, snug, over clothing.' },
      {
        say: 'In a stand-pivot transfer the patient stands, turns on their feet and sits. With one side weak, the patient moves toward the strong side.',
        board: {
          title: 'Stand-pivot transfer',
          lines: [
            'Chair next to the bed on the patient’s stronger side',
            'Brakes on; scoot to the edge; feet flat',
            'Stand on the count of three; you steady the weak knee',
            'Pivot toward the strong side, reach back, sit slowly',
            'Guard from the weak side, hands on the gait belt',
          ],
        },
      },
      { say: 'Why the strong side? The strong leg bears the weight while the weak one follows. You stand on the weak side, with your knee blocking theirs.' },
      { say: 'Tell the patient what you will do and when. “Ready? One, two, three, stand.” A patient who knows the count stands better and is less afraid.' },
      {
        say: 'How much help the patient needs is described in levels. Everyone on the team uses the same words, so a note means the same to all.',
        board: {
          title: 'Levels of assistance',
          lines: [
            'Independent: needs no one',
            'Supervision: stand by, no touch · Contact guard: hands on',
            'Minimal assist: patient does 75% or more',
            'Moderate assist: patient does 50 to 74%',
            'Maximal assist: 25 to 49%. Total assist: under 25%',
          ],
        },
      },
      {
        check: {
          ask: 'You lift and steady a patient through a transfer. He does about 60% of the effort himself. What level of assistance is that?',
          replies: ['Moderate assist', 'Minimal assist', 'Maximal assist', 'Supervision'],
          right: 0,
          why: 'Doing 50 to 74% of the task himself is moderate assist. Minimal assist is 75% or more, maximal assist is 25 to 49%.',
        },
      },
      { say: 'Gait after a stroke has a typical look. The hip hitches, the leg swings out in an arc, and the toe may drag. It is a clever workaround.' },
      { say: 'Foot drop is often helped by an ankle-foot orthosis, an AFO, a brace that holds the foot up. It can reduce trips, and it does not replace training.' },
      { say: 'Walking practice works best with many steps. Options: the parallel bars, a treadmill with a harness, or a walker with a therapist guarding.' },
      {
        say: 'To follow progress, time the walk. The 10-meter walk test gives speed in meters per second, a number that tracks well with real-world mobility.',
        board: {
          title: '10-meter walk test',
          lines: [
            'Speed = 10 meters ÷ seconds',
            'Example: 10 m in 20 s = 0.5 m/s',
            'Below 0.4 m/s: mostly household walking',
            '0.4 to 0.8 m/s: limited community walking',
            'Above 0.8 m/s: community walking',
          ],
        },
      },
      { say: 'These cutoffs are a rough guide, not a verdict. A patient’s goals, aids and safety all matter, but the number tells you where to begin.' },
      {
        check: {
          ask: 'A patient with right-side weakness uses a cane. In which hand does he hold it?',
          replies: ['His right hand, on the weak side', 'His left hand, the strong side', 'Either hand, they are the same', 'He should carry it, not use it'],
          right: 1,
          why: 'The cane goes in the hand opposite the weak leg, so with a weak right leg it goes in the left hand. It moves forward with the weak leg and takes some load off it.',
        },
      },
      {
        lab: {
          title: 'The walk, the gait and the stopwatch',
          at: 1,
          intro: 'Come to the parallel bars. Priya plays a patient with a weak right side. Walt volunteers for the timed walk. Both wear a gait belt.',
          steps: [
            {
              do: 'Fit the gait belt',
              ask: 'Where does the gait belt go?',
              replies: ['Snug around the waist, over clothing', 'Around the chest, loose', 'Around the knees'],
              right: 0,
              why: 'The belt sits at the waist, snug enough that you can grip it with a hand under it, so you can steady the patient at their center of mass.',
            },
            {
              do: 'Guard her stand-pivot',
              ask: 'Priya sits in a chair by the bars, weak right side. She will pivot to a wheelchair on her left. Where do you stand?',
              replies: ['On her weak right side, hands on the belt', 'On her strong left side, in the chair’s way', 'Behind her, pulling her up by the arms'],
              right: 0,
              why: 'You guard the weak side, block her right knee with yours and hold the belt. She pivots toward the strong side, so the chair is on her left.',
            },
            {
              do: 'Watch Priya’s foot-drop walk',
              see: 'Priya walks the bars with her right toes catching the floor. She hitches her hip and swings the leg out in an arc to clear the ground.',
            },
            {
              do: 'Choose a helper',
              ask: 'Which device would you try first to help her toes clear the floor?',
              replies: ['A wheelchair', 'A hemi-walker only', 'An ankle-foot orthosis (AFO)'],
              right: 2,
              why: 'An AFO holds the foot up so the toes clear the ground. A wheelchair would reduce walking practice.',
            },
            {
              do: 'Time Walt over 10 meters',
              see: 'Two tape marks, ten meters apart, with a few steps of runway before the first and after the second. Walt walks at his usual pace with his walker. The stopwatch reads 14 seconds between the marks.',
            },
            {
              do: 'Work out the speed',
              ask: 'Walt covered 10 meters in 14 seconds. What is his walking speed and category?',
              replies: ['About 0.71 m/s, limited community walking', 'About 1.4 m/s, community walking', 'About 0.3 m/s, household walking'],
              right: 0,
              why: '10 ÷ 14 is about 0.71 m/s, in the 0.4 to 0.8 range for limited community walking. Dividing seconds by meters gives the wrong 1.4.',
            },
          ],
          record: 'In your own words: why is walking speed a useful number to track?',
          after: 'Guarding, an AFO and a stopwatch: three small tools that make walking safer, and visible.',
        },
      },
      {
        solve: {
          title: 'Speed from a stopwatch',
          prompt: 'A patient walks 10 meters in 20 seconds. What is her walking speed, in meters per second?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'm/s',
          hints: ['Speed is distance divided by time.', '10 meters divided by 20 seconds.'],
          solution: 'Speed = 10 m ÷ 20 s = 0.5 m/s. That is in the limited community range, 0.4 to 0.8 m/s.',
          after: 'Re-test in a few weeks. A change of 0.1 m/s or more is meaningful in many patients.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe how you would guard a stand-pivot transfer with a weak right side.',
          example: 'Chair on the strong left side, brakes on, gait belt on, I stand on the weak side and block the knee, count to three, pivot toward the strong side, sit slowly.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the other big group who struggle with walking, older adults, and how we keep them from falling.' },
    ],
    recap: [
      'Prepare first: brakes locked, clear floor, gait belt on. Stand-pivot transfers go toward the strong side, with the therapist guarding the weak side.',
      'Levels of assistance run from independent through minimal (75% or more), moderate (50 to 74%) and maximal (25 to 49%).',
      'Foot drop and hip hiking are common after a stroke. An AFO can help the toes clear the floor.',
      'Walking speed = 10 m ÷ seconds. Below 0.4 m/s is household, 0.4 to 0.8 limited community, above 0.8 community.',
    ],
    words: [
      { term: 'transfer', means: 'moving from one surface to another, like bed to chair' },
      { term: 'gait belt', means: 'a belt around the waist used to steady a patient' },
      { term: 'contact guard', means: 'hands on the patient for safety, but giving no lifting help' },
      { term: 'ankle-foot orthosis (AFO)', means: 'a brace that holds the foot up so the toes clear the floor' },
      { term: 'circumduction', means: 'swinging a stiff leg out in an arc while walking' },
      { term: '10-meter walk test', means: 'timing a 10-meter walk to find speed' },
    ],
    homework: {
      deed: 'Time a walk and compute walking speed',
      how: 'Mark 10 meters with a tape measure or about 33 feet in a hallway. Start a few steps before the first mark and keep going a few steps past the second. Have someone with a stopwatch time you at your normal pace between the marks. Compute 10 ÷ seconds. Repeat after 3 days. Compare with the categories on the board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pt302-3',
    title: 'Preventing falls in older adults',
    minutes: 14,
    goals: [
      'Name the major risk factors for falls in older adults',
      'Run and interpret the three key screening questions and tests',
      'List the interventions with the best evidence for preventing falls',
    ],
    steps: [
      {
        say: 'Falls are one of the most preventable harms we see. In the U.S., about one in four adults 65 and older falls each year.',
        board: {
          title: 'PT 302 · Lesson 3: Preventing falls',
          lines: ['Why older adults fall', 'Screening: questions and tests', 'What works to prevent falls', 'Medicines and the home'],
        },
      },
      { say: 'Many falls cause serious injury, like a broken hip, and falls are a leading cause of injury death in older adults. Fear after a fall is its own harm.' },
      {
        say: 'Falls rarely have one cause. They are a pile-up of risk factors, and the more a person has, the greater the risk.',
        board: {
          title: 'Common risk factors',
          lines: [
            'A previous fall; weak legs; poor balance or gait',
            'Medicines, especially sedatives, and four or more drugs',
            'Dizziness on standing (orthostatic hypotension)',
            'Poor vision, foot problems, unsafe shoes',
            'Home hazards: loose rugs, dim light, stairs',
          ],
        },
      },
      { say: 'Orthostatic hypotension is a drop in blood pressure on standing. A systolic drop of 20 or a diastolic drop of 10 within three minutes counts.' },
      {
        check: {
          ask: 'A man lies at 132/78. After standing for a minute his pressure is 108/70, and he says he feels dizzy. Which describes this?',
          replies: ['Normal; blood pressure always varies', 'A drop that meets the orthostatic hypotension cutoff', 'High blood pressure', 'A problem only if he falls'],
          right: 1,
          why: 'His systolic fell 24 points, more than the 20-point cutoff, and he is dizzy. That is a fall risk worth reporting to his doctor.',
        },
      },
      {
        say: 'In the U.S. the CDC’s STEADI program gives a simple path. Start with three questions. If any answer is yes, test further.',
        board: {
          title: 'STEADI: screen first',
          lines: [
            '1 Do you feel unsteady when standing or walking?',
            '2 Do you worry about falling?',
            '3 Have you fallen in the past year?',
            'Any yes: assess gait, strength and balance',
          ],
        },
      },
      {
        say: 'Three quick tests follow. You know the first from PT 201. All three come with cutoffs, which are a guide, not a diagnosis.',
        board: {
          title: 'Three STEADI tests',
          lines: [
            'Timed Up and Go: 12 seconds or more = at risk',
            '30-Second Chair Stand: below the average for age and sex',
            '4-Stage Balance: cannot hold tandem 10 s = at risk',
            'Stages: feet together, semi-tandem, tandem, one leg',
          ],
        },
      },
      { say: 'Fear of falling is a risk factor too. People who fear a fall move less, grow weaker and fall more. Reassurance plus training breaks the cycle.' },
      { say: 'The tests do not label a person. They point to what to work on: slow chair stands mean leg strength, a failed tandem stance means balance.' },
      { say: 'What works? The best evidence is for exercise. Programs that challenge balance and add leg strength, done several hours a week in total, cut falls.' },
      { say: 'Tai Chi and the Otago program, a set of home strength and balance exercises, both have good evidence. Walking alone is good, but it is not enough.' },
      { say: 'Beyond exercise: a doctor or pharmacist reviews medicines, an eye exam checks vision, and a home visit finds hazards. Grab bars and night lights help.' },
      {
        check: {
          ask: 'An older woman’s only home exercise is a daily easy walk. What would you add to cut her fall risk most?',
          replies: ['Longer walks at the same pace', 'Balance and leg-strength exercises that challenge her', 'Bed rest after any wobble', 'Avoiding stairs and standing for good'],
          right: 1,
          why: 'Falls drop most with programs that challenge balance and build leg strength. Walking alone is good for the heart but does not train balance enough.',
        },
      },
      {
        lab: {
          title: 'A fall-risk screen, with Walt',
          at: 1,
          intro: 'Come to the parallel bars. Walt agreed to be screened. Priya has the stopwatch and the forms. Follow the STEADI path.',
          steps: [
            {
              do: 'Ask the three questions',
              see: 'Walt says he feels steady and does not worry about falling. But he did trip on a loose rug last spring and landed hard on his hand.',
            },
            {
              do: 'Decide what next',
              ask: 'One yes of the three questions. What is the next step?',
              replies: ['Nothing; one fall is just bad luck', 'Assess his gait, strength and balance', 'Send him to the hospital'],
              right: 1,
              why: 'Any yes means assess. A fall in the past year is one of the strongest predictors of another.',
            },
            {
              do: 'Time the Timed Up and Go',
              see: 'Walt rises from the chair, walks 3 meters, turns, returns and sits. Priya’s stopwatch reads 13.1 seconds.',
            },
            {
              do: 'Read the result',
              ask: 'STEADI flags 12 seconds or more. What does 13.1 seconds show?',
              replies: ['Normal; no concern', 'Cannot tell from a time', 'Higher risk of falling; he is at or above the cutoff'],
              right: 2,
              why: '13.1 is above 12 seconds, so the test flags him. It is a sign to look further, not a verdict.',
            },
            {
              do: 'Try the 4-stage balance test',
              see: 'Feet together for 10 seconds: fine. Semi-tandem for 10 seconds: fine. Tandem: he wobbles and steps out at 6 seconds. You stop there.',
            },
            {
              do: 'Review his medicines',
              ask: 'Walt takes five prescriptions, including a sleeping pill and a blood pressure pill. Who should review them?',
              replies: ['His doctor or pharmacist, with your findings passed on', 'You, by changing his doses', 'Nobody, it is not important'],
              right: 0,
              why: 'Only the prescriber or pharmacist changes medicines. You flag the concern and send your test results, since sedatives and blood pressure drugs raise fall risk.',
            },
          ],
          record: 'In your own words: what things put Walt at risk, and what would you do about each?',
          after: 'A fall, a slow walk, a failed tandem stance and five medicines: together they make a plan, with exercise first.',
        },
      },
      {
        solve: {
          title: 'The size of a blood pressure drop',
          prompt: 'A patient lies at 140/82. After standing for one minute her pressure is 112/74. By how many points did her systolic pressure fall?',
          answer: 28,
          unit: 'points',
          hints: ['Systolic is the top number.', 'Subtract 112 from 140.'],
          solution: '140 − 112 = 28 points. That is more than the 20-point cutoff, so it meets the orthostatic hypotension definition. Report it to her doctor.',
          after: 'Her diastolic fell 8, below its cutoff of 10, but only one needs to be met.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a fall rarely caused by just one thing, and what does that mean for prevention?',
          look: ['several', 'risk', 'balance', 'strength', 'medicines'],
          model: 'Falls come from a mix: weak legs, poor balance, medicines, vision and hazards at home. So prevention has to address several of them, with exercise as the main piece and other pieces added for what the screen finds.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last piece: exercising safely when someone also has a heart, lung or sugar problem.' },
    ],
    recap: [
      'Falls come from many risk factors at once: weakness, poor balance, medicines, dizziness on standing, vision, footwear and hazards.',
      'STEADI screens with three questions. Any yes leads to TUG (12 s or more), chair stands and the 4-stage balance test.',
      'Orthostatic hypotension: a systolic fall of 20 or a diastolic fall of 10 within three minutes of standing.',
      'Exercise that challenges balance and strength has the strongest evidence. Medicine changes belong to the doctor or pharmacist.',
    ],
    words: [
      { term: 'fall risk', means: 'the chance that a person will fall, from several causes combined' },
      { term: 'orthostatic hypotension', means: 'a blood pressure drop on standing that can cause dizziness' },
      { term: 'STEADI', means: 'a CDC program for screening and preventing falls in older adults' },
      { term: 'Timed Up and Go (TUG)', means: 'timing a rise, a 3-meter walk, a turn and a sit' },
      { term: 'tandem stance', means: 'standing with one foot directly in front of the other' },
      { term: 'Otago program', means: 'home strength and balance exercises that reduce falls' },
    ],
    homework: {
      deed: 'Do a home-hazard walk-through for an older relative',
      how: 'Walk through the home of a grandparent, neighbor or your own. Check for loose rugs, dim hallways, cords, stairs without rails, bathrooms without grab bars and shoes that slip. Write down five things to fix and how, and share the list with them.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pt302-4',
    title: 'Exercise with chronic conditions',
    minutes: 14,
    goals: [
      'Check a patient safely before exercise and know when to stop',
      'Use heart rate, the talk test and perceived exertion to set intensity',
      'Adapt exercise for diabetes, heart, lung and joint conditions',
    ],
    steps: [
      {
        say: 'Many patients have several conditions: high blood pressure, diabetes, a heart or lung problem, arthritis. Exercise helps nearly all of them.',
        board: {
          title: 'PT 302 · Lesson 4: Chronic conditions',
          lines: ['Checks before exercise', 'Setting the intensity', 'Four common conditions', 'When to stop'],
        },
      },
      { say: 'The question is not whether to exercise, but how. Start low, go slow, and watch the person, not just the plan.' },
      {
        say: 'Every older adult benefits from the same general targets. They are the baseline, and you scale them to the patient.',
        board: {
          title: 'General targets for older adults',
          lines: [
            'Aerobic: 150 minutes a week of moderate activity',
            'Strength: all major muscle groups, 2 or more days a week',
            'Balance work several days a week',
            'Some is better than none; build up slowly',
          ],
        },
      },
      { say: 'Before a session, take a pulse, a blood pressure and ask how they feel. Resting numbers set today’s limit, not last week’s.' },
      { say: 'If resting blood pressure is very high, above about 200 over 110, do not start. Check with the patient’s medical team first.' },
      {
        say: 'How hard is hard enough? Three simple measures: heart rate, a talk test, and a perceived exertion scale from 0 to 10.',
        board: {
          title: 'Setting intensity',
          lines: [
            'Estimated max heart rate = 220 − age (rough, ±10 or more)',
            'Moderate: about 50 to 70% of that maximum (AHA)',
            'Talk test: can talk in sentences, not sing = moderate',
            'Perceived exertion 0 to 10: aim for about 5 to 6',
            'Beta-blockers slow the pulse: use the talk test and scale',
          ],
        },
      },
      {
        check: {
          ask: 'A patient on a beta-blocker has a resting pulse of 55 and it barely rises with effort. How do you judge his exercise intensity?',
          replies: ['Use only his heart rate, as always', 'Use the talk test and perceived exertion instead', 'Stop all exercise', 'Double the target pulse'],
          right: 1,
          why: 'Beta-blockers hold the heart rate down, so pulse targets mislead. The talk test and a perceived exertion score track how hard he is really working.',
        },
      },
      { say: 'Diabetes first. Exercise lowers blood sugar. On insulin or some diabetes pills, a patient can go too low: sweating, shaking, confusion. Know the plan.' },
      { say: 'Check glucose first. At about 70 mg/dL or less, treat the low with fast sugar. Many plans add a snack below about 90 to 100 if on insulin.' },
      { say: 'Foot care matters, too. Numb feet can hide blisters. Check shoes and socks before and the skin after. That is routine, not extra.' },
      { say: 'Heart disease and high blood pressure: start gently, warm up and cool down, and never hold the breath while straining. Breathe out on the effort.' },
      {
        say: 'Know the stop signs before you start. If any appears, stop the exercise and get help.',
        board: {
          title: 'Stop and call for help',
          lines: [
            'Chest pain or pressure',
            'Sudden or severe shortness of breath',
            'Dizziness, faintness or confusion',
            'A very rapid or irregular heartbeat',
          ],
        },
      },
      { say: 'Lung disease, like COPD: breathe in through the nose, out slowly through pursed lips, and pace the effort. Many teams keep oxygen at 88% or above.' },
      {
        check: {
          ask: 'A patient with COPD walks and his pulse oximeter falls to 85%, and he is getting breathless. What do you do?',
          replies: ['Walk faster to finish', 'Stop, rest, use pursed-lip breathing and recheck', 'Remove the oximeter', 'Add a second set of exercises'],
          right: 1,
          why: 'A reading under about 88% with breathlessness means stop. Rest and slow, pursed-lip breathing usually bring it back up. Report it if it does not.',
        },
      },
      { say: 'Arthritis: movement helps, because stiff joints get worse with rest. Use low-impact work, choose pain-guided effort, and warm the joints up first.' },
      {
        lab: {
          title: 'The pre-exercise check',
          at: 2,
          intro: 'Come to the treatment table. Walt is here for a session, and Priya has taken his numbers. Decide what is safe, then pick the intensity.',
          steps: [
            {
              do: 'Read his blood pressure and pulse',
              see: 'Priya reports blood pressure 148 over 88 and a pulse of 74, sitting quietly. Walt says he feels fine and slept well.',
            },
            {
              do: 'Decide',
              ask: 'Is it all right to begin a moderate session?',
              replies: ['Yes, with a warm-up and watching how he feels', 'No, any pressure above 120 means stop', 'Only if he skips the warm-up'],
              right: 0,
              why: 'The usual caution applies above about 200/110 at rest. His 148/88 is elevated but fine for gentle, monitored work, with a proper warm-up.',
            },
            {
              do: 'Check his blood sugar',
              see: 'Walt takes insulin for type 2 diabetes. His fingerstick reads 82 mg/dL, and he has not eaten for three hours.',
            },
            {
              do: 'Act on the glucose',
              ask: 'What is a sensible step before exercise?',
              replies: ['Exercise right now', 'Take some carbohydrate first, then recheck', 'Give him more insulin'],
              right: 1,
              why: 'On insulin with a glucose below about 90 to 100, many guidelines advise taking carbohydrate before exercise, since activity will lower it further.',
            },
            {
              do: 'Set the effort',
              ask: 'Walt walks. How should he tell you the effort is right?',
              replies: ['He can talk in sentences but not sing', 'He cannot speak at all', 'He feels nothing'],
              right: 0,
              why: 'The talk test: sentences, not singing, marks moderate effort. It is simple and works even with medicines that change the pulse.',
            },
            {
              do: 'Cool down and check feet',
              see: 'After a five-minute cool-down Walt’s pulse comes back near 80. Priya checks his feet for red spots. Both are clear.',
            },
          ],
          record: 'In your own words: what did you check before the session and why?',
          after: 'Pulse, pressure, sugar, feet and a plan: that routine keeps a patient with several conditions safe.',
        },
      },
      {
        solve: {
          title: 'A target heart rate',
          prompt: 'A 70-year-old not on a pulse-slowing medicine wants to exercise at moderate intensity. Estimate the maximum heart rate as 220 minus age. What is the pulse at 70% of that maximum, in beats per minute?',
          answer: 105,
          tolerance: 1,
          unit: 'beats per minute',
          hints: ['Max heart rate = 220 − 70.', 'Then 70% of that maximum is 0.70 × 150.'],
          solution: '220 − 70 = 150 beats per minute. 70% of 150 is 0.70 × 150 = 105. The moderate range runs from 50% (75) to 70% (105).',
          after: 'It is only an estimate. The talk test is the second opinion.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list three things you would check before a session for a patient with diabetes and high blood pressure.',
          example: 'Resting blood pressure and pulse, blood sugar and when he last ate, and his feet and shoes.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the arc of PT 302: the brain after injury, walking, falls, and safe exercise for the long haul. Patients, like Walt, prove it works.' },
    ],
    recap: [
      'Check pulse, blood pressure and symptoms before each session. Resting pressure above about 200/110 means do not start.',
      'Intensity: about 50 to 70% of 220 minus age, the talk test, or perceived exertion. With a beta-blocker, use the talk test.',
      'Diabetes: check glucose before and watch for lows. Heart disease: warm up, do not hold the breath. COPD: pursed-lip breathing.',
      'Stop for chest pain, severe shortness of breath, dizziness or fainting. Aim for 150 minutes of moderate activity a week, built up slowly.',
    ],
    words: [
      { term: 'chronic condition', means: 'a long-lasting health problem such as diabetes or COPD' },
      { term: 'perceived exertion', means: 'a score for how hard the effort feels, from 0 to 10' },
      { term: 'talk test', means: 'being able to speak in sentences but not sing marks moderate effort' },
      { term: 'beta-blocker', means: 'a heart medicine that slows the pulse' },
      { term: 'hypoglycemia', means: 'low blood sugar, which can cause shakiness and confusion' },
      { term: 'pursed-lip breathing', means: 'breathing out slowly through pursed lips to ease breathlessness' },
    ],
    homework: {
      deed: 'Write a one-page safe-exercise plan for a relative with a condition',
      how: 'Pick a relative with a condition like diabetes or high blood pressure, with their permission. Write what to check before exercise, how to measure effort, one aerobic and one strength activity, and three stop signs. Suggest they review it with their doctor or nurse.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient’s right face droops and her right arm drifts down when she holds both arms out. Which part of her brain was most likely affected?',
    replies: ['The right side', 'The left side', 'The spinal cord only', 'Both sides equally'],
    right: 1,
    why: 'Each side of the brain controls the opposite side of the body, so right-sided signs point to the left brain.',
  },
  {
    ask: 'Passive movement of a patient’s elbow is smooth when slow and catches when done fast. What does this show?',
    replies: ['A fracture', 'A torn ligament', 'Spasticity', 'Normal tone'],
    right: 2,
    why: 'Spasticity is a resistance that increases with the speed of the stretch. Weakness or normal tone would feel the same at any speed.',
  },
  {
    ask: 'During a stand-pivot transfer, where does the therapist stand for a patient with a weak right side?',
    replies: ['On the weak right side, hands on the gait belt', 'On the strong side, behind him', 'In front, pulling on his arms', 'Across the room'],
    right: 0,
    why: 'You guard the weak side, blocking the weak knee, with your hands on the gait belt. The patient pivots toward the strong side.',
  },
  {
    ask: 'A patient with a weak right leg uses a cane. In which hand does she hold it?',
    replies: ['Her right hand', 'Neither, a cane never helps', 'Whichever hand is free', 'Her left hand'],
    right: 3,
    why: 'The cane goes opposite the weak leg, so a weak right leg means the cane in the left hand.',
  },
  {
    ask: 'A patient walks 10 meters in 16 seconds. What is her speed, and in which range is it?',
    replies: ['About 0.63 m/s, limited community walking', 'About 1.6 m/s, community walking', 'About 0.16 m/s, household walking', 'About 6.3 m/s, community walking'],
    right: 0,
    why: '10 ÷ 16 is about 0.63 m/s, in the 0.4 to 0.8 range for limited community walking. Dividing seconds by meters would wrongly give 1.6.',
  },
  {
    ask: 'An older woman answers yes to “Have you fallen in the past year?” on the three screening questions. What is next?',
    replies: ['Nothing, if she feels fine', 'A treadmill stress test', 'Gait, strength and balance tests', 'Bed rest'],
    right: 2,
    why: 'Any yes on the three key questions leads to assessment with the Timed Up and Go, the 30-second chair stand and the 4-stage balance test.',
  },
  {
    ask: 'A man’s Timed Up and Go takes 14 seconds. How should you read that?',
    replies: ['Perfectly normal', 'Worth a look: at or above 12 seconds suggests higher fall risk', 'A diagnosis of dementia', 'A reason to forbid walking'],
    right: 1,
    why: 'At or above 12 seconds the STEADI cutoff flags higher fall risk. It is a signal to look closer, not a diagnosis or a reason to stop activity.',
  },
  {
    ask: 'Which approach has the strongest evidence to reduce falls in older adults?',
    replies: ['Exercise that challenges balance and builds leg strength', 'Long rest after any wobble', 'Walking at an easy pace only', 'Avoiding stairs and standing'],
    right: 0,
    why: 'Programs that challenge balance and strengthen the legs, such as Tai Chi or the Otago program, reduce falls the most. Rest weakens the legs and raises risk.',
  },
  {
    ask: 'A patient on insulin has a glucose of 85 mg/dL before a walk. What is a sensible step?',
    replies: ['Walk at once, hard', 'Skip insulin', 'Check the heart rate only', 'Take some carbohydrate first, then recheck'],
    right: 3,
    why: 'Exercise lowers glucose. On insulin with a value below about 90 to 100, many guidelines advise some carbohydrate first and rechecking.',
  },
  {
    ask: 'A 60-year-old not on a pulse-slowing medicine wants moderate exercise. Using 220 minus age and 70%, what is the upper pulse target?',
    replies: ['About 160 per minute', 'About 70 per minute', 'About 112 per minute', 'About 224 per minute'],
    right: 2,
    why: '220 − 60 = 160, and 70% of 160 is 112. It is a rough estimate, so use the talk test as a check as well.',
  },
];
