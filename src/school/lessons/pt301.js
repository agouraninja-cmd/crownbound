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
      { say: 'That is the arc of orthopedic rehab: protect, restore motion, build strength, then return to sport on evidence. Next unit, you practice it all.' },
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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pt301-5',
    title: 'Examining an injured knee',
    minutes: 13,
    goals: [
      'Use the Ottawa knee rules to decide whether a knee needs an X-ray',
      'Run the common ligament and meniscus tests in a sensible order',
      'Read a cluster of findings instead of trusting one test',
    ],
    steps: [
      {
        say: 'Welcome to unit two: practice. In unit one you learned how tissues heal. Now you examine real injuries yourself, starting with the knee.',
        board: {
          title: 'PT 301 · Lesson 5: The injured knee',
          lines: ['History first, hands second', 'Ottawa knee rules', 'Ligament tests', 'Meniscus signs', 'A cluster, not one test'],
        },
      },
      { say: 'The history tells you most of the answer. Ask how it happened, whether it swelled fast, and whether the knee gives way or locks.' },
      {
        say: 'A few stories point strongly one way. Learn them, then let the exam confirm or overturn your guess.',
        board: {
          title: 'Stories that point somewhere',
          lines: [
            'Planted foot, pivot, a pop, fast swelling: think ACL',
            'Blow to the outside of the knee: think MCL',
            'Twist while bent, catching or locking: think meniscus',
            'Fall on a bent knee, onto the shin: think PCL',
          ],
        },
      },
      { say: 'Swelling within two hours usually means blood in the joint, often from a torn ACL or a fracture. Swelling the next day is more often a meniscus.' },
      {
        say: 'Before you test anything, ask whether a bone might be broken. The Ottawa knee rules answer that for adults after a knee injury.',
        board: {
          title: 'Ottawa knee rules: X-ray if any',
          lines: [
            'Age 55 or older',
            'Tenderness at the head of the fibula',
            'Tenderness only at the kneecap',
            'Cannot bend the knee to 90 degrees',
            'Cannot take 4 steps, at the time and in the clinic',
          ],
        },
      },
      {
        check: {
          ask: 'A 30-year-old twisted his knee. He walks in limping, bends to 120 degrees, and only the inner joint line is tender. Does he need an X-ray?',
          replies: ['Yes, every knee injury needs one', 'No, none of the five findings is present', 'Yes, because he limps'],
          right: 1,
          why: 'He is under 55, bends past 90, can bear weight, and has no fibula or isolated kneecap tenderness. The rules say no X-ray. A limp alone does not count.',
        },
      },
      { say: 'Now the ligaments. The Lachman test is the best single test for the ACL. The knee is bent about 20 to 30 degrees, and the patient relaxes.' },
      { say: 'You hold the thigh still with one hand and draw the shin forward with the other. A soft or mushy stop, or more slide than the other knee, is positive.' },
      {
        say: 'The other ligaments have their own tests. Always test the healthy knee first, so the patient knows what to expect and you know their normal.',
        board: {
          title: 'Ligament and meniscus tests',
          lines: [
            'ACL: Lachman (knee bent 20–30°), anterior drawer',
            'PCL: posterior drawer, a shin that sags back',
            'MCL: valgus stress at 0° and 30°',
            'LCL: varus stress at 0° and 30°',
            'Meniscus: joint line tenderness, McMurray, pain to squat',
          ],
        },
      },
      { say: 'Meniscus tests are weaker on their own. Joint line tenderness plus a history of catching plus pain at full bending is far more convincing together.' },
      {
        lab: {
          title: 'A knee after a pivot',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing a basketball player who planted, turned and felt a pop yesterday. Examine her knee.',
          steps: [
            {
              do: 'Take the history',
              see: 'Priya says she landed, pivoted and heard a pop. The knee swelled within an hour, and she could not finish the game. It felt like it shifted.',
            },
            {
              do: 'Look, feel and check the Ottawa rules',
              see: 'The knee is swollen. The kneecap and the head of the fibula are not tender. She bends to 100 degrees and, though she came on crutches, takes four steps on her own.',
            },
            {
              do: 'Lachman test, healthy knee first',
              see: 'The healthy knee stops firmly after a little slide. The injured knee slides farther, and the stop feels soft, like pulling on a loose rope.',
            },
            {
              do: 'Valgus stress at 30 degrees',
              see: 'The inner knee opens no more than the other side, with a firm end. She feels a slight pull but no sharp pain.',
            },
            {
              do: 'Put it together',
              ask: 'Pop, fast swelling, giving way, and a soft Lachman. What is most likely?',
              replies: ['An ACL tear', 'An MCL sprain', 'A kneecap fracture', 'Patellar tendinopathy'],
              right: 0,
              why: 'The story and a positive Lachman together point strongly to the ACL. The MCL test was normal, and the Ottawa rules found no sign of a fracture.',
            },
          ],
          record: 'In your own words: which findings convinced you, and which ones ruled things out?',
          after: 'That is a real knee exam. You refer her to an orthopedic doctor, who may order an MRI and discuss surgery or rehab alone.',
        },
      },
      {
        check: {
          ask: 'Why test the healthy knee before the injured one?',
          replies: ['To compare and to show the patient what to expect', 'Because the healthy knee is more likely torn', 'It is only a habit with no purpose'],
          right: 0,
          why: 'Normal looseness differs between people. The healthy knee is the patient’s own standard, and testing it first calms a nervous patient.',
        },
      },
      { say: 'If any test suggests a torn ligament, or the knee locks and will not straighten, the patient sees an orthopedic doctor. That is not a failure.' },
      { say: 'One more practical tool: tape. A tape measure around the knee shows swelling in centimeters, so you can see it go down week by week.' },
      {
        solve: {
          title: 'Swelling by tape measure',
          prompt: 'You measure around the middle of the kneecap. The injured knee measures 41.5 cm and the healthy knee 38.0 cm. How many centimeters larger is the injured knee?',
          answer: 3.5,
          tolerance: 0.05,
          unit: 'cm',
          hints: ['Subtract the healthy knee from the injured knee.', '41.5 − 38.0 = ?'],
          solution: '41.5 − 38.0 = 3.5 cm. Measure at the same landmark each visit, so next week’s number is a fair comparison.',
          after: 'A plain number beats “looks less swollen” in every chart.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a cluster of findings better than one positive test?',
          look: ['history', 'test', 'together', 'false', 'confirm'],
          model: 'Any single test can be wrong, falsely positive or falsely negative. When the history, the swelling and two or three tests all point the same way, the answer is much more likely right.',
        },
      },
      { pause: PAUSE },
      { say: 'You examined a knee from story to tests. Next time you write the dose of a loading program, down to the number of seconds.' },
    ],
    recap: [
      'Start with the history: a pop and fast swelling suggest the ACL; catching and locking suggest a meniscus.',
      'The Ottawa knee rules decide whether an adult knee needs an X-ray.',
      'Lachman is the best single ACL test. Always test the healthy knee first.',
      'Trust a cluster of findings, and refer when the knee needs a doctor’s eyes.',
    ],
    words: [
      { term: 'Lachman test', means: 'drawing the shin forward with the knee bent 20–30 degrees to test the ACL' },
      { term: 'Ottawa knee rules', means: 'five findings that decide whether an injured knee needs an X-ray' },
      { term: 'valgus stress', means: 'pushing the knee inward to test the inner ligament (MCL)' },
      { term: 'meniscus', means: 'a rubbery C-shaped cushion between the thigh bone and the shin bone' },
      { term: 'joint line', means: 'the gap you can feel between the thigh bone and the shin bone' },
      { term: 'effusion', means: 'swelling inside a joint' },
    ],
    homework: {
      deed: 'Make a one-page knee exam card from history to tests',
      how: '1. On paper or in a document, list the history questions: how it happened, a pop, how fast it swelled, giving way, locking. 2. Copy the five Ottawa knee rules. 3. List the tests for each ligament and the meniscus, with the knee angle. 4. Add one line: when to refer. Keep the card; you will use it again. Do not test anyone’s injured knee; that is a licensed clinician’s job.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pt301-6',
    title: 'Dosing a loading program',
    minutes: 13,
    goals: [
      'Write an exercise dose with sets, reps, load, tempo and rest',
      'Estimate a one-rep max safely and pick a training load from it',
      'Progress a tendon program with the pain-monitoring rule',
    ],
    steps: [
      {
        say: 'In lesson one you learned that tendons need load. Today you write the load down exactly, the way a good program does.',
        board: {
          title: 'PT 301 · Lesson 6: Dosing load',
          lines: ['The parts of a dose', 'Effort: RPE and reps in reserve', 'Estimating a one-rep max', 'Progressing a tendon'],
        },
      },
      { say: '“Do some calf raises” is not a dose. Another therapist should be able to read your plan and give the exact same session.' },
      {
        say: 'A full dose has five parts. Leave one out and the program changes without anyone noticing.',
        board: {
          title: 'A full dose',
          lines: [
            'Sets × reps (3 × 12)',
            'Load (body weight, 20 lb, a band color)',
            'Tempo (3 seconds up, 3 seconds down)',
            'Rest between sets (2 minutes)',
            'How often (3 days a week)',
          ],
        },
      },
      { say: 'Effort matters as much as weight. RPE is how hard a set feels, 0 to 10. Reps in reserve is how many more good reps you could have done.' },
      { say: 'An RPE of 10 means nothing more was possible. Rehab rarely needs that. Most good work sits a step or two below it.' },
      { say: 'Strength grows when sets are hard: about 7 or 8 out of 10, with two or three reps left in reserve. Easy sets mostly build endurance.' },
      {
        check: {
          ask: 'A patient finishes 3 × 12 leg presses and says she could easily have done 10 more each set. What does that tell you?',
          replies: ['The load is right for strength', 'The load is too light for strength', 'She should stop exercising'],
          right: 1,
          why: 'Ten reps in reserve means the sets were easy. For strength, raise the load until she has about two or three good reps left at the end.',
        },
      },
      {
        say: 'Testing a true one-rep max on an injured patient is unsafe. Instead we estimate it from a heavier set of several reps.',
        board: {
          title: 'Estimating a one-rep max',
          lines: [
            'Epley: 1RM ≈ weight × (1 + reps ÷ 30)',
            'Use a set of 10 or fewer good reps',
            'An estimate, not a promise',
            'Train strength at about 70–85% of it',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate a one-rep max',
          prompt: 'A patient does a single-leg press with 90 pounds for 10 good reps, then stops. Using the Epley formula, what is his estimated one-rep max, in pounds?',
          answer: 120,
          unit: 'pounds',
          hints: ['Epley: 1RM ≈ weight × (1 + reps ÷ 30).', '10 ÷ 30 = 0.333, so multiply 90 by 1.333.'],
          solution: '1RM ≈ 90 × (1 + 10 ÷ 30) = 90 × 1.333 = 120 pounds.',
          after: 'Good. Now pick his training load from it.',
        },
      },
      {
        solve: {
          title: 'Pick a training load',
          prompt: 'His estimated one-rep max is 120 pounds. You want sets at 75% of it. What load do you write in his plan, in pounds?',
          answer: 90,
          unit: 'pounds',
          hints: ['75% is 0.75.', '0.75 × 120 = ?'],
          solution: '0.75 × 120 = 90 pounds. That is his ten-rep weight, which makes sense: about 75% is a load most people lift about ten times.',
          after: 'Both numbers agree with each other. That is a good self-check.',
        },
      },
      {
        say: 'Notice the self-check you just did. If two numbers that should agree do not, find the mistake before the plan reaches a patient.' },
      {
        say: 'For a tendon, many programs move through stages. Each stage is passed by how the tendon responds, not by the calendar.',
        board: {
          title: 'Tendon loading stages',
          lines: [
            '1 Holds (isometrics), 30–45 seconds, to calm pain',
            '2 Slow heavy lifts, about 3 seconds up and 3 down',
            '3 Faster, springy work: hops, skipping',
            '4 Sport movements, then full training',
          ],
        },
      },
      { say: 'Slow heavy lifting has good evidence for knee and Achilles tendons. In one knee study it beat steroid shots at six months.' },
      { say: 'The pain-monitoring rule: pain during exercise up to about 5 out of 10 is acceptable, if it settles by the next morning and is not worse each week.' },
      {
        lab: {
          title: 'The single-leg heel raise test',
          at: 0,
          intro: 'Come to the demonstration table. Walt will do a heel raise test on each leg. It measures calf endurance and gives you a number to progress from.',
          steps: [
            {
              do: 'Set him up',
              see: 'Walt stands on one leg with fingertips on the table for balance only, knee straight. A metronome ticks so each rep is one second up and one down.',
            },
            {
              do: 'Count good reps on the right',
              see: 'He rises fully each time. At rep 22 the heel stops rising as high, and on rep 23 he cannot reach the full height. You stop the count.',
            },
            {
              do: 'Read the count',
              ask: 'When does a rep stop counting?',
              replies: ['When he says he is bored', 'When the heel no longer rises to full height or he loses the rhythm', 'Only when he falls'],
              right: 1,
              why: 'The test counts full-height reps in rhythm. When height or rhythm fails, the set ends. Counting sloppy reps makes the number meaningless.',
            },
            {
              do: 'Count the left',
              see: 'His left calf manages 28 full reps. Many healthy adults reach about 25 or more, so his right side is the weaker one.',
            },
          ],
          record: 'Write the two counts, and what would make next month’s test a fair comparison.',
          after: 'Now you have a baseline. A program without a baseline is a guess.',
        },
      },
      {
        check: {
          ask: 'During heel raises a runner’s Achilles is 3/10. The next morning it is 6/10, worse than usual. What do you change?',
          replies: ['Nothing, the dose is fine', 'Double the load', 'Lower the dose for the next session, then build again'],
          right: 2,
          why: 'Pain that is worse the next morning means the tendon did not cope with that load. Step back a little, then progress more slowly.',
        },
      },
      {
        note: {
          prompt: 'Write one complete dose for a calf exercise, with all five parts, the way you would hand it to a patient.',
          example: 'Seated calf raise, 20 lb, 3 × 15, 3 seconds up and 3 down, 2 minutes rest, 3 days a week.',
        },
      },
      { pause: PAUSE },
      { say: 'A precise dose is what lets you change one thing at a time. Next: the shoulder, which has rules of its own after surgery.' },
    ],
    recap: [
      'A dose has sets and reps, load, tempo, rest, and how often.',
      'For strength, sets should be hard: about 7 or 8 out of 10, with two or three reps in reserve.',
      'Estimate a one-rep max with Epley instead of testing it on an injured patient.',
      'Progress a tendon by its response: pain up to about 5/10 that settles by the next morning.',
    ],
    words: [
      { term: 'dose', means: 'the exact amount of exercise: sets, reps, load, tempo, rest and frequency' },
      { term: 'RPE', means: 'rating of perceived exertion: how hard a set feels, 0 to 10' },
      { term: 'reps in reserve', means: 'how many more good reps you could have done at the end of a set' },
      { term: 'one-rep max (1RM)', means: 'the most weight you can lift once with good form' },
      { term: 'isometric', means: 'a muscle contraction held without the joint moving' },
      { term: 'tempo', means: 'how many seconds each part of a rep takes' },
    ],
    homework: {
      deed: 'Test your own heel raises and write a dosed calf program',
      how: '1. If you have no leg injury, do the single-leg heel raise test on each leg: fingertips on a wall, one second up, one down, count full-height reps. Stop at any sharp pain. 2. Write both counts. 3. Write a two-exercise calf program for yourself with all five parts of a dose. If you are injured, write the program for a made-up runner instead.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pt301-7',
    title: 'The shoulder: cuff pain and cuff repair',
    minutes: 13,
    goals: [
      'Recognize rotator cuff related shoulder pain and the signs of a large tear',
      'Explain why exercise comes first for most shoulder pain',
      'Follow the usual protections after a rotator cuff repair',
    ],
    steps: [
      {
        say: 'Today the shoulder. It is the most mobile joint in the body, and it pays for that freedom with a lot of help from small muscles.',
        board: {
          title: 'PT 301 · Lesson 7: The shoulder',
          lines: ['The rotator cuff', 'Shoulder pain without surgery', 'Signs of a big tear', 'After a cuff repair'],
        },
      },
      {
        say: 'The rotator cuff is four muscles that hold the ball of the arm in its shallow socket while the big muscles move the arm.',
        board: {
          title: 'The rotator cuff (SITS)',
          lines: [
            'Supraspinatus: starts raising the arm to the side',
            'Infraspinatus: turns the arm out',
            'Teres minor: turns the arm out',
            'Subscapularis: turns the arm in',
          ],
        },
      },
      { say: 'Shoulder pain from the cuff is very common after age 40, and many cuffs have small tears with no pain at all. An MRI finding is not a diagnosis.' },
      { say: 'The classic sign is a painful arc: raising the arm to the side hurts in the middle, roughly 60 to 120 degrees, and eases above it.' },
      {
        check: {
          ask: 'A painter, 52, has a sore shoulder. Raising the arm to the side hurts between about 70 and 110 degrees, then eases. What does that suggest?',
          replies: ['A painful arc, typical of cuff-related pain', 'A broken collarbone', 'A dislocated shoulder', 'Nothing, the shoulder is normal'],
          right: 0,
          why: 'Pain in the middle of the arc, easing above it, is the painful arc. It fits rotator cuff related shoulder pain. It does not by itself prove a tear.',
        },
      },
      { say: 'For most of these patients, exercise is the first treatment. Strengthen the cuff and the shoulder blade muscles, and keep the load gradual.' },
      { say: 'Two large trials found that shaving bone for shoulder impingement worked no better than a sham surgery. That changed how surgeons think.' },
      {
        say: 'Some signs point to a large tear that may need a surgeon soon, especially after an injury in a younger, active person.',
        board: {
          title: 'Signs of a large cuff tear',
          lines: [
            'Sudden weakness after a fall or a heavy pull',
            'Cannot lift the arm, though it moves when helped',
            'Drop arm: cannot lower the arm slowly from the side',
            'Lag: cannot hold the arm turned out where you put it',
            'Refer to an orthopedic doctor promptly',
          ],
        },
      },
      { say: 'You do not order the scan or choose surgery. You notice the signs, explain them plainly, and send the patient to the right doctor.' },
      { say: 'Why promptly? A fresh tear in an active person repairs best early. Months later the muscle may shrink and the tear pull back.' },
      {
        say: 'After a cuff repair the stitched tendon is weakest in the first weeks. The usual pattern is protect, then move, then strengthen. The surgeon decides.',
        board: {
          title: 'After a cuff repair (typical)',
          lines: [
            'Weeks 0–6: sling; therapist moves the arm (passive)',
            'About weeks 6–12: patient moves it, helped then alone',
            'About week 12 on: strengthening, slowly building',
            'Full recovery often takes 6 to 12 months',
          ],
        },
      },
      { say: 'Passive means you or his other arm does the lifting, and the repaired muscles stay relaxed. The stitches are protected and the joint stays loose.' },
      {
        lab: {
          title: 'Three weeks after a cuff repair',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing a man three weeks after a rotator cuff repair. His protocol allows passive flexion to 120 degrees.',
          steps: [
            {
              do: 'Check the sling and the skin',
              see: 'The sling fits, the elbow sits at a right angle, and the small incisions are dry with no redness. He says his sleep is poor, which is common.',
            },
            {
              do: 'Move the arm up, passively',
              see: 'He lies on his back and relaxes. You lift the arm forward slowly, supporting the elbow. At 115 degrees he tenses a little, and you pause and breathe with him.',
            },
            {
              do: 'Respect the limit',
              ask: 'He relaxes and you could go further. The protocol says 120 degrees. What do you do?',
              replies: ['Push to 150 to get ahead', 'Go to about 120 and stop', 'Ask him to lift the arm himself the rest of the way'],
              right: 1,
              why: 'The protocol limit protects the healing tendon. Going past it, or having him lift it himself, puts stress on the repair before it can take it.',
            },
            {
              do: 'Answer his question',
              ask: 'He asks if he can carry the shopping bags with that arm, since it feels fine. What do you tell him?',
              replies: ['Yes, if it does not hurt', 'Not yet: no lifting with it until the surgeon clears it', 'Only heavy bags, light ones are pointless'],
              right: 1,
              why: 'Feeling fine is not the same as healed. Early lifting is a common cause of a repair pulling apart. The surgeon’s protocol decides when.',
            },
          ],
          record: 'In your own words: why is passive motion allowed early, but lifting is not?',
          after: 'Well done. Protecting a repair while keeping the joint moving is the whole art of these first weeks.',
        },
      },
      { say: 'At about six weeks the patient starts lifting the arm himself. Expect it to feel weak and shaky. That is normal, not a setback.' },
      {
        solve: {
          title: 'Shoulder motion as a share of normal',
          prompt: 'At week 10 his active shoulder flexion is 135 degrees. A typical full range is 180 degrees. What percent of the typical range does he have?',
          answer: 75,
          unit: 'percent',
          hints: ['Divide his range by the typical range.', '135 ÷ 180 = 0.75.'],
          solution: '135 ÷ 180 = 0.75, so 75%. Compare with his other shoulder too, since normal varies from person to person.',
          after: 'Good. His own other side is the fairest target of all.',
        },
      },
      {
        check: {
          ask: 'A 58-year-old with an MRI showing a small cuff tear has had mild pain for months but good strength. What is the usual first plan?',
          replies: ['Surgery right away', 'A strengthening program, reviewed over a few months', 'Total rest in a sling'],
          right: 1,
          why: 'Many such tears do well with exercise. Surgery is considered if strength and function do not improve, or the tear is large and new.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the three stages after a cuff repair, and why does the order matter?',
          look: ['protect', 'passive', 'active', 'strength', 'heal'],
          model: 'First the arm is protected in a sling and moved passively, so the stitched tendon heals without strain. Then the patient moves it himself. Last comes strengthening, once the tendon can take load. Rushing the order risks a re-tear.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the most useful skill of the unit: catching your own mistakes before they reach a patient.' },
    ],
    recap: [
      'The rotator cuff is four small muscles that hold the ball of the arm in its socket.',
      'A painful arc suggests cuff-related pain. Exercise is the first treatment for most of it.',
      'Sudden weakness, a drop arm or a lag sign after an injury means a prompt referral.',
      'After a repair: protect and move passively, then active motion, then strength, on the surgeon’s timeline.',
    ],
    words: [
      { term: 'rotator cuff', means: 'four muscles that hold the ball of the upper arm in the shoulder socket' },
      { term: 'painful arc', means: 'pain in the middle of raising the arm, roughly 60–120 degrees, that eases above' },
      { term: 'passive range of motion', means: 'motion produced by someone else while the patient’s muscles relax' },
      { term: 'drop arm sign', means: 'being unable to lower the arm slowly from the side; suggests a large cuff tear' },
      { term: 'protocol', means: 'the surgeon’s written plan of what is allowed and when' },
    ],
    homework: {
      deed: 'Summarize a real rotator cuff repair protocol in a one-page table',
      how: '1. Search for “rotator cuff repair rehabilitation protocol” and open one published by a hospital or university orthopedic department. 2. Make a table: weeks, what is allowed, what is not, and the goal to move on. 3. Underline anything that differs from the lesson, and note the source and date. Keep the page; protocols differ, and that is the lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pt301-8',
    title: 'Catching mistakes and checking your work',
    minutes: 14,
    goals: [
      'Name the mistakes that most often derail an orthopedic rehab plan',
      'Spot the warning signs that mean stop and call a doctor',
      'Check progress with a real outcome measure and an honest note',
    ],
    steps: [
      {
        say: 'Last lesson of practice. Everyone makes mistakes. Good therapists build habits that catch them before a patient pays for them.',
        board: {
          title: 'PT 301 · Lesson 8: Check your work',
          lines: ['The usual mistakes', 'Warning signs: stop and call', 'Measuring real change', 'A note someone can trust'],
        },
      },
      {
        say: 'These are the mistakes I have seen most in twenty-five years. Several of them I made myself.',
        board: {
          title: 'The usual mistakes',
          lines: [
            'Progressing by the calendar, not by the patient',
            'Changing three things at once',
            'Ignoring how it felt the next morning',
            'Jumping the load too far in one step',
            'Measuring a different way each visit',
          ],
        },
      },
      { say: 'Change one thing at a time. If you add weight, a new exercise and a run on the same day and the knee swells, you will not know why.' },
      { say: 'Raise load in small steps: one more set, or roughly ten percent more weight. Then wait for the next-day answer before the next step.' },
      {
        check: {
          ask: 'On Monday you added a new exercise, raised the weight and started jogging. On Tuesday the knee is swollen. What was the real mistake?',
          replies: ['Jogging is always wrong', 'Changing several things at once', 'Checking the knee on Tuesday'],
          right: 1,
          why: 'With three changes at once you cannot tell which caused the swelling. Change one thing, then watch the response.',
        },
      },
      {
        say: 'Some problems are not yours to treat. Learn these by heart. Stop the session and get a doctor involved.',
        board: {
          title: 'Stop and call',
          lines: [
            'Calf swollen, warm, tender: possible clot (DVT)',
            'Fever, spreading redness, wound oozing: infection',
            'Pain far beyond the injury, worse on stretch: compartment',
            'New bone pain at one spot, worse with each hop: fracture',
            'Chest pain or sudden breathlessness: call 911',
          ],
        },
      },
      { say: 'Compartment syndrome is pressure building inside a muscle compartment, often after a fracture. It is an emergency; the patient goes to the ER now.' },
      { say: 'Never massage a calf you suspect has a clot. Stop, keep the patient still, and call the surgeon or doctor the same day.' },
      {
        lab: {
          title: 'Walt’s calf',
          at: 1,
          intro: 'Come to the parallel bars. Walt is twelve days after his knee replacement. Before he walks, he mentions his calf.',
          steps: [
            {
              do: 'Ask about the calf',
              see: 'Walt says his right calf, on the operated side, has ached for two days and feels tight. He thought it was from the exercises.',
            },
            {
              do: 'Look and compare both calves',
              see: 'The right calf looks fuller than the left. It is warm to the back of your hand and tender when you press gently. He has no chest pain and breathes easily.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right action now?',
              replies: [
                'Massage the calf to loosen it',
                'Stop the session, keep him resting and contact his surgeon today',
                'Walk him harder to improve the circulation',
              ],
              right: 1,
              why: 'Swelling, warmth and tenderness in the calf after surgery can be a blood clot. It needs a doctor today. Massage or hard exercise could move a clot.',
            },
            {
              do: 'Tell him when to call 911',
              see: 'You tell Walt and his daughter: if he gets chest pain, sudden shortness of breath or coughs blood, call 911 at once. You write it down for them.',
            },
          ],
          record: 'Write the three findings that made you stop, and who you told.',
          after: 'Good. Stopping was the treatment today. Walt’s scan will decide what comes next.',
        },
      },
      { say: 'Notice the order: you asked, you looked, you compared both sides, then you acted. That order catches most problems.' },
      { say: 'Now measuring real change. A questionnaire shows what the patient can do in life, not only on your table.' },
      {
        say: 'The Lower Extremity Functional Scale, the LEFS, has twenty daily tasks, each scored 0 to 4. The total runs from 0 to 80; higher is better.',
        board: {
          title: 'The LEFS',
          lines: [
            '20 tasks, 0 (extreme difficulty) to 4 (none)',
            'Total 0–80, higher is better',
            'A real change: about 9 points or more',
            'Smaller changes may be noise',
          ],
        },
      },
      {
        solve: {
          title: 'Is the change real?',
          prompt: 'A patient scored 38 on the LEFS at the start and 52 four weeks later. By how many points did she improve?',
          answer: 14,
          unit: 'points',
          hints: ['Subtract the first score from the second.', '52 − 38 = ?'],
          solution: '52 − 38 = 14 points. That is more than about 9 points, so the change is likely real and meaningful to her.',
          after: 'Fourteen points is a change she can feel on the stairs, not just a number.',
        },
      },
      {
        check: {
          ask: 'Another patient went from 44 to 48 on the LEFS. What do you write?',
          replies: ['A large, meaningful improvement', 'A 4-point change, within the range that may be noise; keep tracking', 'He got worse'],
          right: 1,
          why: 'Four points is below the roughly 9 points needed for a meaningful change. Say so honestly and keep measuring.',
        },
      },
      { say: 'Use the same form every time, and the same conditions. A questionnaire filled out in a rush at the door is not comparable.' },
      { say: 'Last, the note. A vague note hides mistakes. A note with numbers, a pain response and a plan lets the next therapist catch what you missed.' },
      {
        code: {
          title: 'Rewrite a vague note',
          kind: 'write',
          prompt: 'Rewrite this progress note so another therapist could trust it: give numbers, the pain response, and the plan for next visit.',
          starter: 'Pt doing better. Increased exercises.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Gives a pain response', uses: 'pain|/10', flags: 'i' },
            { name: 'Says what is planned next', uses: '\\bnext\\b|\\bplan\\b', flags: 'i' },
            { name: 'Drops the vague “doing better”', lacks: 'doing better', flags: 'i' },
          ],
          hints: [
            'Say what changed in numbers: degrees, reps, pounds or a score.',
            'Add how it felt during and the next morning, and one line starting “Plan:”.',
          ],
          solution: 'Knee flexion 105 to 112 degrees since last week. Leg press raised from 60 to 70 lb, 3 × 10. Pain 3/10 during, back to 1/10 by the next morning. LEFS 38 to 52. Plan: keep the load next visit, add step-ups if the next-morning pain stays at 1/10.',
          review: 'Numbers for what changed, a during and next-morning pain response, and a specific plan.',
          after: 'Now that is a note the next therapist can act on.',
        },
      },
      {
        note: {
          prompt: 'Which of the usual mistakes are you most likely to make, and what habit will catch it?',
          example: 'I would progress by the calendar. I will check the next-morning response before every change.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit you go on the job: a real clinic, real paperwork, real people waiting for your answer.' },
    ],
    recap: [
      'Progress by the patient’s response, change one thing at a time, and raise load in small steps.',
      'A swollen warm calf, fever and spreading redness, or pain far beyond the injury: stop and call a doctor.',
      'Outcome measures like the LEFS show real change; about 9 points or more is meaningful.',
      'A note with numbers, a pain response and a plan lets others catch your mistakes.',
    ],
    words: [
      { term: 'DVT', means: 'deep vein thrombosis: a blood clot in a deep vein, often of the calf' },
      { term: 'compartment syndrome', means: 'dangerous pressure inside a muscle compartment; an emergency' },
      { term: 'LEFS', means: 'Lower Extremity Functional Scale: 20 daily tasks, scored 0–80' },
      { term: 'outcome measure', means: 'a standard test or questionnaire that tracks a patient’s change' },
      { term: 'minimal clinically important difference', means: 'the smallest change that matters to the patient' },
    ],
    homework: {
      deed: 'Fill out the LEFS for yourself and write an honest progress note',
      how: '1. Find the Lower Extremity Functional Scale form online (it is free to view). 2. Score it for yourself today and write the total. 3. Write a short progress note for a made-up patient whose score went from 30 to 45, with numbers, a pain response and a plan. 4. Add your own “stop and call” list on the back.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pt301-9',
    title: 'On the job: the first visit at a clinic',
    minutes: 14,
    goals: [
      'Walk through an outpatient orthopedic evaluation from intake to plan of care',
      'Write measurable goals with a number and a date',
      'Explain the plan to the patient and to the insurer in plain terms',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Most of you will start in an outpatient orthopedic clinic. Today is a normal Tuesday there.',
        board: {
          title: 'PT 301 · Lesson 9: The first visit',
          lines: ['The case: Dana’s ankle', 'The intake and the evaluation', 'Goals with numbers and dates', 'The plan of care'],
        },
      },
      { say: 'Your patient is Dana, 34, an office worker who plays weekend volleyball. She sprained her right ankle three weeks ago. It still gives way on stairs.' },
      { say: 'In the U.S., every state lets patients see a PT without a referral in some form, but the limits differ. Check your state, and check her insurance.' },
      {
        say: 'Before she is in the room, she has filled in the clinic’s intake form and a questionnaire. Read them first; they shape your questions.',
        board: {
          title: 'What is waiting in the chart',
          lines: [
            'Intake form: history, medicines, other conditions',
            'Red flag questions: fever, night pain, weight loss',
            'Outcome measure: the LEFS (she scored 41 of 80)',
            'Her own goal: “play volleyball without the ankle rolling”',
          ],
        },
      },
      {
        say: 'The evaluation follows the same order every time. It is how the clinic, the insurer and the next therapist find things in your note.',
        board: {
          title: 'The evaluation, in order',
          lines: [
            'History and her goals',
            'Systems review and red flag screen',
            'Tests and measures: motion, strength, balance',
            'Assessment: what is wrong and why',
            'Plan of care: goals, treatment, how often, how long',
          ],
        },
      },
      {
        lab: {
          title: 'Dana’s ankle, three weeks on',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing Dana today. Measure what you need for the plan of care.',
          steps: [
            {
              do: 'Measure ankle motion',
              see: 'Her right ankle bends up 8 degrees, the left 15. Pointing down is about equal. The outer ankle is a little puffy but no longer bruised.',
            },
            {
              do: 'Single-leg balance, eyes open',
              see: 'On the left she stands the full 30 seconds easily. On the right she wobbles and touches down at 12 seconds.',
            },
            {
              do: 'Single-leg heel raises',
              see: 'Left: 26 full reps. Right: 15, and she says the outside of the ankle aches by the end.',
            },
            {
              do: 'Write the assessment',
              ask: 'Which assessment fits these findings best?',
              replies: [
                'Healed; discharge today',
                'Grade 2 sprain recovering, with lost motion, balance and calf strength',
                'A broken ankle that needs a cast',
              ],
              right: 1,
              why: 'She bears weight, has no bone tenderness, and shows specific deficits you can treat: stiffness, poor balance and a weak calf. Those become her goals.',
            },
          ],
          record: 'List Dana’s three deficits with their numbers, right and left.',
          after: 'Good. Every deficit you measured today is a goal you can check at the next visit.',
        },
      },
      { say: 'Notice that every finding has two numbers, right and left. Her own healthy ankle is the target, not a chart of averages.' },
      { say: 'Now goals. A goal names what she will do, how well, and by when. If you cannot check it with a number or a task, it is a wish.' },
      {
        check: {
          ask: 'Which is a well-written goal for Dana?',
          replies: [
            'Improve ankle strength',
            'In 6 weeks: 30 seconds on the right leg and 25 heel raises, back at volleyball',
            'Feel more confident',
          ],
          right: 1,
          why: 'It has a time, a number you can test, and it ties to what she wants to do. The others cannot be checked.',
        },
      },
      {
        code: {
          title: 'Write Dana’s goals',
          kind: 'write',
          prompt: 'Write one short-term goal and one long-term goal for Dana. Each needs a time in weeks and a number you can test.',
          starter: 'Dana will get better and stronger.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Gives times in weeks', count: '\\bweeks?\\b', min: 2, flags: 'i' },
            { name: 'Has at least three numbers', count: '\\d+', min: 3 },
            { name: 'Ties a goal to her sport or daily life', uses: 'volleyball|stairs|jump|walk', flags: 'i' },
            { name: 'Avoids the vague “get better”', lacks: 'get better', flags: 'i' },
          ],
          hints: [
            'Short-term: in about 3 weeks, a balance time or ankle angle.',
            'Long-term: in about 6 weeks, a heel raise count and a return to volleyball practice.',
          ],
          solution: 'In 3 weeks, Dana will stand on her right leg for 20 seconds with eyes open and bend the ankle up 12 degrees. In 6 weeks, she will do 25 right heel raises and return to volleyball practice with no giving way.',
          review: 'Each goal is measurable, timed, and tied to her life.',
          after: 'Those goals will tell you, and her insurer, exactly when she is done.',
        },
      },
      {
        say: 'The plan of care puts it together: the diagnosis, the goals, the treatment, how often and for how long. Many insurers want it signed.',
        board: {
          title: 'Dana’s plan of care',
          lines: [
            'Treatment: balance, calf and hip strength, ankle motion',
            'Hops and cutting drills late, before volleyball',
            'Home program, three days a week',
            'Clinic visits: 2 a week for 6 weeks',
            'Recheck the LEFS and the tests at week 3 and week 6',
          ],
        },
      },
      { say: 'In the U.S., Medicare and some other plans need a physician or similar provider to sign the plan of care. The clinic’s front desk usually tracks it.' },
      {
        solve: {
          title: 'Visits to schedule',
          prompt: 'Dana’s plan of care is 2 visits a week for 6 weeks. Her insurance has approved 10 visits so far. How many more visits must the clinic ask the insurer to approve?',
          answer: 2,
          unit: 'visits',
          hints: ['First find the total: 2 visits a week × 6 weeks.', '12 planned minus 10 approved.'],
          solution: '2 × 6 = 12 visits planned. 12 − 10 = 2 more visits to request, with a short progress report showing why they are needed.',
          after: 'Paperwork like this is part of the job. Doing it on time keeps the patient’s care going.',
        },
      },
      { say: 'Last, you tell Dana the plan in plain words: what is wrong, what you will do, what she does at home, and how you will both know it is working.' },
      { say: 'Then give her the home program on paper or in an app, with every dose written out. Show each exercise once, and watch her do it.' },
      { say: 'Ask her to say it back. If she can tell you the plan, she will follow it. If she cannot, explain it again more simply.' },
      {
        check: {
          ask: 'Dana asks, “Will I be able to play in the tournament in four weeks?” What is the honest answer?',
          replies: [
            '“Definitely, I promise.”',
            '“Maybe. We will retest at week 3, and the tests, not the calendar, will tell us.”',
            '“No, never again.”',
          ],
          right: 1,
          why: 'You cannot promise a date. You can promise a clear test, and a straight answer when the numbers come in.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does every evaluation end with measurable goals?',
          look: ['measure', 'goal', 'progress', 'insurance', 'discharge'],
          model: 'Measurable goals show the patient, the next therapist and the insurer whether she is improving, why visits are needed, and when she is ready to be discharged.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a real first visit. Next time we leave the clinic for a high school field, where your patient is a whole team.' },
    ],
    recap: [
      'Read the intake and questionnaire first; screen for red flags before testing.',
      'The evaluation runs history, systems review, tests and measures, assessment, plan of care.',
      'Goals name a task, a number and a date, tied to what the patient wants.',
      'Direct access and insurance rules differ: in the U.S., check your state and the patient’s plan.',
    ],
    words: [
      { term: 'outpatient clinic', means: 'a clinic where patients visit and go home the same day' },
      { term: 'plan of care', means: 'the written plan: diagnosis, goals, treatment, frequency and duration' },
      { term: 'direct access', means: 'seeing a physical therapist without a doctor’s referral' },
      { term: 'assessment', means: 'the therapist’s judgment of what is wrong and why' },
      { term: 'authorization', means: 'an insurer’s approval for a number of visits' },
    ],
    homework: {
      deed: 'Look up your state’s direct access rule and write a sample plan of care',
      how: '1. Use the APTA’s direct access page or your state PT board’s website and write, in two sentences, what your state allows. 2. Write a one-page plan of care for a made-up patient with an ankle sprain: three measured deficits, two goals with numbers and dates, treatment, and visits per week for how many weeks. 3. Save it with your exam card.',
      link: 'https://www.apta.org/advocacy/issues/direct-access-advocacy',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pt301-10',
    title: 'On the job: keeping a team healthy',
    minutes: 13,
    goals: [
      'Describe the injury prevention warm-ups with the best evidence',
      'Teach a Nordic hamstring exercise safely',
      'Answer a coach in a clear, professional email',
    ],
    steps: [
      {
        say: 'Today you are on a high school field. A soccer coach has emailed the clinic: three girls tore an ACL last season. Can we help?',
        board: {
          title: 'PT 301 · Lesson 10: A team',
          lines: ['The coach’s request', 'Warm-ups that prevent injuries', 'The Nordic hamstring exercise', 'The emergency plan', 'Your reply'],
        },
      },
      { say: 'Prevention is quieter work than surgery rehab, but it may help more people. Every injury that never happens is a whole season saved.' },
      { say: 'Young female athletes in pivoting sports tear the ACL more often than young men, several times as often in some sports. Training can lower that risk.' },
      {
        say: 'The best-known program is the FIFA 11+, a free warm-up. It replaces the usual warm-up, so it costs the team no extra time.',
        board: {
          title: 'The FIFA 11+ warm-up',
          lines: [
            'About 20 minutes, before every practice',
            'Part 1: running drills with partner contact',
            'Part 2: strength, balance, jumping (6 exercises)',
            'Part 3: faster running and cutting',
            'At least twice a week to work',
          ],
        },
      },
      { say: 'In studies, teams that did it regularly had roughly a third fewer injuries. Teams that did it only now and then got far less benefit.' },
      {
        check: {
          ask: 'A coach says, “We tried that warm-up for two weeks, did it once a week, and still had injuries.” What is the best reply?',
          replies: [
            'The program does not work',
            'Its benefit comes from doing it at least twice a week, all season',
            'Stop warming up altogether',
          ],
          right: 1,
          why: 'The studies that showed fewer injuries had teams doing it regularly. Doing it rarely, or for two weeks, is not the program that was tested.',
        },
      },
      {
        say: 'The coach also mentions hamstring strains. For those, one exercise stands out: the Nordic hamstring exercise.',
        board: {
          title: 'The Nordic hamstring exercise',
          lines: [
            'Kneel; a partner holds the ankles down',
            'Lower slowly, body straight, braking with the hamstrings',
            'Catch yourself with the hands; push back up',
            'Start small: about 2 sets of 5',
            'Expect soreness the first week',
          ],
        },
      },
      { say: 'It works the hamstrings while they lengthen under load, which is exactly when a sprinter’s hamstring tears.' },
      {
        lab: {
          title: 'Teaching the Nordic hamstring exercise',
          at: 0,
          intro: 'Come to the demonstration table. I will kneel on the mat and you will hold my ankles. Then you coach me through it.',
          steps: [
            {
              do: 'Set up the partner',
              see: 'I kneel upright on a pad. You kneel behind me and hold both ankles firmly down with your hands, your weight over them.',
            },
            {
              do: 'Lower slowly',
              see: 'I keep a straight line from knee to head and lean forward slowly, braking with my hamstrings. Near the floor I catch myself with my hands, like a push-up.',
            },
            {
              do: 'Choose a starting dose',
              ask: 'This is a high school team new to the exercise. What is a sensible first week?',
              replies: ['5 sets of 12, every day', 'About 2 sets of 5, once or twice a week', 'As many as possible until they cannot stand'],
              right: 1,
              why: 'The exercise causes heavy soreness at first. Starting small, then adding sets and reps over weeks, is how the programs in the studies began.',
            },
            {
              do: 'Warn about soreness',
              see: 'You tell the players to expect sore hamstrings for a few days the first week, that it fades as they adapt, and to report sharp pain, not soreness.',
            },
          ],
          record: 'Write the setup, the starting dose, and what you tell players about soreness.',
          after: 'Good. In studies, programs with this exercise cut hamstring injuries by about half.',
        },
      },
      {
        say: 'Prevention is also about the bad day. Every team needs an emergency action plan, written down and practiced before the season.',
        board: {
          title: 'Emergency action plan',
          lines: [
            'Who calls 911, and who meets the ambulance',
            'Where the AED is, and who is trained in CPR',
            'The field’s address and the gate to open',
            'Emergency contacts for every player',
            'Rehearse it at least once a season',
          ],
        },
      },
      { say: 'In the U.S., many high schools employ a certified athletic trainer, who is often the first on the field. Work with them; they know the team.' },
      { say: 'And these are minors. Their parents consent to care, and you share health details only with those who need them, not with the whole team.' },
      {
        check: {
          ask: 'The coach asks you to tell the team which player has a weak knee so they can protect her in drills. What do you do?',
          replies: [
            'Announce it at practice',
            'Talk with the player and her parents; share only what they agree to and what is needed',
            'Post it on the team chat',
          ],
          right: 1,
          why: 'Her health information is private. Share it only with permission and only as much as the coach needs to keep her safe.',
        },
      },
      {
        solve: {
          title: 'How often was it done?',
          prompt: 'The plan was the warm-up twice a week for a 12-week season. The coach’s log shows 18 sessions done. What percent of the planned sessions was that?',
          answer: 75,
          unit: 'percent',
          hints: ['Planned: 2 sessions × 12 weeks.', '18 ÷ 24 = ?'],
          solution: '2 × 12 = 24 planned. 18 ÷ 24 = 0.75, so 75%. Report it to the coach; regular use is what makes the program work.',
          after: 'Tracking how often the program is done is as important as choosing it.',
        },
      },
      { say: 'If the numbers are low, ask why before you blame the program. Often the warm-up is too long for the field time, and a shorter version gets done.' },
      { say: 'Now your reply. A coach is busy. Lead with the answer, give two or three concrete steps, and offer a time to meet.' },
      {
        note: {
          prompt: 'Draft the first three sentences of your email to the coach: the answer, the first step, and an offer to meet.',
          example: 'Yes, we can help. I suggest starting the free FIFA 11+ warm-up at every practice. Could I come to Thursday’s practice to teach it?',
        },
      },
      { pause: PAUSE },
      { say: 'Prevention, a plan for emergencies, privacy, and a clear email. That is the job. Next: a patient after ACL surgery, and a report to the surgeon.' },
    ],
    recap: [
      'Warm-ups like the FIFA 11+, done at least twice a week, cut injuries by roughly a third.',
      'The Nordic hamstring exercise cuts hamstring strains by about half; start with a small dose.',
      'Every team needs a written, rehearsed emergency action plan, with the AED located.',
      'Players’ health details are private; with minors, the parents consent.',
    ],
    words: [
      { term: 'FIFA 11+', means: 'a free 20-minute injury prevention warm-up for soccer and other field sports' },
      { term: 'Nordic hamstring exercise', means: 'kneeling and lowering the body slowly while a partner holds the ankles' },
      { term: 'emergency action plan', means: 'a written plan for who does what in a serious injury' },
      { term: 'athletic trainer', means: 'a certified health professional who cares for athletes on site' },
      { term: 'AED', means: 'automated external defibrillator: a device that can restart a stopped heart' },
    ],
    homework: {
      deed: 'Write a real email to a coach proposing an injury prevention warm-up',
      how: '1. Watch the free FIFA 11+ videos or read its manual. 2. Write a short email to a coach you know, or a made-up one: the answer, the warm-up, how often, how you will track it, and an offer to meet. Write it as a student pointing to a free public program, not as anyone’s therapist, and suggest the team’s athletic trainer or a PT lead it. 3. Add a one-page emergency action plan checklist for their field. Send it if the coach wants it; otherwise keep it as a sample.',
      link: 'https://www.fifamedicalnetwork.com/lessons/prevention-fifa-11/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pt301-11',
    title: 'On the job: an ACL patient and the surgeon',
    minutes: 14,
    goals: [
      'Follow an ACL reconstruction protocol by milestones, not just weeks',
      'Grade knee swelling with the stroke test',
      'Write a short progress report to the surgeon',
    ],
    steps: [
      {
        say: 'Today’s patient is Jordan, 19, a college soccer player six weeks after an ACL reconstruction. His surgeon wants a progress report.',
        board: {
          title: 'PT 301 · Lesson 11: After ACL surgery',
          lines: ['The protocol and its milestones', 'Measuring swelling', 'Quadriceps strength', 'The report to the surgeon'],
        },
      },
      { say: 'In the surgery a new ligament, the graft, is made from a piece of his own tendon, usually from the kneecap tendon, the hamstrings or the quadriceps.' },
      { say: 'The graft is weakest in the first months while it is rebuilt by the body. The knee may feel normal long before the graft is.' },
      {
        say: 'Most protocols move by milestones. You do not move on until the knee earns it, whatever the calendar says.',
        board: {
          title: 'ACL milestones (typical)',
          lines: [
            'Early: full straightening, quad firing, little swelling',
            'Walking without crutches, no limp',
            'Running: often 3+ months, with no swelling and good strength',
            'Jumping and cutting: later, after hop testing',
            'Sport: 9 months or more, and all tests passed',
          ],
        },
      },
      { say: 'Your copy of the protocol comes from the surgeon’s office. Keep it in the chart and read it before every progression.' },
      { say: 'Swelling is the knee’s report card. If it swells after a session, the knee is telling you the load was too much.' },
      {
        say: 'The stroke test grades swelling. You stroke up the inner knee, then down the outer side, and watch the inner side for a returning wave.',
        board: {
          title: 'Stroke test grades',
          lines: [
            'Zero: no wave',
            'Trace: a small wave on the inner side',
            '1+: a larger bulge on the inner side',
            '2+: fluid returns by itself after the upstroke',
            '3+: too much to stroke out of the inner side',
          ],
        },
      },
      {
        lab: {
          title: 'Jordan at week six',
          at: 2,
          intro: 'Come to the treatment table. Priya is playing Jordan today. Check his swelling, his motion and his quadriceps.',
          steps: [
            {
              do: 'Do the stroke test',
              see: 'You stroke up the inner knee twice, then down the outer side. A small wave returns on the inner side, no more.',
            },
            {
              do: 'Grade it',
              ask: 'A small wave on the inner side. What grade?',
              replies: ['Zero', 'Trace', '2+', '3+'],
              right: 1,
              why: 'A small wave on the inner side after the downstroke is trace. Zero shows no wave, and 2+ fills back by itself.',
            },
            {
              do: 'Measure his motion',
              see: 'Lying down, he straightens fully to 0 degrees and bends to 125. Both are on track for week six.',
            },
            {
              do: 'Test a straight leg raise',
              see: 'He lifts the straight leg with no bend at the knee: no lag. His walk is even, without crutches, and he climbs stairs step over step.',
            },
          ],
          record: 'Write Jordan’s findings as you would in the chart: swelling grade, motion, lag, gait.',
          after: 'Good. Trace swelling, full straightening and no lag: he is meeting his early milestones.',
        },
      },
      { say: 'Next, strength. A handheld dynamometer is a small force gauge pressed against the leg. It gives you a number instead of a guess.' },
      {
        solve: {
          title: 'Quadriceps symmetry at week twelve',
          prompt: 'At week twelve Jordan’s quadriceps pushes 280 newtons on the operated side and 400 newtons on the other side. What is the limb symmetry index, in percent?',
          answer: 70,
          unit: 'percent',
          hints: ['LSI = operated side ÷ other side × 100.', '280 ÷ 400 = 0.70.'],
          solution: '280 ÷ 400 × 100 = 70%. Many protocols want about 70 to 80% before running starts, and 90% or more before return to sport.',
          after: 'Seventy percent may open the door to a running program, if the surgeon and the protocol agree.',
        },
      },
      {
        check: {
          ask: 'At week ten Jordan feels great and wants to start sprinting and cutting. His knee shows 1+ swelling after workouts. What do you do?',
          replies: ['Let him; he feels great', 'Hold off; swelling says the knee is not ready, and cutting comes after hop testing', 'Stop all exercise'],
          right: 1,
          why: 'Feeling great is not a milestone. Swelling after workouts means the current load is already near the limit, and cutting is a late step.',
        },
      },
      { say: 'Test the healthy side first, the same position each time, best of three. The same rules as every measurement in this class.' },
      { say: 'In one well-known study, each month of waiting up to nine months lowered the re-injury rate a lot. Patience is a treatment.' },
      {
        say: 'Now the report. A surgeon reads dozens a day. Be brief, lead with the numbers, and say what you plan and what you need from them.',
        board: {
          title: 'A progress report',
          lines: [
            'Patient, surgery, date and weeks since',
            'Findings: swelling, motion, strength, gait',
            'Milestones met and not yet met',
            'Plan, and any question for the surgeon',
          ],
        },
      },
      {
        code: {
          title: 'Report to Jordan’s surgeon',
          kind: 'write',
          prompt: 'Write a short progress report to Jordan’s surgeon at week six: his findings with numbers, the milestones he has met, and your plan.',
          starter: 'Jordan is doing great and wants to play.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the weeks since surgery', uses: '\\bweeks?\\b|\\bweek \\d', flags: 'i' },
            { name: 'Gives swelling', uses: 'swelling|effusion|trace', flags: 'i' },
            { name: 'Gives motion in degrees', uses: 'degree', flags: 'i' },
            { name: 'States a plan', uses: '\\bplan\\b', flags: 'i' },
            { name: 'Has at least three numbers', count: '\\d+', min: 3 },
          ],
          hints: [
            'Open with who, what surgery, and how many weeks ago.',
            'Then: trace swelling, 0 to 125 degrees, no lag, normal gait. Close with “Plan:” and what comes next.',
          ],
          solution: 'Jordan, 19, is 6 weeks after a right ACL reconstruction. Swelling is trace on the stroke test. Motion is 0 to 125 degrees. He lifts a straight leg with no lag and walks without crutches with a normal gait. Early milestones are met. Plan: progress strength work 2 times a week and test quadriceps strength at week 12 before any running. Please let me know if you want a different timeline.',
          review: 'Brief, factual, numbered findings, milestones, and a clear plan.',
          after: 'That is a report a surgeon can read in thirty seconds and trust.',
        },
      },
      {
        check: {
          ask: 'The stroke test on Jordan shows fluid that fills back on the inner side by itself after the upstroke. What grade is that?',
          replies: ['Trace', '1+', '2+', 'Zero'],
          right: 2,
          why: 'Fluid that returns by itself after the upstroke is 2+. Trace and 1+ need the downstroke to show a wave.',
        },
      },
      { say: 'Send it through the clinic’s secure system or the medical record, never by a personal text or an ordinary email with his details in it.' },
      {
        explain: {
          ask: 'In your own words: why do ACL protocols move by milestones rather than by weeks alone?',
          look: ['graft', 'milestone', 'swelling', 'strength', 'weeks'],
          model: 'Knees heal at different speeds, and the graft is weak for months even when the knee feels fine. Milestones such as no swelling, full motion and enough strength show the knee is ready. Weeks are only the minimum.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the hardest part of the job, ethics. Saying no, sending a patient elsewhere, and billing honestly.' },
    ],
    recap: [
      'After ACL reconstruction, the graft is weak for months; protocols move by milestones.',
      'The stroke test grades swelling from zero to 3+; swelling after a session means too much load.',
      'A quadriceps LSI of 70–80% is a common gate to running; 90% or more before sport.',
      'A report to a surgeon is brief, numbered, and sent through a secure system.',
    ],
    words: [
      { term: 'ACL reconstruction', means: 'surgery replacing a torn ACL with a graft, usually from the patient’s own tendon' },
      { term: 'graft', means: 'the tissue used to build the new ligament' },
      { term: 'stroke test', means: 'a test that grades swelling inside the knee, from zero to 3+' },
      { term: 'handheld dynamometer', means: 'a small force gauge for measuring muscle strength' },
      { term: 'milestone', means: 'a test the patient must pass before moving to the next phase' },
    ],
    homework: {
      deed: 'Compare two ACL rehab protocols and write their milestones side by side',
      how: '1. Find two ACL reconstruction rehab protocols published by hospitals or university sports medicine programs. 2. Make a two-column table of their milestones: straightening, walking, running, jumping, return to sport. 3. Circle where they differ, and write one sentence on why a surgeon’s own protocol always rules.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pt301-12',
    title: 'On the job: referral, ethics and honest billing',
    minutes: 14,
    goals: [
      'Recognize when a patient needs a doctor instead of more therapy',
      'Bill timed treatment honestly under the U.S. 8-minute rule',
      'Write a clear referral message to a physician',
    ],
    steps: [
      {
        say: 'Our last day on the job is about judgment. The hardest calls in this work are not about exercises. They are about honesty.',
        board: {
          title: 'PT 301 · Lesson 12: Ethics on the job',
          lines: ['When to send a patient on', 'Consent for hands-on care', 'Billing what you did', 'Writing a referral'],
        },
      },
      { say: 'Meet Sam, 22, training for her first marathon. Her shin has hurt for three weeks. She wants massage and tape so she can keep running.' },
      { say: 'Shin pain in runners is often medial tibial stress syndrome, shin splints: diffuse soreness along the inner shin that warms up and eases.' },
      {
        say: 'A stress fracture is different, and missing one can turn a crack into a full break. Learn the signs.',
        board: {
          title: 'Shin splints or stress fracture?',
          lines: [
            'Shin splints: sore along 5 cm or more, eases as you warm up',
            'Stress fracture: one sharp spot on the bone',
            'Stress fracture: pain hopping on that leg, pain at night',
            'Stress fracture: worse with each run, not better',
            'Suspect it? Stop running and refer for imaging',
          ],
        },
      },
      {
        lab: {
          title: 'Sam’s shin',
          at: 0,
          intro: 'Come to the demonstration table. Priya is playing Sam. Find out which kind of shin pain this is.',
          steps: [
            {
              do: 'Ask about the pattern',
              see: 'Sam says the pain used to fade a mile into her runs. For the last week it has stayed the whole run and now aches at night.',
            },
            {
              do: 'Press along the shin',
              see: 'Most of the inner shin is a little sore. One spot, two finger-widths across, a third of the way up from the ankle, makes her pull away.',
            },
            {
              do: 'Ask her to hop on that leg',
              see: 'She hops twice and stops, pointing at the same spot. On the other leg she hops ten times easily.',
            },
            {
              do: 'Decide',
              ask: 'Night pain, one sharp spot, and pain with hopping. What do you do?',
              replies: [
                'Tape it and let her keep running',
                'Stop running and refer her to a physician for imaging',
                'Massage the spot hard to break it up',
              ],
              right: 1,
              why: 'Those signs fit a stress fracture. She needs a doctor and likely imaging. Running on it risks a complete fracture.',
            },
          ],
          record: 'Write the three findings that made you refer Sam, and what you told her.',
          after: 'That is the hardest kind of good care: telling someone what she does not want to hear, and why.',
        },
      },
      { say: 'Note what made the difference: the pattern changed. Pain that once eased as she warmed up now lasts the whole run and wakes her at night.' },
      { say: 'Sending her to a doctor is not losing a patient. Most often she comes back for rehab, and she trusts you more for it.' },
      { say: 'If there is a pattern of stress fractures, missed periods or very low eating, a doctor should also look at her bone health and energy intake.' },
      {
        say: 'Hands-on care needs consent each time. Explain what you will do, where you will touch, and why, then ask. A patient may stop you at any moment.',
        board: {
          title: 'Consent for hands-on care',
          lines: [
            'Explain what, where and why, in plain words',
            'Ask, and wait for a clear yes',
            'Drape and expose only what you need',
            'Offer a chaperone; stop when asked',
            'Some techniques depend on your state: check its rules',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through a soft-tissue technique, a patient says, “Can we stop? I don’t like this.” What do you do?',
          replies: ['Finish quickly, it is nearly done', 'Stop at once, thank her, and offer another option', 'Explain why she should let you continue'],
          right: 1,
          why: 'Consent can be withdrawn at any time. Stop, respect it, and find another way to reach the same goal.',
        },
      },
      {
        say: 'Now billing. In the U.S., Medicare and many insurers pay timed services in 15-minute units under the “8-minute rule.”',
        board: {
          title: 'The 8-minute rule (Medicare)',
          lines: [
            'Add up all the timed one-on-one minutes',
            '8–22 minutes: 1 unit',
            '23–37 minutes: 2 units',
            '38–52 minutes: 3 units',
            '53–67 minutes: 4 units',
          ],
        },
      },
      { say: 'Only skilled, hands-on or one-on-one time counts. Time the patient spends alone on a bike, or waiting, is not a timed unit.' },
      {
        solve: {
          title: 'Units for a visit',
          prompt: 'In one Medicare visit you did 20 minutes of therapeutic exercise with Walt and 20 minutes of gait training. Under the 8-minute rule, how many timed units may you bill?',
          answer: 3,
          unit: 'units',
          hints: ['Add the timed minutes first.', '40 minutes falls in the 38–52 minute band.'],
          solution: '20 + 20 = 40 timed minutes. 38 to 52 minutes is 3 units. Billing 4 would be charging for care that was not given.',
          after: 'Exactly. The rule is arithmetic; honesty is the part you bring.',
        },
      },
      {
        check: {
          ask: 'Your manager asks you to keep every patient for 12 visits, whether they need them or not, to meet a target. What is right?',
          replies: [
            'Do it; the manager decides',
            'Treat each patient for as long as their goals need, and raise the concern',
            'Bill 12 visits but see them less often',
          ],
          right: 1,
          why: 'Care must be based on the patient’s need. Extra visits for a target, or billing for visits not given, are unethical and can be fraud. The APTA Code of Ethics says so.',
        },
      },
      { say: 'If you are ever unsure what is right, ask a senior colleague, read the code, or call your state board. Asking is a sign of good judgment.' },
      { say: 'Now write the referral for Sam. Physicians are busy. A short, structured message, like the SBAR you saw in PT 101, works well.' },
      {
        code: {
          title: 'A referral for Sam',
          kind: 'write',
          prompt: 'Write a short referral message to Sam’s physician: who she is, what you found, what you suspect, and what you ask for.',
          starter: 'Sam has shin pain. Please see her.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Describes the findings', uses: 'hop|night|tender|spot', flags: 'i' },
            { name: 'Names the suspected problem', uses: 'stress fracture', flags: 'i' },
            { name: 'Asks for something specific', uses: 'imaging|X-ray|MRI|evaluat', flags: 'i' },
            { name: 'Says what you told her to do', uses: 'stop|paused|no running|rest', flags: 'i' },
          ],
          hints: [
            'Start with her age, her running and how long the pain has lasted.',
            'List the night pain, the one tender spot and the painful hop. Then: suspect a stress fracture, request evaluation and imaging, running paused.',
          ],
          solution: 'Sam, 22, is training for a marathon and has had right shin pain for 3 weeks, now present at night. She has one sharply tender spot on the inner tibia, a third of the way up, and pain hopping on that leg. I suspect a tibial stress fracture and request your evaluation and imaging. I have advised her to stop running until she sees you. I will resume her rehab when you clear her.',
          review: 'Situation, findings, suspicion, request and current advice, briefly.',
          after: 'Clear, short, and safe. That is how you hand a patient on.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you could say to Sam to explain, kindly, why she must stop running and see a doctor.',
          example: 'Your shin has the signs of a small crack in the bone, so I want a doctor to check it before you run again, to keep it from becoming a real break.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the job unit. Next, your own project: four lessons, one real program, built and tested by you.' },
    ],
    recap: [
      'One sharp spot on the bone, pain with hopping and night pain suggest a stress fracture: stop and refer.',
      'Get consent for hands-on care every time, and stop whenever the patient asks.',
      'Under the U.S. 8-minute rule, 38–52 timed minutes is 3 units; bill only what you did.',
      'Care follows the patient’s need, never a visit target.',
    ],
    words: [
      { term: 'stress fracture', means: 'a small crack in a bone from repeated load' },
      { term: 'medial tibial stress syndrome', means: 'shin splints: diffuse soreness along the inner shin' },
      { term: '8-minute rule', means: 'the Medicare rule for counting timed treatment in 15-minute units' },
      { term: 'informed consent', means: 'a patient’s yes after a plain explanation of what, why and the risks' },
      { term: 'referral', means: 'sending a patient to another professional for care you cannot give' },
    ],
    homework: {
      deed: 'Read the APTA Code of Ethics and write three real situations it covers',
      how: '1. Read the APTA Code of Ethics for the Physical Therapist (free on apta.org). 2. Pick three principles. 3. For each, write a short situation from this unit (a referral, a billing choice, consent) and what the principle says to do. 4. Keep the page; interviewers often ask about an ethical choice.',
      link: 'https://www.apta.org/apta-and-you/leadership-and-governance/policies/code-of-ethics-for-the-physical-therapist',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pt301-13',
    title: 'Project: plan your lower-leg strength program',
    minutes: 14,
    goals: [
      'Choose a goal and three baseline tests you can measure on yourself',
      'Write a three-week program with full doses and a progression rule',
      'Set safety rules before the first session, not after',
    ],
    steps: [
      {
        say: 'Welcome to unit four: your project. For four lessons you will build, run, test and present one real program: your own.',
        board: {
          title: 'PT 301 · Lesson 13: Plan it',
          lines: ['The project in one line', 'Your baseline tests', 'The program and its doses', 'The progression rule', 'Safety first'],
        },
      },
      {
        say: 'The project: a three-week lower-leg strength and balance program for yourself, measured before and after, written up like a clinician.',
        board: {
          title: 'The project',
          lines: [
            '13 Plan: goal, baseline tests, program, safety rules',
            '14 Do: three weeks of sessions, every one logged',
            '15 Check: retest the same way, improve the plan',
            '16 Show: a one-page report and a handout',
          ],
        },
      },
      { say: 'Why the lower leg? Ankle sprains are among the most common sports injuries, and calf strength and balance are what you trained in this class.' },
      { say: 'A safety rule first. If you have a current injury, pain, or a condition that limits exercise, see a PT or doctor before starting.' },
      { say: 'In that case, do the project on paper for a made-up client, with made-up numbers. You learn the same skills, and nobody gets hurt.' },
      {
        say: 'Pick three baseline tests you already know. Test each side, the same way each time, and write the conditions down.',
        board: {
          title: 'Baseline tests',
          lines: [
            'Single-leg heel raises: full-height reps, 1 s up, 1 s down',
            'Single-leg balance, eyes closed: seconds, up to 30',
            'Optional: single-leg hop for distance, best of three',
            'Same shoes, same surface, same time of day',
          ],
        },
      },
      { say: 'Write the exact conditions: barefoot or in shoes, which wall you touch, the metronome setting. Week three’s test must match week one.' },
      {
        lab: {
          title: 'Rehearse your baseline tests',
          at: 0,
          intro: 'Come to the demonstration table. Before you test yourself at home, rehearse the setup here so you do it right the first time.',
          steps: [
            {
              do: 'Set up the heel raise test',
              see: 'Fingertips rest lightly on the table, knee straight, a metronome on your phone at 60 beats a minute: one beat up, one beat down.',
            },
            {
              do: 'Count until the form breaks',
              ask: 'On rep 24 your heel rises only half as high. What do you write?',
              replies: ['24 reps', '23 reps', 'Keep going and count the half reps'],
              right: 1,
              why: 'Only full-height reps count. The half rep is where the test ends, so you record 23.',
            },
            {
              do: 'Time single-leg balance, eyes closed',
              see: 'Arms crossed, one foot lifted. The timer stops when the foot touches down, the arms move, or you hop. Your first try ends at 9 seconds.',
            },
            {
              do: 'Repeat for a fair baseline',
              see: 'You rest and try twice more: 11 and 12 seconds. You record the best of three, 12 seconds, and note that practice alone adds a little.',
            },
          ],
          record: 'Write your setup for each test exactly enough that a stranger could repeat it.',
          after: 'Good. A rehearsed test is a fair test.',
        },
      },
      {
        solve: {
          title: 'Your heel raise symmetry',
          prompt: 'A student’s baseline is 24 heel raises on the left and 30 on the right. What is the left side’s limb symmetry index, in percent?',
          answer: 80,
          unit: 'percent',
          hints: ['Divide the weaker side by the stronger side.', '24 ÷ 30 = 0.80.'],
          solution: '24 ÷ 30 × 100 = 80%. A gap like that is a fair target for three weeks: bring the left side up toward 90% or more.',
          after: 'Now your goal has a number in it.',
        },
      },
      {
        say: 'Now the program. Three exercises are enough. Write each one with a full dose, as you learned in lesson six.',
        board: {
          title: 'A sample program, 3 days a week',
          lines: [
            'Single-leg heel raise: 3 × 12, 2 s up, 2 s down',
            'Single-leg balance: 3 × 30 s each side',
            'Split squat: 3 × 10 each side, body weight',
            'Rest 1–2 minutes between sets',
          ],
        },
      },
      { say: 'Why these three? The heel raise builds the calf, balance trains the ankle’s reflexes, and the split squat adds the hip and knee above them.' },
      { say: 'Then a progression rule, decided now so you cannot fudge it later. For example: two sessions in a row at RPE 7 or less, add one step.' },
      { say: 'A step can be more reps, a backpack with a few books, a cushion under the foot for balance, or eyes closed. One change at a time.' },
      {
        check: {
          ask: 'Which is the best progression rule for your plan?',
          replies: [
            'Add something whenever I feel like it',
            'After two sessions in a row at RPE 7 or less with no next-day pain, change one thing',
            'Double everything each week',
          ],
          right: 1,
          why: 'It is written in advance, it uses effort and the next-day response, and it changes only one thing. That is how you make a plan you can trust.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan: your goal, your baseline tests, one exercise with its full dose, your progression rule, and your stop rule.',
          starter: 'I will do some calf exercises and see how it goes.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'States a goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'Names a baseline test', uses: 'heel raise|balance|hop', flags: 'i' },
            { name: 'Gives sets and reps', uses: '\\d+\\s*(×|x)\\s*\\d+', flags: 'i' },
            { name: 'Has a stop rule for pain', uses: 'stop', flags: 'i' },
            { name: 'Drops “see how it goes”', lacks: 'see how it goes', flags: 'i' },
          ],
          hints: [
            'Goal: a number and a date, such as left heel raises from 24 to 28 in 3 weeks.',
            'Add a dose like 3 × 12, a rule such as “two sessions at RPE 7 or less, then change one thing,” and “stop for sharp pain.”',
          ],
          solution: 'Goal: in 3 weeks, raise my left heel raises from 24 to 28 and my eyes-closed balance from 12 to 20 seconds. Baseline tests: single-leg heel raises and single-leg balance, barefoot, best of three. Exercise: single-leg heel raise, 3 × 12, 2 seconds up and 2 down, 2 minutes rest, 3 days a week. Progression: after two sessions at RPE 7 or less with no next-day pain, change one thing. Stop rule: stop for sharp pain or pain that is worse the next morning.',
          review: 'A measurable goal, named baseline tests, a full dose, a written progression rule and a stop rule.',
          after: 'That is a plan another therapist could follow without asking you a thing.',
        },
      },
      {
        check: {
          ask: 'Why write the stop rule before the first session?',
          replies: [
            'So you decide calmly, before effort and pride argue with you',
            'Because the insurer requires it',
            'It is only for show',
          ],
          right: 0,
          why: 'Mid-set, everyone wants to push on. A rule written in advance makes the safe choice automatic.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why measure a baseline before you start any program?',
          look: ['baseline', 'compare', 'measure', 'change', 'same'],
          model: 'Without a baseline you cannot tell whether the program worked. Measuring first, the same way you will measure at the end, turns “I feel stronger” into a number you can compare.',
        },
      },
      { pause: PAUSE },
      { say: 'Choose your three days now and put them in your calendar. A plan with no time attached rarely gets done.' },
      { say: 'Your homework is the real first step: test yourself, write it down, and finish the plan. Next time, the doing.' },
    ],
    recap: [
      'The project: a three-week lower-leg strength and balance program, measured before and after.',
      'Baseline tests are done on both sides, the same way each time, with the conditions written down.',
      'Each exercise has a full dose; the progression and stop rules are written before you start.',
      'With an injury or a limiting condition, see a professional and do the project on paper.',
    ],
    words: [
      { term: 'baseline', means: 'the first measurement, against which change is judged' },
      { term: 'progression rule', means: 'a rule written in advance for when and how to make a program harder' },
      { term: 'stop rule', means: 'a rule written in advance for when to end a set or session' },
      { term: 'split squat', means: 'a lunge-like squat with one foot forward and one back, both staying put' },
    ],
    homework: {
      deed: 'Test your baseline and write your three-week program plan',
      how: '1. If you are healthy, do the heel raise and eyes-closed balance tests on both legs, best of three, and write the numbers and conditions. Stop for any sharp pain. 2. Write your one-page plan: goal with numbers and a date, three exercises with full doses, the progression rule and the stop rule. 3. Make a log sheet: date, exercise, dose, RPE, pain during and next morning. If injured, plan for a made-up client instead.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pt301-14',
    title: 'Project: run the program and keep the log',
    minutes: 13,
    goals: [
      'Run a session with a warm-up, the planned doses and a cool-down',
      'Log every session so that it can be checked later',
      'Tell normal muscle soreness from pain that means stop',
    ],
    steps: [
      {
        say: 'Today is the doing. You have a plan and a baseline. Now you need three weeks of sessions, each one done and written down.',
        board: {
          title: 'PT 301 · Lesson 14: Do it',
          lines: ['A session, start to finish', 'The log', 'Soreness or injury?', 'When life gets in the way'],
        },
      },
      {
        say: 'Every session has the same shape. The shape is what lets you compare Monday with Friday.',
        board: {
          title: 'A session',
          lines: [
            'Warm-up: 5 minutes of easy walking or cycling',
            'The planned exercises, at the planned doses',
            'Rate each set: RPE 0–10',
            'Pain during, 0–10; write it down',
            'Next morning: one line on how the legs feel',
          ],
        },
      },
      { say: 'Do the hardest exercise first while you are fresh, usually the heel raises. Balance work can come last; it is skill more than strength.' },
      {
        lab: {
          title: 'Balance progressions at the bars',
          at: 1,
          intro: 'Come to the parallel bars. Balance work is safest with something to grab. We will run the progressions you will use at home.',
          steps: [
            {
              do: 'Stand on one leg, eyes open',
              see: 'Hands hover just above the bars. You stand 30 seconds easily, the foot muscles working in small flickers.',
            },
            {
              do: 'Close your eyes',
              see: 'The flickers grow. At 14 seconds you touch a bar. Vision does a lot of the work; take it away and the ankle must do more.',
            },
            {
              do: 'Choose the next step',
              ask: 'Eyes open is easy, eyes closed lasts 14 seconds. What should your sessions practice?',
              replies: ['Eyes open only, since it feels good', 'Eyes closed, near a counter, until 30 seconds is easy', 'Standing on a chair'],
              right: 1,
              why: 'Train at the edge of what you can do, with something to grab. When eyes closed is easy, add a soft surface such as a folded towel.',
            },
            {
              do: 'Set it up for home',
              see: 'At home, the kitchen counter plays the parallel bars. You stand in the corner of it, so a hand can reach either side.',
            },
          ],
          record: 'Write your balance progression in order, from easiest to hardest, and where you will stand at home.',
          after: 'Good. Safe balance training always has a hand-hold close by.',
        },
      },
      {
        say: 'The log is the project’s evidence. One line per exercise per session. If it is not written, it did not happen.',
        board: {
          title: 'One log line',
          lines: [
            'Mon 3/2 · heel raise L · 3 × 12 · body weight',
            'RPE 6, 7, 8 · pain 0/10 · next morning: calves sore 2/10',
            'Short, honest, the same every time',
          ],
        },
      },
      { say: 'Write the line right after the session, while you remember. A log filled in from memory on Sunday is a guess.' },
      { say: 'Use paper, a spreadsheet or a notes app. A spreadsheet lets you graph your numbers in week three, which makes a better report.' },
      {
        solve: {
          title: 'Reps in a week',
          prompt: 'Your heel raises are 3 sets of 12 on each leg, 3 days a week. How many heel raises is that in a week, both legs together?',
          answer: 216,
          unit: 'reps',
          hints: ['One leg, one session: 3 × 12.', '36 reps × 2 legs × 3 days.'],
          solution: '3 × 12 = 36 per leg per session. 36 × 2 legs = 72 per session. 72 × 3 days = 216 heel raises a week.',
          after: 'Counting volume lets you see how much a progression really adds.',
        },
      },
      { say: 'Finish with a cool-down: a few minutes of easy walking and, if you like, gentle calf stretches. Then write the log.' },
      { say: 'Soreness the day or two after a new exercise is normal. It is called delayed onset muscle soreness, and it fades as you adapt.' },
      {
        say: 'Learn the difference. Soreness is an ache in the muscle on both legs. Pain that means stop is sharp, in one spot, or in a joint or tendon.',
        board: {
          title: 'Soreness or stop?',
          lines: [
            'Muscle soreness: dull, in the muscle belly, fades in 1–3 days',
            'Stop: sharp pain, one spot, a joint or a tendon',
            'Stop: swelling, or pain worse the next morning each time',
            'Stop: pain that changes how you walk',
            'Then rest, and ask a PT or doctor if it persists',
          ],
        },
      },
      {
        check: {
          ask: 'Two days after your first session both calves ache dully, and the ache eases as you walk around. What is it most likely?',
          replies: ['A torn tendon', 'Normal delayed onset muscle soreness', 'A stress fracture'],
          right: 1,
          why: 'A dull ache in both muscles a day or two after new exercise, easing as you move, is typical soreness. Keep going with the planned dose.',
        },
      },
      {
        check: {
          ask: 'In week two you feel a sharp pain at one spot at the back of the heel during heel raises. What does your stop rule say?',
          replies: ['Push through; it is week two', 'Stop the exercise, note it in the log, and rest it; see a professional if it persists', 'Add weight to toughen it up'],
          right: 1,
          why: 'A sharp pain in one spot of a tendon is a stop signal. Stop, log it, and get it checked if it does not settle.',
        },
      },
      { say: 'Life will interrupt. Miss a session? Do the next one at the same dose, not double. Miss a week? Drop back one step and build again.' },
      { say: 'Write the missed sessions in the log too. An honest log with gaps is worth more than a perfect one that is not true.' },
      { say: 'Do not change the program mid-stream unless the stop rule says so. You will review it properly next lesson, with your retest in hand.' },
      {
        note: {
          prompt: 'Copy one complete log line from your first real session, or write a sample one with every part.',
          example: 'Wed 3/4 · split squat R and L · 3 × 10 · body weight · RPE 6, 7, 7 · pain 0/10 · next morning thighs sore 2/10.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the program itself. Next lesson we retest, read the log, and make the plan better.' },
    ],
    recap: [
      'Each session: a warm-up, the planned doses, an RPE for each set, pain during and the next morning.',
      'The log is your evidence: short, honest, the same every time, gaps included.',
      'Dull muscle soreness for a day or two is normal; sharp, one-spot or joint pain means stop.',
      'After a missed session, repeat the dose; after a missed week, drop back one step.',
    ],
    words: [
      { term: 'delayed onset muscle soreness', means: 'the dull muscle ache a day or two after new or harder exercise' },
      { term: 'training log', means: 'a written record of every session: what, how much, how it felt' },
      { term: 'volume', means: 'the total amount of work, such as sets × reps' },
      { term: 'warm-up', means: 'a few minutes of easy movement that prepares the body for harder work' },
    ],
    homework: {
      deed: 'Do your program sessions this week and log every one',
      how: '1. Do the sessions in your plan, three this week, each with a warm-up. 2. Log every exercise: date, dose, RPE per set, pain during and the next morning. 3. Follow your progression and stop rules exactly. 4. Keep going for the full three weeks before lesson 15’s retest. If you are doing the paper version, write three weeks of realistic log lines for your made-up client.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pt301-15',
    title: 'Project: retest, review and improve',
    minutes: 13,
    goals: [
      'Retest under the same conditions and compute the change',
      'Tell a real change from measurement noise',
      'Improve the program based on the log and the results',
    ],
    steps: [
      {
        say: 'Three weeks of sessions are in your log. Today you find out what they did, honestly, and make the next three weeks better.',
        board: {
          title: 'PT 301 · Lesson 15: Check and improve',
          lines: ['Retest the same way', 'Compute the change', 'Real change or noise?', 'Read the log', 'Change one thing'],
        },
      },
      { say: 'Retest exactly as you tested: same shoes, same surface, same time of day, same metronome. Check your written conditions before you start.' },
      { say: 'Do the tests in the same order as before, with the same rest between them. Order and rest change the numbers too.' },
      { say: 'Test on a rested day, not the day after a hard session. Tired legs give you a worse number that is not about the program.' },
      {
        lab: {
          title: 'Retest day',
          at: 0,
          intro: 'Come to the demonstration table. Here is a student’s retest. Read it with me and decide what it shows.',
          steps: [
            {
              do: 'Read the heel raises',
              see: 'Week one: left 24, right 30. Week four: left 29, right 31. The conditions sheet matches: barefoot, metronome at 60.',
            },
            {
              do: 'Read the balance',
              see: 'Eyes closed, week one: left 12, right 18 seconds. Week four: left 21, right 22 seconds.',
            },
            {
              do: 'Judge the right heel raises',
              ask: 'The right side went from 30 to 31. What is the honest reading?',
              replies: ['A clear improvement', 'Likely within normal test-to-test variation: no real change', 'The right leg got worse'],
              right: 1,
              why: 'One rep is within the normal wobble between two tests. The left side’s gain of 5 is much more likely to be real.',
            },
            {
              do: 'Check the log for a cause',
              see: 'The log shows the left heel raises were progressed twice, the right never. All sessions were done but two, both logged as missed.',
            },
          ],
          record: 'Write which results you trust as real change, and which may be noise, and why.',
          after: 'Exactly. The log explains the results. That is why you kept it.',
        },
      },
      {
        say: 'Change is computed two ways. Both are useful; say which one you used.',
        board: {
          title: 'Computing change',
          lines: [
            'Change = after − before (24 → 29: +5 reps)',
            'Percent change = change ÷ before × 100',
            'Symmetry = weaker ÷ stronger × 100',
            'Small changes may be noise; repeat to be sure',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change',
          prompt: 'The same student’s left eyes-closed balance went from 12 to 21 seconds over three weeks. What is the percent change?',
          answer: 75,
          unit: 'percent',
          hints: ['Change = 21 − 12 = 9 seconds.', '9 ÷ 12 × 100 = ?'],
          solution: '21 − 12 = 9 seconds. 9 ÷ 12 = 0.75, so a 75% increase. Some of it may be practice at the test itself, so say so in the report.',
          after: 'A big gain, honestly labeled. That is worth reporting.',
        },
      },
      {
        solve: {
          title: 'New symmetry',
          prompt: 'After the program the left side does 29 heel raises and the right 31. What is the limb symmetry index now, to the nearest whole percent?',
          answer: 94,
          tolerance: 0.5,
          unit: 'percent',
          hints: ['Weaker side ÷ stronger side × 100.', '29 ÷ 31 = 0.935…'],
          solution: '29 ÷ 31 × 100 = 93.5%, about 94%. Up from 80% at baseline, and past the common 90% target.',
          after: 'From 80 to 94 percent. Your report has its headline.',
        },
      },
      { say: 'Now improve the plan. Look for the exercise that stalled, the one that was too easy, and anything that hurt. Change one thing for each.' },
      {
        say: 'Common fixes have a pattern. Match the problem in the log to the fix.',
        board: {
          title: 'Read the log, then fix',
          lines: [
            'Every set RPE 5 or less: too easy, progress it',
            'Next-morning pain rising: drop back one step',
            'Sessions missed: shorten it so it gets done',
            'No change in a test: more load, or a better exercise',
          ],
        },
      },
      {
        check: {
          ask: 'The log shows split squats at RPE 4 or 5 every session for three weeks. What is the best change?',
          replies: ['Drop the exercise', 'Progress it one step, such as holding a weighted backpack', 'Add three new exercises'],
          right: 1,
          why: 'RPE 4 or 5 for weeks means the dose is too easy to build strength. Progress it one step, and leave the rest as they are.',
        },
      },
      { say: 'Then get feedback from one real person: a coach, a trainer, a PT student or a friend who lifts. Ask what they would change.' },
      {
        say: 'Feedback is a skill too. Ask a specific question, listen without arguing, and write it down.',
        board: {
          title: 'Getting feedback',
          lines: [
            'Show the plan, the log and the numbers',
            'Ask one specific question: what would you change?',
            'Listen; do not defend',
            'Write what they said, and what you did with it',
          ],
        },
      },
      { say: 'Write what they said and what you did with it. Feedback you never used is not feedback; it is a conversation.' },
      {
        check: {
          ask: 'Your balance improved from 12 to 21 seconds, but you also practiced balance tests often. What is the most honest statement?',
          replies: [
            'The program alone caused all of it',
            'Balance improved; some of it may come from practice at the test itself',
            'Nothing can be said',
          ],
          right: 1,
          why: 'Practice at a test improves the score too. Name that honestly; it makes your report more credible, not less.',
        },
      },
      { say: 'This is the same habit a clinic uses for quality improvement. Measure, find the gap, change one thing, measure again.' },
      {
        code: {
          title: 'What I changed and why',
          kind: 'write',
          prompt: 'Write a short review: your results with numbers, what you will change in the program, and why.',
          starter: 'It went well. I will keep doing it.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Has at least four numbers', count: '\\d+', min: 4 },
            { name: 'Says what you will change', uses: 'change|progress|add|drop|replace', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|since|so that', flags: 'i' },
            { name: 'Drops “It went well”', lacks: 'it went well', flags: 'i' },
          ],
          hints: [
            'Start with before and after for each test.',
            'Then: “I will change …, because the log shows …”',
          ],
          solution: 'Left heel raises rose from 24 to 29 and right went from 30 to 31. Eyes-closed balance rose from 12 to 21 seconds on the left. Symmetry went from 80% to 94%. I will progress split squats by holding a 10 lb backpack, because every set was RPE 5 or less. I will keep the heel raise dose, since next-morning pain stayed at 0.',
          review: 'Numbers before and after, one change per problem, and the reason from the log.',
          after: 'That is a review you can defend to anyone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell a real improvement from noise?',
          look: ['same', 'conditions', 'small', 'repeat', 'noise'],
          model: 'Test under the same conditions, compare with the baseline, and treat small changes as possible noise. A large change, a change that repeats, or one the log can explain is more likely real.',
        },
      },
      { pause: PAUSE },
      { say: 'Then run the revised plan if you like. A second round of three weeks, measured the same way, is how a program really gets good.' },
      { say: 'Next lesson you finish it: the one-page report, a handout, and how to talk about it to someone who might hire you.' },
    ],
    recap: [
      'Retest under the exact conditions of the baseline, on a rested day.',
      'Report change, percent change and symmetry; treat small changes as possible noise.',
      'Read the log to explain results, then change one thing per problem.',
      'Get feedback from one real person and write what you did with it.',
    ],
    words: [
      { term: 'retest', means: 'repeating a baseline test the same way to measure change' },
      { term: 'percent change', means: 'the change divided by the starting value, times 100' },
      { term: 'measurement noise', means: 'the normal variation between two tests when nothing has really changed' },
      { term: 'quality improvement', means: 'measuring, changing one thing, and measuring again to make care better' },
    ],
    homework: {
      deed: 'Retest yourself, compute your changes and revise your plan',
      how: '1. On a rested day, retest exactly as at baseline, best of three, both sides. 2. Compute change, percent change and symmetry for each test. 3. Read your log and write one change to the program for each problem you find, with the reason. 4. Show the plan and numbers to one real person and write their feedback and what you did with it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pt301-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page report of your program and its results',
      'Turn it into a plain-language handout for a client',
      'Describe the project on a résumé and in an interview, and plan your next step',
    ],
    steps: [
      {
        say: 'Last lesson of PT 301. You have a plan, a log, a retest and a revision. Today you turn it into something you can show.',
        board: {
          title: 'PT 301 · Lesson 16: Finish and show',
          lines: ['The one-page report', 'A handout a client can use', 'Your résumé line', 'Your interview story', 'What to learn next'],
        },
      },
      {
        say: 'The report has the same parts as a clinic’s progress report. Keep it to one page; a reader should get it in a minute.',
        board: {
          title: 'The one-page report',
          lines: [
            'Goal, with numbers and a date',
            'Baseline tests and conditions',
            'The program: exercises and doses, rules',
            'Results: before, after, change, symmetry',
            'What I changed, and what I would do next',
          ],
        },
      },
      { say: 'Add one small chart if you kept a spreadsheet: before and after for each test, each leg. A picture of change persuades faster than words.' },
      { say: 'Be honest about limits: one person, three weeks, practice at the tests. Saying so shows you think like a clinician, not a salesperson.' },
      {
        check: {
          ask: 'Which sentence belongs in your report’s results?',
          replies: [
            'The program is proven to prevent ankle sprains',
            'Left heel raises rose from 24 to 29; symmetry from 80% to 94%',
            'I felt amazing',
          ],
          right: 1,
          why: 'Results are what you measured. One person’s three weeks cannot prove injury prevention, and feelings belong in a different section, if at all.',
        },
      },
      { say: 'Then the handout. Rewrite your program for a client: plain words, a picture or simple drawing for each exercise, the dose, and when to stop.' },
      {
        say: 'Good handouts follow a few rules. Have someone who has never exercised read yours.',
        board: {
          title: 'A good handout',
          lines: [
            'Short words, short sentences, big type',
            'One exercise per box: picture, dose, one tip',
            'When to stop, and who to call',
            'Your name and the date, so it can be updated',
          ],
        },
      },
      { say: 'Now, showing it. On a résumé the project is one line: what you did, with a number, and the result. Verbs first.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines for your project: start with a strong verb, include at least two numbers, and say the result.',
          starter: 'Did a project about calves for a class.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Built|Planned|Created|Ran|Led|Developed|Completed)', flags: 'i' },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Drops the vague “a project about”', lacks: 'a project about', flags: 'i' },
          ],
          hints: [
            'Start with “Designed” or “Ran”, and name the length of the program.',
            'Add the measured result, such as symmetry from 80% to 94%.',
          ],
          solution: 'Designed and ran a 3-week lower-leg strength and balance program with baseline and retest measures, logging 9 sessions and raising heel raise symmetry from 80% to 94%.',
          review: 'Strong verb, numbers, measured result, no filler.',
          after: 'That line will start a conversation in an interview.',
        },
      },
      {
        say: 'In an interview, tell it as a story with four parts. Practice it out loud until it takes about a minute.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: why you chose the project',
            'Task: your goal, with numbers',
            'Action: the plan, the log, the change you made',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you used data to change a plan.” What is your best answer?',
          replies: [
            'Your project: the log showed split squats were too easy, so you progressed and retested',
            'Say you always follow the plan exactly',
            'Talk about a sports team you like',
          ],
          right: 0,
          why: 'Your review lesson is exactly that story: data from the log, one change, and a retest. A real example beats a general claim.',
        },
      },
      { say: 'Keep it private and honest. Use only your own numbers, or ones a person gave you written permission to share, with no names.' },
      {
        say: 'What next? It depends on the road you want. Here are the common ones in the U.S.',
        board: {
          title: 'What to learn next',
          lines: [
            'PT 302: neurologic and geriatric rehab',
            'A DPT, then the license exam, then perhaps a residency',
            'Board specialist: orthopedic (OCS) or sports (SCS)',
            'Strength coaching: the CSCS, after a bachelor’s degree',
            'Athletic training: a master’s degree and the BOC exam',
          ],
        },
      },
      { say: 'Whatever you choose, keep the habit you built here: measure, plan, log, retest, improve, and say honestly what the numbers show.' },
      {
        note: {
          prompt: 'Write the one next step you will take after this class, with a date, and why that one.',
          example: 'By the end of next month I will book an observation day at a sports PT clinic, to see whether this is the setting I want.',
        },
      },
      { pause: PAUSE },
      { say: 'That is PT 301. You can examine, dose, refer, document and run a program. Thank you for the hard work, and good luck on the final test.' },
    ],
    recap: [
      'A one-page report: goal, baseline, program, results with numbers, what changed and what next.',
      'A handout turns your program into plain words a client can follow safely.',
      'A résumé line starts with a verb and carries numbers; an interview story follows STAR.',
      'Next steps: PT 302, a DPT and specialist certification, the CSCS, or athletic training.',
    ],
    words: [
      { term: 'patient handout', means: 'a plain-language sheet that explains a home program' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a work story in an interview' },
      { term: 'OCS', means: 'Orthopaedic Clinical Specialist: a board certification for physical therapists' },
      { term: 'CSCS', means: 'Certified Strength and Conditioning Specialist, from the NSCA' },
    ],
    homework: {
      deed: 'Finish your one-page report and handout, and add the project to your résumé',
      how: '1. Write the one-page report: goal, baseline and conditions, program, results with before, after and symmetry, what you changed, limits, next step. 2. Make a one-page client handout of your program with a picture, dose and stop rule for each exercise. 3. Add your résumé line. 4. Say your STAR story aloud and record it on your phone. Keep all four in a portfolio folder.',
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
  {
    ask: 'A 35-year-old twisted her knee. She bends it to 110 degrees, walked in without help, and only the inner joint line is tender. By the Ottawa knee rules, does she need an X-ray?',
    replies: ['Yes, every twisted knee needs one', 'No, none of the five findings is present', 'Yes, because the joint line is tender', 'Only if she is over 40'],
    right: 1,
    why: 'The rules call for an X-ray at age 55 or older, fibula head or isolated kneecap tenderness, bending under 90 degrees, or not taking four steps. She has none.',
  },
  {
    ask: 'A patient lifts 60 pounds for 10 good reps. Using the Epley formula, 1RM ≈ weight × (1 + reps ÷ 30), what is his estimated one-rep max?',
    replies: ['60 pounds', '70 pounds', '100 pounds', '80 pounds'],
    right: 3,
    why: '60 × (1 + 10 ÷ 30) = 60 × 1.333 = 80 pounds. Estimating avoids testing a true maximum on an injured patient.',
  },
  {
    ask: 'Three weeks after a rotator cuff repair, a patient asks to carry groceries with that arm because it feels fine. What is the right answer?',
    replies: ['Not yet: no lifting with it until the surgeon’s protocol allows', 'Yes, if it does not hurt', 'Yes, but only heavy bags', 'Only if he wears the sling while carrying'],
    right: 0,
    why: 'The repaired tendon is weakest in the early weeks. Feeling fine is not healed, and early lifting is a common cause of a repair pulling apart.',
  },
  {
    ask: 'Twelve days after a knee replacement, a patient’s operated calf is swollen, warm and tender. What do you do?',
    replies: ['Massage the calf to loosen it', 'Walk him farther to help circulation', 'Stop, keep him resting, and contact his surgeon today', 'Ice it and continue the session'],
    right: 2,
    why: 'These signs can mean a blood clot (DVT). It needs a doctor the same day; massage or hard exercise could move a clot. Chest pain or breathlessness: call 911.',
  },
  {
    ask: 'A patient’s LEFS score went from 40 to 44 in a month. A meaningful change is about 9 points. How should you describe it?',
    replies: ['A large, proven improvement', 'A sign that the patient got worse', 'Proof the plan has failed', 'A 4-point change that may be noise; keep measuring'],
    right: 3,
    why: 'Four points is below the roughly 9 points that mark a meaningful change. Say so honestly and keep tracking.',
  },
  {
    ask: 'A plan of care calls for 2 visits a week for 6 weeks, and the insurer has approved 8 visits. How many more must the clinic request?',
    replies: ['2', '4', '6', '12'],
    right: 1,
    why: '2 × 6 = 12 visits planned. 12 − 8 = 4 more to request, usually with a short progress report showing why they are needed.',
  },
  {
    ask: 'A coach wants to lower injuries on her soccer team. What does the evidence on warm-ups like the FIFA 11+ support?',
    replies: ['Doing it at least twice a week, all season, as the regular warm-up', 'Doing it once before the season starts', 'Doing it only after an injury', 'Replacing practice with it entirely'],
    right: 0,
    why: 'Teams that used it regularly had roughly a third fewer injuries. Using it rarely gives far less benefit.',
  },
  {
    ask: 'A runner has night pain, one sharply tender spot on the shin bone, and pain when hopping on that leg. What is the right step?',
    replies: ['Tape it and keep running', 'Massage the spot firmly', 'Stop running and refer her to a physician for imaging', 'Add hill sprints to strengthen it'],
    right: 2,
    why: 'Those signs fit a stress fracture. Running on it risks a complete break, so she needs a doctor and likely imaging.',
  },
  {
    ask: 'Under the U.S. Medicare 8-minute rule, a visit has 25 minutes of timed one-on-one treatment. How many timed units may be billed?',
    replies: ['1', '2', '3', '4'],
    right: 1,
    why: '23 to 37 timed minutes is 2 units. Billing more would charge for care that was not given.',
  },
  {
    ask: 'In your own program, split squats were RPE 4 or 5 every session for three weeks, with no pain. What is the best change?',
    replies: ['Drop the exercise', 'Add three new exercises at once', 'Do it every day instead', 'Progress it one step, such as a weighted backpack'],
    right: 3,
    why: 'Easy sets for weeks mean the dose is too light to build strength. Change one thing, one step, and leave the rest of the plan alone.',
  },
];
