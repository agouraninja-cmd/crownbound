// SPSY 301 — Mental Skills for Performance. Professor Eliane Rutayisire, the
// Coaching Room in the Training Hall at Laurelcrest (stations: the demonstration
// table, the whiteboard of drills; Jasper the assistant coach at the whiteboard).
// How to assess and teach the mental side of sport: assessment (interview,
// questionnaires, observation, the performance profile), imagery, self-talk and
// breathing, pre-performance routines and focus cues, and teaching mental skills
// to a team. Builds on KIN 204's theory; mental health and referral are SPSY 302.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'spsy301-1',
    title: 'Assessing the mental game',
    minutes: 14,
    goals: [
      'Name four ways to assess an athlete’s mental game and what each one is good for',
      'Read a performance profile and pick the priority',
      'Say what a mental performance consultant does not do, and when to refer',
    ],
    steps: [
      {
        say: 'Welcome to SPSY 301. I’m Professor Rutayisire. In KIN 204 you learned the theory. Now you use it with a real athlete, starting with listening.',
        board: {
          title: 'SPSY 301 · Lesson 1: Assessing the Mental Game',
          lines: [
            'What a mental performance consultant does',
            'Four ways to assess',
            'The performance profile',
            'Ethics, limits and referral',
          ],
        },
      },
      { say: 'A mental performance consultant teaches skills for performing under pressure. In the U.S. the main credential, the CMPC, comes from the AASP.' },
      { say: 'A consultant is not a therapist. Treating depression or an eating disorder belongs to a licensed mental health professional. That protects everyone.' },
      { say: 'Rule one of the work: assess before you prescribe. Handing every athlete the same breathing drill is like giving every patient the same pill.' },
      {
        say: 'You have four main tools, and good consultants use more than one.',
        board: {
          title: 'Four ways to assess',
          lines: [
            'INTERVIEW: the athlete’s own story, in their words',
            'QUESTIONNAIRE: a validated scale, a snapshot in numbers',
            'OBSERVATION: what they actually do in practice and games',
            'PERFORMANCE PROFILE: the athlete rates themselves',
          ],
        },
      },
      { say: 'Start with an interview. Use open questions that begin with “what,” “how” or “tell me about.” Yes-or-no questions get yes-or-no answers.' },
      {
        say: 'Here are strong opening questions, and what they uncover.',
        board: {
          title: 'Questions for the first interview',
          lines: [
            '“Tell me about your best performance. What was your head like?”',
            '“Tell me about your worst. What went through your mind?”',
            '“What do you do in the hour before you compete?”',
            '“What do you say to yourself after a mistake?”',
            'Listen for patterns, not just answers.',
          ],
        },
      },
      { say: 'Questionnaires add numbers. Published tools such as the ACSI-28, which covers coping, concentration and coachability, give a snapshot over time.' },
      { say: 'But a score is only a snapshot, and athletes can answer to look good. Treat numbers as questions to ask, never as labels to hand out.' },
      { say: 'Observation fills gaps. Watch how an athlete reacts after an error, how fast they recover, whether they use a routine. Athletes miss their own habits.' },
      {
        check: {
          ask: 'You want to learn how a diver actually reacts right after a bad dive, which she may not notice herself. Which method fits best?',
          replies: ['An interview alone', 'Observation of practice and meets', 'A questionnaire alone'],
          right: 1,
          why: 'Habits show up in behavior. Watch her body language and recovery after errors, then ask her about what you saw.',
        },
      },
      {
        say: 'The performance profile, from Butler and Hardy, puts the athlete in charge. It is a favorite because it is simple and the athlete owns the result.',
        board: {
          title: 'The performance profile',
          lines: [
            '1. Athlete lists the qualities of an ideal athlete in the sport',
            '2. Rates each one for importance (1 to 10)',
            '3. Rates themselves now (1 to 10; 10 = ideal)',
            '4. Gap = 10 − your rating',
            '5. Priority = importance × gap',
          ],
        },
      },
      {
        lab: {
          title: 'A first intake interview',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays a sophomore soccer goalkeeper, Sam. You are the consultant. Run a first interview, step by step.',
          steps: [
            {
              do: 'Choose your first question',
              ask: 'Which question opens best?',
              replies: [
                'Do you get nervous before games?',
                'Tell me about a game where you felt at your best, and what your head was like.',
                'Why do you keep letting in soft goals?',
              ],
              right: 1,
              why: 'It starts with a success, which relaxes him, and it asks for his own words. A yes-or-no question or a blaming “why” would shut him down.',
            },
            {
              do: 'Hear Sam’s answer',
              see: 'Sam says, “Against Lakeview I was calm. I just reacted.” Then you ask about his worst game. He pauses: “After I let one in, I kept thinking about it for ten minutes. I let in two more.”',
            },
            {
              do: 'Choose your follow-up',
              ask: 'What is the best follow-up?',
              replies: [
                'You should just forget mistakes faster.',
                'What do you do, or say to yourself, in the minute after you let one in?',
                'Everybody lets in goals.',
              ],
              right: 1,
              why: 'It asks about what he actually does and thinks, which is what you can change. Advice before understanding, or reassurance, closes the conversation.',
            },
            {
              do: 'Notice the pattern',
              see: 'Sam says, “Honestly, nothing. I replay it.” You write: after a mistake, replays it for minutes, no reset routine. That is a clear target for later lessons.',
            },
            {
              do: 'Plan what comes next',
              ask: 'What is the best next step?',
              replies: [
                'Teach a reset routine right now, without asking more',
                'Agree on a goal with Sam, then watch a match and note his recovery time after errors',
                'Tell the coach what Sam said',
              ],
              right: 1,
              why: 'Sam owns the plan, and observation tests what he told you. Telling the coach without Sam’s consent breaks his trust.',
            },
          ],
          record: 'In your own words: why does the first interview start with the athlete’s best moment?',
          after: 'In ten minutes you have a pattern and a plan, and Sam feels heard. That is a real intake.',
        },
      },
      {
        solve: {
          title: 'Reading a performance profile',
          prompt: 'A tennis player rates the quality “Composure” 9 for importance, and herself 6 now. Gap = 10 − her rating. Priority = importance × gap. What is the priority score?',
          answer: 36,
          hints: [
            'Gap = 10 − 6.',
            'The gap is 4.',
            'Priority = 9 × 4.',
          ],
          solution: 'Gap = 10 − 6 = 4. Priority = importance × gap = 9 × 4 = 36. Compare that with “Confidence,” importance 8, rating 4: gap 6, priority 48. Confidence would be the first thing to work on, though the athlete decides.',
          after: 'Scoring schemes vary; this is one simple way. The athlete helps pick the priority, which is why the profile works.',
        },
      },
      {
        check: {
          ask: 'An athlete tells you she hasn’t slept well in weeks, feels hopeless, and has stopped enjoying anything. What is the right move?',
          replies: [
            'Teach her a breathing drill and see how it goes',
            'Handle it yourself with extra sessions',
            'Take it seriously, encourage her to see a licensed professional, and help her get there',
          ],
          right: 2,
          why: 'Those signs go beyond performance skills. A consultant refers to a licensed mental health professional, and helps the athlete take the step. SPSY 302 covers how.',
        },
      },
      { say: 'Two promises at the start. First, confidentiality: what is said stays with you, except for safety, such as danger to the athlete or others.' },
      { say: 'Second, nothing goes to the coach without the athlete’s okay. Say both out loud in the first meeting.' },
      {
        explain: {
          ask: 'A coach asks you to “just give me the questionnaire scores” on his players. How do you answer, and why?',
          look: ['confidential', 'consent', 'athlete', 'permission', 'snapshot'],
          model: 'The athlete is my client, so I share only what the athlete agrees to. I explain that up front. Scores are a snapshot, not a label, and without context they can hurt a player’s standing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Five open questions',
          kind: 'write',
          prompt: 'Write five open interview questions you could ask an athlete in a first meeting, one on each line. Include one about their best performance and one about their worst.',
          starter: 'Do you get nervous?\nAre you confident?',
          tests: [
            { name: 'At least five questions', count: '\\?', min: 5 },
            { name: 'Asks about a best performance', uses: '\\bbest\\b', flags: 'i' },
            { name: 'Asks about a worst performance', uses: '\\bworst\\b', flags: 'i' },
            { name: 'No line starts with do / did / are / is / can', lacks: '(^|\\n)\\s*(do|did|are|is|can|have|will|would)\\b', flags: 'i' },
          ],
          hints: [
            'Open each question with “What,” “How,” or “Tell me about.”',
            'One question about the best performance, one about the worst.',
            'Examples: “What do you say to yourself after a mistake?” “How do you get ready the hour before?”',
          ],
          solution: 'Tell me about your best performance. What was your head like?\nTell me about your worst performance. What went through your mind?\nWhat do you do in the hour before you compete?\nWhat do you say to yourself after a mistake?\nHow do you want to feel when you step onto the field?',
          review: 'Good intake questions are open (what, how, tell me about), include both a best and a worst performance, and ask about thoughts, feelings and routines, not just facts.',
          after: 'Those five would fill a good first meeting. The skill is to listen to the answers before you reach for a fix.',
        },
      },
    ],
    recap: [
      'A consultant teaches mental skills. Clinical problems go to a licensed professional.',
      'Assess before you prescribe: interview, questionnaire, observation and the performance profile each show something different.',
      'Use open questions, treat scores as snapshots, and let the athlete help choose the priority.',
      'Promise confidentiality with its safety limits, and share with the coach only with the athlete’s permission.',
    ],
    words: [
      { term: 'mental performance consultant', means: 'a professional who teaches mental skills to improve performance, not a therapist' },
      { term: 'CMPC', means: 'Certified Mental Performance Consultant, a U.S. credential from the Association for Applied Sport Psychology' },
      { term: 'intake interview', means: 'the first conversation, used to learn the athlete’s story and goals' },
      { term: 'performance profile', means: 'a tool in which athletes rate the importance of qualities and themselves on each' },
      { term: 'referral', means: 'sending an athlete to a licensed professional for needs beyond your role' },
      { term: 'confidentiality', means: 'keeping what the athlete says private, within stated safety limits' },
    ],
    homework: {
      deed: 'Build your own performance profile for something you do',
      how: 'Pick a sport, instrument, job skill or study habit. List eight qualities of an ideal performer. Rate each for importance and for yourself now (1–10), find gap and priority, and circle the top two. Tell one person which two you chose. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'spsy301-2',
    title: 'Imagery, self-talk and breathing',
    minutes: 14,
    goals: [
      'Write a vivid imagery script using the PETTLEP checklist',
      'Turn a harmful thought into a cue with the catch, check, change, cue steps',
      'Teach three breathing drills and say why a longer exhale calms the body',
    ],
    steps: [
      {
        say: 'Today you get three tools you can teach in an afternoon: imagery, self-talk and breathing. Each takes minutes a day and works only if it is practiced.',
        board: {
          title: 'Lesson 2: Imagery, Self-Talk, Breathing',
          lines: [
            'Imagery and the PETTLEP checklist',
            'Self-talk: catch, check, change, cue',
            'Breathing drills',
          ],
        },
      },
      { say: 'Imagery means creating an experience in your mind using all the senses. Many elite athletes use it, and studies support it beside physical practice.' },
      { say: 'It does not replace practice. It rehearses skills, plans and feelings when you are resting, hurt or traveling. Think of it as another rep.' },
      {
        say: 'To make imagery work, make it as real as possible. A checklist called PETTLEP, from Paul Holmes and David Collins, shows how.',
        board: {
          title: 'PETTLEP: make imagery real',
          lines: [
            'Physical: stand, hold the racquet, use your body',
            'Environment: image where you compete; wear the kit',
            'Task and Timing: the real skill at real speed',
            'Learning and Emotion: update it as you improve; feel it',
            'Perspective: inside your eyes, or watching yourself',
          ],
        },
      },
      { say: 'Speed matters. If a serve takes four seconds, image it in four. Slow motion teaches the wrong timing. Add the feel of the strings and the sound.' },
      { say: 'Perspective can be internal, through your eyes, or external, like a video. Most people mix them. Use what feels vivid, and add the feel of movement.' },
      {
        check: {
          ask: 'A pitcher images his delivery while sitting in a dark room, in slow motion, as a video of himself. Which PETTLEP element is he most ignoring?',
          replies: ['Learning', 'Physical, environment and timing', 'Perspective'],
          right: 1,
          why: 'He is not using his body, not picturing the mound, and not using real speed. Standing, wearing the glove and imaging at game pace makes it a far better rehearsal.',
        },
      },
      { say: 'Now self-talk. You know the two types from KIN 204. Your job is to help athletes catch their thoughts and rebuild the harmful ones.' },
      {
        say: 'Here is a four-step method athletes can learn quickly.',
        board: {
          title: 'Self-talk: catch, check, change, cue',
          lines: [
            'CATCH: notice the thought. Write it down for a week.',
            'CHECK: is it true? Helpful? About the next action?',
            'CHANGE: rewrite it short, in the present, about what to do',
            'CUE: pick a trigger that brings it back (a touch, a breath)',
          ],
        },
      },
      { say: 'Good cues are short. They fit in one breath. They name an action, not a result: “smooth toss,” “eyes on the rim,” “next point.”' },
      { say: 'Some research suggests that talking to yourself by name, “Mia, stay long,” creates helpful distance under pressure. It is worth trying.' },
      {
        check: {
          ask: 'Sam thinks, “I always blow it when it counts.” Which rewrite follows the catch, check, change, cue steps?',
          replies: [
            '“I never blow it”',
            '“Sam, one save at a time: eyes on the ball”',
            '“Don’t think about blowing it”',
            '“It doesn’t matter anyway”',
          ],
          right: 1,
          why: 'It is short, present and about what to do next. The first is untrue to him, the third brings up the very thing he fears, and the fourth gives up.',
        },
      },
      { say: 'Breathing is the quickest of the three. Slow breathing, with a longer breath out than in, tends to slow the heart rate and ease the body’s alarm.' },
      {
        say: 'Three drills you can teach in a minute each.',
        board: {
          title: 'Three breathing drills',
          lines: [
            'BELLY: hand on belly; in through the nose; belly rises',
            'LONG EXHALE: in for 4, out for 6; five rounds',
            'BOX: in 4, hold 4, out 4, hold 4',
            'SIGH: two quick breaths in, one long breath out',
            'Practice calm, so it is there when you are not.',
          ],
        },
      },
      {
        lab: {
          title: 'The long exhale',
          at: 0,
          intro: 'Come to the demonstration table. Jasper will do the long-exhale drill, and you will check his pulse before and after.',
          steps: [
            {
              do: 'Take his pulse first',
              see: 'You count 20 beats in 15 seconds: 20 × 4 = 80 beats per minute. Jasper has just jogged up the stairs.',
            },
            {
              do: 'Run the drill',
              ask: 'How should he breathe for five rounds?',
              replies: [
                'In for 6, out for 4, quickly',
                'In through the nose for 4, out through the mouth for 6',
                'As deep and fast as possible',
              ],
              right: 1,
              why: 'The longer breath out is what calms the body. Fast, deep breathing can leave a person lightheaded and wound up.',
            },
            {
              do: 'Take his pulse again',
              see: 'After five slow rounds, you count 18 beats in 15 seconds: 72 beats per minute. A pulse often falls a few beats after slow breathing, though results vary.',
            },
            {
              do: 'Choose where to use it',
              ask: 'When does an athlete use this drill in a game?',
              replies: [
                'During play, at full speed',
                'In pauses: before a serve, at a timeout, walking back to the line',
                'Never; it is only for practice',
              ],
              right: 1,
              why: 'Use it in natural pauses. In play there is no time. That is why the athlete practices it calm first, so one breath is enough.',
            },
          ],
          record: 'In your own words: why do you practice breathing when you are already calm?',
          after: 'A skill that has been rehearsed a hundred times is the one that shows up when the stakes are high.',
        },
      },
      {
        solve: {
          title: 'Breaths per minute',
          prompt: 'An athlete breathes in for 4 seconds and out for 6 seconds, over and over. How many breaths does she take in one minute?',
          answer: 6,
          unit: 'breaths per minute',
          hints: [
            'One full breath is in plus out.',
            '4 + 6 = 10 seconds a breath.',
            '60 seconds ÷ 10 seconds.',
          ],
          solution: 'One breath = 4 + 6 = 10 seconds. 60 ÷ 10 = 6 breaths per minute. Most resting adults breathe about 12 to 20 times a minute, so this is slow, and that slowness is the point.',
          after: 'Six breaths a minute is a handy target to teach. Counting “in two three four, out two three four five six” keeps it easy.',
        },
      },
      {
        explain: {
          ask: 'An athlete asks, “Why does breathing out longer calm me down?” Explain in your own words, and name when to use it.',
          look: ['exhale', 'heart rate', 'slow', 'pause', 'practice'],
          model: 'A longer breath out tends to slow the heart rate and signal the body that it is safe. It works best if practiced when calm, and used in pauses such as before a serve or at a timeout.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A short imagery script',
          kind: 'write',
          prompt: 'Write a 1-minute imagery script, in the first person and present tense, for one skill (a serve, a free throw, a start). Use sight, sound and feel, and end with a clean success.',
          starter: 'I imagine hitting a good shot.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'Uses sight (see, watch, look)', uses: '\\b(see|sees|watch|watching|look|looking)\\b', flags: 'i' },
            { name: 'Uses sound', uses: '\\b(hear|sound|crowd|squeak|thud|swish|click|bounce)\\w*', flags: 'i' },
            { name: 'Uses feel in the body', uses: '\\b(feel|feeling|grip|weight|muscles?|breath|strings|ground)\\b', flags: 'i' },
            { name: 'Ends in success', uses: '\\b(swish|ace|clean|smooth|perfect|good|score|lands|drops)\\b', flags: 'i' },
          ],
          hints: [
            'Start where you stand: the place, the light, what you wear and hold.',
            'Add a sound and a feeling in your body: the grip, your breath, the ground.',
            'Keep it first person and present tense, and finish with the skill going right.',
          ],
          solution: 'I stand at the free throw line in my white uniform. I see the rim and the net, and I hear the crowd go quiet. I feel the ball’s rough grain under my fingers and my weight on both feet. I breathe out slowly. I bend my knees and my eyes lock on the front of the rim. I feel my legs push and my wrist snap. The ball floats up and drops through with a soft swish. I feel calm and steady.',
          review: 'A good script is in the first person and present tense, uses several senses and the body, runs at about real speed, and ends with the skill going well.',
          after: 'Read it into your phone and play it back. A one-minute script you will actually use beats a long one you never do.',
        },
      },
    ],
    recap: [
      'Imagery rehearses a skill in the mind. Use PETTLEP: your body, the real place, real speed, real feeling.',
      'Self-talk: catch the thought, check it, change it into a short cue about what to do, and pick a trigger to bring it back.',
      'A longer breath out than in tends to calm the body. Teach belly, long-exhale, box and sigh breathing.',
      'All three work only if practiced daily when things are calm.',
    ],
    words: [
      { term: 'imagery', means: 'creating or recreating an experience in the mind using the senses' },
      { term: 'PETTLEP', means: 'a checklist for realistic imagery: physical, environment, task, timing, learning, emotion, perspective' },
      { term: 'cue', means: 'a short word or action that brings the right thought or movement back' },
      { term: 'instructional self-talk', means: 'words that tell you what to do, such as “smooth toss”' },
      { term: 'long-exhale breathing', means: 'breathing in a count, then out for a longer count, to calm the body' },
      { term: 'box breathing', means: 'breathing in, holding, out and holding, each for the same count' },
    ],
    homework: {
      deed: 'Practice one breathing drill and one imagery script for five days',
      how: 'Each day, do five rounds of long-exhale breathing (in 4, out 6) and read your one-minute script once. Note in one line how calm you felt before and after, from 1 to 10. On day five, decide which helped more. 10 minutes a day.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'spsy301-3',
    title: 'Pre-performance routines and focus cues',
    minutes: 13,
    goals: [
      'Say what a pre-performance routine does and its three parts',
      'Fit a routine inside a time limit and test it',
      'Build a refocusing plan for mistakes and distractions',
    ],
    steps: [
      {
        say: 'Picture a tennis player bouncing the ball before a serve. At its best that is not superstition. It is a routine, and you can design one.',
        board: {
          title: 'Lesson 3: Routines and Focus Cues',
          lines: [
            'What a routine does',
            'Ready, focus, go, reset',
            'Focus cues',
            'A refocusing plan',
          ],
        },
      },
      { say: 'A pre-performance routine is a short, consistent sequence of thoughts and actions you do right before a skill: the serve, the free throw, the start.' },
      { say: 'It does three jobs. It points attention at the task, away from the crowd. It steadies the body. And it makes the skill feel familiar in a big moment.' },
      {
        say: 'Every good routine has the same four parts. The details are the athlete’s own.',
        board: {
          title: 'The four parts of a routine',
          lines: [
            'READY: set the body, take your breath',
            'FOCUS: one cue word or target for this skill',
            'GO: a clear trigger, then commit and let it happen',
            'RESET: after the skill, release it and move on',
          ],
        },
      },
      { say: 'Notice the fourth part. Routines are not only before. What you do after a shot, good or bad, decides what you carry into the next one.' },
      { say: 'Two rules. First, it must be the same in practice as in games, or it is not a routine. Second, it must fit the time you have.' },
      { say: 'Why time it? Because athletes feel a routine as short when it is long. A stopwatch in practice tells the truth.' },
      { say: 'In high school basketball, a shooter has ten seconds to release a free throw. A routine that takes twelve is not a routine. It is a violation.' },
      {
        solve: {
          title: 'Does the routine fit?',
          prompt: 'A free throw routine: bounce twice, 2 seconds. One breath, 3 seconds. Say the cue, 1 second. Bend and shoot, 2 seconds. The shooter has 10 seconds in all. How many seconds are spare?',
          answer: 2,
          unit: 'seconds',
          hints: [
            'Add the four times first.',
            '2 + 3 + 1 + 2 = 8 seconds.',
            '10 − 8.',
          ],
          solution: 'Total = 2 + 3 + 1 + 2 = 8 seconds. Spare = 10 − 8 = 2 seconds. That is a sensible margin: she is not rushed, and she has room if she needs an extra breath.',
          after: 'Always time a routine with a watch, in practice, before a game. Athletes guess badly.',
        },
      },
      {
        check: {
          ask: 'A young player copies a famous star’s twelve-step routine with spins and taps. What is the main problem?',
          replies: [
            'It is too slow to fit a game, and it is not built from her own needs',
            'Routines should have no physical steps',
            'Twelve is a lucky number',
          ],
          right: 0,
          why: 'A routine is built for the athlete and the sport. Copying a star’s habits adds steps that serve no purpose for her and may break the clock.',
        },
      },
      {
        say: 'Now focus cues. A cue is a word or action that points attention at the right thing, right now.',
        board: {
          title: 'Kinds of focus cues',
          lines: [
            'TECHNIQUE: “smooth,” “knees,” “reach”',
            'TARGET: “front of rim,” “corner”',
            'FEEL: “heavy hands,” “loose”',
            'RESET: “next,” a wipe of the hand, a tap of the strings',
            'One or two words. Pick them with the athlete.',
          ],
        },
      },
      { say: 'Anchors help. A physical touch, like tapping the racquet strings, gives the cue a handle. After a few weeks the touch alone brings the focus back.' },
      {
        say: 'Mistakes and distractions will happen: the call, the crowd, an error. Plan for them in advance, with three steps.',
        board: {
          title: 'The refocusing plan',
          lines: [
            'NOTICE: “I’m stuck on that miss.”',
            'RELEASE: one breath, a wipe of the hand, a step back',
            'REFOCUS: the cue for the very next task',
            'Write the plan for each likely distraction.',
            'Practice it in practice, with errors on purpose.',
          ],
        },
      },
      { say: 'Practice it with pressure. Add noise, add a consequence, count the score. A routine that holds in practice with pressure will hold in a game.' },
      {
        check: {
          ask: 'Which action is the RELEASE step after a missed serve?',
          replies: [
            'Replaying the miss to learn from it right now',
            'A wipe of the hand and one slow breath out',
            'Telling yourself you will never miss again',
          ],
          right: 1,
          why: 'Release means letting go of the point. Learning from the miss can wait for the changeover. The refocus step then goes to the next serve.',
        },
      },
      {
        lab: {
          title: 'Building a serve routine',
          at: 1,
          intro: 'Come to the whiteboard. Jasper’s player, Mia, needs a serve routine. Build it with her, one part at a time.',
          steps: [
            {
              do: 'Choose the READY step',
              ask: 'Which is the best READY?',
              replies: [
                'Bounce the ball three times and take one slow breath out',
                'Check the scoreboard and the crowd',
                'Think about all the serves she double faulted',
              ],
              right: 0,
              why: 'It uses the body, it is repeatable and it takes only seconds. Looking at the scoreboard or the crowd feeds the very distractions the routine is meant to block.',
            },
            {
              do: 'Choose the FOCUS cue',
              ask: 'Which cue should Mia use at the top of her toss?',
              replies: ['“Don’t double fault”', '“Smooth toss, up and in front”', '“Win this match”'],
              right: 1,
              why: 'It is short and about technique, which she controls. A “don’t” brings up the fear, and “win this match” is about the result.',
            },
            {
              do: 'Time the routine',
              see: 'Mia times her routine on a stopwatch at 16 seconds, including the bounces, the breath and the cue. Her league allows 25 seconds between points. It fits, with 9 seconds left over for a reset after a long rally.',
            },
            {
              do: 'Add the RESET',
              ask: 'What should Mia do after a double fault?',
              replies: [
                'Wipe the strings, breathe out, say “next”',
                'Argue with herself about what went wrong',
                'Rush the next serve to get past it',
              ],
              right: 0,
              why: 'A planned physical reset ends the old point and cues the next. Arguing replays it, and rushing skips the routine that holds her focus.',
            },
          ],
          record: 'In your own words: why is the reset part of the routine and not an extra?',
          after: 'Mia now has a routine she can write on a card and practice 100 times this week.',
        },
      },
      {
        explain: {
          ask: 'A coach says, “Routines are just superstition.” Explain the difference to him in your own words.',
          look: ['attention', 'purpose', 'consistent', 'controls', 'cue'],
          model: 'A superstition is a ritual believed to bring luck. A routine has a job: it directs attention to the task, settles the body and makes the skill familiar. Each step has a purpose, and the athlete controls it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a routine',
          kind: 'write',
          prompt: 'Pick a skill (a serve, a free throw, a presentation opening). Write a routine with ready, focus, go and reset steps, including a cue word and what you do after a mistake.',
          starter: 'I just try to stay calm.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Has a ready step with a breath', uses: '\\b(breath|breathe|exhale|inhale)\\w*', flags: 'i' },
            { name: 'Has a cue word', uses: '\\b(cue|word|say)\\b', flags: 'i' },
            { name: 'Has a go or trigger step', uses: '\\b(go|trigger|then|release|shoot|serve|start)\\b', flags: 'i' },
            { name: 'Has a reset after a mistake', uses: '\\b(reset|next|after a|mistake|miss)\\w*', flags: 'i' },
          ],
          hints: [
            'Write the steps in order: ready, focus, go, reset.',
            'Name your cue word in quotation marks.',
            'Say what you do right after a miss: one action and one word.',
          ],
          solution: 'My skill is the free throw. Ready: I bounce the ball twice and take one slow breath out. Focus: I find the front of the rim and say my cue word, “smooth.” Go: I bend my knees and shoot on the exhale, and I let the shot go. Reset: after any miss I wipe my hand on my shorts and say “next.” The whole routine takes about eight seconds and I do it the same way in every practice.',
          review: 'A good routine has all four parts in order, a short cue, a trigger to commit, and a physical reset after errors. It is brief, repeatable and the same in practice and competition.',
          after: 'Write it on a card, time it, and use it in every practice. In two weeks it will feel like yours.',
        },
      },
    ],
    recap: [
      'A pre-performance routine points attention at the task, steadies the body and makes the skill familiar.',
      'Four parts: ready, focus, go, reset. It must be consistent, fit the time limit and be built from the athlete’s own needs.',
      'A focus cue is one or two words, about technique or target, ideally with a physical anchor.',
      'Plan for mistakes: notice, release, refocus. Practice it with pressure.',
    ],
    words: [
      { term: 'pre-performance routine', means: 'a short, consistent sequence of thoughts and actions done right before a skill' },
      { term: 'focus cue', means: 'a short word or action that points attention at the right thing' },
      { term: 'anchor', means: 'a physical touch or action tied to a cue so it brings the focus back' },
      { term: 'reset', means: 'a planned action after a mistake or a point to let go and refocus' },
      { term: 'refocusing plan', means: 'a prepared response to distractions: notice, release, refocus' },
      { term: 'trigger', means: 'the action that marks the moment to stop preparing and perform' },
    ],
    homework: {
      deed: 'Design and time a routine for one skill, then use it five times',
      how: 'Choose a skill: a free throw, a serve, a presentation opening, a first move in a game. Write your routine on a card with all four parts and a cue word. Time it. Use it five times this week and note what you changed. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'spsy301-4',
    title: 'Teaching mental skills to teams',
    minutes: 14,
    goals: [
      'Plan a 25-minute team session with a hook, a skill, practice and a plan',
      'Win buy-in and keep a group session safe and voluntary',
      'Track whether the skills are working and adjust',
    ],
    steps: [
      {
        say: 'Last lesson. One athlete in your office is one thing. Twenty on a field, with their coach watching, is another. Today you learn to teach a team.',
        board: {
          title: 'Lesson 4: Teaching Mental Skills to Teams',
          lines: [
            'The three phases of mental training',
            'Planning a session that gets buy-in',
            'Keeping it safe, then tracking it',
          ],
        },
      },
      { say: 'In a team, readiness varies. Some players love this. Some think it is for the weak. The coach is in the room, and time is short.' },
      {
        say: 'Robin Vealey described mental training in three phases, and most programs still follow them.',
        board: {
          title: 'Three phases of mental training',
          lines: [
            'EDUCATE: why it matters, what it is, what it can do',
            'ACQUIRE: learn and try the skill, with feedback',
            'PRACTICE: use it in drills and games until automatic',
            'Phase three is where most programs stop too early.',
          ],
        },
      },
      { say: 'Buy-in comes first. Speak the sport’s language: “the mental game,” “staying locked in.” Start from a problem the team named, like a bad call.' },
      { say: 'Use stories and short demos, not lectures. Ask more than you tell. And have the coach take part, because the team copies what the coach does.' },
      { say: 'Aim at what the team can change this week. A skill that fixes tomorrow’s problem will be used. A skill about someday will not.' },
      { say: 'Keep sharing voluntary. Nobody should have to reveal a personal worry in front of the team. Offer a private follow-up instead.' },
      {
        say: 'Here is a session shape that fits twenty-five minutes and works for almost any skill.',
        board: {
          title: 'A 25-minute team session',
          lines: [
            'HOOK (3 min): a question or a story about a real problem',
            'TEACH (5 min): the skill, simply, with a demo',
            'EXPERIENCE (7 min): everyone tries it, in pairs or groups',
            'DEBRIEF (5 min): what did you notice? what helps?',
            'PLAN (5 min): where will we use it this week?',
          ],
        },
      },
      {
        solve: {
          title: 'Fit the minutes',
          prompt: 'A coach gives you a 30-minute block. You plan: hook 3 minutes, teach 6, experience 10, debrief 5. How many minutes are left for the plan?',
          answer: 6,
          unit: 'minutes',
          hints: [
            'Add what is planned so far.',
            '3 + 6 + 10 + 5 = 24.',
            '30 − 24.',
          ],
          solution: 'Planned so far: 3 + 6 + 10 + 5 = 24 minutes. Left for the plan: 30 − 24 = 6 minutes. The plan step is the one that gets cut when time runs out, and it is the one that makes the skill stick.',
          after: 'Protect that last step. A session without a plan for use this week is a nice talk that disappears by Friday.',
        },
      },
      {
        check: {
          ask: 'In your session a player starts to cry about her fear of letting the team down. What is the best response?',
          replies: [
            'Ask the whole team to share their fears too',
            'Thank her, move on gently, and offer to talk privately afterward',
            'Tell her to stay focused on the drill',
          ],
          right: 1,
          why: 'Group time is not the place to open up deep feelings. Be warm, keep the session going, and follow up one-on-one, where you can also check whether she needs a referral.',
        },
      },
      { say: 'Skills stick only if they live in practice. Put a cue word before each rep, a breath at the line, a reset after errors in scrimmage.' },
      { say: 'Use the same words every time, and have the coach use them too. “Reset!” called from the sideline only works if everyone has practiced what it means.' },
      { say: 'Short and frequent beats long and rare. A weekly session plus a few seconds built into every drill beats a single weekend workshop.' },
      {
        say: 'How do you know it is working? Track a little, often, and adjust.',
        board: {
          title: 'Is it working?',
          lines: [
            'Players rate focus 1–5 after each practice',
            'Coach counts resets seen in scrimmage',
            'Repeat the questionnaire at start and end of season',
            'Ask players: which skill did you actually use?',
            'Drop what is not used; teach more of what is.',
          ],
        },
      },
      {
        check: {
          ask: 'A team did a mental skills workshop in August and nothing since. By November nobody uses it. What went wrong, most likely?',
          replies: [
            'Mental skills do not work',
            'It was a one-time event with no practice phase in training',
            'The players were too young',
          ],
          right: 1,
          why: 'Skills fade without repetition. The practice phase, with cues and resets inside drills, is what turns a workshop into a habit.',
        },
      },
      {
        lab: {
          title: 'Running the session',
          at: 1,
          intro: 'Come to the whiteboard. Jasper is the volleyball captain, and the coach has handed you the team for 25 minutes. Walk through the session.',
          steps: [
            {
              do: 'Open with the hook',
              ask: 'Which opening is best?',
              replies: [
                '“Today we are going to learn about the psychology of sport.”',
                '“Quick question: after a missed serve, how fast are you back in the game?”',
                '“Some of you have mental problems, and we will fix them.”',
              ],
              right: 1,
              why: 'It starts with something they all know, invites everyone to join, and points at a real problem. The first is jargon, and the third shames them.',
            },
            {
              do: 'Teach the skill',
              see: 'You show the reset routine in thirty seconds: wipe the hands, one slow breath out, say “next.” Jasper copies it. The coach joins in. The team laughs, then tries it.',
            },
            {
              do: 'Handle the skeptic',
              ask: 'A senior says, “This is cheesy.” What do you do?',
              replies: [
                'Tell him to take it seriously',
                'Agree it feels odd, and ask him to try it in scrimmage and tell you if it helped',
                'Skip him and move on',
              ],
              right: 1,
              why: 'You respect the doubt and make it a test with a result he can judge himself. Pressure makes skeptics dig in, and ignoring him leaves him in the middle.',
            },
            {
              do: 'Plan the use',
              see: 'At the end, each pair writes one situation in this week’s practice where they will use their reset. The coach will call “Reset!” during scrimmage. The captain posts a card on the whiteboard.',
            },
          ],
          record: 'In your own words: why do you ask the skeptic to test the skill and not argue with him?',
          after: 'That was twenty-five minutes, and it ends with a plan the whole team can see.',
        },
      },
      {
        explain: {
          ask: 'A coach asks, “Can you fix our focus in one big workshop?” Explain what you would suggest instead, and why.',
          look: ['practice', 'short', 'frequent', 'habit', 'drill'],
          model: 'A single workshop teaches an idea, but habits come from repetition. I would suggest a short weekly session plus cues and resets built into every drill, so the skill is practiced in the same place it will be used.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A 25-minute session plan',
          kind: 'write',
          prompt: 'Write a plan for a 25-minute team session on one skill (breathing, a reset routine, a cue word). List each part with its minutes, and make the minutes add up to 25.',
          starter: 'I will talk to the team about focus for a while.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Gives minutes for at least four parts', count: '\\b\\d+\\s*(min|minutes)\\b', min: 4, flags: 'i' },
            { name: 'Has a hook or opening question', uses: '\\b(hook|question|story|open)\\w*', flags: 'i' },
            { name: 'Has everyone trying the skill', uses: '\\b(everyone|pairs|groups|try|practice)\\b', flags: 'i' },
            { name: 'Ends with a plan for use this week', uses: '\\b(plan|this week|scrimmage|practice)\\b', flags: 'i' },
          ],
          hints: [
            'List each part with its minutes: hook, teach, experience, debrief, plan.',
            'Make sure the minutes add up to 25. For example 3 + 5 + 7 + 5 + 5.',
            'The last part should say where the team will use the skill this week.',
          ],
          solution: 'Skill: the reset routine. Hook, 3 min: ask how long it takes to recover from a missed serve. Teach, 5 min: show wipe, breath, “next.” Experience, 7 min: everyone tries it in pairs after pretend errors. Debrief, 5 min: what did you notice? Plan, 5 min: each pair names one moment this week to use it in scrimmage. Total: 25 minutes.',
          review: 'A good plan shows each part with its minutes adding up to 25, begins with a hook, gets every player doing the skill, and ends with a plan for using it in practice.',
          after: 'A plan that ends with “where will we use it this week” is the plan that gets used.',
        },
      },
    ],
    recap: [
      'Mental training runs in three phases: educate, acquire and practice. Most programs stop too early.',
      'A 25-minute session: hook, teach, experience, debrief, plan. Protect the plan step.',
      'Win buy-in with the sport’s language, real problems, short demos and a coach who joins in. Keep sharing voluntary, and follow up privately.',
      'Embed the skills in drills, use the same words every time, track a little each week, and adjust.',
    ],
    words: [
      { term: 'buy-in', means: 'the team’s willingness to take part and believe the work is useful' },
      { term: 'educate–acquire–practice', means: 'three phases of mental training: understanding, learning, then using the skill' },
      { term: 'debrief', means: 'a short talk after an activity about what people noticed' },
      { term: 'embedding', means: 'building a mental skill into normal drills so it is practiced where it will be used' },
      { term: 'dose', means: 'how much and how often a skill is practiced; short and frequent works best' },
    ],
    homework: {
      deed: 'Teach a mental skill to two or three friends or teammates',
      how: 'Choose one skill from this class (long-exhale breathing, a cue word, a reset). Plan 10 minutes with a hook, a demo, everyone trying it, and a question about where to use it. Teach it to two or three people. Afterward, write what you would change. 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A first-year athlete tells her mental performance consultant she feels hopeless and has lost interest in everything for weeks. What should the consultant do?',
    replies: [
      'Teach a breathing drill and check back next month',
      'Take it seriously and help her connect with a licensed mental health professional',
      'Tell her team so they can support her',
      'Treat it herself with extra sessions',
    ],
    right: 1,
    why: 'Persistent hopelessness is beyond performance skills. A consultant refers to a licensed professional and helps the athlete take the step.',
  },
  {
    ask: 'Which opening question is best for a first interview with an athlete?',
    replies: [
      'Do you get nervous?',
      'Why do you keep choking?',
      'Tell me about a performance when you felt at your best, and what your head was like.',
      'Are you ready to work hard?',
    ],
    right: 2,
    why: 'It is open, starts with a strength and asks for the athlete’s own words. Yes-or-no and blaming questions close the conversation.',
  },
  {
    ask: 'A rower rates “Focus” 9 for importance and 4 for herself now. With gap = 10 − rating and priority = importance × gap, what is the priority score?',
    replies: ['36', '45', '54', '5'],
    right: 2,
    why: 'Gap = 10 − 4 = 6. Priority = 9 × 6 = 54. A higher score marks a bigger need on something that matters.',
  },
  {
    ask: 'A coach asks the consultant for each player’s questionnaire scores. What is the right approach?',
    replies: [
      'Share only what each athlete agrees to, which was explained up front',
      'Share all scores; the coach is paying for the work',
      'Share scores of the weakest players only',
      'Post the scores in the locker room',
    ],
    right: 0,
    why: 'The athlete is the client. Confidentiality, with safety limits, is promised at the start and sharing needs the athlete’s consent.',
  },
  {
    ask: 'Which imagery practice best follows PETTLEP?',
    replies: [
      'Lying in bed, imagining the shot in slow motion',
      'Standing at the free throw line in uniform, holding the ball, imagining the shot at game speed',
      'Watching a video of a pro without any imagery of your own',
      'Imagining the crowd cheering without picturing the skill',
    ],
    right: 1,
    why: 'It uses the body, the real place, the right clothing and real timing, which make imagery act like a rehearsal.',
  },
  {
    ask: 'A swimmer thinks, “I always fade in the last lap.” Which rewrite best follows catch, check, change, cue?',
    replies: [
      '“I’ll never fade again”',
      '“Don’t think about fading”',
      '“Whatever happens”',
      '“Long and strong, count my strokes”',
    ],
    right: 3,
    why: 'It is short, present and about what to do. The first is not believable, the second brings up the fear, and the third gives no direction.',
  },
  {
    ask: 'An athlete breathes in for 5 seconds and out for 7 seconds, repeatedly. How many breaths a minute is that?',
    replies: ['12', '10', '6', '5'],
    right: 3,
    why: 'One breath takes 5 + 7 = 12 seconds. 60 ÷ 12 = 5 breaths a minute.',
  },
  {
    ask: 'A basketball shooter’s routine takes 4 + 3 + 2 + 3 = 12 seconds, but she has 10 seconds. What should she do?',
    replies: [
      'Trim and retime the routine so it fits comfortably with a margin',
      'Keep it and hope the referee does not notice',
      'Drop the routine and shoot with no preparation',
      'Add more steps to settle herself',
    ],
    right: 0,
    why: 'A routine must fit the clock. Shorten the steps that add the least, then time it in practice until it fits with a few seconds to spare.',
  },
  {
    ask: 'Which action is a “release” in a refocusing plan after a mistake?',
    replies: [
      'Replaying the mistake to analyze it right then',
      'Blaming the official so you feel better',
      'Wiping your hands and taking one slow breath out, then going to the cue',
      'Telling yourself you must never miss again',
    ],
    right: 2,
    why: 'A planned physical reset lets go of the last point. Analysis can wait until a break, and blame or demands keep you stuck.',
  },
  {
    ask: 'A team did a mental skills workshop in preseason and nothing after, and by midseason nobody uses it. What is the most likely reason?',
    replies: [
      'The skills are ineffective',
      'There was no practice phase, so nothing was built into training',
      'The players were not smart enough',
      'The coach attended the session',
    ],
    right: 1,
    why: 'Skills fade without repetition. Cues and resets built into drills turn a one-time workshop into a habit.',
  },
];
