// PT 101 — Introduction to Physical Therapy. Professor Wendell Ostrander, the
// Rehabilitation Gym (the Teaching Infirmary). What physical therapists do, the
// road to a DPT, how to watch movement and posture, and safe handling and
// talk with patients. Its stations: 0 the demonstration table (a first visit,
// worked as a case), 1 the parallel bars (Walt's walking), 2 the treatment
// table (Priya and a sit-to-stand). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pt101-1',
    title: 'What physical therapists do',
    minutes: 12,
    goals: [
      'Describe what physical therapists treat and where they work',
      'Name the steps of a physical therapist’s patient care, in order',
      'Write a goal about what a patient wants to do, not just a body part',
    ],
    steps: [
      {
        say: "Welcome to the Rehabilitation Gym. I'm Professor Ostrander. In four lessons you'll see what a physical therapist really does all day.",
        board: {
          title: 'Physical therapy in one line',
          lines: [
            'Help people move better and hurt less',
            'So they can do what matters to them',
            'Walk to the mailbox. Lift a grandchild. Play again.',
          ],
        },
      },
      { say: 'Notice the goal: a thing a person wants to DO. Not a knee or a shoulder. That habit of mind is the heart of this whole profession.' },
      {
        say: 'Physical therapists, or PTs, treat people of every age and almost every part of the body. Here are the main families of patients.',
        board: {
          title: 'Who PTs treat',
          lines: [
            'Bones, joints, muscles: sprains, surgery, back pain',
            'Brain and nerves: stroke, spinal cord injury',
            'Heart and lungs: recovery after illness or surgery',
            'Children: delayed development, cerebral palsy',
            'Older adults: balance, weakness, falls',
          ],
        },
      },
      {
        say: 'And they work in many places. Walt, over there, comes to a clinic like this one. Others are treated in a hospital bed or at home.',
        board: {
          title: 'Where PTs work',
          lines: [
            'Outpatient clinics and sports facilities',
            'Hospitals and inpatient rehabilitation units',
            'Skilled nursing facilities',
            "Patients' homes (home health)",
            'Schools, and teams or gyms for athletes',
          ],
        },
      },
      { say: 'Now, how does a PT work? Not by guessing. In the U.S. the profession describes patient care as a series of steps, the same for a toddler or a retiree.' },
      {
        say: 'Look at the board. Examine, evaluate, diagnose, predict, then treat. And afterward you check whether it worked.',
        board: {
          title: 'The steps of patient care',
          lines: [
            '1. Examination: history, tests, measurements',
            '2. Evaluation: what do the findings mean?',
            '3. Diagnosis: the movement problem to treat',
            '4. Prognosis: how much, and how fast, will he improve?',
            '5. Plan of care and treatment, then recheck the results',
          ],
        },
      },
      { say: 'A PT does not diagnose a disease like a physician. The PT names the movement problem, such as "weak hip muscles making her trip".' },
      {
        check: {
          ask: 'A woman says her shoulder aches. The PT asks about her job, then measures how far she can lift her arm. Which step is this?',
          replies: ['Prognosis', 'Examination', 'Plan of care'],
          right: 1,
          why: 'Asking about her history and measuring her motion is the examination. Prognosis and the plan of care come after the PT has made sense of the findings.',
        },
      },
      {
        say: 'You will meet other people on the team. They overlap with the PT, but each has a different focus.',
        board: {
          title: 'The rehab team',
          lines: [
            'PT: examines, makes the plan, treats',
            'PTA (assistant): carries out the plan, supervised by a PT',
            'Occupational therapist: daily tasks like dressing, cooking',
            'Athletic trainer: care for teams, on the sidelines',
          ],
        },
      },
      { say: 'A PTA, a physical therapist assistant, usually has a two-year associate degree. Priya, our aide, is learning the work from the floor up.' },
      { say: "Can you see a PT without a doctor's referral? Every U.S. state allows some form of this, called direct access, but limits differ. Check yours." },
      {
        say: "Now let's use what you know. A good goal says what the patient will DO, how well, and by when. The board has an example and a test.",
        board: {
          title: 'A good goal',
          lines: [
            'Function: what will he do?',
            'Measurable: how far, how many, how long?',
            'Time-limited: by when?',
            'Example: "Climb 4 porch steps with a rail in 6 weeks."',
          ],
        },
      },
      {
        lab: {
          title: 'A first visit, as a case',
          at: 0,
          intro: "Come to the demonstration table. I have a chart on it. We'll work one first visit, from the history to the plan.",
          steps: [
            {
              do: 'Read the history',
              see: 'A 68-year-old man, six weeks after a right knee replacement. He says the knee is stiff and "the stairs are the worst". He lives in a house with four porch steps.',
            },
            {
              do: 'Ask what he wants to do',
              see: 'He thinks, then says: "I want to walk to the mailbox and get up my own porch steps. I do not want my daughter helping me."',
            },
            {
              do: 'Check his knee and his walking',
              see: 'His knee bends to 95 degrees. He climbs one step with the rail, slowly, and uses the rail to pull himself up. He walks with a limp, favoring the right.',
            },
            {
              do: 'Choose the best goal',
              ask: 'Which goal best fits what he told you?',
              replies: [
                'Improve his knee',
                'Climb the four porch steps with a rail by himself in 6 weeks',
                'Do his exercises',
              ],
              right: 1,
              why: 'It is about what he wants to do, it can be counted (four steps, by himself), and it has a date. "Improve his knee" and "do his exercises" are neither measurable nor tied to his life.',
            },
            {
              do: 'Pick the first things to treat',
              see: 'Bending and straightening the knee, strengthening the thigh, and practicing steps. Each choice points straight at the goal.',
            },
          ],
          record: 'In your own words: why is "climb four porch steps" a better goal than "improve his knee"?',
          after: 'That is the whole method: examine, decide what matters, aim every exercise at it. We will build on this every lesson.',
        },
      },
      {
        check: {
          ask: 'A runner wants to "get back to the 5K in the fall." Which version is the strongest goal?',
          replies: [
            'Run a 5K',
            'Be pain-free',
            'Run 3 miles without stopping or pain in 8 weeks',
            'Strengthen the legs',
          ],
          right: 2,
          why: 'Distance, no stopping, no pain and a time limit: you can tell if it was reached. The others leave the PT and the runner guessing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a physical therapist different from someone who just hands out exercises?',
          look: ['examine', 'goal', 'measure', 'plan', 'function'],
          model: 'A PT examines the patient, measures the problem, works out what it means, sets a goal about what the person wants to do, and picks treatment that points at it, then rechecks.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the road to becoming one. If this room made you curious, you will want to know what it takes.' },
    ],
    recap: [
      'PTs help people move better and hurt less so they can do what matters to them.',
      'Care follows steps: examine, evaluate, diagnose the movement problem, give a prognosis, plan and treat, then recheck.',
      'PTs work with PTAs, occupational therapists and athletic trainers. Each has a different focus.',
      'A good goal is functional, measurable and time-limited.',
    ],
    words: [
      { term: 'physical therapist (PT)', means: 'a licensed professional who examines movement problems and treats them with exercise, hands-on care and teaching' },
      { term: 'physical therapist assistant (PTA)', means: 'a licensed helper who carries out the plan of care under a PT’s supervision' },
      { term: 'examination', means: 'the first step of care: history, tests and measurements' },
      { term: 'prognosis', means: 'the PT’s prediction of how much a patient will improve and how long it will take' },
      { term: 'plan of care', means: 'the written goals and the treatment chosen to reach them' },
      { term: 'direct access', means: 'seeing a PT without a physician’s referral, allowed in some form in every U.S. state, with limits that differ' },
    ],
    homework: {
      deed: 'Find out how your state handles direct access to PT',
      how: 'Search for your state’s physical therapy practice act or licensing board. Write down in two or three sentences whether you can see a PT without a referral and what the limits are. Then read one local clinic’s website and list three kinds of patients they treat.',
      link: 'https://www.apta.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pt101-2',
    title: 'The road to a DPT',
    minutes: 12,
    goals: [
      'List the stages from a bachelor’s degree to a license',
      'Explain what observation hours and accreditation are for',
      'Plan the weeks it takes to reach an observation-hour goal',
    ],
    steps: [
      {
        say: 'Priya, our aide, plans to apply to PT school. This lesson is the map she is using. Programs differ, so treat this as the typical route.',
        board: {
          title: 'The road to a DPT',
          lines: ['Doctor of Physical Therapy', 'What it takes, stage by stage', 'And how to plan the first stage'],
        },
      },
      {
        say: 'To practice in the U.S. you need a license, and to get one you earn a Doctor of Physical Therapy, a DPT. Here are the stages.',
        board: {
          title: 'The road, in order',
          lines: [
            '1. Bachelor’s degree, with the prerequisite courses',
            '2. Observation hours in PT settings',
            '3. Apply to DPT programs',
            '4. DPT: about three years, classes then clinical work',
            '5. National exam, state license; then practice',
          ],
        },
      },
      { say: 'Your bachelor’s can be in almost anything. What matters is that you finish the courses the programs require, called prerequisites.' },
      {
        say: 'Prerequisites usually look like this. Every program sets its own list, so read each school’s page before you plan your classes.',
        board: {
          title: 'Typical prerequisites',
          lines: [
            'Biology, with labs',
            'Anatomy and physiology',
            'Chemistry and physics, with labs',
            'Psychology and statistics',
            'Check each program: lists and grades required differ',
          ],
        },
      },
      { say: 'Next, observation hours. Programs want proof you spent time watching real PTs work. The number varies, from a few dozen hours to over a hundred.' },
      { say: 'They are not a hoop. They protect you. Soon you know if you like the work, the pace and the patients, before you borrow for a degree.' },
      {
        check: {
          ask: 'Dara has a bachelor’s degree in Spanish and loves helping people. Can she apply to a DPT program?',
          replies: [
            'No. Only biology majors may apply',
            'Yes, once she finishes the prerequisite courses and meets the program’s other requirements',
            'No. She needs a master’s degree first',
          ],
          right: 1,
          why: 'Programs care about the prerequisites and the rest of the application, not the name of the major. Many students change their plans late and add the missing courses.',
        },
      },
      {
        say: 'Most programs take applications through one shared service, PTCAS. You send transcripts, essays and references once, to every school you choose.',
        board: {
          title: 'The application',
          lines: [
            'Applied through PTCAS, one application to many programs',
            'Transcripts, essays, references (often one from a PT)',
            'Some programs still ask for the GRE, many do not',
            'Deadlines and rules differ: read each program’s page',
          ],
        },
      },
      {
        say: 'Inside the program: lectures and labs, then full-time clinical education, long placements in real settings supervised by licensed PTs.',
        board: {
          title: 'The DPT itself',
          lines: [
            'About three years',
            'Anatomy, movement science, examination skills, treatment',
            'Clinical education: full-time placements, about 30+ weeks',
            'Must be an accredited program (CAPTE)',
          ],
        },
      },
      { say: 'Accreditation matters. CAPTE accredits PT programs. In the U.S., you generally must graduate from an accredited program to take the licensing exam.' },
      {
        check: {
          ask: 'You are comparing two DPT programs. One is not accredited by CAPTE. What is the risk?',
          replies: [
            'It costs more',
            'It teaches fewer hours',
            'You might not be allowed to sit for the licensing exam',
            'You could not use a goniometer',
          ],
          right: 2,
          why: 'Licensure in most states requires graduating from an accredited program. A program without accreditation can leave you with a degree you cannot use to practice.',
        },
      },
      { say: 'After graduation you take the national exam, the NPTE, and meet your state’s rules. Some states add a law exam. Then you are licensed.' },
      { say: 'Learning continues. States require continuing education, and many PTs do a residency or earn board certification in a specialty.' },
      {
        solve: {
          title: 'Planning your observation hours',
          prompt: 'The programs you like want 100 observation hours. You already have 28. A clinic lets you come 6 hours a week. How many full weeks until you reach 100?',
          answer: 12,
          unit: 'weeks',
          hints: [
            'First find how many hours you still need: 100 minus 28.',
            'You need 72 more hours. Divide by 6 hours a week.',
          ],
          solution: '100 − 28 = 72 hours still needed. 72 ÷ 6 = 12 weeks. Add a few weeks as a buffer for holidays and sick days.',
          after: 'Plans like this are how people get into the programs they want: small steady hours, started early.',
        },
      },
      {
        code: {
          title: 'Your own road',
          kind: 'write',
          prompt: 'Write three to six sentences about where you are on the road to PT school, or to some health career, and what your next two steps are. Mention courses and hours.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Mentions courses or classes', uses: 'course|class|prerequisite|degree' },
            { name: 'Mentions hours or observing', uses: 'hours|observ|shadow|volunteer' },
          ],
          hints: [
            'Start with where you are now: your year, your major, any hours you have.',
            'End with two steps you can do this semester.',
          ],
          solution: 'I am a sophomore studying biology and I have not shadowed anyone yet. This semester I will finish anatomy and physiology, one of the prerequisite courses. I will also ask a local clinic for six hours of observation a week. Next year I will add chemistry and start keeping a log of my hours.',
          review: 'Look for a realistic, specific plan with the next steps tied to the stages we named, not just a wish.',
          after: 'A plan on paper beats a plan in your head. Keep it, and update it each term.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the five stages from a bachelor’s degree to practicing as a PT.',
          example: 'Bachelor’s and prerequisites, observation hours, apply, the DPT, then the exam and license.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we get practical. You will learn to watch a person move and see what a therapist sees.' },
    ],
    recap: [
      'The usual route: bachelor’s degree with prerequisites, observation hours, application, a DPT of about three years, then the exam and a state license.',
      'Prerequisites and hour requirements differ by program, so read each one.',
      'Observation hours show you the work before you commit.',
      'Graduate from an accredited (CAPTE) program to be eligible for the licensing exam in most states.',
    ],
    words: [
      { term: 'DPT', means: 'Doctor of Physical Therapy, the degree needed to become a PT in the U.S.' },
      { term: 'prerequisite', means: 'a course a program requires before you can apply or enter' },
      { term: 'observation hours', means: 'time spent watching real PTs at work, often required to apply' },
      { term: 'PTCAS', means: 'the shared application service many PT programs use' },
      { term: 'CAPTE', means: 'the body that accredits PT programs in the U.S.' },
      { term: 'NPTE', means: 'the national licensing exam for PTs' },
      { term: 'clinical education', means: 'full-time supervised placements in real treatment settings during the DPT' },
    ],
    homework: {
      deed: 'Book your first observation visit or list three programs',
      how: 'Either email or call one PT clinic or hospital rehab department and ask if you can observe for a few hours. Or visit the websites of three DPT programs and write down each one’s prerequisite courses, observation-hour requirement and whether it asks for the GRE.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pt101-3',
    title: 'Observing movement and posture',
    minutes: 13,
    goals: [
      'Use the anatomical terms and the three planes of movement',
      'Look at standing posture the way a therapist does',
      'Describe the gait cycle and work out walking speed',
    ],
    steps: [
      {
        say: 'Therapists watch before they touch. Much of the examination is simply looking, and looking well takes practice. First, a shared language.',
        board: {
          title: 'Observing movement and posture',
          lines: ['The words of movement', 'Posture from the side', 'The gait cycle and walking speed'],
        },
      },
      { say: 'Why words first? Because a record that says "knee bent a bit, sort of weak" helps no one. Exact terms let any therapist read your findings.' },
      {
        say: 'All directions start from one pose, the anatomical position: standing, facing forward, arms at your sides, palms forward.',
        board: {
          title: 'The words of movement',
          lines: [
            'Flexion: bending, the angle gets smaller',
            'Extension: straightening, the angle gets larger',
            'Abduction: away from the midline of the body',
            'Adduction: toward the midline',
            'Rotation: turning around a long axis',
          ],
        },
      },
      {
        say: 'Movements happen in planes, like slicing a body three ways. "Sagittal" sounds hard, but it only names the slice that divides left from right.',
        board: {
          title: 'The three planes',
          lines: [
            'Sagittal: splits left from right. Flexion, extension',
            'Frontal: splits front from back. Abduction, adduction',
            'Transverse: splits top from bottom. Rotation',
          ],
        },
      },
      {
        check: {
          ask: 'You lift your arm straight out to the side, like a bird. What movement is this, and in which plane?',
          replies: [
            'Flexion in the sagittal plane',
            'Abduction in the frontal plane',
            'Rotation in the transverse plane',
          ],
          right: 1,
          why: 'Moving away from the midline is abduction, and it happens in the frontal plane. Lifting the arm straight forward would be flexion in the sagittal plane.',
        },
      },
      {
        say: 'Now posture. From the side, an imaginary plumb line, a string with a weight, hangs down. In good alignment it passes through several landmarks.',
        board: {
          title: 'Plumb line, side view',
          lines: [
            'Through the earlobe',
            'Through the tip of the shoulder',
            'Through the hip, near the bony bump on the side',
            'A little in front of the knee',
            'A little in front of the ankle bone',
          ],
        },
      },
      { say: 'Common departures: head forward of the shoulders, shoulders rounded, back swayed. All are common in people with no problem at all.' },
      { say: 'Be careful: there is no single perfect posture, and it is not neatly tied to pain. Look for what is new, uneven, or changes with pain.' },
      { say: 'From front or back, look for level: ears, shoulders, hips, kneecaps. Compare left to right. The patient’s other side is your best reference.' },
      {
        say: 'Walking is the movement you will watch most. One full gait cycle runs from a foot touching down to that same foot touching down again.',
        board: {
          title: 'The gait cycle',
          lines: [
            'Stance: foot on the ground, about 60% of the cycle',
            'Swing: foot in the air, about 40%',
            'Heel touches first, then the foot rolls forward',
            'Step: one foot to the other. Stride: two steps, one cycle',
          ],
        },
      },
      {
        lab: {
          title: 'Watching Walt walk',
          at: 1,
          intro: 'Come to the parallel bars. Walt, six weeks past a right knee replacement, will walk them. Watch quietly, one thing at a time.',
          steps: [
            {
              do: 'Watch from the side',
              see: 'Walt walks with a gait belt on. His heel touches first and his foot rolls forward, but his right knee stays stiff and bends very little as the leg swings through.',
            },
            {
              do: 'Compare time on each leg',
              ask: 'He spends less time standing on one leg. Which?',
              replies: ['The right (surgical) leg', 'The left (other) leg'],
              right: 0,
              why: 'A leg that hurts does not want to carry weight for long, so he steps quickly off it. A shortened stance on the painful side is called an antalgic gait ("against pain").',
            },
            {
              do: 'Watch from the front',
              see: 'His arms stay tight on the bars. His shoulders are about level. When he stands on the right leg, his trunk tips slightly toward it.',
            },
            {
              do: 'Time ten meters with the stopwatch',
              see: 'Walt steps out of the bars with Priya guarding him at the belt. She has marked ten meters on the floor. He covers it in 12.5 seconds.',
            },
            {
              do: 'Work out his walking speed',
              ask: 'Speed is distance divided by time. How fast did Walt walk?',
              replies: ['0.8 meters per second', '1.25 meters per second', '8 meters per second'],
              right: 0,
              why: '10 meters ÷ 12.5 seconds = 0.8 m/s. Healthy adults often walk about 1.2 to 1.4 m/s. Under about 0.8 suggests limits in walking in the community.',
            },
          ],
          record: 'In your own words: what three things did you notice about Walt’s walking, and what might each mean?',
          after: 'Slow, careful watching is a skill. A therapist who sees a stiff knee in swing knows exactly what to train.',
        },
      },
      {
        say: 'Speed is the simplest number you can get: a stopwatch and a marked floor. It changes as people heal. Cadence, steps per minute, helps too.',
        board: {
          title: 'Numbers from a walk',
          lines: [
            'Speed = distance ÷ time',
            'Cadence = steps per minute (adults often about 100–120)',
            'Step length = speed × 60 ÷ cadence',
            'Same path, same instructions, each time',
          ],
        },
      },
      {
        solve: {
          title: 'How long is her step?',
          prompt: 'A woman walks at 1.2 meters per second with a cadence of 100 steps per minute. What is her average step length, in meters?',
          answer: 0.72,
          tolerance: 0.01,
          unit: 'meters',
          hints: [
            'Change her speed to meters per MINUTE: 1.2 × 60.',
            'She covers 72 meters in a minute, in 100 steps. Divide 72 by 100.',
          ],
          solution: '1.2 m/s × 60 s = 72 m per minute. 72 m ÷ 100 steps = 0.72 m per step. Shorter steps after surgery would lower this number.',
          after: 'Now you can turn a stopwatch and a step count into a real finding.',
        },
      },
      { say: 'Notice what you did there. You never touched Walt. You looked, compared sides, and measured. Findings like these shape what the PT will treat.' },
      { say: 'One more tip: watch from both sides and from the front and back, and ask the patient to walk at a comfortable pace first, then a bit faster.' },
      {
        check: {
          ask: 'A patient rushes off her sore left leg and lingers on her right. In which phase of the left leg is she cutting time short?',
          replies: ['Swing, because the leg is in the air', 'Stance, because that is when it carries weight', 'Both phases the same amount'],
          right: 1,
          why: 'Stance is when the leg bears her weight, so pain there makes her shorten it. This pattern is the antalgic gait you just watched.',
        },
      },
      {
        note: {
          prompt: 'Pick a person you can watch walk, safely and respectfully: a friend, or yourself on video. Write what you see from the side.',
          example: 'Heel strikes first, arms swing, trunk upright, steps look even.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we learn to keep a patient safe while we move them. It matters as much as everything else we have covered.' },
    ],
    recap: [
      'Flexion bends, extension straightens, abduction moves away from the midline, adduction toward it, rotation turns.',
      'Sagittal, frontal and transverse planes: the three ways to slice the body for movement.',
      'Posture has no single perfect form. Look for what is uneven, new or painful, and compare sides.',
      'Gait: about 60% stance and 40% swing. Speed is distance ÷ time, and 0.8 m/s is a useful marker.',
    ],
    words: [
      { term: 'anatomical position', means: 'standing facing forward, arms at the sides, palms forward; the reference for all directions' },
      { term: 'flexion', means: 'bending a joint so the angle gets smaller' },
      { term: 'extension', means: 'straightening a joint so the angle gets larger' },
      { term: 'abduction', means: 'movement away from the midline of the body' },
      { term: 'gait cycle', means: 'one full step sequence, from a foot touching down to that same foot touching down again' },
      { term: 'stance phase', means: 'the part of walking when the foot is on the ground, about 60% of the cycle' },
      { term: 'antalgic gait', means: 'a limp that shortens the time spent on the painful leg' },
    ],
    homework: {
      deed: 'Time a 10-meter walk and name three movements',
      how: 'Mark ten meters with tape. Ask a willing friend or family member to walk it at a comfortable pace while you time it with a phone. Divide 10 by the seconds to get their speed. Then watch a short video of someone walking and name three movements using today’s words.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pt101-4',
    title: 'Safe handling and patient communication',
    minutes: 13,
    goals: [
      'Use good body mechanics and a gait belt',
      'Prepare for and talk a patient through a sit-to-stand transfer',
      'Explain an exercise in plain words and notice when to stop',
    ],
    steps: [
      {
        say: 'Rule one of therapy: nobody gets hurt, the patient or you. Today is moving people safely and talking so they trust you.',
        board: {
          title: 'Safe handling and communication',
          lines: ['Body mechanics and the gait belt', 'A sit-to-stand, set up safely', 'Plain words, pain, and stop signs'],
        },
      },
      {
        say: 'Rehab work is physical, and therapists get back injuries. The fix is how you stand and lift, every time. It is a habit, not a trick.',
        board: {
          title: 'Body mechanics',
          lines: [
            'Wide base: feet about shoulder width apart',
            'Keep the load close to your body',
            'Bend your knees and hips, keep your back straight',
            'Do not twist: turn your feet',
            'Lead with your legs, and ask for help early',
          ],
        },
      },
      {
        say: 'To steady a patient, you use a gait belt. It goes around the waist, over clothing, and gives you a safe handhold. You never haul on an arm.',
        board: {
          title: 'The gait belt',
          lines: [
            'Over clothes, around the waist',
            'Snug, with room for your fingers beneath it',
            'Hold it from the side and slightly behind',
            'Stand on the weaker side',
            'Check for precautions, like a recent abdominal surgery',
          ],
        },
      },
      { say: 'Before you move anyone, prepare. Much of the danger is in the setup: a rolling chair, a slippery floor, the wrong shoes. Fix those first.' },
      {
        say: 'Here is a standing transfer, from bed or chair, with the setup before the lift.',
        board: {
          title: 'Sit to stand, setup first',
          lines: [
            'Lock the wheelchair brakes, move the footrests aside',
            'Put on non-slip shoes and the gait belt',
            'Patient scoots forward, feet back under the knees',
            'Chair set at an angle, on the stronger side',
            'Plan out loud: "On three, we stand."',
          ],
        },
      },
      {
        check: {
          ask: 'A patient in a wheelchair is about to stand beside the treatment table. What is the FIRST thing to do?',
          replies: [
            'Count to three',
            'Lock the brakes and swing the footrests out of the way',
            'Pull up on his arm',
          ],
          right: 1,
          why: 'A rolling chair or footrests in the way are what trip people. The setup comes first, and only then the count and the stand.',
        },
      },
      {
        say: 'Sometimes a patient starts to fall anyway. Your job is not to catch the full weight, which is how backs and patients get hurt.',
        board: {
          title: 'If a patient begins to fall',
          lines: [
            'Stay close, keep your back straight',
            'Hold the gait belt, slow the fall',
            'Guide toward the nearest chair, bed or floor',
            'Protect the head',
            'Call for help. Do not stand them up until checked.',
          ],
        },
      },
      {
        say: 'Now talk. Patients are scared, in pain or ashamed of what they cannot do. How you speak decides whether they trust you.',
        board: {
          title: 'Talking with a patient',
          lines: [
            'Introduce yourself and say what you will do',
            'Ask permission before you touch',
            'Plain words, short sentences',
            'Ask them to say it back (teach-back)',
            'Watch their face as well as listen',
          ],
        },
      },
      { say: 'Plain words matter. "Flex your knee" is fine between therapists. To a patient, say "bend your knee". Then ask: "Can you show me what I asked?"' },
      { say: 'Pain is information. Ask where it is, what it is like, and how bad from zero to ten, ten the worst imaginable. Compare it next time.' },
      { say: 'Also respect the patient’s privacy. Close the curtain, cover what does not need to show, and talk about patients only with the people caring for them.' },
      { say: 'Know your stop signs. Dizziness, chest pain, trouble breathing, a pale sweaty face, or sudden severe pain: stop, sit the patient down, and get help.' },
      {
        check: {
          ask: 'You explain an exercise. The patient nods, but she looks puzzled. What is the best next step?',
          replies: [
            'Move on, since a nod means yes',
            'Ask her to show you or tell it back in her own words',
            'Repeat the same words louder',
          ],
          right: 1,
          why: 'A nod often means "I do not want to seem confused". Having her show or tell it back lets you find and fix the gap right now.',
        },
      },
      {
        lab: {
          title: 'A sit-to-stand with Priya',
          at: 2,
          intro: 'Come to the treatment table. Priya will be the patient and I will be the therapist. You tell me each safe choice as we go.',
          steps: [
            {
              do: 'Greet her and ask permission',
              see: 'Priya sits on the edge of the table. "Hello, I\'m going to help you stand, using this belt around your waist. Is that all right?" She nods.',
            },
            {
              do: 'Put on the gait belt',
              ask: 'Where does it go, and how tight?',
              replies: [
                'Over her clothes at the waist, snug, with room for your fingers',
                'Around her chest, as tight as it goes',
                'Loose, around her hips',
              ],
              right: 0,
              why: 'At the waist and over clothes, it gives a firm handhold. Too tight hurts and restricts breathing, too loose slips.',
            },
            {
              do: 'Set her feet and her position',
              see: 'You help her scoot to the edge, feet flat and a little behind her knees. The wheelchair waits at an angle beside the table, brakes locked. She leans her nose over her toes.',
            },
            {
              do: 'Count and stand',
              ask: 'What do you say, and where do your hands go?',
              replies: [
                '"Ready? One, two, three, stand." Hands on the belt at her sides',
                'Say nothing and pull her up by the arms',
                '"Stand!" while holding the back of her shirt',
              ],
              right: 0,
              why: 'Telling her the count makes the move a team effort. Hands on the belt let you steady her without pulling on her shoulders.',
            },
            {
              do: 'Pause once she is up',
              see: 'Priya stands a moment. You ask "Dizzy? Pain?" before letting her walk. She says no, and the move is done.',
            },
          ],
          record: 'In your own words: what are the first three things you check or set up before a transfer?',
          after: 'Telling the patient what you are doing, asking permission, and preparing the space: that sequence is how a therapist stays safe and earns trust.',
        },
      },
      {
        code: {
          title: 'Say it in plain words',
          kind: 'write',
          prompt: 'A therapist wrote: "Perform ten repetitions of bilateral ankle dorsiflexion." Rewrite it for a patient in plain words, in two or three sentences.',
          starter: 'Perform ten repetitions of bilateral ankle dorsiflexion.',
          tests: [
            { name: 'Between 10 and 60 words', words: [10, 60] },
            { name: 'Two to three sentences', sentences: [2, 3] },
            { name: 'Says "ten" or 10', uses: '\\b(ten|10)\\b', flags: 'i' },
            { name: 'Mentions the ankle or foot', uses: 'ankle|foot|feet|toes' },
            { name: 'Avoids the jargon', lacks: 'dorsiflexion|bilateral|repetition', flags: 'i' },
          ],
          hints: [
            'Say which direction the foot moves. Dorsiflexion means pulling the toes up toward your shin.',
            'Bilateral means both. Repetitions means how many times.',
          ],
          solution: 'Sit with both feet flat on the floor. Pull your toes up toward your shin, then lower them. Do this ten times.',
          review: 'Look for plain words and a clear picture of the movement, with the count. A patient should be able to follow it with no explanation.',
          after: 'If a patient can do it from your words alone, the instruction worked.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we ask a patient to show or tell it back instead of just asking, "Do you understand?"',
          example: 'Because people say yes to be polite. Showing it proves they can do it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is PT 101: what we do, how you become one, how to see movement, and how to handle a person safely. Next, PT 201: prescribing exercise.' },
    ],
    recap: [
      'Protect yourself: wide base, load close, knees bent, no twisting.',
      'Use a gait belt snug at the waist over clothing, and set up the space before every transfer.',
      'If a patient falls, slow the fall and protect the head. Do not try to hold the full weight.',
      'Use plain words, ask permission, use teach-back, and stop for dizziness, chest pain, trouble breathing or severe pain.',
    ],
    words: [
      { term: 'body mechanics', means: 'how you position and move your body to lift and handle safely' },
      { term: 'gait belt', means: 'a belt worn around a patient’s waist that gives the therapist a safe grip' },
      { term: 'transfer', means: 'moving a patient from one surface to another, such as bed to chair' },
      { term: 'teach-back', means: 'asking a patient to repeat or show an instruction to check they understood' },
      { term: 'pain scale', means: 'a 0 to 10 rating the patient gives, with 0 no pain and 10 the worst imaginable' },
      { term: 'precaution', means: 'a limit the therapist must respect, such as a recent surgery' },
    ],
    homework: {
      deed: 'Practice a safe lift and teach-back with a friend',
      how: 'Pick a heavy box or backpack. Practice the lift with a wide base, the load close and your back straight. Then teach a friend or family member one simple movement, such as a calf stretch, using plain words, and ask them to show it back to you.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pt101-5',
    title: 'Measuring joint motion with a goniometer',
    minutes: 12,
    goals: [
      'Place a goniometer on a knee and read the angle',
      'Record motion the way a chart expects it',
      'Catch the common mistakes that make a reading wrong',
    ],
    steps: [
      {
        say: "Welcome back. In unit one you saw the goniometer on the shelf. Today you use it. Numbers are how a PT proves a patient is getting better.",
        board: {
          title: 'Measuring joint motion',
          lines: ['Place the tool on landmarks', 'Read and record the angle', 'Catch your own mistakes'],
        },
      },
      { say: 'Range of motion, or ROM, is how far a joint moves. A patient who says "it feels better" is one thing. "Bends 95, now 110 degrees" is another.' },
      {
        say: 'A goniometer has three parts: a center, a stationary arm and a moving arm. Where you put each one decides whether the reading means anything.',
        board: {
          title: 'The three parts',
          lines: [
            'Center (fulcrum): over the joint’s axis of motion',
            'Stationary arm: along the segment that stays still',
            'Moving arm: along the segment that moves',
            'Start position: usually straight, which is 0 degrees',
          ],
        },
      },
      {
        say: 'Here is the knee, with the patient on his back. You want to measure how far he can bend it. Landmarks are bumps you can feel through the skin.',
        board: {
          title: 'Knee bending: the landmarks',
          lines: [
            'Center: the bony bump on the outside of the knee',
            'Stationary arm: toward the bump at the top of the thigh bone',
            'Moving arm: toward the ankle bone on the outside',
            'Heel slides toward the buttock. Read at the end.',
          ],
        },
      },
      { say: "Active motion means he moves it himself. Passive means you move it for him. Write down which one you measured, because the two differ." },
      { say: "Passive motion is usually a little larger, because his muscles are not doing the work. A chart should never leave the reader guessing which it was." },
      {
        lab: {
          title: 'Measuring a knee',
          at: 0,
          intro: 'Come to the demonstration table. I have a model leg and a goniometer. You will place it step by step, the way you would on Walt.',
          steps: [
            {
              do: 'Find the landmarks on the model',
              see: 'You feel the outside knee bump, the top of the thigh bone and the outer ankle bone. All three are easy to find once you know to look.',
            },
            {
              do: 'Set the center and align the arms',
              see: 'The center sits over the knee bump. One arm lies along the thigh, the other along the shin. At rest the leg is straight and the needle reads 0.',
            },
            {
              do: 'Bend the leg and hold the stationary arm still',
              see: 'As the model knee bends, the moving arm follows the shin. The center stays put. If it slid, your reading would be wrong.',
            },
            {
              do: 'Read the scale at the end of the bend',
              ask: 'The arms stop at 110 on the scale where 0 is straight. What do you record?',
              replies: ['Knee flexion 70 degrees', 'Knee flexion 110 degrees', 'Knee extension 110 degrees'],
              right: 1,
              why: 'Bending a knee is flexion, and the reading from straight is 110 degrees. Write the motion, the number and whether it was active or passive.',
            },
          ],
          record: 'In your own words: what are the three landmarks for the knee, and why must the center not slide?',
          after: 'Good. A careful measurement is boring and exact, and that is exactly what a chart needs.',
        },
      },
      {
        say: 'A knee that cannot fully straighten is common after surgery. You do not write a negative number. You write that it lacks some degrees of extension.',
        board: {
          title: 'Recording motion',
          lines: [
            'Normal knee: about 0 straight, flexion about 135',
            'Lacks 5 degrees of extension: starts at 5, not 0',
            'Chart: "R knee AROM 5–95 degrees" (active)',
            'Arc of motion = the end number minus the start number',
          ],
        },
      },
      {
        check: {
          ask: 'A knee starts bending at 6 degrees because it will not fully straighten, and ends at 100. What is its arc of motion?',
          replies: ['106 degrees', '94 degrees', '100 degrees'],
          right: 1,
          why: 'The arc is 100 minus 6, so 94 degrees. Adding the 6 would count motion the knee does not have.',
        },
      },
      {
        say: 'Now the common errors. Most wrong readings come from five habits. Learn them and you will catch your own.',
        board: {
          title: 'Why readings go wrong',
          lines: [
            'The center slid or sat off the joint',
            'An arm lay on skin, not along the bone',
            'The patient leaned or rolled to cheat the motion',
            'A different position than last visit',
            'Reading the wrong printed scale on the tool',
          ],
        },
      },
      { say: 'Even careful therapists differ by a few degrees. So a change of three or four degrees may be noise. A change of ten is much more likely to be real.' },
      {
        check: {
          ask: 'Last week Walt bent 95 degrees. Today you read 97 with a different leg position. What do you conclude?',
          replies: [
            'He gained exactly 2 degrees',
            'It is likely within measuring error; repeat in the same position before you decide',
            'He got worse',
          ],
          right: 1,
          why: 'A small difference in a different position can be the measurement, not the knee. Repeat with the same setup so the comparison is fair.',
        },
      },
      {
        solve: {
          title: 'Weeks to a goal',
          prompt: 'Walt bends 95 degrees and gains about 5 degrees a week. His goal is 120 degrees. If the pace holds, how many weeks to reach it?',
          answer: 5,
          unit: 'weeks',
          hints: [
            'How many degrees does he still need? Subtract 95 from 120.',
            'He needs 25 degrees and gains 5 a week. Divide 25 by 5.',
          ],
          solution: '120 − 95 = 25 degrees to go. 25 ÷ 5 per week = 5 weeks. Real healing is uneven, so a PT rechecks instead of trusting the line.',
          after: 'That kind of arithmetic is part of a prognosis, as long as you recheck it.',
        },
      },
      { say: 'Notice what you did: you used one number to plan the next few weeks. That is what goniometer readings are for.' },
      { say: "Notice also what you did not do. You did not promise he WILL be there in five weeks. A prognosis is a prediction, and you recheck it at every visit." },
      {
        solve: {
          title: 'Work out the arc',
          prompt: 'Mia’s knee lacks 8 degrees of extension and bends to 102 degrees. What is her arc of motion, in degrees?',
          answer: 94,
          unit: 'degrees',
          hints: [
            'Her motion starts at 8, not 0.',
            'Subtract the start from the end: 102 − 8.',
          ],
          solution: 'The motion runs from 8 to 102 degrees. 102 − 8 = 94 degrees of arc.',
          after: 'Good. Now you can check a chart for sense.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of the five measuring mistakes would you most likely make, and what is one habit to prevent it?',
          example: 'I might let the center slide. I will keep my thumb on it and check it again at the end.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: timed tests that tell you how a person moves in daily life, not just one joint.' },
    ],
    recap: [
      'Put the goniometer’s center on the joint axis, the arms along the bones, and start from the usual 0 position.',
      'Record the motion, the number, the side, and whether it was active or passive. A knee that lacks extension starts above 0.',
      'Arc of motion is the end number minus the start number.',
      'Small differences may be measuring error. Use the same position and repeat before you decide.',
    ],
    words: [
      { term: 'range of motion (ROM)', means: 'how far a joint can move, measured in degrees' },
      { term: 'goniometer', means: 'a protractor-like tool for measuring joint angles' },
      { term: 'landmark', means: 'a bony bump you can feel that guides where to place a tool' },
      { term: 'active range of motion', means: 'the motion the patient makes by himself' },
      { term: 'passive range of motion', means: 'the motion the therapist produces while the patient relaxes' },
      { term: 'arc of motion', means: 'the end angle minus the start angle' },
    ],
    homework: {
      deed: 'Measure one joint twice and compare your two readings',
      how: '1. Use a free goniometer app or a printed protractor, plus a willing friend or family member with no injury. 2. Find the outside knee bump, thigh and ankle landmarks. 3. Measure how far they bend their knee lying down, twice, resetting in between. 4. Write both readings and the difference. Only measure; do not stretch or push anyone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pt101-6',
    title: 'Timed tests: walking speed and getting up',
    minutes: 12,
    goals: [
      'Run a 10-meter walk and a Timed Up and Go the same way each time',
      'Turn times into speeds and changes you can explain',
      'Tell a real change from a different test setup',
    ],
    steps: [
      {
        say: 'Last unit you timed Walt once. Today you test as a clinic does: the same way every time, so week one can be compared with week six.',
        board: {
          title: 'Timed tests',
          lines: ['10-meter walk', 'Timed Up and Go (TUG)', 'Same setup, fair comparison'],
        },
      },
      { say: "Why timed tests? They measure whole actions, like standing, walking and turning, and a stopwatch is cheap." },
      { say: "Patients like them too, because the tests look like daily life. Getting out of a chair and crossing a room is what they came to get back." },
      { say: "There are many standard tests, each with its own rules. Today you learn two of the most common, and the habit that makes any of them worth doing." },
      {
        say: 'First, the 10-meter walk test. Many clinics measure the middle ten meters of a longer path so the person has room to speed up and slow down.',
        board: {
          title: '10-meter walk test',
          lines: [
            'Mark a path: 2 m to start, 10 m timed, 2 m to finish',
            'Time from the first foot over the 2 m line to the 12 m line',
            'Comfortable speed, with the usual shoes and device',
            'Guard with a gait belt if there is a fall risk',
          ],
        },
      },
      {
        say: 'The second test is the Timed Up and Go. The person sits in a standard chair, stands on "go", walks three meters, turns, comes back and sits down.',
        board: {
          title: 'Timed Up and Go (TUG)',
          lines: [
            'Armchair, about 46 cm seat height',
            'Start the clock on "go". Stop when he sits back.',
            'Walk 3 meters, turn, return',
            'Usual shoes and walking aid, written in the chart',
            '12 seconds or more: a flag for fall risk',
          ],
        },
      },
      { say: 'That 12 seconds marker is used in the U.S. fall-prevention guidance from the CDC. It is a flag, not a verdict. Context always matters.' },
      {
        check: {
          ask: 'Walt used a cane in last week’s TUG. This week he walks it with no cane and gets a faster time. What is wrong with comparing?',
          replies: [
            'Nothing. Faster is faster',
            'The setup changed; the device must be noted and the two times are not a fair match',
            'The stopwatch should be reset',
          ],
          right: 1,
          why: 'A different walking aid is a different test. Record the device each time. A faster time with no cane may be real progress, but you must say so.',
        },
      },
      {
        lab: {
          title: 'The 10-meter walk, done right',
          at: 1,
          intro: 'Come to the parallel bars. Priya marked a path on the floor, and Walt will walk it with his cane. You run the test.',
          steps: [
            {
              do: 'Set the path and the belt',
              see: 'Two cones mark the start and finish with tape lines at 2, 12 and 14 meters. Priya buckles on the gait belt and takes her place at his side.',
            },
            {
              do: 'Give the same instruction',
              see: 'You say, "Walk at your usual comfortable speed on go, and keep walking until I say stop." You do not rush him or cheer.',
            },
            {
              do: 'Time between the 2 and 12 meter lines',
              see: 'Your watch starts as his first foot crosses the 2 meter line and stops as a foot crosses the 12 meter line. It reads 9.4 seconds.',
            },
            {
              do: 'Work out his speed',
              ask: 'The timed path is 10 meters and the clock reads 9.4 seconds. About what is his speed?',
              replies: ['0.94 m/s', '1.06 m/s', '9.4 m/s'],
              right: 1,
              why: '10 ÷ 9.4 = about 1.06 m/s. In unit one, at about six weeks, he walked at 0.8. If that setup matched this one, the gain is real.',
            },
          ],
          record: 'In your own words: which parts of the setup must stay the same from visit to visit?',
          after: 'Same path, same words, same shoes, same device. That is what makes a number worth keeping.',
        },
      },
      {
        solve: {
          title: 'A walk to a speed',
          prompt: 'A patient covers the timed 10 meters in 8 seconds. What is her walking speed, in meters per second?',
          answer: 1.25,
          tolerance: 0.01,
          unit: 'm/s',
          hints: [
            'Speed is distance divided by time.',
            'Divide 10 by 8.',
          ],
          solution: '10 meters ÷ 8 seconds = 1.25 meters per second.',
          after: 'Good. Healthy adults often walk about 1.2 to 1.4 m/s.',
        },
      },
      { say: "Now think about what a number means. A slow walk usually has a cause you can train: weak legs, pain, poor balance, fear." },
      { say: "The test does not say which one. It tells you that something needs a closer look, and the rest of the examination finds out what." },
      { say: "One more habit: write the result the moment you have it. A time you meant to chart later is a number you will misremember by the end of the day." },
      {
        solve: {
          title: 'Change in a TUG',
          prompt: 'Walt’s TUG was 16.0 seconds at week 6 and 12.8 seconds at week 10, same chair, same cane. How many seconds faster is he?',
          answer: 3.2,
          tolerance: 0.05,
          unit: 'seconds',
          hints: [
            'You want the difference between the two times.',
            'Subtract 12.8 from 16.0.',
          ],
          solution: '16.0 − 12.8 = 3.2 seconds faster. He is still just over the 12 second flag, so his program continues.',
          after: 'Good. A number plus the setup is a finding.',
        },
      },
      {
        check: {
          ask: 'A man’s TUG is 11.5 seconds, under the 12 second flag. What is the best reading?',
          replies: [
            'He cannot fall',
            'No flag from this test alone, but history, balance and the rest of the exam still count',
            'He should stop therapy',
          ],
          right: 1,
          why: 'One test is one clue. A good time does not clear a person who has fallen lately or has poor balance.',
        },
      },
      {
        say: 'Last, safety. A timed test is still a walk. Guard when needed, and stop if the person looks pale, gets dizzy or reports chest pain.',
        board: {
          title: 'Run it safely',
          lines: [
            'Clear the path and fix loose rugs',
            'Gait belt and a guard if a fall is possible',
            'Ask about dizziness and pain before and after',
            'Stop for chest pain, trouble breathing or faintness',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a timed test be done the same way every visit?',
          look: ['same', 'compare', 'device', 'change', 'real'],
          model: 'If shoes, device, path or instructions change, a different time may come from the setup and not from the patient. The same method makes a change real.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: gait problems. What do you do when the walk does not look right?' },
    ],
    recap: [
      'A 10-meter walk and a TUG are cheap, repeatable tests of how a person really moves.',
      'Speed is 10 meters divided by the seconds. A TUG of 12 seconds or more is a fall-risk flag, not a verdict.',
      'Record the shoes, the device and the instructions, and repeat them every visit.',
      'Run tests safely: gait belt, clear path, and stop for dizziness, chest pain or trouble breathing.',
    ],
    words: [
      { term: '10-meter walk test', means: 'timing a walk over 10 meters to get walking speed' },
      { term: 'Timed Up and Go (TUG)', means: 'a test of standing from a chair, walking 3 meters, turning and sitting again' },
      { term: 'walking aid', means: 'a cane, walker or other device used for walking' },
      { term: 'fall-risk flag', means: 'a result that suggests a person may fall and needs a closer look' },
      { term: 'standardized', means: 'done the same way every time so results can be compared' },
    ],
    homework: {
      deed: 'Run and log a TUG on a friend, twice',
      how: '1. Set a sturdy chair and tape a line 3 meters (about 10 feet) away. 2. Ask a healthy friend to stand on "go", walk to the line, turn, return and sit; time it with a phone. 3. Do it twice with the same shoes and chair. 4. Write the two times, the setup, and the difference. Check safe footing, and never test anyone with a fall risk.',
      link: 'https://www.cdc.gov/steadi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pt101-7',
    title: 'Reading gait patterns without guessing',
    minutes: 13,
    goals: [
      'Recognize four common gait patterns by what you can see',
      'Describe what you see without naming a cause',
      'Write an observation another therapist can use',
    ],
    steps: [
      {
        say: 'Unit one taught you the gait cycle. Now the hard part: walks that look wrong. The beginner’s mistake is naming a cause. The skill is describing.',
        board: {
          title: 'Gait patterns',
          lines: ['Four patterns to recognize', 'Describe, do not diagnose', 'Write what you saw'],
        },
      },
      { say: 'A rule I want you to keep: say what you SEE. "His right foot drags and he lifts that knee high" is a finding. "He has nerve damage" is a guess.' },
      {
        say: 'Here are four patterns you will meet. Each has a look, and each has a few possible causes that the examination must sort out.',
        board: {
          title: 'Four gait patterns',
          lines: [
            'Antalgic: short time on the sore leg',
            'Steppage: foot hangs, knee lifts high to clear the floor',
            'Circumduction: stiff leg swings out in an arc',
            'Trendelenburg: pelvis drops on the swinging side',
          ],
        },
      },
      { say: 'Antalgic you have seen: Walt stepping off his sore leg fast. The pain explains it, but a PT still measures it.' },
      {
        say: 'Steppage gait happens when the front of the foot cannot lift, called foot drop. The toes would catch the floor, so the person lifts the knee high.',
        board: {
          title: 'What you can see',
          lines: [
            'Steppage: toes point down in swing, high knee',
            'Circumduction: the leg swings wide, hip hiked up',
            'Trendelenburg: pelvis dips on the side with the lifted foot',
            'Possible causes differ: the exam decides',
          ],
        },
      },
      {
        check: {
          ask: 'A man’s left foot hangs down as he swings it, so he lifts his knee high to avoid catching his toes. Which pattern is this?',
          replies: ['Steppage', 'Antalgic', 'Trendelenburg'],
          right: 0,
          why: 'A hanging foot with a high knee is steppage. The reason for the foot drop is for the examination to find.',
        },
      },
      {
        lab: {
          title: 'Watch three walks',
          at: 1,
          intro: 'Come to the parallel bars. Three volunteers will walk the bars in turn. Say only what you see, not why.',
          steps: [
            {
              do: 'Watch the first walker from the side',
              see: 'Her right foot points down in swing. She lifts the right knee higher than the left and slaps the foot down.',
            },
            {
              do: 'Name the pattern',
              ask: 'Which pattern best fits the first walker?',
              replies: ['Antalgic', 'Steppage', 'Circumduction'],
              right: 1,
              why: 'The foot hangs and the knee lifts high, which is steppage. Her cause could be several things, so you describe and refer on.',
            },
            {
              do: 'Watch the second walker from behind',
              see: 'When he stands on the left leg, the right side of his pelvis drops. He leans his trunk a little toward the left to level himself.',
            },
            {
              do: 'Name the second walker’s finding',
              ask: 'What is the plainest way to chart the second walker?',
              replies: [
                'Weak hip nerve',
                'Pelvis drops on the right in left stance, trunk leans left',
                'Bad hips',
              ],
              right: 1,
              why: 'It says what you saw, in which phase and on which side. The first and third entries are guesses a chart should not contain.',
            },
            {
              do: 'Watch the third walker from the front',
              see: 'His stiff right leg swings outward in an arc and his hip hikes up to help it clear the floor. He moves slowly.',
            },
          ],
          record: 'In your own words: how would you describe the third walker without naming a cause?',
          after: 'Descriptions that name the side, the phase and the movement help the next therapist more than a guess.',
        },
      },
      {
        say: 'Trendelenburg sign: when one foot is lifted, the hip muscles on the standing side must hold the pelvis level. If they are weak, the lifted side drops.',
        board: {
          title: 'Trendelenburg, in one picture',
          lines: [
            'Standing on the left leg',
            'Left hip muscles hold the pelvis level',
            'If weak, the right (lifted) side of the pelvis drops',
            'The drop shows weakness on the standing side',
          ],
        },
      },
      {
        check: {
          ask: 'When a patient stands on her right leg, the left side of her pelvis drops. Which side’s hip muscles are weak?',
          replies: ['Left, the lifted side', 'Right, the standing side', 'Neither; this is normal'],
          right: 1,
          why: 'The standing side’s hip muscles must hold the pelvis level, so the drop on the lifted side points to weakness on the standing side.',
        },
      },
      { say: "Good. A PT then tests that hip with strength and balance tasks and decides whether to treat or refer. The sign alone is a clue, not a diagnosis." },
      { say: "That is the pattern for all four. See it, describe it, measure it, then decide what to do. Skip a step and you chart a guess." },
      {
        code: {
          title: 'Write what you see',
          kind: 'write',
          prompt: 'A volunteer limps. Write two to four sentences that describe the walk objectively: what you see, which side, which phase. Do not guess at the cause.',
          starter: 'He probably hurt his knee and has a bad limp.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names a side', uses: '\\b(left|right)\\b', flags: 'i' },
            { name: 'Names a phase or body part', uses: 'stance|swing|knee|hip|foot|ankle|pelvis|trunk', flags: 'i' },
            { name: 'No guessing at causes', lacks: 'probably|must have|hurt|injur|bad|diagnos', flags: 'i' },
          ],
          hints: [
            'Say which leg and which phase of the step. Stance is on the ground, swing is in the air.',
            'Describe what moves: a foot that drags, a pelvis that drops, a short step.',
          ],
          solution: 'On the left leg, he spends less time in stance than on the right. His left step is shorter than his right. He keeps his left knee fairly straight in swing and leans his trunk slightly to the left.',
          review: 'Look for what is seen, with a side and a phase, and no claim about the cause. Another therapist should be able to picture the walk.',
          after: 'That is a note a colleague can read and act on.',
        },
      },
      { say: "A habit that helps: film a short walk, with permission, and look twice. Once for the whole picture, once for a single joint." },
      { say: "Film only with the person’s clear consent, and never post a video online. Clinics have their own rules for video, so ask before you film." },
      { say: "Slow motion helps too. A foot that seems to drag at full speed often shows its toes catching only when you slow the video down." },
      {
        note: {
          prompt: 'In your own words: why is it better to describe what you see than to name a cause in an observation?',
          example: 'A cause may be wrong, and it could mislead the next therapist. A clear description is true no matter what the cause is.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: more demanding handling. Patients with surgery, dizziness or fear need more of you.' },
    ],
    recap: [
      'Four patterns to recognize: antalgic, steppage, circumduction and Trendelenburg.',
      'Describe what you see, with the side and the phase of the step. Do not name a cause in an observation.',
      'In a Trendelenburg sign the pelvis drops on the lifted side, pointing to weakness on the standing side.',
      'A gait pattern is a clue. The examination decides whether to treat or to refer.',
    ],
    words: [
      { term: 'steppage gait', means: 'a walk in which the foot hangs down and the knee lifts high to clear the floor' },
      { term: 'foot drop', means: 'inability to lift the front of the foot, often seen with a hanging foot in swing' },
      { term: 'circumduction', means: 'swinging a stiff leg out in an arc while walking' },
      { term: 'Trendelenburg sign', means: 'the pelvis dropping on the lifted side because the standing hip muscles are weak' },
      { term: 'objective', means: 'describing what can be seen or measured, not what is guessed' },
    ],
    homework: {
      deed: 'Film a short walk and write an objective description',
      how: '1. Ask a friend or family member to walk 10 meters while you film from the side, then the back. Get their OK first. 2. Watch twice. 3. Write 3 to 4 sentences: which side, which phase, what moves. 4. Cross out any guess about a cause. Watch only; do not correct their walk or give advice about pain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pt101-8',
    title: 'Harder transfers and tricky moments',
    minutes: 13,
    goals: [
      'Adjust a transfer for surgery, dizziness or equipment',
      'Respond when a patient says no or says it hurts too much',
      'Know when to stop and get help',
    ],
    steps: [
      {
        say: 'You practiced a sit to stand with Priya. Real patients are rarely that easy. Today: surgery, dizziness, tubes, and the patient who says no.',
        board: {
          title: 'Harder moments',
          lines: ['Precautions after surgery', 'Dizziness on standing', 'The patient who says no'],
        },
      },
      { say: 'Always begin with the chart. Before you move anyone, read their precautions. A precaution is a limit set by a surgeon or physician.' },
      {
        say: 'After a hip replacement, surgeons often limit certain hip movements for a while. The limits differ by surgeon, so you follow the written orders.',
        board: {
          title: 'Read before you move',
          lines: [
            'Check the chart for precautions and weight-bearing limits',
            'Surgeons differ: follow the written orders for this patient',
            'Ask the patient what they were told',
            'If the order is unclear, ask before moving',
          ],
        },
      },
      {
        check: {
          ask: 'A patient’s chart says "no weight on the left leg." He wants to stand to use the bathroom. What do you do first?',
          replies: [
            'Let him put just a little weight on it',
            'Stop, confirm the order, and plan a transfer that keeps weight off the left leg with help',
            'Stand him quickly before he changes his mind',
          ],
          right: 1,
          why: 'A weight limit is an order, not a suggestion. Confirm it, then plan the move so the leg is protected, with the right equipment and enough help.',
        },
      },
      {
        say: 'Next, dizziness. Standing up can drop blood pressure for a moment, called orthostatic hypotension. It is common in older adults and after long rest.',
        board: {
          title: 'Dizziness on standing',
          lines: [
            'Raise the head of the bed, then sit at the edge first',
            'Wait a minute, then ask: dizzy, blurry, faint?',
            'Stand only if the answer is no',
            'If dizzy: sit back down and call for help',
          ],
        },
      },
      { say: "Equipment matters too. Oxygen tubing, an IV line, or a catheter bag can catch on a wheel. Check where every line goes before the patient moves." },
      { say: "If a line must be moved or disconnected, that is for the nurse. You never pull, clamp or disconnect anything attached to a patient." },
      { say: "And ask the patient to tell you what feels different. Tubes tug, shoes pinch, and a patient often notices a problem before you do." },
      {
        lab: {
          title: 'A transfer with a dizzy patient',
          at: 2,
          intro: 'Come to the treatment table. Priya plays a patient, 3 days after a hospital stay, who gets dizzy sitting up. Practice the pauses.',
          steps: [
            {
              do: 'Read the chart and set up the space',
              see: 'Her chart says dizziness with position changes. You lock the brakes, move the footrests, put on her shoes and the gait belt, and check that her tubing is clear.',
            },
            {
              do: 'Help her sit at the edge and wait',
              see: 'She sits with her feet flat on the floor. After a minute she says, "I feel a little woozy, and the room is tilting."',
            },
            {
              do: 'Decide what to do',
              ask: 'She says the room is tilting. What is the right move?',
              replies: [
                'Stand her now, it will pass',
                'Keep her seated, ask her to breathe slowly, and call for help',
                'Lay her on the floor',
              ],
              right: 1,
              why: 'Dizziness is a stop sign. Keeping her seated and supported and calling for help is safe. Standing her risks a faint and a fall.',
            },
            {
              do: 'Recheck before trying again',
              see: 'After a minute she says the dizziness has gone. The nurse is told, and you stand her slowly with the belt, asking each time how she feels.',
            },
          ],
          record: 'In your own words: what are the pauses you use when a patient might be dizzy?',
          after: 'Slow steps and asking out loud are how you keep a dizzy patient on her feet.',
        },
      },
      {
        say: 'Now the patient who says no. Maybe it hurts, maybe she is scared, maybe she is tired. A patient can refuse. Your job is to understand why.',
        board: {
          title: 'When a patient says no',
          lines: [
            'Listen first. Do not argue or push.',
            'Ask where, what kind, and how bad from 0 to 10',
            'Offer a smaller step, or a rest',
            'Never force. Tell the PT and chart what happened.',
          ],
        },
      },
      {
        check: {
          ask: 'A patient says, "It hurts too much to stand today." What is the best reply?',
          replies: [
            '"Just push through it."',
            '"Tell me where it hurts and how bad, 0 to 10. Then we can find a smaller first step."',
            '"Fine. Skip therapy today."',
          ],
          right: 1,
          why: 'You learn what is happening and offer a safer step. Pushing ignores pain, and quitting skips the chance to help.',
        },
      },
      {
        code: {
          title: 'Answer a patient who says no',
          kind: 'write',
          prompt: 'A patient says she is too scared to stand after her surgery. Write what you would say in three to five sentences. Listen, ask about pain, and offer a smaller step.',
          starter: 'Just push through it, no pain no gain.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Asks about the pain or the fear', uses: 'pain|scared|afraid|worried|fear', flags: 'i' },
            { name: 'Offers a smaller step or a rest', uses: 'smaller|easier|first step|one step|rest|sit', flags: 'i' },
            { name: 'No pressure or slogans', lacks: 'push through|no pain no gain|just do it|nothing to be|stop being', flags: 'i' },
          ],
          hints: [
            'Start by saying what you heard her say. Then ask a question.',
            'A smaller step might be sitting at the edge of the bed first.',
          ],
          solution: 'I hear that you are scared, and that makes sense after surgery. Can you tell me how much it hurts right now, from zero to ten? We can start with just sitting at the edge of the bed. We will go as slowly as you like, and I will be right beside you.',
          review: 'Look for listening, a question about pain or fear, a smaller step, and a calm tone. Nothing should shame or pressure her.',
          after: 'Patients do far better when they feel heard before they are asked to move.',
        },
      },
      { say: "Know your stop signs. Dizziness, chest pain, trouble breathing, a pale sweaty face, or sudden severe pain: stop, sit, and get help." },
      { say: "After any stop, you tell the PT and the nurse and you chart it. A near miss reported early is how a clinic stays safe." },
      { say: "You will not remember all of this under stress, so use a checklist. Pilots and surgeons do. A checklist is a sign of care, not of weakness." },
      {
        note: {
          prompt: 'In your own words: what is your plan for the next time a patient says "I can’t"?',
          example: 'I will listen, ask where and how bad it hurts, then offer one smaller step.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit we leave the classroom and see how PTs do all this on the job: charts, referrals, notes and teams.' },
    ],
    recap: [
      'Read the chart and follow precautions and weight limits before you move anyone.',
      'For dizziness, sit first, wait, ask, and stand only if the answer is no. If dizzy, sit and call for help.',
      'Check tubing and lines before the move, and set up the space first.',
      'When a patient says no, listen, ask about pain on a 0 to 10 scale, and offer a smaller step. Never force.',
    ],
    words: [
      { term: 'precaution', means: 'a written limit on what a patient may do, set by a surgeon or physician' },
      { term: 'weight-bearing', means: 'how much weight a patient may put on a leg' },
      { term: 'orthostatic hypotension', means: 'a drop in blood pressure on standing that causes dizziness' },
      { term: 'stop sign', means: 'a symptom such as chest pain or faintness that means stop the activity' },
      { term: 'refusal', means: 'a patient’s right to say no to a treatment or movement' },
    ],
    homework: {
      deed: 'Write a one-page checklist for a safe transfer',
      how: '1. List what to check in the chart, the room and the patient before a sit to stand. 2. Add your stop signs and what to do for each. 3. Add one line to say if a patient says no. 4. Read it to a friend, ask what was unclear, and fix it. Keep it for your portfolio. This is paper work only; do not practice transfers on anyone who is hurt or unsteady.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pt101-9',
    title: 'A new patient: intake and red flags',
    minutes: 13,
    goals: [
      'Describe what an intake form and a first interview collect',
      'Name red flags that mean a patient needs a physician now',
      'Explain why a PT refers instead of guessing',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Each lesson is one real day at a clinic. Today: a new patient, Mr. Ellis, comes through the door with back pain.',
        board: {
          title: 'On the job: a new patient',
          lines: ['Intake form and interview', 'Red flags and referral', 'What a PT does and does not decide'],
        },
      },
      { say: 'Before you meet him, he fills out paperwork. The front desk handles consent and insurance. You read the clinical part: the intake form.' },
      {
        say: 'A typical intake form is short, and every part has a reason. You will see versions of this in nearly every outpatient clinic in the U.S.',
        board: {
          title: 'What an intake form asks',
          lines: [
            'What brought you in, and when did it start?',
            'Medical history, past surgeries, medicines',
            'Where it hurts, drawn on a body diagram',
            'What you want to do again: your goal',
            'A function questionnaire, such as the LEFS or ODI',
          ],
        },
      },
      { say: 'Those last forms are outcome measures. The LEFS asks 20 questions about the legs, scored 0 to 80, higher is better. The ODI is for the back.' },
      { say: "Why use a form at all? Because patients forget on the day, and a score gives you a baseline to compare against in four weeks." },
      { say: "The form is only the start. It tells you where to dig, and the interview is where the patient’s real story comes out." },
      {
        say: 'Then you interview. Open questions first, so he can tell his story. Narrow ones later, to fill gaps.',
        board: {
          title: 'The first interview',
          lines: [
            '"Tell me what has been going on."',
            'What makes it better or worse?',
            'Night pain, or pain that does not change with position?',
            'Anything new: numbness, weakness, fever, weight loss?',
            '"What do you most want to be able to do?"',
          ],
        },
      },
      {
        say: 'Now the part that protects him. Most back pain is not dangerous, but a few symptoms need a physician fast. We call them red flags.',
        board: {
          title: 'Red flags: stop and refer',
          lines: [
            'New numbness in the groin or saddle area',
            'New loss of bladder or bowel control',
            'Fever or chills with back pain',
            'Chest pain, or shortness of breath, any time',
            'A swollen, red, painful calf after surgery or a long trip',
          ],
        },
      },
      { say: 'The first two are emergencies: today, not next week. For chest pain or trouble breathing, call for emergency help and stay with the patient.' },
      {
        check: {
          ask: 'During his interview, Mr. Ellis mentions that since yesterday he cannot feel the skin between his legs and has trouble urinating. What do you do?',
          replies: [
            'Start his exercises and watch',
            'Treat it as an emergency: tell the PT and send him to emergency care now',
            'Book him for next week',
          ],
          right: 1,
          why: 'New saddle numbness with bladder trouble can mean serious nerve compression. It needs a physician the same day. Never wait and see.',
        },
      },
      {
        lab: {
          title: 'Screen a new patient',
          at: 0,
          intro: 'Come to the demonstration table. I have an intake form from Mr. Ellis, 54. Read it with me and decide what comes next.',
          steps: [
            {
              do: 'Read the form',
              see: 'Back pain for 3 weeks after moving furniture. Better walking, worse sitting. No numbness, no fever. He takes a blood pressure pill. His goal: "Sit through my granddaughter’s recital."',
            },
            {
              do: 'Ask the screening questions',
              see: 'You ask about bladder and bowel, numbness, fever, weight loss, night pain and chest pain. His answers are no to all of them.',
            },
            {
              do: 'Decide if you can proceed',
              ask: 'Based on his answers, what is the right next step?',
              replies: [
                'Refer him to a physician now',
                'Proceed with the examination; no red flags, and keep screening each visit',
                'Skip the examination and send him home with exercises',
              ],
              right: 1,
              why: 'No red flags, so the examination can go ahead. A PT keeps screening at every visit, because new symptoms can appear later.',
            },
            {
              do: 'Write his goal in a measurable way',
              ask: 'Which goal fits his words best?',
              replies: [
                'Reduce back pain',
                'Sit 90 minutes at his granddaughter’s recital, pain 2/10 or less, in 4 weeks',
                'Strengthen the core',
              ],
              right: 1,
              why: 'It is his goal, countable, with a time. The others do not say what he will do.',
            },
          ],
          record: 'In your own words: why do you screen for red flags before you start any treatment?',
          after: 'That screen takes two minutes and sometimes it is the most important thing a PT does all week.',
        },
      },
      {
        say: 'Notice what you did not do: diagnose his back. A PT names the movement problem to treat, and sends on what is outside that scope.',
        board: {
          title: 'Scope: treat or refer',
          lines: [
            'Movement problem a PT can treat: proceed',
            'Red flag: refer now, document, tell the PT',
            'Unsure: ask the supervising PT before treating',
            'Never promise a cure or name a disease',
          ],
        },
      },
      {
        solve: {
          title: 'Change in a function score',
          prompt: 'Mr. Ellis’s LEFS at the first visit was 46 out of 80. At week 4 it was 58. How many points higher is he?',
          answer: 12,
          unit: 'points',
          hints: [
            'You want the difference between the two scores.',
            'Subtract 46 from 58.',
          ],
          solution: '58 − 46 = 12 points. Higher on the LEFS means better function.',
          after: 'Good. A score plus the goal tells a clear story.',
        },
      },
      {
        check: {
          ask: 'A patient with back pain says it is worse at night and does not change however she lies. What is the wise move?',
          replies: [
            'Ignore it; back pain varies',
            'Note it, ask more, and tell the supervising PT; it may need a physician’s look',
            'Tell her she has a tumor',
          ],
          right: 1,
          why: 'Pain that never changes with position is a reason to dig deeper and involve the PT. Naming a disease is outside your scope and frightens a patient for no reason.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the two things you do in the first minutes with a new patient, and why?',
          look: ['screen', 'red flag', 'goal', 'refer', 'safe'],
          model: 'I screen for red flags so nobody with a serious problem is treated as routine, and I ask what the patient wants to do so the whole plan aims at it.',
        },
      },
      { pause: PAUSE },
      { say: "One more thing about tone. A patient with a scary symptom is often more afraid of what you will say than of the symptom. Stay calm, plain and kind." },
      { say: "Next, once you have examined him, you must write it down. Notes are the PT’s other job." },
    ],
    recap: [
      'An intake form and an interview gather history, goals and a baseline score, such as the LEFS.',
      'Red flags, like saddle numbness, bladder or bowel loss, fever, or chest pain, need a physician or emergency care now.',
      'A PT screens at every visit and refers what is outside the scope. A PT does not diagnose a disease.',
      'Write the patient’s goal in his words, with a number and a time.',
    ],
    words: [
      { term: 'intake form', means: 'the paperwork a new patient completes about history, symptoms and goals' },
      { term: 'red flag', means: 'a symptom that may mean a serious condition and calls for a physician or emergency care' },
      { term: 'referral', means: 'sending a patient to another professional, such as a physician' },
      { term: 'outcome measure', means: 'a questionnaire or test that gives a score you can compare over time' },
      { term: 'scope of practice', means: 'what a licensed professional may legally do' },
      { term: 'baseline', means: 'the first measurement, used to see change later' },
    ],
    homework: {
      deed: 'Design a one-page intake form for a clinic',
      how: '1. List 8 to 10 questions: reason for the visit, history, medicines, where it hurts, goal, and a few red-flag checks. 2. Put open questions first. 3. Add a line asking for the patient’s own goal. 4. Ask a friend to read it and tell you which question is confusing, and fix it. Do not use it to assess a real patient.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pt101-10',
    title: 'Writing the note: SOAP and the chart',
    minutes: 13,
    goals: [
      'Write the four parts of a SOAP note in order',
      'Keep the Objective part to facts and numbers',
      'Fix a chart entry the right way',
    ],
    steps: [
      {
        say: "A visit is not finished until it is written down. Therapists spend a large share of the week on notes. Today you learn the standard form.",
        board: {
          title: 'The chart note',
          lines: ['SOAP: four parts', 'Facts, not feelings', 'Correcting a mistake'],
        },
      },
      { say: 'Why write? A note tells the next therapist what happened, lets a team continue care, and is a legal record. If it is not charted, it did not happen.' },
      {
        say: 'Most clinics use SOAP: Subjective, Objective, Assessment, Plan. It keeps what the patient said apart from what you measured.',
        board: {
          title: 'SOAP',
          lines: [
            'S: what the patient tells you',
            'O: what you saw, measured and did',
            'A: what it means; progress toward the goal',
            'P: what happens next',
          ],
        },
      },
      { say: 'S is their words: "My knee feels looser, stairs are easier but I woke up stiff." Quote or summarize what they said, not what you think.' },
      {
        say: 'O is the part people get wrong. It holds facts only: numbers, tests, what you did. No opinions and no loose words like "good".',
        board: {
          title: 'Objective: facts only',
          lines: [
            'Measurements: "R knee AROM 3–104 degrees"',
            'Tests: "TUG 13.8 s with cane"',
            'What you did: "Practiced stairs, 4 steps with rail"',
            'Not: "doing great", "looks better"',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the Objective part of a SOAP note?',
          replies: [
            '"Patient was very motivated today."',
            '"Knee flexion 104 degrees, active, seated."',
            '"He says the stairs are easier."',
          ],
          right: 1,
          why: 'A measured angle is an objective fact. What the patient says is Subjective, and "very motivated" is an opinion.',
        },
      },
      { say: 'A is where you think. What do the numbers mean compared with last time? Is he on track for the goal? Be short and honest.' },
      { say: "P is the next step: what to practice, how often, what to recheck, and when you will see him next." },
      { say: "Another therapist should be able to pick up your Plan and continue without calling you. If they could not, the Plan is too vague." },
      { say: "Write the note soon after the visit. A note written at week’s end holds what you remember, not always what happened." },
      {
        code: {
          title: 'Write the Objective section',
          kind: 'write',
          prompt: 'Write the Objective part for Walt’s seventh visit from these facts: right knee flexion 104 degrees, lacks 3 degrees of extension, TUG 13.8 seconds with cane, 10 m walk 9.1 seconds. Facts only.',
          starter: 'Walt did great today and his knee looks much better.',
          tests: [
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Gives the knee bend, 104', uses: '104' },
            { name: 'Gives the TUG time, 13.8', uses: '13\\.8' },
            { name: 'Gives the walk time, 9.1', uses: '9\\.1' },
            { name: 'No opinion words', lacks: 'great|good|nice|better|much|amazing|doing well|motivated', flags: 'i' },
          ],
          hints: [
            'Use only numbers and what happened. Include the units.',
            'Say which knee, and that he used a cane for the TUG.',
          ],
          solution: 'Right knee active range of motion 3–104 degrees, lacking 3 degrees of extension. Timed Up and Go 13.8 seconds with cane. 10-meter walk 9.1 seconds with cane.',
          review: 'Look for numbers with units, the side, and the cane noted, and nothing evaluative. The Assessment is where meaning goes.',
          after: 'Good. A colleague can compare that line to next week’s without guessing what you meant.',
        },
      },
      {
        solve: {
          title: 'Walt’s speed for the note',
          prompt: 'Walt covered the timed 10 meters in 9.1 seconds. What speed goes in the note, in m/s, to one decimal place?',
          answer: 1.1,
          tolerance: 0.02,
          unit: 'm/s',
          hints: [
            'Speed is distance divided by time.',
            'Divide 10 by 9.1 and round to one decimal.',
          ],
          solution: '10 ÷ 9.1 = about 1.10 m/s, so 1.1 m/s. In unit one, at about six weeks, he walked at 0.8 m/s.',
          after: 'Now the Assessment can say his speed rose from 0.8 to 1.1, as long as the setup matched.',
        },
      },
      {
        say: 'Chart tools matter. Most clinics use an electronic health record, or EHR. It timestamps and signs each entry, and it keeps the history of changes.',
        board: {
          title: 'Chart rules',
          lines: [
            'Sign and date every entry, in time order',
            'Chart what you did and saw, never what you assume',
            'Never erase or backdate an entry',
            'Mistake? Add a dated correction that says what and why',
          ],
        },
      },
      { say: 'If you find an error, you do not hide it. You add a correction: "Correction to the 3/4 note: knee flexion was 100, not 110." Then sign it.' },
      {
        check: {
          ask: 'You notice a wrong measurement in yesterday’s note you wrote. What do you do?',
          replies: [
            'Delete it and type the right number',
            'Leave it alone; nobody will notice',
            'Add a dated, signed correction explaining what was wrong and the right number',
          ],
          right: 2,
          why: 'A chart must show what was written and when it was fixed. Deleting hides the history, and silence leaves a wrong record.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between the Subjective and the Objective parts of a note?',
          example: 'Subjective is what the patient says. Objective is what I measured or saw.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you rarely work alone. The team, and how you hand a patient to one another.' },
    ],
    recap: [
      'SOAP is Subjective, Objective, Assessment and Plan. S is what the patient says, O is facts and numbers.',
      'Keep opinions out of the Objective part. Meaning goes in the Assessment.',
      'The Plan should let another therapist continue the care.',
      'Never erase or backdate. Fix a mistake with a dated, signed correction.',
    ],
    words: [
      { term: 'SOAP note', means: 'a chart note with Subjective, Objective, Assessment and Plan sections' },
      { term: 'subjective', means: 'what the patient reports in his own words' },
      { term: 'objective', means: 'what the therapist measures, sees or does' },
      { term: 'assessment', means: 'the therapist’s reading of progress toward the goal' },
      { term: 'electronic health record (EHR)', means: 'the computer system where charts are kept' },
      { term: 'correction', means: 'a dated, signed addition that fixes an earlier entry without erasing it' },
    ],
    homework: {
      deed: 'Write a SOAP note for a made-up visit',
      how: '1. Invent a patient with a made-up name and a knee problem, using realistic numbers: pain, motion, a timed walk. 2. Write all four parts, with only facts in O. 3. Keep it to one page. 4. Ask a friend to find any opinion hiding in the O. Use no real person’s information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pt101-11',
    title: 'The team and the handoff',
    minutes: 13,
    goals: [
      'Say what a PT, a PTA and an aide may and may not do',
      'Use SBAR to report a concern to a physician or a nurse',
      'Hand a patient to another therapist clearly',
    ],
    steps: [
      {
        say: 'A clinic is a team. The PT, PTA, aide, nurse and physician each hold a different part of the patient’s care. Today: the roles and the handoffs.',
        board: {
          title: 'The team and the handoff',
          lines: ['Who does what', 'SBAR: a report in four parts', 'The handoff'],
        },
      },
      { say: 'In unit one you met the PT and the PTA. Here is the line that matters at work: who decides, and who carries out.' },
      {
        say: 'In the U.S., the exact rules are set by each state, so always check yours. But the usual pattern is the same everywhere.',
        board: {
          title: 'Who does what',
          lines: [
            'PT: examines, evaluates, sets the plan, changes it',
            'PTA: carries out the plan; reports changes to the PT',
            'Aide: helps with setup, cleaning, transport',
            'Nurse and physician: medical care and orders',
          ],
        },
      },
      { say: "A PTA does not do the first examination and does not change the plan of care." },
      { say: "A PTA does notice, though. Noticing a change and reporting it quickly is a big part of the job, and a good PTA is the PT’s second pair of eyes." },
      { say: "An aide’s limits are tighter. An aide never examines, never teaches a new exercise, and never decides what a patient may or may not do." },
      {
        check: {
          ask: 'Priya, an aide, sees a patient’s knee looks more swollen than yesterday. What should she do?',
          replies: [
            'Change his exercises',
            'Tell the PT right away, plainly, and write nothing new into the plan herself',
            'Wait for the next visit',
          ],
          right: 1,
          why: 'An aide does not decide treatment. Her job is to tell a licensed person quickly. The PT then decides what the change means.',
        },
      },
      {
        say: 'When you need to tell a physician or a nurse something urgent, you need a short structure. Hospitals use SBAR: four parts, in order.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: who you are, who the patient is, what is wrong now',
            'Background: the key facts that led up to it',
            'Assessment: what you see and measure',
            'Recommendation: what you ask them to do',
          ],
        },
      },
      { say: "A good SBAR takes under a minute. The doctor is busy. Lead with the problem, give numbers, then say what you need, and when." },
      { say: "Before you call, have the chart open, the patient’s numbers in hand and your question ready. Rehearse it once in your head." },
      { say: "If you do not get an answer you can act on, you say so, and you go up the chain: your supervising PT first, then the clinic’s manager." },
      {
        lab: {
          title: 'A handoff at the treatment table',
          at: 2,
          intro: 'Come to the treatment table. Priya and you are finishing a visit with Mr. Hale, and you must hand him over with a concern. Practice.',
          steps: [
            {
              do: 'Notice the problem',
              see: 'Mr. Hale, a week after a knee operation, mentions that his calf is sore. It is warm, a bit red, and larger than the other one.',
            },
            {
              do: 'Decide who to tell and how fast',
              ask: 'A swollen, warm, painful calf after surgery can be serious. What is the right speed?',
              replies: [
                'Mention it next week',
                'Tell the supervising PT now, and the physician the same day',
                'Treat it with stretching',
              ],
              right: 1,
              why: 'Calf swelling with warmth and pain after surgery can mean a blood clot. It needs a quick medical check. Stretching or massage could make it worse.',
            },
            {
              do: 'Open with the Situation',
              see: 'You say: "This is the PT assistant calling about Mr. Hale, seven days after his knee operation. His right calf is swollen, warm and painful."',
            },
            {
              do: 'Finish with a Recommendation',
              ask: 'What is the best closing line?',
              replies: [
                '"I guess it is fine."',
                '"I recommend he be seen today. Can you see him, or should I send him to urgent care?"',
                '"Call me when you can."',
              ],
              right: 1,
              why: 'It names a clear request and a time. A vague close leaves the doctor guessing what you need.',
            },
          ],
          record: 'In your own words: what are the four parts of SBAR, in order?',
          after: 'Clear, short and specific. That is how a concern gets acted on instead of lost.',
        },
      },
      {
        code: {
          title: 'Write an SBAR message',
          kind: 'write',
          prompt: 'Write a short SBAR message to a physician: Mr. Hale’s calf is swollen, warm and painful, one week after knee surgery; his heart rate and breathing are normal. Label the four parts.',
          starter: 'His leg is bad. Call me.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Has a Situation', uses: 'Situation', flags: 'i' },
            { name: 'Has a Background', uses: 'Background', flags: 'i' },
            { name: 'Has an Assessment', uses: 'Assessment', flags: 'i' },
            { name: 'Has a Recommendation', uses: 'Recommend', flags: 'i' },
            { name: 'Mentions the calf', uses: 'calf', flags: 'i' },
          ],
          hints: [
            'Start each part with its label. Keep each part to one or two sentences.',
            'In the Recommendation, say what you want and how soon.',
          ],
          solution: 'Situation: This is the PT assistant about Mr. Hale. His right calf is swollen, warm and painful today. Background: He had a right knee operation seven days ago. Assessment: The right calf is visibly larger than the left and tender. His heart rate and breathing are normal. Recommendation: I recommend he be seen today. Can you see him now, or should I send him to urgent care?',
          review: 'Look for the four labels in order, facts with numbers, and a clear request with a time. It should be quick to read.',
          after: 'Good. A message like that is easy to act on.',
        },
      },
      {
        say: 'Now a handoff between therapists, such as at the end of a shift or when a patient transfers to another clinic. The goal: nothing important is lost.',
        board: {
          title: 'A good handoff',
          lines: [
            'Who: name and a second identifier, like date of birth',
            'Why they are here, and the goal',
            'Precautions and anything that changed today',
            'What is still to do. Ask: "Any questions?"',
          ],
        },
      },
      {
        check: {
          ask: 'Which detail is most important to include in a handoff of a patient with a recent hip surgery?',
          replies: [
            'His favorite music',
            'The surgeon’s precautions and the goals for the next visit',
            'How early he arrived',
          ],
          right: 1,
          why: 'Precautions protect the patient, and the goals keep care moving. Small talk can wait.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a team use SBAR and a standard handoff instead of just talking?',
          look: ['clear', 'short', 'lost', 'safe', 'order'],
          model: 'A fixed order keeps messages short and complete, so nothing important is lost when people are busy, and everyone knows what to expect.',
        },
      },
      { pause: PAUSE },
      { say: "One last point. A handoff is a spoken thing and a written thing. Say it, then chart it, so the record matches what you told them." },
      { say: "Next: privacy, consent and honest records, the ethics that tie all of this together." },
    ],
    recap: [
      'A PT examines and plans; a PTA carries out the plan and reports changes; an aide helps with setup. Check your state’s rules.',
      'SBAR: Situation, Background, Assessment, Recommendation. Short, with numbers and a clear request.',
      'A swollen, warm, painful calf after surgery needs a quick medical check. Never massage or stretch it.',
      'A handoff names the patient, the goal, the precautions and what is left to do.',
    ],
    words: [
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a four-part way to report a concern' },
      { term: 'handoff', means: 'passing a patient’s care and key facts from one person to another' },
      { term: 'delegate', means: 'hand a task to someone who is allowed to do it, while staying responsible' },
      { term: 'supervision', means: 'a licensed PT overseeing the work of a PTA' },
      { term: 'physician order', means: 'a written instruction from a doctor that must be followed' },
      { term: 'second identifier', means: 'a second fact, like date of birth, used to be sure of a patient’s identity' },
    ],
    homework: {
      deed: 'Write and practice an SBAR on a made-up case',
      how: '1. Invent a case: for example, a patient who feels dizzy after standing. 2. Write a 4-part SBAR in under 100 words. 3. Read it aloud to a friend while they time you; aim for under a minute. 4. Ask what they would still need to know, and revise. Use made-up names only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pt101-12',
    title: 'Privacy, consent and honest records',
    minutes: 12,
    goals: [
      'Explain what patient privacy rules protect, in plain words',
      'Describe informed consent and a patient’s right to say no',
      'Respond professionally when someone asks about a patient',
    ],
    steps: [
      {
        say: 'Skills make you useful. Ethics make you trusted. Today: privacy, consent, and being honest in what you write and report.',
        board: {
          title: 'Privacy, consent, honesty',
          lines: ['What you must keep private', 'Consent and the right to refuse', 'Honest records and reporting'],
        },
      },
      { say: 'In the U.S., a federal law called HIPAA protects identifiable health information. You do not need to memorize it. You need the habits it creates.' },
      {
        say: 'Identifiable means it could point to a person: a name, a face, a date of birth, a phone number, even a photo. Protect all of it.',
        board: {
          title: 'Habits that protect privacy',
          lines: [
            'Share only with people involved in the care',
            'Share only what they need for it',
            'No patient talk in hallways, elevators or restaurants',
            'No names, photos or stories on social media',
            'Close the screen and the curtain',
          ],
        },
      },
      { say: "Using the least information that does the job is a rule of its own. In a hallway, say \"the patient in room 3\", never the name." },
      {
        check: {
          ask: 'A friend asks, "Did you see anyone interesting at your clinic today?" What is the right answer?',
          replies: [
            '"A man who had his knee done. His name is…"',
            '"I can’t talk about patients, but I can tell you what I learned."',
            '"Yes, a famous person."',
          ],
          right: 1,
          why: 'Even without a name, details can identify someone. Sharing what you learned, without any person, keeps both the patient and your job safe.',
        },
      },
      {
        say: 'Consent comes next. Before treatment, the patient must understand what you plan, why, the risks, and the choices. Then he agrees or he does not.',
        board: {
          title: 'Informed consent',
          lines: [
            'Say what you will do and why, in plain words',
            'Name the main risks and the alternatives',
            'Ask permission before you touch, every time',
            'He may refuse or stop at any moment',
            'Chart that he understood and agreed',
          ],
        },
      },
      { say: "Consent is not one signature. It is a conversation at every visit. \"Is it all right if I put my hand here?\" is consent in a clinic." },
      { say: "A patient who is confused, in great pain or very young may not be able to consent. Clinic policy says who may then, and you follow it." },
      {
        lab: {
          title: 'Three privacy moments',
          at: 0,
          intro: 'Come to the demonstration table. I have three short scenes from a clinic day. Decide what you do in each.',
          steps: [
            {
              do: 'Scene one: a call from a relative',
              see: 'A phone call comes in. A woman says she is Mr. Ellis’s sister and asks how his back is doing. You do not know if he has allowed anyone to be told.',
            },
            {
              do: 'Choose the response',
              ask: 'What is the right response to the sister?',
              replies: [
                'Tell her everything; she is family',
                'Say you cannot share, and ask her to speak with him or the front desk',
                'Hang up',
              ],
              right: 1,
              why: 'You cannot tell who a caller is, or whether the patient permits it. Polite, firm and helpful beats sharing.',
            },
            {
              do: 'Scene two: a photo',
              see: 'A student offers to take a photo of Walt’s knee to show a friend. Walt is smiling and does not mind.',
            },
            {
              do: 'Choose the response',
              ask: 'What is the right response?',
              replies: [
                'Fine; he does not mind',
                'No photo for personal use; clinics have a written consent and a policy for clinical photos',
                'Take it, but do not show the face',
              ],
              right: 1,
              why: 'A friendly nod is not consent under the clinic’s policy. Photos of patients follow written rules, never a personal phone and a favor.',
            },
          ],
          record: 'In your own words: how would you say no to a question about a patient, kindly?',
          after: 'Firm, polite and with something helpful to offer. That is the whole skill.',
        },
      },
      {
        say: 'Honesty has three habits. You chart only what you did. You report your mistakes. And you keep your professional boundaries.',
        board: {
          title: 'Honest practice',
          lines: [
            'Chart only what you did and found',
            'Report a fall, an error or a near miss right away',
            'Boundaries: no dating a patient, no gifts above policy',
            'Ask a supervisor when you are not sure',
          ],
        },
      },
      { say: "Reporting is not a punishment. Clinics file incident reports so the system can learn. A near miss told early often prevents the real one." },
      { say: "Records must also be honest about time and care. You never chart a treatment you did not give, or minutes you did not spend. That is fraud." },
      {
        code: {
          title: 'Say no to a question about a patient',
          kind: 'write',
          prompt: 'A neighbor asks you, "Is my cousin still coming to your clinic? How is he doing?" Write a kind two to four sentence reply that protects his privacy.',
          starter: 'Yeah, Walt is doing great with his knee.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says it cannot be shared', uses: 'can.?t|cannot|not able|unable|private|privacy|confidential', flags: 'i' },
            { name: 'Offers a helpful next step', uses: 'ask|talk to|call|check with|speak with', flags: 'i' },
            { name: 'Gives no patient detail', lacks: 'Walt|knee|great|doing well|yes, he|he is coming', flags: 'i' },
          ],
          hints: [
            'Do not say yes or no to whether he is a patient. That also reveals information.',
            'Suggest that the cousin tell his family himself.',
          ],
          solution: 'I’m sorry, but I can’t talk about who comes to my clinic, or about anyone’s care. It’s a privacy rule I take seriously. If you want to know how your cousin is, I’d ask him directly. I’m sure he’d love to hear from you.',
          review: 'Look for kindness, a firm no that does not confirm or deny, and a helpful suggestion. No details about any person.',
          after: 'Warm and firm at once. That is hard, and it gets easier with practice.',
        },
      },
      {
        check: {
          ask: 'You notice you gave a patient the wrong home exercise sheet yesterday. What is the best action?',
          replies: [
            'Say nothing, he will not notice',
            'Tell your supervising PT and the patient, give the right sheet, and chart it',
            'Quietly change the chart entry',
          ],
          right: 1,
          why: 'Telling right away protects the patient. Hiding or altering records makes a small error into a serious one.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is one privacy habit and one honesty habit you will keep from now on?',
          example: 'I will never talk about patients outside work. I will report my mistakes right away.',
        },
      },
      { pause: PAUSE },
      { say: "Work-ready habits start now. Ask yourself: would I be comfortable if my patient read my note over my shoulder? If yes, you are on the right road." },
      { say: "That closes the work unit. Next, you build something real of your own: a portfolio that shows you are ready for this field." },
    ],
    recap: [
      'HIPAA protects identifiable health information. Share only with people involved, and only what they need.',
      'Informed consent is a conversation at every visit, and a patient may refuse or stop at any time.',
      'Chart only what you did, report errors and near misses early, and keep professional boundaries.',
      'Say no kindly to questions about patients, without confirming or denying anything.',
    ],
    words: [
      { term: 'HIPAA', means: 'the U.S. federal law that protects identifiable health information' },
      { term: 'informed consent', means: 'agreeing to care after understanding what it is, why, the risks and the choices' },
      { term: 'identifiable', means: 'enough detail to point to one person' },
      { term: 'incident report', means: 'a written report of a fall, error or near miss, used to improve safety' },
      { term: 'professional boundary', means: 'a limit that keeps the relationship with a patient safe and professional' },
    ],
    homework: {
      deed: 'Write your own privacy and consent pledge',
      how: '1. Read the short plain-language HIPAA page for patients and professionals. 2. Write one page in your own words: five privacy habits, five consent habits, and two sentences you would say to refuse a question about a patient. 3. Share it with one person and ask whether it sounds kind and firm. Keep it for your portfolio.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pt101-13',
    title: 'Project: plan your PT readiness portfolio',
    minutes: 13,
    goals: [
      'Say what your portfolio will hold and why each part is there',
      'Work backward from a deadline to a weekly schedule',
      'Write a polite request to observe at a clinic',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you build a PT readiness portfolio, a real file you keep and show. Today we plan it.',
        board: {
          title: 'Your project: the PT portfolio',
          lines: ['Plan it, do it, check it, show it', 'Real work in your own life', 'You keep it'],
        },
      },
      { say: 'Why a portfolio? A reader cannot see how you think. A folder of real work shows them what you watched, measured and learned.' },
      {
        say: 'Your portfolio has three pieces. Each one answers a question an admissions reader really asks.',
        board: {
          title: 'Three pieces',
          lines: [
            '1. Observation log: have you seen the work?',
            '2. Movement report: can you observe carefully?',
            '3. Program plan: do you know the road?',
            'Plus a one-page cover note with your goal',
          ],
        },
      },
      { say: 'The log is a record of time with real PTs, or of conversations with them if a clinic cannot host you. You will never put a patient’s name in it.' },
      { say: 'The report is one page in plain words on how a willing friend walks, from your own timed test and eyes. Observing only. No advice.' },
      { say: 'The plan compares three real DPT programs: their prerequisites, observation hours and deadlines, and a schedule showing how you will meet them.' },
      { say: "Two or three weeks into a project like this, most people stall. A small weekly target, written down, is what carries you past that point." },
      { say: "And keep it small enough to finish. A finished small portfolio beats an unfinished big one every time." },
      {
        say: 'Start with the end. Pick the application deadline you are aiming for, then count backward. Planning from the deadline keeps you honest.',
        board: {
          title: 'Plan backward',
          lines: [
            'Deadline: when must everything be done?',
            'Hours or tasks still needed',
            'Weeks available, minus a buffer for illness and delays',
            'Hours per week = what is left ÷ weeks',
          ],
        },
      },
      {
        solve: {
          title: 'Weeks to the hours',
          prompt: 'A program asks for 100 observation hours. Priya has 20 and can do 5 hours a week. How many more weeks does she need?',
          answer: 16,
          unit: 'weeks',
          hints: [
            'First work out how many hours she still needs.',
            'She needs 80 hours. Divide 80 by 5.',
          ],
          solution: '100 − 20 = 80 hours still to do. 80 ÷ 5 hours a week = 16 weeks. She should add a few weeks as a buffer.',
          after: 'Good. Do this sum for your own target, and add a buffer.',
        },
      },
      {
        check: {
          ask: 'Maya needs 60 observation hours by March 1 and has 14 weeks. About how many hours a week should she plan?',
          replies: ['About 2 hours', 'About 4.3 hours, so aim for 5 to leave a buffer', 'About 15 hours'],
          right: 1,
          why: '60 ÷ 14 is about 4.3 hours a week. Rounding up to 5 leaves room for a missed week.',
        },
      },
      {
        lab: {
          title: 'Priya’s plan on paper',
          at: 0,
          intro: 'Come to the demonstration table. Priya has laid out her plan. Check it with me and fix what is weak.',
          steps: [
            {
              do: 'Read her one-line goal',
              see: 'Her goal: "Apply to DPT programs this fall with 100 observation hours across two settings, and a plan for two missing prerequisites."',
            },
            {
              do: 'Check the goal',
              ask: 'What makes her goal a good one?',
              replies: [
                'It is long',
                'It is specific, has a number, a time and a way to tell if it is done',
                'It uses professional words',
              ],
              right: 1,
              why: 'A goal you can check is one you can finish. A good goal has a number, a date and a clear finish line.',
            },
            {
              do: 'Read her schedule',
              see: 'She lists weeks with the hours planned each week, a note about two clinics she will ask, and a deadline in red. She also marked two weeks of exams as "no hours".',
            },
            {
              do: 'Judge the schedule',
              ask: 'Which part of her schedule shows careful planning?',
              replies: [
                'The red deadline only',
                'Weeks marked off for exams and a buffer, so the plan fits real life',
                'The list of clinics',
              ],
              right: 1,
              why: 'A plan that ignores exams and illness breaks. Planning around real life is what makes it finishable.',
            },
          ],
          record: 'In your own words: what is your portfolio’s goal, with a number and a date?',
          after: 'A plan like that fits on one page and gets done. Yours will too.',
        },
      },
      {
        say: 'Now the first action: asking. Many clinics host observers, and many say yes to a clear, polite, short request. Most say nothing to a vague one.',
        board: {
          title: 'The request',
          lines: [
            'Who you are, in one line',
            'What you ask: observe, and for how many hours',
            'When you are free, and for how long',
            'That you will follow their rules and protect privacy',
            'Thank them, and give your phone and email',
          ],
        },
      },
      { say: 'Expect paperwork. A clinic may ask for proof of vaccines, a background check and privacy training before you watch. It varies by clinic.' },
      {
        check: {
          ask: "Which request to a clinic is the most likely to get a yes?",
          replies: ["\"Can I come sometime? Thanks.\"","\"I need hours for school, so please call me back.\"","\"I’m a student. May I observe 4 hours a week, Tue and Thu, under your privacy rules?\""],
          right: 2,
          why: "It is specific about who, what, how much and when, and it promises to follow the clinic’s rules. A vague request is easy to ignore.",
        },
      },
      {
        code: {
          title: 'Write the request',
          kind: 'write',
          prompt: 'Write a short email asking a local clinic to let you observe a physical therapist for a few hours a week. Say who you are, how many hours and when, and promise to follow privacy rules.',
          starter: 'Hi, can I come to your clinic sometime? Thanks.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says observe or observation', uses: 'observ', flags: 'i' },
            { name: 'Gives a number of hours', uses: '\\b\\d+\\s*hours?\\b', flags: 'i' },
            { name: 'Promises privacy', uses: 'privacy|confidential|HIPAA', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Open with who you are and why you are writing. Then make one clear request.',
            'Give your free days and a number of hours, and end by thanking them.',
          ],
          solution: 'Dear clinic manager, my name is Alex Rivera, and I am a college student planning to apply to physical therapy school. I would like to observe a physical therapist for about 4 hours a week through the spring. I am free Tuesday and Thursday afternoons. I will follow your rules, complete any training you require, and protect patient privacy. Thank you for considering this. You can reach me at the email below.',
          review: 'Look for a short, clear and polite request with a number of hours, free times and a privacy promise. It should be easy to say yes to.',
          after: 'Short, clear and polite. That is the best way to get a yes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you plan backward from the deadline instead of just starting?',
          look: ['deadline', 'weeks', 'hours', 'buffer', 'finish'],
          model: 'Counting back from the deadline tells me how much I must do each week, with a buffer for bad weeks, so I know early if the plan is too big.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the first real step: plan it, and send your requests. Next time you do the work.' },
    ],
    recap: [
      'The portfolio has three pieces: an observation log, a movement report and a program plan, with a short cover note.',
      'Plan backward from the deadline: hours left ÷ weeks left, with a buffer.',
      'A good goal has a number, a date and a clear finish line.',
      'A good request is short, specific and polite, and promises to follow the clinic’s rules and protect privacy.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of real work that shows what you can do' },
      { term: 'observation log', means: 'a record of time spent watching real professionals work, kept without patient names' },
      { term: 'prerequisite', means: 'a course a program requires before you apply' },
      { term: 'buffer', means: 'extra time added to a plan for delays' },
      { term: 'informational interview', means: 'a short talk with a professional to learn about their work' },
    ],
    homework: {
      deed: 'Write your one-page plan and send three observation requests',
      how: '1. Write one line: your goal, a number of hours and a date. 2. Pick three DPT programs from their websites and note each one’s observation hours and deadline. 3. Work out hours per week with a buffer. 4. Find three local PT clinics or hospitals and send each your short request. Keep copies. If no one can host you, ask for a 20-minute informational interview with a PT instead.',
      link: 'https://www.apta.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pt101-14',
    title: 'Project: do the work and keep the log',
    minutes: 13,
    goals: [
      'Take useful notes during an observation without naming patients',
      'Run and write up a walking observation on a willing friend',
      'Behave well as a guest in a clinic',
    ],
    steps: [
      {
        say: 'Now you do the work. Today is about two things: keeping your observation log well, and writing up the walking observation for your report.',
        board: {
          title: 'Do the work',
          lines: ['Keep an observation log', 'Be a good guest', 'Write the walking observation'],
        },
      },
      { say: 'First, how to behave when you do get a visit. You are a guest. Patients did not choose to be watched, and the clinic is trusting you.' },
      {
        say: 'A few rules will make every clinic want you back. Most of them are plain courtesy.',
        board: {
          title: 'A good guest',
          lines: [
            'Arrive early, dress as asked, silence your phone',
            'Ask the patient’s permission before you watch',
            'Stay out of the way, and never touch or treat',
            'Ask questions between patients, not during',
            'Thank the PT, and write a short note after',
          ],
        },
      },
      { say: 'The golden rule is that you observe. You do not treat, advise, or demonstrate on anyone, however simple it looks. Your role is to watch and learn.' },
      { say: "If someone invites you to try something, thank them and say your program’s rules do not allow it. Saying no politely is a professional skill." },
      { say: "If you see something that worries you, tell the PT afterward, quietly. Never tell a patient what you think is wrong." },
      {
        say: 'Your log needs a fixed layout. A good entry takes five minutes, and a month of them shows a pattern in what you have learned.',
        board: {
          title: 'One log entry',
          lines: [
            'Date, setting, hours, and the PT’s role',
            'What kinds of patients: "an adult after surgery"',
            'What the PT did: test, exercise, teaching',
            'One thing I learned. One question I have.',
            'No names, no ages with details, no photos',
          ],
        },
      },
      {
        check: {
          ask: 'Which log line is safe to write?',
          replies: [
            '"Mr. Alvarez, 72, from Oak Street, had his right knee replaced."',
            '"An older adult after knee surgery practiced steps with a rail."',
            '"The woman with red hair who works at the bank had a bad ankle."',
          ],
          right: 1,
          why: 'It says what you saw with no way to identify the person. A name, a street, an exact age or a description of a person can identify them.',
        },
      },
      {
        lab: {
          title: 'Practice observing a session',
          at: 1,
          intro: 'Come to the parallel bars. Walt is working with a PT. You are the observer. Take notes the way you would for your log.',
          steps: [
            {
              do: 'Watch the PT explain the exercise',
              see: 'The PT tells Walt what he will do, asks permission, and demonstrates a heel-to-toe walk. Walt repeats it back before he starts.',
            },
            {
              do: 'Write what the PT did',
              ask: 'Which note belongs in your log?',
              replies: [
                'The PT is the best I ever saw',
                'The PT explained, asked permission, demonstrated and had him repeat it back',
                'Walt’s knee looked awful',
              ],
              right: 1,
              why: 'It names what happened in order. Opinions of people and guesses about a patient do not belong in a log.',
            },
            {
              do: 'Watch the PT stop an exercise',
              see: 'Walt says his knee feels sharp. The PT asks where and how bad from 0 to 10, stops the exercise and offers a rest before trying a smaller step.',
            },
            {
              do: 'Choose the lesson to log',
              ask: 'What is the best “one thing I learned” for this moment?',
              replies: [
                'Patients complain a lot',
                'When a patient reports sharp pain, the PT asks about it, stops, and offers a smaller step',
                'Never do an exercise twice',
              ],
              right: 1,
              why: 'It records a skill you actually saw, and ties back to the work you studied. That is the sort of line a reader respects.',
            },
          ],
          record: 'In your own words: write one safe, specific log line about something you saw a PT do.',
          after: 'Specific, safe and honest. That is what a good log is made of.',
        },
      },
      { say: 'Now the walking observation. Use a willing friend with no injury. Ask first, only watch and time, and never advise.' },
      { say: "Safety comes first. Choose a clear, dry path and shoes with grip. Stay beside your friend, and stop at once if they feel dizzy or have pain." },
      { say: "A phone on a stack of books makes a steady camera. Film from the side, then from behind, with the whole body in the frame." },
      {
        check: {
          ask: "While you time your friend’s walk, he stumbles a little and says his ankle twinged. What do you do?",
          replies: ["Keep timing and ignore it","Tell him to walk faster to finish","Stop the test, make sure he is safe, and only go on if he is fine"],
          right: 2,
          why: "The test is never worth an injury. Stopping and checking protects your friend, and you can always repeat the walk another day.",
        },
      },
      {
        say: 'Your report is one page. It has a few labeled parts, and each is short. Plain words, numbers where you can, and no guessing at causes.',
        board: {
          title: 'The movement report',
          lines: [
            'Setup: path, shoes, who, date, with permission',
            'Timed middle 10 m of the walk, twice, and the speed',
            'Side and back views: what you see, with side and phase',
            'Posture standing: what is level, what is not',
            'Limits: what you did not and cannot tell',
          ],
        },
      },
      {
        solve: {
          title: 'Your friend’s speed',
          prompt: 'Your friend covers the timed 10 meters in 11.0 seconds. What is the speed, in m/s, to two decimal places?',
          answer: 0.91,
          tolerance: 0.01,
          unit: 'm/s',
          hints: [
            'Speed is distance divided by time.',
            'Divide 10 by 11.0 and round to two decimals.',
          ],
          solution: '10 ÷ 11.0 = 0.909, so 0.91 meters per second. That is slow for a healthy adult, so check the timing before you read anything into it.',
          after: 'Good. An unexpected number is a reason to retime, not to conclude something.',
        },
      },
      {
        code: {
          title: 'Write a safe log entry',
          kind: 'write',
          prompt: 'Write a log entry for a two-hour observation at an outpatient clinic: what you saw, no names or identifying details, one thing you learned and one question.',
          starter: 'Watched Mr. Brown, 72, get his new knee checked. The PT was great.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Gives the hours or the setting', uses: 'hours?|clinic|hospital|outpatient', flags: 'i' },
            { name: 'Says what you learned', uses: 'learn', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'No names or titles with names', lacks: '\\b(Mr|Mrs|Ms|Dr)\\.?\\s+[A-Z][a-z]+', flags: '' },
          ],
          hints: [
            'Say "an older adult" or "a patient", never a name or a precise age.',
            'End with something you learned and a question for the PT.',
          ],
          solution: 'Two hours observing at an outpatient clinic. I watched an older adult after knee surgery practice stairs with a rail. The PT showed the first step, asked permission, and guarded at the belt. One thing I learned: the PT asked how the knee felt after each try. A question I have: how do you decide when to progress the exercise?',
          review: 'Look for the setting and the time, what was seen with no identifying detail, one lesson and one question.',
          after: 'Good. A clinic could read that entry and see nothing it would not want shared.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is one rule of being a good guest, and why does it matter to the patient?',
          example: 'Ask permission before you watch, because the patient is vulnerable and it is their body and their privacy.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the heart of the project: make a real log entry, and run the walking observation. Next time you check and improve it.' },
    ],
    recap: [
      'As a guest, observe only: ask permission, stay out of the way, never touch or treat, and thank the PT.',
      'A log entry has the date, setting, hours, what the PT did, one lesson and one question, with no identifying details.',
      'The movement report covers setup, a timed 10-meter walk, side and back views, posture, and the limits of what you can tell.',
      'An unexpected number is a reason to retime and check, not to guess a cause.',
    ],
    words: [
      { term: 'observer', means: 'a visitor who watches care but does not take part in it' },
      { term: 'de-identified', means: 'written with no names or details that could point to a person' },
      { term: 'movement report', means: 'a short, plain write-up of how someone moves, with measurements and what you saw' },
      { term: 'informed permission', means: 'asking someone first and making sure they understand and agree' },
      { term: 'limitation', means: 'a statement of what you did not or cannot tell from your work' },
    ],
    homework: {
      deed: 'Log one real observation and do the walking test on a friend',
      how: '1. Complete at least one real observation visit or informational interview, then write a log entry with no names or identifying details. 2. Ask a healthy, willing friend for permission, mark a 14 m path with tape at 2 m and 12 m, time the middle 10 m on two walks, and film a side and a back view. 3. Write your report draft: setup, two times, the speed, what you see, and its limits. Observe only; give no advice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pt101-15',
    title: 'Project: check it and make it better',
    minutes: 12,
    goals: [
      'Check your own measurements for errors and noise',
      'Rewrite vague observations as specific ones',
      'Use feedback from a real person to improve the work',
    ],
    steps: [
      {
        say: 'A first draft is never the end. Professionals check their work before anyone else sees it. Today you check yours and make it better.',
        board: {
          title: 'Check and improve',
          lines: ['Check the numbers', 'Make the words specific', 'Ask for feedback'],
        },
      },
      { say: 'Start with the numbers, since they are the easiest place for a mistake to hide. Ask yourself: could a different person get the same result?' },
      { say: "Think of how a surveyor works. She measures twice, because one reading could be a slip. Your timings deserve the same care." },
      { say: "When two timings differ a lot, do not average them away. A big gap is a clue that something in your setup changed." },
      {
        say: 'One timing is not enough. Two or three timings of the same walk give you an average and a feel for how much the numbers wobble.',
        board: {
          title: 'Check the measurements',
          lines: [
            'Repeat the walk 2 or 3 times, same setup',
            'Average the times, and note the spread',
            'Units written on every number',
            'Does the speed fit the person? If odd, retime.',
          ],
        },
      },
      {
        solve: {
          title: 'Average three timings',
          prompt: 'Your friend’s 10-meter walk took 12.4, 12.9 and 12.6 seconds. What is the average time, in seconds?',
          answer: 12.63,
          tolerance: 0.05,
          unit: 'seconds',
          hints: [
            'Add the three times together.',
            'The total is 37.9. Divide by 3.',
          ],
          solution: '12.4 + 12.9 + 12.6 = 37.9 seconds. 37.9 ÷ 3 = 12.63 seconds. Their spread is about half a second, so differences smaller than that mean little.',
          after: 'Good. The spread tells you how much to trust a small change.',
        },
      },
      { say: 'The next check is the words. A reader will not trust a report that says "the walk looked weird." You must be specific enough to be proven wrong.' },
      { say: "Read your whole report aloud once. Where you stumble, a reader will stumble too, and that is where the sentence needs work." },
      {
        check: {
          ask: "One of your three timings is 8.1 seconds while the other two are about 12.5. What is the wisest move?",
          replies: ["Average all three anyway","Drop the other two and keep 8.1","Look for a start or stop mistake, and redo that walk"],
          right: 2,
          why: "A timing that far from the rest is more likely a slip than a real change. Find the cause, then repeat the test.",
        },
      },
      {
        say: 'Here is a test for every sentence you wrote. Can a reader picture it, count it or check it? If not, it is vague.',
        board: {
          title: 'Specific beats vague',
          lines: [
            'Vague: "walks weird", "bad posture"',
            'Specific: "right step is shorter than left"',
            'Vague: "pretty fast"',
            'Specific: "1.1 m/s, average of 3 timings"',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the best for a movement report?',
          replies: [
            'She walks kind of strangely',
            'Her right arm swings less than her left, and her right step is shorter in the side view',
            'She must have hurt her hip',
          ],
          right: 1,
          why: 'It names the side and the movement, and a reader can check it on video. The first is vague and the third is a guess at a cause.',
        },
      },
      {
        lab: {
          title: 'Review a draft report',
          at: 0,
          intro: 'Come to the demonstration table. A student left her draft report here. Mark what to fix, the way a PT would.',
          steps: [
            {
              do: 'Read the setup line',
              see: 'It says: "My friend walked 10 feet in about 12 seconds." There is no date, no note of permission, no note of shoes, and the path is in feet.',
            },
            {
              do: 'Pick the main fix',
              ask: 'What is the most important fix to the setup?',
              replies: [
                'Make it longer',
                'Use 10 meters, state the shoes, date and that she agreed, and give the exact times',
                'Remove the numbers',
              ],
              right: 1,
              why: 'The test is a 10-meter walk, and a fair comparison needs the same setup noted. Permission belongs in the report too.',
            },
            {
              do: 'Read the findings line',
              see: 'It says: "Her walk looked bad and she has weak hips." Her videos show only that her left step is a little shorter.',
            },
            {
              do: 'Pick the main fix',
              ask: 'What is wrong with that line?',
              replies: [
                'It is too short',
                'It judges and guesses at a cause the video cannot show',
                'It needs more adjectives',
              ],
              right: 1,
              why: '"Weak hips" is a diagnosis you cannot make from a video. Say only what you can see and count.',
            },
          ],
          record: 'In your own words: what is the first thing you will fix in your own report?',
          after: 'Fixing a draft is the skill. Everyone’s first version has these faults.',
        },
      },
      {
        code: {
          title: 'Rewrite the vague line',
          kind: 'write',
          prompt: 'Rewrite this line so it is specific and checkable, in two or three sentences, using numbers: "Her walk looked weird and kind of slow."',
          starter: 'Her walk looked weird and kind of slow.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Two to three sentences', sentences: [2, 3] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Names a side', uses: '\\b(left|right)\\b', flags: 'i' },
            { name: 'No vague or guessing words', lacks: 'weird|strange|odd|bad|kind of|sort of|seems|probably', flags: 'i' },
          ],
          hints: [
            'Give the speed or the times, with units.',
            'Name a side and a movement you can see in the video.',
          ],
          solution: 'Her average time for the 10 meters was 12.6 seconds, a speed of 0.8 meters per second, across three timings. In the side view, her left step is shorter than her right. Her right arm swings less than her left.',
          review: 'Look for numbers with units, a side, a movement, and no judgments or guesses.',
          after: 'Now anyone could check you, and that is what makes it trustworthy.',
        },
      },
      { say: "Feedback can sting. The sting is information, so read the comment twice before you reply. Often the second reading shows a fair point." },
      { say: "You do not have to accept every suggestion. You do have to understand it, and decide on purpose." },
      {
        say: 'Last check: feedback from a real person. Ask a PT, a teacher or an advisor. Choose one question: "What is unclear? What would you add?"',
        board: {
          title: 'Getting feedback',
          lines: [
            'Ask a PT, a teacher, or an advisor',
            'Send a one-page draft and one clear question',
            'Listen without arguing; thank them',
            'Fix what is true, and say what you changed',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what feedback will you ask for, from whom, and what will you do if it is hard to hear?',
          example: 'I will ask my anatomy teacher what is unclear. If it stings, I will fix it anyway.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish: assemble the portfolio, learn to say what it shows, and decide what to learn next.' },
    ],
    recap: [
      'Repeat each measurement two or three times and average, then check the number against sense.',
      'The spread of your timings tells you how much a small difference is worth.',
      'Make every line specific and checkable. Avoid judgments and guesses about causes.',
      'Ask a real person for feedback with one clear question, then fix what is true.',
    ],
    words: [
      { term: 'average', means: 'the total of several numbers divided by how many there are' },
      { term: 'spread', means: 'how far apart the repeated measurements are' },
      { term: 'specific', means: 'clear enough that a reader can picture it, count it or check it' },
      { term: 'feedback', means: 'someone else’s honest reaction to your work' },
      { term: 'revision', means: 'a new version of your work, improved by checking and feedback' },
    ],
    homework: {
      deed: 'Revise your report and get feedback from one real person',
      how: '1. Retime the walk so you have three timings; average them. 2. Mark every vague or guessing phrase in your report and rewrite it with a number, a side or a movement. 3. Send the draft with one question to a PT, a teacher or a mentor, or read it aloud to a friend. 4. Write down two changes you made because of the feedback.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pt101-16',
    title: 'Project: finish it, show it, and look ahead',
    minutes: 13,
    goals: [
      'Assemble the portfolio into one clean file',
      'Describe your work in honest résumé lines',
      'Say why you want PT in thirty seconds, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish and show your work. Assembling it is simple. The harder part is describing it honestly and saying why it matters.',
        board: {
          title: 'Finish and show',
          lines: ['Assemble the portfolio', 'Name it on a résumé', 'Say it in an interview', 'Plan what to learn next'],
        },
      },
      {
        say: 'First, assemble. A reader should be able to open one file and understand your work in five minutes.',
        board: {
          title: 'The finished portfolio',
          lines: [
            'Cover note: your goal and a one-line summary',
            'Observation log: dated entries, hours totaled',
            'Movement report: one page, with the timings',
            'Program plan: three programs and your schedule',
            'One PDF, clearly named, no patient information',
          ],
        },
      },
      { say: 'Read it once as a stranger. Are hours added up and numbers labeled? Is any name, photo or detail there that could identify a patient? Remove it.' },
      {
        check: {
          ask: "Which of these should NOT appear in your finished portfolio file?",
          replies: ["A timed walk with its units","A photo of a patient from your observation visit","The total of your observation hours","A plan with dates"],
          right: 1,
          why: "A patient’s photo or any identifying detail breaks privacy. The other three are exactly what a reader hopes to see.",
        },
      },
      {
        check: {
          ask: 'Your log totals 36 hours over 9 visits. A reader asks how long each visit lasted on average. What is it?',
          replies: ['3 hours', '9 hours', '4 hours', '324 hours'],
          right: 2,
          why: '36 ÷ 9 = 4 hours a visit. Totals that a reader can check make a log believable.',
        },
      },
      { say: 'Now the words you use for it. On a résumé, every line must be true and checkable. A student who observed did not treat, and must never say so.' },
      { say: "Be careful with the word “experience”. It is fine for what you saw, but it must not suggest clinical work you did not do. When in doubt, say less." },
      {
        say: 'Strong résumé lines start with a verb, say what you did, and give a number. They also match what you actually did.',
        board: {
          title: 'Honest résumé lines',
          lines: [
            'Verb + what + number',
            '"Observed 36 hours of outpatient PT across 9 visits"',
            '"Timed and charted a 10 m walk test on 3 volunteers"',
            'Never: "treated", "diagnosed", "rehabilitated patients"',
          ],
        },
      },
      {
        code: {
          title: 'Write three résumé lines',
          kind: 'write',
          prompt: 'Write three résumé lines for your portfolio, one per line, each starting with a dash. Use real numbers and an honest verb. Do not say you treated or diagnosed anyone.',
          starter: '- Treated patients with knee problems',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Three or four lines', count: '^[-•]', min: 3, max: 4, flags: 'm' },
            { name: 'Uses numbers', count: '\\d+', min: 3 },
            { name: 'Uses an honest verb', uses: 'observ|timed|measured|recorded|charted|compared|wrote|planned', flags: 'i' },
            { name: 'No claim of treating', lacks: 'treated|diagnosed|rehabilitated|cured|performed therapy', flags: 'i' },
          ],
          hints: [
            'Start with verbs like observed, timed, recorded or compared.',
            'Put a number in every line: hours, visits, timings, programs.',
          ],
          solution: '- Observed 36 hours of outpatient physical therapy across 9 visits and recorded de-identified notes\n- Timed and averaged three 10-meter walk tests and wrote a one-page movement report\n- Compared 3 DPT programs and built a 16-week plan to meet their prerequisites and observation hours',
          review: 'Look for honest verbs, real numbers and no claim of treating anyone. A reader should be able to check every line.',
          after: 'Every line is true and checkable. That is the whole trick of a good résumé.',
        },
      },
      { say: 'Next, saying it aloud. In an interview, "Why physical therapy?" is almost certain. A good answer is short and true, with one story from your own work.' },
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table. I will play the interviewer. Priya will show you a weak answer and a strong one.',
          steps: [
            {
              do: 'Hear the question',
              see: 'The interviewer asks: "Why do you want to be a physical therapist?" Priya answers first: "Because I like helping people and I like science."',
            },
            {
              do: 'Judge the first answer',
              ask: 'What is missing from Priya’s first answer?',
              replies: [
                'Nothing; it is honest',
                'A specific story or fact from her own experience that shows it',
                'More science words',
              ],
              right: 1,
              why: 'Every applicant says that. A specific moment from your own work is what makes an answer memorable and believable.',
            },
            {
              do: 'Hear the stronger answer',
              see: 'Priya tries again: "In a clinic I watched a man practice four porch steps. After weeks, he climbed them alone. That is what I want to help people do."',
            },
            {
              do: 'Find what works',
              ask: 'What makes the second answer better?',
              replies: [
                'It is longer',
                'It tells one concrete moment and ties it to helping people do what matters',
                'It uses medical words',
              ],
              right: 1,
              why: 'A real moment plus its meaning is the formula. It also echoes the heart of PT you learned in lesson one.',
            },
          ],
          record: 'In your own words: write the one moment from your project that you would tell.',
          after: 'Thirty seconds, one story, one reason. Practice it aloud until it sounds like you.',
        },
      },
      {
        explain: {
          ask: 'Say it in your own words: why do you want to work in physical therapy? Use one real moment from this project.',
          look: ['moment', 'saw', 'learned', 'people', 'want'],
          model: 'I saw a patient practice stairs for weeks until he climbed them alone, and I want to help people get back to what matters to them. My log and report taught me to watch carefully.',
        },
      },
      { say: 'Now look ahead. You have more to learn, and the next steps are concrete. Here is a map of what comes after this class.' },
      {
        say: 'Your next steps: the next classes, more hours and a clear path to the application. Write them into your plan with dates.',
        board: {
          title: 'What comes next',
          lines: [
            'Next class: PT 201, Therapeutic Exercise',
            'More hours, in a second setting if you can',
            'Finish the prerequisites each program lists',
            'Recheck every program’s page: rules and dates change',
            'Keep adding to the portfolio',
          ],
        },
      },
      { say: 'Remember that a portfolio is a living file. Keep adding visits and what you learn. Show it to a mentor, a teacher or an admissions advisor.' },
      { say: 'Also thank everyone who helped: the clinic, the PT who hosted you, your friend who walked the path. A short thank-you note builds a good name.' },
      { pause: PAUSE },
      { say: 'That is PT 101, finished. You have seen what a PT does, practiced it, and built something real. Next: PT 201, Therapeutic Exercise.' },
    ],
    recap: [
      'Assemble one clean file: cover note, observation log, movement report and program plan, with no patient information.',
      'Résumé lines start with an honest verb, give a number and never claim you treated or diagnosed anyone.',
      'Answer "Why PT?" in thirty seconds with one true moment from your own work.',
      'Keep the portfolio alive: more hours, the prerequisites and the next class, PT 201.',
    ],
    words: [
      { term: 'cover note', means: 'a short page at the front that says your goal and sums up what the file holds' },
      { term: 'résumé line', means: 'one short, true statement of what you did, with a number' },
      { term: 'action verb', means: 'a strong first word for a résumé line, like observed, timed or recorded' },
      { term: 'mock interview', means: 'a practice interview to prepare you for a real one' },
      { term: 'mentor', means: 'a more experienced person who gives you advice and feedback' },
    ],
    homework: {
      deed: 'Finish your portfolio, write three résumé lines and rehearse your answer',
      how: '1. Put the cover note, log, movement report and program plan in one PDF. Check for any name or identifying detail and remove it. 2. Write three honest résumé lines with numbers. 3. Write and say aloud a 30-second answer to "Why PT?" with one real moment. 4. Show the file to one person, such as a teacher, a PT or a friend, and ask what stands out.',
      link: 'https://www.apta.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A therapist asks a man about his job, measures how far he can lift his arm and watches him reach. What step of care is this?',
    replies: ['Examination', 'Plan of care', 'Outcomes', 'Prognosis'],
    right: 0,
    why: 'History, tests and measurements make up the examination. Prognosis and the plan of care come after the findings are understood.',
  },
  {
    ask: 'Your patient nods after you explain an exercise but looks puzzled. What do you do?',
    replies: ['Move on, a nod means yes', 'Ask her to show or tell it back in her own words', 'Say it again, louder', 'Hand her a sheet and leave'],
    right: 1,
    why: 'Teach-back finds the gap on the spot. People nod to be polite, and a sheet of paper alone does not show they can do it.',
  },
  {
    ask: 'Ms. Reyes wants to garden again after hip surgery. Which goal is best?',
    replies: ['Get stronger', 'Do her exercises every day', 'Kneel to plant seedlings and rise without help in 6 weeks', 'Reduce hip pain'],
    right: 2,
    why: 'It names what she wants to do, can be counted and has a date. The others are vague or not tied to her life.',
  },
  {
    ask: 'After graduating from an accredited DPT program, what must a new graduate do to practice?',
    replies: ['Earn a PhD', 'Wait five years', 'Write a thesis', 'Pass the national exam (NPTE) and obtain a state license'],
    right: 3,
    why: 'Licensure is by state, and the national exam is a part of it. Some states add a law exam. A PhD is not required.',
  },
  {
    ask: 'Why do many DPT programs ask applicants for observation hours?',
    replies: ['They count as clinical credit', 'They show you have seen the work and it fits you', 'They replace prerequisite courses', 'They are required by every state law'],
    right: 1,
    why: 'Hours in a clinic prove you know what the job is. They do not replace courses, and programs set their own requirement.',
  },
  {
    ask: 'A friend stands with an arm raised straight out to the side. What movement and plane is this?',
    replies: ['Flexion in the sagittal plane', 'Rotation in the transverse plane', 'Abduction in the frontal plane', 'Extension in the frontal plane'],
    right: 2,
    why: 'Moving away from the midline is abduction, and it happens in the frontal plane. Raising the arm forward is flexion.',
  },
  {
    ask: 'In normal walking, about what share of one gait cycle is the stance phase?',
    replies: ['About 40%', 'About 20%', 'About 90%', 'About 60%'],
    right: 3,
    why: 'Stance, with the foot on the ground, is about 60% of the cycle. Swing, with the foot in the air, is about 40%.',
  },
  {
    ask: 'A man walks a marked 10 meters in 20 seconds. What is his speed?',
    replies: ['0.5 m/s', '2 m/s', '200 m/s', '0.05 m/s'],
    right: 0,
    why: 'Speed is distance divided by time: 10 ÷ 20 = 0.5 m/s. That is slower than about 0.8 m/s, a marker for limits in community walking.',
  },
  {
    ask: 'Where does a gait belt go on a patient?',
    replies: ['Around the neck', 'Under the arms, against bare skin', 'Snug at the waist over clothing, with room for your fingers', 'Loose around the thighs'],
    right: 2,
    why: 'At the waist and over clothes it gives a firm, safe handhold. Too tight restricts breathing, and elsewhere it slips or does not help.',
  },
  {
    ask: 'A patient begins to fall as you walk beside him. What is the best response?',
    replies: ['Grab his arm and hold his full weight', 'Stay close, ease him toward a chair or the floor, protect his head and call for help', 'Step back so you are not hurt', 'Let go and tell him to stand up'],
    right: 1,
    why: 'Trying to catch full weight hurts both of you. Slowing the fall with the belt and protecting the head is the safe plan.',
  },
  {
    ask: 'A goniometer’s center slides off the knee while a patient bends it. What is the likely result?',
    replies: ['A reading that is too low or too high, so the number cannot be trusted', 'A perfect reading', 'No change in the number', 'A reading in the wrong plane only'],
    right: 0,
    why: 'The center must stay on the joint axis. If it slides, the arms no longer follow the bones, and the angle is wrong.',
  },
  {
    ask: 'A knee starts bending at 5 degrees and ends at 100. What is its arc of motion?',
    replies: ['95 degrees', '105 degrees', '100 degrees', '5 degrees'],
    right: 0,
    why: 'The arc is the end minus the start: 100 − 5 = 95 degrees.',
  },
  {
    ask: 'A patient’s TUG is 15 seconds with a walker. Next week it is 12 seconds with a cane. What is the fair statement?',
    replies: ['He improved exactly 3 seconds', 'The setups differ, so say so and note the device when comparing', 'The test is wrong', 'He has not changed'],
    right: 1,
    why: 'A different device is a different test. Record the setup, and state that the two results are not a strict match.',
  },
  {
    ask: 'When she stands on her right leg, the left side of a patient’s pelvis drops. Which statement is best for the chart?',
    replies: ['Weak left hip nerve', 'Bad hips', 'Hip dysplasia', 'Pelvis drops on the left in right stance'],
    right: 3,
    why: 'It says what you saw, the side and the phase, with no guess. The other three name causes the observation cannot prove.',
  },
  {
    ask: 'A patient with a recent surgery stands and says the room is spinning. What is the best action?',
    replies: ['Walk him quickly to a chair', 'Stand him up straight', 'Tell him to ignore it', 'Keep him seated, stay with him, and call for help'],
    right: 3,
    why: 'Dizziness is a stop sign. Seated and supported is safe, and a nurse or PT should check him.',
  },
  {
    ask: 'A new patient with back pain mentions new numbness between his legs and trouble urinating. What do you do?',
    replies: ['Begin the exercises', 'Tell the PT and send him to emergency care now', 'Schedule a visit next month', 'Give him heat and rest'],
    right: 1,
    why: 'These are red flags for a serious problem. A same-day physician or emergency evaluation is needed.',
  },
  {
    ask: 'Which line belongs in the Objective part of a SOAP note?',
    replies: ['"He seems happier today."', '"Pain is the main problem."', '"Right knee flexion 104 degrees, active."', '"She wants to go home."'],
    right: 2,
    why: 'A measured value with its units is an objective fact. The others are the patient’s words or the writer’s opinion.',
  },
  {
    ask: 'You are an aide and notice a patient’s ankle looks more swollen. What do you do?',
    replies: ['Change his exercise', 'Wrap it tight and say nothing', 'Tell the PT promptly and plainly', 'Wait and see tomorrow'],
    right: 2,
    why: 'An aide reports what she notices to a licensed person, who decides what it means. She does not change care.',
  },
  {
    ask: 'A friend asks how a patient from your clinic is doing. What is the best reply?',
    replies: ['Say he is fine, no name needed', 'Give his name and the details', 'Say you cannot discuss patients, kindly, and suggest asking him', 'Say yes but only in whispers'],
    right: 2,
    why: 'Even confirming that someone is a patient reveals information. A kind, firm no protects privacy.',
  },
  {
    ask: 'You observed a clinic for 36 hours. Which résumé line is honest?',
    replies: ['Treated patients with knee problems', 'Rehabilitated people after surgery', 'Diagnosed movement problems', 'Observed 36 hours of outpatient physical therapy'],
    right: 3,
    why: 'An observer watched. Claiming to have treated or diagnosed would be false, and it could end an application.',
  },
];
