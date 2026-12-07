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

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pt302-5',
    title: 'Practice: tone, strength and sensation after a stroke',
    minutes: 13,
    goals: [
      'Grade spasticity with the Modified Ashworth Scale',
      'Compare strength side to side with a number, not a guess',
      'Test sensation and coordination and avoid the common mistakes',
    ],
    steps: [
      {
        say: 'Unit two is practice. The same skills as unit one, on harder cases, with your own hands. Today: a full look at a stroke patient’s arm and leg.',
        board: {
          title: 'Practice: examining after a stroke',
          lines: ['Grade tone with a scale', 'Compare strength side to side', 'Test sensation and coordination', 'Catch the common mistakes'],
        },
      },
      { say: 'In lesson 1 you felt spasticity as a catch that grows with speed. Now you grade it, so the next therapist reads the same number you did.' },
      {
        say: 'The scale most clinics use is the Modified Ashworth Scale. It runs 0, 1, 1+, 2, 3 and 4.',
        board: {
          title: 'Modified Ashworth Scale',
          lines: [
            '0  No increase in tone',
            '1  A catch and release, or slight resistance at the end',
            '1+ A catch, then slight resistance through under half',
            '2  More resistance through most of the range; moves easily',
            '3  Considerable resistance; passive movement is hard',
          ],
        },
      },
      { say: 'A 4 means the part is rigid, stuck bent or straight. Test with the patient relaxed, in the same position each visit, lying or seated.' },
      { say: 'Move the joint through its whole range in about one second. A different speed each visit makes the numbers useless, because tone depends on speed.' },
      {
        check: {
          ask: 'You move a patient’s elbow quickly. It catches at the very end of the range and then lets go. What Modified Ashworth grade is that?',
          replies: ['0', '1', '2', '4'],
          right: 1,
          why: 'A catch and release at the end of the range, or slight resistance there, is a 1. A catch followed by slight resistance through under half the range would be 1+.',
        },
      },
      {
        say: 'Strength next. Test the strong side first, so the patient learns what you want and you learn what normal is for them.',
        board: {
          title: 'Strength, side to side',
          lines: [
            'Test the strong side first',
            'Same position and same words on both sides',
            'Manual muscle test: graded 0 to 5',
            'A handheld dynamometer gives a number',
            'Report the weak side as a % of the strong side',
          ],
        },
      },
      { say: 'A grip dynamometer is a squeeze gauge. Three tries with each hand, rest between, and take the average. A number beats “a bit weak.”' },
      { say: 'Sensation matters as much as strength. A hand that cannot feel is not used, even when the muscles work. Test light touch and joint position.' },
      { say: 'For joint position, the patient closes their eyes. Hold the big toe by its sides, move it a little up or down, and ask which way it went.' },
      {
        say: 'Coordination: finger to nose, and heel down the shin. Look for overshoot, tremor near the target and slowness, and compare the two sides.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Testing tone at a different speed each visit',
            'Holding the toe on top and bottom',
            'Testing a tired patient at the end of a session',
            'Skipping the strong side',
            'Writing “weak” with no number',
          ],
        },
      },
      { say: 'Hold the toe on its top and bottom and the patient feels the pressure shift, so they answer right without real position sense. Hold the sides.' },
      {
        check: {
          ask: 'A student tests joint position by pinching the big toe on its top and bottom. The patient gets every answer right. What is wrong?',
          replies: ['Nothing; the test is passed', 'The pressure of the fingers gives the answer away', 'The toe should be moved fast', 'The patient should keep their eyes open'],
          right: 1,
          why: 'Pressure on top or bottom tells the patient which way you pushed. Hold the sides of the toe, with the eyes closed, so only position sense can answer.',
        },
      },
      {
        lab: {
          title: 'Grading Priya’s right arm',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing a patient with right-side weakness six weeks after a stroke. Measure, do not guess.',
          steps: [
            {
              do: 'Move her right elbow in about one second',
              see: 'Her relaxed elbow catches about a third of the way into straightening, then gives a slight, steady resistance until about halfway, then moves freely.',
            },
            {
              do: 'Grade it',
              ask: 'A catch, then slight resistance through less than half of the range. What grade?',
              replies: ['1', '1+', '3'],
              right: 1,
              why: 'A catch followed by slight resistance through less than half of the range is 1+. A 3 would make passive movement hard.',
            },
            {
              do: 'Test her grip, three tries each hand',
              see: 'Left hand: 29, 31 and 30 kg. Right hand: 8, 10 and 9 kg. She rests a minute between tries.',
            },
            {
              do: 'Test joint position of her right big toe',
              see: 'Eyes closed, you hold the sides of the toe and move it up or down a few degrees. She gets 3 of 6 right: about chance.',
            },
            {
              do: 'Decide what it means',
              ask: 'What does 3 of 6 on joint position tell you about her walking?',
              replies: ['She may not feel where her foot is, so she may need to watch it', 'Nothing; only strength matters', 'Her foot is fine'],
              right: 0,
              why: 'Half right is a guess. Poor position sense means she may need to look at her foot, and it adds to her fall risk.',
            },
          ],
          record: 'In your own words: write her results as one line a colleague could read next week.',
          after: 'Now you have a baseline in numbers: tone 1+, grip, and position sense. Next month you test the same way and see real change.',
        },
      },
      {
        solve: {
          title: 'Grip, side to side',
          prompt: 'Priya’s grip: left hand 29, 31 and 30 kg; right hand 8, 10 and 9 kg. Average each hand. Her right grip is what percent of her left?',
          answer: 30,
          unit: '%',
          hints: ['Average each hand: add the three tries and divide by 3.', 'Left averages 30 kg, right 9 kg. Divide 9 by 30.'],
          solution: 'Left: (29 + 31 + 30) ÷ 3 = 30 kg. Right: (8 + 10 + 9) ÷ 3 = 9 kg. 9 ÷ 30 = 0.30, so her right grip is 30% of her left.',
          after: 'Right. “Right grip 30% of left” is a number you can beat next month.',
        },
      },
      { say: 'Write it as numbers: “R elbow flexors MAS 1+. Grip R 9 kg, L 30 kg. Position sense R big toe 3 of 6.” Anyone can see a change later.' },
      {
        note: {
          prompt: 'Write the Modified Ashworth grades in your own words, and one line on how you keep the test the same each visit.',
          example: '0 none, 1 a catch at the end … I test seated, relaxed, one second per movement.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the same patient gets out of bed and onto the stairs, with a walker and a cane.' },
    ],
    recap: [
      'The Modified Ashworth Scale grades tone 0, 1, 1+, 2, 3, 4. Test relaxed, in the same position, at the same speed.',
      'Test the strong side first, and report strength as a number, such as the weak grip as a percent of the strong.',
      'Test joint position with the eyes closed, holding the sides of the toe or finger.',
      'Write results as numbers so the next test can show change.',
    ],
    words: [
      { term: 'Modified Ashworth Scale', means: 'a 0 to 4 scale (with a 1+) for grading muscle tone when a joint is moved passively' },
      { term: 'dynamometer', means: 'a gauge that measures force, such as grip strength in kilograms' },
      { term: 'manual muscle test', means: 'a strength test graded 0 to 5 by the tester’s hand and gravity' },
      { term: 'proprioception', means: 'the sense of where a body part is without looking' },
      { term: 'baseline', means: 'the first measurement, used to see change later' },
    ],
    homework: {
      deed: 'Test your own position sense with a friend, two ways, and log it',
      how: '1. Sit at a table with your eyes closed. 2. Ask a friend to hold your index finger by its sides and move it a little up or down, ten times in random order, while you say which way. 3. Repeat with them holding it on the top and bottom. 4. Log both scores out of 10 and one line on why the second way is easier. You are the one being tested, so no one is assessed or treated.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pt302-6',
    title: 'Practice: bed mobility, walkers and stairs',
    minutes: 13,
    goals: [
      'Coach a patient with one weak side from lying to sitting to standing',
      'Fit a walker or cane and teach the walking pattern',
      'Guard a patient on stairs: up with the good, down with the bad',
    ],
    steps: [
      {
        say: 'In lesson 2 you guarded a stand-pivot transfer. Real patients start further back: lying in bed, needing to roll and sit up first.',
        board: {
          title: 'Practice: transfers, aids and stairs',
          lines: ['Lying to sitting', 'Sit to stand without pulling', 'Walkers and canes, fitted right', 'Stairs: up with the good, down with the bad'],
        },
      },
      {
        say: 'Here is a common way to get from lying to sitting, called the side-lying method. It is easier on the back and teaches independence.',
        board: {
          title: 'Lying to sitting, from the side',
          lines: [
            'Bend the knees and roll onto the side',
            'Slide the legs off the edge of the bed',
            'Push up with the lower elbow, then the hand',
            'Sit with the feet flat, and pause',
            'Ask about dizziness before standing',
          ],
        },
      },
      { say: 'Teach the strong side to help the weak one. The strong foot can hook under the weak ankle and carry it to the edge of the bed.' },
      { say: 'Pause at sitting. After days in bed, blood pressure can drop on the way up. Ask about dizziness, and give it half a minute before you stand.' },
      { say: 'Sit to stand: scoot to the front edge, feet back under the knees, nose over toes, and push up from the armrests or the bed.' },
      { say: 'Not from the walker. A walker can roll or tip when you pull on it. The hands go to the walker only once the patient is standing.' },
      {
        check: {
          ask: 'A patient reaches for the walker to pull himself up from the chair. What do you tell him?',
          replies: ['Good, pull hard', 'Push up from the armrests, then reach for the walker once you are standing', 'Pull on my arm instead', 'Stand without using your hands at all'],
          right: 1,
          why: 'Pulling on a walker can tip it. Pushing from the armrests is stable. Pulling on you strains your back and his shoulder, so neither is a good plan.',
        },
      },
      {
        say: 'An aid that does not fit causes its own problems. Fit it with shoes on, the patient standing tall, arms relaxed at the sides.',
        board: {
          title: 'Fitting a walker or cane',
          lines: [
            'Handle at the wrist crease, arms hanging',
            'Elbow bent about 15 to 30 degrees when holding it',
            'Walker pattern: walker, weak leg, strong leg',
            'Cane: in the hand opposite the weak leg',
            'The cane and the weak leg move together',
          ],
        },
      },
      { say: 'A walker set too low makes the patient stoop. Too high, and the shoulders hike up. Both make walking harder and less steady.' },
      {
        say: 'Most new patients climb step-to: both feet on each step before the next. And there is a rule worth memorizing.',
        board: {
          title: 'Stairs',
          lines: [
            'Up with the good: the strong leg leads going up',
            'Down with the bad: the weak leg leads going down',
            'The cane moves with the weak leg',
            'Use a rail whenever there is one',
            'Guard on the downhill side: behind going up, ahead going down',
          ],
        },
      },
      { say: 'Why? Going up, the strong leg lifts the body. Going down, the strong leg lowers the body slowly while the weak leg reaches the step below.' },
      {
        check: {
          ask: 'A patient with a weak left leg is going down stairs with a cane. Which moves first?',
          replies: ['The right leg', 'The cane and the left leg together', 'The cane alone, then both legs', 'Both legs together'],
          right: 1,
          why: 'Down with the bad: the cane and the weak left leg go down to the next step, and the strong right leg, bearing the weight, lowers the body and follows.',
        },
      },
      { say: 'The mistakes people make: brakes off, a loose gait belt, standing on the strong side, rushing. Before each move, say the plan out loud.' },
      {
        lab: {
          title: 'A walker, a cane and a step',
          at: 1,
          intro: 'Come to the parallel bars. Priya plays a patient with a weak right leg. There is a practice step at the end of the bars.',
          steps: [
            {
              do: 'Check the walker height',
              see: 'Priya stands tall in her shoes with her arms hanging. The walker handles sit at her knuckles, well below her wrist crease. She stoops forward to hold them.',
            },
            {
              do: 'Fix it',
              ask: 'What do you change?',
              replies: ['Raise the handles to her wrist crease', 'Lower them further', 'Leave it; she will get used to it'],
              right: 0,
              why: 'The handles belong at the wrist crease, so the elbows bend about 15 to 30 degrees. Too low makes her stoop.',
            },
            {
              do: 'Switch her to a cane for the step',
              ask: 'Her right leg is weak. Going up the step, which foot leads?',
              replies: ['The left (strong) foot', 'The right (weak) foot', 'Either'],
              right: 0,
              why: 'Up with the good: the strong left leg lifts her up, then the cane and the right leg follow.',
            },
            {
              do: 'Guard her on the way up',
              see: 'You stand behind her and a little to her weak right side, one hand on the gait belt, the other near her shoulder. She climbs strong leg first.',
            },
            {
              do: 'Time her walk again',
              see: 'At her first visit she walked 10 meters in 25 seconds. Today, same path, same cane, same words: 16 seconds.',
            },
          ],
          record: 'In your own words: where did you stand on the way up, and why there?',
          after: 'Same path, same aid, same words: that is how a retest is fair. Now work out how much she has gained.',
        },
      },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'Priya’s patient walked 10 meters in 25 seconds at the first visit and in 16 seconds today. By how many meters per second did her walking speed rise? (Round to two decimals.)',
          answer: 0.23,
          tolerance: 0.01,
          unit: 'm/s',
          hints: ['Speed is distance ÷ time. Find each speed first.', '10 ÷ 25 = 0.40 and 10 ÷ 16 = 0.625. Subtract.'],
          solution: 'First visit: 10 ÷ 25 = 0.40 m/s. Today: 10 ÷ 16 = 0.625 m/s. 0.625 − 0.40 = 0.225, about 0.23 m/s faster.',
          after: 'Good. That is more than the gain of about 0.16 m/s often cited as meaningful after a stroke.',
        },
      },
      { say: 'Check your own work on any retest: same path, same aid, same instructions, same way of timing. Change one thing and the comparison breaks.' },
      {
        explain: {
          ask: 'Explain, as you would to a patient with a weak left leg, how to go up and down stairs with a cane.',
          look: ['good', 'bad', 'strong', 'weak', 'cane', 'rail'],
          model: 'Going up, step up first with your strong right leg, then bring the cane and your left leg up. Going down, put the cane and your left leg down first, then step down with the right. Up with the good, down with the bad, and hold the rail.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the balance tests, and the small details that quietly change their scores.' },
    ],
    recap: [
      'Lying to sitting from the side, using the strong limbs to help, then pause and ask about dizziness.',
      'Push up from the armrests, never pull on the walker. Fit aids at the wrist crease with the elbow slightly bent.',
      'Stairs: up with the good, down with the bad, the cane with the weak leg, and guard on the downhill side.',
      'A fair retest keeps the path, aid, words and timing the same.',
    ],
    words: [
      { term: 'bed mobility', means: 'moving in bed: rolling, scooting and getting from lying to sitting' },
      { term: 'side-lying method', means: 'getting up from bed by rolling to the side and pushing up with the arms' },
      { term: 'wrist crease', means: 'the fold at the wrist; the height a walker or cane handle is set to' },
      { term: 'step-to pattern', means: 'stair climbing one step at a time, both feet on each step before the next' },
      { term: 'guarding', means: 'standing close, ready to steady a patient who loses balance' },
    ],
    homework: {
      deed: 'Write a one-page stairs-and-cane guide for a patient',
      how: '1. Write a one-page guide in plain words for a made-up patient with a weak left leg: how to fit a cane, which hand holds it, and how to go up and down stairs. 2. Add two small drawings or stick figures. 3. Read it to a friend who has never used a cane and ask them to explain it back. 4. Fix whatever they got wrong. Do not coach anyone who really is unsteady on stairs; that is a therapist’s job.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pt302-7',
    title: 'Practice: scoring balance tests exactly',
    minutes: 13,
    goals: [
      'Score the 30-second chair stand and the 4-stage balance test by the rules',
      'Total a Berg Balance Scale and read it with care',
      'Avoid the scoring mistakes that hide or invent a risk',
    ],
    steps: [
      {
        say: 'In lesson 3 you met the STEADI tests. Today you score them exactly, because a scoring slip can hide a real risk or invent one.',
        board: {
          title: 'Practice: balance tests',
          lines: ['30-second chair stand', '4-stage balance test', 'Berg Balance Scale', 'Scoring errors to avoid'],
        },
      },
      {
        say: 'The chair stand tests leg strength, and the rules are strict.',
        board: {
          title: '30-second chair stand',
          lines: [
            'Chair seat about 17 inches high, back to a wall',
            'Arms crossed on the chest',
            'Count full stands in 30 seconds',
            'More than halfway up at 30 seconds counts',
            'Must use the arms? Score 0, and note it',
          ],
        },
      },
      { say: 'Compare the count with norms for age and sex. At 70 to 74, for example, fewer than 12 for men or fewer than 10 for women is below average.' },
      { say: 'Mistake one: letting the patient push from the thighs or the seat. Then the score is 0, and you write that they needed their arms.' },
      {
        check: {
          ask: 'A 72-year-old woman does 8 full chair stands in 30 seconds with her arms crossed. How do you read it?',
          replies: ['Above average', 'Below average for her age, a sign of fall risk to note', 'A failed test, score 0', 'Not countable'],
          right: 1,
          why: 'For women 70 to 74, fewer than 10 is below average. It points to leg weakness and adds to her fall risk. A 0 is only for a person who must use the arms.',
        },
      },
      {
        say: 'The 4-stage balance test is four stances, each harder than the last.',
        board: {
          title: '4-stage balance test',
          lines: [
            '1  Feet side by side',
            '2  Instep of one foot against the big toe of the other',
            '3  Tandem: one foot right in front of the other',
            '4  Stand on one foot',
            'Hold each 10 seconds, no support; stop at a failed stage',
          ],
        },
      },
      { say: 'Stand close, ready to steady them. If they cannot hold the tandem stance for 10 seconds, the STEADI guide flags a higher fall risk.' },
      { say: 'The Berg Balance Scale is longer: 14 tasks, from sitting unsupported to standing on one foot, each scored 0 to 4.' },
      {
        say: 'It gives a total out of 56, and it tracks change over weeks well.',
        board: {
          title: 'Berg Balance Scale',
          lines: [
            '14 items, each 0 to 4: a total out of 56',
            'Below about 45: a common flag for fall risk',
            'About 15 to 20 minutes to give',
            'A stopwatch, a ruler, a step and two chairs',
            'Good for tracking change over weeks',
          ],
        },
      },
      { say: 'Cutoffs vary by study and by group, so treat 45 as a guide. A 50 does not promise safety, and a 40 does not mean a fall is certain.' },
      { say: 'Mistake two: coaching during a test. Give the instruction once, as written, and do not cheer them through it. Cheering changes the score.' },
      { say: 'Mistake three: forgetting the conditions. Write down the shoes, any aid, the chair and the time of day, so the next test can match them.' },
      {
        check: {
          ask: 'During the 4-stage test a man grabs the bars at 6 seconds in the tandem stance. What do you record?',
          replies: ['He passed tandem', 'He did not hold tandem for 10 seconds, so a higher fall risk is flagged', 'Let him try stage 4 anyway', 'Nothing; restart the test until he passes'],
          right: 1,
          why: 'Holding on ends the stance. Under 10 seconds in tandem flags a higher fall risk. You stop at the failed stage rather than pushing on to a harder one.',
        },
      },
      {
        lab: {
          title: 'Chair stands and stances with Walt',
          at: 1,
          intro: 'Come to the parallel bars. Walt, 78, agreed to be tested again. Priya runs the stopwatch. You count and score.',
          steps: [
            {
              do: 'Set up the chair',
              see: 'A 17-inch chair, its back against the wall, no armrests in the way. Walt crosses his arms on his chest and his feet are flat.',
            },
            {
              do: 'Count his chair stands',
              see: 'Walt stands up fully 10 times. At the whistle he is more than halfway up on the eleventh.',
            },
            {
              do: 'Score it',
              ask: 'What is his score?',
              replies: ['10', '11', '0'],
              right: 1,
              why: 'More than halfway up at 30 seconds counts as a stand, so 11. For men 75 to 79, fewer than 11 is below average, so the half stand matters here.',
            },
            {
              do: 'Run the 4-stage test',
              see: 'Walt holds stages 1 and 2 for 10 seconds each. In tandem he steps out at 7 seconds.',
            },
            {
              do: 'Read the result',
              ask: 'What does stepping out of tandem at 7 seconds mean?',
              replies: ['A higher fall risk is flagged; balance training is a priority', 'He passed', 'Repeat it until he gets 10'],
              right: 0,
              why: 'Under 10 seconds in tandem is the STEADI flag. It tells you what to train: balance, along with the leg strength the chair stand checks.',
            },
          ],
          record: 'Write Walt’s results with the conditions: chair, shoes, aid, time of day.',
          after: 'One half stand changed his category. That is why exact scoring matters.',
        },
      },
      {
        solve: {
          title: 'A Berg total',
          prompt: 'A patient scores 4 on nine Berg items, 3 on three items, 2 on one item and 1 on one item. What is her total out of 56?',
          answer: 48,
          unit: 'points',
          hints: ['Multiply each score by how many items got it.', '4 × 9 = 36, 3 × 3 = 9, then add 2 and 1.'],
          solution: '4 × 9 = 36. 3 × 3 = 9. 2 × 1 = 2. 1 × 1 = 1. 36 + 9 + 2 + 1 = 48 out of 56. That is above the common cutoff of 45, but look at which items were low.',
          after: 'Right. The total is the headline; the low items tell you what to train.',
        },
      },
      {
        note: {
          prompt: 'Write the three scoring rules you will never break when you give a balance test.',
          example: 'Say the instruction once, as written …',
        },
      },
      { pause: PAUSE },
      { say: 'Next: setting exercise intensity by the numbers, and changing a plan when the patient’s day changes.' },
    ],
    recap: [
      '30-second chair stand: 17-inch chair, arms crossed, full stands counted; more than halfway up at the end counts.',
      '4-stage balance test: 10 seconds each stance; failing tandem flags higher fall risk.',
      'Berg: 14 items, 0 to 4 each, out of 56; below about 45 is a common flag, a guide and not a verdict.',
      'Give the instruction once, do not cheer, and record the conditions so a retest is fair.',
    ],
    words: [
      { term: '30-second chair stand', means: 'a count of full stands in 30 seconds, arms crossed, to test leg strength' },
      { term: '4-stage balance test', means: 'four standing positions, each held 10 seconds, from feet together to one foot' },
      { term: 'tandem stance', means: 'standing with one foot directly in front of the other, heel to toe' },
      { term: 'Berg Balance Scale', means: 'a 14-item balance test scored out of 56' },
      { term: 'norms', means: 'typical scores for people of a given age and sex, used for comparison' },
    ],
    homework: {
      deed: 'Do the 30-second chair stand on yourself twice and log it',
      how: '1. Put a sturdy chair, about 17 inches high, against a wall. 2. Arms crossed, count your full stands in 30 seconds with a phone timer. 3. Rest five minutes and do it again. 4. Log both counts, the chair, your shoes and the time, then look up the CDC STEADI norms and note how far apart your two scores were. Only test yourself, and only if you are steady and well.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pt302-8',
    title: 'Practice: dosing and progressing exercise',
    minutes: 13,
    goals: [
      'Set a target heart rate with the heart rate reserve method',
      'Check intensity against effort and the talk test',
      'Progress one thing at a time, and change the plan on a bad day',
    ],
    steps: [
      {
        say: 'In lesson 4 you used 220 minus age as a rough top pulse. Today, a better way, one that respects each person’s resting heart rate.',
        board: {
          title: 'Practice: dosing exercise',
          lines: ['Heart rate reserve (Karvonen)', 'Effort scale and talk test', 'Progress one thing at a time', 'Change the plan on a bad day'],
        },
      },
      {
        say: 'The heart rate reserve is the room between resting and maximum. You aim at a share of that room.',
        board: {
          title: 'Heart rate reserve (Karvonen)',
          lines: [
            'Max HR ≈ 220 − age',
            'Reserve = max − resting',
            'Target = reserve × % + resting',
            'Moderate: about 40% to 59% of the reserve',
            'Not for those on pulse-slowing medicines',
          ],
        },
      },
      { say: 'Worked example: age 70, resting pulse 70. The maximum is about 150, the reserve is 80, and 50% of it is 40. Add 70 back: a target of 110.' },
      { say: 'The formula is an estimate. Real maximums vary a lot between people, so always check the number against the person.' },
      { say: 'Use the 0 to 10 effort scale: moderate is about 5 or 6. And the talk test: at moderate effort they can talk, but cannot sing.' },
      {
        check: {
          ask: 'A patient’s pulse is 108, inside her target. But she rates her effort 8 of 10 and cannot finish a sentence. What do you do?',
          replies: ['Keep going; the pulse is in range', 'Slow her down; her effort says it is too hard today', 'Speed up to test her', 'Stop the program for good'],
          right: 1,
          why: 'When the numbers disagree, believe the person. An effort of 8 and no full sentences means vigorous work, so ease off and recheck.',
        },
      },
      {
        say: 'To progress a program, change one thing at a time, so you know what caused any change.',
        board: {
          title: 'Progress one thing at a time',
          lines: [
            'Usually minutes first, then how often, then how hard',
            'Small steps: about 10% more, or one step a week',
            'Keep the form good and the symptoms quiet',
            'Next-day check: sore, tired, swollen?',
            'Too much? Go back one step',
          ],
        },
      },
      { say: 'The mistake people make is changing everything at once. A patient adds weight, sets and minutes on one day, feels worse, and no one knows why.' },
      { say: 'A worked case. Mrs. Okafor, 68, has type 2 diabetes and knee arthritis. She walks 10 minutes at effort 4. Her knee is quiet the next day.' },
      { say: 'So progress one thing: 12 minutes next week, the same pace. If the knee stays quiet for two weeks, then add a little pace or a gentle slope.' },
      {
        check: {
          ask: 'Mr. Price, 74, has COPD. He walks 6 minutes before he must rest, oxygen 92%, effort 5. Which change comes first?',
          replies: ['Double his pace', 'Add a heavy weight vest', 'Walk 2 minutes, rest 1, and repeat, so the total time grows', 'Stop walking and only stretch'],
          right: 2,
          why: 'Intervals let the total time climb while each bout stays doable. One change at a time, and time before intensity.',
        },
      },
      {
        say: 'Some days the plan changes before you start. These readings come from lesson 4; now you use them to adjust, not just to stop.',
        board: {
          title: 'Readings that change today’s plan',
          lines: [
            'Glucose 70 or below: treat it, do not start',
            'Resting BP above about 200/110: do not start',
            'New chest pain or dizziness: stop and get help',
            'Arthritis flare: lighter load, keep moving',
            'Poor sleep or a cold: an easier day',
          ],
        },
      },
      { say: 'An easier day is not a lost day. Drop the intensity, keep the habit. A patient who misses a week often never comes back.' },
      {
        lab: {
          title: 'Setting Walt’s walking dose',
          at: 2,
          intro: 'Come to the treatment table. Walt is 78 and on no pulse-slowing medicine. Set today’s target, then watch him walk.',
          steps: [
            {
              do: 'Take his resting pulse and pressure',
              see: 'Seated after five minutes: pulse 68, blood pressure 134/78. He slept well and feels fine.',
            },
            {
              do: 'Work out 50% of his reserve',
              ask: 'Max 220 − 78 = 142. Reserve 142 − 68 = 74. What is the 50% target?',
              replies: ['About 105', 'About 71', 'About 142'],
              right: 0,
              why: 'Half of 74 is 37, and 37 + 68 = 105 beats a minute. That is a moderate target for Walt.',
            },
            {
              do: 'Walk him for six minutes',
              see: 'His pulse settles at 104. He rates his effort 5 of 10 and chats about his garden in full sentences.',
            },
            {
              do: 'Plan next week',
              ask: 'All signs agree and he felt fine the next day last week. What changes next week?',
              replies: ['Add two minutes, same pace', 'Add a hill, more speed and more minutes', 'Nothing, ever'],
              right: 0,
              why: 'One change, small: time first. If he tolerates it, the next step can be pace.',
            },
          ],
          record: 'In your own words: how did the pulse, the effort scale and the talk test agree?',
          after: 'When the pulse, the effort and the talk test all agree, you can trust the dose.',
        },
      },
      {
        solve: {
          title: 'A target from the reserve',
          prompt: 'A 75-year-old has a resting pulse of 65 and takes no pulse-slowing medicine. Using 220 − age for the maximum, what is a target at 50% of the heart rate reserve?',
          answer: 105,
          unit: 'beats per minute',
          hints: ['Maximum = 220 − 75. Reserve = maximum − 65.', 'Maximum 145, reserve 80. Take 50% of 80 and add 65.'],
          solution: 'Max = 220 − 75 = 145. Reserve = 145 − 65 = 80. 50% of 80 = 40. Target = 40 + 65 = 105 beats per minute.',
          after: 'Right. Then confirm it with the effort scale and the talk test.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide how hard a patient should exercise today, and how do you raise it over weeks?',
          look: ['heart rate', 'effort', 'talk', 'one', 'progress'],
          model: 'I set a target from the heart rate reserve, then check it with the effort scale and the talk test. I raise one thing at a time, usually minutes first, in small steps, and check how they feel the next day.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit you go on the job: a rehab unit, a home visit, a spinal cord injury and a Parkinson’s clinic.' },
    ],
    recap: [
      'Karvonen: target = (max − resting) × % + resting. Moderate is about 40% to 59% of the reserve.',
      'Check the number against effort (about 5 or 6 of 10) and the talk test. If they disagree, believe the person.',
      'Progress one thing at a time, in small steps, usually minutes first.',
      'Adjust on a bad day rather than skip it, and do not start when the readings say stop.',
    ],
    words: [
      { term: 'heart rate reserve', means: 'the difference between the maximum and the resting heart rate' },
      { term: 'Karvonen formula', means: 'target heart rate = reserve × chosen percent + resting heart rate' },
      { term: 'progression', means: 'raising the dose of exercise over time, in small steps' },
      { term: 'interval training', means: 'bouts of exercise with rest between, repeated' },
      { term: 'rating of perceived exertion', means: 'a person’s own score of how hard the effort feels, such as 0 to 10' },
    ],
    homework: {
      deed: 'Work out your own target heart rate and test it on a walk',
      how: '1. Take your resting pulse for 60 seconds after sitting quietly for five minutes. 2. Work out 50% of your heart rate reserve with the Karvonen formula. 3. Take a brisk 10-minute walk and check your pulse, your effort (0 to 10) and whether you can talk in full sentences. 4. Write the three numbers and whether they agreed. Skip this and ask your doctor first if you have a heart condition or take a pulse-slowing medicine.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pt302-9',
    title: 'On the job: a stroke patient in inpatient rehab',
    minutes: 14,
    goals: [
      'Describe the inpatient rehab team and its intensity rules in the U.S.',
      'Score mobility with the Section GG codes',
      'Talk with a patient who has aphasia, and report to the team',
    ],
    steps: [
      {
        say: 'Unit three is the job. Each lesson is a real setting. Today: an inpatient rehabilitation facility, where many stroke patients go after the hospital.',
        board: {
          title: 'On the job: inpatient rehab',
          lines: ['Mrs. Alvarez, 67, a week after a stroke', 'The team and the three-hour rule', 'Section GG scoring', 'Talking with a patient who has aphasia'],
        },
      },
      { say: 'Mrs. Alvarez, 67, had a left-brain ischemic stroke. Her right side is weak, and she has aphasia: she understands most things but finds few words.' },
      {
        say: 'You do not treat her alone. A rehab unit runs on a team, and each member owns a piece of her recovery.',
        board: {
          title: 'The rehab team',
          lines: [
            'Physiatrist: the rehab physician who leads',
            'PT: bed mobility, transfers, walking, balance',
            'OT: dressing, bathing, the arm and hand',
            'SLP: speech, language and swallowing',
            'Rehab nurse and case manager: care and discharge',
          ],
        },
      },
      { say: 'In the U.S., Medicare expects inpatient rehab patients to manage intense therapy: generally three hours a day, at least five days a week.' },
      { say: 'The team meets every week to review goals and the discharge date. Your part is mobility, told in numbers the whole team reads the same way.' },
      {
        say: 'Medicare’s inpatient rehab assessment scores self-care and mobility with Section GG codes, at admission and at discharge.',
        board: {
          title: 'Section GG codes',
          lines: [
            '06 Independent',
            '05 Setup or clean-up help only',
            '04 Supervision or touching help',
            '03 Partial help: the helper does less than half',
            '02 Substantial help: more than half · 01 Dependent',
          ],
        },
      },
      { say: 'If an activity was not tried, a code says why: 07 she refused, 09 not applicable, 10 the setting did not allow it, 88 a medical or safety concern.' },
      {
        check: {
          ask: 'You lift and steady Mrs. Alvarez through sit to stand, and you do more than half of the work. Which Section GG code fits?',
          replies: ['06', '04', '03', '02'],
          right: 3,
          why: 'Substantial or maximal help, where the helper does more than half the effort, is 02. If you did less than half it would be 03; touching help only is 04.',
        },
      },
      {
        say: 'Now the conversation. Aphasia is a language problem, not lost intelligence. Talk to her as the adult she is.',
        board: {
          title: 'Talking with aphasia',
          lines: [
            'Face her, a quiet room, one person talking',
            'Short sentences, normal adult tone',
            'Yes or no questions; write key words down',
            'Gesture, point, show pictures',
            'Wait. Do not finish her sentences',
          ],
        },
      },
      { say: 'Check understanding with a yes or no and a gesture. A nod is not proof; ask her to show you, such as “Point to your right hand.”' },
      {
        check: {
          ask: 'You want to know whether Mrs. Alvarez’s shoulder hurts. Which question works best?',
          replies: ['Tell me about any pain you have had since the stroke.', '“Does this shoulder hurt?” while you point to it, with a 0 to 10 card to point at', 'Ask her daughter instead', 'Speak louder and slower'],
          right: 1,
          why: 'A short yes or no question, a gesture and a picture scale get around the word-finding problem. Asking only her daughter leaves her out, and she is not hard of hearing.',
        },
      },
      { say: 'She has the right to refuse a session. Find out why: pain, fear or not understanding are common, and often fixable. Write down what happened.' },
      {
        lab: {
          title: 'Scoring Mrs. Alvarez’s mobility',
          at: 1,
          intro: 'Come to the parallel bars. Priya is playing Mrs. Alvarez. Score each task with Section GG, and talk to her the way you just learned.',
          steps: [
            {
              do: 'Explain the task',
              ask: 'Which works best for her?',
              replies: ['“Stand up,” with a gesture upward', 'A long explanation of the transfer', 'Nothing; just lift her'],
              right: 0,
              why: 'Two words and a gesture are easy to follow. A long explanation overloads her language, and moving a patient without telling her is never right.',
            },
            {
              do: 'Guard her sit to stand',
              see: 'She pushes from the armrests and stands. Your hand rests on the gait belt, steadying her once as she sways. You lift none of her weight.',
            },
            {
              do: 'Score the sit to stand',
              ask: 'Touching help to steady, no lifting. Which code?',
              replies: ['04', '03', '06'],
              right: 0,
              why: 'Supervision or touching help is 04. She did all the work; you only steadied her.',
            },
            {
              do: 'Walk her 50 feet, back and forth in the bars',
              see: 'She walks with her left hand on the bar. You help advance her right leg on most steps, but she bears her own weight and does most of the work.',
            },
            {
              do: 'Score the walk',
              ask: 'You helped, but did less than half the work. Which code?',
              replies: ['03', '02', '01'],
              right: 0,
              why: 'Partial or moderate help, with the helper doing less than half, is 03.',
            },
          ],
          record: 'Write her two scores and one sentence on how you talked with her.',
          after: 'Those codes go in the record, and the team sees the same picture you saw.',
        },
      },
      {
        solve: {
          title: 'Enough therapy this week?',
          prompt: 'Many rehab units track minutes to show a patient got about 15 hours of therapy over 7 days. Mrs. Alvarez had 180, 170, 185, 160 and 175 minutes Monday to Friday. How many more minutes does she need on Saturday to reach 15 hours?',
          answer: 30,
          unit: 'minutes',
          hints: ['15 hours is 900 minutes. Add up the five days.', 'The five days total 870 minutes. Subtract from 900.'],
          solution: '180 + 170 + 185 + 160 + 175 = 870 minutes. 15 hours = 900 minutes. 900 − 870 = 30 minutes more.',
          after: 'Right. The minutes are paperwork, but they are also her recovery: repetition is what rebuilds the brain.',
        },
      },
      { say: 'Then you tell the team. A short update: where she is now, the change since admission, what is in the way, and the plan for next week.' },
      {
        explain: {
          ask: 'In your own words: give the team a three-sentence update on Mrs. Alvarez’s mobility.',
          look: ['sit to stand', 'walk', 'code', 'goal', 'plan'],
          model: 'Mrs. Alvarez now stands with touching help only, code 04, up from 02 at admission. She walks 50 feet, back and forth in the bars, with partial help, code 03; foot clearance on the right is the barrier. Next week we try an ankle brace and a hemi-walker, aiming at walking 150 feet.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: a home visit to an older man who fell, and what you can and cannot change in someone else’s home.' },
    ],
    recap: [
      'Inpatient rehab is a team: physiatrist, PT, OT, SLP, nurse and case manager, with about three hours of therapy a day.',
      'Section GG codes run from 06 independent to 01 dependent; 04 is touching help, 03 under half, 02 over half.',
      'With aphasia: short sentences, yes or no questions, gestures and pictures, and time to answer.',
      'Report to the team in numbers: now, change since admission, barrier, plan.',
    ],
    words: [
      { term: 'inpatient rehabilitation facility', means: 'a hospital unit for intense rehab, usually about three hours of therapy a day' },
      { term: 'physiatrist', means: 'a physician who specializes in physical medicine and rehabilitation' },
      { term: 'Section GG', means: 'the Medicare scoring of self-care and mobility, from 06 independent to 01 dependent' },
      { term: 'speech-language pathologist (SLP)', means: 'the therapist for speech, language, thinking and swallowing' },
      { term: 'expressive aphasia', means: 'trouble getting words out while understanding stays mostly intact' },
      { term: 'interdisciplinary team', means: 'professionals from different fields who plan care together' },
    ],
    homework: {
      deed: 'Make a one-page communication board for a person with aphasia',
      how: '1. On one page, make a board with YES and NO in large print, a 0 to 10 pain scale with faces, and 8 to 12 pictures or words for common needs (water, bathroom, cold, family, phone). 2. Keep it clear: big type, plenty of space. 3. Ask a friend to “talk” to you using only pointing at the board for two minutes. 4. Note what was missing and add it. Keep it for your portfolio.',
      link: 'https://www.aphasia.org/aphasia-resources/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pt302-10',
    title: 'On the job: a home health visit after a fall',
    minutes: 14,
    goals: [
      'Explain who qualifies for home health in the U.S. and what a visit includes',
      'Walk a home with a safety checklist and respect the patient’s choices',
      'Report a finding to a physician clearly, without diagnosing',
    ],
    steps: [
      {
        say: 'Today you drive to a patient’s home. Mr. Henley, 81, fell on his way to the bathroom at 3 in the morning. Bruised hip, no fracture.',
        board: {
          title: 'On the job: home health',
          lines: ['Mr. Henley, 81, fell at night', 'Who qualifies for home health', 'The home safety walk-through', 'A note to his physician'],
        },
      },
      { say: 'In the U.S., Medicare covers home health when a patient is homebound, needs skilled care, and has a plan of care from a doctor or allowed provider.' },
      { say: 'Homebound means leaving home takes a major effort, and absences are short or for care. He may still go to church or the barber now and then.' },
      {
        say: 'A visit has a rhythm. You check his body, then his home, then agree on a plan with him.',
        board: {
          title: 'The visit',
          lines: [
            'Vitals, lying and standing',
            'The STEADI questions and tests',
            'Watch him walk his real routes',
            'Walk the home with a checklist',
            'Agree on the fixes he wants',
          ],
        },
      },
      { say: 'Lying and standing blood pressure first. His is 138/80 lying and 112/72 after standing two minutes, and he says the room spins a little.' },
      {
        check: {
          ask: 'Mr. Henley’s pressure falls from 138/80 lying to 112/72 standing, and he is lightheaded. What do you do with this?',
          replies: ['Ignore it; he is old', 'Tell him to stop his pills', 'Report it to his physician and ask for a medicine review', 'Diagnose him with heart failure'],
          right: 2,
          why: 'A systolic drop of 26 with symptoms meets the definition of orthostatic hypotension. You report the numbers; the physician decides on any change to his medicines.',
        },
      },
      { say: 'Watch his real route: bed to bathroom, in the dark, as he does it at night. That is where he fell, and the clinic will never show you his hallway.' },
      {
        say: 'Then the home, room by room. The CDC’s free Check for Safety brochure lists these, so you do not miss the room he never thought of.',
        board: {
          title: 'Home safety checklist',
          lines: [
            'Floors: loose rugs, cords, clutter',
            'Light: night lights, a switch at each room’s entry',
            'Bathroom: grab bars, non-slip mat, raised seat',
            'Stairs: rails on both sides, lit, clear',
            'Kitchen: daily things at waist height',
          ],
        },
      },
      { say: 'His home, his choice. He loves his late wife’s rug. Explain the risk, offer a non-slip pad or double-sided rug tape, and respect his answer.' },
      {
        check: {
          ask: 'He says no to moving the rug, even after you explain the risk. What do you do?',
          replies: ['Move it while he is in the kitchen', 'Respect his choice, offer a safer option, and write down that you advised him', 'Refuse to treat him', 'Call his son to overrule him'],
          right: 1,
          why: 'A capable adult decides about his own home. Offer the safest option he will accept, such as a non-slip pad, and document your advice and his choice.',
        },
      },
      { say: 'Know your limits. A PT recommends grab bars; a qualified installer mounts them into studs. A towel bar is not a grab bar and will pull out.' },
      { say: 'Teach him what to do if he falls again: stay calm, check for pain, and get up only if unhurt. Keep a phone or an alert button in reach.' },
      {
        lab: {
          title: 'Getting up from the floor, with Walt',
          at: 2,
          intro: 'Come to the treatment table; the mat beside it is our floor. Walt will show the safe way up after a fall, and you coach.',
          steps: [
            {
              do: 'Check before moving',
              ask: 'Walt is on the floor. What comes first?',
              replies: ['Pull him up by the arms', 'Ask if he is hurt and let him rest a moment', 'Lift him under the armpits'],
              right: 1,
              why: 'If he is hurt, especially the hip or head, he stays down and you call for help. Pulling or lifting him can injure both of you.',
            },
            {
              do: 'Roll and come to hands and knees',
              see: 'Walt rolls to his side, pushes up onto his hands and knees, and crawls slowly to a sturdy chair beside the table.',
            },
            {
              do: 'Rise to the chair',
              see: 'Hands on the chair seat, he brings his stronger foot forward, flat on the floor, then pushes up with his arms and that leg, turns and sits.',
            },
            {
              do: 'Plan for a fall he cannot get up from',
              ask: 'If he is hurt or cannot get up, what should he do?',
              replies: ['Keep trying until he manages', 'Call for help with his phone or alert button, and keep warm', 'Wait for morning'],
              right: 1,
              why: 'Lying on the floor for hours is dangerous in itself. A phone or an alert button in reach, and a blanket, are part of the plan.',
            },
          ],
          record: 'Write the floor-rise steps as you would teach them to Mr. Henley, in plain words.',
          after: 'Many older adults fear falling because they fear being stuck on the floor. Teaching this often eases that fear.',
        },
      },
      {
        say: 'Last, the note to his physician. Send the finding, not a diagnosis: the numbers, the symptom, and a clear request.',
        board: {
          title: 'A note to the physician',
          lines: [
            'Who: Mr. Henley, 81, home health PT visit',
            'Found: BP 138/80 lying, 112/72 standing',
            'Symptom: lightheaded on standing',
            'Request: please review his medicines',
            'Plan: PT twice a week; home fixes underway',
          ],
        },
      },
      {
        code: {
          title: 'The message to his physician',
          kind: 'write',
          prompt: 'Write a short secure message to Mr. Henley’s physician. Give both blood pressures, his symptom, a clear request and your plan. Do not name a diagnosis.',
          starter: '',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Gives a blood pressure reading', uses: '\\d{2,3}/\\d{2,3}' },
            { name: 'Says lying and standing', uses: 'lying[\\s\\S]*standing|standing[\\s\\S]*lying', flags: 'i' },
            { name: 'Names his symptom', uses: 'lightheaded|dizz', flags: 'i' },
            { name: 'Makes a request about his medicines', uses: 'review|medication|medicine', flags: 'i' },
            { name: 'Names no diagnosis', lacks: 'diagnos|heart failure|he has orthostatic', flags: 'i' },
          ],
          hints: ['Start with who and why: the patient, your visit, the reason you write.', 'Then the two readings, the symptom, one request, and your plan.'],
          solution: 'Dr. Patel, I saw Mr. Henley, 81, today for home health PT after his fall. His blood pressure was 138/80 lying and 112/72 after two minutes standing, and he was lightheaded on standing. Could you please review his medicines? I am seeing him twice a week for strength and balance, and we are working on night lights and a clear path to the bathroom. Thank you, Jamie Lee, PT.',
          review: 'Clear, short, factual; both readings; the symptom; a polite request; the plan; no diagnosis.',
          after: 'That is a message a busy physician can act on in thirty seconds.',
        },
      },
      {
        note: {
          prompt: 'List five rooms or places you would check in a home, and one hazard you would look for in each.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: a young man with a spinal cord injury, and an emergency every therapist on that unit must know.' },
    ],
    recap: [
      'Medicare home health needs a homebound patient, skilled care and a plan of care from a doctor or allowed practitioner.',
      'Watch the real route, walk the home with a checklist, and let the patient choose the fixes.',
      'Teach a safe way up from the floor, and when to stay down and call for help.',
      'Report findings with numbers and a clear request; the physician makes the diagnosis.',
    ],
    words: [
      { term: 'home health', means: 'skilled care, such as nursing or therapy, given in the patient’s home' },
      { term: 'homebound', means: 'for Medicare, leaving home takes a major effort and absences are short or for care' },
      { term: 'plan of care', means: 'the written plan of goals and treatment, signed by a doctor or allowed practitioner' },
      { term: 'orthostatic hypotension', means: 'a drop in blood pressure on standing: 20 systolic or 10 diastolic within 3 minutes' },
      { term: 'grab bar', means: 'a bar anchored into the wall framing to hold onto, as in a bathroom' },
      { term: 'autonomy', means: 'a capable person’s right to make decisions about their own life and care' },
    ],
    homework: {
      deed: 'Do a home-safety check of your own home with the CDC checklist',
      how: '1. Download the CDC Check for Safety brochure. 2. Walk your own home room by room, including the route from your bed to the bathroom with the lights as they are at night. 3. Write each hazard as a fact with its place, and rate it fix now, fix soon, or needs a pro. 4. Fix one easy thing, such as a cord across a path. No ladders, wiring or drilling.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pt302-11',
    title: 'On the job: spinal cord injury rehab',
    minutes: 14,
    goals: [
      'Read an injury level and an AIS grade, and what function to expect',
      'Recognize autonomic dysreflexia and act in the first minute',
      'Protect skin and shoulders, and let the patient direct his care',
    ],
    steps: [
      {
        say: 'Jordan, 24, hit the bottom of a lake on a dive. He has a spinal cord injury at the sixth cervical level, C6. He is three weeks into rehab.',
        board: {
          title: 'On the job: spinal cord injury',
          lines: ['Jordan, 24, a C6 injury after a dive', 'Injury level and the AIS grade', 'Autonomic dysreflexia: an emergency', 'Skin, shoulders and his own say'],
        },
      },
      { say: 'The injury level is the lowest segment with normal feeling and strength on both sides. Below it, signals are lost or only partly kept.' },
      {
        say: 'The severity is graded with the ASIA Impairment Scale, from A to E.',
        board: {
          title: 'AIS: the ASIA Impairment Scale',
          lines: [
            'A Complete: nothing kept at the lowest sacral segments',
            'B Sensory incomplete: feeling kept, no movement below',
            'C Motor incomplete: most key muscles below grade 3',
            'D Motor incomplete: at least half grade 3 or more',
            'E Normal feeling and strength',
          ],
        },
      },
      { say: 'The grade comes from a standard exam, the ISNCSCI, given by trained clinicians. It shapes the goals and the outlook for recovery.' },
      { say: 'Function follows the level. At C6 he can lift his wrist. Lifting the wrist makes the fingers curl closed: a tenodesis grip for light objects.' },
      {
        check: {
          ask: 'Jordan relies on a tenodesis grip. Why do we avoid stretching his finger flexors fully with the wrist extended?',
          replies: ['It would hurt his wrist bones', 'A little tightness in those tendons is what closes his fingers when he lifts his wrist', 'It is not allowed on a rehab unit', 'Stretching does nothing after a spinal injury'],
          right: 1,
          why: 'Tenodesis works because the finger flexors are a bit short. Overstretching them with the wrist up can take away the grip he uses to eat and write.',
        },
      },
      {
        say: 'Now the emergency every therapist on this unit must know: autonomic dysreflexia.',
        board: {
          title: 'Autonomic dysreflexia',
          lines: [
            'Injury at T6 or above',
            'A trigger below: full bladder, kinked tube, bowel, skin',
            'Sudden high BP, pounding headache, flushing, sweating',
            'Sit him up, lower the legs, loosen tight clothing',
            'Find the trigger; call the nurse, or 911 outside',
          ],
        },
      },
      { say: 'A rise of 20 to 40 above his usual systolic counts. His usual may be low, near 100, so 140 can already be a dangerous spike for him.' },
      { say: 'It is an emergency because the pressure can cause a stroke or a seizure. Recheck his blood pressure every few minutes until it settles.' },
      {
        check: {
          ask: 'Mid-session Jordan says his head is pounding. His face is flushed and sweaty. BP is 158/94; his usual is 98/60. What first?',
          replies: ['Lay him flat and raise his legs', 'Sit him upright, loosen anything tight, check his catheter, and call the nurse', 'Finish the exercise set first', 'Give him water and wait an hour'],
          right: 1,
          why: 'Sitting up lowers the pressure. Then find and remove the trigger, often the bladder, and get the nurse at once. Lying flat would raise it further.',
        },
      },
      {
        say: 'He cannot feel pressure building on his skin, so he has to plan for it every day.',
        board: {
          title: 'Skin and pressure',
          lines: [
            'He cannot feel pressure building',
            'Shift weight every 15 to 30 minutes',
            'Hold each shift about two minutes',
            'Check skin daily, with a mirror if needed',
            'A fitted cushion; lift, do not drag, on transfers',
          ],
        },
      },
      { say: 'Transfers at C6 often use a sliding board on a level, smooth path. Protect his shoulders: they now do the work of his legs, for life.' },
      { say: 'Let him direct his care. He may need help with many tasks, but he is the expert on his body and decides how things are done.' },
      {
        lab: {
          title: 'A sliding-board transfer, and a warning sign',
          at: 2,
          intro: 'Come to the treatment table. Priya plays Jordan in his wheelchair. She will slide to the table on a board and, as he would, tell you how.',
          steps: [
            {
              do: 'Set up the chair',
              see: 'You park the wheelchair at a slight angle to the table, lock both brakes, swing the footrest away and remove the armrest on the table side.',
            },
            {
              do: 'Place the board',
              see: 'Priya leans away; you tuck the board well under her thigh, the other end firm on the table. She says, “My fingers stay on top, never curled under the edge.”',
            },
            {
              do: 'Guard the slide',
              see: 'She does three small scoots, lifting with her arms. You guard in front, a hand on the gait belt, and let her set the pace.',
            },
            {
              do: 'She says her head is pounding',
              ask: 'Her face flushes. BP 152/92; her usual is 96/60. Her catheter tube is pinched under her leg. What now?',
              replies: ['Keep her sitting, free the tube, recheck BP, and call the nurse', 'Lay her flat to rest', 'Finish the session'],
              right: 0,
              why: 'Sitting up, removing the trigger and rechecking are the first steps. The nurse must know at once, even if the pressure falls.',
            },
          ],
          record: 'Write what you would tell the nurse: what you saw, the numbers, the trigger, what you did.',
          after: 'Freeing that tube may be all it takes. Knowing to look for it is what keeps a patient safe.',
        },
      },
      {
        solve: {
          title: 'How big is the spike?',
          prompt: 'Jordan’s usual blood pressure is 96/60. During a session it reads 152/92. By how many mmHg has his systolic pressure risen?',
          answer: 56,
          unit: 'mmHg',
          hints: ['Systolic is the top number.', 'Subtract 96 from 152.'],
          solution: '152 − 96 = 56 mmHg. A rise of 20 to 40 above baseline already counts as autonomic dysreflexia, so this is well past it. Act now.',
          after: 'Right. For him, 152 is far from normal, even though it would not alarm you in most people.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is autonomic dysreflexia, and what do you do in the first minute?',
          look: ['T6', 'blood pressure', 'trigger', 'sit', 'bladder', 'nurse'],
          model: 'It is a sudden, dangerous rise in blood pressure in a person with an injury at T6 or above, set off by something below the injury, often a full bladder. I sit him up, loosen tight clothing, look for the trigger such as a kinked catheter, recheck the pressure and get the nurse or call 911.',
        },
      },
      { pause: PAUSE },
      { say: 'Then report: tell the nurse and the physician what you saw, the numbers, the trigger and what you did, and write it in the chart.' },
      { say: 'Next: a man with Parkinson’s disease in an outpatient clinic, and handing him on to an exercise class he can keep.' },
    ],
    recap: [
      'The injury level is the lowest normal segment; the AIS grades it A (complete) to E (normal).',
      'At C6, wrist extension powers a tenodesis grip, so do not overstretch the finger flexors with the wrist up.',
      'Autonomic dysreflexia (T6 or above): sit up, loosen clothing, find the trigger, recheck BP, call the nurse or 911.',
      'Shift weight every 15 to 30 minutes, protect the shoulders, and let the patient direct his care.',
    ],
    words: [
      { term: 'tetraplegia', means: 'weakness or paralysis of all four limbs from a neck-level spinal cord injury' },
      { term: 'AIS grade', means: 'the ASIA Impairment Scale, A complete to E normal, for spinal cord injury' },
      { term: 'ISNCSCI', means: 'the standard exam for classifying a spinal cord injury' },
      { term: 'tenodesis grip', means: 'fingers closing as the wrist lifts, from the pull of slightly short finger tendons' },
      { term: 'autonomic dysreflexia', means: 'a sudden dangerous blood pressure rise after spinal cord injury at T6 or above' },
      { term: 'pressure injury', means: 'skin and tissue damage from staying in one position too long' },
      { term: 'sliding board', means: 'a smooth board bridging two surfaces for a seated transfer' },
    ],
    homework: {
      deed: 'Write a one-page autonomic dysreflexia sheet for a family',
      how: '1. Read the Reeve Foundation’s pages on autonomic dysreflexia. 2. Write one page in plain words for a made-up patient’s family: what it is, the signs, the first steps, and when to call 911. 3. Put the steps in a numbered list a scared person could follow. 4. Ask a friend to read it in one minute and tell you the first three steps back. Fix what was unclear. Use no real patient.',
      link: 'https://www.christopherreeve.org/todays-care/living-with-paralysis/health/secondary-conditions/autonomic-dysreflexia/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pt302-12',
    title: 'On the job: Parkinson’s disease and the handoff',
    minutes: 14,
    goals: [
      'Describe how Parkinson’s disease changes movement, and freezing of gait',
      'Use cues and exercise that help, timed to the medicine',
      'Write a discharge summary and hand the patient on to lasting exercise',
    ],
    steps: [
      {
        say: 'Today, an outpatient clinic. Mr. Daniels, 66, has had Parkinson’s disease for six years. His wife says he has nearly fallen twice this month.',
        board: {
          title: 'On the job: a Parkinson’s clinic',
          lines: ['Mr. Daniels, 66, six years with Parkinson’s', 'Freezing, small steps and turns', 'Cues that unlock walking', 'Discharge: a handoff to a class'],
        },
      },
      { say: 'Parkinson’s disease slowly loses brain cells that make dopamine. Movement becomes small and slow, with stiffness, tremor and poorer balance.' },
      { say: 'He says his feet stick to the floor in doorways and on turns. That is freezing of gait, and it is a common cause of falls in Parkinson’s.' },
      { say: 'Time his sessions to his medicine. In his “on” time, when it works, he moves best. Plan the hard practice then, and note it in the chart.' },
      {
        check: {
          ask: 'Mr. Daniels moves best about an hour after his medicine. When do you book his hardest practice?',
          replies: ['First thing in the morning, before his dose', 'During his “on” time, after the medicine has taken effect', 'Whenever the schedule is free', 'Late at night when he is tired'],
          right: 1,
          why: 'Practice in the “on” time lets him move fully and learn. You also note the timing, so the team sees how he does on and off.',
        },
      },
      {
        say: 'Cues route walking through attention, around the worn automatic path. Many patients use them for years on their own.',
        board: {
          title: 'Cues for freezing',
          lines: [
            'Visual: tape lines on the floor to step over',
            'Sound: a metronome or a beat to step to',
            'Thought: say “big step” out loud',
            'Turn in a wide arc, not a tight pivot',
            'Stop, shift weight side to side, then step',
          ],
        },
      },
      { say: 'A free metronome app on his phone works well. Set it near his best walking cadence, and he steps to the beat through the doorway.' },
      {
        check: {
          ask: 'Mr. Daniels freezes at the bathroom doorway. Which strategy is most likely to help?',
          replies: ['Tell him to hurry', 'Pull him through by the hand', 'A tape line across the doorway to step over, or a beat to step to', 'Avoid that bathroom'],
          right: 2,
          why: 'A visual or sound cue gives his steps an outside target. Hurrying or pulling him makes freezing and falls more likely.',
        },
      },
      {
        say: 'Exercise is part of his treatment, not an extra.',
        board: {
          title: 'Exercise that helps',
          lines: [
            'Big, full movements, as in LSVT BIG',
            'Aerobic work: about 150 minutes a week',
            'Strength twice a week; balance most days',
            'Practice turns, doorways and dual tasks',
            'Stretch the chest and hips against a stoop',
          ],
        },
      },
      { say: 'The Parkinson’s Foundation advises at least 150 minutes a week of moderate to vigorous exercise, plus strength, balance and stretching.' },
      { say: 'Walking while talking is harder for him. Practice it on purpose, safely, because real life asks him to walk and talk at once.' },
      {
        lab: {
          title: 'Unlocking a freeze at the bars',
          at: 1,
          intro: 'Come to the parallel bars. Priya plays Mr. Daniels. A door frame is taped at the end, and there is tape for floor lines.',
          steps: [
            {
              do: 'Watch him walk to the doorway',
              see: 'Priya takes short, shuffling steps. At the taped door frame her feet stop as if glued, and her body tips forward over them.',
            },
            {
              do: 'Lay tape lines and try again',
              see: 'You put strips of tape across the floor, one step-length apart, through the doorway. She steps over each one with long, full steps.',
            },
            {
              do: 'Set a metronome',
              ask: 'Which beat is best to start with?',
              replies: ['Near her own comfortable walking cadence', 'As fast as possible', 'Very slow, to make her careful'],
              right: 0,
              why: 'A beat near her own best cadence is easy to follow. Too fast can make the steps even smaller and bring on a freeze.',
            },
            {
              do: 'Practice a turn',
              ask: 'How should she turn at the end of the bars?',
              replies: ['A wide arc of several steps', 'Pivot on one foot', 'Spin quickly'],
              right: 0,
              why: 'A wide arc keeps her steps going. A tight pivot is where freezing and falls happen most.',
            },
          ],
          record: 'Write which cue worked best for her, and why you think it did.',
          after: 'Tape, a beat, a wide turn. Small tools, and a man can walk through his own bathroom door again.',
        },
      },
      { say: 'After eight weeks his walking speed rose from 0.82 to 1.02 meters per second, and his TUG fell from 15 to 11 seconds. Time to plan discharge.' },
      {
        solve: {
          title: 'How much faster is his TUG?',
          prompt: 'Mr. Daniels’s Timed Up and Go fell from 15 seconds to 11 seconds. By what percent did his time improve? (Round to the nearest whole percent.)',
          answer: 27,
          tolerance: 0.5,
          unit: '%',
          accept: ['26.7'],
          hints: ['Find the change, then divide by the starting time.', '15 − 11 = 4. 4 ÷ 15 = ?'],
          solution: '15 − 11 = 4 seconds faster. 4 ÷ 15 = 0.267, about 27%. He is also now under the STEADI flag of 12 seconds.',
          after: 'Right. Numbers like these go straight into the discharge summary.',
        },
      },
      {
        say: 'Discharge is not goodbye; it is a handoff. The summary carries his care forward to whoever comes next.',
        board: {
          title: 'The discharge summary',
          lines: [
            'First and last measures, with dates',
            'Goals met and goals not met',
            'The home program he does now',
            'Where he goes next: a class, a recheck',
            'Who to call if he gets worse',
          ],
        },
      },
      { say: 'Hand him on to something lasting, such as a Parkinson’s exercise class at a gym or community center. Share his summary only with his written OK.' },
      { say: 'Tell him the truth. Parkinson’s progresses, but exercise helps him keep function longer. Plan a recheck in six months, or sooner if he falls.' },
      {
        note: {
          prompt: 'Write the three cues you would teach for freezing, and in one line each, why it works.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the unit. Next unit is yours: one real project in your own life, from the plan to a finished thing you can show.' },
    ],
    recap: [
      'Parkinson’s disease makes movement small and slow; freezing in doorways and turns causes falls.',
      'Visual and sound cues, wide turns and big movements help. Book hard practice in his “on” time.',
      'Aim at about 150 minutes a week of moderate to vigorous exercise, plus strength, balance and stretching.',
      'A discharge summary carries measures, goals, the home program and the next place to go.',
    ],
    words: [
      { term: 'Parkinson’s disease', means: 'a progressive brain disease from loss of dopamine cells, causing slow, small movement' },
      { term: 'freezing of gait', means: 'a sudden, brief inability to step, as if the feet were glued' },
      { term: 'external cue', means: 'an outside signal, like a floor line or a beat, that helps start or keep movement' },
      { term: '“on” time', means: 'the period when a Parkinson’s medicine is working well' },
      { term: 'dual task', means: 'doing two things at once, such as walking while talking' },
      { term: 'discharge summary', means: 'the closing record of care: measures, goals, the home program and next steps' },
    ],
    homework: {
      deed: 'Find two local exercise programs for older adults and write a guide',
      how: '1. Search for exercise classes for older adults or people with Parkinson’s near you: a YMCA, a senior center, a hospital program, or the Parkinson’s Foundation helpline. 2. For two of them, write the place, schedule, cost, who it is for, and how to sign up. 3. Call or email one to confirm a detail. 4. Put it on one page, the kind of sheet a therapist hands a patient at discharge.',
      link: 'https://www.parkinson.org/living-with-parkinsons/treatment/exercise',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pt302-13',
    title: 'Your project: plan a fall-prevention home check',
    minutes: 13,
    goals: [
      'Choose your project, your person and the limits of what you will do',
      'Gather the free CDC tools for a home fall-prevention check',
      'Write a one-page plan and ask for consent in plain words',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project over four lessons: plan it, do it, check and improve it, then finish it to show. And it stays yours.',
        board: {
          title: 'Your project, step 1: the plan',
          lines: ['A fall-prevention home check, in real life', 'Who, with consent, and what you will not do', 'Your tools: free CDC sheets', 'The plan on one page'],
        },
      },
      { say: 'The project: a fall-prevention home check for one older adult you know, with their permission. If no one fits, do it on your own home.' },
      { say: 'You are not their therapist. You do not test their balance, give exercises or touch their medicines. You help them look, list and choose.' },
      {
        say: 'Draw the line before you start, and write it in your plan.',
        board: {
          title: 'What you will and will not do',
          lines: [
            'Will: ask permission and agree on a time',
            'Will: use the CDC checklist, room by room',
            'Will: offer the Stay Independent self-check',
            'Will not: test, treat or judge their health',
            'Will not: wiring, ladders, drilling or lifting',
          ],
        },
      },
      {
        say: 'Your tools are free from the CDC’s STEADI pages for older adults. Print them or keep them on your phone.',
        board: {
          title: 'The free CDC tools',
          lines: [
            'Check for Safety: a room-by-room home checklist',
            'Stay Independent: a 12-question self-check',
            'A score of 4 or more: talk to your doctor',
            'What You Can Do to Prevent Falls',
          ],
        },
      },
      { say: 'On Stay Independent the person answers for themselves. A score of 4 or more means they may be at risk and should talk with their doctor.' },
      {
        check: {
          ask: 'Your grandmother fills out Stay Independent and scores 6. What do you do?',
          replies: ['Tell her she will fall soon', 'Start her on balance exercises yourself', 'Suggest she bring the sheet to her doctor, and offer to help her book the visit', 'Throw the sheet away so she does not worry'],
          right: 2,
          why: 'The sheet is built for exactly this: a score of 4 or more is a reason to talk with her doctor. Your job is to help her get there, not to diagnose or treat.',
        },
      },
      {
        say: 'Now the plan itself. One page is enough.',
        board: {
          title: 'A one-page plan',
          lines: [
            'Goal: one sentence, with a date',
            'Person and consent: who, and how they agreed',
            'Rooms and route: which ones, in what order',
            'Materials: checklist, pen, phone for photos',
            'Privacy: no faces and no names in anything shared',
          ],
        },
      },
      { say: 'Write the goal so you can tell whether you met it: a room-by-room check with her by Saturday, and a list of fixes she chose herself.' },
      {
        check: {
          ask: 'Which project goal can you actually check off?',
          replies: ['Make Grandma safer', 'Learn about falls', 'Check Grandma’s home with her, room by room, by May 10, with a list of fixes she chose', 'Help out at Grandma’s'],
          right: 2,
          why: 'It says what, with whom, by when, and what you will have at the end. The others cannot be checked off.',
        },
      },
      { say: 'Ask for consent in plain words: what you will do, how long it takes, that photos show rooms only, and that they can stop at any time.' },
      { say: 'Mark the route that matters most: bed to bathroom at night. Most people walk it half-asleep, in the dark, and that is when many falls happen.' },
      { say: 'Plan a small budget. Night lights, non-slip strips and cord clips cost little. Grab bars need a pro to install: they go on a list, not in your hands.' },
      {
        code: {
          title: 'Ask for permission',
          kind: 'write',
          prompt: 'Write the message you will send your person to ask permission for the home check. Say what you will do, how long it takes, how you will handle photos, and that they can say no or stop.',
          starter: 'Hi! Can I come check your house for falls?',
          tests: [
            { name: '50 to 150 words', words: [50, 150] },
            { name: 'Says what you will do', uses: 'check|look|walk', flags: 'i' },
            { name: 'Says how long it takes', uses: 'minute|hour', flags: 'i' },
            { name: 'Explains the photos', uses: 'photo|picture', flags: 'i' },
            { name: 'Says they can stop or say no', uses: 'stop|say no|no problem|not at all|is fine if not', flags: 'i' },
            { name: 'Asks, not tells', uses: '\\?' },
          ],
          hints: ['Open warmly and say why you are asking: a class project on preventing falls.', 'Then what, how long, photos of rooms only, and that saying no or stopping is fine. End with a question.'],
          solution: 'Hi Grandma! For my rehab class I am learning how to make homes safer from falls. Could I walk through your house with you on Saturday, using a free checklist from the CDC? It takes about 45 minutes. I would take a few photos of rooms only, never of you, and I will not share your name. You choose any changes, and we can stop at any time, or you can say no and that is fine too. Would that work?',
          review: 'Warm, clear, honest about the scope; asks rather than tells; respects privacy and the right to stop.',
          after: 'Send it in real life, and keep a copy of the answer. Consent is the first page of your project.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does this project stop short of testing or treating anyone?',
          look: ['license', 'therapist', 'doctor', 'safe', 'checklist'],
          model: 'Testing balance and prescribing exercise are a licensed therapist’s work, and doing them without training could hurt someone. A checklist of the home and a self-check they fill out themselves are safe, and the doctor decides what the results mean.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you do it: the walk-through itself, room by room, with your list in hand.' },
    ],
    recap: [
      'Your project: a fall-prevention home check for one older adult, with permission, or your own home.',
      'You look, list and help them choose. You do not test, treat or do wiring, ladder or drilling work.',
      'Tools: CDC Check for Safety and Stay Independent; a score of 4 or more means talk to the doctor.',
      'A one-page plan: a dated goal, consent, rooms and route, materials and privacy.',
    ],
    words: [
      { term: 'STEADI', means: 'the CDC’s program for preventing falls in older adults: screen, assess, intervene' },
      { term: 'Stay Independent', means: 'a CDC 12-question fall-risk self-check; 4 or more points means talk to a doctor' },
      { term: 'informed consent', means: 'agreement given after hearing what will happen, how long, and the right to stop' },
      { term: 'project scope', means: 'what a project includes, and what it does not' },
    ],
    homework: {
      deed: 'Write your one-page project plan and ask your person’s permission',
      how: '1. Choose your person, an older adult you know, or your own home if no one fits. 2. Download the CDC Check for Safety and Stay Independent sheets. 3. Write your one-page plan: goal with a date, consent, rooms and route, materials, privacy, and what you will not do. 4. Send your permission message and save the reply. If they say no, thank them and use your own home.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pt302-14',
    title: 'Your project: do the home check',
    minutes: 13,
    goals: [
      'Walk a home room by room and the night route with the checklist',
      'Record hazards as facts, rated by how soon to fix them',
      'Let the person choose the fixes, and do only safe, easy ones',
    ],
    steps: [
      {
        say: 'Today you do it. Bring the checklist, a pen, your phone and your plan. Go at their pace, and let them lead you through their home.',
        board: {
          title: 'Your project, step 2: do it',
          lines: ['Walk the home, room by room', 'Walk the night route', 'Record facts, not judgments', 'Let them choose the fixes'],
        },
      },
      { say: 'Start with a short chat: what worries them, any falls or near falls this year, which room feels hardest. Write down their words.' },
      {
        say: 'Then go room by room, in the order of your plan. Look low and high.',
        board: {
          title: 'Room by room',
          lines: [
            'Entry and stairs: rails, light, clutter',
            'Living room: rugs, cords, low furniture',
            'Kitchen: reach, step stools, spills',
            'Bathroom: tub entry, mat, bars, toilet height',
            'Bedroom: path to the door, a lamp by the bed',
          ],
        },
      },
      { say: 'For each item, write what is there: “Loose rug at the bathroom door, edge curls up about an inch.” A fact can be fixed; “messy hall” cannot.' },
      {
        check: {
          ask: 'Which note is most useful on your checklist?',
          replies: ['Hallway is bad', 'Lots of hazards in the hall', 'Phone charger cord crosses the hall path between bedroom and bathroom', 'Hall: not great'],
          right: 2,
          why: 'It says what, where and why it matters. Anyone could fix it from that line, and you can check later whether it was fixed.',
        },
      },
      {
        say: 'Walk the night route with the lights as they would be at night.',
        board: {
          title: 'The night route',
          lines: [
            'Lights as they are at night',
            'A light reachable from the bed',
            'A clear path the whole way',
            'Something sturdy to hold at the toilet',
            'Shoes or slippers with backs and grip',
          ],
        },
      },
      { say: 'Measure what you can. Is there a switch or lamp within reach of the bed? How high is the toilet seat? Numbers make the list sharper.' },
      {
        say: 'Keep your record in the same shape for every room.',
        board: {
          title: 'Recording it',
          lines: [
            'Room · hazard · fact · photo number',
            'Photos of rooms only, never faces',
            'Rate each: fix now, fix soon, or ask a pro',
            'Note what is already good',
            'Their own words, in quotes',
          ],
        },
      },
      { say: 'Offer them the Stay Independent sheet to fill out themselves. If they score 4 or more, suggest they bring it to their next doctor visit.' },
      { say: 'Now the choice is theirs. Read back the list and ask which three fixes they want first. People keep the changes they choose themselves.' },
      { say: 'Easy fixes you may do together the same day: move a cord, clear the stairs, plug in a night light, put daily things at waist height.' },
      { say: 'Do not stand on chairs to change bulbs, rewire anything or drill into walls. That goes on the pro list, or to a trained family member.' },
      {
        check: {
          ask: 'Your grandfather steadies himself on a towel bar to get out of the tub. What goes on your list?',
          replies: ['Fix now: tighten the towel bar yourself', 'Ask a pro: have a grab bar installed into the wall framing; do not rely on the towel bar', 'Nothing; it has held so far', 'Tell him to stop bathing'],
          right: 1,
          why: 'A towel bar is not built to hold a person and can pull out. A grab bar anchored into the framing is the fix, and a qualified installer puts it in.',
        },
      },
      {
        lab: {
          title: 'A practice walk-through',
          at: 0,
          intro: 'Come to the demonstration table. I have photos of a real home, shared with permission. Practice your record before you do it in real life.',
          steps: [
            {
              do: 'Look at the bathroom photo',
              see: 'A tub with a sliding glass door, a bath mat with no rubber backing, a towel bar by the tub, and a toilet with no rail beside it.',
            },
            {
              do: 'Choose the top hazard',
              ask: 'Which would you rate “fix now”?',
              replies: ['The bath mat with no rubber backing', 'The color of the walls', 'The sliding glass door'],
              right: 0,
              why: 'A mat that slides is a common cause of falls and is cheap and quick to swap for a non-slip one. The grab bar goes to a pro.',
            },
            {
              do: 'Look at the bedroom photo',
              see: 'The bed lamp sits on a dresser across the room. A laundry basket and a pair of shoes lie on the path to the door.',
            },
            {
              do: 'Write the fix',
              ask: 'What is the best easy fix here?',
              replies: ['A lamp or touch light on a table within reach of the bed, and a clear path', 'Move the bed to another room', 'Install new ceiling wiring'],
              right: 0,
              why: 'A light within reach of the bed and a clear path cost little and fix the night route. Wiring is a job for an electrician.',
            },
          ],
          record: 'Write two lines in the record format: room, hazard, fact, rating.',
          after: 'That is your record. Now do it in a real home, with the person beside you.',
        },
      },
      {
        solve: {
          title: 'What share were hazards?',
          prompt: 'Your checklist had 32 items that applied to the home. 24 were fine and the rest were hazards. What percent of the items were hazards?',
          answer: 25,
          unit: '%',
          hints: ['Hazards = 32 − 24.', '8 ÷ 32 = ?'],
          solution: '32 − 24 = 8 hazards. 8 ÷ 32 = 0.25, so 25% of the items were hazards.',
          after: 'Good. Keep that count; next lesson you see how many get fixed.',
        },
      },
      {
        note: {
          prompt: 'Write the three fixes your person chose, and one line each on why it matters for falls.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check your work: what you missed, whether the list is clear, and whether the fixes actually happened.' },
    ],
    recap: [
      'Start with their worries and their words, then go room by room and walk the night route in the dark.',
      'Write each hazard as a fact with its place, rate it fix now, fix soon or ask a pro, and note what is good.',
      'The person chooses the fixes. You do only easy, safe ones; wiring, ladders and grab bars go to a pro.',
    ],
    words: [
      { term: 'hazard', means: 'something in the home that makes a fall more likely' },
      { term: 'night route', means: 'the path from bed to bathroom walked at night' },
      { term: 'non-slip backing', means: 'a rubber underside that keeps a mat or rug from sliding' },
      { term: 'fix list', means: 'the hazards a person chose to change, in order' },
    ],
    homework: {
      deed: 'Do the home check in real life and record every hazard',
      how: '1. Visit at the agreed time and do the walk-through with the person, room by room, plus the night route. 2. Record each hazard as room, fact, photo number and rating, with photos of rooms only. 3. Offer the Stay Independent sheet for them to fill in. 4. Agree on three fixes and do any easy, safe one together. Keep the record; no ladders, wiring or drilling.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pt302-15',
    title: 'Your project: check and improve it',
    minutes: 12,
    goals: [
      'Check your record against the checklist and catch what you missed',
      'Follow up on the fixes and solve the stuck ones',
      'Get real feedback, measure the result honestly, and revise',
    ],
    steps: [
      {
        say: 'A good worker checks their own work. Today you look at your home check with fresh eyes, follow up, and make it better.',
        board: {
          title: 'Your project, step 3: check and improve',
          lines: ['Check your record', 'Follow up on the fixes', 'Get feedback from one person', 'Measure and revise'],
        },
      },
      {
        say: 'Start with your record. Read it as if someone else wrote it.',
        board: {
          title: 'Check your record',
          lines: [
            'Every room in the plan covered?',
            'Every hazard a fact, with a place?',
            'Each rated: now, soon, or a pro?',
            'No names or faces in the photos?',
            'Their chosen fixes clear?',
          ],
        },
      },
      { say: 'Common misses: the outside steps, the garage, the path to the mailbox, a pet that gets underfoot. Ask about them now if you skipped them.' },
      {
        check: {
          ask: 'Your record says “bathroom: unsafe.” What should you do with that line?',
          replies: ['Leave it; it is true', 'Rewrite it as a fact with a place, such as “no grab bar beside the tub”', 'Delete it', 'Add “very” to make it stronger'],
          right: 1,
          why: 'A judgment cannot be fixed or checked. A fact with a place can be acted on, and later you can see whether it was done.',
        },
      },
      { say: 'Follow up about a week later. Call or visit and ask which fixes are done, which are stuck, and why. Stuck usually means cost, help or doubt.' },
      {
        say: 'Each kind of stuck has its own answer.',
        board: {
          title: 'When a fix is stuck',
          lines: [
            'Cost: look for a low-cost option',
            'Help: who could do it, and when',
            'Doubt: explain the reason in one sentence',
            'Needs a pro: find a local service',
            'Still no: respect it, and write it down',
          ],
        },
      },
      { say: 'In the U.S., your local Area Agency on Aging can point to programs that help older adults with home repairs or grab bars.' },
      { say: 'The free Eldercare Locator, online or by phone, finds the agency for any address. One call often unsticks a fix.' },
      {
        check: {
          ask: 'Your aunt chose a grab bar by the tub, but a week later it is stuck: she cannot afford an installer. What is a good next step?',
          replies: ['Drill it in yourself', 'Drop it from the list', 'Help her call the Eldercare Locator to find a local home-repair program', 'Use a suction-cup bar instead'],
          right: 2,
          why: 'Cost is the block, so look for help with cost. Many Area Agencies on Aging know programs that install grab bars. A suction bar can pop off under a person’s weight.',
        },
      },
      { say: 'Then get feedback. Show your summary to one person: the person you helped, a family member or a teacher. Ask what is unclear.' },
      { say: 'Ask a better question than “Is it good?” Try “What would you change?” or “Which part was hardest to follow?” You get real answers.' },
      {
        say: 'Now measure what changed. Count, do not guess.',
        board: {
          title: 'Measure what changed',
          lines: [
            'Hazards found: count them',
            'Hazards fixed after one week',
            'Fixes still waiting, and why',
            'Self-check taken to the doctor? Yes or no',
            'Their words: how do they feel at home now?',
          ],
        },
      },
      { say: 'Count it honestly. “Fixed 7 of 11 hazards in a week” is a real result. Do not round it up, and do not hide the ones left.' },
      { say: 'Write what you would do differently next time. That one paragraph shows an employer you can learn from your own work.' },
      {
        lab: {
          title: 'Reviewing a sample project',
          at: 0,
          intro: 'Come to the demonstration table. Here is a student’s project from last year, names removed. Review it the way you will review yours.',
          steps: [
            {
              do: 'Read the record',
              see: 'Eleven hazards, each with a room and a fact. Two photos show a family portrait on the wall in the background.',
            },
            {
              do: 'Spot the privacy problem',
              ask: 'What must change before this is shared?',
              replies: ['Crop or blur the photos so no faces or portraits show', 'Nothing; it is fine', 'Delete the whole project'],
              right: 0,
              why: 'Faces in a portrait can identify the family. Crop or blur them, and the project stays shareable.',
            },
            {
              do: 'Read the follow-up',
              see: 'Seven fixed in a week. Two waiting on a handyman for grab bars. One rug kept by choice, with non-slip backing. One cord left: “forgot.”',
            },
            {
              do: 'Judge the summary line',
              ask: 'Which summary line is honest?',
              replies: ['“Fixed 7 of 11 hazards in one week; 2 await a pro”', '“Made the home completely safe”', '“Fixed almost everything”'],
              right: 0,
              why: 'Exact counts are honest and more impressive than vague claims. No home is completely safe.',
            },
          ],
          record: 'Write one thing this sample did well that you will copy, and one you will do better.',
          after: 'Reviewing other work trains your eye for your own.',
        },
      },
      {
        solve: {
          title: 'Your fix rate',
          prompt: 'A home check found 11 hazards. After one week, 7 are fixed. What percent were fixed? (Round to the nearest whole percent.)',
          answer: 64,
          tolerance: 0.5,
          unit: '%',
          accept: ['63.6'],
          hints: ['Divide the fixed by the found.', '7 ÷ 11 = 0.636…'],
          solution: '7 ÷ 11 = 0.636, about 64% fixed in one week.',
          after: 'Right. Put your own numbers into the same sum.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you know your project made the home safer, and how will you report it honestly?',
          look: ['count', 'fixed', 'follow up', 'feedback', 'honest'],
          model: 'I count the hazards I found and the ones fixed a week later, and I list what is still waiting and why. I report the exact numbers, include their own words, and add what I would do differently.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish it: a clean summary, a portfolio page, and the words to describe it on a résumé and in an interview.' },
    ],
    recap: [
      'Reread your record as a stranger would: every hazard a fact with a place, and no names or faces.',
      'Follow up after a week; solve stuck fixes by cost, help or doubt, and respect a firm no.',
      'Ask for feedback with a real question, count results honestly, and write what you would change.',
    ],
    words: [
      { term: 'follow-up', means: 'checking back after a while to see what happened' },
      { term: 'Area Agency on Aging', means: 'a local U.S. agency that connects older adults with services, found via the Eldercare Locator' },
      { term: 'feedback', means: 'another person’s honest reaction to your work, used to improve it' },
      { term: 'de-identify', means: 'remove names, faces and details that could show who a person is' },
    ],
    homework: {
      deed: 'Follow up on the fixes, get feedback and revise your record',
      how: '1. About a week after the visit, call or visit and ask which fixes are done and which are stuck, and why. 2. For each stuck fix, write one next step, such as a low-cost option or a local service. 3. Count found, fixed and waiting. 4. Show your record to one person, ask “What would you change?”, and write down two changes you made because of it.',
      link: 'https://eldercare.acl.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pt302-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Finish a de-identified one-page summary and a portfolio page',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next in neurologic and geriatric rehab',
    ],
    steps: [
      {
        say: 'Today you finish. A project no one can see did not happen, as far as an employer knows. So you make it visible, and safe to share.',
        board: {
          title: 'Your project, step 4: finish and show',
          lines: ['The one-page summary', 'A portfolio page', 'Résumé line and interview story', 'What to learn next'],
        },
      },
      {
        say: 'The summary is one page. Someone should understand it in a minute.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The goal and who it served, with no name',
            'What you did, room by room',
            'Numbers: hazards found, fixed, waiting',
            'What they chose, and why',
            'What you would do next time',
          ],
        },
      },
      { say: 'Strip out anything that identifies the person: name, address, faces, a street outside a window. And ask their OK before you show it to anyone.' },
      {
        check: {
          ask: 'Which item is safe to keep in the portfolio version of your project?',
          replies: ['A photo of your grandmother at her front door', 'Her street address', '“Found 11 hazards; 7 fixed in one week”', 'Her medicines and her Stay Independent answers'],
          right: 2,
          why: 'Counts say what you did without saying who. Faces, addresses and health details identify her and are hers to keep private.',
        },
      },
      {
        say: 'On a résumé, a line is a verb, a task, a number and a result. Put it under projects or volunteer work.',
        board: {
          title: 'On a résumé',
          lines: [
            'Verb · task · number · result',
            '“Ran a CDC STEADI-based home fall-safety check”',
            '“Found 11 hazards; 7 fixed within one week”',
            'Under projects or volunteer work',
            'Never say you assessed or treated a patient',
          ],
        },
      },
      { say: 'Be honest about what it was. You did a home safety check with a checklist. It was not a clinical assessment, so do not call it one.' },
      { say: 'In an interview, tell it as a story: the situation, what you did, the result, and what you learned. Keep it to about a minute.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which opening is best?',
          replies: ['“I did a clinical fall assessment on my grandmother.”', '“My grandmother had fallen, so I did a home safety check with her, using a CDC checklist.”', '“It was just a class thing.”', '“I fixed her whole house.”'],
          right: 1,
          why: 'It sets the scene and names what you really did. The first overstates it, the third sells it short, and the last is not true.',
        },
      },
      {
        say: 'Then, what next. A few real paths from here.',
        board: {
          title: 'What to learn next',
          lines: [
            'Volunteer: a rehab unit, senior center or adult day program',
            'A Matter of Balance: train as a volunteer coach',
            'Observe a PT in neuro rehab or home health',
            'A CPR and first aid course',
            'Look at DPT, PTA or OT programs',
          ],
        },
      },
      { say: 'A Matter of Balance is a real community program that eases fear of falling. Volunteer coaches are trained through local agencies.' },
      { say: 'In the U.S., a physical therapist needs a Doctor of Physical Therapy degree and a state license.' },
      { say: 'A physical therapist assistant needs an associate degree, and in most states a license or certification too. Check your state.' },
      { say: 'This class took you from the brain after a stroke to a real home made safer. That is neuro and geriatric rehab: function, safety and dignity.' },
      {
        code: {
          title: 'Your résumé line and interview story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then, after a blank line, a short interview story: the situation, what you did, the result with a number, and what you learned.',
          starter: 'Helped my grandma with her house.',
          tests: [
            { name: '60 to 170 words', words: [60, 170] },
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Says what you learned', uses: 'learn', flags: 'i' },
            { name: 'Does not claim clinical work', lacks: 'treat|diagnos|assessed (a|the|my) patient|clinical assessment', flags: 'i' },
          ],
          hints: ['Line: a verb, the task, a number and a result.', 'Story: situation, action, result, lesson, in four or five sentences.'],
          solution: 'Ran a CDC STEADI-based home fall-safety check for an older relative; found 11 hazards and saw 7 fixed within one week.\n\nMy grandmother had a near fall at night, so for my rehab class I asked if I could check her home with her using the CDC checklist. We went room by room and walked her route to the bathroom in the dark. I recorded 11 hazards, and she chose the fixes; within a week 7 were done, including night lights and a non-slip bath mat. I learned that people keep the changes they choose themselves, and that exact numbers tell the story better than big claims.',
          review: 'Honest scope, a real number, a clear story arc, and a real lesson.',
          after: 'Keep both. You will use that story in more interviews than you expect.',
        },
      },
      {
        note: {
          prompt: 'Write the one next step you will take after this class, and the date you will take it.',
          example: 'Email the senior center about volunteering, by next Friday.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your project. When you meet a patient like Walt or Mrs. Alvarez someday, you will know where to start. Well done.' },
    ],
    recap: [
      'Finish a de-identified one-page summary, and get the person’s OK before you show it.',
      'A résumé line is a verb, a task, a number and a result, and claims no clinical work.',
      'Tell the project as a one-minute story: situation, action, result, lesson.',
      'Next steps: volunteer, coach A Matter of Balance, observe a PT, and look at DPT, PTA or OT programs.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work to show to schools or employers' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'A Matter of Balance', means: 'a community program, led by trained coaches, that reduces fear of falling' },
      { term: 'Doctor of Physical Therapy (DPT)', means: 'the degree a U.S. physical therapist needs before the license exam' },
    ],
    homework: {
      deed: 'Finish your project summary, résumé line and one-minute story',
      how: '1. Put your plan, record, follow-up counts and one-page summary in one file, and remove every name, face and address. 2. Ask your person’s OK to show it. 3. Write your résumé line and say your one-minute story aloud twice, timing it. 4. Show the file to one person, a teacher, a PT or a friend, and ask what stands out. Then take your next step by the date you set.',
      link: 'https://www.mainehealth.org/healthy-communities/healthy-aging/matter-of-balance',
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
  // ── units 2–4
  {
    ask: 'You move a stroke patient’s elbow in about one second. It catches, then gives slight resistance through less than half of the range. What Modified Ashworth grade is that?',
    replies: ['0', '3', '4', '1+'],
    right: 3,
    why: 'A catch followed by slight resistance through less than half the range is 1+. A catch at the end of range alone would be 1; a 3 makes passive movement hard.',
  },
  {
    ask: 'A patient with a weak right leg uses a cane on stairs. Which pattern is right?',
    replies: ['Up: left leg first. Down: cane and right leg first', 'Up: right leg first. Down: left leg first', 'Both legs together each way', 'Up and down: always the right leg first'],
    right: 0,
    why: 'Up with the good, down with the bad. The strong leg lifts the body going up and lowers it going down, while the cane moves with the weak leg.',
  },
  {
    ask: 'In the 30-second chair stand, a patient is more than halfway up when the 30 seconds end, after 9 full stands. What is the score?',
    replies: ['9', '0', '10', '9.5'],
    right: 2,
    why: 'Being more than halfway up at the end counts as a stand, so the score is 10. A score of 0 is for someone who must use the arms.',
  },
  {
    ask: 'Using the heart rate reserve method, what is a 50% target for a 70-year-old with a resting pulse of 70 (max about 220 − age)?',
    replies: ['About 75', 'About 110', 'About 150', 'About 140'],
    right: 1,
    why: 'Max 150, reserve 150 − 70 = 80, half of it 40, and 40 + 70 = 110 beats a minute. Then check it with the effort scale and the talk test.',
  },
  {
    ask: 'On a Section GG score, a patient stands up while you steady her with a hand on the gait belt, lifting none of her weight. Which code fits?',
    replies: ['06 Independent', '02 Substantial help', '01 Dependent', '04 Supervision or touching help'],
    right: 3,
    why: 'Steadying or touching without lifting is 04. Doing less than half the work would be 03, and more than half 02.',
  },
  {
    ask: 'Which is the best way to ask a patient with aphasia whether her shoulder hurts?',
    replies: ['A short yes or no question while pointing to it, with a 0 to 10 picture scale', 'A long, open question about her pain since the stroke', 'Speak much louder', 'Ask only her family'],
    right: 0,
    why: 'Short questions, gestures and pictures get around the word-finding problem, and she stays part of her own care.',
  },
  {
    ask: 'On a home visit, an 81-year-old refuses to remove a rug you think is a fall risk. What is right?',
    replies: ['Remove it while he is busy', 'Respect his choice, offer a non-slip pad, and document your advice', 'Stop his therapy', 'Ask his son to overrule him'],
    right: 1,
    why: 'A capable adult decides about his own home. Offer the safest option he accepts and write down what you advised and what he chose.',
  },
  {
    ask: 'A man with a C5 spinal cord injury suddenly has a pounding headache, a flushed face and BP 160/96 (usual 100/62). What do you do first?',
    replies: ['Lay him flat and raise his legs', 'Finish the exercise, then recheck', 'Sit him up, loosen tight clothing, look for a trigger such as a kinked catheter, and call the nurse', 'Give him a glass of water and wait'],
    right: 2,
    why: 'This is autonomic dysreflexia. Sitting up lowers the pressure; then remove the trigger, recheck often and get the nurse. Lying flat would raise it.',
  },
  {
    ask: 'A man with Parkinson’s disease freezes in doorways. Which strategy helps most?',
    replies: ['Tell him to hurry through', 'Pull him through by the hand', 'Turn sharply on one foot', 'Step over a tape line or to a metronome beat'],
    right: 3,
    why: 'Visual and sound cues give the steps an outside target and route walking through attention. Hurrying, pulling or pivoting make freezing and falls more likely.',
  },
  {
    ask: 'After a home fall-safety check for a relative, which résumé line is honest?',
    replies: ['“Ran a CDC-checklist home fall-safety check; found 11 hazards, 7 fixed in a week”', '“Performed a clinical fall-risk assessment on a patient”', '“Made a home completely fall-proof”', '“Treated an older adult for balance problems”'],
    right: 0,
    why: 'It names what you really did, with real numbers. A home checklist is not a clinical assessment or treatment, and no home is completely fall-proof.',
  },
];
