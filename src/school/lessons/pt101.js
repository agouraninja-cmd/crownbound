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
];
