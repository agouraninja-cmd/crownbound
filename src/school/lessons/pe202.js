// PE 202 — Curriculum & Assessment in PE. Professor Beau Landreneau, the Gym Floor
// in the Fieldhouse at Laurelcrest (stations: the demonstration table, the gym
// floor, the climbing wall; Noor the student teacher).
// Standards and building a unit; health-related fitness education; assessing
// without embarrassing; technology, the classroom teacher and the whole child.
// PE 201 taught the single lesson (objective, activity, check); here it is the
// unit and the program. Adapting for disability is PE 301. U.S. practice as it is
// today; states differ, so check yours. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pe202-1',
    title: 'Standards and building a unit',
    minutes: 13,
    goals: [
      'Say what a standard is and sort an activity under one of the five',
      'Plan a unit backward: outcome, evidence, then lessons',
      'Order the lessons of a unit from simple to complex',
    ],
    steps: [
      {
        say: 'Welcome back. In PE 201 you planned one lesson. Now we zoom out. A good program is a set of units, and a unit is a set of lessons with one aim.',
        board: {
          title: 'PE 202 · Lesson 1: Standards and Units',
          lines: [
            'Standards: what students should be able to do',
            'A unit: several lessons around one focus',
            'Backward design: end first, then the lessons',
            'Simple to complex: how a unit grows',
          ],
        },
      },
      { say: 'Start with standards. A standard says what students should know and be able to do. It is written by a group of educators, not by you.' },
      {
        say: 'In the U.S., SHAPE America writes the national PE standards, and each state has its own. Many states borrow from the national ones. Check yours.',
      },
      {
        say: 'The national standards were published in 2013 and have been updated since. Their pattern is five standards. Here they are in plain words.',
        board: {
          title: 'Five standards, in plain words',
          lines: [
            '1. SKILLS: moves with competence',
            '2. CONCEPTS: uses tactics and ideas about movement',
            '3. FITNESS: reaches and keeps a healthy level',
            '4. BEHAVIOR: acts responsibly, respects others',
            '5. VALUE: sees why activity is worth doing',
          ],
        },
      },
      { say: 'Each standard has grade-level outcomes, steps by grade. A younger child might throw underhand. An older one throws overhand to a target in a game.' },
      {
        check: {
          ask: 'Students keep a weekly activity log and set a goal to be more active. Which standard is this mostly about?',
          replies: ['Skills', 'Concepts and tactics', 'Fitness', 'Responsible behavior'],
          right: 2,
          why: 'Reaching and keeping a healthy level of activity is the fitness standard. Logs and goals are the tools. The other standards are about how a student moves, thinks in a game, or treats others.',
        },
      },
      { say: 'Imagine a class that plays a different game every day. By spring the children have played ten games and can do none of them well.' },
      { say: 'Now the unit. A unit is a block of lessons about one focus, such as “throwing and catching” or “striking with a paddle,” often two to six weeks long.' },
      { say: 'Why a unit, not a new game daily? Skills need many repeated tries over time. One day of a new game leaves most students where they started.' },
      {
        say: 'To plan a unit, work backward. Start with where students should end up, then decide how you will see it, and only then fill in the lessons.',
        board: {
          title: 'Backward design',
          lines: [
            '1. OUTCOME: what can students do at the end?',
            '2. EVIDENCE: how will I see it?',
            '3. LESSONS: what practice gets them there?',
            'Teachers often skip to 3. Start at 1.',
          ],
        },
      },
      {
        check: {
          ask: 'A teacher picks six soccer lessons for a unit, then thinks about how to grade it. What went wrong?',
          replies: [
            'She chose too many lessons',
            'She planned the activities before the outcome and the evidence',
            'Soccer is the wrong sport',
            'Nothing is wrong',
          ],
          right: 1,
          why: 'Backward design starts with what students should be able to do, and how you will see it. Activities come last, so each one earns its place.',
        },
      },
      {
        say: 'Here is a unit on paper. It is grade 3, six lessons, throwing and catching. Look at how the end shapes the beginning.',
        board: {
          title: 'Unit: Throw and Catch (grade 3)',
          lines: [
            'OUTCOME: throw overhand and catch with a partner',
            'EVIDENCE: 3-of-4 cue checklist in lesson 6',
            'L1 overhand cues · L2 catching cues · L3 partners',
            'L4 targets · L5 moving throw and catch',
            'L6 game plus the check',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the lesson cards',
          at: 0,
          intro: 'Come to the demonstration table. Noor laid out six lesson cards for a paddle unit, and they are a mess. Help me sort them.',
          steps: [
            {
              do: 'Read the unit outcome',
              see: 'It says: by the end, each student strikes a slow-moving ball with a short paddle to a partner, 4 of 5 times. The cards are shuffled on the table.',
            },
            {
              do: 'Pick the first card',
              ask: 'Which lesson comes first?',
              replies: [
                'A 3 v 3 paddle game',
                'Grip, ready position and a swing at a ball on a cone',
                'The final check',
              ],
              right: 1,
              why: 'A unit climbs from simple to complex. Students need the grip and swing alone before they can hit moving balls in a game.',
            },
            {
              do: 'Look for the gap',
              see: 'Noor’s cards run: grip, swing on a cone, game, game, game, game. No card teaches moving to the ball.',
            },
            {
              do: 'Name the missing card',
              ask: 'What is missing?',
              replies: [
                'A lesson on footwork to the ball before the games',
                'More games',
                'A written test',
              ],
              right: 0,
              why: 'Games need the footwork that gets a student to the ball. Without it the games are practice at missing. Fill the gap before the games.',
            },
            {
              do: 'Place the check cards',
              ask: 'Where do checks go in the unit?',
              replies: [
                'Only in the last lesson',
                'A quick look in every lesson, and one fuller check at the end',
                'Nowhere; just watch',
              ],
              right: 1,
              why: 'Small checks tell you what to teach tomorrow. The fuller check at the end tells you whether the outcome was reached.',
            },
          ],
          record: 'In your own words: why do the first lessons of a unit use fewer players and simpler tasks?',
          after: 'Sorted, with the gap filled. That is backward design on a table.',
        },
      },
      {
        say: 'Judith Rink, a PE researcher, described four kinds of tasks. They give a unit its progression.',
        board: {
          title: 'Four kinds of tasks',
          lines: [
            'INFORMING: introduce the skill',
            'EXTENDING: change the difficulty',
            'REFINING: improve the quality',
            'APPLYING: use it in a game or routine',
          ],
        },
      },
      { say: 'A student can be extended before she is refined. The same standard applies to everyone, but there are different paths. Offer choices at each stage.' },
      {
        solve: {
          title: 'How many units fit in a term?',
          prompt: 'Your class meets twice a week for 10 weeks. One week is lost to testing and has no PE. A unit takes 6 lessons. How many whole units fit in the term?',
          answer: 3,
          unit: 'units',
          hints: [
            'Weeks with PE: 10 − 1.',
            '9 weeks × 2 lessons = 18 lessons.',
            '18 ÷ 6.',
          ],
          solution: '10 − 1 = 9 weeks with PE. 9 × 2 = 18 lessons. 18 ÷ 6 = 3 whole units. A fourth unit would have no room, so it is better to plan three and do them well.',
          after: 'That limit is real. It is why you choose units on purpose.',
        },
      },
      {
        note: {
          prompt: 'In your own words: choose a unit you would teach. Write its outcome in one sentence and how you would see that students reached it.',
          example: 'Unit: striking with a paddle. Outcome: students keep a rally going with a partner for 5 hits. Evidence: I count rallies while walking the room in the last two lessons.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Standards say what students should be able to do. The national set has five: skills, concepts, fitness, behavior and value. Check your state’s.',
      'A unit is a block of lessons with one aim. Skills need repeated practice over time.',
      'Plan backward: outcome, then evidence, then lessons.',
      'A unit moves from simple to complex: inform, extend, refine and apply.',
    ],
    words: [
      { term: 'standard', means: 'a statement of what students should know and be able to do' },
      { term: 'grade-level outcome', means: 'a step toward a standard, written for each grade' },
      { term: 'unit', means: 'a block of lessons built around one focus' },
      { term: 'backward design', means: 'planning from the end result first: outcome, then evidence, then lessons' },
      { term: 'progression', means: 'the order of tasks from simple to complex' },
    ],
    homework: {
      deed: 'Look up your state’s PE standards and plan one unit’s outcome',
      how: 'Search for your state department of education’s physical education standards. Find one outcome for a grade you might teach. Then write a six-lesson unit outline: the outcome, the evidence, and one line for each lesson. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pe202-2',
    title: 'Health-related fitness education',
    minutes: 14,
    goals: [
      'Name the five parts of health-related fitness and tell them apart in an example',
      'Apply the FITT idea and the youth activity guideline, and judge intensity',
      'Teach fitness so students want to keep doing it, never as punishment',
    ],
    steps: [
      {
        say: 'Fitness is a part of every PE program. Done badly, it makes children dread gym. Done well, it can set a habit that lasts for decades.',
        board: {
          title: 'Lesson 2: Fitness Education',
          lines: [
            'The five parts of health-related fitness',
            'FITT and how much activity children need',
            'Taking a pulse and judging intensity',
            'Teaching fitness so it lasts',
          ],
        },
      },
      {
        say: 'Educators separate two kinds of fitness. Health-related fitness protects your health. Skill-related fitness helps you perform in sports.',
        board: {
          title: 'Health-related fitness: five parts',
          lines: [
            'CARDIORESPIRATORY: heart and lungs keep going',
            'MUSCULAR STRENGTH: how much force you can make',
            'MUSCULAR ENDURANCE: how long muscles keep working',
            'FLEXIBILITY: range of motion at joints',
            'BODY COMPOSITION: fat compared with lean tissue',
          ],
        },
      },
      { say: 'Skill-related fitness is agility, balance, coordination, power, reaction time and speed. Great for sport. The five above are what health rests on.' },
      { say: 'Most children do not need a lecture on any of these. They need to feel what each one is like, in games and circuits they enjoy.' },
      { say: 'Tie each part to daily life. Endurance climbs stairs without gasping. Strength carries groceries. Flexibility lets you tie your shoes.' },
      {
        check: {
          ask: 'A student can hold a plank for 45 seconds in September and for 75 seconds in November. Which part improved?',
          replies: ['Flexibility', 'Muscular endurance', 'Body composition', 'Reaction time'],
          right: 1,
          why: 'Holding a position longer is muscular endurance: how long the muscles keep working. Strength would be how much force, such as how heavy a thing was lifted.',
        },
      },
      {
        say: 'How much? Adults need at least 150 minutes a week of moderate activity. The U.S. guideline for children and teens, ages 6 to 17, is different.',
        board: {
          title: 'U.S. youth guideline, ages 6–17',
          lines: [
            '60 minutes or more a day',
            'Moderate-to-vigorous activity',
            'Mostly aerobic',
            'Vigorous, muscle- and bone-strengthening',
            '   on at least 3 days a week',
          ],
        },
      },
      {
        say: 'PE cannot give all 60 minutes. A realistic job is to teach the skills, the knowledge and the habits so students find the rest on their own.',
      },
      {
        say: 'The FITT idea shapes any program: how often, how hard, how long and what kind.',
        board: {
          title: 'FITT',
          lines: [
            'FREQUENCY: how many days a week',
            'INTENSITY: how hard',
            'TIME: how long each session',
            'TYPE: what kind of activity',
          ],
        },
      },
      {
        say: 'Students misjudge intensity. The easy tool is the talk test. At moderate effort you can talk but not sing. At vigorous you say only a few words.',
      },
      {
        lab: {
          title: 'Take your pulse',
          at: 1,
          intro: 'Come out to the gym floor. We will take a pulse, move, and take it again. Use two fingers on your wrist, never your thumb.',
          steps: [
            {
              do: 'Sit and find your pulse',
              see: 'Two fingers on the thumb side of your wrist, just below the bone. You feel a steady tap. You count for 15 seconds and get 18 beats.',
            },
            {
              do: 'Work out the resting rate',
              ask: '18 beats in 15 seconds. How many beats per minute?',
              replies: ['54', '72', '90'],
              right: 1,
              why: 'There are four 15-second spans in a minute. 18 × 4 = 72 beats per minute, a normal resting rate for many people.',
            },
            {
              do: 'Jog in place for two minutes',
              see: 'Your breathing deepens and your cheeks warm. You can still say a full sentence, but you would not want to sing.',
            },
            {
              do: 'Count for 10 seconds',
              ask: 'You count 22 beats in 10 seconds. What is your rate per minute?',
              replies: ['110', '132', '220'],
              right: 1,
              why: 'There are six 10-second spans in a minute. 22 × 6 = 132 beats per minute.',
            },
            {
              do: 'Judge the effort',
              ask: 'You can speak a sentence but not sing. What intensity is this?',
              replies: ['Light', 'Moderate', 'Vigorous'],
              right: 1,
              why: 'Talking but not singing is the moderate zone. Vigorous effort leaves you able to say only a few words between breaths.',
            },
          ],
          record: 'In your own words: why is the talk test a useful tool for children?',
          after: 'Two methods, same answer: you know how hard you are working. Teach children to check themselves.',
        },
      },
      {
        say: 'A caution: heart rate formulas are rough. For adults, a common estimate of maximum is 220 minus age. It is not accurate for children.',
        board: {
          title: 'An adult’s target zone (estimate)',
          lines: [
            'Max heart rate ≈ 220 − age',
            'Moderate: about 50–70% of max',
            'Vigorous: about 70–85% of max',
            'For children, use the talk test and feel',
          ],
        },
      },
      {
        solve: {
          title: 'The top of the moderate zone',
          prompt: 'Your 30-year-old teaching partner wants her moderate zone. Estimate her maximum heart rate as 220 minus her age. What is 70% of that, the top of the moderate zone, in beats per minute?',
          answer: 133,
          unit: 'beats per minute',
          tolerance: 0.5,
          hints: [
            '220 − 30 is her estimated maximum.',
            'Her estimated maximum is 190.',
            '0.70 × 190.',
          ],
          solution: 'Maximum ≈ 220 − 30 = 190 beats per minute. 70% of 190 = 0.70 × 190 = 133. The moderate zone is about 95 to 133 beats per minute. It is an estimate, so use the talk test too.',
          after: 'Good. An estimate with a check on it is the honest way to teach this.',
        },
      },
      { say: 'Now the heart of the matter: motivation. Children keep doing what they enjoy and feel good at. Make fitness games, music, circuits, dance and choices.' },
      {
        say: 'Teach children why and how, and let them set personal goals. Do not use laps as punishment, post fitness scores, or compare children with each other.',
      },
      {
        check: {
          ask: 'A teacher makes a talkative class run ten laps. What is the best objection?',
          replies: [
            'Running is bad for children',
            'Ten laps is too few',
            'It teaches that exercise is a penalty, which hurts the habit we want',
            'Children like running more than anything',
          ],
          right: 2,
          why: 'If exercise is a punishment, children learn to avoid it. Our job is the opposite: a lifelong habit of being active.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe three fun ways to build endurance that do not involve running laps.',
          example: 'Dance to music for four minutes, a parachute game where everyone keeps moving, and a partner obstacle course timed against our own best.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Health-related fitness has five parts: cardiorespiratory endurance, muscular strength, muscular endurance, flexibility and body composition.',
      'U.S. youth guideline: 60 minutes a day of moderate-to-vigorous activity, with vigorous, muscle- and bone-strengthening work 3 days a week.',
      'Use FITT to plan and the talk test to judge intensity. Heart rate formulas are rough estimates.',
      'Teach fitness as a habit worth keeping. Never use exercise as punishment.',
    ],
    words: [
      { term: 'cardiorespiratory endurance', means: 'how well the heart and lungs supply the body during long activity' },
      { term: 'muscular endurance', means: 'how long a muscle can keep working' },
      { term: 'FITT', means: 'frequency, intensity, time, type: the four things that shape an exercise plan' },
      { term: 'talk test', means: 'a simple check of intensity: moderate effort lets you talk but not sing' },
      { term: 'resting heart rate', means: 'beats per minute when you are seated and calm' },
    ],
    homework: {
      deed: 'Take your pulse at rest and after two minutes of movement',
      how: 'Sit quietly and count your pulse for 15 seconds, then multiply by 4. Jog in place for two minutes and count for 10 seconds, then multiply by 6. Write both numbers and the talk-test result. Then plan one activity you would use to teach someone to check their own effort. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pe202-3',
    title: 'Assessing without embarrassing',
    minutes: 13,
    goals: [
      'Say what to assess in PE and what not to grade',
      'Use a checklist and a rubric, and tell formative from summative assessment',
      'Collect results privately and build a fair grade',
    ],
    steps: [
      {
        say: 'Picture an eleven-year-old whose mile time is read aloud to the class. Adults remember that for years. Assessment can help children or hurt them.',
        board: {
          title: 'Lesson 3: Assessment',
          lines: [
            'What to assess, and what not to grade',
            'Formative and summative',
            'Checklists and rubrics',
            'Privacy, and a fair grade',
          ],
        },
      },
      { say: 'Why assess at all? To teach better, and to tell students and families where they stand. It is not a way to rank bodies.' },
      {
        say: 'What can you fairly assess? Four things.',
        board: {
          title: 'What to assess',
          lines: [
            'SKILLS: how well the student moves',
            'KNOWLEDGE: rules, tactics, fitness ideas',
            'BEHAVIOR: effort, teamwork, safety',
            'HABITS: plans and logs of activity',
            'NOT: body size, raw fitness scores, talent',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these can a PE teacher fairly grade?',
          replies: [
            'Mile time compared with the fastest in the class',
            'Whether a student’s weight went down',
            'Progress on the cues of the overhand throw checklist',
            'Who wins the class tournament',
          ],
          right: 2,
          why: 'A checklist shows growth in a skill that was taught. Raw speed and body size depend on things outside a child’s control, and winners depend on talent.',
        },
      },
      { say: 'A grade made mostly of whether a child dressed out says very little about learning. Grade what you taught.' },
      { say: 'And never let a grade depend on a child’s body. Two children can work equally hard and finish minutes apart. Reward the work.' },
      {
        say: 'Two timings of assessment. Formative happens while students learn and helps you teach. Summative happens at the end and tells you the result.',
        board: {
          title: 'Formative vs summative',
          lines: [
            'FORMATIVE: during learning',
            '   quick looks, checklists, exit questions',
            'SUMMATIVE: at the end of a unit',
            '   final skill check, a project',
            'Most PE assessment should be formative',
          ],
        },
      },
      {
        say: 'Two tools. A checklist is yes or no for each cue. A rubric describes levels of quality, and shows students what “good” looks like before they try.',
        board: {
          title: 'A rubric: overhand throw',
          lines: [
            '4  All four cues, and the ball hits the target',
            '3  Three of four cues',
            '2  Two of four cues',
            '1  One cue or none yet',
          ],
        },
      },
      {
        lab: {
          title: 'A safety checklist at the wall',
          at: 2,
          intro: 'Come over to the climbing wall. Before anyone climbs, partners do a check. This is a good example of a pass-before-go checklist.',
          steps: [
            {
              do: 'Watch a partner check',
              see: 'The pair points at the harness buckles, the knot, the belay device and the locking carabiner and says what they see out loud. One of them skips the carabiner.',
            },
            {
              do: 'Decide what to do',
              ask: 'The carabiner was not checked. What do you do?',
              replies: [
                'Mark pass and fix it later',
                'Stop them before anyone leaves the ground and have them redo the check',
                'Wait until they climb and see what happens',
              ],
              right: 1,
              why: 'This is a safety item, pass before go. You do not wait to see a problem. A safety check is an all-or-nothing item.',
            },
            {
              do: 'Record it privately',
              see: 'You write on a clipboard, not out loud. Nobody sees the other pairs’ marks, and the pair that redid the check gets a thumbs-up.',
            },
            {
              do: 'Check for understanding',
              ask: 'Which question shows the belayer understands?',
              replies: [
                'Do you understand?',
                'Why does the belayer never take the brake hand off the rope?',
                'Is it safe?',
              ],
              right: 1,
              why: 'A question that needs a reason shows understanding. Yes or no questions invite a nod. The brake hand stays on the rope so a fall is always held.',
            },
          ],
          record: 'In your own words: why is a safety check graded pass or fail, and not on a scale?',
          after: 'Checklist, private record, and a question that needs a reason. That is good assessment.',
        },
      },
      { say: 'Many U.S. schools give the FitnessGram. Its standards are tied to health, not ranking. Use results for a student’s own goals, not grades.' },
      { say: 'Now the embarrassment problem. What causes it? Public performance, public scores, being picked, and comparison with others.' },
      { say: 'The fixes are simple. Assess while everyone moves, record on a clipboard, share results quietly, and compare a child only with her own past.' },
      {
        check: {
          ask: 'You want to know which children cannot catch yet. Which method keeps it private?',
          replies: [
            'Call children one by one to throw in front of the class',
            'Everyone plays catch with a partner while you walk around with a clipboard',
            'Have the class vote on the best catcher',
            'Give a written test only',
          ],
          right: 1,
          why: 'When all are practicing at once nobody is on show, and you still see each child catch. The other options put children in the spotlight or do not test catching at all.',
        },
      },
      { say: 'Students can assess too. Self-assessment (“red, yellow, green”) builds awareness. Peer checklists work if you teach students to be kind.' },
      {
        say: 'On to the grade. Build it from many small pieces, weight them by what your standards say matters, and share the weights with students on day one.',
      },
      {
        solve: {
          title: 'A weighted grade',
          prompt: 'A grade is skills 40%, knowledge 20% and participation and behavior 40%. A student earns 85 on skills, 90 on knowledge and 100 on participation. What is her final grade?',
          answer: 92,
          unit: 'points',
          hints: [
            'Multiply each score by its weight as a decimal: 0.40, 0.20, 0.40.',
            'Skills: 0.40 × 85 = 34. Knowledge: 0.20 × 90 = 18.',
            'Participation is 0.40 × 100 = 40. Add the three.',
          ],
          solution: '0.40 × 85 = 34, 0.20 × 90 = 18 and 0.40 × 100 = 40. 34 + 18 + 40 = 92. The final grade is 92. The weights add to 100%, which is the check on your setup.',
          after: 'Weights that add to 100%, shared with students ahead of time. That is a fair grade.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you check whether a child understands a dribbling cue without anyone being watched?',
          example: 'During partner dribbling I ask each child quietly, “Why do you keep your eyes up?” and write a check on my clipboard.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A three-level rubric',
          kind: 'write',
          prompt: 'Write a rubric for catching a ball with two hands. Give three levels, 1 to 3, each describing what you can see: eyes, hands and the give. Use about 50 to 140 words.',
          starter: 'A good catch is an A.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Three levels, labelled Level 1, 2 and 3', count: '\\b(level|score)\\s*[123]\\b', min: 3, flags: 'i' },
            { name: 'Mentions the eyes or watching the ball', uses: '\\b(eyes|watch|watches|watching)\\b', flags: 'i' },
            { name: 'Mentions the hands', uses: '\\bhands?\\b', flags: 'i' },
            { name: 'Mentions the give (pulls the ball in)', uses: '\\b(give|gives|pull|pulls|cushion|cushions)\\b', flags: 'i' },
          ],
          hints: [
            'Label three lines: “Level 3:”, “Level 2:”, “Level 1:”.',
            'Level 3 is what you want: eyes on the ball, hands ready, and a give.',
            'Level 1 is what a beginner does: eyes closed or looking away, arms stiff.',
          ],
          solution: 'Level 3: The student watches the ball into the hands, reaches with both hands, and gives with the elbows to pull it in. Level 2: The student watches the ball and reaches with both hands, but the catch is stiff and the ball sometimes bounces out. Level 1: The student looks away or closes her eyes, keeps her arms stiff, and traps the ball against her chest.',
          review: 'The rubric should have three levels that describe what a teacher can see, not feelings. Each level should talk about the eyes, the hands and the give, and the descriptions should differ in a way a student could use to improve.',
          after: 'Share that with the class before they catch. Students try harder when they can see the target.',
        },
      },
    ],
    recap: [
      'Assess what you taught: skills, knowledge, behavior and habits. Do not grade body size, raw fitness scores or talent.',
      'Formative checks help you teach during a unit. Summative checks tell you the result at the end.',
      'Checklists and rubrics make the target clear. Safety items are pass before go.',
      'Keep results private, compare a child with her own past, and share grade weights with students on day one.',
    ],
    words: [
      { term: 'formative assessment', means: 'a check made while students are learning, used to adjust teaching' },
      { term: 'summative assessment', means: 'a check at the end of a unit that shows what was learned' },
      { term: 'checklist', means: 'a list of cues marked yes or no' },
      { term: 'rubric', means: 'a description of levels of quality for a skill or task' },
      { term: 'self-assessment', means: 'a student judging her own progress' },
    ],
    homework: {
      deed: 'Write a rubric for one skill and try it on a friend',
      how: 'Pick a simple skill, such as a push-up from the knees, an underhand toss, or a standing balance. Write a four-level rubric with what you can see at each level. Ask a friend to do the skill and score them privately. Ask whether the rubric made the goal clear. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pe202-4',
    title: 'Technology, classroom and the whole child',
    minutes: 13,
    goals: [
      'Choose technology that adds activity or learning, and protect student data',
      'Work with the classroom teacher without losing the PE objective',
      'Name the parts of a school activity program and what the whole child means',
    ],
    steps: [
      {
        say: 'Last lesson of PE 202. Gadgets, the teacher down the hall, and the whole school. A PE program works best when it does not stand alone.',
        board: {
          title: 'Lesson 4: Technology and the Whole Child',
          lines: [
            'Technology that earns its place',
            'Student data and privacy',
            'Working with the classroom teacher',
            'The whole school and the whole child',
          ],
        },
      },
      {
        say: 'Start with technology. There is a lot to choose from. Here are the common tools in a gym.',
        board: {
          title: 'Tools in a gym',
          lines: [
            'PEDOMETER or step counter: steps in class',
            'HEART RATE MONITOR: effort feedback',
            'TABLET VIDEO: slow-motion look at a skill',
            'MUSIC and TIMER: pace, signal, mood',
            'DIGITAL RUBRIC: quick notes on a device',
          ],
        },
      },
      { say: 'Music is the cheapest tool of all. A song that stops is a stop signal, and the beat sets a pace for a circuit or a dance.' },
      { say: 'One rule decides whether a tool belongs. It must add either activity or learning. If it makes children wait in line, it fails.' },
      {
        check: {
          ask: 'You have 8 tablets for 32 children and everyone waits in line to film their throw. What is the best change?',
          replies: [
            'Buy more tablets',
            'Stop using video',
            'Groups of four share one: film three throws, watch, swap, while the rest practice',
            'Only the best throwers film',
          ],
          right: 2,
          why: 'Small groups keep most children moving, and the video is used for learning in short bursts. Waiting for a device is the same waiting problem as a line for one ball.',
        },
      },
      {
        solve: {
          title: 'Steps per minute',
          prompt: 'A student’s pedometer reads 3,200 steps when class starts and 4,700 steps when a 30-minute class ends. What is her average number of steps per minute?',
          answer: 50,
          unit: 'steps per minute',
          hints: [
            'Find how many steps she took during class by subtracting.',
            '4,700 − 3,200 = 1,500 steps.',
            '1,500 ÷ 30.',
          ],
          solution: '4,700 − 3,200 = 1,500 steps in class. 1,500 ÷ 30 = 50 steps per minute. That is a slow walking pace, which shows a lot of standing around.',
          after: 'Numbers like these help you improve a class. Use them to teach, not to compare children.',
        },
      },
      {
        say: 'Now privacy. A child’s heart rate, steps and video are student data. In the U.S., FERPA protects education records. Follow district policy.',
        board: {
          title: 'Protecting student data',
          lines: [
            'Ask permission before posting any child’s face',
            'Never post rankings of heart rates or steps',
            'Keep data to teaching: the student and family',
            'Follow your district’s policy',
          ],
        },
      },
      { say: 'Keep devices simple. A pedometer works with no internet. If an app wants a child’s name or face, ask your district first.' },
      { say: 'Equity matters too. Not every family has a phone or a safe place to run. Offer a choice before you assign work that needs a device at home.' },
      {
        lab: {
          title: 'The classroom teacher’s request',
          at: 1,
          intro: 'Come to the gym floor. Noor is talking with a classroom teacher who wants a favor, and this is a very normal moment in any school.',
          steps: [
            {
              do: 'Hear the request',
              ask: 'She asks you to keep Marcus out of gym tomorrow because he did not finish math. What do you say?',
              replies: [
                'Of course',
                'PE is part of his learning too; let’s find another way to get the math done',
                'Only if he was rude to you',
              ],
              right: 1,
              why: 'PE is not a reward or a punishment. Taking it away also takes away the activity that may help him focus. Offer a plan that solves the real problem.',
            },
            {
              do: 'Offer a shared idea',
              see: 'You suggest that while the class practices jumping and hopping, they count by twos and fives aloud. The math is practiced and hopping is still the lesson.',
            },
            {
              do: 'Test the idea',
              ask: 'Which version keeps PE as the main point?',
              replies: [
                'Children sit and do a math sheet, then run for five minutes',
                'Children keep moving the whole time and the math rides along',
                'Children skip gym to finish the sheet',
              ],
              right: 1,
              why: 'Integration works when the movement objective stays in front and the other subject is added on top. It fails when the movement is cut to make room.',
            },
            {
              do: 'Plan the next visit',
              see: 'You agree to share a schedule. She will run a three-minute movement break after lunch, and you send her three break ideas that need no equipment.',
            },
          ],
          record: 'In your own words: what is one thing you could do for a classroom teacher, and one thing you would ask in return?',
          after: 'Respect each other’s time. Both of you want the same children to do well.',
        },
      },
      {
        say: 'Classroom teachers can help children move too. A CDC review found that more PE time did not hurt grades, and activity often helps focus.',
      },
      {
        say: 'A school can build on PE with a bigger plan. The CDC and SHAPE America describe a Comprehensive School Physical Activity Program, with five parts.',
        board: {
          title: 'The five parts of a CSPAP',
          lines: [
            '1. Physical education, the foundation',
            '2. Physical activity during the school day',
            '3. Physical activity before and after school',
            '4. Staff involvement',
            '5. Family and community engagement',
          ],
        },
      },
      {
        check: {
          ask: 'A school starts a morning walking club and a family fitness night. Which parts of the CSPAP are these?',
          replies: [
            'Physical education only',
            'Staff involvement only',
            'Activity before and after school, and family and community engagement',
            'Nothing; they are not part of a plan',
          ],
          right: 2,
          why: 'A morning club is activity before school, and a family night brings families in. PE itself is the foundation under both.',
        },
      },
      { say: 'A school with a thoughtful PE program has healthier, more active students. The classroom teacher is your best partner in making that happen.' },
      { say: 'Recess is not PE, and PE is not a reward. They are different parts of a child’s day, and both matter.' },
      {
        say: 'Last idea: the whole child. A school should keep children healthy, safe, engaged, supported and challenged. PE touches all five.',
      },
      {
        explain: {
          ask: 'In your own words: what makes technology worth using in a gym, and what makes it not worth it?',
          look: ['activity', 'learning', 'wait', 'privacy', 'data'],
          model: 'Technology is worth using when it adds activity or learning, like a pedometer to see how much children move or a video to improve a skill. It is not worth it when children wait for it, or when it puts their data or faces at risk.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'An email to the classroom teacher',
          kind: 'write',
          prompt: 'Write a short, friendly email to a classroom teacher proposing a way to work together, such as a movement break or counting while jumping. Include a greeting, a concrete idea and a thank you. About 60 to 140 words.',
          starter: 'Hi, can you do something with PE?',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Starts with a greeting (Dear, Hi, Hello)', uses: '^\\s*(dear|hi|hello)\\b', flags: 'i' },
            { name: 'Proposes something concrete (a break, a minute count, a game)', uses: '\\b(movement break|break|minutes?|count|counting|game|jump|hop)\\b', flags: 'i' },
            { name: 'Keeps the movement goal in view', uses: '\\b(move|moving|movement|active|activity)\\b', flags: 'i' },
            { name: 'Says thank you', uses: '\\b(thank|thanks)\\b', flags: 'i' },
          ],
          hints: [
            'Open with “Dear Ms. Lee,” or “Hi Mr. Cruz,”.',
            'Offer one specific thing: “Could we try a three-minute movement break after lunch? I can send ideas.”',
            'End with thanks and your name.',
          ],
          solution: 'Hi Ms. Lee, I enjoyed working with your class this week. Could we try a three-minute movement break after lunch each day? I can send you three ideas that need no equipment, like counting by twos while hopping. The children would stay active, and your class would get a quick reset before reading. I could also share what we are working on in PE so you can use the same words. Thank you for your time. Mr. Cruz',
          review: 'The email should be friendly and short, with a greeting and one clear idea the teacher can say yes to. It should keep movement as the point and end with thanks. Flag vague offers like "let us do more together."',
          after: 'A kind, specific note gets a yes. Most teachers want movement in the day.',
        },
      },
    ],
    recap: [
      'Technology earns its place only if it adds activity or learning. Waiting in line for a device is a failure.',
      'Heart rates, steps and videos are student data. Follow district policy, ask permission and never post rankings.',
      'Work with the classroom teacher. Integration keeps the movement objective first and adds the other subject on top.',
      'A CSPAP has five parts with PE as the foundation, and PE helps keep children healthy, safe, engaged, supported and challenged.',
    ],
    words: [
      { term: 'pedometer', means: 'a small device that counts steps' },
      { term: 'student data', means: 'information about a student, such as scores, videos and heart rates, that must be protected' },
      { term: 'FERPA', means: 'a U.S. law that protects the privacy of student education records' },
      { term: 'integration', means: 'adding another subject to a lesson without losing the lesson’s main aim' },
      { term: 'CSPAP', means: 'Comprehensive School Physical Activity Program, a plan of five parts with PE as its foundation' },
    ],
    homework: {
      deed: 'Write a plan for a three-minute classroom movement break',
      how: 'Choose a grade. Write steps for a movement break that needs no equipment and fits in a classroom aisle, with a stop signal. Try it with a friend or family member and time it. Note one change you would make. 15 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A teacher plans six lessons for a new unit, then decides how to grade it. According to backward design, what should she have done first?',
    replies: [
      'Pick the games',
      'Decide what students should be able to do and how she will see it',
      'Buy the equipment',
      'Write the final grade',
    ],
    right: 1,
    why: 'Backward design starts with the outcome and the evidence, then builds lessons that lead there.',
  },
  {
    ask: 'Students keep a log of weekly activity and set a goal. Which of the five national standards does this support most?',
    replies: ['Fitness', 'Skills', 'Concepts and tactics', 'Value'],
    right: 0,
    why: 'Achieving and maintaining a healthy level of activity and fitness is the fitness standard. A log and a goal are its tools.',
  },
  {
    ask: 'In a unit on paddle skills, which lesson fits best at the start?',
    replies: [
      'A 3 v 3 tournament',
      'The final skill check',
      'A written rules quiz',
      'Grip, ready position and swing at a ball on a cone',
    ],
    right: 3,
    why: 'A unit moves from simple to complex. Students need the basic swing alone before they can use it against moving balls.',
  },
  {
    ask: 'A student holds a wall-sit for 30 seconds in week one and 60 seconds in week five. Which part of fitness improved?',
    replies: ['Body composition', 'Flexibility', 'Cardiorespiratory endurance', 'Muscular endurance'],
    right: 3,
    why: 'Holding a position longer shows muscular endurance: how long a muscle can keep working.',
  },
  {
    ask: 'A child counts 24 heartbeats in 10 seconds after a game of tag. What is her heart rate per minute?',
    replies: ['34', '144', '240', '72'],
    right: 1,
    why: 'There are six 10-second spans in a minute, and 24 × 6 = 144 beats per minute.',
  },
  {
    ask: 'A teacher uses laps as a punishment for talking in line. Which is the best criticism?',
    replies: [
      'It teaches that exercise is a penalty, which works against a lifelong habit',
      'Laps are too easy',
      'Children enjoy laps too much',
      'Laps are not part of any standard',
    ],
    right: 0,
    why: 'If exercise is a punishment, children learn to avoid it. The aim of fitness education is a habit that lasts.',
  },
  {
    ask: 'Which assessment is the most appropriate for a middle-school PE grade?',
    replies: [
      'Ranking the class by mile time',
      'Posting the class’s weights on the wall',
      'A checklist of cues for a skill that was taught',
      'Giving an A to the best athletes',
    ],
    right: 2,
    why: 'A checklist scores what was taught and shows growth. The other choices rank children on things they cannot fully control.',
  },
  {
    ask: 'A grade is 50% skills, 30% knowledge and 20% behavior. A student earns 80, 90 and 100. What is her grade?',
    replies: ['87', '90', '95', '85'],
    right: 0,
    why: '0.50 × 80 = 40, 0.30 × 90 = 27 and 0.20 × 100 = 20. 40 + 27 + 20 = 87.',
  },
  {
    ask: 'A teacher has 8 tablets for 32 children. Which use best matches the rule “technology adds activity or learning”?',
    replies: [
      'One line to film each child in turn',
      'Groups of four share one, film three attempts, watch, and swap while the rest keep practicing',
      'Only the teacher uses a tablet',
      'Tablets sit on a shelf all period',
    ],
    right: 1,
    why: 'The tablets add learning and nobody waits long. A single line is the same waiting problem as one ball.',
  },
  {
    ask: 'A classroom teacher asks you to keep a student out of PE to finish math. Which reply is best?',
    replies: [
      'Yes, he can miss it',
      'Only if he behaved badly',
      'Never, and tell her not to ask again',
      'PE is part of his learning too; let’s find another way to get the math done',
    ],
    right: 3,
    why: 'PE is not a reward or a punishment. A friendly offer to solve the real problem keeps both of you on the same side.',
  },
];
