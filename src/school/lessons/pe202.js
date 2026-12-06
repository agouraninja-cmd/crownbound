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

  // ═════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pe202-5',
    title: 'From standard to objective you can see',
    minutes: 13,
    goals: [
      'Turn a standard into a grade-level outcome and a unit objective',
      'Spot the four common mistakes in written objectives and fix them',
      'Write objectives for the skill, the knowledge and the behavior of a unit',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Less talk, more doing. Today you write the objectives a unit hangs on, and you fix bad ones until it is easy.',
        board: {
          title: 'Lesson 5: Standard to Objective',
          lines: [
            'Standard → outcome → unit objective',
            'A worked example, then yours',
            'Four mistakes people really make',
            'Skill, knowledge and behavior objectives',
          ],
        },
      },
      { say: 'You know the pieces. Lesson 1 gave you the five standards and backward design. PE 201 gave you the formula: who, does what, how well.' },
      {
        say: 'Now put them in a chain. Each link is smaller and more exact than the one above it.',
        board: {
          title: 'The chain',
          lines: [
            'STANDARD: broad, for all grades (skills)',
            'OUTCOME: for one grade (grade 7: forearm pass)',
            'UNIT OBJECTIVE: what YOUR class does by the end',
            'LESSON OBJECTIVE: one step toward it, today',
          ],
        },
      },
      { say: 'The standard and the outcome come from your state. The unit and lesson objectives are yours. That is where most of the real work is.' },
      {
        say: 'A worked example. Grade 7, a volleyball unit. Watch how a fuzzy idea becomes something you can count on a clipboard.',
        board: {
          title: 'Worked example: grade 7 volleyball',
          lines: [
            'Idea: “get good at passing”',
            'Who: each student',
            'Does what: forearm pass a tossed ball to a target zone',
            'How well: 3 of 5 tries, from 10 feet',
            'Seen by: a 5-try check in lesson 8',
          ],
        },
      },
      { say: 'Read it whole: each student forearm passes a tossed ball to a target zone, 3 of 5 tries from 10 feet. A stranger could check that.' },
      {
        check: {
          ask: 'Which is a unit objective you could check on a clipboard?',
          replies: [
            'Students will play volleyball',
            'Students will appreciate teamwork',
            'Each student serves underhand over the net 3 of 5 times from 15 feet',
            'Students will try their best',
          ],
          right: 2,
          why: 'It names who, an action you can see, and a number. Playing is an activity, not a result. Appreciating and trying cannot be seen or counted.',
        },
      },
      {
        say: 'Here are the mistakes teachers really make. Learn to spot them in your own drafts first.',
        board: {
          title: 'Four common mistakes',
          lines: [
            '1. An activity, not a result (“play soccer”)',
            '2. A verb you cannot see (“understand”)',
            '3. No “how well” (no number or level)',
            '4. Too many: six objectives in one lesson',
          ],
        },
      },
      { say: 'Mistake one is the most common. “Students will play kickball” says what they do in class, not what they can do after it.' },
      {
        lab: {
          title: 'Fix Noor’s objectives',
          at: 0,
          intro: 'Come to the demonstration table. Noor drafted objectives for her grade 4 jump rope unit. Each has one problem. Let’s find it.',
          steps: [
            {
              do: 'Read the first card',
              ask: '“Students will understand how to jump rope.” What is wrong?',
              replies: ['Understand cannot be seen', 'It has too many parts', 'Nothing'],
              right: 0,
              why: 'You cannot watch understanding. Change it to an action: each student jumps a self-turned rope 10 times in a row.',
            },
            {
              do: 'Read the second card',
              ask: '“Students will do jump rope stations.” What is wrong?',
              replies: ['It is an activity, not a result', 'The verb cannot be seen', 'It is too exact'],
              right: 0,
              why: 'Stations are what happens in class. An objective says what a student can do because of them.',
            },
            {
              do: 'Read the third card',
              see: '“Each student jumps a long rope turned by two partners.” There is an action and a who, but you notice something missing.',
            },
            {
              do: 'Name the missing piece',
              ask: 'What does the third card need?',
              replies: ['A “how well,” such as 5 jumps in a row', 'A harder skill', 'A second objective'],
              right: 0,
              why: 'Without a number or level you cannot tell met from not met. Five jumps in a row, entering without stopping the rope, is checkable.',
            },
          ],
          record: 'In your own words: which of the four mistakes do you think you are most likely to make, and why?',
          after: 'Three cards, three fixes. Do this to every draft you write, including your own.',
        },
      },
      {
        say: 'A unit needs more than a skill objective. Write one for each of three areas, so you teach and grade the whole of what matters.',
        board: {
          title: 'Three kinds of objective',
          lines: [
            'SKILL (psychomotor): what the body does',
            'KNOWLEDGE (cognitive): what the mind knows',
            'BEHAVIOR (affective): how the student acts',
            'Behavior must still be seen: “encourages a partner”',
          ],
        },
      },
      { say: 'Knowledge: each student names two cues of the forearm pass on an exit slip. Behavior: each student gives a partner one specific compliment.' },
      {
        check: {
          ask: 'Which behavior objective can be seen?',
          replies: [
            'Students will value fair play',
            'Each student shakes hands and says “good game” after each match',
            'Students will feel included',
          ],
          right: 1,
          why: 'Shaking hands and speaking are actions you can watch and tick. Valuing and feeling matter, but you see them only through actions like this one.',
        },
      },
      { say: 'Keep it to one to three objectives a lesson, and three to five for a unit. More than that and nobody, you included, will remember them.' },
      {
        code: {
          title: 'Three objectives for one unit',
          kind: 'write',
          prompt: 'Pick a unit for any grade (for example grade 5 basketball dribbling). Write three unit objectives, one each labelled Skill, Knowledge and Behavior, each with who, an action you can see, and a number or level.',
          starter: 'Skill: Students will get better at dribbling.\n\nKnowledge: Students will understand dribbling.\n\nBehavior: Students will appreciate teamwork.',
          tests: [
            { name: 'Labels Skill, Knowledge and Behavior', count: '\\b(skill|knowledge|behavior)\\s*:', min: 3, flags: 'i' },
            { name: 'At least three numbers (how well)', count: '\\b\\d+\\b', min: 3 },
            { name: 'No unseeable verbs (understand, appreciate, know, learn, better)', lacks: '\\b(understand|appreciate|know|learn|better)\\b', flags: 'i' },
            { name: 'Says who (each student)', uses: '\\beach (student|child|learner)\\b', flags: 'i' },
            { name: 'About 40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Start each line with its label: “Skill:”, “Knowledge:”, “Behavior:”.',
            'Begin each with “Each student” and a verb you can watch: dribbles, names, writes, gives.',
            'Skill: Each student dribbles with the fingertips around 6 cones in 30 seconds without losing the ball. Knowledge: names 2 cues. Behavior: gives 1 compliment.',
          ],
          solution: 'Skill: Each student dribbles with the fingertips, eyes up, around 6 cones in 30 seconds without losing the ball.\n\nKnowledge: Each student writes 2 cues for dribbling on an exit slip in lesson 4.\n\nBehavior: Each student gives a partner 1 specific compliment during every partner drill.',
          review: 'Each objective should have a label, “each student,” a verb that can be watched, and a number or level. Flag activities written as objectives, and feelings that cannot be seen.',
          after: 'Three objectives, each one checkable. That is the spine of a unit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a behavior objective still need an action you can see?',
          example: 'Because I cannot grade a feeling. If I write “encourages a partner,” I can hear it and tick it, and the student knows what to do.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you take those objectives and build a whole unit on a calendar, lesson by lesson.' },
    ],
    recap: [
      'Chain it: standard, then grade-level outcome, then unit objective, then lesson objective. Each is smaller and more exact.',
      'An objective is who, an action you can see, and how well. A stranger should be able to check it.',
      'Four mistakes: an activity instead of a result, an unseeable verb, no number, and too many objectives.',
      'Write skill, knowledge and behavior objectives, and make even behavior something you can see.',
    ],
    words: [
      { term: 'unit objective', means: 'what each student can do by the end of a unit, written so it can be checked' },
      { term: 'psychomotor', means: 'about movement and skill: what the body does' },
      { term: 'cognitive', means: 'about knowledge and thinking: what the mind knows' },
      { term: 'affective', means: 'about attitudes and behavior: how a student acts toward others and the activity' },
      { term: 'criterion', means: 'the “how well” of an objective, such as 3 of 5 tries' },
    ],
    homework: {
      deed: 'Write and fix skill, knowledge and behavior objectives for a real unit',
      how: '1) Open your state’s PE standards (search “[your state] physical education standards”) and pick one grade-level outcome. 2) Write a unit skill, knowledge and behavior objective for it. 3) Check each against the four mistakes and rewrite any that fail. 4) Keep the page: you will use it next lesson. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pe202-6',
    title: 'The block plan: a unit on a calendar',
    minutes: 13,
    goals: [
      'Lay out a unit as a block plan, lesson by lesson, on a real calendar',
      'Place the formative checks and the final check where they belong',
      'Plan time, space and equipment so every student is active',
    ],
    steps: [
      {
        say: 'Today the unit becomes a calendar. Teachers call it a block plan: one box per lesson, with the focus, the tasks and the check in each.',
        board: {
          title: 'Lesson 6: The Block Plan',
          lines: [
            'One box per lesson',
            'Inform, extend, refine, apply across the unit',
            'Checks: small in each box, one big at the end',
            'Time, space and equipment that keep all moving',
          ],
        },
      },
      { say: 'You already have the outcome and the evidence from Lesson 5. Backward design says the lessons come last. Now it is their turn.' },
      {
        say: 'Here is a worked block plan for the grade 7 volleyball unit. Read the first and last boxes before the middle ones.',
        board: {
          title: 'Block plan: grade 7 volleyball (8 lessons)',
          lines: [
            'L1 baseline check · forearm pass cues',
            'L2 pass to self, to wall · L3 partner toss-pass',
            'L4 set cues · L5 pass-set triangles',
            'L6 underhand serve · L7 2 v 2 cooperative rally',
            'L8 4 v 4 games + final pass check',
          ],
        },
      },
      { say: 'Notice the first box. A baseline check before any teaching tells you where students start, so you can show growth later.' },
      { say: 'Notice the games. Small-sided games, like 2 v 2, come before 6 v 6. More touches each, and fewer children standing in the back row.' },
      {
        check: {
          ask: 'Why does the block plan put 2 v 2 rallies before 4 v 4 games?',
          replies: [
            'Small games are easier to referee',
            'Each student gets far more touches, and the task is simpler',
            'It saves equipment',
            'Big games are not allowed in grade 7',
          ],
          right: 1,
          why: 'Fewer players means more touches each and fewer decisions. It is the apply stage made gentle, before the full game.',
        },
      },
      {
        say: 'Now the mistakes. Here are the ones that wreck real block plans.',
        board: {
          title: 'Block plan mistakes',
          lines: [
            'Games from day one, no skill lessons',
            'Final check with no baseline to compare',
            'A new skill every day, nothing practiced twice',
            'Forgetting the calendar: assemblies, testing, holidays',
          ],
        },
      },
      { say: 'The first one is tempting. Games are fun and look busy. But without skill lessons, the strong players touch the ball and the rest watch.' },
      { say: 'The calendar one bites everyone. Before you plan, mark the days you will lose. A plan for 8 lessons in a 6-lesson window fails on day one.' },
      {
        solve: {
          title: 'Fit the unit in the window',
          prompt: 'Your grade 7 class has PE on Monday, Wednesday and Friday. The unit runs for 4 weeks. One Friday is a holiday and one Wednesday is a school assembly. How many lessons do you really have for the unit?',
          answer: 10,
          unit: 'lessons',
          hints: [
            '3 days a week for 4 weeks.',
            '3 × 4 = 12 lessons on paper.',
            'Take away the 2 lost days.',
          ],
          solution: '3 lessons a week × 4 weeks = 12. One holiday and one assembly take 2 away. 12 − 2 = 10 lessons. Your 8-lesson block plan fits, with 2 to spare for re-teaching or a make-up check.',
          after: 'Two spare days is a gift. Leave room for re-teaching; you will need it.',
        },
      },
      { say: 'Now do it yourself on paper before you read on. Count first, plan second. That order saves you a rewrite.' },
      { say: 'Next, maximum participation. In a 40-minute class, aim for at least half the time spent moving. CDC and SHAPE America both point to that 50% goal.' },
      {
        say: 'Equipment decides whether that is possible. Plan it in the block plan, not on the morning of the lesson.',
        board: {
          title: 'Equipment math',
          lines: [
            'One ball per student, or per pair at most',
            'Lower nets, lighter balls for beginners',
            'Courts split into many small courts',
            'Count it, then write it in each box',
          ],
        },
      },
      {
        lab: {
          title: 'Set up for lesson 3',
          at: 1,
          intro: 'Come out to the gym floor. Noor is setting up lesson 3, partner toss-pass, for 28 students. Let’s check it before the class arrives.',
          steps: [
            {
              do: 'Count the balls',
              ask: 'Noor has 6 volleyballs for 28 students in pairs. What do you do?',
              replies: ['Add trainer balls or beach balls so every pair has one', 'Make groups of 5', 'Take turns in one line'],
              right: 0,
              why: '28 students make 14 pairs. Six balls leave 8 pairs waiting. Light trainer balls are cheaper and easier for beginners anyway.',
            },
            {
              do: 'Look at the space',
              see: 'One big net stretches across the middle. Fourteen pairs crowd around it, and the back pairs have no target at all.',
            },
            {
              do: 'Fix the space',
              ask: 'What is the best change?',
              replies: ['Pairs spread out along the walls, passing to each other with tape lines as targets', 'Everyone waits for the net', 'Half the class sits out'],
              right: 0,
              why: 'Partner passing needs no net. Tape lines or cones give every pair a target and a spot, so all 28 move at once.',
            },
            {
              do: 'Run the first two minutes',
              see: 'Every pair is passing. You walk the outside with a clipboard and mark three pairs who need the “flat platform” cue again.',
            },
          ],
          record: 'In your own words: how did changing the equipment and space change the time students spent moving?',
          after: 'Same lesson, twice the touches. Setup is teaching.',
        },
      },
      {
        check: {
          ask: 'Where should the unit’s fuller, summative check usually go?',
          replies: [
            'In the first lesson only',
            'In the last lesson or two, using the same task as the baseline',
            'Nowhere; the games show enough',
            'In a different unit',
          ],
          right: 1,
          why: 'The same task at the start and the end lets you show growth. Small formative checks fill the lessons in between.',
        },
      },
      {
        say: 'Last, check your block plan against your objectives. Every objective needs lessons that teach it and a check that sees it.',
        board: {
          title: 'The alignment check',
          lines: [
            'Each objective → which lessons teach it?',
            'Each objective → which check shows it?',
            'Each lesson → which objective does it serve?',
            'A lesson that serves none: cut it',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why put the same check at the start and the end of a unit?',
          look: ['baseline', 'growth', 'same', 'compare'],
          model: 'The baseline shows where each student started, and the same check at the end shows how far they came. Using the same task makes the two fair to compare, and it shows growth even for a student who is not the best.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A block plan puts the unit on a calendar: one box per lesson with its focus, tasks and check.',
      'Start with a baseline check and end with the same check, so you can show growth.',
      'Count the real days first, then plan small-sided games and enough equipment for everyone to move.',
      'Run an alignment check: every objective taught and checked, every lesson serving an objective.',
    ],
    words: [
      { term: 'block plan', means: 'a calendar of a unit, one box per lesson with its focus, tasks and check' },
      { term: 'baseline check', means: 'a check given before teaching, to see where students start' },
      { term: 'small-sided game', means: 'a game with few players a side, so each gets more turns' },
      { term: 'maximum participation', means: 'planning so as many students as possible move at the same time' },
      { term: 'alignment', means: 'objectives, lessons and checks all pointing at the same goal' },
    ],
    homework: {
      deed: 'Draw a block plan for the unit you wrote objectives for',
      how: '1) Take last lesson’s objectives. 2) Look at a real school calendar online (your local district posts one) and pick a 3–4 week window; count the PE days you would lose. 3) Draw one box per lesson on paper or in a spreadsheet: focus, main task, equipment and check. 4) Run the alignment check and fix one gap. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pe202-7',
    title: 'Designing a fitness circuit students enjoy',
    minutes: 13,
    goals: [
      'Build a station circuit that works all five parts of health-related fitness',
      'Use FITT to make a circuit easier or harder without singling anyone out',
      'Catch the common mistakes in fitness lessons, from myths to unsafe moves',
    ],
    steps: [
      {
        say: 'Today you design a fitness circuit for a real class. A circuit is the workhorse of fitness education, and most go wrong in the same few ways.',
        board: {
          title: 'Lesson 7: A Fitness Circuit',
          lines: [
            'Stations for the five parts of fitness',
            'Timing: work, rest and rotate',
            'Easier and harder versions at every station',
            'Mistakes and myths to catch',
          ],
        },
      },
      { say: 'You know the five parts and FITT from Lesson 2. A circuit lets every student touch each part in one class, all moving at once.' },
      {
        say: 'Here is a worked example for grade 6, 28 students, seven stations of four students each.',
        board: {
          title: 'Grade 6 circuit (7 stations × 4)',
          lines: [
            '1 jump rope (cardio) · 2 wall push-ups (strength)',
            '3 plank hold (endurance) · 4 step-ups on a low step',
            '5 hamstring stretch (flexibility) · 6 agility ladder',
            '7 “why” card: read one fact, tell your group',
            '40 s work · 20 s rotate · music marks both',
          ],
        },
      },
      { say: 'Notice station 7. A short knowledge station keeps it from being only sweat. Students learn why a plank helps, not just how.' },
      { say: 'Notice what is missing: body composition has no station. You do not train it directly. It changes slowly with activity, sleep and food.' },
      { say: 'And you never weigh or measure a child’s body in front of others. Many districts leave body composition out of PE grades entirely.' },
      {
        check: {
          ask: 'A student asks if crunches will burn the fat off her stomach. What is the accurate answer?',
          replies: [
            'Yes, crunches burn fat right where you do them',
            'No, you cannot pick where you lose fat; crunches build the muscle underneath',
            'Only if you do 500 a day',
            'Yes, but only in the morning',
          ],
          right: 1,
          why: 'Spot reduction is a myth. Fat loss happens across the whole body. Crunches strengthen the abdominal muscles, which is still a good reason to do them.',
        },
      },
      {
        say: 'Every station needs an easier and a harder version, posted on the card. Students choose. Nobody is told in front of others to do the easy one.',
        board: {
          title: 'Same station, three choices',
          lines: [
            'Push-ups: wall · knees · toes',
            'Plank: knees · forearms · lift one foot',
            'Jump rope: jog in place · single bounce · alternate feet',
            'The student picks; you nudge quietly',
          ],
        },
      },
      { say: 'That is FITT in action. Intensity changes with the version. Time changes with work and rest. Type changes with the station.' },
      { say: 'Frequency is the part a circuit cannot do alone. Send a short version home so students can repeat it on days without PE, if they choose.' },
      { say: 'Now work out the timing. Get it wrong and the music runs out, or the class ends before the second round.' },
      {
        solve: {
          title: 'How long is the circuit?',
          prompt: 'Your circuit has 7 stations. Students work 40 seconds at each and take 20 seconds to rotate to the next. They go around twice. How many minutes does the circuit take?',
          answer: 14,
          unit: 'minutes',
          hints: [
            'Each station takes 40 + 20 seconds.',
            '60 seconds × 7 stations = 7 minutes for one round.',
            'Two rounds.',
          ],
          solution: '40 s work + 20 s rotate = 60 s, or 1 minute per station. 7 stations = 7 minutes a round. 2 rounds = 14 minutes. Add a warm-up and a cool-down and it fills about 25 minutes of class.',
          after: 'Know your timing before class, and the music can run the circuit for you.',
        },
      },
      {
        lab: {
          title: 'Walk the circuit before class',
          at: 1,
          intro: 'Come to the gym floor. Noor set up the grade 6 circuit. Walk it with me the way you would before students arrive.',
          steps: [
            {
              do: 'Look at the step-up station',
              see: 'The step is a stack of two gym mats that slide a little when you press on them with your foot.',
            },
            {
              do: 'Decide on the step',
              ask: 'What do you do about the sliding mats?',
              replies: ['Swap in a stable low step or a bottom bleacher row', 'Tell students to be careful', 'Leave it; it adds balance work'],
              right: 0,
              why: 'A surface that moves under a step-up can cause a fall. Fix the hazard before class rather than warn about it.',
            },
            {
              do: 'Read the stretch card',
              see: 'It shows a bouncing toe-touch. You know ballistic bouncing is not the best choice for a general class.',
            },
            {
              do: 'Choose a better stretch',
              ask: 'Which version fits a beginner class best?',
              replies: ['A slow, held sit-and-reach, one leg bent, 20–30 seconds', 'Bounce harder for more range', 'Skip flexibility'],
              right: 0,
              why: 'A slow, held stretch is safe and easy to teach. Hold it after the warm-up, not on cold muscles, and never to pain.',
            },
            {
              do: 'Check the spacing',
              see: 'The jump rope station is next to the agility ladder. You move it to the open corner so the ropes swing clear of everyone.',
            },
          ],
          record: 'In your own words: what are three things you check on a circuit before the first student arrives?',
          after: 'A walk-through takes two minutes and prevents most injuries. Make it a habit.',
        },
      },
      { say: 'You fixed three things in two minutes. In a real school, write them on your plan so next year’s setup starts safe.' },
      { say: 'Other mistakes to catch: no warm-up, fast reps with poor form, music too loud to hear a stop, and posting who did the most push-ups.' },
      {
        check: {
          ask: 'A student finishes only 6 push-ups while friends do 20. What is the best thing to record and say?',
          replies: [
            'Post the class ranking to motivate her',
            'Record it privately and help her set her own goal, such as 8 by next month',
            'Tell her she failed',
            'Move her to the easy station in front of everyone',
          ],
          right: 1,
          why: 'Compare her with her own past and set a goal she can reach. Rankings embarrass the children who most need to keep moving.',
        },
      },
      {
        say: 'One more line in every plan: what to do if a student feels sick. Stop, sit, tell the teacher. Know who your school nurse is and where the AED is.',
        board: {
          title: 'Safety lines on every circuit plan',
          lines: [
            'Warm-up first, cool-down last',
            'Form before speed: “slow and strong”',
            'A stop signal everyone can hear',
            'Feel dizzy or chest pain? Stop and tell me',
            'Nurse, AED and first aid kit: know where',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: design one station with an easier, a middle and a harder version, and say which part of fitness it builds.',
          example: 'Squats for muscular strength and endurance: sit-to-stand from a chair, bodyweight squats, squats with a 3-second lower.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A circuit lets every student work on several parts of fitness at once. Add a short knowledge station so they learn why.',
      'Post an easier, middle and harder version at every station and let students choose.',
      'Spot reduction is a myth; body composition is never trained or measured in public.',
      'Walk the circuit first: stable surfaces, held stretches, space between stations and a clear stop signal.',
    ],
    words: [
      { term: 'circuit', means: 'a set of stations students rotate through on a timer' },
      { term: 'station', means: 'one spot in a circuit with its own task and card' },
      { term: 'spot reduction', means: 'the false idea that exercising one body part burns fat from that part' },
      { term: 'static stretch', means: 'a stretch held still for a time, such as 20–30 seconds' },
      { term: 'AED', means: 'automated external defibrillator: a device for sudden cardiac arrest that talks the user through each step' },
    ],
    homework: {
      deed: 'Design a 6-station fitness circuit and test it on yourself',
      how: '1) On one page, design a 6-station circuit for a grade you choose, with easier, middle and harder versions on each station card. 2) Set the timing and work out the total minutes. 3) Try one round yourself at an easy-to-middle level, in a clear space, and stop if anything hurts. 4) Write one change you would make. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pe202-8',
    title: 'Rubrics that two teachers score the same',
    minutes: 13,
    goals: [
      'Write rubric levels that describe what you can see, not how good it feels',
      'Score a performance with a rubric and check agreement with another scorer',
      'Fix the rubric mistakes that make grades unfair',
    ],
    steps: [
      {
        say: 'In Lesson 3 you met rubrics. Today you make them work. A good rubric gives the same score no matter who holds the clipboard.',
        board: {
          title: 'Lesson 8: Rubrics That Hold Up',
          lines: [
            'Levels you can see',
            'Scoring practice',
            'Do two scorers agree?',
            'Mistakes that make grades unfair',
          ],
        },
      },
      { say: 'The test of a rubric is called reliability. If you and a colleague watch the same pass and give different scores, the rubric is the problem.' },
      {
        say: 'Here is a weak rubric and a stronger one for the forearm pass. Look at the words in each level.',
        board: {
          title: 'Weak vs stronger',
          lines: [
            'WEAK 3: excellent pass · 2: good · 1: poor',
            'STRONG 3: flat platform, legs push, to target',
            'STRONG 2: flat platform, arms swing, near target',
            'STRONG 1: arms split or bent, ball goes wild',
          ],
        },
      },
      { say: '“Excellent” and “good” are opinions. “Flat platform” and “to target” are things you can see. Write levels a student could read and copy.' },
      {
        say: 'The common rubric mistakes, the ones you will see in real schools.',
        board: {
          title: 'Rubric mistakes',
          lines: [
            'Opinion words: good, great, poor',
            'Too many criteria to watch at once',
            'Levels that skip: a gap between 2 and 3',
            'Scoring effort or body, not the skill taught',
          ],
        },
      },
      { say: 'Gaps matter too. If level 3 is “all cues” and level 2 is “two cues,” where does a student with three of four go? Every try needs exactly one home.' },
      { say: 'Two to four criteria is plenty for a skill you watch live. A student moves fast. You cannot see seven things in one pass.' },
      {
        check: {
          ask: 'A rubric level says “Shows great effort and a nice pass.” What is the main problem?',
          replies: [
            'It is too short',
            'It uses opinion words, so two scorers will disagree',
            'It should say “excellent”',
            'Rubrics should not mention passing',
          ],
          right: 1,
          why: 'Great and nice mean different things to different people. Name what you can see, such as a flat platform and the ball reaching the target.',
        },
      },
      {
        lab: {
          title: 'Score the passes',
          at: 1,
          intro: 'Come to the gym floor. Noor will pass five balls while you score each with the strong rubric. I will score them too, and we compare.',
          steps: [
            {
              do: 'Watch pass 1',
              ask: 'Flat platform, legs push, ball lands in the target hoop. What score?',
              replies: ['3', '2', '1'],
              right: 0,
              why: 'All three things in level 3 are there: platform, legs and target.',
            },
            {
              do: 'Watch pass 2',
              ask: 'Flat platform, but she swings her arms up and the ball lands a step outside the hoop. What score?',
              replies: ['3', '2', '1'],
              right: 1,
              why: 'Level 2 is a flat platform with an arm swing, near the target. That is exactly what you saw.',
            },
            {
              do: 'Watch passes 3 to 5',
              see: 'You score 3, 1, 2. The professor scores 3, 1, 3. On pass 5 her arms were flat and her legs pushed, but the ball landed just outside.',
            },
            {
              do: 'Settle the disagreement',
              ask: 'Legs pushed and arms flat, but the ball missed. What is the best fix?',
              replies: ['Make the rubric say what counts when cues and target disagree', 'Flip a coin', 'Let the higher score win'],
              right: 0,
              why: 'A disagreement shows a gap in the rubric. Decide whether the cues or the target come first, and write it in so the next scorer knows.',
            },
          ],
          record: 'In your own words: what did the disagreement on pass 5 tell you about the rubric?',
          after: 'Four of five agreed. That is good, and the fifth showed you how to make it better.',
        },
      },
      {
        say: 'You can measure agreement. Count how many performances both scorers gave the same score, divide by the total, and make it a percent.',
        board: {
          title: 'Percent agreement',
          lines: [
            'Same score ÷ total scored × 100',
            'Our five passes: 4 ÷ 5 × 100 = 80%',
            'Around 80% or more: usable',
            'Lower: rewrite the levels and score again',
          ],
        },
      },
      {
        solve: {
          title: 'Do the scorers agree?',
          prompt: 'You and a colleague each score the same 20 students on the overhand throw rubric. You give the same score to 17 of them. What is your percent agreement?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Same scores ÷ total scored.',
            '17 ÷ 20 = 0.85.',
            'Multiply by 100.',
          ],
          solution: '17 ÷ 20 = 0.85. 0.85 × 100 = 85%. That is good agreement. Look at the 3 disagreements to see which level wording caused them, and tighten it.',
          after: 'Doing this once a year with a colleague keeps a department’s grades fair.',
        },
      },
      { say: 'Also practice on video. Film a willing adult or use a published skill video, score it, wait a day, and score it again. You should agree with yourself.' },
      {
        check: {
          ask: 'Your scores and a colleague’s agree on only 11 of 20 students. What should you do first?',
          replies: [
            'Average the two scores and move on',
            'Look at where you disagreed and rewrite the unclear level wording',
            'Stop using rubrics',
            'Use only your own scores',
          ],
          right: 1,
          why: '55% means the rubric is unclear. The disagreements point straight at the words to fix. Then score a few again together.',
        },
      },
      { say: 'Never fold effort or size into a skill rubric. Score effort on its own line, if you score it at all, so each grade means one thing.' },
      { say: 'Share the rubric with students before they try. A student who knows “flat platform” is level 3 can coach herself and her partner.' },
      {
        say: 'Your checklist before you use any rubric.',
        board: {
          title: 'Before you use a rubric',
          lines: [
            'Each level: things you can see',
            'Two to four criteria, no more',
            'No gaps or overlaps between levels',
            'Tried on a few performances, agreed with a colleague',
            'Shown to students before they are scored',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: take one opinion word, such as “good,” from a rubric and rewrite the level so anyone could score it.',
          example: '“Good jump” becomes “takes off from two feet, swings the arms, and lands on two feet with bent knees.”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A rubric is reliable when two scorers give the same score. Opinion words make them disagree.',
      'Use two to four criteria a teacher can see in one try, with no gaps between levels.',
      'Percent agreement = same scores ÷ total × 100. Around 80% or more is usable; lower means rewrite.',
      'Share the rubric before students are scored, so they can coach themselves.',
    ],
    words: [
      { term: 'reliability', means: 'how consistently an assessment gives the same result, from scorer to scorer or day to day' },
      { term: 'percent agreement', means: 'the share of performances two scorers scored the same, as a percent' },
      { term: 'criterion (rubric)', means: 'one thing a rubric looks at, such as the platform or the target' },
      { term: 'descriptor', means: 'the words in a rubric level that say what that level looks like' },
    ],
    homework: {
      deed: 'Test your rubric with a second scorer and compute the agreement',
      how: '1) Take a skill rubric (yours from Lesson 3 or a new one) and rewrite any opinion words. 2) Find a free skill demonstration video online, or film a willing adult friend doing the skill 5–10 times. 3) You and a friend each score every try alone. 4) Compute percent agreement and rewrite the level that caused the most disagreement. About 30 minutes.',
    },
  },

  // ═════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pe202-9',
    title: 'The principal wants a year plan by Friday',
    minutes: 13,
    goals: [
      'Read and build the documents of a PE program: scope and sequence, curriculum map and pacing guide',
      'Balance a year across the standards and revisit key skills each year',
      'Send the plan to a principal in a short, clear email',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Here is a real Monday: you are new at a middle school, and the principal asks for your year plan by Friday.',
        board: {
          title: 'Lesson 9: The Year Plan',
          lines: [
            'The case: a new job, a Friday deadline',
            'Three documents and what each is for',
            'Balance across the five standards',
            'The email that goes with it',
          ],
        },
      },
      { say: 'First, ask what already exists. Many districts adopt a curriculum, and some write their own. Never rebuild what your district already requires.' },
      {
        say: 'You will hear three names for planning documents. They overlap, and schools use the words loosely, so ask what yours means.',
        board: {
          title: 'Three planning documents',
          lines: [
            'SCOPE AND SEQUENCE: what is taught, in what order, by grade',
            'CURRICULUM MAP: the year, unit by unit, with standards',
            'PACING GUIDE: how many weeks or lessons each unit gets',
            'Usually one shared spreadsheet or document',
          ],
        },
      },
      { say: 'Free published curricula exist too. OPEN Physical Education offers free unit plans tied to the national standards. Adapt them; do not copy blind.' },
      {
        say: 'Here is a slice of a grade 7 curriculum map. Read across a row: the unit, its weeks, and which standards it serves.',
        board: {
          title: 'Grade 7 map (first semester)',
          lines: [
            'Wk 1–2  Routines, baseline fitness · S4, S3',
            'Wk 3–6  Invasion games: soccer, ultimate · S1, S2',
            'Wk 7–9  Fitness circuits and goal setting · S3, S5',
            'Wk 10–13  Net games: volleyball · S1, S2, S4',
            'Wk 14–17  Dance and rhythm · S1, S5',
          ],
        },
      },
      { say: 'Notice the games are grouped by type: invasion, net and wall, striking and fielding, target. Tactics learned in one carry to the others.' },
      {
        check: {
          ask: 'The old map has football, basketball, soccer and flag football all year, and nothing else. What is the main problem?',
          replies: [
            'Too few units',
            'Only invasion games, so other skills, fitness and lifetime activities are missing',
            'Football is not allowed',
            'Nothing; students like those sports',
          ],
          right: 1,
          why: 'All four are invasion games. A balanced year reaches all five standards and includes net games, fitness, dance and lifetime activities students can do as adults.',
        },
      },
      {
        check: {
          ask: 'Your district has adopted a published PE curriculum. What do you do with it in your year plan?',
          replies: [
            'Ignore it and write your own',
            'Start from it, follow what is required, and adapt for your students and calendar',
            'Copy it exactly, even the dates',
          ],
          right: 1,
          why: 'A district curriculum is part of your job. You follow what it requires and adapt the details, such as pacing and equipment, to your school.',
        },
      },
      { say: 'Lifetime activities matter most at the upper grades: walking, cycling, dance, yoga, swimming, tennis. Things a forty-year-old still does.' },
      { say: 'Revisit skills each year at a higher level. Grade 6 throws to a partner. Grade 8 throws to a moving teammate in a game. That is a spiral.' },
      {
        solve: {
          title: 'How much of the year is fitness?',
          prompt: 'Your year has 80 PE lessons after holidays and testing. Your draft map gives fitness units 12 lessons. What percent of the year is that?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Fitness lessons ÷ all lessons.',
            '12 ÷ 80 = 0.15.',
            'Multiply by 100.',
          ],
          solution: '12 ÷ 80 = 0.15, and 0.15 × 100 = 15%. Fitness also lives inside other units, in warm-ups and active games, so the stand-alone units are only part of it.',
          after: 'Numbers like this help you defend a balanced map in a meeting.',
        },
      },
      {
        lab: {
          title: 'Review the old curriculum map',
          at: 0,
          intro: 'Come to the demonstration table. Here is the map the last teacher left. Let’s read it the way a department head would.',
          steps: [
            {
              do: 'Read the standards column',
              see: 'Every unit lists S1, skills. S3, fitness, shows up once, as “mile run day.” S4 and S5 appear nowhere.',
            },
            {
              do: 'Find the biggest gap',
              ask: 'Which change does the most good first?',
              replies: ['Add a fitness unit with goal setting and tie behavior and value goals to every unit', 'Add a second mile run', 'Cut dance'],
              right: 0,
              why: 'A real fitness unit teaches the why and how, not just a test. Behavior and value can ride inside every unit with a clear objective.',
            },
            {
              do: 'Read the pacing column',
              see: 'Basketball runs 9 weeks. Every other unit gets 1 or 2 weeks, too short to learn anything.',
            },
            {
              do: 'Fix the pacing',
              ask: 'What is the best change?',
              replies: ['Shorten basketball and give each unit 3–5 weeks', 'Add more one-week units', 'Keep it; basketball is popular'],
              right: 0,
              why: 'Skills need repeated practice, as you saw in Lesson 1. Fewer, longer units beat many tiny ones.',
            },
          ],
          record: 'In your own words: what would you tell the principal is wrong with the old map, in two sentences?',
          after: 'You found the gaps a principal will ask about. Now you can explain your fixes.',
        },
      },
      {
        say: 'Before you send it, run a quick review. Principals and district coordinators ask these questions.',
        board: {
          title: 'Before you send the plan',
          lines: [
            'Matches the state standards and any district curriculum',
            'All five standards reached across the year',
            'Units 3–5 weeks long, built simple to complex',
            'Lifetime activities, especially in upper grades',
            'Days lost to testing and events counted',
          ],
        },
      },
      { say: 'Keep the map in one shared file with a date in its name. Next year you, or the teacher after you, will start from it.' },
      { say: 'Then write the email. Short. Attach the map. Say what changed and why in a sentence or two, and offer to talk it through.' },
      {
        code: {
          title: 'Email the principal your year plan',
          kind: 'write',
          prompt: 'Write a short email to your principal sending your grade 7 year plan. Greet her, say it is attached and aligned to the state standards, name two changes from the old plan and why, and offer to meet. About 60 to 150 words.',
          starter: 'here is the plan',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'Starts with a greeting', uses: '^\\s*(dear|hi|hello|good morning)\\b', flags: 'i' },
            { name: 'Says the plan is attached', uses: '\\battach', flags: 'i' },
            { name: 'Names the standards', uses: '\\bstandards?\\b', flags: 'i' },
            { name: 'Offers to meet or talk', uses: '\\b(meet|meeting|talk|walk you through|questions)\\b', flags: 'i' },
          ],
          hints: [
            'Open with “Dear Dr. Ellis,” and one line saying the plan is attached.',
            'Name two changes: for example, a fitness unit with goal setting, and longer units of 3–5 weeks. Give one reason each.',
            'Close with an offer: “I would be glad to meet and walk you through it.” Then your name.',
          ],
          solution: 'Dear Dr. Ellis,\n\nAttached is my grade 7 PE year plan, aligned to our state standards. Two changes from last year: I added a four-week fitness unit where students set personal goals, so the fitness standard is taught and not only tested. I also lengthened units to three to five weeks, because students need repeated practice to improve. The year now includes net games and dance alongside invasion games.\n\nI would be glad to meet this week and walk you through it.\n\nThank you,\nMs. Park',
          review: 'A short, professional email: greeting, the attachment, two specific changes with reasons tied to standards or learning, and an offer to meet. Flag vague claims like “it is much better now.”',
          after: 'Clear and short. Principals read dozens of emails a day, and this one gets a yes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a year of only popular team sports a weak PE program?',
          look: ['standards', 'fitness', 'lifetime', 'balance'],
          model: 'It reaches mostly the skills standard and leaves out fitness, behavior and value. Students who are not into team sports get little, and they leave without lifetime activities they can keep doing as adults.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson is another job day you will face in many states: fitness testing. Done badly it shames. Done well it teaches.' },
    ],
    recap: [
      'Ask what your district already requires before you plan. Use scope and sequence, curriculum map and pacing guide.',
      'Balance the year across all five standards and across types of games, fitness, dance and lifetime activities.',
      'Fewer, longer units of 3–5 weeks, with skills revisited at a higher level each year.',
      'Send the plan in a short email: attached, two changes and why, and an offer to meet.',
    ],
    words: [
      { term: 'scope and sequence', means: 'what is taught and in what order, across the grades' },
      { term: 'curriculum map', means: 'a year laid out unit by unit, with the standards each unit serves' },
      { term: 'pacing guide', means: 'how many weeks or lessons each unit gets' },
      { term: 'lifetime activity', means: 'an activity people can keep doing as adults, such as walking, dance or tennis' },
      { term: 'spiral curriculum', means: 'a plan that returns to the same skills each year at a higher level' },
    ],
    homework: {
      deed: 'Draft a one-semester curriculum map for one grade',
      how: '1) Pick a grade and open your state’s PE standards. 2) In a spreadsheet, list 4–6 units for one semester with the weeks each gets and the standards each serves. 3) Run the “before you send” list on it. 4) Write the two-change email as if to a principal and save it with the map. About 40 minutes. OPEN Physical Education has free unit plans you can look at.',
      link: 'https://openphysed.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pe202-10',
    title: 'Fitness testing day, done right',
    minutes: 14,
    goals: [
      'Name the parts of a common school fitness test and what each measures',
      'Run a test day that is private, safe and fair',
      'Use and report results for personal goals, not grades or rankings',
    ],
    steps: [
      {
        say: 'The case: your district requires a fitness test in grades 4 to 9 each spring. You decide if it is a day students dread or one they learn from.',
        board: {
          title: 'Lesson 10: Fitness Testing Day',
          lines: [
            'What the test measures',
            'Before: practice, permission, health plans',
            'During: privacy and safety',
            'After: personal goals and a private report',
          ],
        },
      },
      { say: 'Some states require a fitness test, and some districts choose one. Check yours. The most common in U.S. schools is FitnessGram.' },
      { say: 'FitnessGram was built by The Cooper Institute in Dallas. Its makers say plainly that scores are for personal goals, not for grades.' },
      {
        say: 'FitnessGram tests the health-related parts you met in Lesson 2. Each has a choice of test items.',
        board: {
          title: 'FitnessGram, by part',
          lines: [
            'AEROBIC: PACER shuttle run, mile, or walk test',
            'STRENGTH and ENDURANCE: curl-ups, push-ups',
            'FLEXIBILITY: back-saver sit-and-reach, shoulder stretch',
            'TRUNK: trunk lift',
            'BODY COMPOSITION: often optional; handle with care',
          ],
        },
      },
      { say: 'The PACER is a shuttle run across 20 meters, or 15 in a small gym, to beeps that get faster. She runs until she cannot keep up. Laps are her score.' },
      {
        say: 'Scores are compared with health standards, not with other children. A score lands in the Healthy Fitness Zone, or in a needs-improvement zone.',
      },
      {
        check: {
          ask: 'What does it mean that FitnessGram scores are criterion-referenced?',
          replies: [
            'Each child is ranked against the class',
            'Each score is compared with a health standard for age and sex',
            'Only the top scores count',
            'Scores are guessed by the teacher',
          ],
          right: 1,
          why: 'A criterion is a fixed health standard. Every child can reach the Healthy Fitness Zone, so it is not a ranking. That is also why it is not meant for grades.',
        },
      },
      {
        say: 'Before test day: teach and practice each item in earlier lessons, so no child meets the PACER for the first time while others watch.',
        board: {
          title: 'Before test day',
          lines: [
            'Practice every item in class first',
            'Check health plans with the school nurse',
            'Know the exemptions and your district rules',
            'Send families a note on what and why',
          ],
        },
      },
      { say: 'The nurse knows which students have asthma, heart conditions or other plans. Read those before testing. A student with an inhaler keeps it close.' },
      {
        lab: {
          title: 'Set up the PACER',
          at: 1,
          intro: 'Come out to the gym floor. Noor is setting up the PACER for 28 students. We will check the setup and run the first group.',
          steps: [
            {
              do: 'Measure the lanes',
              see: 'Two lines of cones 20 meters apart, with 14 lanes wide enough for one runner each. The audio cadence is on the speaker, and you test the volume from the far end.',
            },
            {
              do: 'Plan the groups',
              ask: 'How do you run 28 students in 14 lanes most privately?',
              replies: ['Two groups of 14; partners quietly count laps on a card turned face down', 'One student at a time while everyone watches', 'Announce each score as students stop'],
              right: 0,
              why: 'In a group no runner is on show. Cards go to you face down, and nothing is said aloud. Many teachers also let students choose their group.',
            },
            {
              do: 'Run the first group',
              see: 'Runners stop when they miss the line twice, as the rules say. They walk to cool down. One student stops early, pale and breathing hard, holding his chest.',
            },
            {
              do: 'Respond to the student',
              ask: 'What do you do first?',
              replies: ['Stop his test, sit him down, stay with him and call the nurse', 'Tell him to walk it off', 'Let him rest and try again in five minutes'],
              right: 0,
              why: 'Chest pain or faintness means stop and get help. You do not diagnose. Follow your school’s emergency plan, call 911 if he worsens, and know where the AED is.',
            },
          ],
          record: 'In your own words: what in this setup kept students from being watched or compared?',
          after: 'Safe, private and organized. That is how a test day should feel.',
        },
      },
      {
        say: 'Body composition is the most sensitive part. If your district includes it, measure in private, one child at a time, and never say the number aloud.',
      },
      {
        solve: {
          title: 'Plan the PACER time',
          prompt: 'You have 28 students and 14 lanes, so two groups. Allow 4 minutes to set up and explain, and up to 12 minutes for each group to run and cool down. How many minutes should you plan for the PACER?',
          answer: 28,
          unit: 'minutes',
          hints: [
            'Two groups × 12 minutes.',
            '24 minutes of running and cool-down.',
            'Add the 4 minutes of setup.',
          ],
          solution: '2 groups × 12 minutes = 24 minutes. Plus 4 minutes of setup = 28 minutes. In a 45-minute class that leaves time for a warm-up and a calm finish, so the PACER fits one day.',
          after: 'Planning the minutes means nobody is rushed, and rushing is when people get hurt.',
        },
      },
      {
        check: {
          ask: 'After the test, how should results be used?',
          replies: [
            'As 30% of the PE grade',
            'Posted on the wall to motivate',
            'Shared privately so each student sets a personal goal',
            'Ignored',
          ],
          right: 2,
          why: 'Results are for the student’s health goals and for families. Grading them punishes things like genetics and growth. Posting them embarrasses.',
        },
      },
      {
        say: 'After the test, students get their own report and set one goal. Families get a private report too, often printed from the FitnessGram software.',
        board: {
          title: 'After the test',
          lines: [
            'Each student: own results, one goal, one plan',
            'Families: a private report and what it means',
            'You: class trends to plan next year’s units',
            'Never: grades, rankings or posted scores',
          ],
        },
      },
      { say: 'You can also use class results to teach better. If most students miss the curl-up zone, your plan needs more core work next year.' },
      { say: 'If a result worries you, such as a student who cannot finish one lap, talk to the nurse and the family. You note it. Doctors diagnose.' },
      {
        note: {
          prompt: 'In your own words: write the two sentences you would say to a class before the PACER to make it feel safe and personal.',
          example: 'This is about your own heart and lungs, not a race against anyone. Run your own pace, stop when you need to, and we will use your score to set your own goal.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'FitnessGram tests aerobic capacity, strength and endurance, flexibility and, optionally, body composition, against health standards.',
      'Before test day: practice every item, check health plans with the nurse, and tell families what and why.',
      'During: test in groups, record privately, stop anyone with chest pain or faintness and get help.',
      'After: private results and a personal goal. Never grade, rank or post fitness scores.',
    ],
    words: [
      { term: 'FitnessGram', means: 'a widely used U.S. school fitness assessment from The Cooper Institute' },
      { term: 'PACER', means: 'a shuttle-run test across 20 or 15 meters to beeps that speed up' },
      { term: 'Healthy Fitness Zone', means: 'FitnessGram’s range of scores linked to good health for a child’s age and sex' },
      { term: 'criterion-referenced', means: 'compared with a fixed standard, not with other people' },
      { term: 'health plan', means: 'a school nurse’s plan for a student’s medical condition, such as asthma' },
    ],
    homework: {
      deed: 'Write a test-day plan and a family letter for a fitness test',
      how: '1) Read the free overview of FitnessGram’s test items on its website. 2) Write a one-page plan for one class: the items, groups, timing, privacy steps and what to do if a student feels unwell. 3) Write a short letter to families saying what the test is, why, and how results will be shared privately. About 35 minutes.',
      link: 'https://fitnessgram.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pe202-11',
    title: 'Grades, report cards and the upset parent',
    minutes: 14,
    goals: [
      'Read and use a standards-based report card scale',
      'Keep a gradebook of evidence that supports every grade',
      'Answer an upset parent calmly, with evidence and a plan',
    ],
    steps: [
      {
        say: 'Today’s case: a parent emails you, upset. Her son, a strong athlete, got a 2 on the report card in PE. She wants it changed.',
        board: {
          title: 'Lesson 11: Grades and Parents',
          lines: [
            'The standards-based report card',
            'A gradebook built on evidence',
            'Most recent evidence, not just the average',
            'The reply to the parent',
          ],
        },
      },
      { say: 'Many U.S. elementary schools, and some middle schools, now use standards-based report cards. Instead of a letter, each standard gets a level.' },
      {
        say: 'A common four-level scale. Schools word it differently, so learn yours.',
        board: {
          title: 'A common 4-level scale',
          lines: [
            '4  Exceeds the standard',
            '3  Meets the standard',
            '2  Approaching the standard',
            '1  Beginning',
          ],
        },
      },
      { say: 'Her son has a 3 for skills, but a 2 for behavior. Your gradebook shows why: he argued calls and refused to rotate with a partner several times.' },
      { say: 'That is the point of a gradebook of evidence. Every level ties to dated notes, checklists and rubric scores, not memory or impression.' },
      {
        say: 'A gradebook in PE is usually a spreadsheet or the school’s online system. Keep it simple and dated.',
        board: {
          title: 'A gradebook row',
          lines: [
            'Student · standard · date · task · score · note',
            'Jaden · S4 · Oct 3 · partner rotation · 2',
            '   note: refused to rotate, argued two calls',
            'Jaden · S4 · Oct 17 · partner rotation · 3',
          ],
        },
      },
      {
        check: {
          ask: 'Which gradebook note is most useful in a talk with a parent?',
          replies: [
            '“Bad attitude”',
            '“Oct 3, partner drill: refused to rotate twice, argued two calls”',
            '“Not a team player”',
            '“Needs to try harder”',
          ],
          right: 1,
          why: 'A dated, specific note says what happened, so a parent can see it and the student can change it. Labels like “bad attitude” start arguments.',
        },
      },
      { say: 'Standards-based grading usually looks at the most recent, consistent evidence, not the plain average. Students who grow should get credit for it.' },
      {
        solve: {
          title: 'Average versus most recent',
          prompt: 'A student’s scores on the skills standard, in order, are 1, 2, 3 and 3 on a four-level scale. What is the plain average of the four scores?',
          answer: 2.25,
          tolerance: 0.01,
          hints: [
            'Add the four scores.',
            '1 + 2 + 3 + 3 = 9.',
            '9 ÷ 4.',
          ],
          solution: '1 + 2 + 3 + 3 = 9, and 9 ÷ 4 = 2.25. But her last two scores are both 3, so a most-recent, consistent rule reports a 3. Averaging would punish her for where she started.',
          after: 'That is why many schools use the most recent consistent level. Check your district’s rule.',
        },
      },
      {
        say: 'Now the parent. Here is how professionals answer an upset email.',
        board: {
          title: 'Answering an upset parent',
          lines: [
            'Thank her and show you share the goal',
            'Give the evidence: dates and what you saw',
            'Name what is going well, too',
            'A plan: what he can do to reach a 3',
            'Offer a call or meeting; keep it about her child',
          ],
        },
      },
      { say: 'Answer within a day or two, during work hours, and never in anger. If an email makes you angry, write a draft, wait, and reread it.' },
      { say: 'Talk only about her child. Under FERPA you share his records with his parent, and never another student’s scores or names.' },
      {
        check: {
          ask: 'The parent writes, “Other boys argued too and got 3s.” What is the best reply?',
          replies: [
            'Name the other boys and their scores',
            'I can only discuss Jaden. Here is what I saw and how he can move to a 3.',
            'Change his grade to end the argument',
            'Ignore that part of the email',
          ],
          right: 1,
          why: 'Other students’ records are private. Bring it back to her son, his evidence and a clear path forward.',
        },
      },
      { say: 'Notice what you will not do: change a grade because someone is upset. A grade changes when the evidence changes.' },
      { say: 'If the talk gets heated, or a parent asks to appeal, bring in your principal. Know your school’s grade appeal policy before you need it.' },
      {
        code: {
          title: 'Reply to the upset parent',
          kind: 'write',
          prompt: 'Reply to Jaden’s mother, who is upset about his 2 in behavior. Thank her, give dated evidence, say what is going well, give a plan to reach a 3, and offer a call. About 90 to 180 words.',
          starter: 'Jaden got a 2 because of his attitude. The grade stands.',
          tests: [
            { name: 'About 90 to 180 words', words: [90, 180] },
            { name: 'Starts with a greeting', uses: '^\\s*(dear|hi|hello|good morning|good afternoon)\\b', flags: 'i' },
            { name: 'Thanks her', uses: '\\bthank', flags: 'i' },
            { name: 'Gives a dated example (a month or a date)', uses: '\\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?\\s+\\d{1,2}\\b|\\b\\d{1,2}/\\d{1,2}\\b', flags: 'i' },
            { name: 'Offers a call or meeting', uses: '\\b(call|meet|meeting|talk)\\b', flags: 'i' },
            { name: 'No labels (attitude, lazy, bad)', lacks: '\\b(attitude|lazy|bad)\\b', flags: 'i' },
          ],
          hints: [
            'Open with “Dear Ms. Reyes,” and thank her for reaching out.',
            'Give one or two dated examples: “On Oct. 3 and Oct. 10, Jaden refused to rotate partners.” Then say what is going well.',
            'End with the plan (“If he rotates and accepts calls for the next two weeks, I expect a 3”) and an offer to call.',
          ],
          solution: 'Dear Ms. Reyes,\n\nThank you for reaching out. I want Jaden to do well in PE too, and his skills are strong: he earned a 3 in skills and is one of our best passers.\n\nThe 2 is for the behavior standard. On Oct. 3 and Oct. 10, during partner drills, he refused to rotate partners and argued calls with classmates. On Oct. 17 he rotated without a problem, which was great to see.\n\nHere is the path to a 3: rotate with any partner and accept calls calmly for the next two weeks. I will note each class and update you on Friday.\n\nI would be happy to talk by phone. Thank you again,\nMr. Cruz',
          review: 'Calm and specific: a thank you, dated evidence of what was seen, something positive, a clear plan to improve, and an offer to talk. It should discuss only this student and avoid labels.',
          after: 'That email turns an angry parent into a partner. Keep a copy with your notes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a gradebook hold dated notes and scores rather than impressions?',
          look: ['evidence', 'dated', 'fair', 'parent'],
          model: 'Dated notes and scores are evidence. They make the grade fair and explainable, they show growth over time, and they let a parent and student see exactly what to change instead of arguing over impressions.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Standards-based report cards give each standard a level, often 4 exceeds, 3 meets, 2 approaching, 1 beginning.',
      'Keep a gradebook of dated, specific evidence: checklists, rubric scores and short notes.',
      'Many schools report the most recent consistent level, not the plain average, so growth counts.',
      'Answer upset parents calmly: thanks, evidence, a positive, a plan and a call. Discuss only their child.',
    ],
    words: [
      { term: 'standards-based grading', means: 'reporting a level for each standard instead of one overall letter grade' },
      { term: 'gradebook', means: 'the dated record of scores and notes behind each grade' },
      { term: 'evidence', means: 'what you saw and recorded that shows a student’s level' },
      { term: 'grade appeal', means: 'a school’s formal process for questioning a grade' },
    ],
    homework: {
      deed: 'Build a sample gradebook and write a reply to a parent',
      how: '1) In a spreadsheet, set up columns: student, standard, date, task, score, note. 2) Enter eight sample rows for two made-up students across two standards, with dated, specific notes. 3) Write the reply you would send to a parent upset about one of those grades. 4) Look up whether a district near you uses standards-based report cards. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pe202-12',
    title: 'Pitch a before-school walking club',
    minutes: 14,
    goals: [
      'Write a one-page program proposal with a goal, budget, staffing and safety plan',
      'Plan supervision, permission and emergencies for activity outside PE class',
      'Measure the program and report results to the principal',
    ],
    steps: [
      {
        say: 'Last job case. Your principal liked your map. She says: “Start a before-school walking club if you send me a one-page proposal.”',
        board: {
          title: 'Lesson 12: Pitch a Program',
          lines: [
            'The case: a before-school walking club',
            'The one-page proposal',
            'Budget, staffing and safety',
            'How you will measure it',
          ],
        },
      },
      { say: 'This is part three of the CSPAP from Lesson 4: activity before and after school. PE is the foundation, and this builds on it.' },
      {
        say: 'Principals read proposals fast. One page, these headings, in this order.',
        board: {
          title: 'The one-page proposal',
          lines: [
            'GOAL: what it does for students, in one line',
            'WHO, WHEN, WHERE: grades, days, time, route',
            'STAFF and SAFETY: adults, ratio, emergency plan',
            'BUDGET: what it costs and who pays',
            'MEASURE: how you will know it worked',
          ],
        },
      },
      { say: 'The goal ties to something the principal already cares about: more activity, a calmer start to the day, better attendance. Say which.' },
      { say: 'Who and when: for example, grades 4 and 5, Tuesday and Thursday, 7:30 to 7:55, on the school track or a marked loop on school grounds.' },
      {
        check: {
          ask: 'Which goal line is strongest for the proposal?',
          replies: [
            'Walking is good',
            'Give grades 4–5 forty extra active minutes a week and a calm start before class',
            'Make students fit',
            'Win a walking contest',
          ],
          right: 1,
          why: 'It names who, how much and a benefit the principal can see. Vague goals are easy to say no to.',
        },
      },
      {
        say: 'Staff and safety come next. Check your district’s supervision ratio and policies. Here is what a solid plan includes.',
        board: {
          title: 'Safety plan',
          lines: [
            'Signed permission form for every walker',
            'At least two adults; follow district ratios',
            'Route on school grounds, walked first',
            'Phone, first aid kit, nurse or AED plan, sign-in sheet',
            'Weather rule: indoor gym or cancel',
          ],
        },
      },
      { say: 'Two adults matter. One stays with a hurt child while the other leads the group. Ask a colleague or a volunteer cleared by your district.' },
      {
        solve: {
          title: 'The club’s budget',
          prompt: 'You want 30 simple step counters at $12 each, and 2 sets of cones at $15 each to mark the loop. What is the total cost?',
          answer: 390,
          unit: 'dollars',
          accept: ['390.00'],
          hints: [
            'Step counters: 30 × $12.',
            '$360 for counters. Cones: 2 × $15 = $30.',
            '360 + 30.',
          ],
          solution: '30 × $12 = $360 for step counters. 2 × $15 = $30 for cones. $360 + $30 = $390. The PTA or a classroom-funding site such as DonorsChoose is a common source for a request this size.',
          after: 'A small, exact budget is easier to fund than a vague big one.',
        },
      },
      {
        lab: {
          title: 'Walk the loop before day one',
          at: 1,
          intro: 'Come out with me. Noor marked a walking loop on the school grounds. We walk it together the way you would before any child does.',
          steps: [
            {
              do: 'Walk the first stretch',
              see: 'The loop runs along the back fence. Halfway, it crosses the staff parking lot entrance, where cars arrive from 7:20 on.',
            },
            {
              do: 'Decide on the lot crossing',
              ask: 'What is the best fix?',
              replies: ['Reroute the loop to stay off the driveway', 'Tell children to look both ways', 'Walk faster past it'],
              right: 0,
              why: 'Remove the hazard instead of relying on children to avoid it. The track or blacktop away from cars is safer.',
            },
            {
              do: 'Time one lap',
              see: 'At an easy walking pace one lap takes about 4 minutes. In 25 minutes children can do 5 or 6 laps.',
            },
            {
              do: 'Place the adults',
              ask: 'With two adults, where should they be?',
              replies: ['One leads the group, one walks at the back', 'Both at the sign-in table', 'One adult can watch alone from the door'],
              right: 0,
              why: 'Front and back keeps every child in sight. Nobody falls behind unseen, and one adult can stop to help while the other keeps the group.',
            },
          ],
          record: 'In your own words: what did walking the route show you that a map could not?',
          after: 'Walk it, fix it, then invite children. That order never changes.',
        },
      },
      { say: 'Budget done, route walked. Now send the permission form home with the date, time, place, what to wear and an emergency contact line.' },
      { say: 'Last heading: measure. Pick two or three simple numbers you can collect without effort, and report them to the principal after six weeks.' },
      {
        say: 'Here are easy measures, and the report that goes with them.',
        board: {
          title: 'Measure and report',
          lines: [
            'Sign-ins: how many students came, how often',
            'Laps or steps: total minutes active',
            'A 3-question student survey',
            'Report: one page after six weeks, plus next steps',
          ],
        },
      },
      {
        check: {
          ask: 'After six weeks, which report is most useful to the principal?',
          replies: [
            '“It went well.”',
            '“42 came at least once, 25 weekly, 22 active minutes a visit; next: add Fridays.”',
            'A list of each child’s step count posted in the hall',
          ],
          right: 1,
          why: 'Numbers and a next step show the program worked and what it needs. Individual counts stay private and are never posted.',
        },
      },
      { say: 'Keep each child’s data private. Report totals and averages to the principal, and share a child’s own numbers only with that child and family.' },
      { say: 'If the club grows, the same proposal shape works for a grant, a field day, or a family fitness night. You have a template for your career.' },
      {
        note: {
          prompt: 'In your own words: write the goal line and the safety plan for a before- or after-school activity you would like to start.',
          example: 'Goal: give grades 6–8 a calm, active start twice a week. Safety: signed forms, two adults front and back, route on school grounds, phone and first aid kit, gym if it rains.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A one-page proposal has a goal, who-when-where, staff and safety, budget and a measure.',
      'Safety: signed permission, at least two adults, a route walked first, a phone, first aid and a weather rule.',
      'A small exact budget is easier to fund; PTAs and classroom-funding sites are common sources.',
      'Measure simply and report after six weeks with numbers and a next step. Keep individual data private.',
    ],
    words: [
      { term: 'proposal', means: 'a short written plan asking for approval or money' },
      { term: 'supervision ratio', means: 'how many students one adult may supervise, set by district policy' },
      { term: 'permission form', means: 'a form signed by a parent or guardian allowing a student to take part' },
      { term: 'program evaluation', means: 'checking with simple data whether a program reached its goal' },
    ],
    homework: {
      deed: 'Write a one-page proposal for a school activity program',
      how: '1) Choose a before- or after-school activity: walking club, jump rope club, lunchtime dance. 2) Write one page with the five headings: goal; who, when, where; staff and safety; budget with real prices from a store website; measure. 3) Write a one-paragraph sample report you would send after six weeks. About 40 minutes.',
    },
  },

  // ═════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pe202-13',
    title: 'Plan your portfolio unit',
    minutes: 13,
    goals: [
      'Choose a grade, a standard and a focus for one complete PE unit',
      'Write the unit’s outcome, objectives and evidence before any lesson',
      'Set a work plan with dates for the four project steps',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you build one complete PE unit, the kind a principal or hiring panel asks to see. Today you plan it.',
        board: {
          title: 'Lesson 13: Plan It',
          lines: [
            'One unit, start to finish, for a real grade',
            'Standard, outcome, objectives, evidence',
            'A block plan of six lessons',
            'A work plan with dates',
          ],
        },
      },
      {
        say: 'Here is the whole project. Keep this list and bring it back each lesson.',
        board: {
          title: 'The project: a portfolio unit',
          lines: [
            'Unit overview: standard, outcome, 3 objectives',
            'Block plan: 6 lessons with checks and equipment',
            'Two full lesson plans',
            'Assessment kit: rubric, checklist, self-check, weights',
            'A family letter and a one-page reflection',
          ],
        },
      },
      { say: 'Everything you practiced is in it: objectives from Lesson 5, the block plan from Lesson 6, rubrics from Lesson 8, and the letters from Unit 3.' },
      { say: 'Choose the grade first. Pick one you might teach or have seen up close. A real grade makes every choice easier.' },
      { say: 'Why build a unit and not a single lesson? Hiring panels see many single lessons. A whole unit shows you can plan for growth over weeks.' },
      { say: 'Then choose the focus. A skill theme, a game type, a fitness unit or a dance unit all work. Pick one you know well enough to teach.' },
      {
        check: {
          ask: 'Which project focus is the right size for a six-lesson unit?',
          replies: [
            'All of team sports for grade 8',
            'Grade 4 jump rope: individual and long-rope skills',
            'Fitness for every grade, K–12',
            'Whatever comes up each day',
          ],
          right: 1,
          why: 'One grade and one focus fit six lessons. The others are a whole year or a whole program, too big to finish well in four weeks.',
        },
      },
      {
        say: 'Then work backward, as always. Fill in this overview before you write a single lesson.',
        board: {
          title: 'Unit overview, in this order',
          lines: [
            'GRADE and STANDARD (your state’s, with its code)',
            'OUTCOME: what students can do at the end',
            'OBJECTIVES: skill, knowledge, behavior',
            'EVIDENCE: baseline and final check, same task',
          ],
        },
      },
      {
        lab: {
          title: 'Plan with Noor',
          at: 0,
          intro: 'Come to the demonstration table. Noor started her own portfolio unit. Let’s check her overview the way a hiring panel would.',
          steps: [
            {
              do: 'Read her standard',
              see: 'She wrote “Standard: be active.” No state, no grade, no code.',
            },
            {
              do: 'Fix the standard',
              ask: 'What should she write instead?',
              replies: ['The exact state standard and grade-level outcome, with its code', 'Leave it; panels do not read standards', 'Write all five standards'],
              right: 0,
              why: 'Panels look for alignment. Naming the real standard and outcome shows she plans from it, not around it.',
            },
            {
              do: 'Read her evidence',
              see: 'Final check: “a game on the last day.” No baseline, and no tool to score the game.',
            },
            {
              do: 'Fix the evidence',
              ask: 'What is the best change?',
              replies: ['Add a baseline in lesson 1 and score the same task with a rubric in lesson 6', 'Make the game longer', 'Grade who wins'],
              right: 0,
              why: 'Same task, start and end, scored with a rubric, shows growth. A game alone shows who is already good.',
            },
          ],
          record: 'In your own words: what makes a unit overview convincing to someone who has never met you?',
          after: 'A real standard and a before-and-after check. Now the overview can carry the rest.',
        },
      },
      { say: 'Next, the work plan. Four lessons, four steps. Put dates on each so the project gets finished, not just started.' },
      {
        say: 'Here is a work plan that fits most people’s weeks.',
        board: {
          title: 'Work plan',
          lines: [
            'Step 1 · Plan: overview and block plan',
            'Step 2 · Do: two lesson plans and the assessment kit',
            'Step 3 · Check: pilot, feedback, revise',
            'Step 4 · Finish: package, letter, reflection, show',
          ],
        },
      },
      {
        solve: {
          title: 'Hours for the project',
          prompt: 'You can give the project 45 minutes on 4 evenings a week for 2 weeks. How many hours is that in all?',
          answer: 6,
          unit: 'hours',
          hints: [
            '4 evenings × 2 weeks = 8 evenings.',
            '8 × 45 minutes = 360 minutes.',
            'Divide by 60.',
          ],
          solution: '4 × 2 = 8 evenings. 8 × 45 = 360 minutes. 360 ÷ 60 = 6 hours. That is enough for a solid unit if you plan each evening’s task ahead.',
          after: 'Six real hours, used on purpose, makes a portfolio piece.',
        },
      },
      { say: 'Write each evening’s task into the work plan now: “Tue: objectives. Thu: block plan.” A named task gets done; a vague one waits.' },
      { say: 'One rule for the whole project: it is a document you build and test on yourself and willing adults. You will not teach children for it.' },
      {
        check: {
          ask: 'You want to pilot your rubric. Which is the right way for this project?',
          replies: [
            'Score children at a park without asking',
            'Score yourself on video, or a willing adult friend who agrees',
            'Post a video of a neighbor’s child online for feedback',
          ],
          right: 1,
          why: 'Test on yourself or adults who agree. Children need a parent’s permission and a school setting, and their videos are never posted.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write the outcome and evidence before any lesson plans?',
          look: ['backward', 'outcome', 'evidence', 'lessons'],
          model: 'Backward design: when I know what students should do at the end and how I will see it, every lesson can be chosen to get them there. Without that, lessons are just activities.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Do the overview and block plan before next lesson. Next time you write the lessons and build the assessment kit.' },
    ],
    recap: [
      'The project is one complete unit: overview, block plan, two lesson plans, an assessment kit, a family letter and a reflection.',
      'Choose one grade and one focus that fit six lessons.',
      'Fill the overview in order: standard, outcome, objectives, evidence with a baseline and the same final task.',
      'Set a dated work plan, and test only on yourself and willing adults.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your best work to show to employers or programs' },
      { term: 'unit overview', means: 'a one-page summary of a unit: standard, outcome, objectives and evidence' },
      { term: 'work plan', means: 'the steps of a project with dates for each' },
      { term: 'pilot', means: 'a small first test of a tool or plan before real use' },
    ],
    homework: {
      deed: 'Write your unit overview and six-lesson block plan',
      how: '1) Choose a grade and a focus. 2) Find the exact state standard and grade-level outcome and copy its code. 3) Write the outcome, three objectives (skill, knowledge, behavior) and the evidence, with a baseline in lesson 1 and the same task in lesson 6. 4) Draw the six-lesson block plan with checks and equipment. 5) Write your dated work plan at the bottom. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pe202-14',
    title: 'Write the lessons and the assessment kit',
    minutes: 14,
    goals: [
      'Write two full lesson plans from your block plan',
      'Build the assessment kit: rubric, checklist, self-check and grade weights',
      'Make each tool private and fair before anyone uses it',
    ],
    steps: [
      {
        say: 'Step two: do it. Today you turn two boxes of your block plan into full lesson plans and build the tools you will use to assess.',
        board: {
          title: 'Lesson 14: Do It',
          lines: [
            'Two full lesson plans',
            'The assessment kit',
            'Grade weights that add to 100%',
            'Privacy built in',
          ],
        },
      },
      { say: 'Pick lesson 1, with the baseline, and lesson 6, with the final check. Those two show a panel the whole arc of your unit.' },
      {
        say: 'A full lesson plan, the shape most schools use. You wrote single lessons in PE 201; now each one points at the unit.',
        board: {
          title: 'A full lesson plan',
          lines: [
            'Unit, lesson, grade, standard, objective',
            'Equipment and setup (with a sketch)',
            'Warm-up · tasks with cues · closure',
            'Check for understanding: what and how',
            'Safety notes and changes for students who need them',
          ],
        },
      },
      { say: 'Write the cues exactly as you will say them, short and kid-sized: “side to target,” not “rotate the trunk into a lateral position.”' },
      { say: 'Write minutes beside each part. If the parts add up to more than the class period, cut before the lesson, not during it.' },
      {
        check: {
          ask: 'Your lesson plan’s parts add up to 52 minutes, but class is 45. What do you do?',
          replies: [
            'Talk faster',
            'Cut or shorten a task now, keeping the objective and the check',
            'Skip the warm-up',
            'Hope it works out',
          ],
          right: 1,
          why: 'Plan to the real time. Keep what serves the objective and the check. Skipping the warm-up trades time for injury risk.',
        },
      },
      {
        say: 'Now the assessment kit. Four tools, each with a job.',
        board: {
          title: 'The assessment kit',
          lines: [
            'RUBRIC: 3–4 levels for the main skill',
            'CHECKLIST: cues, yes or no, for quick looks',
            'SELF-CHECK: red, yellow, green, or a short exit slip',
            'WEIGHTS: how the pieces make a grade',
          ],
        },
      },
      { say: 'Each tool must match an objective: rubric for the skill, exit slip for knowledge, checklist for behavior. A tool that matches nothing, cut.' },
      { say: 'Use what you practiced. Lesson 8: levels you can see, two to four criteria, no gaps. Lesson 3: assess while everyone moves, record privately.' },
      {
        solve: {
          title: 'Check your grade weights',
          prompt: 'Your unit grade is: skill rubric 40%, knowledge exit slips 20%, behavior checklist 25% and the self-check and goal sheet the rest. What percent is the self-check and goal sheet?',
          answer: 15,
          unit: 'percent',
          hints: [
            'All the weights must add to 100%.',
            '40 + 20 + 25 = 85.',
            '100 − 85.',
          ],
          solution: '40 + 20 + 25 = 85%. 100 − 85 = 15%. The self-check and goal sheet is 15%. Writing the weights out and adding them is the check that the grade is set up right.',
          after: 'Weights that add to 100%, written down. Put them in the family letter too.',
        },
      },
      {
        lab: {
          title: 'Pilot your checklist on yourself',
          at: 1,
          intro: 'Come out to the gym floor. Before your tool meets anyone else, you test it on yourself. Noor will film you on a tablet.',
          steps: [
            {
              do: 'Do the skill five times',
              see: 'You do five overhand throws at a wall target while Noor films. Your checklist has four cues: side to target, arm back, step with opposite foot, follow through.',
            },
            {
              do: 'Score the video',
              ask: 'On try 3 you were side to target, your arm went back and you followed through, but you stepped with the same-side foot. How many cues do you mark?',
              replies: ['3 of 4', '4 of 4', '2 of 4'],
              right: 0,
              why: 'Three cues were there; the opposite-foot step was not. A yes-or-no checklist makes that easy to mark.',
            },
            {
              do: 'Read the cue list again',
              see: 'On tries 4 and 5 Noor stood straight behind you. From that angle you cannot tell which foot stepped forward or whether your arm followed through.',
            },
            {
              do: 'Decide on the fix',
              ask: 'What is the best change?',
              replies: ['Film from the side and note the angle in the plan', 'Drop the cue', 'Guess'],
              right: 0,
              why: 'A tool is only as good as what you can see. Fix the setup and write it down, so the next scorer films the same way.',
            },
          ],
          record: 'In your own words: what did piloting the checklist on yourself show you that writing it did not?',
          after: 'One small test, one real fix. That is exactly what a pilot is for.',
        },
      },
      { say: 'Good. Now the setup is written into the plan, so the final check in lesson 6 is filmed the same way as the baseline in lesson 1.' },
      { say: 'Make privacy part of the tools, not an afterthought. The checklist sits on your clipboard. The self-check goes to you face down.' },
      { say: 'Add a line on changes for students who need them: a lighter ball, a closer target, more time. Full adapted PE is in PE 301, but plan for it now.' },
      {
        check: {
          ask: 'Where should a student’s rubric score be shared?',
          replies: [
            'Read aloud so others learn from it',
            'Privately with the student, and with the family in a report',
            'On a chart on the gym wall',
          ],
          right: 1,
          why: 'A score belongs to the student and the family. The rubric’s levels can be posted, but never anyone’s scores.',
        },
      },
      {
        say: 'Before next lesson, put everything in one folder: the overview, the block plan, two lesson plans and the kit.',
        board: {
          title: 'Your folder by next lesson',
          lines: [
            '1 Overview and block plan',
            '2 Lesson plan 1 (baseline) and 6 (final check)',
            '3 Rubric, checklist, self-check, weights',
            '4 Your pilot notes',
          ],
        },
      },
      {
        code: {
          title: 'The self-check for your unit',
          kind: 'write',
          prompt: 'Write the student self-check for your unit: three short statements a student marks red, yellow or green, and one line for a personal goal. Use “I can” statements a student could judge. About 40 to 110 words.',
          starter: 'Rate how good you are at sports.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'At least three “I can” statements', count: '\\bI can\\b', min: 3, flags: 'i' },
            { name: 'Names the colors red, yellow and green', count: '\\b(red|yellow|green)\\b', min: 3, flags: 'i' },
            { name: 'Has a goal line', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'No comparing with others', lacks: '\\b(better than|best in|worst|rank)\\b', flags: 'i' },
          ],
          hints: [
            'Start with: “Color each line red (not yet), yellow (getting there) or green (I can do it).”',
            'Write three lines that start “I can”: one skill, one knowledge, one behavior.',
            'End with “My goal for next class:” and a blank.',
          ],
          solution: 'Color each line red (not yet), yellow (getting there) or green (I can do it).\n\nI can turn the rope and jump 10 times in a row.\n\nI can name two cues for a good jump: light on my toes and wrists turn the rope.\n\nI can wait for my turn and cheer for my group.\n\nMy goal for next class: ____________',
          review: 'Three “I can” statements a student can judge alone (skill, knowledge, behavior), the red, yellow and green key, and a goal line. Nothing that compares students with each other.',
          after: 'Short, clear and private. Students are honest on a self-check like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of your four tools do you trust least right now, and what will you test next lesson?',
          example: 'The rubric. Levels 2 and 3 sound alike, so I will have a friend score my video with me and see whether we agree.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Write full lesson plans for lesson 1 (baseline) and lesson 6 (final check), with minutes that fit the real period.',
      'The kit is a rubric, a checklist, a self-check and grade weights that add to 100%.',
      'Pilot each tool on yourself first, from the angle you will really use, and fix what you could not see.',
      'Build privacy and changes for students who need them into the plan, not after it.',
    ],
    words: [
      { term: 'lesson plan', means: 'the written plan for one class: objective, setup, tasks, check and safety' },
      { term: 'closure', means: 'the end of a lesson that reviews what was learned' },
      { term: 'exit slip', means: 'a short written question students answer at the end of class' },
      { term: 'assessment kit', means: 'the set of tools used to assess a unit' },
    ],
    homework: {
      deed: 'Write two lesson plans and your unit’s assessment kit',
      how: '1) Write full plans for lessons 1 and 6 of your unit, with minutes for each part. 2) Write the rubric, the checklist, the self-check and the grade weights; check they add to 100%. 3) Film yourself doing the main skill 5 times, score it with your checklist, and write down one fix. 4) Put everything in one folder. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pe202-15',
    title: 'Check your unit and improve it',
    minutes: 13,
    goals: [
      'Audit your unit for alignment, time, safety, privacy and inclusion',
      'Test your rubric with a second scorer and get feedback from a real reader',
      'Revise the unit and keep a log of what changed and why',
    ],
    steps: [
      {
        say: 'Step three: check and improve. Every strong unit plan has been through a review. Today you put yours through four checks.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'An alignment audit',
            'A rubric agreement test',
            'Feedback from a real reader',
            'A revision log',
          ],
        },
      },
      { say: 'Start with the audit. You used parts of it in Lessons 6 and 9. Now run the whole thing on your own work, line by line.' },
      {
        say: 'The audit. Mark each line yes or no, and fix every no.',
        board: {
          title: 'The unit audit',
          lines: [
            'Every objective is taught and checked',
            'Baseline and final check use the same task',
            'Lessons fit the real minutes; half the time moving',
            'Safety notes, a stop signal, a sick-student plan',
            'Scores private; nothing compares children',
          ],
        },
      },
      { say: 'Most people find one objective that is checked but never really taught. Usually it is the behavior objective. Add a lesson task that teaches it.' },
      {
        check: {
          ask: 'Your audit shows the knowledge objective has an exit slip in lesson 6 but no lesson teaches the cues in words. What do you fix?',
          replies: [
            'Drop the exit slip',
            'Add a short moment in earlier lessons where students say and practice the cues',
            'Make the exit slip easier',
            'Nothing; they will figure it out',
          ],
          right: 1,
          why: 'An objective needs teaching and a check. Add the teaching. Removing the check just hides the gap.',
        },
      },
      {
        say: 'Next, the rubric test. You know percent agreement from Lesson 8. Ask a friend to score your video tries alone, then compare.',
      },
      {
        solve: {
          title: 'Your rubric’s agreement',
          prompt: 'You and a friend each score 10 video tries with your rubric. You give the same score on 7 of them. What is your percent agreement?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Same scores ÷ total tries.',
            '7 ÷ 10 = 0.7.',
            'Multiply by 100.',
          ],
          solution: '7 ÷ 10 = 0.7, and 0.7 × 100 = 70%. That is below the 80% you aimed for. Look at the 3 disagreements, find the level words that caused them, rewrite, and score again.',
          after: 'Seventy is a useful result. It tells you exactly where to work.',
        },
      },
      {
        lab: {
          title: 'Feedback at the table',
          at: 0,
          intro: 'Come to the demonstration table. Noor swapped units with you and wrote feedback on yours. Let’s read it the way a professional would.',
          steps: [
            {
              do: 'Read her first comment',
              see: '“Your lesson 6 plan has 4 v 4 games for 20 minutes, but the rubric check needs you to watch every student. When do you score?”',
            },
            {
              do: 'Decide how to respond',
              ask: 'What is the best response?',
              replies: ['Score during a partner station before the games, while all students move', 'Ignore it; you will find a way', 'Score during the games from memory'],
              right: 0,
              why: 'Her comment found a real gap. A partner station lets you watch each student in turn while all stay active.',
            },
            {
              do: 'Read her second comment',
              see: '“I would cut the knowledge objective. Too much.” You think the exit slip takes only two minutes and is in your state outcome.',
            },
            {
              do: 'Decide what to do',
              ask: 'How do you handle feedback you disagree with?',
              replies: ['Thank her, keep it, and write your reason in the revision log', 'Delete it without a word', 'Change it to keep the peace'],
              right: 0,
              why: 'Feedback is information, not orders. Take what is right, and when you keep something, record why. That is how professionals revise.',
            },
          ],
          record: 'In your own words: what is one change you made from feedback, and one you kept, and why?',
          after: 'You took the good catch and kept your reasons for the rest. That is a professional review.',
        },
      },
      {
        say: 'Now the third check: a real reader. Here is how to ask so you get help, not just praise.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Someone who knows schools or coaching',
            'Send the PDF and two specific questions',
            'Give a date: “by Friday, if you have time”',
            'Thank them, and tell them what you changed',
          ],
        },
      },
      { say: 'For a real reader, ask someone who knows schools: a PE teacher you know, a coach, a former teacher, or a classmate in education. Email works fine.' },
      { say: 'Ask specific questions. Not “is it good?” but “Could you score a class with this rubric?” and “Is there enough moving time in lesson 6?”' },
      {
        check: {
          ask: 'Which request for feedback will get the most useful answer?',
          replies: [
            '“Thoughts?”',
            '“Could you teach lesson 6 from this plan as written? Where would you get stuck?”',
            '“Is it perfect?”',
          ],
          right: 1,
          why: 'A specific question gets a specific answer. Asking where they would get stuck invites the honest feedback you need.',
        },
      },
      {
        say: 'Keep a revision log. Panels love it, because it shows you can improve your own work. Three columns are enough.',
        board: {
          title: 'Revision log',
          lines: [
            'What I found · what I changed · why',
            'Rubric 70% agreement · rewrote level 2 · two scorers split',
            'Lesson 6 no time to score · added partner station',
            'Kept knowledge slip · in state outcome, 2 minutes',
          ],
        },
      },
      { say: 'Do not skip the small fixes. A typo in a cue card or a wrong number of cones is what a principal notices first.' },
      { say: 'Then make the changes in the plan itself, and score a few tries again. A second agreement check after rewriting shows the fix worked.' },
      {
        note: {
          prompt: 'In your own words: write the first two rows of your revision log: what you found, what you changed and why.',
          example: 'Found: lesson 2 ran 55 minutes. Changed: cut the second relay. Why: keeps the objective and fits 45 minutes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you finish it: package the unit, write the letter and reflection, and learn to talk about it in an interview.' },
    ],
    recap: [
      'Audit the unit: objectives taught and checked, same baseline and final task, real minutes, safety and privacy.',
      'Test your rubric with a second scorer; below about 80% agreement, rewrite the levels and score again.',
      'Ask a real reader specific questions, take what is right, and record why you keep what you keep.',
      'A revision log of found, changed and why shows you can improve your own work.',
    ],
    words: [
      { term: 'audit', means: 'a careful line-by-line check of work against a list' },
      { term: 'revision log', means: 'a record of what was found, what was changed and why' },
      { term: 'peer review', means: 'feedback on your work from someone in your field' },
    ],
    homework: {
      deed: 'Audit, test and revise your unit, and keep a revision log',
      how: '1) Run the five-line audit on your unit and fix every no. 2) Have a friend score your skill video with your rubric; compute percent agreement and rewrite unclear levels. 3) Email your unit to one person who knows schools, with two specific questions. 4) Make the changes and write at least four rows in a revision log. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pe202-16',
    title: 'Finish, show and say it: portfolio and interview',
    minutes: 14,
    goals: [
      'Package your unit as a clean portfolio piece with a family letter and reflection',
      'Name the work on a résumé and answer an interview question about it',
      'Choose what to learn next on the road to teaching PE',
    ],
    steps: [
      {
        say: 'Last lesson. Step four: finish it, show it and say it. A unit in a drawer helps nobody. A unit in a portfolio can help you get hired.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Package the unit',
            'The family letter and the reflection',
            'Your résumé line and interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Package it as one PDF with a cover page. Here is the order a reader expects.',
        board: {
          title: 'The portfolio piece',
          lines: [
            'Cover: unit title, grade, standard, your name',
            'Overview and block plan',
            'Lesson plans 1 and 6',
            'Assessment kit and family letter',
            'Reflection and revision log',
          ],
        },
      },
      { say: 'Remove any real names of children or schools. If you used a photo of yourself demonstrating, that is fine. Never include a child’s face.' },
      { say: 'The family letter is short: what the unit is, what students will learn, how they will be assessed, and how families can help at home.' },
      { say: 'The reflection is one page: what you set out to do, what you changed after testing, and what you would do differently with real students.' },
      {
        check: {
          ask: 'Which belongs in a public portfolio?',
          replies: [
            'A rubric with real students’ names and scores',
            'Your unit plan with no student names, and your revision log',
            'A video of a neighbor’s child doing the skill',
            'Your school’s private grade records',
          ],
          right: 1,
          why: 'Your own plans and reflections are yours to show. Student names, scores, faces and records are protected and stay out.',
        },
      },
      {
        say: 'Now name it on a résumé. One line, a strong verb, what you made and a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Designed a 6-lesson grade 4 jump rope unit aligned to',
            '  state standards, with a rubric, checklist and',
            '  self-check; raised scorer agreement from 70% to 90%',
            'Verb · what you made · a number',
          ],
        },
      },
      { say: 'Be honest about what it was. It is a designed and tested unit plan, not a unit you taught to a class. Say so if asked. Honesty builds trust.' },
      {
        say: 'Interviews often ask how you assess. Answer with a short STAR story: the situation, your task, the action you took, and the result.',
        board: {
          title: 'An interview answer',
          lines: [
            'Q: “How do you assess students in PE?”',
            'SITUATION and TASK: a grade 4 jump rope unit to assess',
            'ACTION: baseline, rubric, private checklist, self-check',
            'RESULT: tested it, fixed level 2, agreement 70→90%',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write your résumé line for the unit, then a blank line, then your answer to “How do you assess students in PE?” told the STAR way: situation, task, action and result. About 70 to 160 words.',
          starter: 'I did a PE project. I am good at assessment.',
          tests: [
            { name: 'About 70 to 160 words', words: [70, 160] },
            { name: 'Two parts, split by a blank line', paragraphs: [2, 4] },
            { name: 'Starts the résumé line with a strong verb', uses: '^\\s*(designed|built|created|wrote|developed|planned)\\b', flags: 'i' },
            { name: 'Has a number', uses: '\\b\\d+\\b' },
            { name: 'Mentions a rubric or checklist', uses: '\\b(rubric|checklist)\\b', flags: 'i' },
            { name: 'Mentions privacy or keeping results private', uses: '\\b(private|privately|privacy)\\b', flags: 'i' },
          ],
          hints: [
            'Line 1: “Designed a 6-lesson grade 4 jump rope unit aligned to state standards, with a rubric and self-check.”',
            'Then a blank line, and the answer: “In my unit I started with a baseline...”',
            'Say what you did (rubric, private checklist, self-check) and the result (agreement rose from 70% to 90%).',
          ],
          solution: 'Designed a 6-lesson grade 4 jump rope unit aligned to state standards, with a rubric, checklist and student self-check; raised scorer agreement from 70% to 90%.\n\nI assess what I teach, and I keep it private. In my jump rope unit, I gave a baseline check in lesson 1 and the same task in lesson 6, so every student could see growth. During class I used a cue checklist on my clipboard while everyone practiced, and students rated themselves red, yellow or green. When a friend and I tested my rubric we agreed only 70% of the time, so I rewrote level 2 and got to 90%.',
          review: 'A résumé line that starts with a strong verb and includes a number, then a short STAR answer (situation, task, action, result) that names the tools, the privacy and a real result. It should be honest that this was a designed and tested plan.',
          after: 'That is an answer a hiring panel remembers: specific, honest and student-centered.',
        },
      },
      {
        say: 'What next? To teach PE in a U.S. public school you need a state teaching license. Requirements differ, so check your state.',
        board: {
          title: 'What to learn next',
          lines: [
            'PE 301: adapted PE for students with disabilities',
            'A state license: degree, student teaching, exams',
            'Many states use the Praxis PE: Content and Design test',
            'SHAPE America: standards, journals, conferences',
          ],
        },
      },
      { say: 'Keep building the portfolio too. Each new unit, rubric or program proposal you make, including the ones from Unit 3, can go in it.' },
      { say: 'Many states require a Praxis test for PE, and some use their own exam instead. Your state’s education department lists exactly which.' },
      {
        check: {
          ask: 'You want to teach PE in a public school. What is the best first step?',
          replies: [
            'Apply anywhere; no license is needed',
            'Look up your state’s licensing rules for PE teachers on its education department site',
            'Take any exam you find',
            'Wait until someone offers a job',
          ],
          right: 1,
          why: 'Each state sets its own path: degree, student teaching and tests. The state education department’s page is the source to trust.',
        },
      },
      { say: 'You started this class with five standards and a stack of lesson cards. You finish with a whole unit, tested, fixed and ready to show. Well done.' },
      {
        explain: {
          ask: 'In your own words: what is the most important thing you changed in your unit after testing it, and why?',
          look: ['tested', 'changed', 'because', 'students'],
          model: 'I changed my rubric’s level 2 because my friend and I scored the same tries differently. After I wrote what each level looks like, we agreed far more, so students would get fair scores.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Package the unit as one PDF: cover, overview, block plan, lesson plans, assessment kit, family letter, reflection and log.',
      'Keep children’s names, scores, faces and records out of any portfolio.',
      'Name it honestly: a résumé line with a verb, what you made and a number, and a STAR answer: situation, task, action, result.',
      'Next: PE 301, your state’s licensing rules and exams, and SHAPE America.',
    ],
    words: [
      { term: 'reflection', means: 'a short piece on what you did, what you learned and what you would change' },
      { term: 'teaching license', means: 'a state credential required to teach in a U.S. public school' },
      { term: 'Praxis', means: 'a set of teacher licensing exams many U.S. states use' },
      { term: 'STAR answer', means: 'an interview answer told as situation, task, action and result' },
    ],
    homework: {
      deed: 'Package your unit as a portfolio PDF and practice your interview answer',
      how: '1) Write the family letter and the one-page reflection. 2) Put the whole unit in one PDF with a cover page, checking that no real child’s name or face is in it. 3) Add your résumé line to your résumé. 4) Record yourself answering “How do you assess students in PE?” in under two minutes and listen back once. 5) Look up your state’s PE license requirements. About 45 minutes.',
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
  {
    ask: 'Which unit objective could a teacher check on a clipboard?',
    replies: [
      'Students will play volleyball for two weeks',
      'Students will understand the forearm pass',
      'Each student forearm passes a tossed ball to a target zone 3 of 5 times from 10 feet',
      'Students will appreciate teamwork',
    ],
    right: 2,
    why: 'It names who, an action you can see, and how well. Playing is an activity, and understanding and appreciating cannot be seen or counted.',
  },
  {
    ask: 'PE meets Monday, Wednesday and Friday for a 4-week unit. One holiday, one assembly and one testing day fall on PE days. How many lessons are left for the unit?',
    replies: ['9', '12', '10', '8'],
    right: 0,
    why: '3 × 4 = 12 PE days on paper. Three are lost, so 12 − 3 = 9. Count the real days before you write the block plan.',
  },
  {
    ask: 'A student asks whether doing crunches every day will burn the fat off her stomach. What is accurate?',
    replies: [
      'Yes, fat burns where the muscle works',
      'Yes, if she does at least 200 a day',
      'Only if she does them before breakfast',
      'No; fat is not lost from one spot, though crunches do strengthen the abdominal muscles',
    ],
    right: 3,
    why: 'Spot reduction is a myth: fat loss happens across the whole body. Crunches are still useful for strength and endurance of the core.',
  },
  {
    ask: 'Two teachers score the same 20 students with one rubric and give the same score to 18 of them. What is their percent agreement?',
    replies: ['18%', '90%', '80%', '95%'],
    right: 1,
    why: '18 ÷ 20 = 0.9, and 0.9 × 100 = 90%. Around 80% or more means the rubric is usable; the two disagreements show which wording to tighten.',
  },
  {
    ask: 'Which planning document tells you how many weeks or lessons each unit of the year gets?',
    replies: ['A rubric', 'An exit slip', 'A pacing guide', 'A permission form'],
    right: 2,
    why: 'A pacing guide sets the time for each unit. A curriculum map lays the year out unit by unit with standards, and a scope and sequence shows order across grades.',
  },
  {
    ask: 'During the PACER, a student stops early, pale, breathing hard and holding his chest. What do you do first?',
    replies: [
      'Stop his test, sit him down, stay with him and get the nurse, following the emergency plan',
      'Tell him to walk it off and rejoin',
      'Let him rest five minutes and retest',
      'Record a low score and move on',
    ],
    right: 0,
    why: 'Chest pain or faintness means stop and get help. You do not diagnose. Follow the school’s emergency plan, call 911 if he worsens, and know where the AED is.',
  },
  {
    ask: 'On a four-level standards-based scale, a student scores 1, 2, 3 and 3 over a unit. Which reporting rule gives her credit for her growth?',
    replies: [
      'The plain average, 2.25',
      'Her lowest score',
      'Her first score',
      'The most recent consistent level, 3',
    ],
    right: 3,
    why: 'Many standards-based systems report the most recent consistent evidence, so a student is not punished for where she started. Check your district’s rule.',
  },
  {
    ask: 'An upset parent writes that other boys behaved the same way and got higher grades. What is the best reply?',
    replies: [
      'Name the other boys and their grades to show fairness',
      'Say you can discuss only her son, then give his dated evidence and a plan to improve',
      'Raise his grade to end the dispute',
      'Do not answer the email',
    ],
    right: 1,
    why: 'Other students’ records are private under FERPA. Keep it about her child: his evidence, what is going well, and a clear path forward.',
  },
  {
    ask: 'You are proposing a before-school walking club with two adults. Which supervision plan is best?',
    replies: [
      'Both adults stay at the sign-in table',
      'One adult watches from the door while the other goes inside',
      'One adult leads the group and the other walks at the back, on a route walked first',
      'Older students supervise the younger ones',
    ],
    right: 2,
    why: 'Front and back keeps every child in sight, and one adult can stop to help while the other keeps the group. Walking the route first removes hazards.',
  },
  {
    ask: 'You designed and tested a unit plan but have not taught it to a class. Which résumé line is honest and strong?',
    replies: [
      'Taught a jump rope unit to 120 students',
      'Designed a 6-lesson grade 4 jump rope unit aligned to state standards, with a tested rubric and self-check',
      'Expert in every kind of PE assessment',
      'Did a school project on jump rope',
    ],
    right: 1,
    why: 'A strong verb, what you made and a detail, and it says what it really was. Claiming you taught it would be false; the vague lines say nothing.',
  },
];
