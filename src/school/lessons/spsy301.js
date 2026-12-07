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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'spsy301-5',
    title: 'Assessment practice: a messy case',
    minutes: 13,
    goals: [
      'Sort what an athlete says into skills you can teach and signs that need a referral',
      'Rank a performance profile and agree on a first target with the athlete',
      'Write a short, fair summary of what you found',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the tools. Now we use them on a messy case, because real athletes never answer in neat order.',
        board: {
          title: 'Unit 2 · Lesson 5: Assessment Practice',
          lines: [
            'One messy case: Dana, a college setter',
            'Sort what you hear',
            'Rank her profile',
            'Write a fair summary',
          ],
        },
      },
      { say: 'Dana is twenty and plays volleyball. Her coach says she tightens up in close sets. In the interview she tells you four things. Sort them.' },
      {
        say: 'Here they are, in her words.',
        board: {
          title: 'Dana’s four statements',
          lines: [
            '1. “In tight sets I rush my sets to the hitters.”',
            '2. “I replay my errors for the next three rallies.”',
            '3. “I haven’t slept well in a month and feel flat.”',
            '4. “My coach yells when I make a mistake.”',
          ],
        },
      },
      { say: 'One and two are performance skills you can teach: pace under pressure and recovery after errors. That is your core work.' },
      { say: 'Three needs care. Poor sleep and feeling flat for a month can have simple or clinical causes. You don’t diagnose. You ask, and refer if it continues.' },
      { say: 'Four is context. A coach’s habits shape an athlete’s mental game. Note it and ask Dana about it, but never blame a coach from one side of the story.' },
      {
        check: {
          ask: 'Dana says she has felt flat and slept badly for a month. What is your best first move?',
          replies: [
            'Teach her a sleep imagery script and move on',
            'Tell her coach so the staff can watch her',
            'Ask what changed, say it is worth checking, and help her see a professional if it lasts',
          ],
          right: 2,
          why: 'You are not a clinician, so you do not treat or label it. You listen, you say it matters, and you help her take the step. Telling her coach breaks her trust.',
        },
      },
      {
        say: 'Before the numbers, the mistakes. These five show up in nearly every beginner’s first assessments.',
        board: {
          title: 'Common assessment mistakes',
          lines: [
            'Leading questions: “Don’t you get tense when…?”',
            'Treating one score as the truth',
            'Fixing before you understand',
            'Listening only; never watching',
            'Forgetting context: coach, team, school, sleep',
          ],
        },
      },
      { say: 'A leading question hands her your answer. “Don’t you get tense when he yells?” gets a yes. “How do you feel after a mistake?” gets the truth.' },
      {
        say: 'Now the numbers. Dana fills out a performance profile. Three of her rows are on the board.',
        board: {
          title: 'Dana’s profile (importance, rating now)',
          lines: [
            'Composure under pressure: 9, 5',
            'Tempo of her sets: 8, 4',
            'Communication with hitters: 7, 8',
            'Gap = 10 − rating',
            'Priority = importance × gap',
          ],
        },
      },
      {
        solve: {
          title: 'Rank Dana’s profile',
          prompt: 'Use gap = 10 − rating and priority = importance × gap for each of Dana’s three rows. What is the highest priority score?',
          answer: 48,
          hints: [
            'Work out all three: composure first, 9 × (10 − 5).',
            'Composure is 45, tempo is 8 × 6, and communication is 7 × 2.',
            'Tempo is 48, composure 45, communication 14.',
          ],
          solution: 'Composure: gap 5, priority 9 × 5 = 45. Tempo: gap 6, priority 8 × 6 = 48. Communication: gap 2, priority 7 × 2 = 14. The highest is tempo, 48.',
          after: 'Tempo wins by three points. That is a nudge, not a verdict. Ask Dana which she wants to start with.',
        },
      },
      {
        check: {
          ask: 'Dana’s top two priorities score 48 and 45. What is the best way to pick the first one?',
          replies: [
            'Always take the highest number',
            'Pick the one her coach mentioned',
            'Talk it over with Dana, since the scores are close and she has to buy in',
          ],
          right: 2,
          why: 'When scores are close they cannot decide. Athletes work hardest on what they chose. Rushed sets and tight composure are also linked, so either start helps.',
        },
      },
      { say: 'Tempo and composure are linked: rushing is how tight composure looks from outside. Treat scores as clues, not boxes to put her in.' },
      { say: 'Then you check what she told you against what she does. Watch two matches. Time how long after each error her play looks normal again.' },
      {
        check: {
          ask: 'Why watch matches after the interview and the profile?',
          replies: [
            'To compare what she reports with what she does',
            'To prove the interview was wrong',
            'To replace the profile with a score',
          ],
          right: 0,
          why: 'People describe their habits imperfectly. Watching shows recovery time and body language, and gives you something concrete to talk about.',
        },
      },
      {
        say: 'Last, write it up. A good summary has five parts, always in this order.',
        board: {
          title: 'A fair summary',
          lines: [
            '1. Strengths first',
            '2. What I heard, in her words',
            '3. What I saw',
            '4. The priority she chose',
            '5. The next step, and any referral',
          ],
        },
      },
      {
        explain: {
          ask: 'Why should a summary start with strengths and use the athlete’s own words?',
          look: ['trust', 'strengths', 'words', 'buy-in', 'recognize'],
          model: 'Starting with strengths builds trust and shows I saw the whole person. Her own words show I listened, and she can recognize herself in it, which makes her more likely to agree to the plan.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write Dana’s summary',
          kind: 'write',
          prompt: 'Write four to six sentences for Dana: her strength, what you heard and saw, the priority, and a fair note about her sleep. Do not diagnose.',
          starter: 'Dana is depressed and her coach is the problem.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names a strength', uses: 'strength|strong|good at', flags: 'i' },
            { name: 'Mentions her sleep', uses: 'sleep', flags: 'i' },
            { name: 'Suggests a doctor, counselor or professional', uses: 'doctor|counselor|counsellor|professional|clinician', flags: 'i' },
            { name: 'Names Dana at least twice', count: 'Dana', min: 2 },
            { name: 'Does not diagnose', lacks: 'depressed|depression|disorder|anxiety disorder', flags: 'i' },
          ],
          hints: [
            'Begin with something true and good: her communication rating is 8.',
            'Say what she told you and what you saw, then the priority she picked.',
            'Say her sleep is worth checking with a doctor or counselor, without naming a condition.',
          ],
          solution: 'Dana has a real strength in her communication with hitters. She told me she rushes sets in tight moments and replays errors for several rallies. In two matches I saw her recovery take about a minute. Dana chose tempo as the first thing to work on. She also mentioned a month of poor sleep, which is worth talking over with a doctor or campus counselor. I will check in with her about that next week.',
          review: 'A good summary leads with a strength, uses the athlete’s own words, separates what was heard from what was seen, names the priority she chose, and refers sleep concerns without diagnosing.',
          after: 'That is a summary Dana could read and say, yes, that is me. That is the test.',
        },
      },
    ],
    recap: [
      'Sort what you hear: skills you can teach, context to note, and signs that call for a referral.',
      'Avoid leading questions, single scores, quick fixes and listening without watching.',
      'Let close scores go to the athlete’s choice, and check her report against what you see.',
      'Write a summary that leads with strengths, uses her words and refers without diagnosing.',
    ],
    words: [
      { term: 'leading question', means: 'a question that suggests the answer you expect' },
      { term: 'priority score', means: 'importance times gap on a performance profile; a guide to what to work on' },
      { term: 'context', means: 'the coach, team, school and life around the athlete that shape the mental game' },
      { term: 'buy-in', means: 'the athlete’s own agreement to work on a goal' },
      { term: 'summary', means: 'a short written account of strengths, what you heard and saw, and the plan' },
    ],
    homework: {
      deed: 'Interview a friend about a best and worst performance and write it up',
      how: '1. Ask an adult friend or relative who performs under pressure (sport, music, a job skill) for 15 minutes. Say it is practice, not advice. 2. Ask five open questions, including a best and a worst performance. 3. Write a five-part summary: strengths, what you heard, what you saw or noticed, a priority they choose, a next step. 4. Show it to them and ask, “Is this you?” 5. Do not discuss health or diagnose anything. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'spsy301-6',
    title: 'Sharpening imagery, self-talk and breathing',
    minutes: 13,
    goals: [
      'Spot and fix the common faults in an imagery script',
      'Rewrite harmful thoughts into short, believable cues',
      'Plan a breathing drill by the count and add load to practice it',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you the three tools. Today we practice fixing them, because the first version an athlete makes is almost never the best one.',
        board: {
          title: 'Lesson 6: Sharpening the Three Tools',
          lines: [
            'Imagery faults and a vividness check',
            'Rewriting thoughts into cues',
            'Breathing by the count, with load',
          ],
        },
      },
      { say: 'Imagery first. Fault one: picturing only the result, the ball going in. Good imagery includes the setup, the feel and the sound, then the result.' },
      { say: 'Fault two: a script that replays the miss with no way out. If failure appears, give it a recovery. Image the miss, the reset, then the next good ball.' },
      {
        say: 'Here is a quick way to judge any script.',
        board: {
          title: 'Is the imagery working?',
          lines: [
            'Does it use sight, sound and feel, not only sight?',
            'Is the timing the same as the real skill?',
            'Is she standing, in kit, if she can be?',
            'Rate how clear it was, 1 to 5, after each session',
          ],
        },
      },
      { say: 'The vividness rating takes five seconds. If it stays at 1 or 2 for a week, slow the setup and add senses. If it climbs, the script is working.' },
      {
        check: {
          ask: 'A runner’s whole script is “I cross the line first.” What is the most useful thing to add?',
          replies: [
            'A louder crowd cheering her name',
            'A slower ending, so she can enjoy it',
            'The race itself: the start, her stride, her breathing, then the finish',
          ],
          right: 2,
          why: 'Process imagery rehearses the skill and the feel. A result alone gives nothing to practice, and the crowd is something she cannot control.',
        },
      },
      { say: 'Now self-talk. You help the athlete rewrite, but the athlete picks the words. A cue she did not choose rarely survives a bad day.' },
      {
        say: 'Study how each rewrite works.',
        board: {
          title: 'Rewrite practice: thought → cue',
          lines: [
            '“Don’t hit it long” → “Land it deep in the court”',
            '“I always choke” → “Next point, one breath”',
            '“I’m terrible at this” → “Smooth and steady”',
            'Short · present · about the next action',
          ],
        },
      },
      { say: 'Notice what is gone: “don’t,” “always” and “never.” A “don’t” makes the mind picture the thing. A cue should point at what to do.' },
      { say: 'Believable matters too. “I’m the best in the world” is a line she doesn’t believe, so her mind argues. “I’ve done this a thousand times” is true.' },
      {
        check: {
          ask: 'A kicker thinks, “Don’t shank it.” Which rewrite follows the rules of a good cue?',
          replies: [
            '“I’m the best kicker alive”',
            '“Smooth through the ball, toes down”',
            '“Don’t miss”',
          ],
          right: 1,
          why: 'It is short, present and about the action. “Don’t miss” still pictures the miss, and “best alive” is a claim he may not believe.',
        },
      },
      { say: 'Breathing needs numbers, so you can plan it. In for 4 and out for 6 is ten seconds a breath, which is six breaths a minute.' },
      {
        solve: {
          title: 'Count the drill',
          prompt: 'An athlete does the long-exhale drill, in for 4 seconds and out for 6, for five minutes with no pauses. How many full breaths is that?',
          answer: 30,
          unit: 'breaths',
          hints: [
            'One breath takes 4 + 6 seconds.',
            'Ten seconds a breath is six breaths a minute.',
            '6 × 5 minutes.',
          ],
          solution: 'One breath = 4 + 6 = 10 seconds, so 6 breaths a minute. Five minutes is 6 × 5 = 30 breaths.',
          after: 'Telling an athlete “five minutes, thirty breaths” is easier to follow than “breathe slowly for a while.”',
        },
      },
      {
        say: 'Where does it go in real play? Look at the pauses already built into the sport.',
        board: {
          title: 'Breathing in real play',
          lines: [
            'Before: five rounds in the tunnel or at the bench',
            'During: one breath out at a stoppage or the walk to the line',
            'After: a long exhale to reset the next play',
          ],
        },
      },
      { say: 'Last fault: practicing only when calm. Start there, then add load: a short jog, noise, a score. Skills learned in quiet vanish under pressure.' },
      {
        check: {
          ask: 'An athlete practices breathing only on the couch and says it fails in games. What is the best change?',
          replies: [
            'Practice after a short jog and with noise, then in the tunnel before games',
            'Drop it; it clearly does not work for her',
            'Practice only on game days',
          ],
          right: 0,
          why: 'The skill has not been tested under load. Adding effort and noise in steps makes it available when she is wound up.',
        },
      },
      {
        explain: {
          ask: 'Explain why “Smooth through the ball” makes a better cue than “Don’t shank it.”',
          look: ['action', 'picture', 'short', 'present', 'next'],
          model: 'A cue should point at what to do. “Don’t shank it” makes you picture the shank. “Smooth through the ball” is short, in the present and about the action, so attention goes where the skill is.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite three thoughts',
          kind: 'write',
          prompt: 'Rewrite these thoughts as three short cues, one on each line: “Don’t miss.” “I always choke.” “I can’t do this.” Use no “don’t,” “always” or “never.”',
          starter: 'Don’t miss.\nI always choke.\nI can’t do this.',
          tests: [
            { name: 'Three lines', count: '\\n', min: 2 },
            { name: 'No “don’t”', lacks: 'don.?t', flags: 'i' },
            { name: 'No “always” or “never”', lacks: '\\b(always|never)\\b', flags: 'i' },
            { name: 'Short: 6 to 40 words in all', words: [6, 40] },
            { name: 'Points at an action', uses: 'next|eyes|smooth|breathe|slow|deep|steady|target', flags: 'i' },
          ],
          hints: [
            'Say what to do: “Smooth through it,” “Breathe out.”',
            'Keep each line to a few words in the present.',
            'Try: “Smooth through the ball.” “Breathe out, next point.” “One step at a time.”',
          ],
          solution: 'Smooth through the ball.\nBreathe out, next point.\nOne step at a time, eyes on the target.',
          review: 'Good rewrites are short, in the present, believable and about the next action, with no “don’t,” “always” or “never.”',
          after: 'Three cues she can say in one breath each. Now she has to choose and practice them.',
        },
      },
    ],
    recap: [
      'Good imagery rehearses the process with several senses, at real speed, and gives a miss a recovery.',
      'A cue is short, present, believable and about the next action, with no “don’t,” “always” or “never.”',
      'Plan breathing by the count: in 4 and out 6 is six breaths a minute.',
      'Practice every tool under rising load so it works when the athlete is wound up.',
    ],
    words: [
      { term: 'process imagery', means: 'imagery of the steps of a skill, not only its result' },
      { term: 'vividness rating', means: 'a quick 1 to 5 score of how clear an imagery session felt' },
      { term: 'cue', means: 'a short word or phrase that points attention at the next action' },
      { term: 'long exhale', means: 'a breathing pattern with a longer breath out than in' },
      { term: 'load', means: 'effort, noise or stakes added in steps to practice a skill under pressure' },
    ],
    homework: {
      deed: 'Record a two-minute imagery script and use it on three days',
      how: '1. Pick a real skill you do under pressure (a serve, a speech opening, a free throw). 2. Write a script of about 150 words that includes the setup, the feel, the sound, the skill at real speed and a recovery from one slip. 3. Read it aloud into your phone’s voice recorder at an easy pace. 4. Stand and listen to it on three different days. 5. After each, rate how clear it was from 1 to 5 and note one change. Keep the recording and the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'spsy301-7',
    title: 'Routines that hold under pressure',
    minutes: 13,
    goals: [
      'Time a routine and judge whether it fits the clock',
      'Name the four common routine faults and fix them',
      'Build a pressure ladder to test a routine safely',
    ],
    steps: [
      {
        say: 'In Lesson 3 you built a routine. Today you stress-test it, like a bridge. An untested routine usually fails in the first big game.',
        board: {
          title: 'Lesson 7: Routines Under Pressure',
          lines: [
            'Time it',
            'Four faults',
            'The pressure ladder',
            'The routine card',
          ],
        },
      },
      { say: 'Test one: the clock. Time five repetitions. If the times jump around, it is not yet a routine. If one run is long, find the step that grew.' },
      {
        say: 'Look for these four faults first.',
        board: {
          title: 'Four routine faults',
          lines: [
            'Too long for the clock',
            'Different in games than in practice',
            'Full of result words (“make it,” “win it”)',
            'Too many steps to remember',
          ],
        },
      },
      { say: 'The second is the most common. Athletes polish a routine in practice and drop it in games, because nobody told them it is a skill too.' },
      {
        solve: {
          title: 'Time the routine',
          prompt: 'A tennis player times five of her pre-serve routines: 14, 16, 15, 19 and 16 seconds. Her league allows 25 seconds between points. How many seconds are spare on her slowest routine?',
          answer: 6,
          unit: 'seconds',
          hints: [
            'Find the slowest of the five times first.',
            'The slowest is 19 seconds.',
            '25 − 19.',
          ],
          solution: 'The slowest routine took 19 seconds. Spare = 25 − 19 = 6 seconds. The average is 80 ÷ 5 = 16, so the 19 stands out: ask what she did differently on that one.',
          after: 'A routine can fit the clock on average and still break it once. Check the slowest one, not just the average.',
        },
      },
      {
        check: {
          ask: 'A pitcher uses the same routine, except he skips it with the bases loaded. What is the real fault?',
          replies: [
            'The routine is too short',
            'It is dropped in games, when it matters most',
            'He should add more steps',
          ],
          right: 1,
          why: 'A routine that vanishes under pressure was never a habit. Practice it every rep until skipping it feels wrong, then add pressure.',
        },
      },
      { say: 'So practice it on every rep, for weeks. A routine is a habit, and habits come from repetition, not from one good explanation.' },
      { say: 'Timing alone is not enough. A routine that works in a quiet gym can vanish in a loud one, and you do not want to learn that in a final.' },
      {
        say: 'Test two is pressure, added in steps so the athlete wins each rung and builds belief.',
        board: {
          title: 'A pressure ladder',
          lines: [
            '1. Alone, no score',
            '2. Teammates watching',
            '3. Score kept, small stakes',
            '4. A real, safe consequence (a team sprint)',
            '5. A scrimmage or mock game',
          ],
        },
      },
      { say: 'Move up a rung only after the routine holds twice in a row. If it falls apart, step back one rung. That is not failure. It is how you find the limit.' },
      { say: 'Keep the consequence safe and fair. A sprint for the whole group is fine. Punishing or embarrassing one athlete for a miss is not.' },
      {
        check: {
          ask: 'A player’s routine falls apart on rung 4 of the ladder. What is the best next step?',
          replies: [
            'Skip to rung 5, since real games are harder',
            'Drop the routine; it clearly fails',
            'Go back to rung 3 until it holds twice, then try rung 4 again',
          ],
          right: 2,
          why: 'Stepping back finds the level she can hold, and then you build up from there. Skipping ahead stacks pressure on a shaky routine.',
        },
      },
      {
        say: 'Third, put the routine on a card. Few words, big print. The athlete keeps it in the bag until the steps are automatic, then drops it.',
        board: {
          title: 'A routine card',
          lines: [
            'The sport and the skill',
            'READY: one action and a breath',
            'FOCUS: one cue word',
            'GO: a clear start trigger',
            'RESET: release it and say “next”',
          ],
        },
      },
      { say: 'Teach it in three passes: say the steps aloud once, mouth them silently, then only think them. The goal is a routine that runs on its own.' },
      { say: 'Watch for superstition. A lucky sock is harmless if it does not control him. If a ritual has many steps that do nothing, trim it, or the clock will.' },
      {
        check: {
          ask: 'Which one is more of a routine than a superstition?',
          replies: [
            'Wearing the same socks, tapping the post three times and spinning twice',
            'One slow breath, the cue “smooth,” and a clear start trigger',
            'Waiting until the right feeling arrives before starting',
          ],
          right: 1,
          why: 'It is short, built from actions the athlete controls, and ends in a trigger. The first has steps that do nothing, and the third hands control to a feeling.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of a routine you could use for something you do under pressure, in four short lines.',
          example: 'Ready: feet set, one breath. Focus: “smooth.” Go: start on the exhale. Reset: wipe hands, “next.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a routine card',
          kind: 'write',
          prompt: 'Write a routine card for a skill you choose, on four lines starting READY, FOCUS, GO and RESET. Use actions and one cue, not results.',
          starter: 'Ready: win the point\nFocus:\nGo:\nReset:',
          tests: [
            { name: 'A READY line', uses: '(^|\\n)\\s*ready', flags: 'i' },
            { name: 'A FOCUS line', uses: '(^|\\n)\\s*focus', flags: 'i' },
            { name: 'A GO line', uses: '(^|\\n)\\s*go\\b', flags: 'i' },
            { name: 'A RESET line', uses: '(^|\\n)\\s*reset', flags: 'i' },
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'No result words', lacks: '\\b(win|perfect|make it|nail it|don.?t)\\b', flags: 'i' },
          ],
          hints: [
            'READY is one action and a breath.',
            'FOCUS is one cue word about technique or target.',
            'GO is the trigger to start, RESET is how you release and say “next.”',
          ],
          solution: 'READY: Bounce the ball twice and take one slow breath.\nFOCUS: Say “smooth toss” and pick the corner.\nGO: Start the toss on the exhale and swing.\nRESET: Wipe the strings, breathe out, say “next.”',
          review: 'A good card has four labeled parts, each an action or cue the athlete controls, short enough to learn, with no result words or “don’t.”',
          after: 'Print it in big letters. Practice it for two weeks and it becomes automatic.',
        },
      },
    ],
    recap: [
      'Time five repetitions and check the slowest one against the clock.',
      'The common faults are too long, dropped in games, result words and too many steps.',
      'Add pressure on a ladder, moving up only after the routine holds twice and stepping back if it breaks.',
      'Put the routine on a card in big print, and keep consequences safe and fair.',
    ],
    words: [
      { term: 'pressure ladder', means: 'a series of practice settings with rising pressure, climbed one rung at a time' },
      { term: 'trigger', means: 'the clear action or breath that starts the skill once the routine is done' },
      { term: 'routine card', means: 'a small card that lists the steps of a routine in a few words' },
      { term: 'superstition', means: 'a ritual that does nothing for the skill but can feel like it controls the result' },
    ],
    homework: {
      deed: 'Time and test your routine on ten real repetitions',
      how: '1. Choose a skill you do under pressure and write a four-part routine card. 2. Do ten repetitions of the routine and time each with your phone’s stopwatch; write the times down. 3. Find the longest and ask what made it long. 4. On a different day, repeat it in front of one person (rung 2) and with a score kept (rung 3). 5. Note what held and what broke. Keep the card and the timings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'spsy301-8',
    title: 'Teaching a group and checking it works',
    minutes: 13,
    goals: [
      'Fit a mental skills session into a short slot with most of the time spent practicing',
      'Avoid the common mistakes of teaching a group',
      'Measure change honestly and say what your numbers do and do not show',
    ],
    steps: [
      {
        say: 'In Lesson 4 you planned a team session. Today you run it harder: a short slot, a mixed group, and a way to find out whether it did anything.',
        board: {
          title: 'Lesson 8: Group Teaching, Checked',
          lines: [
            'Fit a short slot',
            'Mistakes to avoid',
            'Measure change honestly',
            'Follow up',
          ],
        },
      },
      {
        say: 'Real slots are short. A coach might give you thirty minutes before practice, so every minute needs a job.',
        board: {
          title: 'A 30-minute slot',
          lines: [
            'Opening: 3 minutes',
            'Teaching: 6 minutes',
            'Practice in pairs: ? minutes',
            'Sharing: 6 minutes',
            'Commit to a plan: 3 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'Fit the slot',
          prompt: 'A coach gives you 30 minutes. Plan: 3 minutes opening, 6 minutes teaching, some minutes practicing in pairs, 6 minutes sharing and 3 minutes to commit to a plan. How many minutes can practice have?',
          answer: 12,
          unit: 'minutes',
          hints: [
            'Add the four fixed blocks first: 3 + 6 + 6 + 3.',
            'The fixed blocks take 18 minutes.',
            '30 − 18.',
          ],
          solution: 'Fixed blocks: 3 + 6 + 6 + 3 = 18 minutes. Practice = 30 − 18 = 12 minutes. That is 40 percent of the slot spent doing, a good share.',
          after: 'Athletes change habits by doing, not by listening. Protect the practice block first and trim the talk.',
        },
      },
      { say: 'The opening matters. Say in one sentence what the session is for, and that nobody has to share anything private. That keeps the room safe.' },
      {
        say: 'Now the mistakes. These five sink group sessions again and again.',
        board: {
          title: 'Group session mistakes',
          lines: [
            'Talking for most of the slot',
            'Everyone sits; nobody practices',
            'Using one athlete as the bad example',
            'Promising wins or better scores',
            'No plan to check afterwards',
          ],
        },
      },
      { say: 'A good rule: put the doing first. Breathing, imaging and talking in pairs change habits. Lectures rarely do.' },
      { say: 'Never use one athlete as the example of a problem. Use a made-up case or yourself. Shame kills trust in a group very fast.' },
      { say: 'And never promise results. You can promise a skill and a plan. You cannot promise a win, because opponents and luck decide that.' },
      {
        check: {
          ask: 'A coach says, “Use Lena’s habit of dwelling on mistakes as the example.” What do you do?',
          replies: [
            'Use her name; it makes the point real',
            'Use a made-up athlete or yourself, and keep Lena’s story private',
            'Skip the topic entirely',
          ],
          right: 1,
          why: 'Naming one athlete shames her and warns every other athlete not to share. A made-up case teaches the same lesson safely.',
        },
      },
      {
        say: 'Now checking. Wins are a poor measure, because they depend on the other team. Measure what the skill is meant to change.',
        board: {
          title: 'Simple measures',
          lines: [
            'Self-rating, 1 to 5, before and after',
            'A count: routines used per game',
            'A coach’s note: seconds to reset after an error',
            'Ask them: what did you use, and when?',
          ],
        },
      },
      { say: 'Keep it small and honest. With ten athletes you can see a trend, but you cannot prove a cause. Say that out loud when you report.' },
      {
        solve: {
          title: 'Read the change',
          prompt: 'Five athletes rate their focus from 1 to 5 before the program: 2, 3, 3, 4, 3. After six weeks they give 3, 4, 3, 4, 4. By how much did the average rating rise?',
          answer: 0.6,
          tolerance: 0.05,
          hints: [
            'Find the before total, 2 + 3 + 3 + 4 + 3, and divide by 5.',
            'Before: 15 ÷ 5 = 3.0. After: 18 ÷ 5 = 3.6.',
            '3.6 − 3.0.',
          ],
          solution: 'Before: 2 + 3 + 3 + 4 + 3 = 15, and 15 ÷ 5 = 3.0. After: 3 + 4 + 3 + 4 + 4 = 18, and 18 ÷ 5 = 3.6. The average rose by 0.6.',
          after: 'A rise of 0.6 with five athletes is encouraging, not proof. It could be the season, the coach or chance.',
        },
      },
      { say: 'Compare like with like: the same group, the same scale and the same question both times. Otherwise the numbers mean nothing.' },
      {
        check: {
          ask: 'The group’s focus average rose from 3.0 to 3.6. What can you honestly say?',
          replies: [
            'The program caused the gain and will work for any team',
            'Ratings rose a little in this group, which fits the training but could have other causes',
            'Nothing changed, since the change is small',
          ],
          right: 1,
          why: 'Honest reporting says what the numbers show and what they cannot. A small group with no comparison group cannot prove cause.',
        },
      },
      { say: 'Ask the athletes too. What did you use, and when? What would you change? Their answers improve your next session more than any chart does.' },
      { say: 'Then follow up. A one-time workshop fades. Two minutes at the start of practice, one breath and one cue, keeps the skills alive for weeks.' },
      {
        explain: {
          ask: 'Why is “we won more games” a poor way to judge a mental skills program?',
          look: ['opponents', 'luck', 'causes', 'measure', 'skill'],
          model: 'Wins depend on opponents, luck, injuries and many other things. A better test measures what the skill should change, such as focus ratings, routines used and recovery time after errors.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an exit ticket',
          kind: 'write',
          prompt: 'Write a three-question exit ticket for athletes to fill in at the end of a session. Include one question with a 1 to 5 scale and one about what they will use next.',
          starter: 'Did you like it?',
          tests: [
            { name: 'At least three questions', count: '\\?', min: 3 },
            { name: 'One uses a 1 to 5 scale', uses: '1 to 5|1–5|1-5|scale', flags: 'i' },
            { name: 'Asks what they will use', uses: 'use|try', flags: 'i' },
            { name: 'Looks ahead to the next practice or week', uses: 'next practice|this week|tomorrow|next time|next game', flags: 'i' },
          ],
          hints: [
            'A scale question: “How focused were you, from 1 to 5?”',
            'A use question: “Which skill will you use at your next practice?”',
            'A third can ask what you should change.',
          ],
          solution: 'How focused were you at the end of practice, from 1 to 5?\nWhich skill from today will you use at your next practice?\nWhat is one thing I should change next time?',
          review: 'A good exit ticket is short, has one rating on a scale, asks what the athlete will actually use, and asks for feedback to improve the session.',
          after: 'Three quick questions give you numbers and the athletes’ own words. That is how you improve.',
        },
      },
    ],
    recap: [
      'Fit the slot by fixing the blocks first and protecting a practice block of a third of the time or more.',
      'Avoid lecturing, passive sitting, naming one athlete, promising wins and skipping any check.',
      'Measure what the skill should change with ratings, counts and observation, not wins.',
      'Report honestly: a small group can show a trend, not a cause. Follow up in two minutes a practice.',
    ],
    words: [
      { term: 'slot', means: 'the short block of time a coach gives you with the team' },
      { term: 'exit ticket', means: 'a few quick questions athletes answer at the end of a session' },
      { term: 'self-rating', means: 'a score athletes give themselves, such as focus from 1 to 5' },
      { term: 'follow-up', means: 'short, regular reminders that keep a skill alive after a workshop' },
    ],
    homework: {
      deed: 'Teach a 10-minute breathing and cue session to a willing friend',
      how: '1. Ask one adult friend or relative if you can practice teaching a calming skill for ten minutes. Say it is practice and is not treatment. 2. Plan three minutes of talk and five of doing: the long-exhale drill and one short cue they choose. 3. Run it. 4. Hand them your three-question exit ticket from today. 5. Write what you would change. Do not teach anyone with a health problem as treatment, and tell them to stop and breathe normally if they feel dizzy. Keep the plan and their answers.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'spsy301-9',
    title: 'Case: the first client meeting',
    minutes: 14,
    goals: [
      'Explain informed consent and list what a service agreement covers',
      'Keep session notes of facts that a supervisor could read',
      'Write a follow-up email that recaps the plan',
    ],
    steps: [
      {
        say: 'Unit 3 is the job: one real case a lesson, with real documents. Today, a first meeting with Priya, a college rower her coach referred.',
        board: {
          title: 'Unit 3 · Lesson 9: The First Client Meeting',
          lines: [
            'Informed consent and the agreement',
            'The meeting and the session note',
            'The follow-up email',
          ],
        },
      },
      { say: 'Priya is nineteen, so she consents for herself. For an athlete under eighteen, a parent or guardian consents too, and clubs may add rules.' },
      {
        say: 'Before any work, you agree on terms in writing. Here is what a service agreement covers.',
        board: {
          title: 'What a service agreement covers',
          lines: [
            'What you offer: mental skills, not therapy',
            'Confidentiality, and its limits',
            'What the coach hears: only what she agrees to',
            'Records: what you keep, where and for how long',
            'How either of you can end the work',
          ],
        },
      },
      { say: 'Limits usually include danger to herself or others, and legal orders. Rules differ by state and employer, so ask a supervisor.' },
      { say: 'Records are part of the agreement too. Say what you keep, where, for how long and who may see it. Never leave that vague.' },
      { say: 'Read it aloud together and let her ask questions before she signs. Consent is a conversation, not a signature on the way out the door.' },
      {
        check: {
          ask: 'Priya says, “Sure, whatever,” and signs without reading. What should you do?',
          replies: [
            'Carry on; she signed',
            'Slow down, walk through the key points and ask what is unclear',
            'Have her coach sign in her place',
          ],
          right: 1,
          why: 'Informed consent means she understands what she agreed to. A rushed signature is not that, and a coach cannot consent for an adult athlete.',
        },
      },
      { say: 'The tools are plain: a document for the agreement, a shared sheet or form for tracking, and a notebook for the meeting that you type up soon after.' },
      {
        say: 'After each meeting, write a session note. Five lines are enough.',
        board: {
          title: 'A session note',
          lines: [
            'Date and length',
            'Topic and the skill taught',
            'How she responded, in her words',
            'Her homework',
            'Next step, and any concern to follow up',
          ],
        },
      },
      { say: 'Notes are facts, not labels. Write “said she goes blank at the start,” not “is anxious.” Priya or a supervisor should be able to read it and agree.' },
      { say: 'Keep notes private and secure, such as a password-protected file. Your workplace or school may have rules for records, so ask before you start.' },
      {
        lab: {
          title: 'Priya’s first meeting',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays Priya and the papers are laid out. Run the first meeting step by step.',
          steps: [
            {
              do: 'Answer her question',
              ask: 'Priya asks, “Will you tell my coach what I say?” What do you answer?',
              replies: [
                'Yes, coaches should know everything',
                'Only what you agree to share, except for safety, and we will decide together',
                'No one will ever know anything, whatever happens',
              ],
              right: 1,
              why: 'You never promise absolute secrecy, because safety limits exist. You promise that she decides what is shared, which is true and builds trust.',
            },
            {
              do: 'Listen to her goal',
              see: 'Priya says she “goes blank” in the first ten seconds of races, especially finals. She sleeps well and says she feels fine otherwise. She wants a start routine.',
            },
            {
              do: 'Write the note',
              ask: 'Which line belongs in your session note?',
              replies: [
                'Priya is a nervous person',
                'Said she goes blank in the first ten seconds of finals; wants a start routine',
                'Probably has performance anxiety',
              ],
              right: 1,
              why: 'It records what she said, in plain facts. The other two are labels and guesses you cannot support.',
            },
            {
              do: 'Set the plan',
              ask: 'She wants weekly sessions. What goes in the plan?',
              replies: [
                'Sessions until she wins',
                'Four weekly sessions on a routine and breathing, then review her goal together',
                'No plan; see how it goes',
              ],
              right: 1,
              why: 'A short, clear block with a review gives both of you an end point and a way to judge progress. “Until she wins” promises a result you cannot control.',
            },
          ],
          record: 'In your own words: why are session notes kept to facts and her own words?',
          after: 'In twenty minutes she has a plan, a signed agreement and a note a supervisor could read. That is a real first meeting.',
        },
      },
      {
        check: {
          ask: 'Which is the worst way to handle client records?',
          replies: [
            'Writing what she said in her own words',
            'Storing them securely and asking your employer about its rules',
            'Leaving the notes in a drive the whole team can open',
          ],
          right: 2,
          why: 'A shared team drive exposes private words to people she never chose. Records stay secure and shared only as the agreement says.',
        },
      },
      {
        say: 'Last, the follow-up email. Send it within a day, so the plan lives on paper and not only in memory.',
        board: {
          title: 'The follow-up email',
          lines: [
            'Thanks, and one strength you noticed',
            'What you agreed: skills and number of sessions',
            'Her homework, with a date',
            'How to reach you; confidentiality in one line',
          ],
        },
      },
      { say: 'One more point about scope. If Priya had said something beyond performance, you would slow down and refer her. Lesson 12 comes back to that.' },
      {
        explain: {
          ask: 'Why is a follow-up email useful to both you and the athlete?',
          look: ['plan', 'writing', 'memory', 'clear', 'homework'],
          model: 'It puts the plan in writing, so neither of us relies on memory. She sees her homework and the dates, and I have a record of what we agreed.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the follow-up email',
          kind: 'write',
          prompt: 'Write a short email to Priya after the first meeting. Include a strength, what you agreed, her homework with a day, and a line about confidentiality. Promise no results.',
          starter: 'Hi, see you next week. You will win for sure.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Addresses Priya', uses: 'Priya' },
            { name: 'Names the sessions', uses: 'session', flags: 'i' },
            { name: 'Gives homework', uses: 'homework|practice', flags: 'i' },
            { name: 'Mentions confidentiality', uses: 'confiden|private|privacy', flags: 'i' },
            { name: 'Promises no results', lacks: 'guarantee|promise|for sure|you will win|definitely', flags: 'i' },
          ],
          hints: [
            'Open with thanks and one strength, such as how clearly she described her start.',
            'List the plan: four weekly sessions on a start routine and breathing, and her homework by Thursday.',
            'Close with how to reach you and a line that what she shares stays private except what she agrees to share.',
          ],
          solution: 'Hi Priya, thank you for meeting with me today. You described your start so clearly, and that will make our work easier. We agreed on four weekly sessions to build a start routine and a breathing skill. For homework, please write your routine on a card and practice it five times before Thursday. What you tell me stays private, except what you decide to share and the safety limits we read together. You can reach me by email any time before our next session. I look forward to working with you.',
          review: 'A good follow-up thanks the athlete, names a strength, recaps the plan and homework with a date, restates confidentiality and promises no results.',
          after: 'That email would reassure any athlete and would stand up if a supervisor ever read it.',
        },
      },
    ],
    recap: [
      'Informed consent is a conversation: terms in writing, read together, with confidentiality and its limits.',
      'Session notes record facts and her own words, kept secure and shared only as agreed.',
      'Never promise absolute secrecy or results; promise that she decides what is shared.',
      'Send a follow-up email within a day that recaps the plan, homework and how to reach you.',
    ],
    words: [
      { term: 'informed consent', means: 'an agreement made after the person understands what the work is and what the limits are' },
      { term: 'service agreement', means: 'a written statement of what you offer, confidentiality, records and how to end' },
      { term: 'session note', means: 'a short factual record of a meeting: topic, response, homework, next step' },
      { term: 'scope', means: 'the work you are trained and allowed to do' },
      { term: 'follow-up email', means: 'a short message after a meeting that recaps the plan' },
    ],
    homework: {
      deed: 'Draft a one-page service agreement and a session-note template',
      how: '1. Write a plain-language agreement on one page: what you would offer, the limits of confidentiality, what a coach hears only with permission, how records are kept and how to end the work. 2. Make a five-line session-note template. 3. Fill the template in for a practice talk with a friend about something they do under pressure. 4. Ask a teacher or coach to read the agreement and tell you what is unclear. This is practice only: real work needs your employer’s or supervisor’s forms.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'spsy301-10',
    title: 'Case: working with a coach',
    minutes: 13,
    goals: [
      'Plan a coach meeting that protects the athlete’s trust',
      'Decide what you can share, what to ask first and what stays private',
      'Write a short, useful report to a coach',
    ],
    steps: [
      {
        say: 'A coach is your partner in the work, not your client. Today’s case: Coach Reyes emails you about Sam, the goalkeeper from Lesson 1.',
        board: {
          title: 'Lesson 10: Working With a Coach',
          lines: [
            'Two requests in one email',
            'What you can share',
            'Words that help athletes',
            'A short report',
          ],
        },
      },
      { say: 'The email says, “Sam lets in soft goals when it counts. Can you fix his head and tell me what he says?”' },
      { say: 'Notice two requests. You can help with the first by teaching skills. The second, telling the coach what he says, is Sam’s decision, not the coach’s.' },
      { say: 'So you meet Sam first, without the coach. Ask what he is willing to share with Coach Reyes, and write his answer down.' },
      {
        say: 'Think of sharing in three levels.',
        board: {
          title: 'Three levels of sharing',
          lines: [
            'Share: what Sam agreed to, in his words',
            'Ask first: anything about his life outside the game',
            'Never: his private words, notes and questionnaire scores',
            'Safety is the exception: you may need to act',
          ],
        },
      },
      { say: 'If Sam were ever in danger, you would tell him first, and then involve the right people. That is why your agreement says so in writing.' },
      { say: 'With the coach, you can also teach the staff how their words land on athletes. That is often where the biggest change comes from.' },
      {
        say: 'Here is advice that helps, whatever the sport.',
        board: {
          title: 'Words that help athletes',
          lines: [
            'Name the next action: “Reset, then eyes on the ball”',
            'Praise effort and process, not only results',
            'Correct once, calmly, then move on',
            'Avoid “Don’t choke,” sarcasm and shaming in public',
          ],
        },
      },
      { say: 'Coaches mean well. Frame it as help, not blame: a coach’s last words often ride along into the athlete’s next play, so make them useful.' },
      {
        check: {
          ask: 'Coach Reyes asks for Sam’s questionnaire scores. Sam has not agreed to share them. What do you say?',
          replies: [
            'Here they are; he is on your team',
            'I will share the scores but ask you to keep them quiet',
            'I share only what Sam agrees to; let us ask him, and talk about what the team can do',
          ],
          right: 2,
          why: 'The athlete decides. You keep the door open by offering what the coach can do right now, which is usually the more useful part anyway.',
        },
      },
      { say: 'Keep the meeting short with an agenda: what you are doing, what Sam agreed to share, two things the coach can do, and a date to check in.' },
      {
        lab: {
          title: 'Meeting Coach Reyes',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper plays Coach Reyes. Sam has agreed to share two things. Run the meeting.',
          steps: [
            {
              do: 'Hear his opening',
              ask: 'The coach says, “Just tell me why he chokes.” What is the best reply?',
              replies: [
                'He is anxious and probably needs a break',
                'I will not discuss Sam at all',
                'I can’t share what Sam says, but I can tell you what we practice and how you can help',
              ],
              right: 2,
              why: 'It respects Sam, avoids labels and moves the talk to something the coach can use. Refusing outright closes the door.',
            },
            {
              do: 'Share what Sam agreed to',
              see: 'You share the two things Sam agreed to: he wants a way to reset after an error, and he wants to hear what to do next, not what went wrong. The coach admits he has been shouting “Focus!” after goals.',
            },
            {
              do: 'Give one practical suggestion',
              ask: 'What is the best suggestion for Coach Reyes?',
              replies: [
                'Stop speaking to Sam after errors',
                'Give one calm cue, “Reset, next ball,” then move on',
                'Make the drills tougher',
              ],
              right: 1,
              why: 'A short cue about the next action matches what Sam asked for. Silence after errors can feel like punishment, and tougher drills do not teach a reset.',
            },
            {
              do: 'Close the meeting',
              ask: 'How do you end the meeting?',
              replies: [
                'Promise that Sam will stop letting in soft goals',
                'Agree on a check-in date and what each of you will do before it',
                'Ask the coach to report on Sam’s mood each week',
              ],
              right: 1,
              why: 'Clear next steps and a date keep it practical. Promising results is dishonest, and asking the coach to watch Sam’s mood makes Sam a subject of surveillance.',
            },
          ],
          record: 'In your own words: why did you teach the coach something instead of reporting on Sam?',
          after: 'The coach leaves with one thing to do tomorrow, and Sam’s trust is intact. That is the aim of the meeting.',
        },
      },
      {
        check: {
          ask: 'Which belongs in a short report to a coach?',
          replies: [
            'The athlete’s scores and a label for his problem',
            'A prediction of how many games he will win',
            'What the athlete agreed to share, what you are teaching and what the coach can do',
          ],
          right: 2,
          why: 'A good report is useful and respects the athlete. Scores and labels are private, and a win forecast promises what no one can control.',
        },
      },
      {
        say: 'Keep the report short. Coaches read on the bus. One page or a short email is plenty.',
        board: {
          title: 'A short report to a coach',
          lines: [
            'Purpose, in one line',
            'What Sam agreed to share',
            'What we are practicing',
            'Two things you can do this week',
            'Next check-in date',
          ],
        },
      },
      { say: 'The report is not your notes. Your notes stay private. The report is a separate page written for the coach, and only with the athlete’s okay.' },
      {
        explain: {
          ask: 'Why should the athlete decide what the coach hears?',
          look: ['trust', 'consent', 'private', 'client', 'honest'],
          model: 'The athlete is my client, and he will only be honest with me if he knows his words stay with him. If I shared without asking, he would stop telling me the truth and the work would stop.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the report to Coach Reyes',
          kind: 'write',
          prompt: 'Write a short email to Coach Reyes. Say what Sam agreed to share, what you are practicing and one thing the coach can do, and set a check-in. Do not label Sam or share scores.',
          starter: 'Sam is anxious and chokes. His scores are low.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Names Sam', uses: 'Sam' },
            { name: 'Says what he agreed to share', uses: 'agreed', flags: 'i' },
            { name: 'Gives a cue for the coach', uses: 'reset', flags: 'i' },
            { name: 'Sets a check-in', uses: 'check.?in|next week|Friday|meet again', flags: 'i' },
            { name: 'No labels, scores or choking', lacks: 'anxious|anxiety|diagnos|score|choke|choking', flags: 'i' },
          ],
          hints: [
            'Start with the purpose, and say Sam agreed to share two things.',
            'Say the two things: a reset after errors, and hearing what to do next.',
            'Give the coach one cue to use and a day to check in.',
          ],
          solution: 'Dear Coach Reyes, thank you for meeting with me. Sam has agreed that I can share two things with you. He wants a way to reset after an error, and he would like to hear what to do next rather than what went wrong. We are practicing a reset routine and a breathing cue. This week, please try one calm cue after an error, such as “Reset, next ball,” and then move on. I will keep the rest of our work private, as Sam and I agreed. Let’s check in again next Friday.',
          review: 'A good report states what the athlete agreed to share, what is being practiced, a concrete suggestion for the coach and a check-in, without labels, scores or private details.',
          after: 'That email gives the coach something to do and tells him nothing Sam did not choose to share.',
        },
      },
    ],
    recap: [
      'The coach is a partner, not the client; the athlete decides what the coach hears.',
      'Share only what he agreed to, ask before anything personal, and keep notes and scores private, with safety as the exception.',
      'Teach the staff words that help: name the next action, praise process, correct once, avoid shaming.',
      'Write a short report: purpose, what he agreed to share, what you practice, what the coach can do, a check-in date.',
    ],
    words: [
      { term: 'partner', means: 'someone you work with toward the athlete’s goal without being your client' },
      { term: 'agenda', means: 'a short list of what a meeting will cover' },
      { term: 'check-in', means: 'a planned follow-up to see how the plan is going' },
      { term: 'report', means: 'a short page written for the coach, separate from your private notes' },
    ],
    homework: {
      deed: 'Write a one-page coach report for a made-up athlete and test it',
      how: '1. Invent a case: an athlete, a coach and two things the athlete agreed to share. 2. Write a one-page report using the five parts from today: purpose, what was shared, what you are practicing, two things the coach can do, next check-in. 3. Check it for labels, scores and private details, and remove them. 4. Ask a real coach, teacher or captain to read it and say what was clear and what was not. 5. Revise once. Keep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'spsy301-11',
    title: 'Case: a team workshop for a school team',
    minutes: 14,
    goals: [
      'List the approvals and protections needed to work with young athletes',
      'Plan a 45-minute workshop and a one-page handout',
      'Respond calmly when a player says something worrying',
    ],
    steps: [
      {
        say: 'Case: the athletic director at Hillcrest High asks for a 45-minute workshop for the girls’ soccer team before the season. Eighteen players.',
        board: {
          title: 'Lesson 11: A Team Workshop',
          lines: [
            'Approvals and protections',
            'Plan and handout',
            'Running the room',
            'If something worrying comes up',
          ],
        },
      },
      { say: 'First, approvals. With players under eighteen you need the school’s okay, the coach’s support and parents informed. Check school and state rules.' },
      {
        say: 'There are standard protections when you work with young athletes.',
        board: {
          title: 'Working with young athletes',
          lines: [
            'Another adult always in the room or in sight',
            'No private one-to-one meetings out of view',
            'Parents informed, with a way to opt out',
            'Background check and training as the school asks',
            'Photos or recordings only with permission',
          ],
        },
      },
      { say: 'This is not extra paperwork. It protects players and you. Many U.S. groups require abuse-prevention training such as SafeSport, so ask the school.' },
      {
        check: {
          ask: 'A fifteen-year-old player asks to talk privately after practice. What is the better choice?',
          replies: [
            'Talk in a quiet spot out of view; she asked for privacy',
            'Talk where others can see, or with another adult near, as school policy says',
            'Tell her to text you later at your own number',
          ],
          right: 1,
          why: 'You can give her privacy of words without privacy of place. A visible setting protects her and you, and private texting breaks most school policies.',
        },
      },
      { say: 'Now planning. Eighteen players make six groups of three. Pick tools that fit any room: a whiteboard, index cards and a stopwatch.' },
      {
        solve: {
          title: 'Plan the 45 minutes',
          prompt: 'A 45-minute workshop: 5 minutes opening, 10 minutes teaching, some minutes practicing in groups, 8 minutes sharing and 7 minutes to write a plan. How many minutes can group practice have?',
          answer: 15,
          unit: 'minutes',
          hints: [
            'Add the four fixed blocks: 5 + 10 + 8 + 7.',
            'The fixed blocks total 30 minutes.',
            '45 − 30.',
          ],
          solution: 'Fixed blocks: 5 + 10 + 8 + 7 = 30 minutes. Practice = 45 − 30 = 15 minutes. That is a third of the workshop.',
          after: 'Fifteen minutes of doing gives each player real reps of the skill. Protect it when time runs short.',
        },
      },
      {
        say: 'The handout is one page the team can keep.',
        board: {
          title: 'The handout',
          lines: [
            'One page, big type',
            'A routine card each player fills in',
            'Three cue words to choose from',
            'The breathing drill in a box',
            'Contact through the coach or school',
          ],
        },
      },
      { say: 'Contact with minors goes through the coach or the school, not private texts. Put the school’s address on the handout, not your personal phone number.' },
      { say: 'On the day, arrive early and set the room. Start on time and finish on time. A coach who gave you forty-five minutes will remember if you take sixty.' },
      {
        say: 'Then read the room and adjust.',
        board: {
          title: 'Reading the room',
          lines: [
            'Quiet group? Use pairs, not volunteers',
            'One voice dominates? Ask for another',
            'Phones out? Move to a doing task',
            'Someone upset? Ease off; tell the school’s adult after',
          ],
        },
      },
      { say: 'If a player says something worrying, do not promise secrecy. Listen, thank her and follow the school’s plan, which usually means a counselor.' },
      {
        check: {
          ask: 'After the workshop a player says quietly that she doesn’t want to be alive. What do you do?',
          replies: [
            'Promise to keep it secret and talk again later',
            'Tell her it will pass and go home',
            'Stay with her, take it seriously, and get the school counselor or another adult now',
          ],
          right: 2,
          why: 'This is a safety matter. You do not promise secrecy or leave her. In the U.S., call 911 if she is in danger now, or 988, and bring in the school’s counselor.',
        },
      },
      { say: 'Keep your language strengths-based with the group. Never say they are weak or broken. Say these are skills, and skills can be trained.' },
      { say: 'Afterwards send the coach a one-page recap of what was taught, with the cue words. When the staff use the same words at practice, the skills stick.' },
      {
        note: {
          prompt: 'List five things you would confirm before running a workshop with a school team.',
          example: 'School okay, coach there, parents told, another adult in the room, training or background check done.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the opening for the team',
          kind: 'write',
          prompt: 'Write the 5-minute opening you would say to the players: who you are, what today is for, that no one has to share anything private, and what you will do.',
          starter: 'Today we will fix your weak minds.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Says who you are', uses: 'my name|I am|I’m|I\'m', flags: 'i' },
            { name: 'Says what today is for', uses: 'today', flags: 'i' },
            { name: 'Says no one has to share privately', uses: 'no one|nobody', flags: 'i' },
            { name: 'Says what you will do together', uses: 'practice|try|breath', flags: 'i' },
            { name: 'No “fix” or put-downs', lacks: 'fix|broken|weak|choke|loser', flags: 'i' },
          ],
          hints: [
            'Start with your name and what you do.',
            'Say that today is about skills that help in games, and that no one has to share anything private.',
            'Tell them what you will do: a breathing drill, a cue and a routine card.',
          ],
          solution: 'Hi everyone, my name is Coach Lee, and I teach mental skills for sport. Today is about tools that help you stay steady in games. No one has to share anything private, and you can always pass. We will try a breathing drill, pick a cue word and build a routine card. You will practice in small groups for most of the time. By the end, you will have something to use at your next practice. Let’s get started.',
          review: 'A good opening is warm, short and clear about the purpose, tells players they can pass and share nothing private, and says what they will do. It never treats them as broken.',
          after: 'That opening tells eighteen teenagers they are safe, they will be busy, and they will leave with something to use.',
        },
      },
    ],
    recap: [
      'With young athletes, get the school’s okay, inform parents and follow the protections: another adult in sight, no private meetings out of view.',
      'Plan the clock first and protect a practice block; hand out one page with a routine card and cues.',
      'Contact goes through the coach or school, never private texts.',
      'If a player says something worrying, do not promise secrecy: stay, take it seriously and bring in the responsible adult.',
    ],
    words: [
      { term: 'approval', means: 'the permission needed from a school, coach or parents before you work with young athletes' },
      { term: 'opt out', means: 'the choice for a player or parent to decline taking part' },
      { term: 'SafeSport', means: 'a U.S. program and policies for preventing abuse in sport, with training for adults' },
      { term: 'handout', means: 'a one-page sheet the group keeps after a session' },
      { term: 'recap', means: 'a short summary sent to the coach of what was taught' },
    ],
    homework: {
      deed: 'Plan a 45-minute workshop and its one-page handout',
      how: '1. Pick a team, club or class in your life as your pretend audience. 2. Write a timed plan that totals 45 minutes with at least a third spent practicing. 3. Make a one-page handout with a routine card, three cue words and the breathing drill. 4. List the approvals you would need if the group were under eighteen. 5. Show it to a coach or teacher and ask what to cut. Do not run it with minors without the school’s approval and another adult present.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'spsy301-12',
    title: 'Competition day, scope and handing off',
    minutes: 14,
    goals: [
      'Build a competition-day timeline backward from the start time',
      'Stay inside your scope and know when to refer',
      'Write a referral message with the athlete’s permission',
    ],
    steps: [
      {
        say: 'Last case: Priya’s regional final. Her race is Saturday at 11:30, and her coach asks you to help with the morning. Plan backward from the start.',
        board: {
          title: 'Lesson 12: Competition Day and Handing Off',
          lines: [
            'Plan the day backward',
            'Your role on the day',
            'Scope and when to refer',
            'The warm handoff',
          ],
        },
      },
      {
        say: 'Start from the race and work back. Her warm-up ends twenty-five minutes before the start and lasts forty minutes.',
        board: {
          title: 'Plan backward from the race',
          lines: [
            'Race starts: 11:30',
            'Warm-up ends 25 minutes before the race',
            'Warm-up lasts 40 minutes',
            'Last 25 minutes: quiet, routine card, breathing',
          ],
        },
      },
      {
        solve: {
          title: 'Find the warm-up start',
          prompt: 'The race starts at 11:30. Her warm-up lasts 40 minutes and ends 25 minutes before the race. How many minutes before the race does her warm-up start?',
          answer: 65,
          unit: 'minutes',
          hints: [
            'The warm-up ends 25 minutes before the race.',
            'It started 40 minutes before it ended.',
            '25 + 40.',
          ],
          solution: 'The warm-up ends 25 minutes before the race and lasts 40 minutes, so it starts 25 + 40 = 65 minutes before. For an 11:30 race that is 10:25.',
          after: 'Write it as clock times on a card: 10:25 warm-up, 11:05 quiet routine, 11:30 race. She can read that at a glance.',
        },
      },
      { say: 'Times she can read at a glance beat advice she has to remember. One small card is enough.' },
      { say: 'Remember what Priya practiced: a start routine and a breathing skill. The morning is built from those two pieces and nothing else.' },
      { say: 'Your role on race day is small and quiet. You don’t coach technique, change her plan or add new skills. Race day is for what she has practiced.' },
      {
        say: 'A few rules keep the day calm.',
        board: {
          title: 'Race-day rules',
          lines: [
            'Nothing new on race day',
            'Keep the routine she already knows',
            'Be brief and calm; leave her room',
            'Follow the event’s rules on who may be where',
          ],
        },
      },
      {
        check: {
          ask: 'On race morning Priya wants to try a new breathing pattern she saw online. What do you say?',
          replies: [
            'Sure, try it before the race',
            'Let’s stay with what you have practiced and test the new idea after the season',
            'Try it twice, then decide',
          ],
          right: 1,
          why: 'An untested skill on race day adds risk. Keep what she knows, and test new ideas when nothing is at stake.',
        },
      },
      { say: 'After the race, win or lose, begin with her. “What was that like?” comes before any analysis. A good debrief has a strength, a lesson and a next step.' },
      { say: 'Now scope. You teach performance skills. You don’t diagnose, treat, or advise on medicine, weight or injuries. When it is beyond you, refer.' },
      {
        say: 'Here are the signs that mean it is time to refer.',
        board: {
          title: 'When to refer',
          lines: [
            'Signs of a mental health problem',
            'Eating or weight concerns',
            'Pain, injury or concussion symptoms',
            'Substance use',
            'Talk of self-harm: act at once',
          ],
        },
      },
      { say: 'In the U.S., call 911 for immediate danger. The 988 Suicide & Crisis Lifeline answers calls and texts at 988. SPSY 302 covers helping in depth.' },
      { say: 'A referral is a warm handoff. Say why you are worried, offer options like the team physician or a counseling center, and offer to help her call.' },
      {
        check: {
          ask: 'The Monday after, Priya says she has been skipping meals before weigh-ins. What is the best response?',
          replies: [
            'Write her a meal plan to follow',
            'Say you are concerned, that she needs a qualified professional, and offer to help her call',
            'Ignore it; weight is the coach’s business',
          ],
          right: 1,
          why: 'Eating concerns are outside your scope and can be serious. You show care, name the right kind of help and support her to take the step, with her permission.',
        },
      },
      { say: 'Last, records. Note what you saw, that you referred and why. A school or supervisor may ask, and a clear note protects everyone.' },
      {
        explain: {
          ask: 'Why is a referral a warm handoff and not just a phone number?',
          look: ['concern', 'permission', 'help', 'options', 'follow'],
          model: 'A phone number alone can feel like being brushed off. A warm handoff says I am worried, offers real options, asks her permission and helps her take the first step, so she is more likely to go.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the referral message',
          kind: 'write',
          prompt: 'With Priya’s permission, write a short message to the team physician asking for an appointment for her. State your concern in plain facts and do not diagnose.',
          starter: 'Priya has an eating disorder. Treat her.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names Priya', uses: 'Priya' },
            { name: 'Says she gave permission', uses: 'permission|consent|agreed', flags: 'i' },
            { name: 'States a concern', uses: 'concern', flags: 'i' },
            { name: 'Asks for contact or an appointment', uses: 'appointment|contact|reach|call', flags: 'i' },
            { name: 'Does not diagnose', lacks: 'disorder|diagnos|anorexi|bulimi|depress', flags: 'i' },
          ],
          hints: [
            'Say that Priya gave permission for you to write.',
            'State the facts: she told you she has been skipping meals before weigh-ins.',
            'Ask for an appointment and say how to reach you.',
          ],
          solution: 'Dear Dr. Nguyen, I am a mental performance consultant working with Priya on her race routines. She has given me permission to write to you. She told me she has been skipping meals before weigh-ins, and I am concerned. This is outside my work, so I am asking if she can have an appointment with you soon. She would like to be contacted at her school email. You can reach me by email if you need more detail about what I am able to share.',
          review: 'A good referral message says the athlete agreed, states the facts and the concern in plain words, asks for a specific next step and does not diagnose or overshare.',
          after: 'That message hands Priya to the right person, with her permission and without a label.',
        },
      },
    ],
    recap: [
      'Plan competition day backward from the start and write clock times on a small card.',
      'Race day is for what is already practiced: nothing new, short and calm, brief debrief that begins with her.',
      'Stay in your scope: you teach skills; refer eating, health, injury, substance and self-harm concerns.',
      'A referral is a warm handoff with her permission; in the U.S. call 911 for immediate danger or 988 for crisis support.',
    ],
    words: [
      { term: 'timeline', means: 'the clock times of a day, planned backward from the start of the event' },
      { term: 'debrief', means: 'the talk after an event: a strength, a lesson and a next step' },
      { term: 'scope of practice', means: 'what you are trained and allowed to do, and what you must refer on' },
      { term: 'warm handoff', means: 'a referral in which you explain, offer options and help the person take the step' },
      { term: '988', means: 'the U.S. Suicide & Crisis Lifeline, reached by call or text at 988' },
    ],
    homework: {
      deed: 'Make a race-day card and a one-page list of local support',
      how: '1. Pick a real event in your life (a match, exam, recital or interview) and build its timeline backward from the start, with clock times for arrival, warm-up, quiet time and the start. Put it on one small card. 2. Find three support options near you, such as a campus counseling center, a health center and a doctor, and write their hours and phone numbers. 3. Add 911 and 988 at the bottom. 4. Keep both on one page. This is for your own use, and you refer people on without judging them.',
      link: 'https://988lifeline.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'spsy301-13',
    title: 'Project: plan your mental skills program',
    minutes: 14,
    goals: [
      'Describe one performance and one measurable target in a clear sentence',
      'Set a baseline with a profile and a thirty-second daily log',
      'Choose two skills and schedule four weeks',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. For four lessons you are your own first client, and what you make is yours to keep.',
        board: {
          title: 'Unit 4 · Lesson 13: Plan the Project',
          lines: [
            'The project: a four-week mental skills plan',
            'One performance, one clear sentence',
            'A baseline before you start',
            'Two skills and a schedule',
          ],
        },
      },
      { say: 'Pick a performance with a date: a match, an exam, a recital, a presentation or an interview. A real date gives practice a reason.' },
      {
        say: 'Then write one clear sentence. Here is a model.',
        board: {
          title: 'The project sentence',
          lines: [
            'Who and what: me, the biology final on Dec 12',
            'Problem: my mind races when I open the exam',
            'Skills: long-exhale breathing, a start routine',
            'Measure: daily focus and calm, 1 to 5',
            'Target: start question one within two minutes',
          ],
        },
      },
      { say: 'It must be specific enough to check later. “Be less nervous” cannot be checked. “Start question one within two minutes” can.' },
      {
        check: {
          ask: 'Which is the better measure for a project on exam nerves?',
          replies: [
            'Feel better about exams',
            'Start question one within two minutes and rate calm 1 to 5 each day',
            'Never feel nervous again',
          ],
          right: 1,
          why: 'It is specific, it can be counted, and it is under your control. The others cannot be checked, and “never nervous” sets you up to feel you failed.',
        },
      },
      { say: 'Baseline first. Before you try any skill, spend a week just noticing. You cannot see change without a starting point.' },
      {
        say: 'Your baseline kit is small.',
        board: {
          title: 'The baseline kit',
          lines: [
            'A performance profile: eight qualities, importance and rating',
            'A daily log: focus and calm, 1 to 5',
            'One line a day: what happened',
            'Same time every day, on paper or a phone note',
          ],
        },
      },
      { say: 'The log takes thirty seconds. Rate focus and calm, 1 to 5, and write one line. Doing it at the same time each day makes the numbers comparable.' },
      {
        solve: {
          title: 'Find your baseline average',
          prompt: 'Your calm ratings for seven baseline days are 2, 3, 2, 3, 4, 2 and 3. What is the average? Round to one decimal.',
          answer: 2.7,
          tolerance: 0.05,
          hints: [
            'Add the seven ratings first.',
            'The total is 19.',
            '19 ÷ 7.',
          ],
          solution: 'Total = 2 + 3 + 2 + 3 + 4 + 2 + 3 = 19. Average = 19 ÷ 7 = 2.71, which rounds to 2.7.',
          after: 'Keep that number. In Lesson 15 you will compare it with your later weeks.',
        },
      },
      { say: 'Now pick two skills, not six. Beginners try everything and keep nothing. Choose from the toolkit: breathing, a routine, a cue, imagery.' },
      { say: 'Match skill to problem. A racing body at the start suggests breathing. A wandering mind suggests a cue. Freezing at step one suggests a routine.' },
      {
        check: {
          ask: 'Your problem is a mind that wanders in the middle of a long exam. Which skill fits first?',
          replies: [
            'Imagery of the celebration afterward',
            'A longer warm-up the night before',
            'A cue word you use at set points to bring attention back',
          ],
          right: 2,
          why: 'A cue is a short handle that returns attention to the task, and you can plan when to use it. The others do not address a mind that drifts midway.',
        },
      },
      {
        say: 'Lay out four weeks so it is easy to follow.',
        board: {
          title: 'Four-week schedule',
          lines: [
            'Week 1: baseline log only; learn the skills',
            'Week 2: ten minutes of practice daily',
            'Week 3: use them in real situations; review',
            'Week 4: refine; the real performance; write it up',
          ],
        },
      },
      { say: 'Put practice in your calendar like a class, ten minutes at a fixed time. If it is not scheduled, it will not happen, however motivated you feel today.' },
      { say: 'Tell one person your date and plan. A friend or coach who knows can notice what you cannot, and makes you more likely to keep going.' },
      { say: 'Keep it in scope. This is a performance project. For weeks of low mood or panic, see a doctor or counselor. That is not failure.' },
      {
        explain: {
          ask: 'Explain why you need a baseline before you start practicing the skills.',
          look: ['starting point', 'compare', 'change', 'numbers', 'before'],
          model: 'A baseline gives me a starting point. Without it I could not tell whether my ratings changed, because I would have nothing to compare my later weeks with.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project sentence',
          kind: 'write',
          prompt: 'Write your project in three to six sentences: your performance and date, your problem, your two skills, how you will measure it and your target.',
          starter: 'I want to be less nervous and never feel scared.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a performance with a date', uses: 'on|by|before|until|this (week|month|spring|fall)', flags: 'i' },
            { name: 'Names two skills', uses: 'breath|routine|cue|imagery', flags: 'i' },
            { name: 'Has a measure', uses: '1 to 5|1–5|rate|rating|within|minutes|times', flags: 'i' },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'No vague or perfect goals', lacks: 'less nervous|never feel|stop being|perfect|always', flags: 'i' },
          ],
          hints: [
            'Start with the performance and its date.',
            'Name the problem, then two skills that fit it.',
            'End with a measure you can count and a target.',
          ],
          solution: 'I am preparing for my biology final on December 12. My problem is that my mind races when I open the first question. My two skills are long-exhale breathing and a start routine with the cue “read slowly.” Each day I will rate my focus and calm from 1 to 5 and write one line about what happened. My target is to start question one within two minutes of opening the exam.',
          review: 'A good project sentence names one performance and its date, a specific problem, two skills that match it, a daily measure and a target that can be checked.',
          after: 'Read it aloud tomorrow. If you can tell in four weeks whether it worked, it is written well.',
        },
      },
    ],
    recap: [
      'Choose one performance with a real date and write a specific sentence you can check later.',
      'Record a week of baseline ratings and a performance profile before any skill is practiced.',
      'Pick two skills that match the problem, and schedule ten minutes a day like a class.',
      'Tell one person, and keep the project in scope: see a professional about anything heavier.',
    ],
    words: [
      { term: 'baseline', means: 'your starting measurements before you try a skill, used to compare later' },
      { term: 'daily log', means: 'a thirty-second record of ratings and one line about the day' },
      { term: 'target', means: 'a specific result you can count, such as starting within two minutes' },
      { term: 'schedule', means: 'the days and times set aside for practice' },
    ],
    homework: {
      deed: 'Write your project plan, your baseline profile and a log sheet',
      how: '1. Choose a real performance with a date about four weeks away (five or six at most, so the baseline week fits) and write the project sentence. 2. Make a performance profile with eight qualities: importance and rating from 1 to 10, then gap and priority. 3. Make a log sheet on paper or in a phone note with date, calm 1 to 5, focus 1 to 5 and one line. 4. Choose two skills and put the first ten daily sessions in your calendar. 5. Tell one person. Start the baseline log tomorrow.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'spsy301-14',
    title: 'Project: do the work and keep the log',
    minutes: 13,
    goals: [
      'Run a ten-minute practice session and log it',
      'Fix the usual reasons practice stops',
      'Plan one real-life use with an if-then plan',
    ],
    steps: [
      {
        say: 'You have a plan and a baseline. Now you do the work. The skills only help if they are practiced, and practice is the project.',
        board: {
          title: 'Lesson 14: Do the Work',
          lines: [
            'A ten-minute daily session',
            'Why practice stops, and fixes',
            'One real-life use a week',
            'Keep the log honest',
          ],
        },
      },
      {
        say: 'Here is a simple session that fits in ten minutes.',
        board: {
          title: 'A ten-minute session',
          lines: [
            'Minute 1: rate calm and focus, 1 to 5',
            'Minutes 2–4: long-exhale breathing, about 18 breaths',
            'Minutes 5–8: routine or cue, five clean reps',
            'Minutes 9–10: rate again, one line in the log',
          ],
        },
      },
      { say: 'Use the same time and place daily, right after something you already do, like brushing your teeth. Tying a new habit to an old one works well.' },
      {
        solve: {
          title: 'Count your practice',
          prompt: 'You plan ten minutes a day for 14 days, but you miss 3 days. How many minutes did you practice?',
          answer: 110,
          unit: 'minutes',
          hints: [
            'How many days did you practice?',
            '14 − 3 = 11 days.',
            '11 × 10.',
          ],
          solution: 'Days practiced = 14 − 3 = 11. Minutes = 11 × 10 = 110. That is 110 of 140 planned minutes, about 79 percent, which is a good start.',
          after: 'A missed day is normal. What breaks a habit is missing twice in a row.',
        },
      },
      { say: 'A common rule of thumb is never to miss twice. If you miss a day, do a one-minute version, a breath and a cue, instead of nothing.' },
      {
        check: {
          ask: 'You missed yesterday’s session. What is the best move today?',
          replies: [
            'Do a one-minute breath and cue today, then return to normal',
            'Wait until you have time for a long session',
            'Quit; the streak is broken',
          ],
          right: 0,
          why: 'A tiny version keeps the habit alive and avoids the second miss. Waiting for the perfect time usually means not practicing at all.',
        },
      },
      {
        say: 'Practice usually stops for the same few reasons, and each has a fix.',
        board: {
          title: 'Why practice stops',
          lines: [
            'Too long: shrink it to five minutes',
            'No trigger: tie it to a daily habit',
            'Boring: change the place or the music',
            'Feels silly: tell a friend what you are doing',
            'Forgot: set a phone alarm',
          ],
        },
      },
      { say: 'Use the skill in real life once a week. Pick a small moment, like the start of a study block or a warm-up, and use the routine on purpose.' },
      { say: 'Plan it ahead. “If I lose focus, then I breathe out once and say my cue” is an if-then plan. Studies find such plans help people follow through.' },
      {
        check: {
          ask: 'Which is a good if-then plan?',
          replies: [
            'If my mind wanders, I will try harder',
            'I will not get nervous',
            'If I notice my mind racing, then I breathe out once and say “read slowly”',
          ],
          right: 2,
          why: 'It names a clear trigger and a specific action. “Try harder” and “not get nervous” give you nothing to do at the moment you need it.',
        },
      },
      { say: 'Keep sessions boring on purpose. A dull, repeatable session beats an exciting one that you quit by Thursday.' },
      { say: 'Log it honestly. A low rating is data, not a grade. If you log only good days you learn nothing.' },
      {
        say: 'Your log needs only these five items.',
        board: {
          title: 'The daily log',
          lines: [
            'Date',
            'Calm before and after, 1 to 5',
            'Focus before and after, 1 to 5',
            'What I practiced',
            'One line: what helped or got in the way',
          ],
        },
      },
      { say: 'By the end of two weeks you should have ten to fourteen entries. That is enough to see a pattern, which Lesson 15 will teach you to read.' },
      { say: 'Safety note: this is skills practice, not treatment. If breathing makes you dizzy, stop and breathe normally. If a feeling worries you, see a doctor.' },
      {
        note: {
          prompt: 'Write the exact time, place and trigger you will use for your daily session.',
          example: 'Right after breakfast, at the kitchen table, before I open my laptop.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your if-then plans',
          kind: 'write',
          prompt: 'Write two if-then plans for your project: one for losing focus during your performance and one for missing a practice day.',
          starter: 'I will try harder and never get distracted.',
          tests: [
            { name: 'Uses “if”', uses: '\\bif\\b', flags: 'i' },
            { name: 'Uses “then”', uses: '\\bthen\\b', flags: 'i' },
            { name: 'Two plans', count: '\\bif\\b', min: 2, flags: 'i' },
            { name: 'Names an action like a breath or cue', uses: 'breath|cue|routine|exhale', flags: 'i' },
            { name: 'No “try harder,” “never” or “always”', lacks: 'try harder|\\bnever\\b|\\balways\\b', flags: 'i' },
          ],
          hints: [
            'Use the pattern: If (a clear trigger), then I (a specific action).',
            'Name the trigger you can notice: a wandering mind, a missed day.',
            'The action is small: breathe out once and say your cue; do one minute.',
          ],
          solution: 'If I notice my mind drifting during the exam, then I will breathe out once and say my cue, “read slowly.”\nIf I miss a practice day, then I will do a one-minute breath and cue the next morning.',
          review: 'A good if-then plan has a trigger the person can notice and a small, specific action. It avoids “try harder,” “never” and “always.”',
          after: 'Put both plans on the card with your log. They work best when you can see them.',
        },
      },
    ],
    recap: [
      'A ten-minute session: rate, breathe, rehearse the routine or cue, then rate again and log one line.',
      'Tie practice to a daily habit; never miss twice, and use a one-minute version on a bad day.',
      'Fix practice that stops: shrink it, trigger it, change it, tell someone or set an alarm.',
      'Use an if-then plan for one real moment a week, and log honestly, low days included.',
    ],
    words: [
      { term: 'habit stacking', means: 'tying a new habit to one you already do every day' },
      { term: 'if-then plan', means: 'a plan with a clear trigger and a specific action' },
      { term: 'rep', means: 'one clean repetition of a skill or routine' },
      { term: 'data', means: 'honest numbers and notes that tell you what is happening' },
    ],
    homework: {
      deed: 'Do five practice sessions and log every one',
      how: '1. Over the next week, do five ten-minute sessions: rate calm and focus, three minutes of long-exhale breathing, four minutes of your routine or cue, then rate again. 2. After each, write one line in your log. 3. Use your routine once in a real situation, with an if-then plan written beforehand. 4. If you miss a day, do the one-minute version. 5. Keep the completed log. Stop and rest if you feel dizzy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'spsy301-15',
    title: 'Project: check your results and improve',
    minutes: 13,
    goals: [
      'Compare your log with your baseline using averages',
      'Name the ways a self-project can fool you',
      'Change one thing at a time and write a short review',
    ],
    steps: [
      {
        say: 'Two weeks in, you have numbers. Now you act like a good consultant: compare with the baseline, ask what it shows, and change one thing.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Read your log',
            'Do not fool yourself',
            'Change one thing',
            'Ask a second pair of eyes',
          ],
        },
      },
      {
        say: 'Start by reading your log in five ways.',
        board: {
          title: 'Reading your log',
          lines: [
            'Average calm and focus, before and after sessions',
            'Compare with your baseline averages',
            'Best and worst days, and what was different',
            'Practice days against missed days',
            'The real-life moments you used the skill',
          ],
        },
      },
      {
        solve: {
          title: 'Compare with the baseline',
          prompt: 'Your baseline calm average was 2.7. In week two your calm ratings were 3, 3, 4, 3, 4, 3 and 4. By how much did the average rise? Round to one decimal.',
          answer: 0.7,
          tolerance: 0.05,
          hints: [
            'Add the week-two ratings first.',
            'The total is 24, so the average is 24 ÷ 7, about 3.4.',
            'Subtract the baseline: 3.4 − 2.7.',
          ],
          solution: 'Week two: 3 + 3 + 4 + 3 + 4 + 3 + 4 = 24, and 24 ÷ 7 = 3.43. The rise is 3.43 − 2.71, about 0.7.',
          after: 'A rise of 0.7 is encouraging. Now ask what it can and cannot show.',
        },
      },
      { say: 'It is one person, seven days and no comparison group. Say what it shows: my calm ratings went up. Do not say the program works for everyone.' },
      {
        say: 'A self-project has traps. Know them in advance.',
        board: {
          title: 'Ways to fool yourself',
          lines: [
            'Expectation: you want it to work',
            'A calm week anyway: the exam ended',
            'Rating drift: your 3 slowly becomes a 4',
            'Logging only the good days',
            'Too few entries to see a pattern',
          ],
        },
      },
      { say: 'Look at the shape of your weeks too. Did ratings climb steadily, bounce around, or jump after one real event? The shape tells a story.' },
      { say: 'Pick out your best day. What was different: sleep, food, time of day, who you talked to? Patterns hide in the one-line notes.' },
      { say: 'Guard against them. Log every day, rate before the session, and compare practice days with missed days. That difference is a better clue.' },
      {
        check: {
          ask: 'Your calm is higher on practice days than on missed days. What can you honestly say?',
          replies: [
            'Practice causes calm in everyone',
            'Practice days go with higher calm for me; that supports continuing but proves nothing',
            'Missed days always ruin my calm',
          ],
          right: 1,
          why: 'The pattern fits the idea but cannot prove it, because other things also differ on those days. Honest wording keeps you curious.',
        },
      },
      { say: 'Now improve, one change at a time. If you change the cue, the time and the skill together, you will not know which one did anything.' },
      {
        say: 'Choose your single change from this list.',
        board: {
          title: 'Choose one change',
          lines: [
            'Not helping: swap in your other skill',
            'Too hard to do: shorten to five minutes',
            'Fine at home, fails in stress: add pressure',
            'Cue ignored: pick a word that sounds like you',
            'Going well: add a second real-life use',
          ],
        },
      },
      {
        check: {
          ask: 'Breathing helps at home but fails when you are late and rushed. Which single change fits?',
          replies: [
            'Drop breathing entirely',
            'Practice only when you are fully relaxed',
            'Add pressure: practice after a short jog or with a timer running',
          ],
          right: 2,
          why: 'The skill works calm but has not been tested under load. Adding pressure in small steps, as on the ladder, makes it available when you need it.',
        },
      },
      { say: 'Ask a second pair of eyes. A friend or coach can say what they noticed. Ask something specific: “Did you see me use my routine?”' },
      { say: 'Their answer is one more data point, not the truth. If it disagrees with your log, be curious about why instead of picking a side.' },
      { say: 'Write the review in three lines: what the numbers showed, what you will change and when you will check again. Short reviews get done.' },
      {
        explain: {
          ask: 'Why should you change only one thing at a time when you adjust your plan?',
          look: ['one', 'know', 'which', 'cause', 'test'],
          model: 'If I change several things at once I cannot tell which one made the difference. Changing one thing lets me test it and learn what actually helps.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your two-week review',
          kind: 'write',
          prompt: 'Write four to eight sentences: what your averages showed, what they cannot show, the one thing you will change and when you will check again.',
          starter: 'The program works for everyone and always works.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Compares averages or ratings', uses: 'average|rose|went up|changed|ratings', flags: 'i' },
            { name: 'Says what the data cannot show', uses: 'might|may|could|cannot prove|can’t prove|only one|small', flags: 'i' },
            { name: 'Names one change', uses: 'will change|will try|will add|will shorten|will swap', flags: 'i' },
            { name: 'Sets a time to check', uses: 'check|review', flags: 'i' },
            { name: 'No overclaiming', lacks: 'works for everyone|always works|prove that it works|guarantee', flags: 'i' },
          ],
          hints: [
            'Start with the numbers: your average before and after.',
            'Say plainly what a small, one-person project cannot prove.',
            'End with one change and a day to check again.',
          ],
          solution: 'My average calm rose from 2.7 in the baseline to 3.4 in week two. My focus ratings also went up a little on days I practiced. This is only one person over two weeks, so other things might explain it, like a lighter week. I will change one thing: I will add pressure by practicing my routine with a timer running. I will check my ratings again on Sunday and review the numbers.',
          review: 'A good review compares real numbers, says honestly what they cannot show, names exactly one change and sets a date to check again.',
          after: 'That is a real review. It is short, honest and tells you what to do next.',
        },
      },
    ],
    recap: [
      'Compare your log with your baseline using averages, and look at practice days against missed days.',
      'Guard against expectation, a calm week anyway, rating drift, logging only good days and too few entries.',
      'Say what the numbers show and what they cannot: one person cannot prove a program works.',
      'Change one thing at a time, ask a second pair of eyes, and write a three-line review with a check date.',
    ],
    words: [
      { term: 'average', means: 'the total of the ratings divided by how many there are' },
      { term: 'rating drift', means: 'the slow shift in what a score means to you over time' },
      { term: 'comparison group', means: 'people who did not get the program, used to see what would have happened anyway' },
      { term: 'review', means: 'a short written look at what the numbers showed and what you will change' },
    ],
    homework: {
      deed: 'Review your first two weeks and change one thing',
      how: '1. Work out your average calm and focus for the baseline week and for the most recent week. 2. Compare practice days with missed days. 3. Write down two ways the numbers might mislead you. 4. Choose one change from the list in today’s lesson and write it down. 5. Ask one person a specific question about what they saw. 6. Write a three-line review: what the numbers showed, what you will change and the date you will check. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'spsy301-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 14,
    goals: [
      'Run the real performance and write a one-page summary of the project',
      'Turn the project into honest résumé lines and an interview story',
      'Name the next steps if you want to work in this field',
    ],
    steps: [
      {
        say: 'Week four. You test the plan on the real performance, then you write it up. A project you can show is worth more than one you only did.',
        board: {
          title: 'Lesson 16: Finish and Show It',
          lines: [
            'The real performance',
            'A one-page summary',
            'Résumé lines and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'On the day, use the plan you practiced and nothing new. Afterwards rate how it went and write one honest paragraph while it is fresh.' },
      {
        say: 'Then the one-page summary. It has five parts.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The goal, in one sentence',
            'The baseline: your first week’s averages',
            'What you practiced and how often',
            'What changed, with numbers',
            'What you learned, and what you would change',
          ],
        },
      },
      { say: 'Use your real numbers and say their limits. A summary that admits what it cannot show is more convincing, not less.' },
      {
        solve: {
          title: 'How much did you do?',
          prompt: 'You planned ten-minute sessions on 28 days and did 21 of them. What percent of your plan did you complete?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Divide the days done by the days planned.',
            '21 ÷ 28 = 0.75.',
            'Multiply by 100.',
          ],
          solution: '21 ÷ 28 = 0.75, and 0.75 × 100 = 75 percent.',
          after: 'Seventy-five percent is solid. Put the number in your summary beside your results.',
        },
      },
      { say: 'Résumé lines say what you did and what you learned, in plain verbs. Never inflate. You were your own client, and you can say so honestly.' },
      {
        say: 'Here are model lines.',
        board: {
          title: 'Honest résumé lines',
          lines: [
            'Designed and ran a four-week mental skills plan',
            'Logged daily calm and focus; calm rose from 2.7 to 3.4',
            'Wrote a one-page summary of methods and limits',
            'Do not claim a title or certification you lack',
          ],
        },
      },
      { say: 'Never write “certified” or “consultant.” Those words imply training and a credential you must be able to prove. Write what you did.' },
      {
        check: {
          ask: 'Which is an honest résumé line for your project?',
          replies: [
            'Mental performance consultant for athletes',
            'Improved performance for all my classmates',
            'Ran a four-week self-plan; tracked daily ratings; calm rose from 2.7 to 3.4',
          ],
          right: 2,
          why: 'It says what you did and shows a real number. The first claims a title you do not hold, and the second claims results you did not measure.',
        },
      },
      { say: 'For an interview, tell it as a story: Situation, Task, Action, Result. Practice it aloud until it takes about ninety seconds.' },
      {
        say: 'Here is the shape.',
        board: {
          title: 'Your 90-second story',
          lines: [
            'Situation: my biology final; my mind raced',
            'Task: stay focused for the whole exam',
            'Action: breathing, a start routine, a daily log',
            'Result: calm rose; I started within two minutes',
            'And what I would change',
          ],
        },
      },
      { say: 'Say it plainly: what you did, what the numbers showed and what you learned. Interviewers remember a clear story and an honest limit.' },
      {
        check: {
          ask: 'An interviewer asks, “Did it work?” Which answer is best?',
          replies: [
            'Yes, it works for everyone',
            'My calm rose from 2.7 to 3.4. It is only one person, so I cannot say why',
            'I cannot say anything about it',
          ],
          right: 1,
          why: 'It gives a real number and an honest limit, and it shows you understand evidence. Overclaiming sounds naive, and saying nothing hides your work.',
        },
      },
      { say: 'To work in this field, know the path. In the U.S. the main credential is the CMPC from AASP: typically a graduate degree, mentored hours and an exam.' },
      { say: 'Check AASP’s website for current rules. Here, SPSY 302 and the COACH classes are natural next steps, and shadowing a coach helps too.' },
      {
        note: {
          prompt: 'Write your own 90-second story in four short lines: situation, task, action, result.',
          example: 'Situation: my biology final. Task: stay focused. Action: breathing, routine, log. Result: calm 2.7 to 3.4.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write two résumé lines',
          kind: 'write',
          prompt: 'Write two honest résumé lines about your project, one on each line. Start each with a plain verb and include one real number. Claim no title.',
          starter: 'Expert mental performance consultant.',
          tests: [
            { name: 'Two lines', count: '\\n', min: 1 },
            { name: 'Starts with a plain verb', uses: '(^|\\n)\\s*(ran|designed|built|tracked|logged|created|wrote|planned)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Between 18 and 60 words', words: [18, 60] },
            { name: 'Claims no title or certification', lacks: 'consultant|certified|expert|guarantee|improved performance for', flags: 'i' },
          ],
          hints: [
            'Start each line with a verb such as “Ran,” “Logged” or “Wrote.”',
            'Add one real number from your log or schedule.',
            'Leave out titles like consultant or expert.',
          ],
          solution: 'Designed and ran a four-week mental skills plan for myself, completing 21 of 28 planned sessions.\nLogged daily calm and focus ratings; average calm rose from 2.7 to 3.4 and a one-page summary states the limits.',
          review: 'Good résumé lines begin with a plain verb, include a real number, say what was done honestly and claim no title or certification.',
          after: 'Those two lines are true, specific and checkable. That is what an employer wants to see.',
        },
      },
    ],
    recap: [
      'Run the real performance with the plan you practiced, then write what happened while it is fresh.',
      'The one-page summary has the goal, baseline, practice, changes with numbers, and what you learned.',
      'Write honest résumé lines with plain verbs and real numbers, and never claim a title or certification.',
      'Tell the project as a 90-second story, and learn what the next steps are: CMPC rules, SPSY 302, COACH classes, shadowing.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of work you can show, such as your summary and log' },
      { term: 'STAR story', means: 'an interview answer told as Situation, Task, Action, Result' },
      { term: 'overclaiming', means: 'saying your work proves more than it does' },
      { term: 'credential', means: 'a certificate or title earned through approved training and an exam' },
    ],
    homework: {
      deed: 'Finish your one-page summary, two résumé lines and a 90-second story',
      how: '1. Write your one-page summary with the five parts from today, using your real numbers and their limits. 2. Write two honest résumé lines with a plain verb and one number. 3. Write your 90-second story in four short lines and say it aloud once, timing it. 4. Show the summary to one person who knows you or the sport and ask what is clearest. 5. Save everything in one folder named for the project. To learn about the credential, read AASP’s current requirements.',
      link: 'https://appliedsportpsych.org/',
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
  {
    ask: 'A setter replays errors for three rallies and says she has slept badly and felt flat for a month. What is the best plan?',
    replies: [
      'Teach a reset routine and say nothing about her sleep',
      'Teach a reset routine, and encourage her to see a doctor or counselor about sleep and mood',
      'Stop the work and tell her coach about the sleep',
      'Treat the sleep and mood yourself with extra sessions',
    ],
    right: 1,
    why: 'The reset is your work. Weeks of poor sleep and flatness are beyond your scope, so you care, name the right help and support her to take the step.',
  },
  {
    ask: 'A profile shows Focus (importance 9, rating 6), Start routine (7, 3) and Teamwork (6, 8). With gap = 10 − rating and priority = importance × gap, which is highest?',
    replies: [
      'Focus, 36',
      'Teamwork, 12',
      'Focus and Start routine tie',
      'Start routine, 49',
    ],
    right: 3,
    why: 'Focus is 9 × 4 = 36, Start routine is 7 × 7 = 49 and Teamwork is 6 × 2 = 12. The athlete still helps choose where to start.',
  },
  {
    ask: 'An athlete’s imagery script shows only her crossing the finish line first. What is the best improvement?',
    replies: [
      'Add the race itself with sight, sound and feel, and a recovery from one slip',
      'Make the crowd louder',
      'Shorten it to five seconds',
      'Practice it only while lying in bed',
    ],
    right: 0,
    why: 'Process imagery rehearses the skill and the feel, and a recovery prepares her for a slip. A result alone gives nothing to practice.',
  },
  {
    ask: 'An athlete does the long-exhale drill, in for 3 seconds and out for 5, for four minutes with no pauses. How many full breaths is that?',
    replies: ['24', '32', '30', '60'],
    right: 2,
    why: 'One breath is 3 + 5 = 8 seconds. Four minutes is 240 seconds, and 240 ÷ 8 = 30 breaths.',
  },
  {
    ask: 'A shooter’s routine takes 10, 12, 11 and 15 seconds on four tries. The limit is 20 seconds. How many seconds are spare on the slowest try?',
    replies: ['10', '5', '8', '2'],
    right: 1,
    why: 'The slowest try was 15 seconds, so the spare time is 20 − 15 = 5. Check the slowest run, not just the average.',
  },
  {
    ask: 'Eight athletes’ focus ratings rose from an average of 3.0 to 3.5 after a program, with no comparison group. What is the honest statement?',
    replies: [
      'The program caused it and works for any team',
      'Nothing changed, because 0.5 is small',
      'Ratings rose a little in this group, but other causes are possible',
      'Their team will win more games now',
    ],
    right: 2,
    why: 'A small group with no comparison can show a trend, not a cause. Honest reporting says what the numbers show and what they cannot.',
  },
  {
    ask: 'A coach asks what a player told you in private. You never discussed sharing. What do you say?',
    replies: [
      'I share only what the player agrees to; let me ask him, and I can tell you how you can help now',
      'Here is a summary; coaches need to know everything',
      'I cannot talk to you about anything',
      'I will tell you if he does badly again',
    ],
    right: 0,
    why: 'The athlete is your client and decides what is shared. Offering what the coach can do keeps the door open without breaking trust.',
  },
  {
    ask: 'You are asked to meet a fifteen-year-old team member alone, out of view, after practice. What is the best approach?',
    replies: [
      'Agree, since it is more private',
      'Agree if her parents send you a text',
      'Meet in your car so no one overhears',
      'Meet where others can see, or with another adult near, as the school’s policy says',
    ],
    right: 3,
    why: 'Her words can stay private while the place stays visible. That protects her and you, and it is what school and sport policies usually require.',
  },
  {
    ask: 'Why record a week of daily ratings before you start practicing a mental skill?',
    replies: [
      'To make the first week look worse',
      'To give you a starting point, so any change can be seen later',
      'To count the days you miss',
      'It is not needed if you feel better',
    ],
    right: 1,
    why: 'Without a baseline you have nothing to compare your later weeks with, so you cannot tell whether anything changed.',
  },
  {
    ask: 'Which résumé line honestly describes a four-week self-project in mental skills?',
    replies: [
      'Mental performance consultant for athletes',
      'Improved performance for every classmate I know',
      'Ran a four-week plan for myself; logged daily ratings; calm rose from 2.7 to 3.4',
      'Certified expert in sport psychology',
    ],
    right: 2,
    why: 'It says what you did and gives a real number. The other lines claim a title, a certification or results you did not earn or measure.',
  },
];
