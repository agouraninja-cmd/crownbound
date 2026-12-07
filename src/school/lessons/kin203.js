// KIN 203 — Motor Learning & Development. Professor Ingrid Haugstad, the
// Performance Lab (the Fieldhouse, Laurelcrest). How a skill is learned (stages
// and feedback), practice design (blocked, random, variable), attention, memory
// and expert performance, and movement across the lifespan. Its stations: 0 the
// demonstration table (feedback and practice-schedule records), 1 the running
// frame (Dana: a dual task), 2 the force plates (Kofi: balance and sway). Needs
// KIN 101. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin203-1',
    title: 'How a skill is learned: stages and feedback',
    minutes: 13,
    goals: [
      'Tell performance from learning, and name the three stages of learning a skill',
      'Separate knowledge of results from knowledge of performance',
      'Score a set of trials with constant and absolute error',
    ],
    steps: [
      {
        say: "Welcome back to the Performance Lab. Up to now we measured what bodies do. Today we ask how a body learns to do something new.",
        board: {
          title: 'KIN 203 · Lesson 1: How a skill is learned',
          lines: [
            'Performance is not the same as learning',
            'Three stages of learning a skill',
            'Feedback: what kinds, and how much',
            'Scoring error on a set of trials',
          ],
        },
      },
      { say: 'Every coach and teacher is in this business. You can show a movement, but you cannot put it in a learner. They have to build it.' },
      {
        say: 'First, a trap. Performance is what you can see a person do today. Learning is a lasting change in their ability to do it.',
        board: {
          title: 'Performance vs learning',
          lines: [
            'Performance: what you see now, in this session',
            'Learning: a relatively permanent change in capability',
            'Fatigue, nerves and a good day change performance',
            'Learning shows up later: a retention test, a new setting',
          ],
        },
      },
      { say: 'A learner can look great at the end of practice and be lost a week later. Another can look clumsy today and be better by Friday.' },
      { say: 'So researchers test learning two ways. A retention test repeats the skill after a delay, with no help. A transfer test asks for it in a new situation.' },
      {
        say: 'In 1967 Paul Fitts and Michael Posner described how a skill grows. It is the most used model in the field, and it has three stages.',
        board: {
          title: 'Fitts and Posner: three stages',
          lines: [
            'Cognitive: figuring out what to do. Big errors, lots of thinking',
            'Associative: refining it. Fewer errors, more consistent',
            'Autonomous: automatic. Little thought, attention is free',
          ],
        },
      },
      { say: 'In the cognitive stage you talk yourself through each step, and you improve fast. Mistakes are large and different every time.' },
      { say: 'In the associative stage the big mistakes drop out. You start to feel your own errors, and progress slows. This stage can last months or years.' },
      { say: 'In the autonomous stage the movement runs by itself. You can chat while you do it. Most adults ride a bike this way.' },
      {
        check: {
          ask: 'A man cooks while holding a conversation, and his knife work needs almost no thought. Which stage is he in for that skill?',
          replies: ['Cognitive', 'Associative', 'Autonomous', 'He has not yet learned it'],
          right: 2,
          why: 'Automatic movement that leaves attention free for something else is the autonomous stage. A cognitive-stage learner would have to watch every cut.',
        },
      },
      {
        say: 'Now feedback, the information a learner gets about the movement. There are two sources.',
        board: {
          title: 'Two kinds of feedback',
          lines: [
            'Intrinsic: what you sense yourself (feel, sight, sound)',
            'Augmented: added from outside (coach, video, a score)',
            'Knowledge of results (KR): did you hit the goal?',
            'Knowledge of performance (KP): how did the movement look?',
          ],
        },
      },
      { say: 'A golfer sees the ball curve right. That is intrinsic. The coach says it curved because the face was open. That is augmented, and it is KP.' },
      {
        check: {
          ask: 'A coach tells a thrower "your elbow dropped on that one." What kind of feedback is that?',
          replies: ['Knowledge of performance', 'Knowledge of results', 'Intrinsic feedback only'],
          right: 0,
          why: 'It describes how the movement was made, so it is knowledge of performance. Knowledge of results would be the score, or how far the throw went.',
        },
      },
      {
        say: 'Here is the surprise. More feedback is not always better. If the coach speaks after every trial, learners start to lean on it.',
        board: {
          title: 'Feedback that helps learning',
          lines: [
            'Too much, too often: a crutch, and it fades on retention tests',
            'Faded feedback: less and less as skill grows',
            'Ask the learner to guess the error first',
            'Specific, about the goal, never about the person',
          ],
        },
      },
      { say: 'This is the guidance hypothesis. Feedback guides you toward the target, but if it is always there you never learn to use your own senses.' },
      { say: 'Learners also do well when they get feedback after their good trials. It protects confidence, and it tells them what to repeat.' },
      {
        lab: {
          title: 'Two ways to give feedback',
          at: 0,
          intro: 'Come over to the demonstration table. These are the score sheets from two groups learning a beanbag toss. One group got feedback every trial.',
          steps: [
            {
              do: 'Read group A: feedback after every toss',
              see: 'Group A is told the distance of every miss. During practice their average miss is 5 cm. They look sharp, and they like the coach.',
            },
            {
              do: 'Read group B: feedback after every other toss',
              see: 'Group B hears about only half their tosses. During practice they miss by 6 cm on average, a little worse than A.',
            },
            {
              do: 'Open the next-day retention sheet',
              see: 'Same toss, no feedback at all. Group A now misses by 9 cm on average. Group B misses by 6 cm.',
            },
            {
              do: 'Judge which group learned more',
              ask: 'Which group learned the toss better?',
              replies: ['Group A, they practiced better', 'Group B, they held their skill', 'Neither, the gaps are too small'],
              right: 1,
              why: 'Learning shows on the retention test. B kept its 6 cm; A fell back to 9 cm once the feedback was gone. These sheets are a typical pattern, not one real study.',
            },
          ],
          record: 'In your own words: why can the group with the better practice scores be the group that learned less?',
          after: 'Better practice scores are performance. The retention sheet is where learning shows.',
        },
      },
      {
        say: 'To score a set of trials, motor learning uses error scores. Take each trial as the miss from the target, with a plus for long and a minus for short.',
        board: {
          title: 'Three error scores',
          lines: [
            'Constant error (CE) = average of the signed misses (the bias)',
            'Absolute error (AE) = average miss, ignoring sign (accuracy)',
            'Variable error (VE) = spread of the trials around their own CE',
            'Example misses in cm: +6, −2, +4, 0, −3',
          ],
        },
      },
      {
        check: {
          ask: 'Misses in cm: +6, −2, +4, 0, −3. The constant error is +1.0 cm. What does that mean?',
          replies: ['Tosses tend to land a bit long of the target', 'Tosses are always exactly 1 cm off', 'The average miss is 1 cm'],
          right: 0,
          why: 'CE keeps the sign, so positive means long on average: a bias. The average size of the miss is the absolute error, and that is larger here.',
        },
      },
      {
        solve: {
          title: 'Absolute error of five tosses',
          prompt: "Dana's five beanbag tosses miss the target by +6, −2, +4, 0 and −3 cm. What is her absolute error (AE), the average size of the miss, in cm?",
          answer: 3,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            'Drop the signs first: 6, 2, 4, 0, 3.',
            'Add them: 6 + 2 + 4 + 0 + 3 = 15. Then divide by the 5 trials.',
          ],
          solution: 'Ignore the signs: 6 + 2 + 4 + 0 + 3 = 15 cm. 15 ÷ 5 trials = 3.0 cm absolute error. The signed average is the CE: (6 − 2 + 4 + 0 − 3) ÷ 5 = +1.0 cm.',
          after: 'AE of 3 cm. A large AE with a CE near zero would mean misses on both sides, so she is not biased but she is inconsistent.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a great practice session be a poor sign that something was learned?',
          look: ['performance', 'learning', 'retention', 'permanent', 'feedback'],
          model: 'Practice scores show performance, which can be lifted by fresh feedback, a good day or an easy setup. Learning is a lasting change, so it shows on a retention or transfer test, with no help.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Performance is what you see now. Learning is a lasting change, shown by retention and transfer tests.',
      'Fitts and Posner: cognitive (figuring it out), associative (refining), autonomous (automatic).',
      'Results feedback says if you hit the goal. Performance feedback says how you moved. Faded feedback often builds more learning than constant feedback.',
      'Constant error is the signed average miss (bias). Absolute error is the average size of the miss (accuracy).',
    ],
    words: [
      { term: 'motor learning', means: 'a relatively lasting change in the ability to perform a movement skill, gained through practice' },
      { term: 'retention test', means: 'a test of a skill after a delay and with no help' },
      { term: 'transfer test', means: 'a test of a skill in a new situation' },
      { term: 'knowledge of results', means: 'feedback about whether you reached the goal' },
      { term: 'knowledge of performance', means: 'feedback about how the movement itself was made' },
      { term: 'constant error', means: 'the average of signed errors: a measure of bias' },
      { term: 'absolute error', means: 'the average size of the errors, ignoring direction: a measure of accuracy' },
    ],
    homework: {
      deed: 'Learn a small skill for 10 minutes and name your stage',
      how: 'Pick something new and small, like juggling two balls, stacking cups in a pattern or tossing a coin into a cup from 2 meters with your off hand. Do 20 trials, scoring each one (a hit or miss, or the distance in cm). Write the scores. Then do 20 more the next day with no help. Note which stage you are in, and whether the second day held up.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin203-2',
    title: 'Practice design: blocked, random, variable',
    minutes: 13,
    goals: [
      'Tell blocked, serial and random practice apart, and say which helps retention',
      'Explain why variable practice helps a learner meet a new situation',
      'Choose between spaced and massed, and whole and part, practice',
    ],
    steps: [
      {
        say: 'Last time we saw that practice scores can fool you. Today we design the practice itself. How you order the work changes what is learned.',
        board: {
          title: 'KIN 203 · Lesson 2: Practice design',
          lines: [
            'Blocked, serial and random schedules',
            'Variable and constant practice',
            'Spaced and massed practice',
            'Whole and part practice',
          ],
        },
      },
      { say: 'A coach has three skills to teach and sixty minutes. She could do twenty minutes of each, one after another. Or she could mix them. Which is better?' },
      {
        say: 'Three schedules. Say the skills are A, B and C, three kinds of throw.',
        board: {
          title: 'Three schedules, skills A B C',
          lines: [
            'Blocked: A A A A  B B B B  C C C C',
            'Serial: A B C  A B C  A B C (a repeating order)',
            'Random: B A C C A B A C B (no pattern)',
            'Blocked changes skill rarely. Random changes it all the time',
          ],
        },
      },
      { say: "In 1979 John Shea and Robyn Morgan had people learn three arm movements. Some practiced blocked and some random. It became a classic." },
      {
        say: 'The blocked group looked better in practice. After a delay, the random group was better on the retention test and on new versions of the task.',
        board: {
          title: 'Contextual interference',
          lines: [
            'During practice: blocked looks better',
            'Later, on retention and transfer: random is better',
            'Harder practice, slower to look good, learned more',
            'Often called "desirable difficulty"',
          ],
        },
      },
      { say: 'Why? When the skill changes every trial, you have to rebuild the plan each time and compare one skill with another. That effort is the learning.' },
      { say: 'A caution. A complete beginner can be swamped by random practice. Start with a little blocked practice, then mix it up as they get the basics.' },
      {
        check: {
          ask: 'A coach has a player take 10 free throws, then 10 three-pointers, then 10 layups. What schedule is that?',
          replies: ['Random', 'Serial', 'Blocked', 'Variable'],
          right: 2,
          why: 'Each skill is repeated in a row before the next begins. That is blocked practice. Random would shuffle the three shot types trial by trial.',
        },
      },
      {
        say: 'Now variety inside one skill. In 1975 Richard Schmidt proposed we learn a general rule for a movement, a schema, from practicing it in many forms.',
        board: {
          title: 'Variable practice',
          lines: [
            'Constant: the same version every time (one distance)',
            'Variable: the same skill with changed settings (many distances)',
            'Schema: a rule linking the setting to the movement',
            'Variable practice builds a schema for new settings',
          ],
        },
      },
      { say: 'In 1978 Kerr and Booth had eight-year-olds toss beanbags at a target. One group practiced from 2 feet and 4 feet. The other only from 3 feet.' },
      { say: 'Then both groups were tested from 3 feet. The group that had never practiced from there beat the group that had only practiced from there.' },
      {
        check: {
          ask: 'A tennis coach wants a student to handle serves she has not seen before. Which practice fits best?',
          replies: ['The same serve returned many times', 'Serves of varied speed and spin, mixed up', 'Watching video only'],
          right: 1,
          why: 'Varied settings build a general rule, a schema, that stretches to new serves. One repeated serve builds a skill tied to that serve.',
        },
      },
      {
        say: 'Two more choices. Spaced practice spreads work over many days. Massed practice crams it into one long block.',
        board: {
          title: 'Spaced vs massed, whole vs part',
          lines: [
            'Spaced: short sessions with rest between; better retention',
            'Massed: long block with little rest; fatigue and injury risk',
            'Whole: practice the full skill (golf swing)',
            'Part: split it up if the parts are separate (a serve toss)',
          ],
        },
      },
      { say: 'Spacing lets the brain keep working on the skill between sessions, and rest keeps you fresh. Many short sessions usually beat one marathon.' },
      { say: 'Whole or part? If the pieces are tightly linked, like a swing, practice it whole. If they are separate and complex, like a toss then a hit, split it.' },
      { say: 'Last idea: specificity. Practice should end up looking like the real performance, in speed, setting and pressure. Drills that never do are a trap.' },
      {
        lab: {
          title: 'Reading a practice-schedule record',
          at: 0,
          intro: 'Back to the demonstration table. Here is a record from two groups practicing three kinds of throw, one blocked and one random.',
          steps: [
            {
              do: 'Read the last day of practice',
              see: 'On the last practice day the blocked group hit 84% of throws. The random group hit 70%. The coach lays the sheets side by side.',
            },
            {
              do: 'Read the retention test a week later',
              see: 'The same throws, no coaching. The blocked group hit 62%. The random group hit 74%.',
            },
            {
              do: 'Open the transfer test',
              see: 'A new throw distance neither group practiced. The blocked group hit 48%. The random group hit 63%.',
            },
            {
              do: 'Pick the lesson',
              ask: 'What should a coach take from these sheets?',
              replies: ['Blocked is better because it scored higher in practice', 'Random built more lasting, more flexible skill', 'Both groups learned exactly the same'],
              right: 1,
              why: 'Random was behind in practice but ahead on retention and transfer. Practice scores alone would have picked the wrong schedule. These numbers are an illustration of the usual pattern.',
            },
          ],
          record: 'In your own words: how would you explain to an impatient player why random practice feels worse but works better?',
          after: 'If it feels a little hard and a little messy, you are probably learning. That is the idea.',
        },
      },
      {
        solve: {
          title: 'Who forgot, who gained',
          prompt: 'From the last practice day to the retention test, the blocked group went 84% → 62% and the random group 70% → 74%. Random\'s change minus blocked\'s change, in percentage points?',
          answer: 26,
          tolerance: 0.5,
          unit: 'points',
          hints: [
            'Blocked changed by 62 − 84. Is that a gain or a loss?',
            'Blocked: −22 points. Random: +4 points. Subtract: 4 − (−22).',
          ],
          solution: 'Blocked: 62 − 84 = −22 points. Random: 74 − 70 = +4 points. Random\'s change minus blocked\'s = 4 − (−22) = 26 points. One group lost ground between sessions and the other gained.',
          after: '26 points apart. Measured at the end of practice, the picture was the other way round.',
        },
      },
      {
        note: {
          prompt: 'Pick a skill you want to improve. Write a one-week plan that mixes blocked, random and variable practice, and say why.',
          example: 'Tennis serve: Monday 10 flat serves to get the toss right, then Wednesday mixed targets and spins...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Blocked practice looks best during practice. Random practice usually wins on retention and transfer.',
      'Variable practice of one skill builds a general rule (a schema) that helps in new settings.',
      'Spaced practice beats massed practice for lasting learning, and it is kinder to the body.',
      'Split a skill into parts only when the parts are separate. Practice should come to look like the real performance.',
    ],
    words: [
      { term: 'blocked practice', means: 'practicing one skill many times in a row before moving to the next' },
      { term: 'random practice', means: 'mixing several skills in an unpredictable order' },
      { term: 'contextual interference', means: 'the effort created by switching skills, which can help long-term learning' },
      { term: 'variable practice', means: 'practicing the same skill with different settings or parameters' },
      { term: 'schema', means: 'a general rule linking the setting of a movement to the way it is done' },
      { term: 'spaced practice', means: 'practice spread over several sessions with rest between them' },
      { term: 'specificity', means: 'the idea that practice should resemble the performance it prepares for' },
    ],
    homework: {
      deed: 'Run a 3-skill practice session, blocked then random',
      how: 'Set up two matched sets of three throws, such as a ball into a bucket from three distances (set 1) and into a box from three other distances (set 2). Day 1: 15 tosses at set 1 blocked (5 from each place) and 15 at set 2 in a random order. Count the hits in each. Two days later, test both sets cold: 6 tosses from each place, no warm-up. Which schedule scored better on the delayed test?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin203-3',
    title: 'Attention, memory and expert performance',
    minutes: 13,
    goals: [
      'Describe how limited attention shapes reaction time and skill',
      'Choose an external focus of attention over an internal one',
      'Explain what deliberate practice is and what really sets experts apart',
    ],
    steps: [
      {
        say: 'Today is what happens inside the head while the body moves: attention, memory and what makes an expert. Dana is warming up on the frame.',
        board: {
          title: 'KIN 203 · Lesson 3: Attention and experts',
          lines: [
            'Attention is limited',
            'Reaction time and Hick\'s law',
            'Where to focus: inside or outside the body',
            'Memory, deliberate practice, expert eyes',
          ],
        },
      },
      { say: 'Attention is limited. You can walk and chat, but add a hard mental sum and many people slow down or stop. That is the capacity limit at work.' },
      { say: 'Researchers use a dual-task test to measure it. Do a movement and a second task at once, and see which one suffers.' },
      {
        say: 'Reaction time is how long it takes from a signal to the start of a response. With one signal and one response it is about a fifth of a second.',
        board: {
          title: "Choice reaction time: Hick's law",
          lines: [
            'Simple RT: one signal, one response, ~200–250 ms',
            'Choice RT: more possible signals take longer',
            'RT = a + b × log₂(N), for N equally likely choices',
            'Each doubling of choices adds the same time, b',
          ],
        },
      },
      { say: 'This is why a goalkeeper reads cues early. Every extra possibility, which way the ball goes and how hard, adds a little decision time.' },
      {
        say: 'Now, where should a performer put their focus? Gabriele Wulf has run dozens of studies on this. The answer is usually outside the body.',
        board: {
          title: 'Focus of attention',
          lines: [
            'Internal focus: on body parts ("snap your wrist")',
            'External focus: on the effect ("hit the middle of the net")',
            'External usually gives better accuracy and balance',
            'It lets the movement organize itself',
          ],
        },
      },
      {
        check: {
          ask: 'A coach wants a student to stand tall while throwing. Which cue is an external focus?',
          replies: ['Keep your back straight', 'Pull your shoulders back', 'Push the ball toward the far wall', 'Tighten your core'],
          right: 2,
          why: 'An external cue points at the effect of the movement, here the ball and the wall. The other three are about parts of the body, which is an internal focus.',
        },
      },
      { say: 'Pressure can break this. When a skilled player starts monitoring each step, the automatic movement stumbles. We call that choking.' },
      {
        lab: {
          title: 'Dana runs while doing mental arithmetic',
          at: 1,
          intro: 'Come over to the running frame. Dana is going to run and do a mental task at the same time, and we will watch what gives.',
          steps: [
            {
              do: 'Start her at an easy pace',
              see: 'Dana jogs at a comfortable speed. Her stride is even, her breathing is light, and she can talk in full sentences.',
            },
            {
              do: 'Ask her to count backward by 7s from 100',
              see: 'She says 93, 86, and then pauses. Her stride shortens for a few steps and the foot strikes are uneven. She gets 79 wrong and has to restart.',
            },
            {
              do: 'Raise the belt to a hard pace',
              see: 'At a hard effort she stops counting after one or two numbers. All her attention goes to breathing and keeping up.',
            },
            {
              do: 'Decide what it shows',
              ask: 'What does the dual-task result tell us?',
              replies: ['Running and thinking draw on the same limited pool of attention', 'Dana is not fit enough to run', 'Counting is easier than running'],
              right: 0,
              why: 'When two tasks need the same limited attention, one of them gets worse. The harder running became, the more of the pool it took, so the counting fell apart.',
            },
          ],
          record: 'In your own words: what everyday skill do you do so automatically that you can do something else at the same time?',
          after: 'Skills that are automatic leave attention free. That is the payoff of the autonomous stage.',
        },
      },
      {
        say: 'Memory has a limit too. Working memory holds only about four chunks at once. A chunk is a unit that means something to you.',
        board: {
          title: 'Memory and chunking',
          lines: [
            'Working memory holds roughly 4 chunks at once',
            'A chunk is a meaningful group, not a single item',
            'Experts see big chunks: a whole pattern of play',
            'Sleep after practice helps lock a new skill in',
          ],
        },
      },
      { say: 'Novice chess players see single pieces. A master sees a pattern as one chunk. Skilled athletes do the same with a formation or a gait.' },
      { say: 'Studies of finger-tapping sequences suggest that sleep after practice improves the skill the next day. A late night before a big session can cost you.' },
      {
        say: 'What makes an expert? Anders Ericsson studied violinists and found that the best did a certain kind of practice. He called it deliberate practice.',
        board: {
          title: 'Deliberate practice',
          lines: [
            'A clear goal slightly beyond your ability',
            'Full attention, not autopilot',
            'Immediate, specific feedback',
            'Repeat and refine, often not fun',
          ],
        },
      },
      { say: 'You have heard of the 10,000-hour rule. It came from the average of the best violinists, not a magic number. Ericsson said it was a misreading.' },
      {
        say: 'And experts do not have better reflexes in general. Their edge is perceptual and mental: they see more, sooner, and pick the right cues.',
        board: {
          title: 'What sets experts apart',
          lines: [
            'Anticipation: reading the opponent before the strike',
            'Pattern recognition: chunks of play at a glance',
            'Quiet eye: a long final look at the target before moving',
            'All of it specific to their sport, not general',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a skilled returner start moving toward a serve before the racket hits the ball?',
          replies: ['Faster reflexes than novices', 'Earlier reading of the server\'s body cues', 'Luck that averages out'],
          right: 1,
          why: 'Experts pick up cues like the toss and the hips, and predict the ball. Their basic reaction time is much like anyone else\'s. Their edge is knowing what to look for.',
        },
      },
      {
        solve: {
          title: "Predicting a choice reaction time",
          prompt: "Dana's reaction to 2 equally likely lights is 300 ms, and to 4 lights it is 400 ms. Use Hick's law: each doubling adds the same time. What is her predicted time for 16 lights, in ms?",
          answer: 600,
          tolerance: 1,
          unit: 'ms',
          hints: [
            'From 2 to 4 is one doubling, and it added 100 ms. So b is 100 ms per doubling.',
            'From 4 to 8 to 16 is two more doublings: 400 + 100 + 100.',
          ],
          solution: 'RT = a + b × log₂(N). From 2 to 4 lights, log₂ goes from 1 to 2 and RT rises 100 ms, so b = 100 and a = 200. For 16 lights, log₂(16) = 4, so RT = 200 + 100 × 4 = 600 ms.',
          after: 'Sixteen choices cost 300 ms more than two. This is why sports shrink the choices a player has to make.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is deliberate practice, and why is it different from just playing a lot?',
          look: ['goal', 'feedback', 'attention', 'edge', 'effort'],
          model: 'Deliberate practice is work aimed at a specific weakness, slightly beyond current ability, with full attention and quick feedback. Just playing repeats what you already do well, so you stay the same.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Attention is limited. Two tasks that both need it will interfere, and an automatic skill frees it up.',
      "Choice reaction time grows with the number of choices: RT = a + b × log₂(N), Hick's law.",
      'An external focus (on the effect) usually beats an internal one (on body parts). Pressure can push skilled people into choking.',
      'Experts get there through deliberate practice. Their edge is anticipation and pattern reading, not general reflexes.',
    ],
    words: [
      { term: 'dual-task test', means: 'doing two tasks at once to see which one suffers, as a measure of attention' },
      { term: 'reaction time', means: 'the time from a signal to the start of a response' },
      { term: "Hick's law", means: 'choice reaction time rises by a fixed amount each time the number of choices doubles' },
      { term: 'external focus', means: 'attention on the effect of a movement rather than on the body parts' },
      { term: 'chunk', means: 'a meaningful unit that working memory holds as one item' },
      { term: 'deliberate practice', means: 'focused practice on weak points, at the edge of ability, with immediate feedback' },
      { term: 'anticipation', means: 'predicting what will happen next from early cues' },
    ],
    homework: {
      deed: 'Try a dual task on yourself, then switch your focus cue',
      how: 'Part one: time yourself walking 30 meters at a normal pace. Then walk it again while counting backward from 100 by 3s out loud. Note the time and any mistakes. Part two: do 10 beanbag or coin tosses at a target while thinking "wrist, elbow, release". Then do 10 more while thinking only "land it in the center." Count hits each time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin203-4',
    title: 'Movement across the lifespan',
    minutes: 13,
    goals: [
      'Describe the order in which movement develops in infants and children',
      'Explain how movement changes in adolescence and adulthood',
      'Name what changes with age and what training does about it',
    ],
    steps: [
      {
        say: 'We end where life begins. From the first kick of an infant to a ninety-year-old crossing the room, movement has a story. Today we follow it.',
        board: {
          title: 'KIN 203 · Lesson 4: Across the lifespan',
          lines: [
            'Infants: reflexes and milestones',
            'Children: fundamental movement skills',
            'Adolescents and adults: growth and peak',
            'Older adults: change, falls, training',
          ],
        },
      },
      { say: 'Motor development follows a fixed order, but not a fixed clock. Two healthy children can differ by months and still be fine.' },
      {
        say: 'Control moves from head to toe and from the center of the body outward. A baby holds up her head before she sits and sits before she walks.',
        board: {
          title: 'Directions of development',
          lines: [
            'Head to toe: neck, then trunk, then legs',
            'Center out: shoulders before hands, then fingers',
            'Reflex first, voluntary control later',
            'Order is steady; timing varies',
          ],
        },
      },
      { say: 'Newborns have reflexes. A touch on the cheek turns the head (rooting). A finger in the palm is gripped. A sudden drop spreads the arms (Moro).' },
      { say: 'Most of these fade in the first months, as the brain gains control. A reflex that stays too long, or never shows, is something a pediatrician checks.' },
      {
        say: 'Here are typical milestones. They are ranges, never deadlines. The CDC has current, free checklists you can look up.',
        board: {
          title: 'Movement milestones, typical ranges',
          lines: [
            'Rolls over: about 4–6 months',
            'Sits without support: about 6–9 months',
            'Pulls to stand, crawls: about 8–12 months',
            'Walks alone: by about 18 months (first steps 9–15)',
          ],
        },
      },
      {
        check: {
          ask: 'A 14-month-old pulls to standing and walks along the couch but has not yet walked alone. What is the best read?',
          replies: ['Delayed, see a doctor right now', 'Within the normal range, keep watching', 'Never going to walk well'],
          right: 1,
          why: 'Walking alone often starts between 9 and 15 months, and cruising along furniture is the step before it. If there are no first steps by around 18 months, a pediatric check is wise.',
        },
      },
      {
        say: 'From about two to seven comes the fundamental movement skills phase. Children learn to run, jump, hop, throw, catch and kick.',
        board: {
          title: 'Fundamental movement skills (about ages 2–7)',
          lines: [
            'Locomotor: run, jump, hop, skip, gallop',
            'Manipulative: throw, catch, kick, strike',
            'Stability: balance, twist, land',
            'Needs space, play and practice, not just age',
          ],
        },
      },
      { say: 'They do not appear by themselves. A child who gets little chance to play outdoors can reach ten with the throw of a much younger child.' },
      { say: 'Later come the skills of a sport or dance. The American Academy of Pediatrics suggests delaying single-sport specialization until about age 15 or 16.' },
      { say: 'During the teen growth spurt the limbs lengthen fast, and coordination can dip for a while. It is real, temporary, and nobody\'s fault.' },
      { say: 'In adulthood skills settle. Peak age depends on the sport: late teens to early twenties in gymnastics and swimming, later in endurance events.' },
      {
        say: 'Aging changes the body in predictable ways. The good news is that training changes it back, at least in part.',
        board: {
          title: 'What changes with age',
          lines: [
            'Reaction and movement get slower',
            'Muscle mass and strength fall; power falls faster',
            'Balance and gait speed decline',
            'Training slows all of it, at any age',
          ],
        },
      },
      { say: 'Older adults can still learn new skills. They often need more repetitions and a clear instructor, and they do get better.' },
      { say: 'The cost of poor balance is falls. The CDC says about one in four adults 65 and over falls each year. Falls are a leading cause of injury there.' },
      {
        say: 'Balance and leg strength training cut the risk. Clinics also screen with simple timed tests. You can do them yourself.',
        board: {
          title: 'Quick fall-risk screens',
          lines: [
            'Timed Up and Go: stand, walk 3 m, turn, return, sit',
            '12 seconds or more suggests higher fall risk (CDC STEADI)',
            'Gait speed: below about 0.8 m/s is often flagged',
            'Always have a spotter and a sturdy chair',
          ],
        },
      },
      {
        check: {
          ask: 'A 74-year-old takes 14 seconds on the Timed Up and Go. What should you do?',
          replies: ['Nothing, 14 seconds is normal', 'Flag higher fall risk and suggest a balance and strength program', 'Tell her to stop all walking'],
          right: 1,
          why: 'At 12 seconds or more the screen points to higher fall risk. The answer is not to stop moving. Balance and strength training are what lowers the risk.',
        },
      },
      {
        lab: {
          title: 'Balance on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi is going to stand still on one, and the plate will draw how his weight sways as he stays upright.',
          steps: [
            {
              do: 'Have Kofi stand quietly, eyes open',
              see: 'The plate traces a small, tight loop. His pressure point drifts only a few millimeters as he makes constant tiny corrections.',
            },
            {
              do: 'Have him close his eyes',
              see: 'The trace widens. With vision gone, his body relies on touch and the inner ear, and the sway gets bigger.',
            },
            {
              do: 'Compare a volunteer in her seventies',
              see: 'Her eyes-open trace is already wider than his. Her trace with eyes closed is wider still and looks ragged.',
            },
            {
              do: 'Read the trace',
              ask: 'A wider, rougher sway trace means what?',
              replies: ['Poorer balance control', 'Stronger legs', 'A broken plate'],
              right: 0,
              why: 'Sway shows the constant corrections that keep us upright. More of it, especially without vision, means the balance system is working harder and has less margin.',
            },
          ],
          record: 'In your own words: why does closing your eyes make balance harder, and what does that say about how we stay upright?',
          after: 'Balance rests on vision, touch and the inner ear together. Training can sharpen all three.',
        },
      },
      {
        solve: {
          title: 'Gait speed',
          prompt: 'An older client walks a straight 10-meter course in 16 seconds. What is her gait speed in meters per second?',
          answer: 0.625,
          tolerance: 0.01,
          unit: 'm/s',
          hints: [
            'Speed is distance divided by time.',
            '10 m ÷ 16 s. Compare it to the 0.8 m/s line.',
          ],
          solution: 'Speed = distance ÷ time = 10 m ÷ 16 s = 0.625 m/s. That is below 0.8 m/s, so it is a flag that suggests she should have a fuller check and a balance and strength program.',
          after: '0.625 meters per second. It is a flag, not a diagnosis.',
        },
      },
      {
        note: {
          prompt: 'Think of someone much older than you who moves well. What do you think they have done to keep it up?',
          example: 'My grandmother walks to the store every day and does a chair exercise class...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Infants develop head to toe and center out, in a steady order with timing that varies. Milestones are ranges, not deadlines.',
      'Fundamental movement skills (run, jump, throw, catch) need play and practice in early childhood.',
      'Teens may be clumsy for a while after a growth spurt. Skills settle in adulthood and peak at different ages by sport.',
      'With age, reaction, muscle, power and balance decline. About one in four older adults falls yearly, and balance and strength training lowers the risk.',
    ],
    words: [
      { term: 'milestone', means: 'a skill most children reach in a typical age range, like sitting or walking' },
      { term: 'primitive reflex', means: 'an automatic response of a newborn that fades as voluntary control grows' },
      { term: 'fundamental movement skills', means: 'basic skills like running, jumping, throwing and catching, learned in childhood' },
      { term: 'locomotor skill', means: 'a movement that carries the body from place to place' },
      { term: 'center of pressure', means: 'the point on the floor where the body\'s push is centered; its drift shows sway' },
      { term: 'Timed Up and Go', means: 'a test of standing, walking 3 meters, turning and sitting back down, used to screen fall risk' },
    ],
    homework: {
      deed: 'Do a balance check and a gait-speed check with a family member',
      how: 'Ask a willing adult, ideally over 60, near a sturdy chair, and stay beside them for safety. Time the Timed Up and Go (stand, walk 3 meters, turn, return, sit). Time a 10-meter walk and divide to find meters per second. Note the numbers. If either is outside the screens, suggest a talk with their clinician. If you have no one, do it yourself and note your numbers.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin203-5',
    title: 'Scoring a learner: bias, spread and the right score',
    minutes: 12,
    goals: [
      'Work out constant, absolute and variable error for a set of trials',
      'Tell a learner who is biased from one who is scattered, and coach each one',
      'Pick a score that fits the skill and keep the rules the same every time',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, where we practice. In Lesson 1 you met three error scores. Today you use them the way a lab does, on messy sets of trials.',
        board: {
          title: 'KIN 203 · Lesson 5: Scoring a learner',
          lines: [
            'Unit 1 gave you three error scores',
            'Two worked learners: one biased, one scattered',
            'Which fix goes with which score',
            'Choosing a score that fits the skill',
          ],
        },
      },
      { say: 'Each score answers a different question. CE asks which way she misses. AE asks how big the misses are. VE asks how much she scatters.' },
      {
        say: 'Learner B first. Her misses at a target are −4, +4, −4 and +4 cm. Add them up and you get zero. So her CE is zero.',
        board: {
          title: 'Learner B: misses −4, +4, −4, +4 cm',
          lines: [
            'CE = (−4 + 4 − 4 + 4) ÷ 4 = 0',
            'AE = (4 + 4 + 4 + 4) ÷ 4 = 4 cm',
            'Each trial sits 4 cm from her CE of 0',
            'VE = √(average of 16, 16, 16, 16) = 4 cm',
          ],
        },
      },
      { say: 'That is the trap of CE alone. Misses on both sides cancel out, and she never once hit the target. AE ignores the signs, so it tells the truth.' },
      { say: 'VE is the spread. Measure each trial from her own average, square it, average those squares, then take the square root. Here that gives 4 cm.' },
      { say: 'One note. Some books divide by n minus 1 for VE. Labs differ, so ask which one is used. In this class we divide by n, the number of trials.' },
      {
        say: 'Now Learner A. Her misses are +4, +4, +8 and +8 cm. All long, so her CE and her AE are both +6. She is consistent: her VE is only 2 cm.',
        board: {
          title: 'Learner A: misses +4, +4, +8, +8 cm',
          lines: [
            'CE = +6 cm, and AE = 6 cm (all misses are long)',
            'Each trial is 2 cm from her CE of 6',
            'VE = √(average of 4, 4, 4, 4) = 2 cm',
            'Total error E = √(CE² + VE²) = √40 ≈ 6.3 cm',
          ],
        },
      },
      { say: 'Compare them. B has the smaller AE, but A is the easier fix. She just needs to aim shorter. Her bias is a setting, and one change moves every throw.' },
      { say: 'B has the harder problem. Her aim is right on average, but she cannot repeat it. That takes more good practice, not a new aim point.' },
      {
        check: {
          ask: 'Learner C misses by +10, +12, +11 and +11 cm. Her CE is about +11 and her VE is small. What is the best first step?',
          replies: ['Move her aim point about 11 cm shorter', 'Give her random practice to shrink her scatter', 'Nothing, her average is fine', 'Test her again with no feedback'],
          right: 0,
          why: 'Her misses are big but steady, so the problem is bias. A change of aim fixes bias fast. Scatter work is for learners like B, whose VE is the problem.',
        },
      },
      { say: 'Researchers sometimes fold CE and VE into total error: the square root of CE squared plus VE squared. For A that is 6.3 cm, for B exactly 4.' },
      { say: 'Not every skill gives centimeters. Free throws give makes out of ten. A timing task gives seconds. Pick the score that matches the skill.' },
      {
        say: 'Whatever you choose, keep the rules fixed. Same distance, same object, same number of trials, same warm-up. A score is only fair if the test is.',
        board: {
          title: 'Choosing a score',
          lines: [
            'Aim at a spot: error in cm, signed, so CE and VE work',
            'Hit or miss only: percent of attempts that hit',
            'Hit a target time: signed seconds off the target',
            'Time to finish: faster is better, report the average',
            'Same score and same rules every session',
          ],
        },
      },
      {
        check: {
          ask: 'A student tries to stop a stopwatch at 10.00 s. His four stops read 10.4, 10.2, 10.6 and 10.4. What is his constant error?',
          replies: ['+0.4 s', '−0.4 s', '0.0 s', '+1.6 s'],
          right: 0,
          why: 'Every stop is late. The signed errors are +0.4, +0.2, +0.6 and +0.4. They add to +1.6, and 1.6 ÷ 4 is +0.4 s. The +1.6 is the sum, not the average.',
        },
      },
      {
        check: {
          ask: 'A coach logs only "makes out of ten" free throws. Which of these can she NOT work out from that sheet?',
          replies: ['Percent of shots made', 'Constant error in centimeters', 'Which session had the most makes', 'The average makes per session'],
          right: 1,
          why: 'CE needs a signed distance for each miss, and her sheet only records hit or miss. If she wants CE or VE, she has to measure where each ball lands.',
        },
      },
      {
        lab: {
          title: 'Reading three target sheets',
          at: 0,
          intro: 'Come to the demonstration table. Three target sheets are pinned up, ten dots each, one learner per sheet. Let us read what each tells a coach.',
          steps: [
            {
              do: 'Read sheet 1: a tight clump left of center',
              see: 'All ten dots sit in a clump about 3 cm across, but the clump is 8 cm left of the bullseye. This learner is steady and off in one direction.',
            },
            {
              do: 'Read sheet 2: dots spread all around center',
              see: 'The dots make a wide ring around the bullseye: some 6 cm left, some 6 cm right, some high, some low. Their average sits almost on center.',
            },
            {
              do: 'Read sheet 3: a tight clump on the bullseye',
              see: 'Ten dots within 2 cm of center. Small bias and small spread. This is what a well-learned skill looks like on paper.',
            },
            {
              do: 'Match the scores to sheet 2',
              ask: 'Which pair of scores fits sheet 2, the wide ring?',
              replies: ['CE near zero, VE large', 'CE large, VE small', 'CE and VE both near zero'],
              right: 0,
              why: 'The dots surround the center, so the misses cancel and CE is near zero. They are scattered, so VE is large. Sheet 1 is the opposite, a large CE with a small VE.',
            },
          ],
          record: 'In your own words: what would you tell the learner on sheet 1, and what would you tell the learner on sheet 2?',
          after: 'Same tool, two different coaching answers. Read the pattern before you say a word.',
        },
      },
      {
        solve: {
          title: 'Variable error of Learner D',
          prompt: "Learner D's four misses are 0, +6, 0 and +6 cm. What is her variable error (VE), in cm? Use the version that divides by n, the number of trials.",
          answer: 3,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            'Find her CE first: add the misses and divide by 4.',
            'Her CE is +3. Every trial sits exactly 3 cm from it. Square 3, average the squares, take the root.',
          ],
          solution: 'CE = (0 + 6 + 0 + 6) ÷ 4 = +3 cm. Distances from CE: −3, +3, −3, +3. Squares: 9, 9, 9, 9. Average 9. Square root of 9 = 3 cm. Her AE is also 3 cm.',
          after: 'VE of 3 cm. Her bias is small, her scatter is the story.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a learner have a constant error of zero and still never hit the target?',
          look: ['cancel', 'sign', 'both sides', 'absolute', 'average'],
          model: 'CE keeps the sign, so long and short misses cancel each other out. A learner who misses equally on both sides has CE near zero. Absolute error ignores the sign and shows the real size of the misses.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'CE is the signed average miss (bias). AE is the average size of the miss. VE is the spread of the trials around their own average.',
      'A biased but steady learner needs a new aim. A scattered learner needs more good practice.',
      'Pick a score that fits the skill: signed error, percent hit, signed seconds, or time. You cannot get CE from a hit-or-miss sheet.',
      'Keep the test rules identical every time, or the scores cannot be compared.',
    ],
    words: [
      { term: 'bias', means: 'a steady lean to one side of the target, shown by a large constant error' },
      { term: 'variable error', means: 'how much a learner scatters around their own average; the standard deviation of the trials' },
      { term: 'standard deviation', means: 'the square root of the average squared distance from the average' },
      { term: 'total error', means: 'one number that combines bias and spread: the square root of CE squared plus VE squared' },
    ],
    homework: {
      deed: 'Score 20 stopwatch stops at 10.00 seconds and work out CE, AE and VE',
      how: '1. Use your phone stopwatch. Without looking, start it and stop it where you think 10.00 seconds is. Do 20 stops, resetting each time. 2. Write the times in a column on paper or in a spreadsheet. 3. Subtract 10 from each to get the signed error. 4. Work out CE (the average), AE (the average ignoring signs) and VE (in Sheets or Excel: =STDEV.P of the errors). 5. Write one sentence: are you biased, scattered or both? Keep the sheet to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin203-6',
    title: 'Reading a learning curve',
    minutes: 12,
    goals: [
      'Read a learning curve and tell a plateau from a dip or a swing',
      'Work out percent retained and the cost of a transfer test',
      'Judge whether a change is real or inside your usual day-to-day swing',
    ],
    steps: [
      {
        say: 'Last time we scored one set of trials. Today we score a whole stretch of practice, and learn to read the shape it makes.',
        board: {
          title: 'KIN 203 · Lesson 6: Reading a learning curve',
          lines: [
            'Fast gains first, then slow gains',
            'Plateaus, dips and warm-up',
            'Percent retained and transfer cost',
            'Real change or ordinary swing',
          ],
        },
      },
      { say: 'A learning curve plots a score against practice. Sessions run along the bottom, the score up the side, and the line that appears is worth reading.' },
      {
        say: 'Here is one learner. She gets 20 tosses a day, and we count her hits. Look at how fast it climbs, and then how it stops climbing.',
        board: {
          title: 'One learner: hits out of 20 tosses',
          lines: [
            'Day 1: 6 hits · Day 2: 11 · Day 3: 14',
            'Day 4: 15 · Day 5: 15',
            'Big gains first, then smaller and smaller',
            'Called the power law of practice',
          ],
        },
      },
      { say: 'Why? Early on there is a lot of error to remove, so each fix is big. Later you are polishing, and an hour of practice buys less.' },
      { say: 'A flat stretch is not always failure. But it is a signal to ask whether practice is still hard enough and feedback still tells you anything.' },
      {
        say: 'Learners plateau for a few common reasons. Here are the three shapes you will meet, and what a coach does about each.',
        board: {
          title: 'Three shapes you will meet',
          lines: [
            'Steady rise: practice is working, keep going',
            'Plateau: raise the challenge or change the cue or schedule',
            'Zigzag: day-to-day swing, read the trend, not one day',
            'Dip after a break: warm-up decrement, not forgetting',
          ],
        },
      },
      { say: 'Warm-up decrement is a short dip after a break. The first few trials feel off, then you are back. Your learning did not go anywhere.' },
      {
        check: {
          ask: 'After a long weekend off, Maya\'s first five tosses are poor. By toss 10 she is back to her old level. What is the best read?',
          replies: ['She forgot the skill over the weekend', 'A warm-up dip, not lost learning', 'She has stopped improving for good', 'Her target moved'],
          right: 1,
          why: 'A quick recovery within a few trials is the sign of warm-up decrement. True forgetting would stay low. This is why some test plans allow a short, fixed warm-up before a retention test.',
        },
      },
      { say: 'Now retention. Her last practice day gave 15 hits. A week later, cold, she makes 12. How much did she keep? Divide, then say it as a percent.' },
      {
        say: 'Percent retained is the retention score over the end-of-practice score. Transfer cost is how many hits she loses when the setting changes.',
        board: {
          title: 'Percent retained and transfer cost',
          lines: [
            'Percent retained = retention ÷ end of practice × 100',
            '12 ÷ 15 × 100 = 80 percent',
            'Transfer cost = end of practice − transfer score',
            'New distance, 9 hits: 15 − 9 = 6 hits lost',
          ],
        },
      },
      { say: 'A big loss on retention says the skill was fragile. A big loss on transfer says it was tied to the setting where she practiced. Different problems.' },
      { say: 'Fix fragile skills with spacing and fewer helps. Fix tied-to-setting skills with variable practice. Unit 1 said why. Now you can measure it.' },
      {
        check: {
          ask: 'A learner scores 20 hits at the end of practice, 18 on a cold retention test, and 11 from a new distance. What is the main weakness?',
          replies: ['Poor retention', 'Poor transfer to a new setting', 'Too much practice', 'The score is too low to judge'],
          right: 1,
          why: 'She kept 90 percent on the same task but lost 9 hits from a new distance. The skill held over time and did not carry over, which points to more variable practice.',
        },
      },
      { say: 'The last skill is telling real change from ordinary swing. Anyone\'s score moves from day to day, even when nothing is being learned.' },
      {
        say: 'Here is a rough tool. Measure your usual swing first, then see whether a later score sits clearly outside it.',
        board: {
          title: 'Is it real? Compare the change to the swing',
          lines: [
            'Run 3 baseline sessions with the same rules',
            'Scores 13, 15, 14: the usual swing is about ±1',
            'A later score of 15 is inside the swing: no news',
            'A later score of 20 is far outside it: probably real',
          ],
        },
      },
      { say: 'This is rough, not statistics, and it proves nothing alone. But it keeps you from cheering for noise or quitting over a bad Tuesday.' },
      {
        check: {
          ask: 'Baseline scores were 10, 12 and 11 hits. Two weeks later a learner scores 12. What is a fair statement?',
          replies: ['Clear progress, she beat her best baseline', 'Inside her usual swing, no clear change yet', 'She got worse', 'Nothing can ever be said from three scores'],
          right: 1,
          why: 'Her baseline ranged from 10 to 12, and 12 sits inside that range. One more good day would not tell you much. You wait for a score clearly outside the swing, or a steady trend.',
        },
      },
      {
        lab: {
          title: 'Reading three learning curves',
          at: 0,
          intro: 'Back to the demonstration table. Three learners have their curves taped to the wall. Read the shape of each and decide what their coach should do.',
          steps: [
            {
              do: 'Read curve X: a steady rise over 7 days',
              see: 'Scores climb every day from 6 to 17 hits of 20, with the steps getting smaller. She practices from three distances in a mixed order.',
            },
            {
              do: 'Read curve Y: flat from day 4 on',
              see: 'This learner rose from 7 to 16 by day 4, then sits at 16, 16, 15, 16. Each day is the same easy drill from one spot, done in a row.',
            },
            {
              do: 'Read curve Z: high practice, low retention',
              see: 'Z hit 18 hits of 20 in practice with the coach calling every miss. On a cold test a week later, with no coach, Z scored 11.',
            },
            {
              do: 'Pick who needs a new drill',
              ask: 'Which learner most needs a change in the practice itself?',
              replies: ['X, she is rising fastest', 'Y, the plateau and the easy drill say stop repeating it', 'Nobody, all three look fine'],
              right: 1,
              why: 'Y plateaued on an easy, repeated drill. Raising the challenge with more varied spots or mixed order is the move. Z has a different problem, a feedback crutch, and X is fine.',
            },
          ],
          record: 'In your own words: what would you change for learner Z, and why does the curve alone not show the problem?',
          after: 'The curve tells you where to look. The cause is what you find when you ask why.',
        },
      },
      {
        solve: {
          title: 'Percent retained',
          prompt: 'A learner scores 20 hits on her last practice day. A week later, cold, she scores 17. What percent of her end-of-practice score did she retain?',
          answer: 85,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Percent retained is retention divided by end of practice.',
            '17 ÷ 20 = 0.85. Multiply by 100.',
          ],
          solution: 'Percent retained = 17 ÷ 20 × 100 = 85 percent. Her transfer cost, had she been tested somewhere new, would be a separate subtraction.',
          after: '85 percent kept. That is a solid retention for a week off.',
        },
      },
      {
        note: {
          prompt: 'For a skill you practice, write how you will tell a real improvement from a good day. What swing is normal for you?',
          example: 'My free throws vary 12 to 15 of 20 on a normal day, so I would trust a score above 17 two days in a row...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Learning curves rise fast and then flatten. A plateau is a signal to change the challenge, not proof of failure.',
      'A short dip after a break is warm-up decrement. It recovers within a few trials and is not forgetting.',
      'Percent retained is retention over end-of-practice. Transfer cost is the points lost in a new setting.',
      'Compare a later score to your usual day-to-day swing before you call it progress.',
    ],
    words: [
      { term: 'learning curve', means: 'a graph of performance against practice' },
      { term: 'plateau', means: 'a flat stretch on a learning curve where scores stop rising' },
      { term: 'warm-up decrement', means: 'a short dip in performance after a break that recovers within a few trials' },
      { term: 'percent retained', means: 'the retention score divided by the end-of-practice score, times 100' },
      { term: 'transfer cost', means: 'the drop in score when the same skill is tested in a new setting' },
    ],
    homework: {
      deed: 'Plot your own 3-day learning curve for a simple target-toss skill',
      how: '1. Pick a safe skill: tossing a balled-up sock into a basket from 2 meters is fine. 2. On three different days, do 20 tosses with the same rules and count the hits. Keep each session under 10 minutes. 3. Draw a line graph on paper or in Sheets: days along the bottom, hits up the side. 4. Write one line: is it still rising, flat, or zigzagging, and what is your usual swing? Keep the graph to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin203-7',
    title: 'Building a practice schedule that works',
    minutes: 13,
    goals: [
      'Design a week of practice for a learner, using the time that is really there',
      'Use blocked, variable, random and spaced practice on purpose',
      'Check a plan against five questions before it is used',
    ],
    steps: [
      {
        say: 'You know the ideas: blocked, random, variable, spaced. Today you build a plan from them, the way a coach does on a Sunday night.',
        board: {
          title: 'KIN 203 · Lesson 7: A practice schedule',
          lines: [
            'Start from the learner and the clock',
            'One worked plan, then check it',
            'Spacing, variety and a cold test',
            'Five questions to ask of any plan',
          ],
        },
      },
      { say: 'Good plans begin with facts, not drills. How good is the learner today? How much time is there? When is the real test? A plan has to fit those.' },
      { say: 'Meet Lena, fourteen. Her serve clears the net four times in ten. Tryouts are in three weeks. She can practice three days a week, 20 minutes.' },
      {
        say: 'Here is a plan for Lena. Notice what is in it, and what is not. There is no 45-minute marathon, and no drill that only repeats one serve.',
        board: {
          title: "Lena's plan: three weeks, 20 minutes, three days",
          lines: [
            'Week 1: 6 minutes blocked at one spot, then mixed targets',
            'Weeks 2–3: three spots, three targets, random order',
            'Each session ends with 5 match-like serves',
            'Cue: "send it to the back corner" (external)',
            'Cold test the day after her last session',
          ],
        },
      },
      { say: 'Why blocked first? She is still working it out, and random practice can swamp a beginner. A little repetition gets her to a base she can build on.' },
      { say: 'Why three short days? Spacing beats cramming for lasting learning, and her shoulder rests between sessions. Twenty focused minutes is plenty.' },
      { say: 'Why end like a match? Specificity. If the real thing has a crowd and a score, practice should visit that feeling a little, even for five serves.' },
      { say: 'Notice the cue too. "Send it to the back corner" points at where the ball goes. It says nothing about her elbow, and she can use it right away.' },
      {
        check: {
          ask: 'A boy cannot yet hit the ball over the net at all. What practice schedule fits his first week best?',
          replies: ['Fully random, three skills mixed from day one', 'A little blocked practice, then slowly adding variety', 'Only watching videos', 'One long session on Saturday'],
          right: 1,
          why: 'A true beginner needs a few repetitions to get a base. Then variety and mixing build lasting skill. Random from the very first trial can swamp someone who has not got the basic pattern yet.',
        },
      },
      { say: 'Now the time budget. A plan on paper that needs 40 minutes when you have 20 is a wish. Do the arithmetic before you hand the plan to anyone.' },
      {
        say: 'Here is how a coach counts it. Subtract warm-up and the finish, split what is left among the skills, then divide by the time one repetition takes.',
        board: {
          title: 'Counting reps in a session',
          lines: [
            'Session 30 min − warm-up 5 − match-like finish 5 = 20 min',
            '20 min = 1,200 seconds',
            'Three skills share it: 400 seconds each',
            'At 40 seconds a rep, including reset: 10 reps each',
          ],
        },
      },
      {
        check: {
          ask: 'A: 60 minutes of serving all on Saturday. B: three 20-minute sessions on Monday, Wednesday and Friday. Which holds up better a week later?',
          replies: ['Option A, more time in one go', 'Option B, spaced over days', 'Both the same', 'Neither, serving cannot be practiced'],
          right: 1,
          why: 'Spacing gives the brain time to work between sessions, and rest keeps practice sharp. One cram session tends to look fine that day and fade after.',
        },
      },
      {
        say: 'Before any plan goes out, run it through five questions. They take a minute and they catch most bad plans.',
        board: {
          title: 'Five questions to ask of any plan',
          lines: [
            'Does it fit the time the learner really has?',
            'Does it mix settings or skills, at the right level?',
            'Is practice spread over days, with rest?',
            'Does it end like the real performance?',
            'Is a cold test planned, with the same rules every time?',
          ],
        },
      },
      { say: 'Plans change. If Lena has the serve over 8 of 10 by week two, you stop drilling it and raise the challenge: a farther spot or a smaller target.' },
      {
        lab: {
          title: 'Judging two practice plans',
          at: 0,
          intro: 'Come to the demonstration table. Two players had different plans for the same serve. Their sheets are laid out side by side. Let us judge them.',
          steps: [
            {
              do: 'Read plan P: one 60-minute Saturday session',
              see: 'Player P served 60 times from one spot in a row. By the end she hit 7 of 10. The next Saturday, cold, she hit 4 of 10.',
            },
            {
              do: 'Read plan Q: three 20-minute sessions',
              see: 'Player Q practiced Monday, Wednesday and Friday from three spots in mixed order. On Friday she hit 5 of 10. The next Friday, cold, she hit 6 of 10.',
            },
            {
              do: 'Read plan R: all drill, no match-like finish',
              see: 'Player R drilled in empty gym corners. At tryouts, with a crowd and a score, her serves dropped from 7 of 10 to 3 of 10.',
            },
            {
              do: 'Judge what plan R lacked',
              ask: 'What was the main missing piece in plan R?',
              replies: ['More repetitions at one spot', 'Practice that looked like the real performance', 'A longer warm-up'],
              right: 1,
              why: 'This is specificity. R never practiced anything with the pressure and look of the real event, so the skill did not carry. P failed on spacing, Q did well on both.',
            },
          ],
          record: 'In your own words: which plan would you give a friend, and what would you change about it?',
          after: 'Check a plan against the real performance. If they look nothing alike, rewrite the plan.',
        },
      },
      {
        solve: {
          title: 'Reps in a 30-minute session',
          prompt: 'A 30-minute session has 5 minutes of warm-up and 5 minutes of match-like play. The rest is split equally among three skills. Each rep, with reset, takes 40 seconds. How many reps does each skill get?',
          answer: 10,
          unit: 'reps',
          hints: [
            '30 − 5 − 5 = 20 minutes left. Change that to seconds.',
            '1,200 seconds ÷ 3 skills = 400 seconds each. Then divide by 40.',
          ],
          solution: '30 − 5 − 5 = 20 minutes = 1,200 seconds. Split three ways: 400 seconds a skill. 400 ÷ 40 seconds a rep = 10 reps each.',
          after: 'Ten reps each. Twenty minutes is plenty if every rep is full attention.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a good practice schedule often feel worse to the learner than a bad one?',
          look: ['harder', 'effort', 'random', 'retention', 'feels'],
          model: 'Mixed, spaced practice is harder in the moment, so scores look worse and it feels messy. That effort is what builds lasting skill. An easy blocked drill feels smooth and fades later.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Start from the learner, the time and the date of the real test. A plan has to fit the time that is actually there.',
      'Beginners get a little blocked practice first. Then mix and vary, spread over days, and end like the real thing.',
      'Do the arithmetic: minutes, skills and seconds a rep give you real reps a skill.',
      'Run any plan through five questions: time, variety, spacing, specificity and a cold test.',
    ],
    words: [
      { term: 'practice plan', means: 'a written schedule of what to practice, in what order, for how long and on which days' },
      { term: 'progression', means: 'raising the challenge step by step as the learner improves' },
      { term: 'repetition', means: 'one attempt at the skill; a rep' },
      { term: 'cold test', means: 'a test with no warm-up help or coaching, used to see what has been kept' },
    ],
    homework: {
      deed: 'Write a one-page practice plan for a skill, and check it against five questions',
      how: '1. Choose a safe skill you want to improve: a free throw, a toss at a target, juggling two balls. 2. On one page write: the goal, today\'s level in numbers, and the date of a real test. 3. Plan four short sessions on four dates, with the order and number of reps (use the time arithmetic). 4. Add a match-like finish and a cold test two days after the last session. 5. Go through the five questions and note any you had to fix. Keep the page to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin203-8',
    title: 'Cues and feedback: what to say, when',
    minutes: 12,
    goals: [
      'Rewrite an internal cue as an external one',
      'Set up feedback that fades: bandwidth, summary or learner-requested',
      'Say feedback so it is specific, about the goal and kind to the person',
    ],
    steps: [
      {
        say: 'You can design the perfect schedule and still lose a learner with the first sentence you say. Today is words: what to say before a move, and after it.',
        board: {
          title: 'KIN 203 · Lesson 8: Cues and feedback',
          lines: [
            'Cues: what you say before the move',
            'Feedback: what you say after it',
            'Fading: say less as skill grows',
            'Saying it so the learner can use it',
          ],
        },
      },
      { say: 'A cue is a short thing you say or show before a move. The best cues are few, short and about the effect of the movement, not the body.' },
      {
        say: 'Here are four ways to turn a cue about the body into a cue about the effect. Notice that the second kind often sounds more natural, too.',
        board: {
          title: 'Internal cue becomes external cue',
          lines: [
            'Swing your arm fast → "Hit the cone with the ball"',
            'Extend your arm → "Reach for the tape on the wall"',
            'Bend your knees → "Land as quietly as you can"',
            'Keep your head up → "Look at the far corner of the gym"',
          ],
        },
      },
      { say: 'An external cue points at the ball, the bar, the target or the floor. In many studies by Gabriele Wulf and others, they helped accuracy and balance.' },
      { say: 'Another kind is an analogy: one picture that carries many instructions, like "swing like a pendulum." Use pictures the learner already knows.' },
      { say: 'One cue at a time. Three cues at once is a lecture, and the learner will drop all three. Pick the biggest problem and cue only that.' },
      {
        check: {
          ask: 'A coach wants a student to jump higher. Which is an external cue?',
          replies: ['Drive your hips forward', 'Squeeze your glutes', 'Reach for the highest mark on the wall', 'Straighten your knees faster'],
          right: 2,
          why: 'The mark on the wall is an effect outside the body. The other three point to body parts or joint actions, which makes them internal cues.',
        },
      },
      { say: 'Now feedback. Before you speak, let the learner guess. Ask "Where did that one land?" If they can feel their own error, you are building that skill.' },
      {
        say: 'You will not talk after every trial. Remember the guidance hypothesis: constant feedback becomes a crutch. Here are ways to say less.',
        board: {
          title: 'Ways to fade feedback',
          lines: [
            'Bandwidth: speak only if the miss is outside a set band',
            'Summary: give the average after every five trials',
            'Learner-requested: they ask when they want it',
            'Wait a few seconds so they can think first',
            'Fade all of these as skill grows',
          ],
        },
      },
      { say: 'Bandwidth feedback is simple. Say the band is plus or minus 5 cm. Inside it you say nothing, or just "good." Outside it you give one correction.' },
      { say: 'Learners who choose when to get feedback often learn better than learners given it on a schedule. Easy to do: tell them to ask whenever they want it.' },
      {
        say: 'How you say it matters. "Great job" teaches little. "You let the ball drop in front of you" tells them what to repeat. Praise the process.',
        board: {
          title: 'Say it so it helps',
          lines: [
            'Specific: name one thing they did',
            'About the goal or the effect',
            'Good trials get a word too, it says what to repeat',
            'One correction, not five',
            'Never about the person: no "you are bad at this"',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best thing to say after a good serve?',
          replies: ['Great job!', 'You are a natural.', 'You tossed it right in front of you and it showed.', 'Why can\'t you do that every time?'],
          right: 2,
          why: 'It is specific, it names something she did and it points at what to repeat. "Great job" says nothing about why, and the other two judge the person.',
        },
      },
      { say: 'One safety note. A coach is no clinician. If something hurts, stop the drill. Never coach through pain. If it lasts, the learner sees a professional.' },
      {
        lab: {
          title: 'Listening to three coaches',
          at: 0,
          intro: 'Come to the demonstration table. We recorded three coaches teaching the same beanbag toss, and the transcripts are here. Read what each says.',
          steps: [
            {
              do: 'Read coach A: talks after every toss',
              see: 'After each toss: "Elbow up, wrist loose, follow through, stop leaning." The learner nods, tosses and gets another list. By toss 10 she looks lost.',
            },
            {
              do: 'Read coach B: one cue, summary feedback',
              see: 'Before: "Land it in the middle of the ring." After each five tosses: "Your average was 4 cm long. Where do you think the next ones land?" She answers, then tosses.',
            },
            {
              do: 'Read coach C: judges the person',
              see: 'After a miss: "You always do that." After a hit: "Finally." The learner stops looking up and tosses without trying to aim.',
            },
            {
              do: 'Pick the coach to copy',
              ask: 'Which coach\'s approach fits what we have learned?',
              replies: ['Coach A, she gives the most information', 'Coach B, one external cue and faded feedback', 'Coach C, honest and direct'],
              right: 1,
              why: 'B uses one external cue, summarized and faded feedback, and asks the learner to guess first. A overloads, and C hurts confidence while teaching nothing.',
            },
          ],
          record: 'In your own words: which coach in your own life sounded most like A, B or C, and how did it feel?',
          after: 'Say less, say it about the effect, and let the learner think first.',
        },
      },
      {
        solve: {
          title: 'How many times does the coach speak?',
          prompt: 'A coach gives feedback only when a miss is more than 5 cm from the target. Ten misses in cm: +2, −7, +4, +9, −3, +6, 0, −8, +1, +5. On how many trials does she speak?',
          answer: 4,
          unit: 'trials',
          hints: [
            'Ignore the signs and ask which are bigger than 5. A miss of exactly 5 is inside the band.',
            'The big ones are 7, 9, 6 and 8.',
          ],
          solution: 'Sizes: 2, 7, 4, 9, 3, 6, 0, 8, 1, 5. Only 7, 9, 6 and 8 are more than 5. That is 4 trials, so feedback comes after 40 percent of them.',
          after: 'Four of ten. That is faded feedback: she speaks when it counts.',
        },
      },
      {
        note: {
          prompt: 'Think of three cues you have heard in a class or on a team. Rewrite each as a cue about the effect, not the body.',
          example: 'Keep your elbow up becomes "Point your elbow at the ceiling and aim the ball over it"...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'External cues point at the effect (the ball, the target, the floor). One cue at a time works better than a list.',
      'Let the learner guess the error first. Then use faded feedback: a bandwidth, a summary after several trials, or feedback they ask for.',
      'Say what they did, about the goal, and give a word after good trials too. Never judge the person.',
      'Stop the drill if something hurts. A coach is not a clinician.',
    ],
    words: [
      { term: 'cue', means: 'a short word or picture that points the learner\'s attention before a move' },
      { term: 'bandwidth feedback', means: 'feedback given only when the error is outside a set band' },
      { term: 'summary feedback', means: 'feedback about the average of several trials, given after the set' },
      { term: 'analogy cue', means: 'one familiar picture that carries many instructions at once' },
      { term: 'guidance hypothesis', means: 'the idea that constant feedback becomes a crutch and weakens learning' },
    ],
    homework: {
      deed: 'Coach a safe skill with one external cue and faded feedback, and log it',
      how: '1. Choose a harmless skill for a willing family member or friend, such as tossing a ball into a basket or bouncing a ball into a ring on the floor. 2. Give one external cue only. 3. After each toss ask them to guess where it landed. 4. Speak only when they miss by more than a band you set in advance, and tally each time you spoke. 5. Do 20 tosses. Write the hits and how many times you gave feedback, and one line on what worked. If you cannot find a partner, coach yourself aloud. Keep the tally sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin203-9',
    title: 'On the job: a youth coach plans the first month',
    minutes: 13,
    goals: [
      'Turn what you know about learning into a 45-minute youth practice plan',
      'Keep every child active with stations, short demos and few lines',
      'Cover the safety basics and tell parents the plan in a short email',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, the job. Each lesson is one real case, with the documents people use. Today a new volunteer coach asks you for help.',
        board: {
          title: "KIN 203 · Lesson 9: A youth coach's first month",
          lines: [
            'The case: eight children, 45 minutes, once a week',
            'The tools: a practice plan and a short season plan',
            'Activity time, safety, and training for the adult',
            'The result: a note to the parents',
          ],
        },
      },
      { say: 'Rina has eight children aged seven and eight, a gym for 45 minutes a week and a bag of soccer balls. She has never coached. She asks: what do I do?' },
      {
        say: 'Start with the learners. At this age they are building the basic movements that every sport uses later. They are not mini adults.',
        board: {
          title: 'What children this age need',
          lines: [
            'Fundamental movement skills: run, kick, throw, balance',
            'Short attention: demonstrate for under a minute',
            'A ball each, many touches, very little waiting',
            'Skills live inside games, not apart from them',
            'Fun is the reason they come back next week',
          ],
        },
      },
      { say: 'Unit 1 gave you the ideas. At this age they become simple rules: mix the skills, keep turns short, vary the setting and say one thing at a time.' },
      { say: 'The first document is a practice plan, one page, with a clock on it. If a minute is not on the plan, it gets eaten by talking and standing in lines.' },
      {
        say: 'Here is a plan for Rina. Read it as a coach would, asking why each block is there.',
        board: {
          title: 'Practice plan: 45 minutes',
          lines: [
            '0–5: arrival game, everyone moving, a ball each',
            '5–20: three stations, 5 minutes each: dribble, pass, shoot',
            '20–38: small-sided game, 4 against 4, no goalkeepers',
            '38–45: water, one thing we learned, one cheer',
          ],
        },
      },
      { say: 'Stations give every child a ball and many touches. The small game is the real performance, and it mixes the skills the way a match will.' },
      { say: 'No child should wait in a line. With eight in one line and one ball, each child is active for a few seconds and bored for the rest. Count active time.' },
      {
        check: {
          ask: 'In Rina\'s drill, eight children stand in one line to shoot at one goal. What is the best fix?',
          replies: ['Add goals and balls so every child is working most of the time', 'Tell them to stay quiet in line', 'Make the line longer', 'Make the goal smaller'],
          right: 0,
          why: 'The problem is waiting. Four goals with two children each, or stations, gives many more touches in the same minutes. Quiet lines are still lines.',
        },
      },
      { say: 'Safety is part of the plan. Check the space for hazards, bring water, know where the first-aid kit is and decide in advance what you do in the heat.' },
      {
        say: 'Here is a short list a coach can carry. It does not replace training, and the league is where you get the rules for your area.',
        board: {
          title: "The coach's safety list",
          lines: [
            'Space: no holes, wet floor or loose gear in the play area',
            'Water, shade, and a shorter practice in the heat',
            'First-aid kit, a phone and the parents\' numbers',
            'Head-injury training: CDC HEADS UP is free online',
            'Ask the league about background checks and SafeSport',
          ],
        },
      },
      { say: 'If a child hits their head and seems off, they sit out and a parent is told. The common rule: when in doubt, sit them out. Follow your league\'s rules.' },
      {
        check: {
          ask: 'A seven-year-old falls and hits her head on the floor. She says she feels dizzy. What does the coach do?',
          replies: ['Rest her for a minute and send her back', 'Sit her out and tell her parent right away', 'Give her water and keep playing', 'Wait until practice ends to say anything'],
          right: 1,
          why: 'A possible head injury means out of play and a parent told, with a medical check if symptoms stay. A coach never decides it is nothing.',
        },
      },
      { say: 'Then a loose season plan. Four weeks, one idea each: control the ball, pass it, move into open space, and a small friendly festival at the end.' },
      { say: 'Last, tell the parents. They want to know what you will do, what to bring and how to reach you. A short, friendly email does it.' },
      {
        say: 'Keep the email to five parts. Never write what a child should be able to do yet. Write what you will practice. Parents hear comparisons loudly.',
        board: {
          title: 'Email to the parents: five parts',
          lines: [
            'What: our first month, one skill a week',
            'Where and when: the gym, Thursdays, 4:30 to 5:15',
            'Bring: sneakers, shin guards, a full water bottle',
            'Safety: tell me about injuries or allergies',
            'Who: my phone and email, and a thank-you',
          ],
        },
      },
      {
        solve: {
          title: 'Active time in one long line',
          prompt: 'Twelve players stand in one line for a 10-minute shooting drill. Each turn lasts 15 seconds, one player at a time. How many seconds is each player active in the drill, on average?',
          answer: 50,
          tolerance: 0.5,
          unit: 'seconds',
          hints: [
            '10 minutes is 600 seconds, and only one player is active at a time.',
            'Share the 600 seconds among 12 players.',
          ],
          solution: '10 minutes = 600 seconds. Only one player is active at once, so the 600 seconds are shared by 12: 600 ÷ 12 = 50 seconds each, about 3 turns of 15 seconds.',
          after: 'Fifty seconds in ten minutes. With three stations of four players, it is 150.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences to the parents: what the group will practice in week one, what to bring, and how to reach you.',
          example: 'Hi families, this week we will practice dribbling with a ball each and play a short game...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A practice plan is one page with a clock on it: arrival game, stations, small-sided game, wrap-up.',
      'Children this age need a ball each, short demos, mixed skills and almost no waiting. Count active minutes.',
      'Safety is part of the plan: space, water, heat, first aid, head-injury rules, and the league\'s checks and training.',
      'Tell parents what you will practice, what to bring and how to reach you, in a short, friendly email.',
    ],
    words: [
      { term: 'station', means: 'a small area where a few children practice one skill, rotating on a clock' },
      { term: 'active time', means: 'the part of practice when a child is really moving and touching the ball' },
      { term: 'small-sided game', means: 'a game with few players on a small field so everyone gets many touches' },
      { term: 'season plan', means: 'a short outline of one idea per week across a season' },
    ],
    homework: {
      deed: 'Write a 45-minute youth practice plan and the email to parents',
      link: 'https://www.cdc.gov/heads-up/',
      how: '1. Choose a youth sport and an age group (for example, soccer, ages 7 and 8, eight children). 2. On one page, write a 45-minute plan with times: an arrival game, three stations, a small-sided game and a wrap-up. 3. Next to each station, write how many children are active at once, and check no one waits in a long line. 4. Add a five-line safety list. 5. Write the email to parents in five short parts. Keep both pages. You do not need to coach anyone; the plan is the product.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin203-10',
    title: 'On the job: a balance screen at a senior center',
    minutes: 13,
    goals: [
      'Run and record three CDC STEADI checks safely, with a sturdy chair and a spotter',
      'Read the results as flags and know where your job stops',
      'Write a short handoff note that a clinician can use',
    ],
    steps: [
      {
        say: 'You are a fitness instructor at a senior center. A member, Mr. Alvarez, 78, says he stumbled twice this month. He asks if you can check his balance.',
        board: {
          title: 'KIN 203 · Lesson 10: A balance screen',
          lines: [
            'The case: Mr. Alvarez, 78, at a senior center',
            'The tools: CDC STEADI checks and a handoff note',
            'Safety, consent and the edge of your role',
            'The result: a note a clinician can read',
          ],
        },
      },
      { say: 'First, your role. You can screen and you can teach exercise. You cannot diagnose why he stumbled. That belongs to his doctor or a physical therapist.' },
      { say: 'The CDC runs a program called STEADI. It publishes free tools for this exact job, and several are simple enough for an instructor to use.' },
      {
        say: 'Here are the four checks. You met the Timed Up and Go in Unit 1. Now you use it with the others, in order.',
        board: {
          title: 'CDC STEADI checks you can run',
          lines: [
            'Stay Independent: 12 yes/no questions, 4+ points = at risk',
            'Timed Up and Go: 12 seconds or more = higher risk',
            '4-Stage Balance Test: hold each stance for 10 seconds',
            '30-Second Chair Stand: compare with the age chart',
          ],
        },
      },
      { say: 'Consent and setup first. Say what you will do, ask if he agrees, and tell him he can stop any time. Use a sturdy chair with arms and a clear floor.' },
      { say: 'For the balance test, stand beside him, hands ready but not holding him unless needed. Keep a wall or counter in reach. Stop for dizziness or pain.' },
      {
        say: 'Here are the four stances of the balance test. He moves to the next only if he holds the one before for 10 seconds.',
        board: {
          title: 'The 4-Stage Balance Test',
          lines: [
            '1. Feet side by side',
            '2. Semi-tandem: instep of one foot touching the other\'s big toe',
            '3. Tandem: one foot directly in front of the other',
            '4. One leg',
            'Stop at a step, a grab, or 10 seconds',
          ],
        },
      },
      { say: 'Mr. Alvarez holds stages one and two for 10 seconds each. In tandem he lasts six seconds and steps out. Under 10 seconds in tandem is higher risk.' },
      { say: 'Then the Timed Up and Go. He stands from the chair, walks 3 meters, turns, returns and sits. It takes 13.5 seconds, above the 12-second line.' },
      {
        check: {
          ask: 'Mr. Alvarez held tandem for 6 seconds and his Timed Up and Go was 13.5 seconds. What do these results suggest?',
          replies: ['Higher fall risk: flag it and refer him', 'He has an inner-ear disorder', 'He is fine, 13.5 seconds is quick', 'He should stop walking for exercise'],
          right: 0,
          why: 'Both results are on the risk side of the CDC cutoffs, so you flag them. A screen cannot say why, so you do not name a cause. And exercise is part of the answer, not a danger.',
        },
      },
      { say: 'Notice what you do not say. Not "you have a balance problem" and not "it is your inner ear." You say what you measured. Numbers, not labels.' },
      {
        check: {
          ask: 'Which sentence is inside a fitness instructor\'s role?',
          replies: ['Your tandem hold was 6 seconds, so I would like your doctor to look at it', 'You have a vestibular disease', 'Your medicine is causing this', 'You can stop taking your blood pressure pills'],
          right: 0,
          why: 'It reports a measurement and sends him to a clinician. The other three diagnose or give medical advice, which an instructor must never do.',
        },
      },
      { say: 'Exercise helps. Programs with good evidence include Otago-style strength and balance work and tai chi, like Tai Ji Quan: Moving for Better Balance.' },
      {
        say: 'Then the handoff note. It is short, in order, and it says what you saw and what you advised. Here are its five parts.',
        board: {
          title: 'A handoff note: five parts',
          lines: [
            'Who and when: M.A., age 78, screened this week',
            'What I did: Stay Independent, 4-Stage, Timed Up and Go',
            'Numbers: questionnaire 5, tandem 6 s, TUG 13.5 s',
            'What I saw: stepped out of tandem, no dizziness',
            'What I advised: see his doctor. I did not diagnose.',
          ],
        },
      },
      { say: 'A note like that takes five minutes and saves a clinician time. Facts first, no diagnosis. Keep a copy and give the original to him.' },
      { say: 'Privacy matters. Use initials on notes you share, keep the sheet where only you can see it and share it only with his permission.' },
      {
        lab: {
          title: 'Reading a sway report',
          at: 2,
          intro: 'Come to the force plates. Kofi has printed the sway traces from Mr. Alvarez\'s balance class, taken six weeks apart. Let us read them together.',
          steps: [
            {
              do: 'Read the first trace, eyes open',
              see: 'Six weeks ago his center of pressure wandered along a path 40 cm long over 30 seconds. The line is jagged, with sudden corrections.',
            },
            {
              do: 'Read today\'s trace, eyes open',
              see: 'Today the path is 28 cm in 30 seconds, and smoother. Same plate, same stance, same instructions, same time of day.',
            },
            {
              do: 'Read both traces, eyes closed',
              see: 'Eyes closed, his path was 70 cm then and is 52 cm now. It is still wider than with his eyes open, as it is for nearly everyone.',
            },
            {
              do: 'Decide what is fair to say',
              ask: 'What is the fairest conclusion from the two sets of traces?',
              replies: ['His sway is smaller than six weeks ago, so training may be helping', 'He is cured and can stop exercising', 'The plate is broken', 'Nothing can be said from two traces'],
              right: 0,
              why: 'His own earlier trace is the right comparison, and the rules were the same. Two traces cannot prove the class caused it, and they never replace a clinician\'s judgment.',
            },
          ],
          record: 'In your own words: why is comparing a person with their own earlier trace fairer than comparing them with a stranger?',
          after: 'Same person, same rules, repeated over time. That is how a screen becomes useful.',
        },
      },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'After eight weeks of a balance class, a client\'s Timed Up and Go drops from 15.0 seconds to 12.6 seconds. By what percent did his time improve? Percent change = change ÷ the starting time.',
          answer: 16,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The change is 15.0 − 12.6.',
            '2.4 ÷ 15.0 = 0.16. Multiply by 100.',
          ],
          solution: 'Change = 15.0 − 12.6 = 2.4 seconds. Percent change = 2.4 ÷ 15.0 = 0.16, or 16 percent. His 12.6 s is still above the 12-second line, so he stays flagged.',
          after: 'Sixteen percent faster, still above the line. Good progress, and he stays in the program.',
        },
      },
      {
        explain: {
          ask: 'In your own words: where does a fitness instructor\'s job stop in a balance screen, and why?',
          look: ['diagnose', 'refer', 'doctor', 'measure', 'flag'],
          model: 'An instructor measures, records the numbers and flags risk, then refers the person to a doctor or physical therapist. Diagnosing or treating belongs to licensed clinicians, who can find the cause.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'CDC STEADI gives free checks: the Stay Independent questions, Timed Up and Go (12 seconds or more), the 4-Stage Balance Test and the chair stand.',
      'Get consent, use a sturdy chair, stay beside the client, and stop at dizziness or pain.',
      'Report numbers and flag risk. Do not diagnose or give medical advice; refer to a doctor or physical therapist.',
      'A handoff note is short and factual: who, what you did, numbers, what you saw, what you advised.',
    ],
    words: [
      { term: 'STEADI', means: 'a CDC program with free tools for checking and lowering fall risk in older adults' },
      { term: 'tandem stance', means: 'standing with one foot directly in front of the other, heel to toe' },
      { term: 'scope of practice', means: 'the work a person is trained and allowed to do in their job' },
      { term: 'referral', means: 'sending a person to a doctor or other professional who can look further' },
      { term: 'handoff note', means: 'a short factual record passed on to the next professional' },
    ],
    homework: {
      deed: 'Run the balance checks on yourself and write a handoff note',
      link: 'https://www.cdc.gov/steadi/',
      how: '1. Read the CDC STEADI page. 2. Stand beside a sturdy counter. Do the 4-Stage Balance Test on yourself, 10 seconds a stance, stopping if you step or grab. 3. Time the Timed Up and Go with a phone stopwatch, a chair with arms and 3 meters of marked floor. Do not use an older relative unless a clinician has cleared them; a healthy adult friend is fine, with you beside them. 4. Write a five-part handoff note with your numbers, what you saw and what you would advise, with no diagnosis. Keep the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin203-11',
    title: 'On the job: did the new drill work? A spreadsheet answer',
    minutes: 13,
    goals: [
      'Set up a before-and-after sheet with the formulas a coach uses',
      'Say what the numbers show and what they do not, in plain words',
      'Protect people\'s privacy and know when research needs review',
    ],
    steps: [
      {
        say: 'Coach Tomas tried a new free-throw routine for three weeks. His assistant swears it works. Tomas asks you: can you check it?',
        board: {
          title: 'KIN 203 · Lesson 11: Did the new drill work?',
          lines: [
            'The case: a coach and ten free-throw shooters',
            'The tools: a spreadsheet and a few formulas',
            'What the numbers can and cannot say',
            'The result: a three-sentence message',
          ],
        },
      },
      { say: 'You already have the pieces. Before and after tests, the same rules, one score per player. Now they go into Excel or Google Sheets.' },
      {
        say: 'One row per player, one column per thing measured. A clean layout makes every formula one short line.',
        board: {
          title: 'The sheet',
          lines: [
            'A: initials · B: before · C: after (makes out of 20)',
            'D: change, =C2-B2, filled down the column',
            'Average change: =AVERAGE(D2:D11)',
            'Spread of the changes: =STDEV.P(D2:D11)',
            'Count who improved: =COUNTIF(D2:D11,">0")',
          ],
        },
      },
      { say: 'Use initials, not full names. Name every column. Write the test rules in a note at the top of the sheet, so you and the coach can check them later.' },
      { say: 'Tomas\'s changes, in makes, are 2, 1, 3, minus 1, 0, 2, 3, 1, 2 and 2. Add them up to get 15. Divide by 10 players: 1.5 more makes out of 20.' },
      { say: 'COUNTIF says eight improved, one dropped by one and one did not change. So the typical player rose a little, and the group is not one story.' },
      {
        check: {
          ask: 'Tomas\'s changes are 2, 1, 3, −1, 0, 2, 3, 1, 2, 2. How many players improved?',
          replies: ['10', '15', '8', '1.5'],
          right: 2,
          why: 'Eight changes are above zero. The 15 is the total of all the changes and 1.5 is the average. One player dropped by one and one stayed the same.',
        },
      },
      { say: 'Now the hard question: did the drill cause it? Maybe not. Three weeks of practice would lift scores anyway, and so would a warmer gym.' },
      {
        say: 'A before-and-after test cannot rule these out. Learn the list, because a good analyst says it out loud before anyone else does.',
        board: {
          title: 'Why before-and-after is not proof',
          lines: [
            'Everyone practiced for three weeks anyway',
            'Players try harder when they know they are tested',
            'The season, the ball or the gym may have changed',
            'Scores bounce around from week to week',
            'A comparison group faces the same things without the drill',
          ],
        },
      },
      { say: 'A fairer test: split the team. Five players do the new routine, five keep the old one, same tests for all. A clearly bigger gain is better evidence.' },
      {
        check: {
          ask: 'All 12 players improved after the new drill. Which statement is the fairest?',
          replies: ['The drill caused the improvement', 'They improved, but with no comparison group we cannot say the drill caused it', 'They did not really improve', 'The drill is now proven by science'],
          right: 1,
          why: 'The scores did rise, and that is a fact. But practice, season and testing effects could all explain it. Only a comparison group gets closer to cause.',
        },
      },
      { say: 'Tell the coach plainly: the averages, how many improved and what you could not tell. A coach can decide with honest numbers, not with a sales pitch.' },
      { say: 'A word on ethics. You are using people\'s scores. Ask permission, use initials and keep the sheet private. For children, ask their parents too.' },
      { say: 'A coach checking his own team is evaluating a program. To study people and share findings as research, a review board, an IRB, must approve first.' },
      {
        say: 'Then the message. It has three sentences, and an employer would recognize every one: a result, a limit and a next step.',
        board: {
          title: 'A three-sentence message to the coach',
          lines: [
            '1. The result: the average change and how many improved',
            '2. The limit: no comparison group, so the cause is open',
            '3. The next step: split the team for three more weeks',
          ],
        },
      },
      {
        lab: {
          title: 'Opening the coach\'s sheet',
          at: 0,
          intro: 'Come to the demonstration table. Coach Tomas left his spreadsheet open on the screen. Let us see what is in it, and what is missing.',
          steps: [
            {
              do: 'Read the columns',
              see: 'Ten rows of initials. Column B holds "before," column C "after," both makes out of 20. Column D is blank. Nobody has subtracted yet.',
            },
            {
              do: 'Fill column D with =C2-B2',
              see: 'The changes appear: 2, 1, 3, −1, 0, 2, 3, 1, 2 and 2. The average at the bottom reads 1.5, and COUNTIF reads 8.',
            },
            {
              do: 'Read the notes tab',
              see: 'The "before" test was in the morning in a cold gym, with the assistant counting. The "after" test was after school in a warm gym, with Tomas counting.',
            },
            {
              do: 'Find the biggest problem',
              ask: 'What is the biggest problem with this test?',
              replies: ['The test rules were not the same both times', 'There are too many players', 'The score is out of 20', 'He used a spreadsheet'],
              right: 0,
              why: 'Different time, temperature and counter mean the two tests are not comparable. Before you ask whether the drill worked, make sure the tests were the same.',
            },
          ],
          record: 'In your own words: how would you redo this test so the before and after are fair?',
          after: 'Fix the test before you trust the numbers. A tidy formula cannot rescue an unfair test.',
        },
      },
      {
        solve: {
          title: 'Average change in makes',
          prompt: 'Five shooters score 10, 12, 9, 14 and 11 makes before, and 12, 13, 9, 13 and 14 after, in the same order. What is the average change in makes per player?',
          answer: 1,
          tolerance: 0.05,
          unit: 'makes',
          hints: [
            'Subtract before from after for each player: +2, +1, 0, and then the next two.',
            'The changes are +2, +1, 0, −1 and +3. Add them and divide by 5.',
          ],
          solution: 'Changes: 12−10 = +2, 13−12 = +1, 9−9 = 0, 13−14 = −1, 14−11 = +3. Sum = 5. Average = 5 ÷ 5 = +1 make per player.',
          after: 'An average of one more make. A sheet and one formula give you that in seconds.',
        },
      },
      {
        note: {
          prompt: 'Write the three-sentence message for Coach Tomas in your own words: the result, the limit and the next step.',
          example: 'On average the players made 1.5 more shots out of 20, and 8 of 10 improved. We cannot say the drill caused it...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A before-and-after sheet needs one row a player, named columns, a change column (=C2-B2) and AVERAGE, STDEV.P and COUNTIF.',
      'Say how many improved and the average, then say what the numbers cannot show.',
      'Without a comparison group, practice, season and testing effects can explain the gain.',
      'Use initials, ask permission, keep sheets private, and send research on people to a review board first.',
    ],
    words: [
      { term: 'spreadsheet', means: 'a grid program such as Excel or Google Sheets that does calculations on rows and columns' },
      { term: 'comparison group', means: 'a group that goes through the same time and tests without the change being tested' },
      { term: 'program evaluation', means: 'checking whether something an organization does is working, for its own use' },
      { term: 'IRB', means: 'an institutional review board, which approves research on people before it starts' },
    ],
    homework: {
      deed: 'Build a spreadsheet of your own practice data and write the message',
      how: '1. Open Google Sheets or Excel. 2. Enter your own data from earlier homework, such as your stopwatch errors or your toss sessions, one row per session. 3. Add formulas: =AVERAGE, =STDEV.P and, if you have two sets, a change column. 4. Make a simple line chart of the scores over time. 5. Write three sentences to a friend or to yourself: the result, the limit (what the data cannot show) and the next step. Keep the file and the message.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin203-12',
    title: 'On the job: training a new hire on a physical task',
    minutes: 13,
    goals: [
      'Break a physical task into steps and write it as a one-page job aid',
      'Teach it with a demonstration, light practice and a teach-back',
      'Sign off a learner with a checklist and keep a training record',
    ],
    steps: [
      {
        say: 'Many jobs hand someone a motor learning problem. Today it is Maria, new at a stockroom, who must learn to use a hand truck. You are her trainer.',
        board: {
          title: 'KIN 203 · Lesson 12: Training a new hire',
          lines: [
            'The case: Maria, a new stock clerk, and a hand truck',
            'The tools: task analysis, a job aid, a teach-back',
            'Safety first, and who sets the rules',
            'The result: a signed checklist and a record',
          ],
        },
      },
      { say: 'First, the rules. Your employer and its safety staff set the safe way to do the job. You teach their procedure. You do not invent limits or shortcuts.' },
      { say: 'Step one is a task analysis. Do the job yourself and write every step in order, in plain words, starting with a verb. Then follow your list exactly.' },
      {
        say: 'Here is a task analysis for the hand truck. Your employer\'s own steps may differ, so use theirs, and treat this one as a model of the form.',
        board: {
          title: 'Task analysis: using a hand truck',
          lines: [
            '1. Check the path, then the tires',
            '2. Slide the nose plate under the load, heavy boxes low',
            '3. Tip back to the balance point',
            '4. Push it ahead of you with the path clear',
            '5. Lower it upright at the drop spot and park it',
          ],
        },
      },
      { say: 'Keep the list short, about six steps. If a step hides three actions, split it. If two steps are one smooth motion, join them.' },
      { say: 'Step two is the demonstration. Do it once at normal speed so she sees the whole shape, then slowly with words. Tell her what to look for.' },
      { say: 'Step three is her turn. Start with an empty truck. She does the steps and says each one aloud. Saying a step is a quick way to hold it in mind.' },
      {
        say: 'Put the pieces in a cycle. You will see that it is Unit 1 and Unit 2 in a work uniform: guidance first, then less and less.',
        board: {
          title: 'Demo, practice, teach-back',
          lines: [
            'Show once at normal speed, then slowly with words',
            'She does it, saying each step',
            'One cue about the effect, never about the person',
            'She teaches it back to you, step by step',
            'Real weight only after clean, light runs',
          ],
        },
      },
      { say: 'Teach-back is the test. Ask her to show you as if you were the new hire. If she skips a step, it did not stick, so try again, kindly.' },
      {
        check: {
          ask: 'A trainer shows a task once and asks, "Got it?" The trainee nods. What is missing?',
          replies: ['Nothing, a nod is enough', 'A teach-back, where the trainee does it and explains it', 'A longer lecture', 'More paperwork'],
          right: 1,
          why: 'A nod shows politeness, not skill. Asking the trainee to do it and teach it back shows what was actually learned, while there is still time to fix it.',
        },
      },
      { say: 'Feedback follows Lesson 8. One cue at a time, after she tries. "Keep the plate flat on the floor" beats "No, wrong." Let her guess first, and fade it.' },
      { say: 'Spacing matters at work too. A refresher on day three and another in week two beats one long class on day one. People forget what they do not use.' },
      {
        check: {
          ask: 'Which schedule best helps a new hire keep a physical skill?',
          replies: ['One long class on day one', 'Reading the handbook once', 'A short first session, a refresher on day three and another in week two', 'Learning on the job with no feedback at all'],
          right: 2,
          why: 'Short sessions spaced over days build more lasting skill, and the refreshers catch drift early. One long class or no feedback leaves bad habits in place.',
        },
      },
      { say: 'After training comes the job aid: one page with big photos or drawings, the steps and the safety stops. Post it where the work happens.' },
      {
        say: 'Then the sign-off, a short checklist. Employers often keep training records, since a record shows who was trained on what, and when.',
        board: {
          title: 'A sign-off checklist',
          lines: [
            'Task: using the hand truck · Trainer · Date',
            'Each step done correctly: yes / needs practice',
            'Taught back without prompts: yes / not yet',
            'Questions asked and answered: noted',
            'Signatures: trainee and trainer',
          ],
        },
      },
      { say: 'If she cannot do a step safely after two sessions, you do not sign. You ask your supervisor for help. A rushed sign-off is how injuries happen.' },
      {
        lab: {
          title: 'Watching two trainers',
          at: 0,
          intro: 'Come to the demonstration table. We have a short recording of two trainers teaching the hand truck to Maria. Watch what each one does.',
          steps: [
            {
              do: 'Watch trainer A: one fast demo',
              see: 'Trainer A runs through the whole task in 20 seconds, says "easy," and hands her a loaded truck. Maria tips it back too far and it stops with a jolt.',
            },
            {
              do: 'Watch trainer B: slow demo, light run',
              see: 'Trainer B shows it twice, once slowly with words. Maria runs an empty truck, saying each step. B says "keep the plate flat" and she corrects herself.',
            },
            {
              do: 'Watch Maria teach it back to B',
              see: 'Maria shows B the steps and skips the tire check, then notices on her own. B says nothing, smiles, and she goes back to do it right.',
            },
            {
              do: 'Judge why B\'s method works better',
              ask: 'What best explains why B\'s method works better?',
              replies: ['Light practice, spoken steps, a teach-back and one cue about the effect', 'B is simply friendlier', 'The truck was a different brand', 'B spent less time'],
              right: 0,
              why: 'B put the unit\'s ideas to work: a slow demonstration, light practice, a verbal rehearsal, an external cue and a teach-back. A threw a beginner into the full task.',
            },
          ],
          record: 'In your own words: what would you add to trainer B\'s method for a task that could injure a trainee?',
          after: 'Go slow to go fast. The right sequence saves a trainee from learning a bad habit.',
        },
      },
      {
        solve: {
          title: 'Teach-back score',
          prompt: 'On her second teach-back, Maria does 5 of the 6 steps of the employer\'s version correctly without any prompt. What percent of the steps did she get right on her own?',
          answer: 83.3,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the steps she got right by the steps in the task.',
            '5 ÷ 6 = 0.8333. Multiply by 100.',
          ],
          solution: '5 ÷ 6 = 0.8333, which is 83.3 percent. She is close but not done: all six steps, unprompted and safe, is the usual standard before a sign-off.',
          after: '83 percent. One more run, then a sign-off if the missing step is clean.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a teach-back a better test than asking "Do you understand?"',
          look: ['show', 'nod', 'explain', 'steps', 'skip'],
          model: 'People nod to be polite, and may think they understand when they do not. A teach-back makes the trainee show the steps and say them, so a skipped step or a misunderstanding shows right away.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Follow the employer\'s procedure. A task analysis lists the steps in order, in plain verbs, about six.',
      'Teach in a cycle: demonstrate at speed and slowly, light practice with spoken steps, one effect cue, then a teach-back.',
      'Space the training: a first session, a refresher on day three and another in week two.',
      'Sign off with a checklist only when each step is safe and unprompted, and keep a training record.',
    ],
    words: [
      { term: 'task analysis', means: 'a list of the steps of a job, in order, written so someone can follow it' },
      { term: 'job aid', means: 'a one-page guide with pictures and steps that stays where the work is done' },
      { term: 'teach-back', means: 'asking a learner to show and explain the task as if teaching you' },
      { term: 'sign-off', means: 'a trainer\'s written confirmation that a person can do a task safely' },
      { term: 'refresher', means: 'a short follow-up session that brings back a skill before it fades' },
    ],
    homework: {
      deed: 'Teach a harmless household skill with a task analysis and a teach-back',
      how: '1. Pick a harmless skill you know well, such as folding a fitted sheet, tying a bow or setting up a phone tripod. Nothing heavy, sharp or hot. 2. Write a task analysis of about six steps. 3. Make a one-page job aid: the steps, a sketch or photo and one cue about the effect. 4. Teach it to a willing family member: demo at speed, demo slowly, they try, they teach it back. 5. Fill in a sign-off checklist with the date. Keep the job aid and the checklist.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin203-13',
    title: 'Your project: plan a two-week skill experiment',
    minutes: 13,
    goals: [
      'Choose a safe, measurable skill and write the test rules before you start',
      'Design the practice from Units 1 and 2, and write a prediction',
      'Run a baseline of three sets before any practice',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. For four lessons you carry one project in your own life, and you keep it. You could show it to a coach, teacher or employer.',
        board: {
          title: 'KIN 203 · Lesson 13: Your project, plan it',
          lines: [
            'The project: a two-week experiment on yourself',
            'Pick the skill and write the test rules first',
            'Design the practice, then write a prediction',
            'Run the baseline before you practice anything',
          ],
        },
      },
      { say: 'The project: learn a small motor skill with a practice plan you design, and test it honestly. A baseline, four practice sessions, then cold tests.' },
      {
        say: 'Here is the whole road in four steps. Each lesson is one step, and each lesson\'s homework is that step, done in real life.',
        board: {
          title: 'The project at a glance',
          lines: [
            'Lesson 13: plan it, predict, run the baseline',
            'Lesson 14: four practice sessions and an honest log',
            'Lesson 15: retention and transfer tests, then improve',
            'Lesson 16: a one-page report, and how to show it',
          ],
        },
      },
      { say: 'Choose the skill. It must be safe, cheap, measurable and new enough that you can improve. Tossing a rolled-up sock at a taped target is a good one.' },
      {
        say: 'You may pick another skill if it passes these five tests. If it fails one, pick something else.',
        board: {
          title: 'A good project skill',
          lines: [
            'Safe: indoors, soft objects, clear floor, nothing breakable',
            'Measurable: a score you can write down every time',
            'Learnable: you hit about a third to a half at the start',
            'Cheap: a sock, masking tape and a phone timer',
            'Not your usual skill, so there is room to improve',
          ],
        },
      },
      { say: 'Now the test rules. Write them before you toss anything. Same distance, same object, same hand, ten tosses a set, a fixed warm-up and a fixed score.' },
      {
        say: 'Here are the rules we will use. Copy them, or change them, but write them down and never change them mid-project.',
        board: {
          title: 'Test rules, written first',
          lines: [
            'Target: three taped rings, radius 10, 20 and 30 cm',
            'Score: center 3, middle 2, outer 1, miss 0; ten tosses = 30',
            'Distance 2 m, underhand, the same sock, the same hand',
            'Three warm-up tosses that do not count',
            'A log sheet with every toss, date and time of day',
          ],
        },
      },
      { say: 'Then the baseline. Do three sets of ten with no practice between them and a minute of rest. The average is your starting level.' },
      { say: 'The spread of those three sets is your usual swing. You met it in Lesson 6. A later change only counts if it clears that swing.' },
      { say: 'Now write a prediction. What will you average on a cold test nine days from now? Hindsight tells a good story. A written prediction stays honest.' },
      {
        check: {
          ask: 'Why write a prediction before you run the baseline?',
          replies: ['It makes you score higher', 'The professor requires it', 'It keeps you from fitting the story to the result afterward', 'It replaces the retention test'],
          right: 2,
          why: 'A written prediction is a fixed point. After the results you cannot quietly say you expected them. It makes the experiment more honest, and being wrong teaches too.',
        },
      },
      { say: 'Now design the practice. You have all of Units 1 and 2 to draw on. Here is one design that uses them, and the reasons are on the next board.' },
      {
        say: 'Four short sessions, spaced over days, with variety, a random order, one cue and a guess before each check.',
        board: {
          title: 'The practice design',
          lines: [
            'Four sessions of about 10 minutes: days 1, 2, 4 and 6',
            'Each: distances 1.5, 2 and 2.5 m, in random order',
            'Roll a die: 1–2 near, 3–4 middle, 5–6 far',
            'One external cue: "land it in the center ring"',
            'Guess each block\'s score first; session 4 ends with a test set',
          ],
        },
      },
      { say: 'Distances build a schema. Random order adds useful effort. Days are spaced. The cue points at the effect, and the guess builds your error sense.' },
      { say: 'Then the tests. Day 9 holds the cold retention test: baseline rules, three sets. Right after it, the transfer test: 3 meters and a small soft ball.' },
      {
        check: {
          ask: 'Which skill fits this project best?',
          replies: ['A rolled-sock toss at a taped floor target, scored out of 30', 'Free throws, if you already play varsity basketball', 'A heavy lift where you add weight every session', 'A dance routine judged by "how it feels"'],
          right: 0,
          why: 'It is safe, measurable and new enough to improve. A skill you already do well leaves no room, a heavy lift is a safety risk, and "how it feels" cannot be scored the same way twice.',
        },
      },
      {
        solve: {
          title: 'How many practice tosses?',
          prompt: 'Your plan has 4 practice sessions. In each one you toss 8 times at each of 3 distances. How many practice tosses is that in all?',
          answer: 96,
          unit: 'tosses',
          hints: [
            'Tosses in one session: 3 distances times 8 tosses.',
            'That is 24 a session. Multiply by 4 sessions.',
          ],
          solution: '3 distances × 8 tosses = 24 tosses a session. 24 × 4 sessions = 96 tosses. At about 20 seconds a toss that is roughly 8 minutes of tossing, plus setup, in each session.',
          after: 'Ninety-six tosses. A short plan, and it fits a busy week.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write your skill, your test rules in a few lines, and your prediction for the day-9 cold test.',
          example: 'Sock toss at a taped target, 2 m, three sets of ten. I predict I will average 20 of 30 on day 9...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Choose a safe, cheap, measurable skill that is new enough to improve, and write the test rules before the first toss.',
      'Run a baseline of three sets. Their average is your starting level and their spread is your usual swing.',
      'Design practice from the unit\'s ideas: spaced sessions, varied distances, random order, one external cue, guess-then-check.',
      'Write a prediction first, then plan a cold retention test and a transfer test.',
    ],
    words: [
      { term: 'baseline', means: 'your score before any practice, the starting point to compare against' },
      { term: 'prediction', means: 'a written guess of the result, made before you see it' },
      { term: 'test rules', means: 'the fixed conditions of a test, so scores can be compared fairly' },
      { term: 'randomize', means: 'to put the order of trials in an unpredictable order, for example with a die' },
    ],
    homework: {
      deed: 'Plan your skill experiment and run the three-set baseline',
      how: '1. Choose a safe skill that passes the five tests, such as a rolled-sock toss at a taped floor target. 2. Make the target with masking tape: three rings, radius 10, 20 and 30 cm. 3. Write the test rules on one page: distance, object, hand, ten tosses a set, three warm-up tosses, the score. 4. Write your prediction for the day-9 cold test. 5. Run the baseline: three sets of ten, a minute of rest between, and log every toss. 6. Write the practice plan with four dates. Keep the page, the prediction and the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin203-14',
    title: 'Your project: run the practice and keep an honest log',
    minutes: 12,
    goals: [
      'Run each session by the plan and randomize with a die',
      'Log every toss and note what went wrong without deleting a trial',
      'Respond to a plateau, a missed day or a bad session without breaking the plan',
    ],
    steps: [
      {
        say: 'Plans fail in the doing. A session gets skipped, scores wobble, and you want to change everything. This lesson is about the doing.',
        board: {
          title: 'KIN 203 · Lesson 14: Your project, do it',
          lines: [
            'Run a session start to finish',
            'Keep an honest log, and never delete a trial',
            'Handle a plateau, a missed day, a bad day',
            'A mid-project check before the tests',
          ],
        },
      },
      {
        say: 'Here is one session from start to finish. It is ten minutes. Set a timer, because the plan says ten minutes and means it.',
        board: {
          title: 'A session, start to finish',
          lines: [
            'Clear the floor and tape the three distances',
            'Three warm-up tosses, not scored',
            'Roll a die before each toss to choose the distance',
            'Guess the score of each block of 8, then check',
            'Log it all, then stop. Ten minutes, no extra',
          ],
        },
      },
      { say: 'Randomizing is easy with a die. One or two is near, three or four is middle, five or six is far. If a distance has its eight tosses, roll again.' },
      {
        check: {
          ask: 'Your die says far, but you already have eight far tosses in this session. What do you do?',
          replies: ['Toss far anyway', 'Skip the toss', 'Pick the distance you like', 'Roll again until a distance with room comes up'],
          right: 3,
          why: 'Each distance gets exactly eight tosses so the sessions stay equal. Rolling again keeps the order random. Picking by feel would bring back a pattern you did not plan.',
        },
      },
      { say: 'Log every toss, not only the total. Write the date, the time, the distance, the points and one word of context, like tired, rushed or good light.' },
      {
        say: 'Later, the context explains the odd days. Here is a log layout that is quick enough to fill in with a pen as you go.',
        board: {
          title: 'The log columns',
          lines: [
            'Date, time and session number',
            'Distance: near, middle or far',
            'Points for each toss: 0, 1, 2 or 3',
            'My guess for the block, then the real score',
            'Notes: tired, rushed, noisy, felt good',
          ],
        },
      },
      { say: 'Golden rule: never delete a trial. If your dog ran by and the toss went wild, write "dog" and keep it. Cleaning data later fools people.' },
      { say: 'If you miss a session, do not cram two into one day. Slide the schedule by a day and write why. Spacing is part of the design.' },
      { say: 'Plateau? You know it from Lesson 6. If scores stop rising by session three, make it harder: a farther spot or smaller target. Log the change.' },
      { say: 'And a bad day? Look at your usual swing. A session that sits inside the swing is noise. Do not rewrite the plan because of one Tuesday.' },
      {
        check: {
          ask: 'Your session 3 score is lower than session 2 but inside your baseline swing. What is the best response?',
          replies: ['Rewrite the whole plan', 'Keep to the plan and note the day, since it is inside the usual swing', 'Delete the session', 'Practice twice as long tomorrow'],
          right: 1,
          why: 'A dip that sits inside your usual swing is noise. Changing plans or deleting data because of it would damage the experiment. Log it, note why, and carry on.',
        },
      },
      { say: 'Keep the cue the same: "land it in the center ring," said the same way every time. Changing cues halfway muddies what you can say at the end.' },
      { say: 'Quality beats quantity. Ten focused minutes beat thirty distracted ones. Phone away, music low, eyes on the target. That is deliberate practice.' },
      { say: 'And look after yourself. If a shoulder, wrist or back complains, stop. This project teaches you something even if you finish it with a smaller score.' },
      { say: 'After session two, glance at your curve. Plot your points per block. You are not changing the plan, just seeing the shape.' },
      {
        check: {
          ask: 'Why keep the same cue wording in every session?',
          replies: ['It is a rule of the lab', 'So you can tell what changed when your scores change', 'Because cues do nothing', 'To make the sessions longer'],
          right: 1,
          why: 'If you change the cue, the distances and the targets at once, you cannot say which change moved your score. One thing at a time keeps the result readable.',
        },
      },
      {
        say: 'Before the tests, run this short check on your own project. It takes two minutes and catches the common slips.',
        board: {
          title: 'Mid-project check',
          lines: [
            'Sessions on schedule, with dates in the log',
            'Same cue, same rules, same time of day',
            'No trial deleted or changed. There should be none',
            'Any change to the plan written down with a reason',
            'Anything hurting? Stop and rest',
          ],
        },
      },
      {
        solve: {
          title: 'Reading the die',
          prompt: 'Your die rolls for the first eight tosses are 4, 1, 6, 3, 2, 5, 6, 6. With 1–2 near, 3–4 middle and 5–6 far, how many of these eight tosses are from the far distance?',
          answer: 4,
          unit: 'tosses',
          hints: [
            'Far means a roll of 5 or 6. Go down the list.',
            'The rolls of 5 or 6 are 6, 5, 6 and 6.',
          ],
          solution: 'Rolls: 4 middle, 1 near, 6 far, 3 middle, 2 near, 5 far, 6 far, 6 far. Far tosses: 4. Near and middle have 2 each. Real dice are streaky, so some sessions will look lopsided early on, and that is fine.',
          after: 'Four far, two near, two middle. Random does not mean even, and the reroll rule evens it out.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you never delete a trial from your log, even a wild one?',
          look: ['honest', 'data', 'fool', 'noise', 'trend'],
          model: 'Deleting odd trials lets you tidy the data until it says what you hoped. A wild toss is part of real noise. Keep it, write why, and judge the trend with it included.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A session is ten minutes: clear floor, warm-up, die roll for each toss, guess each block, log it all, stop.',
      'Log every toss with a note. Never delete a trial; write why it was odd and keep it.',
      'Missed a day: slide the plan, never cram. Plateau: raise the challenge and write it down. A dip inside your swing is noise.',
      'Keep the cue and the rules the same so you can tell what changed your scores.',
    ],
    words: [
      { term: 'log', means: 'a written record of every trial, with date, setting, score and notes' },
      { term: 'noise', means: 'ordinary random variation in scores that has nothing to do with learning' },
      { term: 'randomization', means: 'using chance, like a die, to set the order of trials' },
      { term: 'adherence', means: 'how closely a plan is followed in practice' },
    ],
    homework: {
      deed: 'Run your four practice sessions and log every toss',
      how: '1. Over six days, do four sessions of about 10 minutes on days 1, 2, 4 and 6 from your plan. 2. Each: three warm-up tosses, then 8 tosses at each of three distances in an order chosen by die rolls (reroll when a distance is full). 3. Use your one external cue, the same words each time. 4. Guess each block of 8 before you check the score. 5. Log every toss with a note and never delete one. 6. End session 4 with a scored set of ten at 2 m under your test rules. 7. Plot points per session after session 2. Keep the log and the plot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin203-15',
    title: 'Your project: retention, transfer and what to change',
    minutes: 13,
    goals: [
      'Run fair retention and transfer tests and score them',
      'Work out the gain, the share of it you kept and the transfer cost',
      'Say what your data supports and choose one change for next time',
    ],
    steps: [
      {
        say: 'It is test day. Three days after your last session comes the moment of truth: what stuck? Everything so far was a means to this.',
        board: {
          title: 'KIN 203 · Lesson 15: Your project, check it',
          lines: [
            'The cold retention test and the transfer test',
            'Four numbers that tell the story',
            'What the data can and cannot say',
            'Choosing one change for next time',
          ],
        },
      },
      { say: 'The rules are the baseline\'s: same distance, sock and hand, three warm-up tosses, three sets of ten, a minute of rest. Cold means no extra practice.' },
      {
        say: 'Order matters. Do retention first and transfer second. A new distance and ball first would disturb the cold test.',
        board: {
          title: 'Test day, in order',
          lines: [
            '1. Retention: baseline rules, three sets of ten at 2 m',
            '2. Transfer: 3 m with a small soft ball, one set of ten',
            '3. Score each set out of 30',
            '4. Write it down at once, before you start explaining it',
          ],
        },
      },
      { say: 'Now the numbers. Average your three retention sets. Compare them with your baseline average and with your end-of-practice set from session 4.' },
      {
        say: 'Four calculations tell the story. You used each of them before, on other data.',
        board: {
          title: 'Four numbers',
          lines: [
            'Gain = end of practice − baseline',
            'Retained gain = retention − baseline',
            'Share of the gain kept = retained gain ÷ gain × 100',
            'Transfer cost = end of practice − transfer score',
          ],
        },
      },
      { say: 'Say the baseline is 14 of 30, end of practice 22, retention 18 and transfer 16. The gain is 8. The retained gain is 4. So you kept half of it.' },
      { say: 'The transfer cost is 22 minus 16, or 6 points. The skill carried over only partly. That is a result, not a failure, and it says what to practice next.' },
      {
        check: {
          ask: 'Baseline 10, end of practice 18, cold retention 16. What share of the gain was kept?',
          replies: ['25 percent', '89 percent', '75 percent', '16 percent'],
          right: 2,
          why: 'Gain is 18 − 10 = 8. Retained gain is 16 − 10 = 6. Then 6 ÷ 8 = 0.75, or 75 percent. The 89 percent divides retention by end of practice, which is not the same measure.',
        },
      },
      { say: 'How sure can you be? Use your baseline swing. If baseline sets were 13, 14 and 15, a retention average of 18 is well outside it. A gain of one is not.' },
      { say: 'Now the limits, and say them in your report. One person, no comparison group, a few days, and you knew the plan. The data supports a modest claim.' },
      {
        say: 'Here is a fair way to sort your claims. Keep to the left-hand ones, and let the right-hand ones be questions for a next experiment.',
        board: {
          title: 'What your data can and cannot say',
          lines: [
            'Can: my score rose from X to Y and I kept Z percent',
            'Can: my plan is consistent with what the research says',
            'Cannot: that variable practice beat blocked practice',
            'Cannot: that it works the same for anyone else',
            'Next time: add a second target practiced blocked to compare',
          ],
        },
      },
      { say: 'Choose one change for next time and say why. Let the data point to it: a big transfer cost means more variety, and poor retention means more spacing.' },
      {
        check: {
          ask: 'A learner kept 90 percent of her gain, but the transfer cost was large. Which change fits best?',
          replies: ['More variety in distances and objects', 'Less practice overall', 'Longer sessions at one distance', 'Stop and call it learned'],
          right: 0,
          why: 'Her skill held over time, so spacing is working. The loss in a new setting says it is tied to what she practiced. Variable practice is the fix you learned in Unit 1.',
        },
      },
      { say: 'One more habit: save the raw log with the report. Anyone reading your claims can then look at your toss-by-toss data. That is how trust is built.' },
      { say: 'If the result is not what you predicted, that is fine. A wrong prediction is information. Put it in the report. Honest beats impressive every time.' },
      {
        lab: {
          title: 'Three project logs',
          at: 0,
          intro: 'Come to the demonstration table. Three students left their project logs here. Let us read them the way a reviewer would.',
          steps: [
            {
              do: 'Read log 1: every toss listed',
              see: 'Every toss on every day, with notes. Baseline 11, end of practice 19, retention 17. A low session carries the note "bad light, tired."',
            },
            {
              do: 'Read log 2: totals only, sessions missing',
              see: 'Only session totals, no individual tosses. Sessions 2 and 3 are absent, and the retention score is 26 with no baseline listed.',
            },
            {
              do: 'Read log 3: little gain, honest notes',
              see: 'Baseline 15, end of practice 16, retention 15. The notes say "target too easy, same score every day." The prediction was 22.',
            },
            {
              do: 'Choose the log to trust most',
              ask: 'Which log gives a reviewer the most to trust?',
              replies: ['Log 1, complete and honest about its dips', 'Log 2, it has the highest score', 'Log 3, because it shows no improvement', 'None, three logs prove nothing'],
              right: 0,
              why: 'Log 1 has every trial, a baseline and notes. Log 3 is honest and useful, since it shows a target that was too easy, but its data tell a smaller story. Log 2 cannot be checked.',
            },
          ],
          record: 'In your own words: what would you change in log 3 for a second try, and how would you know it worked?',
          after: 'A complete log lets anyone, including you in a year, check the claim.',
        },
      },
      {
        solve: {
          title: 'Share of the gain kept',
          prompt: 'A learner scored 12 at baseline, 21 at the end of practice and 19 on the cold retention test, all out of 30. What percent of her gain did she keep? Give it to one decimal place.',
          answer: 77.8,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Gain = end of practice − baseline. Retained gain = retention − baseline.',
            'Gain is 9 and retained gain is 7. Divide 7 by 9.',
          ],
          solution: 'Gain = 21 − 12 = 9 points. Retained gain = 19 − 12 = 7 points. Share kept = 7 ÷ 9 = 0.778, or 77.8 percent. Her 2-point drop from end of practice is a small loss.',
          after: '77.8 percent of the gain kept. A solid result for three days off.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must the retention test use exactly the same rules as the baseline?',
          look: ['same', 'rules', 'fair', 'compare', 'baseline'],
          model: 'If the rules change, a different score could come from the new rules rather than from learning. Using the same distance, object, hand and warm-up means the difference is your skill, so the comparison is fair.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Run retention first and transfer second, under the baseline\'s rules, and write the scores down at once.',
      'Gain is end of practice minus baseline. Share kept is the retained gain over the gain. Transfer cost is end of practice minus transfer score.',
      'Compare your result to your baseline swing, and state the limits: one person, no comparison group, a short time.',
      'Pick one change the data points to: more variety for a large transfer cost, more spacing for poor retention. Keep the raw log.',
    ],
    words: [
      { term: 'gain', means: 'the rise in score from baseline to the end of practice' },
      { term: 'retained gain', means: 'how much of the gain is still there on the cold retention test' },
      { term: 'limitation', means: 'something about a study that limits what its results can show' },
      { term: 'raw data', means: 'the original record of every trial, before any averaging' },
    ],
    homework: {
      deed: 'Run the retention and transfer tests and work out your four numbers',
      how: '1. Three days after session 4, run the cold retention test: your baseline rules, three warm-up tosses, three sets of ten at 2 m. 2. Right after, run the transfer test: one set of ten at 3 m with a small soft ball. 3. Log every toss. 4. Work out the four numbers: gain, retained gain, share kept and transfer cost. 5. Compare your retention average with your baseline swing. 6. Write three lines: what your data supports, what it cannot show, and one change for next time with a reason. Keep the log and the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin203-16',
    title: 'Your project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Write a one-page report with a table, a chart and honest limits',
      'Say your project on a résumé, in a portfolio and in a 60-second interview story',
      'Choose a next step in learning and keep the project for next year',
    ],
    steps: [
      {
        say: 'You have data, and data that nobody sees is a diary. Today you turn it into something you can hand to a coach, a teacher or an employer.',
        board: {
          title: 'KIN 203 · Lesson 16: Your project, show it',
          lines: [
            'The report: one page, one table, honest limits',
            'The résumé line and the portfolio piece',
            'The interview story in 60 seconds',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the report. A reader should get the whole story in a minute: the question, the method, the results, what it means and what it cannot say.' },
      {
        say: 'Here is the page, section by section. Notice that it has five parts and takes only one side of paper.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: can a planned schedule help me learn a toss?',
            'Method: baseline, four spaced sessions, cold tests',
            'Results: a small table and one chart',
            'Meaning: what changed, and the one change I would make',
            'Limits: one person, no comparison group, a few days',
          ],
        },
      },
      { say: 'The table is the heart. Four rows are enough: baseline, end of practice, retention and transfer. Give scores out of 30 and the share of gain kept.' },
      { say: 'Add one chart, your points by session as a line. A reader sees the curve at a glance. Label both axes and give it a title in plain words.' },
      { say: 'Write in plain first-person sentences with numbers. "I averaged 12 of 30 at baseline and 19 on a cold test" beats "big improvement."' },
      {
        check: {
          ask: 'Which sentence belongs in your report?',
          replies: ['I improved a lot', 'My score rose from 12 to 19 out of 30 on a cold test three days after practice', 'The schedule definitely works', 'Practice made me better'],
          right: 1,
          why: 'It gives the numbers, the test and the delay. The other three are vague or claim more than one person\'s data can show.',
        },
      },
      { say: 'State the limits in two plain sentences. This is not weakness. Readers trust a student who says what the data cannot prove.' },
      { say: 'Then share it. Send the page to one real person: a coach, a PE teacher, a friend who plays. Ask one question, what is unclear? Then fix that.' },
      { say: 'Now put it where people can see it. On a résumé the project becomes one or two lines. Start with a strong verb, say what you did and give a number.' },
      {
        say: 'Here is the line built from parts. Use only your own real numbers, and only claim what your data show.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Verb: designed and ran',
            'What: a two-week motor-learning self-experiment',
            'How: spaced, varied practice with a cold retention test',
            'Number: 12 to 19 out of 30; 78 percent of the gain kept',
            'Under Projects, with the one-page report as the link',
          ],
        },
      },
      { say: 'If your result is small or flat, the line is still honest: "Tested a spaced practice plan and reported retention and transfer."' },
      {
        say: 'In an interview, tell it in 60 seconds as a story. Interviewers know a simple format for it, called STAR.',
        board: {
          title: 'The 60-second story: STAR',
          lines: [
            'Situation: I wanted to know if the practice ideas worked',
            'Task: learn a new skill and test it honestly',
            'Action: baseline, four spaced sessions, cold tests',
            'Result: the numbers, the limits, one change',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best way to open your 60-second story?',
          replies: ['I am great at motor learning', 'It was only a class assignment', 'I do not remember much of it', 'I wondered if the practice ideas worked, so I tested them on myself'],
          right: 3,
          why: 'It names the situation and shows curiosity and initiative in one sentence. The others brag, apologize or give the listener nothing to follow.',
        },
      },
      { say: 'Where does this lead? Coaching, physical education and many fitness jobs use these ideas. Credentials vary, so check your state and league.' },
      {
        say: 'Here are next steps in this hall, and one habit to carry forward. Pick one that fits where you are heading.',
        board: {
          title: 'What to learn next',
          lines: [
            'KIN 204: motivation and pressure, the mind side of sport',
            'KIN 301: testing and prescription, with consent and screening',
            'Coaching education from your sport\'s governing body',
            'Repeat your test in a year: a retention test of a lifetime',
          ],
        },
      },
      {
        lab: {
          title: 'Three résumé lines',
          at: 0,
          intro: 'Come to the demonstration table. Three students wrote one-line summaries of their projects. Read them the way an employer would.',
          steps: [
            {
              do: 'Read line A: "Made huge progress in motor learning"',
              see: 'No number, no method and no skill named. An employer cannot tell what was done or how big the progress was.',
            },
            {
              do: 'Read line B: "Proved variable practice is best for everyone"',
              see: 'It sounds bold. The student had one subject, no comparison group and four sessions. The claim is far bigger than the data.',
            },
            {
              do: 'Read line C: designed, ran, kept 78 percent of gain',
              see: 'It names the work, gives one real number and claims only what the data show.',
            },
            {
              do: 'Choose the line to use',
              ask: 'Which line should this student put on a résumé?',
              replies: ['Line A, it sounds confident', 'Line B, it is the boldest', 'Line C, it is specific and honest', 'None, projects do not belong on a résumé'],
              right: 2,
              why: 'Employers want a verb, a specific piece of work and a real number. A is vague and B overclaims. A school or personal project is often exactly what an early résumé needs.',
            },
          ],
          record: 'In your own words: write the one-line version of your own project for a résumé.',
          after: 'Specific and honest beats big and vague.',
        },
      },
      {
        solve: {
          title: 'Quoting your result',
          prompt: 'Your baseline average was 12 of 30 and your cold retention average was 19 of 30. By what percent did your score rise above baseline? Give one decimal place.',
          answer: 58.3,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The rise is 19 − 12 points.',
            '7 ÷ 12 = 0.583. Multiply by 100.',
          ],
          solution: 'Rise = 19 − 12 = 7 points. Percent rise = 7 ÷ 12 = 0.583, or 58.3 percent above baseline. Quote the raw scores too, 12 to 19 of 30, so a reader can see how big the numbers are.',
          after: 'A 58 percent rise. Give the raw numbers beside the percent.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line and your first sentence for a 60-second story, using your own real numbers.',
          example: 'Designed and ran a two-week motor-learning self-experiment; my cold-test score rose from 12 to 19 out of 30...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A one-page report has a question, method, four-row results table, chart, meaning and limits, in plain first-person sentences with numbers.',
      'Share it with one real person and fix what is unclear. Keep the log and the chart together with the report.',
      'A résumé line has a verb, the work and a real number. Tell the story in 60 seconds: situation, task, action, result.',
      'Claim only what your data show. Next steps: KIN 204 and KIN 301, coaching education, and a repeat test in a year.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, such as reports, charts and logs, to show others' },
      { term: 'STAR method', means: 'a way to tell a story: situation, task, action, result' },
      { term: 'overclaim', means: 'to say your data prove more than they really do' },
      { term: 'credential', means: 'a certificate, license or degree that shows you are qualified for a role' },
    ],
    homework: {
      deed: 'Write the one-page report, send it to one person and write your résumé line',
      how: '1. Write the one-page report with five parts: question, method, results, meaning and limits. 2. Make the four-row results table (baseline, end of practice, retention, transfer) with scores out of 30 and the share of the gain kept. 3. Add a line chart of your points by session. 4. Send the page to a coach, teacher or friend and ask what is unclear. 5. Fix that, and write your one-line résumé entry and the first two sentences of your 60-second story. 6. Save the report, the log and the chart in one dated folder. Keep it all.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A teenager has just started learning to drive a stick shift. She stalls often, talks herself through each step and improves fast. Which stage is she in?',
    replies: ['Autonomous', 'Cognitive', 'Associative', 'Transfer'],
    right: 1,
    why: 'Big errors, lots of thinking and fast gains describe the cognitive stage. The associative stage has smaller errors and slower progress, and the autonomous stage is automatic.',
  },
  {
    ask: 'For two weeks a client lifts beautifully in every session while her coach cues her. The next week, with no coach, she cannot repeat the lift. What was the lesson?',
    replies: ['She never practiced', 'Fatigue ruined it', 'The coach gave too little feedback', 'Practice performance is not learning, which shows on a delayed test'],
    right: 3,
    why: 'Good performance in sessions can be helped by coaching and a fresh memory. Learning is lasting change, so retention testing, after a delay and with no help, is the fairer measure.',
  },
  {
    ask: 'A swim coach says "you lifted your head on the breath." What kind of feedback is it?',
    replies: ['Knowledge of performance', 'Knowledge of results', 'Intrinsic feedback', 'Constant error'],
    right: 0,
    why: 'It says how the movement was made, which is knowledge of performance, and it comes from outside, so it is augmented. Knowledge of results would be the swim time.',
  },
  {
    ask: 'A coach tells a learner the error after every single trial. On a no-feedback retention test, the learner does worse than one who got feedback on half the trials. What explains it?',
    replies: ['Feedback never helps', 'Fatigue', 'The learner leaned on the feedback instead of learning to use their own senses', 'The test was unfair'],
    right: 2,
    why: 'The guidance hypothesis says constant feedback can become a crutch. Faded or reduced feedback pushes the learner to build their own error detection.',
  },
  {
    ask: 'A coach wants players to keep a new skill for next season. Which schedule is most likely to build lasting retention?',
    replies: ['All repetitions of one drill, then the next', 'Random practice, mixing the skills', 'Lots of practice the night before', 'No practice at all'],
    right: 1,
    why: 'Random practice raises contextual interference, which slows practice scores but improves retention and transfer. Blocked practice looks good now and fades later.',
  },
  {
    ask: 'Children learn a beanbag toss. One group practices from 2 and 4 feet and the other only from 3 feet. Who is better when both are tested at 3 feet?',
    replies: ['The 3-foot-only group', 'Neither, it is chance', 'The group that practiced at 2 and 4 feet', 'Whichever is older'],
    right: 2,
    why: 'Variable practice builds a general rule, a schema, for a kind of movement, so the varied group handles even the distance it never practiced. The constant group did not.',
  },
  {
    ask: 'Which cue is an external focus of attention for a standing long jump?',
    replies: ['Reach for the far line on the mat', 'Bend your knees deeply', 'Swing your arms back hard', 'Tighten your abs'],
    right: 0,
    why: 'An external focus points to the effect of the movement, here the line on the mat. The other three direct attention to body parts, which is an internal focus.',
  },
  {
    ask: 'A player reacts to 2 equally likely signals in 280 ms and to 4 in 360 ms. Using Hick\'s law, what is the expected reaction time to 8 signals?',
    replies: ['400 ms', '520 ms', '720 ms', '440 ms'],
    right: 3,
    why: 'Each doubling of choices adds the same time: 360 − 280 = 80 ms. Going from 4 to 8 is one more doubling, so 360 + 80 = 440 ms.',
  },
  {
    ask: 'What best explains an elite player\'s ability to get to the ball sooner than a novice?',
    replies: ['Much faster simple reaction time', 'Reading cues earlier and anticipating what will happen', 'Greater total hours of any practice', 'Luck'],
    right: 1,
    why: 'Experts do not have much faster basic reflexes. Their edge is perceptual: they use early cues to predict, which in effect gives them more time.',
  },
  {
    ask: 'An 80-year-old wants to lower her chance of falling. Which program has the best support?',
    replies: ['Balance and leg-strength training several days a week', 'Resting more to avoid risk', 'Aerobic walking only, never anything else', 'Stretching only'],
    right: 0,
    why: 'Balance and strength training, such as Otago-style programs or tai chi, lowers fall risk. Staying inactive makes muscle and balance decline faster.',
  },
  {
    ask: 'A learner\'s misses at a target are +5, +5, +5 and +5 cm. What is the best description and the best first fix?',
    replies: ['Scattered: give her more random practice', 'Unbiased: no change is needed', 'Biased but consistent: move her aim point', 'Impossible to tell without a retention test'],
    right: 2,
    why: 'Every miss is long by the same amount, so CE is +5 and VE is 0. A steady bias is fixed by changing the aim. Scatter work is for learners whose misses go in all directions.',
  },
  {
    ask: 'A learner scores 20 hits on her last practice day and 16 on a cold retention test a week later. What percent did she retain?',
    replies: ['125 percent', '4 percent', '20 percent', '80 percent'],
    right: 3,
    why: 'Percent retained is retention divided by end of practice: 16 ÷ 20 = 0.80, or 80 percent. The 4 is the number of hits she lost, not a percent.',
  },
  {
    ask: 'After a long break, a learner\'s first few tosses are poor, but by the tenth she is back to her usual level. What explains it best?',
    replies: ['Warm-up decrement', 'Complete forgetting', 'A failed retention test', 'Contextual interference'],
    right: 0,
    why: 'A dip that recovers within a few trials is warm-up decrement, not lost learning. Real forgetting would stay low. This is why tests often allow a short, fixed warm-up.',
  },
  {
    ask: 'A beginner can barely hit the ball and can practice three 20-minute days a week. Which plan fits best?',
    replies: ['Fully random mixed skills from the first trial', 'A little blocked practice first, then more variety, spread over the days', 'One long session on a single day', 'Watching video only'],
    right: 1,
    why: 'A beginner needs a few repetitions to build a base, and then variety and spacing build lasting skill. Pure random can swamp a beginner, and one long session fades fast.',
  },
  {
    ask: 'Which cue is an external focus of attention for a student learning to throw?',
    replies: ['Rotate your hips first', 'Keep your elbow high', 'Snap your wrist at the end', 'Hit the middle of the net with the ball'],
    right: 3,
    why: 'An external cue points at the effect of the movement, here the ball and the net. The other three point at body parts, which makes them internal cues.',
  },
  {
    ask: 'A coach gives feedback only when a miss is more than 5 cm from the target. The misses are +3, −6, +2, +8 and −4. On how many trials does she speak?',
    replies: ['2', '5', '3', '1'],
    right: 0,
    why: 'Only the −6 and the +8 are outside the 5 cm band. The other three are inside it, so she says nothing or just "good." That is bandwidth feedback.',
  },
  {
    ask: 'Ten children stand in one line to shoot at one goal. What change adds the most active time?',
    replies: ['Make the goal bigger', 'Add a coach to the line', 'Set up several goals and balls so each child works most of the time', 'Shorten the practice'],
    right: 2,
    why: 'The problem is waiting, not the goal or the coach. More goals and balls multiply each child\'s turns in the same minutes.',
  },
  {
    ask: 'A senior center member holds the tandem stance for only 6 seconds and takes 13 seconds on the Timed Up and Go. What should the fitness instructor do?',
    replies: ['Diagnose an inner-ear problem', 'Record the numbers, flag the risk and suggest he see his doctor', 'Tell him balance exercise is unsafe', 'Say it is normal for his age and move on'],
    right: 1,
    why: 'Both results are on the risk side of the CDC cutoffs, so the instructor reports the numbers and refers him. Diagnosing is outside the role, and exercise is part of the solution.',
  },
  {
    ask: 'A teen improves from 12 to 19 of 30 on her own toss project, with no comparison group. What is the most honest claim?',
    replies: ['Variable practice beats blocked practice for everyone', 'The plan caused all of her gain', 'Her scores prove the research wrong', 'Her score rose, but with one person and no comparison group the cause is open'],
    right: 3,
    why: 'Her rise is a fact. But practice alone, testing effects or luck could explain it, and one person cannot speak for everyone. A modest claim is the honest one.',
  },
  {
    ask: 'A trainer wants to know if a new hire can really do a physical task safely. What is the best check?',
    replies: ['Ask, "Do you understand?"', 'Watch her do it and have her teach it back, step by step', 'Have her read the handbook', 'Wait and see if there is an accident'],
    right: 1,
    why: 'A teach-back shows what she can actually do and say, while there is still time to fix gaps. A nod, a reading or waiting for a problem tell you much less.',
  },
];
