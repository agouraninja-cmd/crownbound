// PT 301 — Orthopedic & Sports Rehabilitation. Professor Wendell Ostrander, the
// Rehabilitation Gym (the Teaching Infirmary). How sprains, strains and tendons
// heal, rehab after knee and hip surgery, manual therapy and modalities, and
// returning to sport safely. Its stations: 0 the demonstration table (the hop
// test and the athlete’s card), 1 the parallel bars (Walt: stairs, the lag),
// 2 the treatment table (a twisted ankle; the stiff knee, the kneecap glide
// and the TENS). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pt301-1',
    title: 'Healing: sprains, strains and tendons',
    minutes: 14,
    goals: [
      'Tell a sprain, a strain and a tendon problem apart, and grade them',
      'Name the three phases of tissue healing and what each needs',
      'Explain why tendons are rehabilitated with load, and how to monitor pain',
    ],
    steps: [
      {
        say: 'Welcome back. This is the busiest corner of the profession: most therapists spend their days on bones, joints and muscles that got hurt.',
        board: {
          title: 'PT 301 · Lesson 1: Healing',
          lines: ['Sprain, strain, tendon: which is it?', 'Three phases of healing', 'Tendons need load', 'Monitoring pain as you load'],
        },
      },
      { say: 'The first skill is naming the injured tissue. The name decides how long it takes to heal and what you can safely do on day three.' },
      {
        say: 'A ligament joins bone to bone. A tendon joins muscle to bone. Hurt a ligament and it is a sprain. Hurt a muscle or its tendon, a strain.',
        board: {
          title: 'Sprain or strain?',
          lines: [
            'Sprain = ligament (bone to bone)',
            'Strain = muscle or its tendon (muscle to bone)',
            'Grade 1: stretched, a few fibers torn, no looseness',
            'Grade 2: partly torn, some looseness, weaker',
            'Grade 3: completely torn, the joint is unstable',
          ],
        },
      },
      { say: 'The rolled ankle is the classic sprain. The sprinter who grabs the back of the thigh mid-race is the classic strain, usually the hamstring.' },
      {
        check: {
          ask: 'A basketball player rolls her ankle. The outer ligament is partly torn. The ankle slides a bit more than the other side, but it stops. What is it?',
          replies: ['A grade 1 strain', 'A grade 2 sprain', 'A grade 3 sprain', 'A tendinopathy'],
          right: 1,
          why: 'It is a ligament, so a sprain. A partial tear with some looseness that still stops is grade 2. Grade 3 would be a complete tear and a very loose joint.',
        },
      },
      {
        say: 'Every tissue heals in three overlapping phases. The times are approximate, and ligaments and tendons heal more slowly than muscle.',
        board: {
          title: 'Three phases of healing',
          lines: [
            '1 Inflammation: first days. Cleanup, swelling, pain',
            '2 Repair: about day 4 to week 3 or so. New tissue, weak',
            '3 Remodeling: weeks to a year. Tissue matures with load',
            'Overlapping, not separate steps',
          ],
        },
      },
      { say: 'Inflammation is not the enemy. It brings in the cells that clean up and start repair. Our job early is to protect the injury, not to switch it off.' },
      { say: 'What each phase needs: protection in the first, gentle movement in the second, and steadily rising load in the third.' },
      {
        say: 'A well-known recent guide has two parts: PEACE for the first days, then LOVE. It updates the older RICE habit.',
        board: {
          title: 'PEACE & LOVE',
          lines: [
            'PEACE: Protect, Elevate, Avoid anti-inflammatory drugs and',
            '  routine icing, Compress, Educate (favor active recovery)',
            'LOVE: Load (move as pain allows), Optimism,',
            '  Vascularization (easy cardio), Exercise (restore it)',
          ],
        },
      },
      { say: 'The authors doubt routine anti-inflammatory drugs and icing, since inflammation starts repair. Evidence is thin; medicine is the doctor’s call.' },
      { say: 'Not every twisted ankle needs an X-ray. Ottawa rules: image if the back edge or tip of either ankle bone is tender, or four steps are impossible.' },
      {
        say: 'Now tendons. A tendon is a rope of collagen. When it hurts from overuse, such as the Achilles of a runner, we call it tendinopathy.',
        board: {
          title: 'Tendinopathy',
          lines: [
            'Pain where the tendon works hardest, often at one spot',
            'Cause: load rose faster than the tendon could adapt',
            'Often not mainly “inflammation” (the old name tendinitis)',
            'Treatment: right-sized load, slowly raised',
          ],
        },
      },
      { say: 'Tendons adapt to load, but slowly, over weeks. Rest alone makes them weaker. Too much too soon makes them worse. The skill is finding the middle.' },
      { say: 'A common order: gentle holds first to calm pain, then slow heavy lifting, then fast and springy work like hopping, then the sport itself.' },
      {
        check: {
          ask: 'A man’s sore Achilles has been painful for weeks. His doctor has found no tear. What is the best general plan?',
          replies: ['Total rest until pain is zero', 'Stretch it hard every day', 'Load it gradually and raise the load over weeks', 'Wear a tight brace and stop walking'],
          right: 2,
          why: 'A tendon with tendinopathy needs graded load to adapt. Total rest weakens it, and hard stretching does not build it and can irritate it, mostly near the heel.',
        },
      },
      { say: 'How do you know the load is right? Many programs use pain as a guide: a little during exercise is fine, if it settles by the next morning.' },
      {
        lab: {
          title: 'An ankle after a twist',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing a soccer player whose ankle rolled four days ago. Take her history, then examine it.',
          steps: [
            {
              do: 'Ask how it happened',
              see: 'Priya says she landed on a teammate’s foot and the ankle rolled inward. She heard no crack, felt a sting on the outside, and walked off the field.',
            },
            {
              do: 'Look and feel',
              see: 'The outer ankle, in front of and below the bone, is puffy, bruised and tender. The back edge and tip of both ankle bones are not tender, nor are the key foot spots.',
            },
            {
              do: 'Apply the Ottawa ankle rules',
              ask: 'She walked four steps right after the injury and four in here. No bone tenderness at the key spots. Does she need an X-ray?',
              replies: [
                'Yes: any swelling means an X-ray',
                'No: she can bear weight and has no bone tenderness at the key spots',
                'Yes: any bruise means an X-ray',
              ],
              right: 1,
              why: 'With ankle pain, imaging is for tenderness at the back edge or tip of either ankle bone, or not being able to take four steps. Swelling and bruising alone do not count.',
            },
            {
              do: 'Draw the heel forward',
              see: 'You hold her shin and gently draw her heel forward, the anterior drawer test. It slides a little farther than the healthy side, and then it stops with a firm end.',
            },
            {
              do: 'Grade the injury',
              ask: 'The ligament is sore, the ankle is a bit loose but it stops. What grade?',
              replies: ['Grade 1: stretched, no looseness', 'Grade 3: completely torn, very loose', 'Grade 2: partly torn, mild looseness'],
              right: 2,
              why: 'Some looseness with a firm end point is a partial tear, grade 2. Grade 1 would show no extra looseness, and grade 3 would feel loose with no firm stop.',
            },
            {
              do: 'Plan the first week',
              ask: 'What is the first plan for the next few days?',
              replies: [
                'Complete bed rest for two weeks',
                'Protect it with a brace or tape, walk as pain allows, and keep moving gently',
                'Heavy stretching of the ankle today',
              ],
              right: 1,
              why: 'Early protection with early, pain-guided movement beats both rest and aggressive stretching. Load rises as the ligament matures.',
            },
          ],
          record: 'In your own words: how did you decide this ankle did not need an X-ray?',
          after: 'That was a real ankle exam. Most ankle sprains heal well with protection, then progressive loading.',
        },
      },
      {
        check: {
          ask: 'A runner’s tendon pain is 2/10 during the exercise and 3/10 afterward, and is back to its usual 1/10 the next morning. What do you do?',
          replies: ['Stop the program for a week', 'Keep the dose; the pain settled by morning', 'Cut the load in half right away', 'Add more weight every day'],
          right: 1,
          why: 'A little pain that settles by the next morning means the tendon coped with the load. You can hold it, and raise it slowly when sessions stay comfortable.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we load an injured tendon instead of resting it completely?',
          look: ['adapt', 'load', 'weak', 'gradual', 'rest'],
          model: 'A tendon gets stronger by adapting to load, slowly. Complete rest weakens it, but too much too soon overloads it. So we give it a dose it can handle and raise it gradually, watching how it feels the next morning.',
        },
      },
      { pause: PAUSE },
      { say: 'Same rule for every tissue: protect early, move early, load gradually. Next we apply it after joint replacement surgery.' },
    ],
    recap: [
      'A sprain is a ligament, a strain is a muscle or tendon. Grades run from 1 (stretched) to 3 (completely torn).',
      'Healing runs in three overlapping phases: inflammation, repair and remodeling. Early on, protect and keep moving gently.',
      'The Ottawa ankle rules help decide when an ankle needs an X-ray.',
      'Tendons are rehabilitated with graded load, guided by pain that settles by the next morning.',
    ],
    words: [
      { term: 'sprain', means: 'an injury to a ligament, the band joining bone to bone' },
      { term: 'strain', means: 'an injury to a muscle or its tendon' },
      { term: 'tendinopathy', means: 'a painful overuse problem of a tendon' },
      { term: 'remodeling', means: 'the last phase of healing, when new tissue matures under load' },
      { term: 'anterior drawer test', means: 'drawing the heel forward to check a ligament of the ankle' },
      { term: 'Ottawa ankle rules', means: 'a checklist to decide whether an injured ankle needs an X-ray' },
    ],
    homework: {
      deed: 'Look up the Ottawa ankle rules and apply them to a made-up case',
      how: 'Search for the Ottawa ankle rules (a free medical-school or hospital page works). Write the spots checked on the ankle and the foot, and the four-step rule. Then invent a twisted ankle and write whether it needs an X-ray and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pt301-2',
    title: 'Rehab after knee and hip surgery',
    minutes: 14,
    goals: [
      'Describe the early goals of rehab after a knee or hip replacement',
      'Apply weight-bearing orders, stair rules and hip precautions',
      'Recognize the warning signs that need the surgeon, or 911',
    ],
    steps: [
      {
        say: 'Walt will help today. A joint replacement swaps a worn-out joint surface for metal and plastic. The surgery takes an hour or two. Rehab takes months.',
        board: {
          title: 'PT 301 · Lesson 2: After joint surgery',
          lines: ['Early goals after a knee replacement', 'Hip precautions', 'Weight-bearing orders and stairs', 'Warning signs'],
        },
      },
      { say: 'One rule above all: the surgeon’s protocol rules. Approaches and bone differ, so what I teach is the usual pattern, not a recipe.' },
      {
        say: 'Rehab moves in overlapping phases. You protect and restart movement, then strengthen, then return to daily tasks and chosen activities.',
        board: {
          title: 'Phases after surgery',
          lines: [
            'Early (days to 2 weeks): swelling, motion, walking',
            'Strengthening (weeks 2 to about 8): muscle and balance',
            'Function (after that): stairs, work, hobbies',
            'Phases overlap; the surgeon’s protocol rules',
          ],
        },
      },
      { say: 'Patients usually stand and walk the day of surgery. Early movement lowers the risk of blood clots and stiffness, and it speeds recovery.' },
      { say: 'In a new knee, straightening comes first. A common target is full straightening, zero degrees, and about 90 degrees of bend in the first two weeks.' },
      { say: 'Why straightening first? A knee stuck a little bent makes every step cost more, and it can become permanent. Bending is easier to win back.' },
      { say: 'The quadriceps, the thigh muscle, often “shuts off” after surgery from swelling and pain. We wake it with a quad set: press the knee down and tighten.' },
      {
        check: {
          ask: 'A patient lifts a straight leg off the bed, but the knee bends about 10 degrees as the heel rises. What does that show?',
          replies: ['The hamstrings are too tight', 'The quadriceps cannot yet fully hold the knee straight', 'The new joint is loose', 'Nothing important'],
          right: 1,
          why: 'That is an extensor lag: the quadriceps cannot yet hold the knee fully straight against the leg’s weight. Quad sets and short-arc lifts target exactly that.',
        },
      },
      {
        say: 'Hips are different. After some replacements the ball can slip out, so patients follow precautions for a time. Which ones depends on the approach.',
        board: {
          title: 'Hip precautions (surgeon decides)',
          lines: [
            'Behind the hip (posterior): no bending past 90 degrees,',
            '  no crossing the legs, no turning the knee inward',
            'From the front (anterior): often avoid extension',
            '  and turning the leg outward; many have no limits',
            'Many surgeons now relax them. Always follow the order.',
          ],
        },
      },
      { say: 'Real life makes the 90-degree rule hard: low chairs, toilets, shoes, a dropped sock. Raised seats, a long reacher and a sock aid are the fix.' },
      {
        check: {
          ask: 'A patient with a posterior hip replacement drops his sock. What do you advise?',
          replies: ['Bend down quickly to get it', 'Cross his legs to reach it', 'Use a reacher or ask someone, staying within the hip precautions', 'Twist and reach'],
          right: 2,
          why: 'Reaching toward the floor bends the hip past 90 degrees. A reacher keeps the hip within the surgeon’s limits. Crossing the legs or twisting also break the posterior precautions.',
        },
      },
      {
        say: 'The surgeon also writes a weight-bearing order. Joint replacements are usually weight bearing as tolerated; some fracture repairs are not.',
        board: {
          title: 'Weight-bearing orders',
          lines: [
            'NWB: non-weight-bearing, no weight at all',
            'TTWB: touch-down, toes rest for balance only',
            'PWB: partial, a stated share of body weight',
            'WBAT: as tolerated, the patient decides by comfort',
            'FWB: full weight',
          ],
        },
      },
      { say: 'Stairs: up with the good, down with the bad. The strong leg lifts you up, and going down the operated leg goes first so the strong one can lower you.' },
      { say: 'Call the surgeon for a hot, swollen, tender calf, a fever, or a wound that opens or oozes. Sudden chest pain or breathlessness: call 911.' },
      {
        lab: {
          title: 'Stairs and the lag, with Walt',
          at: 1,
          intro: 'Come to the parallel bars. Walt will show you his early weeks, with a low step set between the bars. Priya will guard him with a gait belt.',
          steps: [
            {
              do: 'Watch him stand from the chair',
              see: 'Walt scoots forward and pushes up from the armrests, not by pulling on the bars. He stands, pauses to steady himself, then takes hold of the bars. His right knee is the new one.',
            },
            {
              do: 'Watch him climb a step',
              ask: 'Holding both bars, Walt faces the low step. Which leg goes up first?',
              replies: ['His left leg, the strong one', 'His right leg, the operated one', 'Whichever feels easier'],
              right: 0,
              why: 'Up with the good: the stronger leg lifts the body. The operated leg then follows.',
            },
            {
              do: 'Watch him step down',
              ask: 'Now he goes down again. Which leg goes first?',
              replies: ['His left leg, the strong one', 'His right leg, the operated one'],
              right: 1,
              why: 'Down with the bad: the operated leg steps down first, with his weight on the bars, while the strong leg bends to control the lowering.',
            },
            {
              do: 'Have him lift the leg on the mat',
              see: 'Walt lies back and raises his straight right leg. The knee bends about ten degrees as the heel rises. Priya writes “extensor lag 10” on his chart.',
            },
            {
              do: 'Pick the treatment',
              ask: 'What is the best exercise to address the lag?',
              replies: ['Quad sets and short-arc lifts over a towel roll', 'Long hamstring stretches', 'Rest until it goes away'],
              right: 0,
              why: 'The quadriceps must learn to hold the knee straight. Quad sets, then short-arc lifts over a roll, build that control without forcing the joint.',
            },
          ],
          record: 'In your own words: why does the operated knee need to straighten fully before it bends a long way?',
          after: 'Walt’s knee is the proof that boring daily exercises work. Weight-bearing, stairs and the lag are the details that make a good outcome.',
        },
      },
      {
        solve: {
          title: 'Partial weight bearing on a scale',
          prompt: 'A patient who weighs 180 pounds is ordered 50% partial weight bearing on the operated leg. She presses her foot down on a bathroom scale. What should the scale read, in pounds?',
          answer: 90,
          unit: 'pounds',
          hints: ['Half of her body weight is the most she may put on the leg.', '50% of 180 is 180 divided by 2.'],
          solution: '50% of 180 pounds is 0.50 × 180 = 90 pounds. She practices pressing until the scale reads about 90, and no more.',
          after: 'That is how we teach a patient what a number on the order feels like.',
        },
      },
      {
        note: {
          prompt: 'Write the warning signs after joint surgery, in your own words, and which ones mean calling 911 instead.',
          example: 'Call the surgeon: a hot, swollen, tender calf; fever; a wound that opens. Call 911: sudden chest pain or breathlessness.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what your hands and machines can add to exercise, and what they cannot.' },
    ],
    recap: [
      'After a knee replacement, full straightening and early bend come first, and the quadriceps must be woken up.',
      'Hip precautions depend on the surgical approach. The surgeon’s order always wins.',
      'Weight-bearing orders run from NWB to FWB. Stairs: up with the good, down with the bad.',
      'Call the surgeon for a hot swollen calf, fever or a draining wound. Sudden chest pain or breathlessness means 911.',
    ],
    words: [
      { term: 'extensor lag', means: 'the knee cannot fully straighten actively, though it can passively' },
      { term: 'quad set', means: 'pressing the knee down and tightening the thigh muscle' },
      { term: 'hip precautions', means: 'movements to avoid after a hip replacement, set by the surgeon' },
      { term: 'weight-bearing status', means: 'how much weight an operated leg is allowed to carry' },
      { term: 'gait belt', means: 'a belt around the patient’s waist used to steady them' },
      { term: 'blood clot (DVT)', means: 'a clot in a deep leg vein, a danger after surgery' },
    ],
    homework: {
      deed: 'Practice the stair rule and a quad set with a friend or relative',
      how: 'On a staircase with a rail, say “up with the good, down with the bad” and walk it as if your right leg were the weak one, while a friend watches. Then do 10 quad sets on the floor, holding each for 5 seconds. Write what you noticed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pt301-3',
    title: 'Manual therapy and modalities',
    minutes: 14,
    goals: [
      'Describe joint mobilization grades and when each is used',
      'Name what cold, heat, TENS and electrical stimulation do and their limits',
      'Screen a patient for safety before using hands or a machine',
    ],
    steps: [
      {
        say: 'Today is hands and machines. Both can help. Neither replaces exercise, and both can hurt a patient if you skip the safety check.',
        board: {
          title: 'PT 301 · Lesson 3: Manual therapy and modalities',
          lines: ['Joint mobilization and grades', 'Soft-tissue work', 'Cold, heat, TENS, stimulation', 'Safety screening first'],
        },
      },
      { say: 'Manual therapy is skilled use of your hands on joints and soft tissue. Its best use is to open a window of less pain or more motion for exercise.' },
      {
        say: 'Joint mobilization is gliding a joint’s surfaces by hand. We describe how big and how deep the movement is in five grades.',
        board: {
          title: 'Joint mobilization grades',
          lines: [
            'I: small movement at the start of the range',
            'II: large movement in the free part of the range',
            'III: large movement up to the stiff end of the range',
            'IV: small movement at the stiff end of the range',
            'V: quick small thrust (manipulation, needs specific training)',
          ],
        },
      },
      { say: 'Grades I and II ease pain. III and IV stretch a stiff joint into its end feel, the stop felt at the limit. Grade V, the “crack”, takes training.' },
      {
        check: {
          ask: 'A knee will not bend past 100 degrees, and the stiffness, not pain, is the problem. Which grade fits best?',
          replies: ['Grade I', 'Grade II', 'Grade III or IV', 'Grade V on day one'],
          right: 2,
          why: 'Stiffness needs movement into the resistance at the end of range, so grade III or IV. Grades I and II target pain. Grade V is a thrust, used selectively and only with specific training.',
        },
      },
      { say: 'Soft-tissue work includes massage, pressure on tender knots and stretching. It often brings short-term relief, and the relief fades without exercise.' },
      {
        say: 'Modalities are tools you add: cold, heat, electricity, sound. They support exercise and do not replace it, and each has a dose and a danger.',
        board: {
          title: 'Common modalities',
          lines: [
            'Cold: short-term pain relief; 10 to 15 minutes',
            'Heat: stiffness, sore muscles; about 15 to 20 minutes',
            'TENS: pain relief with a buzzing current',
            'NMES: current that makes a muscle contract',
            'Ultrasound: warmth from sound; weak evidence for most uses',
          ],
        },
      },
      { say: 'Cold numbs and may ease pain for a while, with a towel between the pack and the skin. Heat loosens stiff tissue, but not on a freshly swollen joint.' },
      { say: 'TENS sends small pulses through skin electrodes. The tingle can quiet pain signals. The patient should feel a strong, comfortable buzz, not a twitch.' },
      { say: 'NMES uses stronger current to make a muscle contract. After knee surgery it can help wake a quadriceps that will not fire, with voluntary exercise.' },
      { say: 'Ultrasound is the old standby, but studies show little or no added benefit for most problems. Ask what it adds beyond exercise.' },
      {
        check: {
          ask: 'An ankle was twisted yesterday. It is warm, swollen and bruised. A patient asks for a heat pack. What do you suggest?',
          replies: ['Heat, it feels good', 'Compression and protected movement, not heat', 'A hot bath and a stretch', 'Heat, then heavy exercise'],
          right: 1,
          why: 'Heat adds blood flow to a freshly swollen joint and can increase swelling. In the first days, protect it, compress it and keep it moving gently. Cold is optional, for comfort.',
        },
      },
      {
        say: 'Before any hands or machines, screen for contraindications, reasons not to treat. Ask, look and test every time; the risks are rare but serious.',
        board: {
          title: 'Screen before you treat',
          lines: [
            'Skin: broken, burned, infected, rash?',
            'Sensation: can they feel hot, cold, sharp?',
            'Red flags: suspected fracture, clot, cancer, infection',
            'Device: pacemaker or implanted electronics, pregnancy',
            'Ask, then explain what they should feel',
          ],
        },
      },
      {
        check: {
          ask: 'A patient with diabetes has numb feet and wants a hot pack on her foot. What is the safest response?',
          replies: ['Use a very hot pack so she can feel it', 'Apply the pack for an hour', 'Avoid heat, since she may not feel a burn', 'Heat is always safe'],
          right: 2,
          why: 'Numbness means she cannot feel a burn developing. Heat on skin with poor sensation or circulation can cause serious injury, so choose a safer approach.',
        },
      },
      {
        lab: {
          title: 'A stiff knee: the kneecap glide and TENS',
          at: 2,
          intro: 'Back to the treatment table. Walt’s knee is stiff and sore. Screen him, mobilize his kneecap, then set up the TENS.',
          steps: [
            {
              do: 'Screen him first',
              ask: 'Before touching the knee, what do you check?',
              replies: [
                'Skin, sensation and red flags such as a hot, swollen calf',
                'Nothing, since the doctor cleared him',
                'Only his pain number',
              ],
              right: 0,
              why: 'Every visit starts with a screen. A hot swollen calf is a possible clot, and you need to know about sensation and skin before using any hands-on work or a machine.',
            },
            {
              do: 'Position the knee',
              see: 'Walt lies back with his leg straight and relaxed. You cup the top edge of his kneecap with the heels of both hands and wait for him to let the muscle go.',
            },
            {
              do: 'Glide the kneecap downward',
              see: 'With slow, small pushes the kneecap slides toward his foot. Walt says it feels like a stretch, a 3 out of 10, not sharp. You keep to what he calls comfortable.',
            },
            {
              do: 'Re-measure the bend',
              ask: 'Walt bent to 105 degrees before and now reaches 110. What do you do before calling it a success?',
              replies: [
                'Declare it a cure',
                'Double the pressure',
                'Re-measure with the same method and see whether it holds next visit',
              ],
              right: 2,
              why: 'A 5-degree change is close to measurement error, as you learned with the goniometer. Test it again, and check at the next visit that the gain stays.',
            },
            {
              do: 'Set up the TENS',
              ask: 'You place the electrodes around the sore knee and turn the unit up slowly. How strong should the current be?',
              replies: [
                'A strong, comfortable tingle with no muscle twitching',
                'As high as he can stand',
                'Barely noticeable',
              ],
              right: 0,
              why: 'Conventional TENS is a strong but comfortable buzz without a muscle contraction. Too high is uncomfortable, and too low does little.',
            },
          ],
          record: 'In your own words: what three things did you check or measure before and after the treatment?',
          after: 'Screen, treat, reassess. That cycle, repeated every visit, is manual therapy done well.',
        },
      },
      {
        code: {
          title: 'Screening before a hot pack',
          kind: 'write',
          prompt: 'A new patient wants a hot pack on her sore low back. Write 3 to 6 sentences to a student colleague about what you check first, how long you apply it and what you tell the patient.',
          starter: '',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Checks skin', uses: '\\bskin\\b', flags: 'i' },
            { name: 'Checks sensation or feeling', uses: 'sensation|feel|numb', flags: 'i' },
            { name: 'Gives a time in minutes', uses: '\\bminutes?\\b', flags: 'i' },
            { name: 'Tells the patient to speak up if too hot', uses: 'too hot|burn|tell me|speak up|let me know', flags: 'i' },
          ],
          hints: [
            'Start with what you look at on the skin and what you test about sensation.',
            'Say how long, in minutes, and what the patient should tell you if the pack is uncomfortable.',
          ],
          solution: 'I would first check her skin for wounds or rash, and test whether she can feel hot and cold. I would ask about red flags like numbness or a fever. The pack goes on with a towel in between for about 15 to 20 minutes. I would tell her to speak up right away if it feels too hot or burns.',
          review: 'The professor looks for a skin check, a sensation check, a time limit and clear instructions to the patient about speaking up.',
          after: 'A short, clear screening note like that protects patients and shows a reader exactly what you did.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you choose cold, when heat, and when no modality at all?',
          example: 'Cold early after an injury or for pain. Heat for stiffness when there is no new swelling. No modality when the patient cannot feel the skin or a red flag is present.',
        },
      },
      { pause: PAUSE },
      { say: 'Tools and hands open the door. Exercise carries the patient through it. Next: deciding when someone is ready to go back to sport.' },
    ],
    recap: [
      'Joint mobilization has five grades: I and II for pain, III and IV for stiffness, V a thrust that takes specific training.',
      'Cold can ease pain for a while, and heat eases stiffness. Neither goes on skin that cannot feel.',
      'TENS is a strong, comfortable tingle; NMES makes a muscle contract; ultrasound has weak evidence for most uses.',
      'Screen skin, sensation, red flags and devices before every treatment, then reassess with the same measurement.',
    ],
    words: [
      { term: 'mobilization', means: 'hands-on gliding of a joint, graded I to V' },
      { term: 'modality', means: 'a tool such as cold, heat or electricity added to treatment' },
      { term: 'TENS', means: 'electrodes on the skin that send pulses to ease pain' },
      { term: 'NMES', means: 'electrical current strong enough to make a muscle contract' },
      { term: 'contraindication', means: 'a reason not to use a treatment because it could harm' },
      { term: 'end feel', means: 'what the examiner feels at the limit of a joint’s motion' },
    ],
    homework: {
      deed: 'Write a safety screening checklist for a heat or cold treatment',
      how: 'On one page, list five things to check before applying heat or cold: skin, sensation, the injury’s age, red flags and medical devices. Add how many minutes you would apply each and what you would tell the patient. Ask a nurse, trainer or relative to read it and tell you what is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pt301-4',
    title: 'Returning to sport safely',
    minutes: 14,
    goals: [
      'Explain why return to sport is judged by criteria, not just the calendar',
      'Calculate and interpret a limb symmetry index',
      'List the physical and mental checks before an athlete goes back',
    ],
    steps: [
      {
        say: 'Every athlete asks the same question: “When can I play?” A good answer is not a date. It is a set of tests the athlete passes.',
        board: {
          title: 'PT 301 · Lesson 4: Returning to sport',
          lines: ['Criteria, not just time', 'The limb symmetry index', 'Hop tests and movement', 'Confidence and a graded return'],
        },
      },
      { say: 'Healing times are minimums, not promises. A ligament graft or a repaired tendon may look fine on the calendar and still be weaker than the other side.' },
      {
        say: 'Three questions guide return to sport: can the tissue take it, can the body do it, and does the athlete trust it?',
        board: {
          title: 'Ready to return?',
          lines: [
            'Tissue: no pain, no swelling, full motion',
            'Strength: involved side at least 90% of the other',
            'Function: hop tests, landing and cutting well',
            'Mind: confident, not afraid',
          ],
        },
      },
      {
        say: 'We compare the injured side to the healthy side with the limb symmetry index, the LSI. It is a percentage.',
        board: {
          title: 'Limb symmetry index',
          lines: [
            'LSI = involved ÷ uninvolved × 100',
            'Example: hop 135 cm injured, 150 cm healthy',
            '135 ÷ 150 = 0.90, so LSI = 90%',
            'Commonly used goal: 90% or more',
            'Timed tests: use uninvolved ÷ involved (shorter is better)',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete hops 120 cm on the injured leg and 150 cm on the healthy one. Which statement is right?',
          replies: ['LSI is 125%, so she passes', 'LSI is 80%, so she is below the 90% goal', 'LSI is 30%, so she fails badly', 'LSI cannot be computed'],
          right: 1,
          why: '120 ÷ 150 = 0.80, so 80%. That is below the usual 90% goal. Dividing the healthy side by the injured side gives the wrong 125%.',
        },
      },
      { say: 'Common hop tests: a single hop, a triple hop, a crossover hop and a timed six-meter hop. Test both legs, in the same shoes, best of a few tries.' },
      { say: 'Distance is not enough. Watch the landing. A knee that drifts inward, a trunk that leans, or a stiff landing means the movement is not ready.' },
      { say: 'Tired movement matters too. Many faults appear late in practice, so test again after a hard session, not only fresh.' },
      { say: 'The mind matters. Many athletes fear re-injury, and fear changes how they move. A short questionnaire, such as the ACL-RSI, can measure it.' },
      {
        check: {
          ask: 'An athlete has 95% strength and hops well, but says, “I do not trust this knee.” What is the best next step?',
          replies: ['Clear her for full play today', 'Ignore it, since fear is not physical', 'Take her off sport for a year', 'Add graded, sport-like practice to rebuild trust before clearing'],
          right: 3,
          why: 'Fear and hesitation raise injury risk and lower performance. Graded exposure to sport-like drills gives confidence and lets you watch the movement.',
        },
      },
      {
        say: 'Return is a ladder, not a jump. Each step is passed before the next, and one new thing is added at a time.',
        board: {
          title: 'Return-to-sport ladder',
          lines: [
            'Walking, then jogging in a straight line',
            'Agility: cutting, jumping, changing direction',
            'Sport drills without contact',
            'Full practice with contact',
            'Competition, with a plan for minutes',
          ],
        },
      },
      { say: 'In one well-known ACL study, athletes who returned before nine months, or before passing strength and hop tests, had more knee re-injuries.' },
      { say: 'The decision is shared: the athlete, the surgeon, the therapist and the coach. Everyone looks at the same numbers, and nobody decides alone.' },
      {
        lab: {
          title: 'The hop test and an athlete’s card',
          at: 0,
          intro: 'Come over to the demonstration table. Priya has a tape measure on the floor and a testing card from a player eight months after surgery.',
          steps: [
            {
              do: 'Mark the floor',
              see: 'Priya lays a tape measure straight on the floor and marks a start line. She stands on one leg behind it, hands on hips, to show the test.',
            },
            {
              do: 'Watch one single hop',
              see: 'Priya, who is uninjured, hops as far as she can and lands on the same foot. She holds still for two seconds. The hop counts only if she holds the landing.',
            },
            {
              do: 'Read the athlete’s card',
              ask: 'On the card, the healthy leg hopped 150 cm and the operated leg hopped 126 cm. What is the LSI?',
              replies: ['84%', '119%', '76%'],
              right: 0,
              why: '126 ÷ 150 = 0.84, so 84%. Putting the healthy leg on top gives 119%, which would hide the deficit.',
            },
            {
              do: 'Decide',
              ask: 'Is she ready to go back to cutting sports?',
              replies: [
                'Yes: more than 80% is plenty',
                'Yes: eight months is enough time',
                'No: below 90%, so keep building strength and hopping',
              ],
              right: 2,
              why: 'The usual goal is at least 90% on the strength and hop tests. She is below it, and short of the nine months in the ACL study, so more rehab comes first.',
            },
            {
              do: 'Watch the landing on video',
              see: 'On the video her operated knee drifts inward as she lands, and her trunk leans to the side. You mark both on the card.',
            },
            {
              do: 'Interpret it',
              ask: 'What do the video findings add?',
              replies: [
                'They are normal and can be ignored',
                'Movement quality needs work even if the distances look fine',
                'They only matter in basketball',
              ],
              right: 1,
              why: 'Landing faults are a risk factor, whatever the distance. They go on the plan alongside strength and confidence.',
            },
          ],
          record: 'In your own words: why is a distance by itself not enough to clear an athlete?',
          after: 'Distance, symmetry and landing quality: three views of the same knee. Together they tell the real story.',
        },
      },
      {
        solve: {
          title: 'Quadriceps strength symmetry',
          prompt: 'A strength test shows the operated leg’s quadriceps pushing 78 pounds and the healthy leg 104 pounds. What is the limb symmetry index, in percent?',
          answer: 75,
          unit: 'percent',
          hints: ['LSI is the involved side divided by the uninvolved side, times 100.', '78 divided by 104 is 0.75.'],
          solution: 'LSI = 78 ÷ 104 × 100 = 75%. That is well below the usual 90% goal, so strengthening continues.',
          after: 'A number like 75% gives an athlete a clear, fair target.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we use tests instead of a date to clear an athlete?',
          look: ['criteria', 'tests', 'strength', 'risk', 'confidence'],
          model: 'People heal at different speeds, so a date can be too early. Tests of strength, hopping, landing and confidence show whether the athlete is ready, and clearing only after passing them lowers the chance of a re-injury.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the arc of orthopedic rehab: protect, restore motion, build strength, then return to sport on evidence. See you in PT 302.' },
    ],
    recap: [
      'Return to sport is based on criteria: no pain or swelling, full motion, strength, hopping, landing and confidence.',
      'LSI = involved ÷ uninvolved × 100, and 90% or more is a common goal. For timed tests, divide the healthy time by the injured time.',
      'Watch movement quality and fear, not only distances and numbers.',
      'The return is a ladder of steps, and the decision is shared with the athlete, surgeon and coach.',
    ],
    words: [
      { term: 'limb symmetry index (LSI)', means: 'injured side as a percentage of the healthy side' },
      { term: 'hop test', means: 'a single-leg jump measured for distance or time' },
      { term: 'return to sport', means: 'going back to training and play after an injury' },
      { term: 'graded exposure', means: 'adding the feared task in small steps to rebuild confidence' },
      { term: 're-injury', means: 'getting hurt again in the same place' },
      { term: 'ACL-RSI', means: 'a questionnaire about readiness and fear after ACL surgery' },
    ],
    homework: {
      deed: 'Do a single-leg hop test on yourself and compute the LSI',
      how: 'Warm up first. With a tape measure and a friend, mark a start line. Hop on one leg three times, landing on the same foot and holding still for two seconds, and write the best distance. Repeat on the other leg. Compute the LSI. If you are hurt or sore, skip this and use the numbers from the lesson.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A runner has a painful Achilles tendon with no tear. Pain is 2/10 during exercise and is back to baseline the next morning. What is the best plan?',
    replies: ['Stop all exercise for a month', 'Complete rest until the pain is zero', 'Keep the dose and raise it slowly over weeks', 'Add as much weight as possible'],
    right: 2,
    why: 'Tendons adapt to graded load. Pain that settles by morning means the dose is tolerable. Rest weakens the tendon and sudden big jumps overload it.',
  },
  {
    ask: 'A dancer’s hamstring muscle is partly torn. It is strained rather than sprained. Why?',
    replies: ['A strain involves a muscle or its tendon', 'It is a ligament injury', 'Sprains are always more serious', 'Strains happen only in bones'],
    right: 0,
    why: 'Sprains are ligament injuries, from bone to bone. Strains are injuries to muscle or its tendon.',
  },
  {
    ask: 'A patient has a posterior hip replacement. Which movement should she avoid in the early weeks, unless her surgeon says otherwise?',
    replies: ['Walking', 'Bending the hip past 90 degrees', 'Squeezing her thigh muscle', 'Wiggling her toes'],
    right: 1,
    why: 'After a posterior approach the hip is most at risk of slipping out when bent beyond 90 degrees, crossed over the midline or turned inward. The surgeon’s order governs.',
  },
  {
    ask: 'Walt is climbing stairs with a rail and a cane after a right knee replacement. Which leg goes up first?',
    replies: ['The operated right leg', 'The cane and the right leg together', 'The strong left leg', 'Either one, they are the same'],
    right: 2,
    why: 'Up with the good, down with the bad. The strong leg steps up first, then the cane and the operated leg follow. Going down, the cane and operated leg lead.',
  },
  {
    ask: 'A patient who weighs 200 pounds is ordered 25% partial weight bearing. About how much weight may he put on the leg?',
    replies: ['25 pounds', '75 pounds', '100 pounds', '50 pounds'],
    right: 3,
    why: '25% of 200 pounds is 50 pounds. He can practice with a bathroom scale until he feels what 50 pounds is like.',
  },
  {
    ask: 'A knee is stiff and will not bend. The problem is stiffness, not pain. Which mobilization would you use?',
    replies: ['Grade III or IV, into the resistance', 'Grade I only, far from the end of range', 'Grade II only, in the free range', 'No hands-on work, ever'],
    right: 0,
    why: 'Grades III and IV move into the stiff part of the range and aim to stretch it. Grades I and II are used mainly for pain.',
  },
  {
    ask: 'A patient with numb feet asks for a hot pack. What is the safest choice?',
    replies: ['A hot pack for 40 minutes', 'A very hot pack so he can feel it', 'Skip heat, since he may not feel a burn', 'Apply the pack and leave the room'],
    right: 2,
    why: 'Heat on skin that cannot feel heat can burn the patient without a warning. Skip it or choose a safer treatment.',
  },
  {
    ask: 'An ankle was twisted yesterday and is warm, swollen and bruised. Which choice is best?',
    replies: ['A heating pad and heavy stretching', 'A hot bath, then jumping', 'Wrapping it in plastic and sleeping', 'Compression and gentle, protected movement'],
    right: 3,
    why: 'Early on, protect the ankle, control swelling and keep it moving gently. Heat can increase swelling in the first days.',
  },
  {
    ask: 'An athlete’s injured single-leg hop is 144 cm and the healthy leg’s is 160 cm. What is the LSI?',
    replies: ['90%', '111%', '84%', '16%'],
    right: 0,
    why: '144 ÷ 160 = 0.90, so the LSI is 90%. It just meets the usual goal, but landing quality and confidence still need checking.',
  },
  {
    ask: 'An athlete passes strength and hop tests at 94%, but her landing shows the knee drifting inward and she is afraid to cut. What should happen?',
    replies: ['Clear her, since the numbers pass', 'Work on landing and graded sport drills before clearing', 'Stop sport for good', 'Tell her to ignore the fear'],
    right: 1,
    why: 'Movement quality and confidence are part of readiness. Numbers alone are not enough, so keep training and retest.',
  },
];
