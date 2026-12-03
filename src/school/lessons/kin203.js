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
];
