// KIN 204 — Sport & Exercise Psychology. Professor Eliane Rutayisire, the
// Coaching Room in the Training Hall at Laurelcrest (stations: the demonstration
// table, the whiteboard of drills; Jasper the assistant coach at the whiteboard).
// The theory under the mental game: motivation and goal setting, arousal,
// anxiety and attention, confidence and a first look at mental skills, and
// exercise adherence and team dynamics. The skills themselves are taught in
// SPSY 301; the helping side in SPSY 302. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin204-1',
    title: 'Motivation and goals',
    minutes: 13,
    goals: [
      'Tell intrinsic from extrinsic motivation and name the three needs behind self-determination',
      'Explain task and ego goal orientation',
      'Turn a wish into outcome, performance and process goals',
    ],
    steps: [
      {
        say: 'Welcome to KIN 204. I’m Professor Rutayisire. Before we measure a single thing, I want to ask one question: why does anybody get up at 5 a.m. to swim?',
        board: {
          title: 'KIN 204 · Lesson 1: Motivation and Goals',
          lines: [
            'Intrinsic and extrinsic motivation',
            'Self-determination: autonomy, competence, relatedness',
            'Task and ego goal orientation',
            'Outcome, performance and process goals',
          ],
        },
      },
      { say: 'Two swimmers, same pool, same dark morning. One loves the water. The other is chasing a scholarship. Both show up. Does the reason matter?' },
      { say: 'It does, and psychologists have studied it for decades. Motivation is the direction, intensity and persistence of effort. The reasons shape all three.' },
      {
        say: 'The main split is between two kinds of reasons.',
        board: {
          title: 'Two kinds of motivation',
          lines: [
            'INTRINSIC: I do it for the activity itself',
            '   (fun, challenge, learning, flow)',
            'EXTRINSIC: I do it for what comes from it',
            '   (a medal, money, praise, avoiding blame)',
            'Most athletes have a mix of both.',
          ],
        },
      },
      { say: 'Extrinsic is not bad. Scholarships and trophies are real. The danger is when rewards start to feel like control. Then the fun can fade.' },
      { say: 'This is the overjustification effect. In a classic study, children promised a prize for drawing later drew less on their own, though they loved it.' },
      {
        say: 'Self-determination theory, from Edward Deci and Richard Ryan, says why. People stay motivated when three needs are met.',
        board: {
          title: 'Self-determination theory: three needs',
          lines: [
            'AUTONOMY: I have some choice; it is my own',
            'COMPETENCE: I can see myself getting better',
            'RELATEDNESS: I belong; people here care about me',
            'Meet these and motivation turns inward.',
            'Crush them and people quit, or go through the motions.',
          ],
        },
      },
      {
        check: {
          ask: 'A coach lets the players choose which of three drills to run for the last twenty minutes. Which need is she feeding?',
          replies: ['Competence', 'Autonomy', 'Relatedness', 'None of them'],
          right: 1,
          why: 'Choice is autonomy. A coach can keep full control of the plan and still hand over small choices, and that tends to raise effort and enjoyment.',
        },
      },
      {
        say: 'Next, how athletes define success. This is achievement goal theory, from John Nicholls.',
        board: {
          title: 'Two ways to define success',
          lines: [
            'TASK (mastery): I improved, I learned, I tried hard',
            'EGO (outcome): I beat other people',
            'Task focus: more persistence, more enjoyment',
            'Ego focus: fine when winning, fragile when losing',
            'Good teams value both. Coaches teach the first.',
          ],
        },
      },
      { say: 'A player with an ego focus who is losing has only one conclusion: “I’m no good.” A player with a task focus can still say: “I got better today.”' },
      {
        check: {
          ask: 'After a loss, which player statement shows a task focus?',
          replies: [
            'We lost because the other team was bigger',
            'I played badly because I’m not good enough',
            'My first serve held up under pressure, and that is what I worked on',
            'At least I scored more than Dana',
          ],
          right: 2,
          why: 'It judges the performance against her own plan, not against the scoreboard or other people. That keeps her learning even when the result goes wrong.',
        },
      },
      {
        say: 'Now goals. Locke and Latham found that specific, hard goals beat “do your best,” as long as the person accepts them and gets feedback.',
        board: {
          title: 'Three kinds of goals',
          lines: [
            'OUTCOME: win the league, make the team',
            '   (depends on other people: not fully yours)',
            'PERFORMANCE: serve 65% of first serves in',
            '   (a number you can reach by your own effort)',
            'PROCESS: toss in front, finish high on every first serve',
          ],
        },
      },
      { say: 'Outcome goals point the way. Performance goals measure progress. Process goals are what you actually do in the moment. Strong plans use all three.' },
      { say: 'Why does it matter which kind you hold in your head? Because only some goals are yours to control once the match starts.' },
      {
        lab: {
          title: 'Sorting Mia’s goals',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has a tennis player, Mia, who wrote down six goals. Help sort them into the three kinds.',
          steps: [
            {
              do: 'Read goal one',
              ask: '“Win the conference title.” What kind of goal is this?',
              replies: ['Outcome', 'Performance', 'Process'],
              right: 0,
              why: 'It depends on how other teams play, and on luck. It is a fine dream, but she cannot control it from point to point.',
            },
            {
              do: 'Read goal two',
              ask: '“Get 65% of my first serves in during matches.” What kind is this?',
              replies: ['Outcome', 'Performance', 'Process'],
              right: 1,
              why: 'A number she can reach by her own play, whoever she faces. That makes it a performance goal.',
            },
            {
              do: 'Read goal three',
              ask: '“Toss the ball slightly in front and finish my swing on every serve.” What kind?',
              replies: ['Outcome', 'Performance', 'Process'],
              right: 2,
              why: 'It is an action she controls in the moment, a step in how she plays. Process goals are the ones to hold in her head during a point.',
            },
            {
              do: 'Check the weekly log',
              see: 'Mia’s log: week 1, 52%; week 2, 57%; week 3, 61%; week 4, 66%. She hit her performance goal, though her team still lost on Saturday. Her motivation held because her goal was one she could control.',
            },
          ],
          record: 'In your own words: why is a performance goal safer to rely on than an outcome goal?',
          after: 'Mia’s plan survived a loss because only one of her goals depended on the other team.',
        },
      },
      {
        solve: {
          title: 'How many more first serves?',
          prompt: 'Mia made 24 of her 40 first serves in last match. Her performance goal is 70% in. If she serves 40 first serves again, how many must go in to reach 70%?',
          answer: 28,
          unit: 'serves',
          hints: [
            '70% of 40 means 0.70 × 40.',
            '0.70 × 40 = 28.',
            'She made 24 last time, so she needs 4 more good serves in the same 40.',
          ],
          solution: '70% of 40 = 0.70 × 40 = 28 first serves in. She made 24 last time, so she needs 4 more in. A goal like this tells a player exactly what “better” looks like.',
          after: 'Notice the goal is a number she can track after every match. Good performance goals are measurable and hard enough to stretch her, but not impossible.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “My goal this season is to do my best.” Explain why a more specific goal usually works better.',
          look: ['specific', 'measure', 'feedback', 'effort', 'hard'],
          model: '“Do your best” is vague, so almost any result counts as success. A specific, hard goal tells you what to work on, lets you measure progress and gives you feedback. That focuses effort and keeps you going.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'From a wish to three goals',
          kind: 'write',
          prompt: 'Choose a sport or fitness aim of your own. Write three lines starting “Outcome:”, “Performance:” and “Process:”. Make the performance goal a number.',
          starter: 'I want to win the league.',
          tests: [
            { name: 'About 25 to 100 words', words: [25, 100] },
            { name: 'Has an Outcome line', uses: 'outcome\\s*:', flags: 'i' },
            { name: 'Has a Performance line', uses: 'performance\\s*:', flags: 'i' },
            { name: 'Has a Process line', uses: 'process\\s*:', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Start each line with its label: Outcome, then Performance, then Process.',
            'Outcome: the big result you want. Performance: a number you can reach by your own play. Process: something you do on every rep.',
            'Example performance goal: “make 70% of my free throws in practice.”',
          ],
          solution: 'Outcome: Make the varsity team this fall.\nPerformance: Make 70% of my free throws in practice, up from 55%.\nProcess: Bend my knees and follow through on every free throw I take.',
          review: 'The three goals should be different in kind: an outcome that depends on others, a measurable performance goal that depends on the athlete, and a process goal describing an action in the moment.',
          after: 'Now you have a goal you can watch on the scoreboard, a number you can track, and an action you can do today.',
        },
      },
    ],
    recap: [
      'Intrinsic motivation comes from the activity itself, extrinsic from rewards. Rewards that feel controlling can weaken enjoyment.',
      'Self-determination theory: motivation thrives on autonomy, competence and relatedness.',
      'A task focus judges success by learning and effort. An ego focus judges it by beating others.',
      'Specific, hard goals work best. Pair an outcome goal with a performance goal and a process goal.',
    ],
    words: [
      { term: 'motivation', means: 'the direction, intensity and persistence of effort' },
      { term: 'intrinsic motivation', means: 'doing an activity for the activity itself' },
      { term: 'extrinsic motivation', means: 'doing an activity for the rewards or results it brings' },
      { term: 'self-determination theory', means: 'the idea that autonomy, competence and relatedness drive lasting motivation' },
      { term: 'task orientation', means: 'defining success as improving and learning' },
      { term: 'ego orientation', means: 'defining success as beating other people' },
      { term: 'process goal', means: 'a goal about the action you do in the moment' },
    ],
    homework: {
      deed: 'Write outcome, performance and process goals for something you care about',
      how: 'Pick a sport, lift, class or habit. Write one outcome goal, one performance goal with a number, and one process goal. Then circle the one you control most. Put the process goal on a sticky note where you will see it. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin204-2',
    title: 'Arousal, anxiety and focus under pressure',
    minutes: 14,
    goals: [
      'Separate arousal from anxiety and describe the inverted-U idea',
      'Name the two kinds of anxiety and two ways pressure causes choking',
      'Use the four types of attention to say where an athlete’s focus belongs',
    ],
    steps: [
      {
        say: 'Today: pressure. The hands shake, the heart pounds, and the mind starts to talk. We are going to take it apart.',
        board: {
          title: 'Lesson 2: Arousal, Anxiety, Focus',
          lines: [
            'Arousal is not the same as anxiety',
            'The inverted-U and your own best zone',
            'Cognitive and somatic anxiety; choking',
            'Four kinds of attention',
          ],
        },
      },
      { say: 'Picture Mia at 5–5 in the third set. Her hands shake. Is that nerves, or is that a body getting ready? It can be either, and that is the point.' },
      {
        say: 'Start with definitions. Terms matter here, because people mix them up.',
        board: {
          title: 'Arousal vs anxiety',
          lines: [
            'AROUSAL: how activated the body and mind are',
            '   (asleep ... relaxed ... alert ... wired)',
            'ANXIETY: a negative feeling: worry or fear',
            'Same pounding heart, different meaning.',
            'Excitement and fear feel alike in the body.',
          ],
        },
      },
      { say: 'Some research suggests telling yourself “I’m excited” instead of “I’m calm” can help. It keeps the body’s energy but changes what it means.' },
      { say: 'Now, how much arousal is best? The old answer is the inverted U, from a 1908 study by Yerkes and Dodson that psychologists later applied to sport.' },
      {
        say: 'Too little arousal and you are flat. Too much and you are tight. Best performance sits in the middle, and the middle moves with the task.',
        board: {
          title: 'The inverted-U',
          lines: [
            'Low arousal: flat, slow, careless',
            'Medium: ready, alert, loose',
            'High: tight, rushed, shaky',
            'Fine skills (putt, free throw): lower best level',
            'Big power (lift, tackle, sprint): higher best level',
          ],
        },
      },
      { say: 'The inverted-U is a useful picture, not a law. A better idea came from Yuri Hanin: every athlete has an individual zone of optimal functioning.' },
      { say: 'One player is best fired up. Her teammate is best calm. One pep talk can lift one and sink the other. Coaches learn each athlete’s zone.' },
      {
        check: {
          ask: 'Before a big game the coach gives one loud pep talk to everyone. One player plays worse than usual. What is the most likely explanation?',
          replies: [
            'She did not want to win',
            'Her best zone is calmer, and the talk pushed her past it',
            'Arousal has no effect on performance',
          ],
          right: 1,
          why: 'Zones are individual. A talk that lifts one player may push another past her best. Ask each athlete how she feels when she plays well.',
        },
      },
      {
        say: 'Anxiety comes in two parts. Knowing which part you have changes what helps.',
        board: {
          title: 'Two kinds of anxiety',
          lines: [
            'SOMATIC (body): pounding heart, sweat, tight muscles',
            '   Helps: breathing, relaxing, movement',
            'COGNITIVE (mind): worry, doubts, “what if I miss?”',
            '   Helps: self-talk, focus cues, a plan',
            'Trait: how anxious you tend to be. State: right now.',
          ],
        },
      },
      { say: 'Choking is performing worse under pressure than your skill deserves. Two main explanations have support, and both matter to coaches.' },
      { say: 'One: distraction. Attention drifts to worry and the crowd. Two: explicit monitoring. You consciously control a skill that should run on its own.' },
      {
        say: 'Last piece: attention. Robert Nideffer described four kinds, along two lines: wide or narrow, and inside or outside.',
        board: {
          title: 'Four kinds of attention',
          lines: [
            'BROAD-EXTERNAL: read the whole field (a quarterback)',
            'BROAD-INTERNAL: plan, analyze (a coach at halftime)',
            'NARROW-EXTERNAL: eyes on one target (a free throw)',
            'NARROW-INTERNAL: feel your body or breath (a lifter)',
            'Skill: shift to the right one at the right moment.',
          ],
        },
      },
      {
        check: {
          ask: 'A point guard scans the court to see where teammates are cutting. Which kind of attention is that?',
          replies: ['Narrow-internal', 'Narrow-external', 'Broad-external', 'Broad-internal'],
          right: 2,
          why: 'Broad means a wide view, and external means focused outside her body: the players and the space. A narrow-external focus would be the rim, just before a shot.',
        },
      },
      {
        lab: {
          title: 'Taking a pulse',
          at: 0,
          intro: 'Come to the demonstration table. We will use a pulse as a rough gauge of arousal. Jasper has a watch. Count with me.',
          steps: [
            {
              do: 'Sit still for two minutes',
              see: 'Jasper sits quietly. You find his pulse at the wrist, two fingers, never the thumb, and are ready to count.',
            },
            {
              do: 'Count beats for 15 seconds',
              ask: 'You count 17 beats in 15 seconds. What is his resting pulse?',
              replies: ['17 beats per minute', '68 beats per minute', '102 beats per minute'],
              right: 1,
              why: 'There are four 15-second periods in a minute, so 17 × 4 = 68 beats per minute. That is a normal resting rate for a fit adult.',
            },
            {
              do: 'Jasper does 30 jumping jacks',
              see: 'Jasper’s breathing quickens and his cheeks flush. You count again straight away: 35 beats in 15 seconds, which is 140 beats per minute.',
            },
            {
              do: 'Compare the two',
              ask: 'Which statement about pulse and arousal is best?',
              replies: [
                'Pulse tells you everything about how nervous someone is',
                'Pulse is one rough sign of arousal, but exercise raises it too, so it can’t show worry',
                'Pulse has nothing to do with arousal',
              ],
              right: 1,
              why: 'Arousal shows in the heart, but exercise raises it too. Use pulse alongside what the athlete says and does, not as the whole answer.',
            },
          ],
          record: 'In your own words: why is a pounding heart not enough to say an athlete is anxious?',
          after: 'Body numbers are clues. The athlete’s own words about how they feel and what they are thinking tell you the rest.',
        },
      },
      {
        solve: {
          title: 'Pulse before the serve',
          prompt: 'Mia counts 22 beats in 15 seconds just before she serves. What is her pulse in beats per minute?',
          answer: 88,
          unit: 'beats per minute',
          hints: [
            'There are four periods of 15 seconds in one minute.',
            'Multiply the count by 4.',
            '22 × 4 = 88.',
          ],
          solution: '15 seconds is one quarter of a minute, so multiply by 4: 22 × 4 = 88 beats per minute. If her calm rate is about 64, she is 24 beats higher, which fits an athlete who is activated and ready.',
          after: 'Mia can count her pulse before a serve for a week and learn what “ready” feels like for her.',
        },
      },
      {
        explain: {
          ask: 'A teammate says, “I was so anxious my heart was pounding, so I choked.” Use today’s ideas to explain what might really have happened.',
          look: ['arousal', 'anxiety', 'attention', 'worry', 'zone'],
          model: 'A pounding heart is arousal, which is not the same as anxiety. It may have been in her best zone. Choking more likely came from where her attention went, such as worry or over-controlling the skill, not from the heartbeat itself.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Arousal is activation; anxiety is a negative feeling. A pounding heart can mean excitement or fear.',
      'The inverted-U is a useful picture, but each athlete has an individual best zone, and it depends on the task.',
      'Anxiety has a body part (somatic) and a mind part (cognitive). Choking comes from distraction or from over-controlling a skill.',
      'Four kinds of attention: broad or narrow, internal or external. Good athletes shift to the one the moment needs.',
    ],
    words: [
      { term: 'arousal', means: 'how activated the body and mind are, from very low to very high' },
      { term: 'inverted-U', means: 'the idea that performance is best at a medium level of arousal' },
      { term: 'somatic anxiety', means: 'anxiety in the body, such as a pounding heart or sweaty palms' },
      { term: 'cognitive anxiety', means: 'anxiety in the mind, such as worry and doubts' },
      { term: 'choking', means: 'performing worse under pressure than one’s skill would predict' },
      { term: 'zone of optimal functioning', means: 'an individual athlete’s own best range of arousal' },
      { term: 'attentional focus', means: 'where attention goes: broad or narrow, internal or external' },
    ],
    homework: {
      deed: 'Check your pulse and your focus at three moments in one day',
      how: 'At three points today (calm, before something stressful, after a workout), count your pulse for 15 seconds and multiply by 4. Write the number and one word for how you felt. Notice what kind of attention you were using. 15 minutes total.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin204-3',
    title: 'Confidence and a first look at mental skills',
    minutes: 13,
    goals: [
      'Name the four sources of self-efficacy and rank the strongest',
      'Tell confidence from hype and from overconfidence',
      'Describe self-talk, imagery and breathing as skills that can be trained',
    ],
    steps: [
      {
        say: 'Today: confidence. Not hype or swagger, but the belief that you can do the specific thing the moment asks. Then a first look at mental skills.',
        board: {
          title: 'Lesson 3: Confidence and Mental Skills',
          lines: [
            'Self-efficacy and its four sources',
            'Evidence, not hype',
            'Self-talk, imagery and breathing: a first look',
          ],
        },
      },
      { say: 'Albert Bandura named it self-efficacy: your belief that you can carry out a particular task. It is specific: sure of the serve, unsure of the volley.' },
      { say: 'It matters because people with higher self-efficacy choose harder tasks, try harder and bounce back faster from mistakes.' },
      {
        say: 'Bandura found four sources, and they are not equal.',
        board: {
          title: 'Four sources of self-efficacy',
          lines: [
            '1. Mastery experiences: I did it before (strongest)',
            '2. Vicarious experience: I saw someone like me do it',
            '3. Verbal persuasion: a credible person believes in me',
            '4. Body and mood: my body feels ready, not scared',
          ],
        },
      },
      { say: 'Mastery is strongest because it is real evidence. Watching a similar person helps next. Praise helps only if it comes from someone credible.' },
      {
        check: {
          ask: 'A nervous beginner watches a classmate of her own level swim a length and finish. Which source of confidence does that mostly provide?',
          replies: ['Mastery experience', 'Vicarious experience', 'Verbal persuasion', 'Physiological state'],
          right: 1,
          why: 'Seeing someone similar do it, “if she can, I can,” is vicarious experience. It works best when the model is close to your own level, not a champion.',
        },
      },
      { say: 'Coaches use that. They arrange small wins, show peers succeeding, give honest praise, and teach players to read a racing heart as readiness.' },
      { say: 'Confidence is not hype. Hype fades the moment something goes wrong. Evidence stays. Real confidence is built from things you actually did in training.' },
      {
        say: 'There is a sweet spot between too little and too much.',
        board: {
          title: 'Confidence in the middle',
          lines: [
            'TOO LOW: avoids risks, gives up early',
            'JUST RIGHT: realistic, builds on evidence, still works hard',
            'TOO HIGH: skips preparation, ignores weaknesses',
            'Fix low with small wins; fix high with honest feedback.',
          ],
        },
      },
      { say: 'One simple tool is an evidence log. After each practice, write down one thing you did well. Read it before a game. It is a list of real proof.' },
      { say: 'Now a first look at mental skills: goal setting, which you have met, plus self-talk, imagery, breathing and routines. SPSY 301 teaches them in depth.' },
      {
        say: 'Self-talk is the words you say to yourself. It comes in two main kinds, and studies suggest each helps with different tasks.',
        board: {
          title: 'Self-talk',
          lines: [
            'INSTRUCTIONAL: “elbow up,” “smooth toss”',
            '   (helps precise skills)',
            'MOTIVATIONAL: “keep going,” “I’ve got this”',
            '   (helps strength and endurance)',
            'Replace a bad thought. Do not just try to ban it.',
          ],
        },
      },
      { say: 'Why replace instead of ban? Try not to think of a white bear. You just did. “Don’t double fault” plants it. “Smooth toss” gives the mind a job.' },
      {
        check: {
          ask: 'A free throw shooter thinks, “Don’t miss, don’t miss.” Which replacement is the best instructional cue?',
          replies: ['“I’m terrible at this”', '“Just relax”', '“Knees, follow through”', '“Whatever happens”'],
          right: 2,
          why: 'It tells her what to do, in few words. Banning the bad thought leaves a gap. A short cue about the movement fills it.',
        },
      },
      { say: 'Imagery means rehearsing a skill in your mind, with as many senses as you can. It works best as a supplement to real practice, never a replacement.' },
      { say: 'Breathing is the quickest way to calm the body: a slow breath out takes the edge off the pounding heart. You will practice exactly how in SPSY 301.' },
      {
        lab: {
          title: 'Talking back to a thought',
          at: 0,
          intro: 'Come to the demonstration table. Jasper reads a thought a player had. Together you will rebuild it into a cue that helps.',
          steps: [
            {
              do: 'Read the player’s thought',
              see: 'A freshman at the free throw line thinks: “Everyone is watching. If I miss, we lose and it is my fault.” Her shoulders rise. She rushes the shot and it hits the front of the rim.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is wrong with that thought?',
              replies: [
                'It points her attention at the crowd and the result, not the shot',
                'It is too positive',
                'It uses too many words for her to think',
              ],
              right: 0,
              why: 'It aims her attention at things she cannot control: the crowd and the outcome. The shot itself is the only part she can act on.',
            },
            {
              do: 'Choose a better cue',
              ask: 'Which replacement works best?',
              replies: [
                '“Breathe out, bend, follow through.”',
                '“I have to make this.”',
                '“Don’t think about the crowd.”',
              ],
              right: 0,
              why: 'It names three things to do, in order, and none of them is about the result. “Don’t think about the crowd” makes her think of the crowd.',
            },
            {
              do: 'Run the next free throw',
              see: 'She breathes out, bends her knees and follows through. The ball drops through. Jasper writes the cue on a card for her bag.',
            },
          ],
          record: 'In your own words: what makes a good cue different from a command to stop thinking?',
          after: 'That swap, from outcome worry to a cue about the movement, is the heart of most self-talk work.',
        },
      },
      {
        note: {
          prompt: 'Write about a time you were confident and a time you were not. Which of the four sources was present or missing?',
          example: 'I felt sure before the quiz because I had done all the practice problems (mastery). Before the interview I had no model to look at.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A confidence plan',
          kind: 'write',
          prompt: 'Pick a skill you want to feel more sure about. Write a short plan with one action for each of the four sources: mastery, a model to watch, someone to encourage you, and your body or mood.',
          starter: 'I will just believe in myself more.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Mastery action (practice, reps, a log)', uses: '\\b(practice|reps?|drill|log|record|rehears)\\w*', flags: 'i' },
            { name: 'A model to watch', uses: '\\b(watch|video|teammate|model|observe)\\w*', flags: 'i' },
            { name: 'Someone to encourage you', uses: '\\b(coach|friend|teacher|mentor|encourag|feedback)\\w*', flags: 'i' },
            { name: 'Body or mood', uses: '\\b(breath|sleep|warm|stretch|music|relax|calm)\\w*', flags: 'i' },
          ],
          hints: [
            'One sentence a source. Start with the strongest: something you can practice and record.',
            'For the model: a person like you, or a video of someone near your level.',
            'For the body: sleep, a warm-up, breathing or music before you start.',
          ],
          solution: 'I want to feel sure about my first serve. Mastery: I will hit 30 first serves after every practice and write down how many go in. Model: I will watch a video of a player at my level and notice her toss. Encouragement: I will ask my coach for one honest strength each week. Body: I will take three slow breaths and warm up my shoulder before every match.',
          review: 'A good plan names one concrete action for each of the four sources of self-efficacy: a mastery experience such as logged practice, a model to watch, honest encouragement from a credible person, and a way to prepare the body and mood.',
          after: 'That plan is built from evidence, not wishes. It is the kind of plan a sport psychologist would write with you.',
        },
      },
    ],
    recap: [
      'Self-efficacy is the belief you can do a specific task. It comes from mastery, models, credible persuasion and how your body feels.',
      'Mastery experience is the strongest source. Confidence built on evidence lasts; hype does not.',
      'Self-talk can be instructional or motivational. Replace a harmful thought with a cue, instead of trying to ban it.',
      'Imagery and breathing are trainable skills too. You will practice them in SPSY 301.',
    ],
    words: [
      { term: 'self-efficacy', means: 'belief that you can carry out a specific task' },
      { term: 'mastery experience', means: 'succeeding at something yourself, the strongest source of confidence' },
      { term: 'vicarious experience', means: 'watching someone similar succeed' },
      { term: 'verbal persuasion', means: 'encouragement from someone credible' },
      { term: 'self-talk', means: 'the words you say to yourself, aloud or silently' },
      { term: 'imagery', means: 'rehearsing a skill or situation in the mind using the senses' },
      { term: 'evidence log', means: 'a written list of things you did well, used to build real confidence' },
    ],
    homework: {
      deed: 'Start a five-day evidence log for one skill',
      how: 'Pick a skill, sport or study task. For five days, write down one thing you did well, in one line. On day five, read all five lines and write which of the four sources of confidence each one gave you. 10 minutes a day.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin204-4',
    title: 'Exercise adherence and team dynamics',
    minutes: 14,
    goals: [
      'Use the stages of change to match help to where a person is',
      'Write an if-then plan that makes an exercise habit more likely',
      'Describe how teams form, bond and lose effort in a group',
    ],
    steps: [
      {
        say: 'Last lesson of the class, and it covers two big questions: why do people quit exercise, and how do groups of people turn into teams?',
        board: {
          title: 'Lesson 4: Adherence and Team Dynamics',
          lines: [
            'Stages of change',
            'If-then plans and habits',
            'Team stages and cohesion',
            'Social loafing',
          ],
        },
      },
      { say: 'Every gym owner knows this problem: many studies find a large share of people who start an exercise program drop out within about six months.' },
      { say: 'It is rarely about knowledge. People know exercise is good for them. It is the gap between knowing and doing, and sport psychology has tools for it.' },
      {
        say: 'The transtheoretical model, from James Prochaska, says people move through stages. Different stages need different help.',
        board: {
          title: 'The stages of change',
          lines: [
            '1. Precontemplation: not planning to change',
            '2. Contemplation: thinking about it, unsure',
            '3. Preparation: getting ready, small steps',
            '4. Action: doing it, for under six months',
            '5. Maintenance: kept up for six months or more',
          ],
        },
      },
      { say: 'Push a precontemplator with a big plan and they dig in. Ask a contemplator what worries them. Give a preparer a small first step. Plan for slips.' },
      {
        check: {
          ask: 'A friend says, “I keep meaning to join a gym, but I’m not sure I’d stick with it.” Which stage is that?',
          replies: ['Precontemplation', 'Contemplation', 'Action', 'Maintenance'],
          right: 1,
          why: 'She is thinking about it and torn. Contemplators need to talk through the pros and cons and what would make it doable, not a pushy plan.',
        },
      },
      { say: 'Habits help. In one well-known study, a new daily behavior took about 66 days on average to feel automatic, with a huge range between people.' },
      {
        say: 'One of the best tools is an if-then plan, called an implementation intention. It ties a behavior to a cue.',
        board: {
          title: 'If-then plans',
          lines: [
            'Not: “I’ll exercise more.”',
            'Yes: “If it is 7 AM on Monday, then I put on my shoes',
            '   and walk for 20 minutes.”',
            'A time, a place and an action. The cue starts it.',
            'Pair it with a backup: “If it rains, then I use the stairs.”',
          ],
        },
      },
      { say: 'Remember the needs from lesson 1. People stick with activities they chose, feel able to do and share with others. Enjoyment predicts adherence.' },
      { say: 'Now teams. Bruce Tuckman described how groups develop: forming, storming, norming and performing, with adjourning added later when it ends.' },
      {
        say: 'Here is what each stage looks like on a new team.',
        board: {
          title: 'Tuckman’s team stages',
          lines: [
            'FORMING: polite, unsure, looking to the coach',
            'STORMING: roles and status are tested; friction',
            'NORMING: standards settle; trust grows',
            'PERFORMING: the team works as one',
            'ADJOURNING: it ends: wrap up, mark it, say thanks',
          ],
        },
      },
      { say: 'Storming is normal. Coaches who panic and try to skip it can stall the team. Clear roles and fair rules help it pass.' },
      {
        say: 'Albert Carron studied team cohesion, how much a team sticks together. It has two parts, and the link to winning is real.',
        board: {
          title: 'Cohesion',
          lines: [
            'TASK cohesion: we are committed to the same goal',
            'SOCIAL cohesion: we like and trust each other',
            'Both are linked to better performance',
            'Task cohesion often shows the stronger link',
            'Success also builds cohesion: it works both ways.',
          ],
        },
      },
      {
        check: {
          ask: 'A team’s players are close friends but argue about what the team is even trying to achieve. Which kind of cohesion is weak?',
          replies: ['Social cohesion', 'Task cohesion', 'Neither', 'Both'],
          right: 1,
          why: 'The friendships are strong, so social cohesion is fine. They do not share a goal, so task cohesion is low. A shared goal is what drives performance; liking each other is not enough.',
        },
      },
      { say: 'And a danger. Social loafing is the tendency to put in less effort in a group than alone. Ivan Steiner’s formula for what a group produces is simple.' },
      {
        lab: {
          title: 'Fixing a loafing tug-of-war team',
          at: 1,
          intro: 'Come to the whiteboard. Jasper sketched a tug-of-war team that pulls less than it should. Work out why, and fix it.',
          steps: [
            {
              do: 'Read the problem',
              see: 'Four players each pull 100 pounds alone on a scale. Together on the rope, the team pulls 340 pounds, not 400. Jasper writes: “actual = potential − process losses.” (Made-up numbers; real studies find the same pattern.)',
            },
            {
              do: 'Name the problem',
              ask: 'What is happening on the rope?',
              replies: [
                'Social loafing and poor timing: effort and coordination are lost in the group',
                'They are simply tired',
                'They need more team spirit and nothing else',
              ],
              right: 0,
              why: 'Their solo pulls show what each can do. The team pulls less than the sum, so something is lost in the group: effort, timing or both.',
            },
            {
              do: 'Choose a fix',
              ask: 'Which fix is most likely to cut loafing?',
              replies: [
                'Give the team one combined time and one reward',
                'Measure and post each player’s own pull every practice',
                'Tell them to try harder',
              ],
              right: 1,
              why: 'When individual contributions are visible and measured, people can no longer hide in the group. One group score makes hiding easier.',
            },
            {
              do: 'Check a week later',
              see: 'With each pull posted and a count so everyone heaves together, the team pulls 375 pounds. Some loss remains, which is normal, but the gap has shrunk from 60 pounds to 25.',
            },
          ],
          record: 'In your own words: why does making each person’s effort visible reduce loafing?',
          after: 'No team gets back all of its potential. A good coach shrinks the loss.',
        },
      },
      {
        solve: {
          title: 'Potential and process loss',
          prompt: 'Imagine a team of five where each player alone could contribute 20 points of effort, so potential is 100. Coordination and loafing cost 15% of that. What is the actual team output?',
          answer: 85,
          unit: 'points',
          hints: [
            'Potential is 5 × 20.',
            'Process loss is 15% of 100.',
            'Actual = 100 − 15.',
          ],
          solution: 'Potential = 5 × 20 = 100. Process loss = 15% of 100 = 15. Actual = potential − process losses = 100 − 15 = 85 points. These are made-up numbers to show the idea, not data.',
          after: 'The formula tells a coach where to look: raise potential with better players, or shrink the loss with clearer roles and visible effort.',
        },
      },
      {
        note: {
          prompt: 'Think of a habit you want to build. Which stage of change are you in, and what is one small if-then plan you could try?',
          example: 'Preparation. If it is 6:30 PM on weekdays, then I change into my shorts and walk for 15 minutes.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Help a friend start exercising',
          kind: 'write',
          prompt: 'A friend wants to start running but keeps putting it off. Write what you would say or do: name her stage, give one small step, and write an if-then plan with a backup for bad weather.',
          starter: 'Just get up and run every day, it is easy.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Names her stage', uses: '\\b(contemplat|preparation|precontemplat|stage)\\w*', flags: 'i' },
            { name: 'Has an if-then plan', uses: '\\bif\\b[^.]{3,}\\bthen\\b', flags: 'i' },
            { name: 'Includes a backup for weather or a missed day', uses: '\\b(rain|weather|backup|instead|miss(ed)?)\\b', flags: 'i' },
            { name: 'Does not say “just”', lacks: '\\bjust\\b', flags: 'i' },
          ],
          hints: [
            'She is thinking about it but has not started, so name her stage in your own words.',
            'Make the first step tiny: ten minutes, near her door.',
            'Write the plan as: “If it is [time/place], then I [action].” Then add one more if-then for rain.',
          ],
          solution: 'She is in the preparation stage: she wants to run and needs a small first step. I would suggest ten minutes of easy jogging. Her plan: if it is 7 AM on Monday, Wednesday and Friday, then she laces up and runs around the block. If it rains, then she does ten minutes of stairs inside instead. We can check in on Sunday.',
          review: 'A good answer names a plausible stage, proposes a tiny first step instead of a big plan, writes at least one if-then with a time and action, and gives a backup for the obstacle most likely to derail it.',
          after: 'Small, specific and planned for the rainy day. That is how a habit starts to stick.',
        },
      },
    ],
    recap: [
      'People move through stages of change. Match your help to the stage: ask, plan small, support, then guard against slips.',
      'An if-then plan ties an action to a time and place. Enjoyment, choice and support also help people stick with exercise.',
      'Teams develop through forming, storming, norming and performing. Storming is normal.',
      'Task and social cohesion both help. Social loafing shrinks when each person’s effort is visible and roles are clear.',
    ],
    words: [
      { term: 'adherence', means: 'sticking with an exercise program over time' },
      { term: 'stages of change', means: 'five steps people pass through when changing a behavior, from not planning to maintaining it' },
      { term: 'implementation intention', means: 'an if-then plan that links a cue to an action' },
      { term: 'cohesion', means: 'how strongly a team sticks together, around the task or socially' },
      { term: 'storming', means: 'the stage when a new team’s roles and status are tested' },
      { term: 'social loafing', means: 'putting in less effort in a group than when alone' },
      { term: 'process loss', means: 'the part of a team’s potential lost to poor coordination or effort' },
    ],
    homework: {
      deed: 'Write an if-then plan for one habit and try it for three days',
      how: 'Choose a small health habit. Write one if-then plan with a time, place and action, and a backup plan. Try it for three days. Each night, tick whether it happened and note what got in the way. 10 minutes of setup, then a minute a day.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin204-5',
    title: 'Diagnosing motivation in real cases',
    minutes: 13,
    goals: [
      'Run a five-step routine to diagnose why an athlete’s motivation is slipping',
      'Rewrite controlling coaching language so it supports autonomy and keeps the standard',
      'Test a goal against five questions and work out the pace it needs',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. You know the theories. Now we use them on real people, the way a coach does on a Tuesday afternoon with a messy story.',
        board: {
          title: 'Lesson 5: Diagnosing Motivation',
          lines: [
            'Listen first: what are the exact words?',
            'Scan the three needs',
            'Check the orientation: task or ego',
            'Fix the goal, then check your own work',
          ],
        },
      },
      { say: 'Meet Diego, a freshman runner on a scholarship. He tells the trainer: “I dread practice. Coach just tells me what to do and threatens my spot.”' },
      {
        say: 'Here is the routine. Five steps, in order. The first one is the one beginners skip.',
        board: {
          title: 'A five-step routine',
          lines: [
            '1. LISTEN: write down the exact words used',
            '2. NEEDS: autonomy, competence, relatedness. Which is low?',
            '3. ORIENTATION: task words or ego words?',
            '4. GOALS: is each one in the person’s control?',
            '5. ACT: change one thing, then look again',
          ],
        },
      },
      { say: 'Step one for Diego. His words are “dread,” “tells me” and “threatens.” Those are the evidence. Do not jump to “he’s lazy.” Work from what he said.' },
      {
        check: {
          ask: 'Diego says the coach “tells me what to do and threatens my spot.” Which need is most clearly hurt?',
          replies: ['Relatedness', 'Autonomy', 'Competence', 'None of the three'],
          right: 1,
          why: 'Orders and threats take away choice. That is control, and control is the opposite of autonomy. Dread is what many people feel when practice feels forced.',
        },
      },
      { say: 'Controlling words sound like must, have to, should and “or else.” Autonomy-supportive words give a reason and a real choice inside the plan.' },
      { say: 'Why does this matter for results? Because an athlete who feels pushed often does the minimum. One who feels the work is hers puts in more.' },
      {
        say: 'Notice that supportive does not mean soft. The standards stay. What changes is how the coach says it.',
        board: {
          title: 'Controlling vs supportive',
          lines: [
            'Controlling: “Do it because I said so.”',
            'Supportive: “Here is why it helps. You pick the order.”',
            'Controlling: “Miss again and you sit.”',
            'Supportive: “What got in the way? Let’s fix that.”',
            'Same rules. Different tone, reasons and choices.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence from a coach is the most autonomy-supportive?',
          replies: [
            'Run the hills. No questions.',
            'We run hills today to build strength for the last mile. Hills or intervals first?',
            'You’d better not skip another long run.',
            'Everyone does the same workout, always.',
          ],
          right: 1,
          why: 'It gives a reason and a choice while keeping the workout. The others rely on pressure or take away all choice.',
        },
      },
      { say: 'Good. Keep the routine in mind, because the next case looks different.' },
      { say: 'Second case. Priya lifts for fun. She says, “I lifted ten pounds less than the woman next to me. I’m a failure.” What do you hear?' },
      { say: 'That is an ego orientation: success means beating the person next to her. Give her a different yardstick, her own numbers from last month.' },
      {
        say: 'Before you fix anything, learn the mistakes people make at this stage. All of them are common, and all of them can be caught.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Treating all rewards as bad (they are not)',
            'Praising talent (“so gifted”) instead of effort and method',
            'Piling five goals on at once',
            'A goal with no date and no way to see progress',
            'Fixing what you assumed, not what you heard',
          ],
        },
      },
      {
        check: {
          ask: 'Priya lifts 5 pounds more than last month. Which comment best supports a task focus?',
          replies: [
            'You’re naturally strong.',
            'You’re stronger than most people here.',
            'Five pounds up on your own best. What did you change in your setup?',
          ],
          right: 2,
          why: 'It compares her with her own past and praises something she did and can repeat. Praise of effort and method tends to support persistence better than praise of talent.',
        },
      },
      {
        say: 'Step four is the goal check. Run every goal through five questions. If one fails, fix that part and test again.',
        board: {
          title: 'The goal check',
          lines: [
            'SPECIFIC: a number or a clear action',
            'MINE: I control it by my own effort',
            'HARD BUT POSSIBLE: a stretch, not a fantasy',
            'DATED: I know when I look at it again',
            'VISIBLE: I can see my progress in a log',
          ],
        },
      },
      {
        lab: {
          title: 'Diagnose two athletes',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has put Diego’s and Priya’s cases up as notes. Let’s run the routine on both.',
          steps: [
            {
              do: 'Read Diego’s note',
              ask: 'Diego’s words: “dread, tells me, threatens.” What is the best first move for the coach?',
              replies: [
                'Give Diego a motivational speech',
                'Keep the plan but explain the reasons and offer choices',
                'Take away his scholarship',
                'Tell him to stop comparing himself',
              ],
              right: 1,
              why: 'The need that is hurt is autonomy. Reasons and choices feed it without lowering the standard. A speech or a threat changes nothing about control.',
            },
            {
              do: 'Read Priya’s note',
              ask: 'Priya: “Ten pounds less than the woman next to me. I’m a failure.” Which yardstick should replace hers?',
              replies: [
                'The best lifter in the gym',
                'Her own lifts last month',
                'The gym’s record board',
              ],
              right: 1,
              why: 'Her own history is under her control and shows real progress. Another person’s lift is not hers to change.',
            },
            {
              do: 'Test Diego’s goal',
              ask: 'His goal is “run faster this year.” Which part of the goal check does it fail?',
              replies: ['Mine', 'Specific and dated', 'Hard but possible'],
              right: 1,
              why: 'It has no number and no date. “Run the 5K in 23:30 by the end of the semester” is specific and dated, and he can see it in his race times.',
            },
            {
              do: 'Write the note on the board',
              see: 'You write: “Diego: autonomy low. Fix: reasons plus choice, goal to 23:30 in 12 weeks. Priya: ego focus. Fix: her own log. Look again in two weeks.”',
            },
          ],
          record: 'In your own words: which of the five steps would you most likely skip, and what would it cost?',
          after: 'Notice step five: you change one thing and look again. You are testing, not guessing.',
        },
      },
      {
        solve: {
          title: 'The pace a goal needs',
          prompt: 'Diego runs a 5K in 24:30 now. His goal is 23:30 in 12 weeks. If he improves by the same amount each week, how many seconds must he improve per week?',
          answer: 5,
          unit: 'seconds a week',
          hints: [
            '24:30 to 23:30 is exactly one minute. How many seconds is that?',
            'One minute is 60 seconds. Spread it over 12 weeks.',
            '60 ÷ 12 = 5.',
          ],
          solution: 'The gap is 24:30 − 23:30 = 1:00 = 60 seconds. Over 12 weeks, 60 ÷ 12 = 5 seconds per week.',
          after: 'Five seconds a week is a goal he can picture. That is what “visible” means.',
        },
      },
      {
        solve: {
          title: 'Is he on pace?',
          prompt: 'At week 9 Diego runs 23:55. He started at 24:30, and the plan needs 5 seconds of improvement a week. By how many seconds is he behind the plan at week 9?',
          answer: 10,
          unit: 'seconds',
          hints: [
            'First find how much he has improved: 24:30 minus 23:55.',
            'He has improved 35 seconds. The plan needs 9 × 5 = 45 by week 9.',
            '45 − 35 = 10.',
          ],
          solution: 'Improvement so far = 24:30 − 23:55 = 35 seconds. The plan needs 9 weeks × 5 = 45 seconds. Behind by 45 − 35 = 10 seconds.',
          after: 'Ten seconds behind with three weeks to go is a conversation, not a crisis. A coach adjusts the plan, not the person.',
        },
      },
      {
        explain: {
          ask: 'A new coach worries that giving players choices means lowering standards. Explain what you would tell her.',
          look: ['standard', 'choice', 'reason', 'autonomy', 'tone'],
          model: 'Supporting autonomy does not drop the standard. The workout and the rules stay. The coach explains why they matter and gives small, real choices inside the plan. That tends to raise effort because the work feels like the player’s own.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Diagnose in order: listen to the exact words, scan the three needs, check orientation, test the goals, change one thing.',
      'Controlling language (must, or else) hurts autonomy. Reasons and real choices help, and the standard stays.',
      'Give an ego-focused athlete a task yardstick, such as her own numbers from last month.',
      'A goal passes when it is specific, mine, hard but possible, dated and visible. Divide the gap by the weeks to find the pace.',
    ],
    words: [
      { term: 'autonomy-supportive', means: 'coaching that gives reasons and real choices inside a plan' },
      { term: 'controlling language', means: 'words of pressure: must, have to, or else' },
      { term: 'yardstick', means: 'what a person measures success against' },
      { term: 'pace (of a goal)', means: 'the steady progress per week needed to reach a goal on time' },
    ],
    homework: {
      deed: 'Diagnose a real motivation slump with the five steps and fix one goal',
      how: '1. Think of a time you or someone you know lost motivation (a sport, class or habit). 2. Write the exact words used, as best you remember. 3. Name which of autonomy, competence or relatedness was low. 4. Take one goal from that situation and test it with the five goal-check questions. 5. Rewrite it so it passes, with a number and a date. Save it as a one-page note. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin204-6',
    title: 'Finding your zone from your own data',
    minutes: 14,
    goals: [
      'Keep a simple arousal and performance log and read the averages from it',
      'Match somatic and cognitive anxiety to the help that fits each',
      'Name the kind of attention a moment calls for and avoid common coaching mistakes',
    ],
    steps: [
      {
        say: 'Last unit you learned that every athlete has a zone. Today you find one from data, not guesses. Let’s use Mia again.',
        board: {
          title: 'Lesson 6: Finding the Zone',
          lines: [
            'Log arousal and performance together',
            'Read averages, not single days',
            'Match the help to the kind of anxiety',
            'Match the attention to the moment',
          ],
        },
      },
      { say: 'Mia says she serves best when she is “ready but loose.” That is a feeling. A coach would like a number. A number can be tracked and compared.' },
      {
        say: 'The tool is a simple log. Before each match, she rates her arousal from 1 to 10. After, she writes down one performance number.',
        board: {
          title: 'The zone log',
          lines: [
            'Before: arousal 1 (flat) to 10 (wired)',
            'After: one number, such as first-serve %',
            'Also note: sleep, food, anything odd',
            'One row per match. Aim for ten or more rows.',
            'Do not change the scale halfway through.',
          ],
        },
      },
      { say: 'Why ten rows? One match tells you almost nothing. Luck, the opponent and the weather all push the number around. Patterns need a pile of rows.' },
      {
        check: {
          ask: 'After three matches Mia says, “I know my zone now.” What is the best reply from the coach?',
          replies: [
            'Great, we are done collecting data',
            'Three is a start. Keep logging; patterns firm up with ten or more',
            'Arousal has no zone in tennis',
          ],
          right: 1,
          why: 'Three rows can be mostly luck. More rows make the average more trustworthy, though it is still a guide and not proof.',
        },
      },
      { say: 'The log is a tool for noticing, and it gets stronger when the same person fills it in the same way each time. Keep the scale fixed.' },
      {
        say: 'Here is Mia’s log after six matches. Group the rows by arousal level, average each group and see where her best play sits.',
        board: {
          title: 'Mia’s log: first-serve %',
          lines: [
            'Arousal 3: 50    Arousal 4: 56',
            'Arousal 5: 63    Arousal 5: 61',
            'Arousal 7: 54    Arousal 8: 48',
            'Best rows sit at 4 to 5. Tight rows at 7 to 8.',
            'Her zone looks like 4 to 5, so far.',
          ],
        },
      },
      {
        solve: {
          title: 'The average at arousal 5',
          prompt: 'Mia’s two matches at arousal 5 had first-serve percentages of 63 and 61. What was her average first-serve % at arousal 5?',
          answer: 62,
          unit: 'percent',
          hints: [
            'Add the two matches together.',
            '63 + 61 = 124.',
            'Divide by 2.',
          ],
          solution: 'Average = (63 + 61) ÷ 2 = 124 ÷ 2 = 62%.',
          after: 'Good. An average of grouped rows is the heart of reading your own log.',
        },
      },
      {
        solve: {
          title: 'Zone against tight',
          prompt: 'Her three matches at arousal 4 to 5 scored 56, 63 and 61 (average 60). Her two matches at arousal 7 to 8 scored 54 and 48 (average 51). How many percentage points better is she in the 4 to 5 zone?',
          answer: 9,
          unit: 'percentage points',
          hints: [
            'The averages are 60 and 51.',
            'Subtract the lower from the higher.',
            '60 − 51 = 9.',
          ],
          solution: 'Averages: (56 + 63 + 61) ÷ 3 = 60 and (54 + 48) ÷ 2 = 51. The difference is 60 − 51 = 9 percentage points.',
          after: 'Nine points is a useful signal. With only six rows it is still a hint, so she keeps logging.',
        },
      },
      { say: 'Notice what we did not claim. We did not say arousal 5 causes her good serves. We said the two go together in her data. That is an honest claim.' },
      { say: 'A zone tells her where to aim. The next question is what to do when she is outside it, and that depends on what kind of anxiety she feels.' },
      { say: 'Now anxiety. Remember the two kinds. The match between kind and help is where coaches earn their keep.' },
      {
        say: 'A mismatch wastes time. A deep breath will not quiet a worry thought much, and a pep word will not slow a pounding heart much.',
        board: {
          title: 'Match the help',
          lines: [
            'BODY (somatic): racing heart, cold hands, tight muscles',
            '   Try slow breathing, easy movement, loosening up',
            'MIND (cognitive): “what if I fail?” thoughts',
            '   Try a short cue word, a plan, a focus target',
            'Many athletes have both. Treat what you see first.',
          ],
        },
      },
      {
        check: {
          ask: 'Before a race a runner’s thoughts are calm, but her hands are cold and her heart is pounding. What fits best?',
          replies: [
            'A list of positive thoughts',
            'Slow breathing and loosening up the body',
            'Telling her to stop being nervous',
            'A longer warm-up of worrying',
          ],
          right: 1,
          why: 'Her trouble is in the body, so a body tool fits. Telling someone to stop being nervous rarely works and can add worry on top.',
        },
      },
      { say: 'One more mistake. “Just calm down” is the most common coaching line, and it rarely works. It also tells the athlete her feelings are wrong.' },
      { say: 'Attention works the same way. The skill is moving to the right focus at the right moment, and then moving again.' },
      {
        say: 'A few moments, four foci. Say the type out loud before you read the answer.',
        board: {
          title: 'Four moments, four foci',
          lines: [
            'Free throw, eyes on the rim: narrow-external',
            'Mile 18, checking breathing and legs: narrow-internal',
            'Midfielder scanning the field: broad-external',
            'Coach planning halftime changes: broad-internal',
            'Wrong focus for the moment = trouble.',
          ],
        },
      },
      {
        check: {
          ask: 'A tennis player stares at the scoreboard and her own nerves while the opponent’s toss goes up. What is the problem?',
          replies: [
            'Her focus is on the wrong things when the moment needs narrow-external, on the ball',
            'Her focus is perfect',
            'She has too little arousal',
          ],
          right: 0,
          why: 'In the moment before a return, attention belongs on the ball and the opponent. Time spent on the scoreboard and her own feelings is time not spent on the toss.',
        },
      },
      {
        lab: {
          title: 'Reading a log at the table',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has laid out a sheet from a swimmer’s log. Let’s read it like a coach.',
          steps: [
            {
              do: 'Read the first column',
              see: 'Arousal ratings for 8 meets: 4, 5, 5, 6, 7, 8, 5, 9. Times: slower on the high-arousal days, fastest on the 5s.',
            },
            {
              do: 'Find the best day',
              ask: 'Her fastest swims came at arousal 5 on three days. Which statement fits?',
              replies: [
                'Her zone looks near 5, pending more data',
                'Her zone is exactly 5 forever',
                'Arousal does not matter to swimmers',
              ],
              right: 0,
              why: 'The pattern points near 5, but a few rows are a hint. Say “looks like” until the pile is bigger.',
            },
            {
              do: 'Check the other notes',
              see: 'On the 9 she wrote: slept 4 hours; skipped breakfast; coach yelled in the warm-up. She might also be tired and hungry, not only too wound up.',
            },
            {
              do: 'Choose the next step',
              ask: 'What should she do before drawing a firm conclusion?',
              replies: [
                'Stop logging',
                'Log more meets and note sleep and food for each',
                'Change her scale to 1–100',
              ],
              right: 1,
              why: 'Other things move her times too. More rows and notes let her separate arousal from sleep and food. Changing the scale would break the comparison.',
            },
          ],
          record: 'In your own words: why is “looks like” better than “is” when reading a short log?',
          after: 'That is careful reading: a number, a pile of rows and a small claim.',
        },
      },
      {
        note: {
          prompt: 'List two coaching mistakes from this lesson and how you would catch yourself making each.',
          example: 'Telling everyone to calm down: ask each player what her best match felt like first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A zone log pairs a before-rating of arousal with one performance number. Ten or more rows make a pattern; three do not.',
      'Group rows by arousal, average each group and compare. Say “looks like” until the pile is large.',
      'Match help to the kind of anxiety: body tools for somatic, cue words and plans for cognitive.',
      'Name the focus a moment needs (narrow or broad, internal or external) and train moving between them.',
    ],
    words: [
      { term: 'zone log', means: 'a record pairing arousal ratings with performance numbers' },
      { term: 'sample size', means: 'how many rows of data you have; more rows, firmer patterns' },
      { term: 'somatic anxiety', means: 'anxiety felt in the body' },
      { term: 'cognitive anxiety', means: 'anxiety felt as worry thoughts' },
      { term: 'attentional focus', means: 'where attention is placed, narrow or broad, inside or outside' },
    ],
    homework: {
      deed: 'Start a zone log: rate arousal and write one performance number three times',
      how: '1. Pick something you do and can score: free throws made, minutes of a run, pages studied, a game score. 2. Make a small table with columns: date, arousal 1–10 before, score after, one note (sleep, food, mood). 3. Fill it in on three different days. 4. After the third row, write one sentence starting “So far it looks like…” and do not claim more. 20 minutes across the week.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin204-7',
    title: 'Self-talk audits and evidence logs',
    minutes: 13,
    goals: [
      'Audit a stretch of self-talk and sort each thought by type',
      'Rewrite a harmful thought as a short, credible cue',
      'Read an evidence log and name the source of each entry',
    ],
    steps: [
      {
        say: 'Confidence is not a mood. It is a skill with a few moving parts. Today we practice two of them: how you talk to yourself and how you build proof.',
        board: {
          title: 'Lesson 7: Self-talk and Evidence',
          lines: [
            'Audit: write the thoughts down',
            'Sort them: helpful or harmful',
            'Rewrite as a cue, not a slogan',
            'Read the evidence log for its sources',
          ],
        },
      },
      { say: 'Listen to Mia during a changeover. “Don’t double fault. Don’t double fault. I always choke on break points.” How many separate thoughts is that?' },
      { say: 'Three. Two are commands about what not to do. One is a prediction about herself. None tells her what to actually do with her body on the next serve.' },
      {
        say: 'An audit slows this down. For a day or two, you write down thoughts in the moment or right after and sort them.',
        board: {
          title: 'The self-talk audit',
          lines: [
            'Write the thought as you heard it',
            'Sort: INSTRUCTION (how to move)',
            '        MOTIVATION (push, calm, energy)',
            '        HARMFUL (a threat, a label, a prediction)',
            'Count how many of each. Keep the counts.',
          ],
        },
      },
      {
        check: {
          ask: 'A swimmer thinks, “Long strokes, kick from the hips.” How would you sort it?',
          replies: ['Harmful', 'Instruction', 'Motivation', 'Not self-talk'],
          right: 1,
          why: 'It tells her what to do with her body. Instructional self-talk helps most with skills that need precision.',
        },
      },
      { say: 'Do this on paper, not in your head. A thought you only half notice is a thought you cannot change.' },
      { say: 'Now the rewrite. Replace a harmful thought with a cue: short, about the next action, and believable. Slogans she does not believe do not stick.' },
      {
        say: 'Here is the pattern. Spot the thought, name its type, write a cue she could say in two seconds.',
        board: {
          title: 'Rewrite a thought',
          lines: [
            'Harmful: “I always choke on break points.”',
            'Cue: “Deep breath. Toss high. Swing through.”',
            'Harmful: “Don’t double fault.”',
            'Cue: “Smooth toss, reach up.”',
            'A cue says what to DO, in a few words.',
          ],
        },
      },
      {
        check: {
          ask: 'Which rewrite is the most credible and useful for a nervous shooter at the free throw line?',
          replies: [
            'I am the best shooter in the world.',
            'I never miss.',
            'Knees bend, eyes on the rim, follow through.',
            'Do not think about missing.',
          ],
          right: 2,
          why: 'It is believable and tells her what to do. “Never miss” is false and breaks the first time she misses. “Don’t think about it” hands the brain the very thing to avoid.',
        },
      },
      { say: 'Why does “Don’t double fault” fail? Because the brain pictures a double fault first. A cue replaces that picture with a movement.' },
      { say: 'Self-talk gets better when it sits on evidence. That is the second tool: the evidence log from Lesson 3, which you now learn to read.' },
      {
        say: 'Each entry came from somewhere. Tag it with one of the four sources of self-efficacy. The tally shows where her confidence comes from.',
        board: {
          title: 'Tagging the sources',
          lines: [
            'MASTERY: I did it myself',
            'VICARIOUS: I watched someone like me do it',
            'PERSUASION: a credible person told me I could',
            'BODY STATE: I felt calm and strong',
            'Mastery entries are the strongest.',
          ],
        },
      },
      {
        solve: {
          title: 'Read the tally',
          prompt: 'Mia’s evidence log after three weeks has 20 entries. 11 are mastery (things she did herself). What percent of her log is mastery?',
          answer: 55,
          unit: 'percent',
          hints: [
            'Percent is the part divided by the whole, times 100.',
            '11 ÷ 20 = 0.55.',
            '0.55 × 100 = 55.',
          ],
          solution: '11 ÷ 20 = 0.55, which is 55%. More than half of her proof comes from her own successes, the strongest source.',
          after: 'If the number were low, she would aim for more small wins she could log herself.',
        },
      },
      {
        say: 'One caution. Confidence belongs to a task: “I can hit my first serve” is not the same as “I can win this match.” Build and log by task.',
      },
      { say: 'If a log is mostly praise, the fix is not more praise. Break the skill into small tasks she can do and log herself. Each success is proof.' },
      {
        check: {
          ask: 'A player logs only things coaches told her: “You’re so talented.” What is the weakness in her log?',
          replies: [
            'It has too many mastery entries',
            'It leans on persuasion and has no mastery entries to back it up',
            'It is perfect',
          ],
          right: 1,
          why: 'Praise helps, but it fades without proof. She needs her own successes in the log so the praise has something to stand on.',
        },
      },
      {
        code: {
          title: 'Rewrite three thoughts',
          kind: 'write',
          prompt: 'Rewrite each thought as a short cue. Write three lines, each starting with “Cue:”.',
          starter: 'Thoughts: “I’m going to blow this.” “Don’t drop the ball.” “Everyone is watching.”',
          tests: [
            { name: 'About 15 to 70 words', words: [15, 70] },
            { name: 'Three cue lines', count: 'cue\\s*:', min: 3, flags: 'i' },
            { name: 'Does not start with “don’t”', lacks: 'cue\\s*:\\s*don[’\']?t', flags: 'i' },
          ],
          hints: [
            'Start each line with Cue: and say what to do.',
            'Use two or three action words, such as “eyes on the ball.”',
            'Avoid beginning a cue with “don’t.”',
          ],
          solution: 'Cue: Deep breath. First move, then the next.\nCue: Eyes on the ball, soft hands.\nCue: Focus on my next step, nothing else.',
          review: 'Each cue should be short, about an action, and believable, not a slogan or a command about what not to do.',
          after: 'These cues are short enough to say in two seconds. You will practice routines like this in SPSY 301.',
        },
      },
      {
        explain: {
          ask: 'Explain why “I am the best player here” is a risky thing to tell yourself before a match.',
          look: ['false', 'evidence', 'credible', 'miss', 'cue'],
          model: 'It is not backed by evidence, so the first mistake can break it. Credible self-talk points at what you can do now, like a cue for the next action, and sits on proof from your own log.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An audit writes thoughts down and sorts them: instruction, motivation or harmful.',
      'Replace a harmful thought with a short, believable cue about the next action. Slogans she does not believe do not last.',
      'Tag each evidence-log entry with its source. Mastery entries are the strongest, and a log full of praise alone is thin.',
      'Confidence belongs to a task. Build it and log it task by task.',
    ],
    words: [
      { term: 'self-talk audit', means: 'writing down and sorting the thoughts you have in a situation' },
      { term: 'cue word', means: 'a short phrase that points attention to the next action' },
      { term: 'credible', means: 'believable to the person saying it' },
      { term: 'task-specific confidence', means: 'confidence about one particular skill or job' },
    ],
    homework: {
      deed: 'Audit one day of self-talk and rewrite your three worst thoughts as cues',
      how: '1. Pick a situation you find hard (a workout, a talk, a test). 2. Write down thoughts you have before and during it, at least six, with a note on the type: instruction, motivation or harmful. 3. Choose the three most harmful. 4. Rewrite each as a cue of five words or fewer that says what to do. 5. Keep the list on your phone or on a card. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin204-8',
    title: 'Matching help to stage and diagnosing a team',
    minutes: 14,
    goals: [
      'Match a person’s stage of change to the kind of help that fits',
      'Repair a weak if-then plan so it has a cue, an action and a backup',
      'Use Steiner’s formula and the two kinds of cohesion to read a team',
    ],
    steps: [
      {
        say: 'Last practice lesson. Two skills: helping one person keep a habit, and reading what is wrong with a group. Both start the same way: ask, then match.',
        board: {
          title: 'Lesson 8: Stage, Plan, Team',
          lines: [
            'Match help to the stage of change',
            'Repair a weak if-then plan',
            'Steiner: actual = potential minus losses',
            'Task cohesion and social cohesion',
          ],
        },
      },
      { say: 'Three people. Ana: “I don’t need exercise.” Ben: “I’d like to, but is it worth it?” Cara: “I walked three mornings this week.” Which stage is each?' },
      {
        say: 'Ana is in precontemplation. Ben is in contemplation. Cara is in action. The help for each is different, and the wrong help can push a person backward.',
        board: {
          title: 'Stage → helpful move',
          lines: [
            'Precontemplation: ask, listen, plant a seed. Do not push.',
            'Contemplation: weigh pros and cons together',
            'Preparation: one small first step, a time and a place',
            'Action: praise it, solve barriers, track it',
            'Maintenance: plan for slips and boredom',
          ],
        },
      },
      {
        check: {
          ask: 'Ben says, “I’d like to start, but I’m not sure it’s worth the time.” What is the best response?',
          replies: [
            'Hand him a six-day program',
            'Ask what he’d gain, what worries him, and what a 10-minute version would look like',
            'Tell him he has no excuse',
            'Agree that exercise is not for him',
          ],
          right: 1,
          why: 'He is torn. Helping him weigh the pros and cons, and shrinking the plan, respects his doubt and moves him toward preparation.',
        },
      },
      { say: 'Notice what the table says not to do. Pushing a person in precontemplation with a big plan often makes them dig in harder.' },
      { say: 'Now plans. Suppose Cara writes: “I’ll exercise more.” Check it against the three parts of a good if-then plan: a cue, an action and a backup.' },
      {
        say: 'A strong plan names when and where, says exactly what she does, and has a backup for the day that goes wrong.',
        board: {
          title: 'Repair a weak plan',
          lines: [
            'Weak: “I’ll exercise more.”',
            'Better: “If it is 7 AM on Tuesday, then I walk 20 min.”',
            'Backup: “If it rains, then I do 10 min on the stairs.”',
            'Cue + action + backup. Each one can be seen.',
            'Start small enough that a bad day cannot stop it.',
          ],
        },
      },
      {
        check: {
          ask: 'Which if-then plan is the strongest?',
          replies: [
            'If I feel motivated, then I work out.',
            'If I get time, then I might run.',
            'If it is Monday after breakfast, then I walk 15 min; if it rains, then stairs.',
            'I will try my best.',
          ],
          right: 2,
          why: 'It has a clear cue, a specific action with a size and a backup. “If I feel motivated” depends on a mood that comes and goes.',
        },
      },
      { say: 'Size matters too. A plan she keeps at ten minutes beats one she drops at sixty. Start small enough that a bad day cannot stop it.' },
      { say: 'Next, groups. Ivan Steiner gave coaches a plain formula: a team’s actual performance equals its potential minus its process losses.' },
      {
        say: 'Process losses are what the group wastes: people not pulling, poor timing, unclear roles, a clash. The fix is to find the loss and shrink it.',
        board: {
          title: 'Steiner’s formula',
          lines: [
            'ACTUAL = POTENTIAL − PROCESS LOSSES',
            'Potential: what the members could do together at best',
            'Losses: loafing, poor timing, unclear roles, conflict',
            'Coaches cannot add talent, but can cut losses.',
          ],
        },
      },
      {
        solve: {
          title: 'How much did the crew lose?',
          prompt: 'Five rowers can each produce 200 watts alone, so the crew’s potential is 1,000 watts. Together they produce 880. What percent of potential was lost?',
          answer: 12,
          unit: 'percent',
          hints: [
            'First find the loss in watts: potential minus actual.',
            '1,000 − 880 = 120 watts lost.',
            '120 ÷ 1,000 = 0.12.',
          ],
          solution: 'Loss = 1,000 − 880 = 120 watts. 120 ÷ 1,000 = 0.12 = 12%. Timing and effort that were not matched cost the crew 12% of what they could do.',
          after: 'Twelve percent is real. Rowing in time is exactly the kind of process loss a coach can shrink.',
        },
      },
      { say: 'One classic process loss is social loafing: in rope-pulling tests, people pulled less in a group than alone. Clear roles and visible effort shrink it.' },
      { say: 'The second tool is cohesion. A team can stick together in two ways, and they are not the same.' },
      {
        say: 'Task cohesion is about working together on the goal. Social cohesion is about liking each other. Some teams have one without the other.',
        board: {
          title: 'Two kinds of cohesion',
          lines: [
            'TASK: we pull toward the same goal and know our roles',
            'SOCIAL: we like each other and enjoy time together',
            'Friends who skip practice: social high, task low',
            'A tight, serious crew who barely talk: task high, social low',
          ],
        },
      },
      {
        check: {
          ask: 'A volleyball club loves its team dinners but misses practices and argues over roles. Which statement fits?',
          replies: [
            'Task cohesion is high',
            'Task cohesion is low while social cohesion is high',
            'Both kinds are low',
            'Cohesion does not apply to clubs',
          ],
          right: 1,
          why: 'They enjoy each other, so social cohesion is high. Missed practice and unclear roles show weak task cohesion, so the coach works on goals and roles.',
        },
      },
      {
        solve: {
          title: 'The adherence rate',
          prompt: 'A new member planned 12 workouts this month and did 9. What percent of her plan did she keep?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Percent kept = done divided by planned.',
            '9 ÷ 12 = 0.75.',
            'As a percent: 75.',
          ],
          solution: '9 ÷ 12 = 0.75 = 75%. A coach would praise the nine and ask about the three, with no blame.',
          after: 'Seventy-five percent beats most plans. The follow-up is about what got in the way of the other three.',
        },
      },
      {
        code: {
          title: 'Repair two if-then plans',
          kind: 'write',
          prompt: 'Repair “I’ll study more” and “I’ll run more.” Write two plans, each with “If … then …” and a backup that also starts with “if”.',
          starter: 'I’ll study more. I’ll run more.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'At least four “if”s', count: '\\bif\\b', min: 4, flags: 'i' },
            { name: 'At least four “then”s', count: '\\bthen\\b', min: 4, flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Plan one: If [time and place], then [action with a size]. Backup: if [problem], then [smaller action].',
            'Do the same for running.',
            'Use a number, such as minutes or laps.',
          ],
          solution: 'If it is 8 PM on weekdays, then I study chemistry at my desk for 30 minutes. If I have a late class, then I study for 15 minutes on the bus.\nIf it is 7 AM on Saturday, then I run 20 minutes around the block. If it rains, then I do 15 minutes of stairs.',
          review: 'Each plan needs a cue (when and where), a specific action with a size, and a backup for a likely obstacle.',
          after: 'Now each plan can be seen, started and rescued on a bad day.',
        },
      },
      {
        note: {
          prompt: 'Write two sentences: which stage is hardest to help well, and what one move helps most there?',
          example: 'Precontemplation is hardest. Asking what they value works better than telling them to start.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Match the move to the stage: ask and listen early, weigh pros and cons next, then small steps, praise and plans for slips.',
      'A good if-then plan has a cue, a specific action with a size, and a backup for the likely obstacle.',
      'Steiner: actual performance = potential − process losses. Find the loss and shrink it.',
      'Task cohesion is about the goal and roles; social cohesion is about liking. A team can be high in one and low in the other.',
    ],
    words: [
      { term: 'stage of change', means: 'where a person stands on the road from not planning to change to keeping it up' },
      { term: 'implementation intention', means: 'an if-then plan that ties an action to a cue' },
      { term: 'process loss', means: 'effort or output a group wastes through poor coordination or effort' },
      { term: 'task cohesion', means: 'a group’s shared commitment to its goal and clear roles' },
      { term: 'social cohesion', means: 'how much group members like each other and enjoy time together' },
    ],
    homework: {
      deed: 'Write and try a repaired if-then plan for one habit this week',
      how: '1. Choose one habit you keep meaning to do. 2. Write your current plan in your own words. 3. Check it for a cue, a specific action with a size and a backup. 4. Rewrite it as “If … then …” plus a backup. 5. Try it for three days and mark each day done or not on a sticky note or phone note. 6. Write one line on what got in the way. 20 minutes plus three short tries.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin204-9',
    title: 'Coaching a player who is losing interest',
    minutes: 14,
    goals: [
      'Start from facts in an attendance sheet and then ask the player open questions',
      'Audit a practice with the TARGET climate checklist and choose one change',
      'Write a clear, honest email to a parent that stays inside a coach’s role',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Today a real situation lands in your inbox, and you handle it the way a good youth coach would.',
        board: {
          title: 'Lesson 9: A Player Losing Interest',
          lines: [
            'Facts first: the attendance sheet',
            'Ask the player, do not guess',
            'Audit practice with TARGET',
            'Know your role; email the parent',
          ],
        },
      },
      { say: 'You coach under-14 soccer. Sam, 13, has missed 9 of 15 practices. His mother emails: “Sam used to love this. Now he’s bored. Should we pull him out?”' },
      { say: 'Your first move is not an opinion. It is the sheet. Coaches keep a simple attendance record in a spreadsheet, one row per practice.' },
      {
        say: 'Open it in Excel or Google Sheets. A few columns are enough, and they turn feelings into facts you can quote.',
        board: {
          title: 'The attendance sheet',
          lines: [
            'Columns: date, practice type, present (Y/N), note',
            'Notes: late, left early, injured, ill, “quiet”',
            'Count present ÷ total practices',
            'Look for a pattern: which days, which drills',
            'Facts first. Opinions later.',
          ],
        },
      },
      {
        solve: {
          title: 'Sam’s attendance',
          prompt: 'Sam missed 9 of the last 15 practices. What percent of those practices did he attend?',
          answer: 40,
          unit: 'percent',
          hints: [
            'He attended 15 − 9 practices.',
            '15 − 9 = 6 practices attended.',
            '6 ÷ 15 = 0.40.',
          ],
          solution: 'Attended = 15 − 9 = 6. 6 ÷ 15 = 0.40 = 40%.',
          after: 'Forty percent is a fact you can share kindly with his mother, without blame.',
        },
      },
      { say: 'Facts tell you what is happening. Only Sam can tell you why. So you ask him, at a normal time, in sight of other people, not behind a closed door.' },
      { say: 'That last part is policy in most youth sport. Clubs follow SafeSport-style rules about one-on-one contact with minors. Check your club’s version.' },
      {
        say: 'Ask open questions, the kind that cannot be answered with yes or no. Then mostly listen.',
        board: {
          title: 'Open questions for Sam',
          lines: [
            '“What part of soccer do you like most?”',
            '“What has been less fun lately?”',
            '“If you could change one thing about practice?”',
            '“What would make Thursday worth coming to?”',
            'Listen for the three needs in his answer.',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening question is best for Sam?',
          replies: [
            'Why have you been so lazy?',
            'Don’t you want to be on this team?',
            'What has been less fun lately?',
            'Is your mom making you come?',
          ],
          right: 2,
          why: 'It is open, calm and about the experience. The others assume a motive or push him into a corner, so he is likely to shut down.',
        },
      },
      { say: 'Sam says, “We stand in lines for drills, and in scrimmages I mostly sit.” Now you have evidence about his experience, and a tool to work from.' },
      {
        say: 'The tool is TARGET, a checklist coaches and teachers use to audit the motivational climate. It has six parts.',
        board: {
          title: 'TARGET, part 1',
          lines: [
            'TASK: varied drills, each with a challenge to pick',
            'AUTHORITY: players choose or lead some of practice',
            'RECOGNITION: praise effort and progress for everyone',
            'Aim for a mastery climate, not a “best player” climate.',
          ],
        },
      },
      {
        say: 'Three more parts. Together the six describe how practice feels from the player’s side.',
        board: {
          title: 'TARGET, part 2',
          lines: [
            'GROUPING: flexible groups, not always the best together',
            'EVALUATION: private and measured against own progress',
            'TIME: enough time to learn, and enough time on the ball',
            'Pick ONE change this week, then look again.',
          ],
        },
      },
      {
        check: {
          ask: 'Sam says drills are “all standing in lines.” Which TARGET change fits best?',
          replies: [
            'Evaluation: post everyone’s rankings',
            'Task: use small games and varied drills with a choice of challenge',
            'Recognition: praise only the starters',
            'Grouping: always put the best players together',
          ],
          right: 1,
          why: 'Lines are a task problem. Small games keep everyone moving and give a challenge to pick, which feeds competence and choice. The others make the climate more ego-focused.',
        },
      },
      { say: 'Now your limits. You are a coach, not a therapist. Boredom is normal, but a few signs mean it may be more, and you must know what to do.' },
      {
        say: 'You can notice, ask, adjust practice and tell a parent what you see. You do not diagnose or treat. You pass the worry to the people who can help.',
        board: {
          title: 'A coach’s role',
          lines: [
            'CAN: notice, ask, change practice, tell the parent',
            'CANNOT: diagnose or treat; promise to keep a safety secret',
            'Signs to share: sad or withdrawn for weeks, sleep or',
            '   eating changes, “I’m worthless,” talk of self-harm',
            'Refer to a doctor or counselor. Crisis, U.S.: call or text 988.',
          ],
        },
      },
      {
        check: {
          ask: 'Over several weeks Sam seems withdrawn and says he is worthless. What should you do?',
          replies: [
            'Keep it secret to protect his trust',
            'Tell his parent what you have seen and suggest a doctor or school counselor',
            'Diagnose him and start a plan yourself',
            'Move him to a different team',
          ],
          right: 1,
          why: 'Those signs go beyond a practice problem. A coach shares what she saw with the parent, without diagnosing, and points to a doctor or counselor. In a crisis, call or text 988 in the U.S.',
        },
      },
      { say: 'Now the result: the email to his mother. A good one is short and kind, and it gives her something to do, not just a worry.' },
      { say: 'Use a plain structure: thank her, give facts, name one change, make one small ask, say when you will check in. Parents read on phones, so be brief.' },
      {
        code: {
          title: 'Email Sam’s mother',
          kind: 'write',
          prompt: 'Write the email to Sam’s mother in two or three short paragraphs. Use his attendance, one change to practice and a check-in date. No labels like “lazy.”',
          starter: 'Dear Parent, Sam has been missing practices and is lazy.',
          tests: [
            { name: 'About 90 to 180 words', words: [90, 180] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Mentions Sam', uses: '\\bSam\\b' },
            { name: 'Mentions practice', uses: 'practice' },
            { name: 'Names a time to check in', uses: 'week|Friday|Thursday|Monday|Tuesday|Wednesday|next' },
            { name: 'No labels or diagnosis', lacks: 'lazy|bad attitude|diagnos|disorder', flags: 'i' },
          ],
          hints: [
            'Open by thanking her and naming something Sam does well.',
            'Give the fact: he attended 6 of 15 practices. Then say what you will change, such as small games.',
            'End with when you will check in, and one small thing you ask of her.',
          ],
          solution: 'Dear Ms. Lee, thank you for writing. Sam has a great first touch, and his teammates enjoy having him.\n\nHe has been at 6 of the last 15 practices. When I asked him, he said drills felt like standing in lines. I am changing practice this week to small games with a choice of challenge, so everyone is moving.\n\nCould you ask Sam what would make Thursday worth coming to? I will check in with you next Friday. If you see him sad or withdrawn, please talk with his doctor or a school counselor. Thanks, Coach',
          review: 'It should open with something positive, use facts, name one concrete change and one small ask, give a check-in time and avoid labels or diagnosis.',
          after: 'That email gives her facts, a plan and a role. It is something a club director would be glad to see.',
        },
      },
      {
        explain: {
          ask: 'Explain why you ask Sam open questions before you change anything in practice.',
          look: ['assume', 'open', 'listen', 'reason', 'evidence'],
          model: 'The attendance sheet shows what is happening but not why. If I guess, I might fix the wrong thing. Open questions let Sam say what practice feels like, so my change fits his real reason.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start with facts, such as an attendance count, then ask the player open questions at a normal time and place, in sight of others.',
      'TARGET audits the climate: task, authority, recognition, grouping, evaluation and time. Pick one change and look again.',
      'A coach notices, asks, adjusts and tells the parent. She does not diagnose. Long sadness or talk of self-harm goes to a doctor, counselor or 988.',
      'A parent email thanks, gives facts, names one change and one small ask, and says when you will check in.',
    ],
    words: [
      { term: 'motivational climate', means: 'how a team or class feels from the player’s side: mastery-focused or ego-focused' },
      { term: 'TARGET', means: 'a checklist of six parts of climate: task, authority, recognition, grouping, evaluation, time' },
      { term: 'open question', means: 'a question that cannot be answered with just yes or no' },
      { term: 'referral', means: 'passing a concern to a person trained to help' },
      { term: 'SafeSport', means: 'U.S. rules and training to protect athletes, including limits on one-on-one contact with minors' },
    ],
    homework: {
      deed: 'Audit one real practice, class or workout with TARGET and pick one change',
      how: '1. Choose a real session you attend or can watch: a team practice, a class, a gym session or a study group. 2. Write one line each for Task, Authority, Recognition, Grouping, Evaluation and Time: what actually happens. 3. Circle the weakest one. 4. Write one specific change that would improve it, and who you would tell. 5. Save it as a one-page note. 25 minutes.',
      link: 'https://uscenterforsafesport.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin204-10',
    title: 'Check-ins, spreadsheets and athlete privacy',
    minutes: 14,
    goals: [
      'Design a short readiness check-in and tell the team how it will be used',
      'Use a spreadsheet to summarize ratings and read them without over-reading',
      'Report to a head coach with numbers, not names, and know when to refer',
    ],
    steps: [
      {
        say: 'Today you work for a head coach. She wants a quick read on how the team feels before matches. Done well it helps. Done carelessly it can hurt people.',
        board: {
          title: 'Lesson 10: Check-ins and Privacy',
          lines: [
            'A short check-in people will actually fill out',
            'Tell them what it is for and who sees it',
            'A spreadsheet that summarizes it',
            'Report numbers, not names; know when to refer',
          ],
        },
      },
      { say: 'You help a college club tennis team of eight players. Coach Ruiz says, “Can you get me a sense of how ready they feel before matches? Nothing heavy.”' },
      { say: 'Rule one: keep it short. If a check-in takes five minutes, players stop doing it or stop being honest. Under a minute works best.' },
      {
        say: 'Three items, one scale, the same every time. That sameness is what lets you compare Tuesday with the next Tuesday.',
        board: {
          title: 'The check-in',
          lines: [
            'Energy: 1 (drained) to 5 (full)',
            'Nerves: 1 (calm) to 5 (very nervous)',
            'Focus: 1 (scattered) to 5 (locked in)',
            'Optional: one word for how you feel',
            'Under a minute. Same three items every time.',
          ],
        },
      },
      { say: 'Before anyone fills it in, tell them what it is for. People are more honest when they know the rules, and they have a right to know.' },
      {
        say: 'A good note is short and plain. It covers what is collected, why, who sees it, that it is voluntary and where its limits are.',
        board: {
          title: 'The consent note',
          lines: [
            'WHAT: three quick ratings before matches',
            'WHY: to plan warm-ups and rest, not to pick the lineup',
            'WHO: you and the coach; the team sees only averages',
            'VOLUNTARY: skip any day, no penalty',
            'LIMITS: safety worries are shared with the right adult',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the consent note?',
          replies: [
            'Everyone must fill it in or sit out the match',
            'Your answers will be posted on the team group chat',
            'You can skip any day, and the team sees only averages',
            'We will use your answers to diagnose your stress',
          ],
          right: 2,
          why: 'Voluntary and limited sharing build trust. Forcing answers, posting names or claiming to diagnose are all unfair, and likely to make players stop telling the truth.',
        },
      },
      { say: 'Be honest with yourself about one thing. If players fear the ratings will cost them playing time, they will write what the coach wants to see.' },
      {
        say: 'Now the spreadsheet, in Excel or Google Sheets. One sheet per match, one row per player, one column per item. Two formulas do most of the work.',
        board: {
          title: 'Two formulas',
          lines: [
            '=AVERAGE(B2:B9)   the team’s average for a column',
            '=COUNTIF(B2:B9,"<=2")   how many rated 2 or lower',
            'Also =MAX and =MIN for the highest and lowest',
            'Share the sheet with the coach only, nobody else.',
          ],
        },
      },
      {
        solve: {
          title: 'The team’s energy average',
          prompt: 'Eight players rated their energy: 3, 4, 2, 5, 4, 3, 4, 3. What would =AVERAGE give for these ratings?',
          answer: 3.5,
          hints: [
            'Add the eight ratings.',
            '3 + 4 + 2 + 5 + 4 + 3 + 4 + 3 = 28.',
            '28 ÷ 8 = 3.5.',
          ],
          solution: 'Sum = 3 + 4 + 2 + 5 + 4 + 3 + 4 + 3 = 28. Average = 28 ÷ 8 = 3.5.',
          after: 'A 3.5 out of 5 is a healthy middle. The average alone hides one player.',
        },
      },
      {
        solve: {
          title: 'Who rated 2 or lower?',
          prompt: 'For those same eight energy ratings (3, 4, 2, 5, 4, 3, 4, 3), what would =COUNTIF(B2:B9,"<=2") return?',
          answer: 1,
          unit: 'player',
          hints: [
            'Look for ratings that are 2 or less.',
            'Only one rating is a 2, and none are 1.',
            'The answer is 1.',
          ],
          solution: 'The ratings 2 or lower are just the single 2. COUNTIF counts 1 cell.',
          after: 'One player at 2 is worth a quiet check-in, not an announcement.',
        },
      },
      { say: 'Use the same moment each time, such as ten minutes before warm-ups. A check-in at random times gives numbers you cannot compare.' },
      { say: 'The average shows the team’s mood. The lowest rating shows who may need a private word. You never post that name for the group.' },
      { say: 'Never over-read. A 5 on nerves is a number, not a disorder. Standard questionnaires exist, but they take training. Stay with simple ratings.' },
      {
        check: {
          ask: 'A player writes nerves 5 and “can’t stop shaking, haven’t slept in days, don’t want to be here.” What should you do?',
          replies: [
            'Diagnose anxiety and tell her to relax',
            'Put her name in the team report',
            'Talk with her in a visible place, tell the coach per policy, point to counseling',
            'Ignore it, it is only one day',
          ],
          right: 2,
          why: 'That goes beyond a pre-match nerve rating. You do not diagnose. You show care, follow the team’s safety policy and point her to a counselor. In a crisis, call or text 988 in the U.S.',
        },
      },
      { say: 'Privacy basics: write only what you need, share the file with the coach alone, never forward it. School rules may cover records, so check yours.' },
      {
        say: 'The result is a handoff to the head coach. Make it easy to read in two minutes, and honest about what the numbers cannot tell her.',
        board: {
          title: 'The handoff note',
          lines: [
            'Lead with the headline: the average and any change',
            'Numbers, not names',
            'One thing you suggest trying',
            'Say what you do not know',
            'Keep it under 130 words.',
          ],
        },
      },
      {
        code: {
          title: 'Note to Coach Ruiz',
          kind: 'write',
          prompt: 'Write a short note to Coach Ruiz. Team energy averaged 3.5 out of 5, one player rated it 2, and nerves ran a little high. Give a suggestion and say what the numbers cannot tell her.',
          starter: 'Coach, here are the names and scores for everyone.',
          tests: [
            { name: 'About 60 to 130 words', words: [60, 130] },
            { name: 'Gives the average', uses: '3\\.5' },
            { name: 'Uses the word average', uses: 'average', flags: 'i' },
            { name: 'Makes a suggestion', uses: 'suggest|recommend|try', flags: 'i' },
            { name: 'Says what is unknown', uses: 'cannot|can’t|do not know|don’t know|not sure', flags: 'i' },
            { name: 'No diagnosis', lacks: 'diagnos|disorder|depress', flags: 'i' },
          ],
          hints: [
            'Lead with the headline: energy averaged 3.5 out of 5.',
            'Mention one player rated low without naming her, and a suggestion such as a shorter warm-up or an easy first game.',
            'End with what the numbers cannot tell you, like why someone felt low.',
          ],
          solution: 'Coach, here is the readiness summary for Saturday. Team energy averaged 3.5 out of 5. One player rated it 2, and nerves ran a little high. I suggest a lighter warm-up and a few easy rallies before the first match. I have not shared any names, and I will check in with the lowest-rated player quietly. The numbers cannot tell us why someone feels low or whether it will change, so I would not read much into one day. I will send the next summary Tuesday.',
          review: 'The note should lead with the average, protect names, suggest one action and be honest about the limits of a few ratings.',
          after: 'A coach can act on that in two minutes, and no one’s privacy was spent to do it.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you would say to a player when you hand out the check-in form.',
          example: 'This takes under a minute, the team only sees averages, and you can skip it any day.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A good check-in has three short items on one scale, used the same way each time. It takes under a minute.',
      'Tell players what is collected, why, who sees it and that it is voluntary. Share averages with the team, not names.',
      'AVERAGE gives the team’s mood and COUNTIF counts who is low. A few ratings are not a diagnosis.',
      'Hand off with a headline, numbers not names, one suggestion and what you do not know. Worrying signs go to the right adult and a counselor.',
    ],
    words: [
      { term: 'check-in', means: 'a very short routine survey of how people feel' },
      { term: 'voluntary', means: 'done by choice, with no penalty for skipping' },
      { term: 'average (mean)', means: 'the sum of the ratings divided by how many there are' },
      { term: 'handoff', means: 'a short report that passes information to the next person who needs it' },
      { term: 'scope of practice', means: 'the limits of what a person is trained and allowed to do' },
    ],
    homework: {
      deed: 'Build a three-item check-in and track it on yourself for three days',
      how: '1. Make a sheet or form with three items on a 1–5 scale (for example energy, nerves, focus) before something you do, such as a workout, class or practice. 2. Write a two-sentence note on what it is for and who sees it (just you). 3. Fill it in on three different days. 4. Use =AVERAGE for each column. 5. Write three sentences: the averages, the lowest day, and what the numbers cannot tell you. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin204-11',
    title: 'Helping a new gym member stick with it',
    minutes: 14,
    goals: [
      'Say what a trainer does and does not do around health screening',
      'Write a warm follow-up message and use open questions, affirmations and reflections',
      'Turn a conversation into a small if-then plan and a simple visit log',
    ],
    steps: [
      {
        say: 'Gyms sell memberships, but what they really want is people who keep coming. Today you play the staff member whose job is to help that happen.',
        board: {
          title: 'Lesson 11: A New Member',
          lines: [
            'Screening: what you do and do not do',
            'A warm follow-up message',
            'Open questions, affirmations, reflections',
            'A small plan and a visit log',
          ],
        },
      },
      { say: 'Marcus, 45, joined a month ago. He came three times in the first week and has not been back. The manager says, “Could you reach out to him?”' },
      { say: 'Start with scope. Marcus filled out a health form when he joined. Many gyms use the PAR-Q+, a short Physical Activity Readiness Questionnaire.' },
      {
        say: 'It is a screen, not a verdict. If he answered yes to certain questions, he checks with his doctor or a qualified exercise professional first.',
        board: {
          title: 'Screening and scope',
          lines: [
            'PAR-Q+: a short health questionnaire before starting',
            'A “yes” means: check with his doctor or a qualified pro',
            'You do not diagnose, clear or treat anyone',
            'His answers are private; follow the gym’s policy',
            'Pain or dizziness while exercising: stop and get help',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus says he has chest pain when he climbs stairs. What is the right response?',
          replies: [
            'Start with light cardio and see how it goes',
            'Tell him to see his doctor before exercising, and do not coach through it',
            'Give him a heart-health workout plan',
            'Tell him it is probably nothing',
          ],
          right: 1,
          why: 'Chest pain with effort needs a doctor’s attention first. A gym worker is not trained to judge it, so the safe move is to refer, not to coach around it.',
        },
      },
      { say: 'Many new members do too much in week one, get sore and quit. A gentle second week is not weakness. It is part of the plan.' },
      { say: 'Now the outreach. Gyms that email “we miss you” and “you’re paying for this” make people feel guilty, and guilty people avoid the building even more.' },
      {
        say: 'A better message is short, warm and easy to say no to. It names something he did, asks one open question and offers one tiny step.',
        board: {
          title: 'The follow-up text',
          lines: [
            'Warm: say hi and name something he did',
            'No guilt: no “we miss you,” no “you paid for this”',
            'One open question: “What has been hardest?”',
            'One small offer: a 15-minute visit on a day he picks',
            'Easy to say no, easy to say yes',
          ],
        },
      },
      { say: 'If Marcus answers, you move from texting to talking. A simple method comes from motivational interviewing: OARS. You will learn it fully in SPSY 302.' },
      {
        say: 'OARS stands for open questions, affirmations, reflections and summaries. Notice that none of the four is giving advice.',
        board: {
          title: 'OARS',
          lines: [
            'OPEN QUESTION: “What got in the way?”',
            'AFFIRMATION: “Three visits in week one took effort.”',
            'REFLECTION: “So after work you are wiped out.”',
            'SUMMARY: “The real issue is energy after 5.”',
            'Then ask permission before you offer an idea.',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus says, “Work gets crazy and I’m wiped by 6.” Which reply is a reflection?',
          replies: [
            'You should just push through it',
            'Evenings are the hard part. By the time you get here, you’re spent',
            'Why don’t you work out in the morning?',
            'Everyone is tired after work',
          ],
          right: 1,
          why: 'A reflection says back what the person meant, in your own words, so he feels heard. The others are advice, a question that sounds like advice, or a brush-off.',
        },
      },
      { say: 'Now numbers. U.S. guidelines suggest adults get about 150 minutes of moderate activity a week. In week one Marcus did three 25-minute visits.' },
      {
        solve: {
          title: 'Minutes short of the guideline',
          prompt: 'In week one Marcus did three 25-minute workouts. The adult guideline is 150 minutes of moderate activity a week. How many minutes short was he?',
          answer: 75,
          unit: 'minutes',
          hints: [
            'First find his total minutes: 3 × 25.',
            '3 × 25 = 75 minutes.',
            '150 − 75 = 75.',
          ],
          solution: 'Total = 3 × 25 = 75 minutes. Short by 150 − 75 = 75 minutes. He was halfway there in week one, which is a good thing to say to him.',
          after: 'Half the guideline in week one is something to affirm, not something to scold.',
        },
      },
      {
        solve: {
          title: 'His attendance rate',
          prompt: 'Marcus meant to come 12 times in his first month, and he came 3 times. What percent of his plan did he keep?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Percent kept = visits made ÷ visits planned.',
            '3 ÷ 12 = 0.25.',
            '0.25 as a percent is 25.',
          ],
          solution: '3 ÷ 12 = 0.25 = 25%. A follow-up should aim at making the next two weeks easier, not at the first month’s number.',
          after: 'A low number is information about the plan. It is not a judgment about Marcus.',
        },
      },
      { say: 'Listening costs nothing and takes two minutes. People tell you far more when they are not being fixed.' },
      { say: 'When Marcus says mornings could work, you build a plan together: a cue, a small action and a backup, written down so it can be seen.' },
      { say: 'Praise visits, not weight. Visits are something he controls, and a simple log of dates he came is enough to track it and celebrate it.' },
      {
        code: {
          title: 'Text Marcus',
          kind: 'write',
          prompt: 'Write the follow-up text to Marcus. Say hi, name something he did, ask one open question and offer a 15-minute visit he can choose a day for. No guilt.',
          starter: 'Marcus, we noticed you haven’t been in. You paid for the month, so you should come back.',
          tests: [
            { name: 'About 25 to 70 words', words: [25, 70] },
            { name: 'Uses his name', uses: '\\bMarcus\\b' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Offers 15 minutes', uses: '15' },
            { name: 'No guilt', lacks: 'miss you|missed you|paid|should|lazy|you need to', flags: 'i' },
          ],
          hints: [
            'Say hi, then name something he did, such as coming three times in his first week.',
            'Ask one open question, such as what has been hardest to fit in.',
            'Offer a 15-minute visit on a day he picks.',
          ],
          solution: 'Hi Marcus, it’s Jo from the front desk. I remember you came in three times your first week, and that took real effort. What has been hardest to fit in since? If it helps, I can meet you for a quick 15-minute visit on a day you choose.',
          review: 'The message should be warm and brief, name something he did, ask an open question, offer a tiny step and carry no guilt or pressure.',
          after: 'That message is easy to say yes to and easy to say no to. Both are good for trust.',
        },
      },
      {
        explain: {
          ask: 'Explain why you ask permission before giving Marcus advice.',
          look: ['permission', 'autonomy', 'choice', 'resist', 'own'],
          model: 'Advice nobody asked for often makes people push back. Asking permission respects his choice, which supports autonomy, and he is likelier to use an idea he agreed to hear.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A trainer screens but does not clear or diagnose. A “yes” on a health form, or pain or dizziness, goes to a doctor or qualified professional.',
      'A good follow-up is warm, guilt-free, names something he did, asks one open question and offers one tiny step.',
      'OARS: open questions, affirmations, reflections and summaries. Ask permission before advice.',
      'End with a small if-then plan and a visit log. Praise visits, which he controls, and not weight.',
    ],
    words: [
      { term: 'PAR-Q+', means: 'a short questionnaire used to screen people before they start exercising' },
      { term: 'OARS', means: 'open questions, affirmations, reflections and summaries' },
      { term: 'reflection', means: 'saying back what someone meant, in your own words' },
      { term: 'affirmation', means: 'noticing something real a person did or is trying to do' },
      { term: 'visit log', means: 'a simple record of the dates someone came' },
    ],
    homework: {
      deed: 'Have a ten-minute OARS conversation with a friend about a habit, with permission',
      how: '1. Ask a friend or family member if you can practice a short talk about a habit they would like to build. 2. Use OARS: two open questions, one affirmation and one reflection, then a summary. Ask permission before offering any idea. 3. Help them write a small if-then plan with a backup. 4. Give no medical advice; if health comes up, suggest their doctor. 5. Write a half-page: what you asked, what you reflected and the plan they chose. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin204-12',
    title: 'Leading a team meeting that builds cohesion',
    minutes: 14,
    goals: [
      'Run a short anonymous survey and read it for task and social cohesion',
      'Plan a thirty-minute meeting with an agenda that fixes roles and goals',
      'Draft a team agreement that is positive, observable and owned by the players',
    ],
    steps: [
      {
        say: 'Teams do not fix themselves by getting louder. They improve when someone asks good questions and the group agrees what to do. Today that is you.',
        board: {
          title: 'Lesson 12: A Team Meeting',
          lines: [
            'A short survey first',
            'Read it for task and social cohesion',
            'A thirty-minute agenda',
            'A team agreement the players write',
          ],
        },
      },
      { say: 'You co-captain a club volleyball team of ten, 2–8 this season. Two cliques formed, and no one agrees who owns what. Coach asks you to run a meeting.' },
      { say: 'Do not start with a speech. Start with a survey, because you cannot fix what you have not measured, and people are more honest when it is anonymous.' },
      {
        say: 'A Google Form works well. Three statements, rated 1 to 5. One covers roles, one covers goals and one covers how the team feels together.',
        board: {
          title: 'The team survey',
          lines: [
            '“I know my role on this team.” (task)',
            '“We agree on what we are working toward.” (task)',
            '“I enjoy being with this team.” (social)',
            '1 = disagree strongly … 5 = agree strongly',
            'Anonymous. Report averages only.',
          ],
        },
      },
      {
        solve: {
          title: 'The role-clarity average',
          prompt: 'Ten players rated “I know my role on this team”: 5, 4, 2, 3, 5, 2, 4, 3, 2, 2. What is the average rating?',
          answer: 3.2,
          hints: [
            'Add all ten ratings.',
            '5 + 4 + 2 + 3 + 5 + 2 + 4 + 3 + 2 + 2 = 32.',
            '32 ÷ 10 = 3.2.',
          ],
          solution: 'Sum = 5 + 4 + 2 + 3 + 5 + 2 + 4 + 3 + 2 + 2 = 32. Average = 32 ÷ 10 = 3.2.',
          after: 'A 3.2 out of 5 says roles are only so-so on this team.',
        },
      },
      {
        solve: {
          title: 'How many are unsure?',
          prompt: 'In those same ratings (5, 4, 2, 3, 5, 2, 4, 3, 2, 2), how many players rated their role clarity 2 or lower?',
          answer: 4,
          unit: 'players',
          hints: [
            'Go through the ratings and mark each 2 or less.',
            'The 2s are the third, sixth, ninth and tenth ratings.',
            'That makes 4.',
          ],
          solution: 'The ratings of 2 are the 3rd, 6th, 9th and 10th, so 4 players. Four of ten players unsure of their role is a clear signal.',
          after: 'Four of ten is not a few outliers. The agenda has to deal with roles.',
        },
      },
      { say: 'Now read the three averages together. Remember the two kinds of cohesion. The pattern tells you which one to work on.' },
      {
        check: {
          ask: 'Averages: role clarity 3.2, shared goals 2.8, enjoy being together 4.6. What is the main problem?',
          replies: [
            'Social cohesion is weak',
            'Task cohesion is weak while social cohesion is strong',
            'Nothing is wrong, all averages are above 2',
            'Team size is too big',
          ],
          right: 1,
          why: 'They like each other, but they are unclear about roles and goals. That is task cohesion. The meeting should focus on roles and goals, not on team dinners.',
        },
      },
      { say: 'Roles are formal, like captain, setter or libero, and informal, like the joker or the peacemaker. Unclear roles are a classic process loss.' },
      {
        say: 'Thirty minutes is enough if it is planned. Put times on every block, or the loudest voice will eat the clock.',
        board: {
          title: 'A thirty-minute agenda',
          lines: [
            '0–5   Welcome: why we are here, what we will decide',
            '5–12  Survey: averages only, no names',
            '12–22 Roles: each player says what she will own',
            '22–30 Agreement: three team rules and next steps',
          ],
        },
      },
      { say: 'A rule the coach posts is a rule players obey until the coach leaves. A rule players write together is a norm they enforce on each other.' },
      {
        say: 'Good agreements are short and use the same plain shape. Aim for three to five lines.',
        board: {
          title: 'A good team agreement',
          lines: [
            'Short: three to five lines',
            'Positive: “We will…” rather than “Don’t…”',
            'Observable: anyone can see if it happened',
            'Owned: players wrote it and everyone says yes',
            'Revisit it in four weeks',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the best team agreement line?',
          replies: [
            'We will be good teammates.',
            'Nobody is late or slacking ever.',
            'We will arrive ten minutes before practice and start warm-ups together.',
            'Everyone tries hard.',
          ],
          right: 2,
          why: 'It is positive and observable: anyone can see whether it happened. “Good teammates” and “tries hard” cannot be checked, and “nobody slacking ever” is negative and unrealistic.',
        },
      },
      { say: 'Expect friction in the room. When someone attacks someone else, restate the issue, turn it into a behavior and a next game, and follow up privately.' },
      {
        say: 'Bullying, hazing or a frightened player is more than friction. Tell your coach or athletic department. Hazing is illegal in most states.',
      },
      {
        check: {
          ask: 'During the meeting a player mocks a teammate’s mistake. What is the best move?',
          replies: [
            'Laugh it off to keep the mood light',
            'Name the behavior calmly, restate the goal, and speak with both players afterwards',
            'Cancel the meeting and ban her from the team',
            'Ask the teammate to defend herself in front of everyone',
          ],
          right: 1,
          why: 'A calm, specific response protects the teammate and keeps the meeting on track. Following up privately handles what needs more care, without public shaming.',
        },
      },
      { say: 'The result of the meeting is a short message to the team that same day: what was decided, who does what and the date you will check again.' },
      {
        code: {
          title: 'Write the team agreement',
          kind: 'write',
          prompt: 'Write a team agreement of three lines, each starting “We will”. Make each one positive and something anyone could observe.',
          starter: 'We will be good teammates. Nobody is late.',
          tests: [
            { name: 'About 25 to 90 words', words: [25, 90] },
            { name: 'Three “We will” lines', count: 'we will', min: 3, flags: 'i' },
            { name: 'No negative commands', lacks: '\\bnever\\b|\\bnobody\\b|don[’\']?t|\\bno one\\b', flags: 'i' },
            { name: 'Includes a number or time', uses: '\\d|minute|before|after' },
          ],
          hints: [
            'Start each line with “We will”.',
            'Say what people will actually do, such as arrive early or give one positive comment.',
            'Include a time or a number so anyone can see whether it happened.',
          ],
          solution: 'We will arrive ten minutes before practice and start warm-ups together.\nWe will say one positive thing to a teammate after every set.\nWe will tell the coach by noon if we cannot make a practice.',
          review: 'Each line should be positive, specific and something anyone can observe, with no negative commands.',
          after: 'Players can check each of those lines, so the agreement can actually be kept.',
        },
      },
      {
        note: {
          prompt: 'Write two sentences: what you would say to open the meeting, and why you start with the survey.',
          example: 'We are here to decide who owns what, not to blame anyone. The survey shows us the same picture so we can fix it together.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start a team meeting with a short anonymous survey and report averages only. Read it as task cohesion (roles, goals) and social cohesion (liking).',
      'Plan every block with a time. Use the meeting to fix roles and set shared goals, not to give a speech.',
      'A good team agreement is short, positive, observable and written by the players. Revisit it in a month.',
      'Handle friction by naming the behavior and following up privately. Bullying, hazing or fear go to the coach or athletic department.',
    ],
    words: [
      { term: 'role clarity', means: 'each member knowing what she is responsible for' },
      { term: 'norm', means: 'an unwritten or written expectation a group enforces on itself' },
      { term: 'agenda', means: 'the planned blocks of a meeting, each with a time' },
      { term: 'team agreement', means: 'a short list of commitments a team writes and owns together' },
      { term: 'hazing', means: 'humiliating or dangerous treatment used to join or stay in a group' },
    ],
    homework: {
      deed: 'Run a 20-minute meeting with a group you are in and write its agreement',
      how: '1. Pick a group you belong to: a team, club, study group or a household. Ask the others if you can run a short meeting. 2. Make a three-item 1–5 survey (roles, goals, enjoy being together) and have each person answer anonymously on paper or in a form. 3. Compute the three averages. 4. Share only the averages, then write a three-line “We will” agreement together. 5. Send the agreement to the group with a date to check again. Save the averages and the agreement. 40 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin204-13',
    title: 'Project: plan your four-week performance plan',
    minutes: 14,
    goals: [
      'Choose a safe, measurable target and record a baseline',
      'Write an outcome, a performance and a process goal with numbers',
      'Build a one-page plan with a motivation check, if-then plans and review dates',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For the next four lessons you run one real project of your own: a four-week performance plan. You are the athlete and the coach.',
        board: {
          title: 'Lesson 13: Plan the Project',
          lines: [
            'The project: a four-week performance plan',
            'Choose a target and measure a baseline',
            'Three goals, with numbers',
            'Needs, if-then plans, a log, review dates',
          ],
        },
      },
      { say: 'Here is the shape. You follow a plan, log what happens, review the data at week two and adjust. At the end you have a one-page report to keep.' },
      {
        say: 'First, the target. It must be something you can score with one number, and safe for you right now.',
        board: {
          title: 'Choosing a target',
          lines: [
            'Something you already do or want to do',
            'One number: makes out of 20, minutes, reps, pages',
            'Safe for your fitness: no crash diets, no pain',
            'Four weeks is long enough to show a change',
            'Study or speaking targets count too.',
          ],
        },
      },
      { say: 'A few rails. If something hurts, stop and see a doctor. With a health condition, ask your doctor before raising your exercise. Skip weight targets.' },
      { say: 'A second rail. This is a performance project. If worry or low mood is heavier than ordinary nerves, see a counselor or doctor. A plan is not a cure.' },
      {
        check: {
          ask: 'Which is the best target for this project?',
          replies: [
            'Lose 15 pounds in one week',
            'Be happier',
            'Make 12 of 20 free throws now; aim for more in four weeks',
            'Get the best body in the gym',
          ],
          right: 2,
          why: 'It has one number you can count, a safe starting point and a four-week window. The others are unsafe, vague or about comparison with others.',
        },
      },
      { say: 'Before you change anything, find where you stand. That is your baseline. Without it, you cannot tell whether four weeks changed anything.' },
      { say: 'Measure on two or three different days and average them. One day is luck. Three days give you a fair starting number. Do it the same way every time.' },
      {
        solve: {
          title: 'The baseline',
          prompt: 'You shoot 20 free throws on three days and make 11, 13 and 12. What is your baseline, as an average?',
          answer: 12,
          unit: 'makes out of 20',
          hints: [
            'Add the three days.',
            '11 + 13 + 12 = 36.',
            '36 ÷ 3 = 12.',
          ],
          solution: 'Sum = 11 + 13 + 12 = 36. Average = 36 ÷ 3 = 12 makes out of 20 (60%).',
          after: 'Twelve is the number to beat. Everything later is compared to it.',
        },
      },
      {
        say: 'Now three goals, the same kinds you met in Lesson 1, each with a number or a clear action. Here is an example for the free-throw target.',
        board: {
          title: 'Three goals, with numbers',
          lines: [
            'OUTCOME: make the intramural team',
            'PERFORMANCE: 16 of 20 by week 4, up from 12',
            'PROCESS: 3 sets of 20, same routine, 4 days a week',
            'Check each: specific, mine, hard but possible, dated, visible.',
          ],
        },
      },
      {
        solve: {
          title: 'The weekly pace',
          prompt: 'Your baseline is 12 makes out of 20 and your goal is 16 by the end of week 4. If you improve evenly, how many makes per week must you gain?',
          answer: 1,
          unit: 'make a week',
          hints: [
            'First find the gap: 16 minus 12.',
            'The gap is 4 makes over 4 weeks.',
            '4 ÷ 4 = 1.',
          ],
          solution: 'Gap = 16 − 12 = 4 makes. Over 4 weeks, 4 ÷ 4 = 1 make per week.',
          after: 'One make a week is a small, believable goal. Small and believable is what keeps people going.',
        },
      },
      { say: 'Now the motivation check from Unit 1. A plan survives bad weeks when it feeds the three needs. Write one line for each need.' },
      {
        say: 'Ask yourself how the plan gives you choice, shows you progress and connects you to someone.',
        board: {
          title: 'Motivation check',
          lines: [
            'AUTONOMY: I chose this target and can change the how',
            'COMPETENCE: my log will show my progress',
            'RELATEDNESS: one person knows and will ask weekly',
            'If a need is missing, fix the plan, not yourself.',
          ],
        },
      },
      { say: 'Next, obstacles. Think of the three likeliest problems: bad weather, a late day, low energy. For each, write an if-then plan with a backup.' },
      {
        check: {
          ask: 'Which if-then plan for a rainy day is the strongest?',
          replies: [
            'If it rains, I will try to find time.',
            'If it rains on Tuesday, then I shoot 20 free throws at the indoor court at 7 PM.',
            'If it rains, I skip and make it up later.',
            'If I feel like it, I go outside.',
          ],
          right: 1,
          why: 'It has a clear cue, a specific action with a size, a place and a time. The others depend on a mood or leave the action vague.',
        },
      },
      {
        say: 'All of this fits on one page. Make it before you start, because a plan written after the fact is only a story.',
        board: {
          title: 'The plan page',
          lines: [
            'Target, and your baseline average',
            'Three goals with numbers',
            'Weekly schedule: days, times, place',
            'Three if-then plans for likely obstacles',
            'Review dates: end of week 2 and end of week 4',
          ],
        },
      },
      {
        code: {
          title: 'Write your three goals',
          kind: 'write',
          prompt: 'Write your three goals for your own project. Start the lines with “Outcome:”, “Performance:” and “Process:”. Use your baseline and at least three numbers.',
          starter: 'My goal is to get better at it.',
          tests: [
            { name: 'About 30 to 100 words', words: [30, 100] },
            { name: 'Has an Outcome line', uses: 'outcome\\s*:', flags: 'i' },
            { name: 'Has a Performance line', uses: 'performance\\s*:', flags: 'i' },
            { name: 'Has a Process line', uses: 'process\\s*:', flags: 'i' },
            { name: 'At least three numbers', count: '\\d+', min: 3 },
          ],
          hints: [
            'Start each line with its label.',
            'Performance: use your baseline, such as “from 12 to 16 of 20 by week 4.”',
            'Process: what you do each session, with how often, such as “3 sets, 4 days a week.”',
          ],
          solution: 'Outcome: Try out for the intramural team this spring.\nPerformance: Raise my free-throw average from 12 of 20 to 16 of 20 by the end of week 4.\nProcess: Shoot 3 sets of 20 with the same pre-shot routine, 4 days a week.',
          review: 'The three goals should differ in kind (a result that depends on others, a measurable performance goal, a process action) and use the baseline and numbers.',
          after: 'Those goals are specific, visible and in your control. Put them at the top of your plan page.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why did you choose this target, and which of the three needs does it feed?',
          example: 'I picked free throws because I care about making the team and I can count them. It feeds competence.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pick a target you can score with one number, that is safe for you now, and that four weeks can change.',
      'Measure a baseline on two or three days and average it, so you can tell whether anything changed.',
      'Write an outcome, a performance and a process goal with numbers. Divide the gap by the weeks to find the pace.',
      'One page: target and baseline, goals, schedule, a motivation check, three if-then plans, and two review dates.',
    ],
    words: [
      { term: 'baseline', means: 'your starting number, measured before a plan begins' },
      { term: 'target', means: 'the one skill or measure the project is about' },
      { term: 'pace', means: 'the steady gain per week needed to reach a goal on time' },
      { term: 'plan page', means: 'a one-page summary of target, goals, schedule, if-then plans and review dates' },
    ],
    homework: {
      deed: 'Project step 1: measure your baseline and write your one-page plan',
      how: '1. Choose your target (one number, safe for you, changeable in four weeks). 2. On three different days, measure it the same way and write each number; average them for your baseline. 3. Write the plan page: target and baseline, three goals with numbers, a weekly schedule, one line for each need, three if-then plans and two review dates (end of week 2 and week 4). 4. Tell one person about it and ask them to check in weekly. Save the page where you can find it. 40 minutes over a few days.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin204-14',
    title: 'Project: run your plan and keep an honest log',
    minutes: 13,
    goals: [
      'Set up a daily log and fill it in within minutes of each session',
      'Handle a missed day without erasing it or quitting',
      'Keep your measurement steady so the data can be trusted',
    ],
    steps: [
      {
        say: 'You have a plan. This lesson is about doing it and writing down what happens, honestly. The log is the heart of the project.',
        board: {
          title: 'Lesson 14: Run and Log',
          lines: [
            'The daily log: what goes in it',
            'Fill it in right after',
            'A missed day is data',
            'Measure the same way every time',
          ],
        },
      },
      { say: 'On day one, try the log with a practice entry. If a column feels clumsy, trim it now. A log you keep beats a perfect one you drop.' },
      { say: 'Use a notebook, a notes app or a sheet. What matters is that it is quick. If the log takes ten minutes, you will stop writing it by week two.' },
      {
        say: 'A few things go in each row. Together they let you test the ideas from this course on your own life.',
        board: {
          title: 'The daily log',
          lines: [
            'Date, and plan done? (Y/N)',
            'Your number (makes, minutes, reps, pages)',
            'Effort 1–10, and arousal 1–10 before you began',
            'One evidence line: something you did well',
            'If-then used? (Y/N)',
          ],
        },
      },
      { say: 'Fill it in within five minutes of finishing, while it is fresh. By evening, memory drifts toward the numbers you hoped for.' },
      {
        check: {
          ask: 'When is the best time to fill in the log?',
          replies: [
            'At the end of the week, from memory',
            'Within a few minutes of finishing, while it is fresh',
            'Only after good sessions',
            'Never, memory is enough',
          ],
          right: 1,
          why: 'Fresh notes are more accurate, and filling it in every time keeps bad days from vanishing. Memory tends to flatter the week.',
        },
      },
      { say: 'The arousal and effort ratings are your zone log from Lesson 6. By week two you will have enough rows to look for your own zone.' },
      { say: 'The evidence line comes from Lesson 7. One line a day gives you proof that you are improving, in your own words, which is stronger than any pep talk.' },
      { say: 'Now the hard part: a missed day. It will happen. Write it in the log as a miss, with a short note on why. Do not erase it or make it up.' },
      {
        say: 'One miss is a bump. Two in a row is a pattern. After two, shrink the plan to its smallest version and restart with that.',
        board: {
          title: 'A missed day',
          lines: [
            'Log it as a miss, with a short reason',
            'Never erase it or make it up later',
            'One miss is a bump; two in a row is a pattern',
            'Restart with the smallest version: five minutes',
          ],
        },
      },
      { say: 'Tell one person your number each week, not your excuses. A friend who asks is the relatedness part of the plan doing its job.' },
      {
        check: {
          ask: 'You missed Monday and Tuesday. What is the best next step?',
          replies: [
            'Do a double session on Wednesday to catch up',
            'Quit and restart the whole project next month',
            'Log both as misses with a reason, then do the smallest version of the plan',
            'Delete the two rows so the log looks clean',
          ],
          right: 2,
          why: 'Honest rows tell you why the plan breaks. A tiny restart rebuilds the habit, while a double session and deleted rows both hide the problem.',
        },
      },
      {
        solve: {
          title: 'Adherence so far',
          prompt: 'In the first two weeks you planned 8 sessions and did 6. What percent of your plan did you keep?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Percent kept = done ÷ planned.',
            '6 ÷ 8 = 0.75.',
            'As a percent: 75.',
          ],
          solution: '6 ÷ 8 = 0.75 = 75%. That is a solid start, and the two misses tell you which days to look at.',
          after: 'Seventy-five percent is what a real plan looks like. The question for week two is what got in the way of the other two.',
        },
      },
      { say: 'Keep the measurement steady: same line, same route, same pages. If the yardstick changes, your data means nothing.' },
      {
        say: 'Here are the log’s common problems. Each one has a quick fix, and each one is easier to avoid than to repair.',
        board: {
          title: 'Common log problems',
          lines: [
            'Changing how you measure partway through',
            'Changing the plan every few days',
            'Comparing yourself to other people',
            'Rewriting or skipping the bad days',
            'Ten-minute entries (they get dropped)',
          ],
        },
      },
      {
        check: {
          ask: 'On Monday a player shoots from the free-throw line. On Wednesday she shoots from a step closer. What is the problem?',
          replies: [
            'The measurement changed, so the two numbers cannot be compared fairly',
            'She should score more on Wednesday',
            'There is no problem; distance does not matter',
          ],
          right: 0,
          why: 'A shorter shot is easier, so a higher number may mean nothing about her skill. Keep the conditions the same so changes in the data reflect changes in her.',
        },
      },
      {
        say: 'One last rail: your body’s signals come before the plan.',
        board: {
          title: 'Body signals',
          lines: [
            'Soreness is normal',
            'Sharp pain, dizziness or chest tightness: stop',
            'See a doctor if those appear',
            'Rest days are part of the plan',
          ],
        },
      },
      {
        solve: {
          title: 'Week one average',
          prompt: 'In week one your four sessions scored 12, 13, 12 and 14. What is your week-one average?',
          answer: 12.75,
          accept: ['12.8'],
          hints: [
            'Add the four scores.',
            '12 + 13 + 12 + 14 = 51.',
            '51 ÷ 4 = 12.75.',
          ],
          solution: 'Sum = 12 + 13 + 12 + 14 = 51. Average = 51 ÷ 4 = 12.75.',
          after: 'Twelve point seven five is slightly above your baseline of 12. A small gain, and an honest one.',
        },
      },
      {
        code: {
          title: 'Write today’s log entry',
          kind: 'write',
          prompt: 'Write one log entry in five lines starting with “Date:”, “Score:”, “Effort:”, “Arousal:” and “Evidence:”. Use real-looking numbers.',
          starter: 'Today was fine.',
          tests: [
            { name: 'About 15 to 70 words', words: [15, 70] },
            { name: 'Has all five labels', count: 'date\\s*:|score\\s*:|effort\\s*:|arousal\\s*:|evidence\\s*:', min: 5, flags: 'i' },
            { name: 'Includes numbers', count: '\\d+', min: 4 },
          ],
          hints: [
            'Each line starts with its label and a colon.',
            'Score, effort and arousal should be numbers.',
            'Evidence is one sentence about something you did well.',
          ],
          solution: 'Date: Tuesday, week 1\nScore: 13 of 20\nEffort: 7 out of 10\nArousal: 5 out of 10\nEvidence: I kept my follow-through on the last eight shots.',
          review: 'The entry should use all five labels, with numbers for the score, effort and arousal and one concrete line of evidence.',
          after: 'That entry takes a minute and gives your future self real data.',
        },
      },
      {
        explain: {
          ask: 'Explain why you log a missed day instead of erasing it.',
          look: ['data', 'honest', 'pattern', 'why', 'plan'],
          model: 'A missed day is information. Logging it with a reason shows what gets in the way, so you can fix the plan. Erasing it makes the plan look better than it is and hides the problem.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Keep the log quick: date, plan done, your number, effort and arousal, one evidence line, and whether your if-then plan was used.',
      'Fill it in within minutes of finishing. A missed day goes in as a miss, with a reason, and is never erased.',
      'One miss is a bump; two in a row is a pattern. Restart with the smallest version of the plan.',
      'Measure the same way every time. Stop for sharp pain, dizziness or chest tightness and see a doctor.',
    ],
    words: [
      { term: 'daily log', means: 'a short, same-every-time record of each session' },
      { term: 'adherence', means: 'how much of a plan you actually did, as a percent' },
      { term: 'miss', means: 'a planned session that did not happen, recorded as it was' },
      { term: 'measurement drift', means: 'changing how you measure so numbers no longer compare' },
    ],
    homework: {
      deed: 'Project step 2: set up your log and complete a week of entries',
      how: '1. Set up a log (notebook, notes app or sheet) with columns: date, plan done Y/N, your number, effort 1–10, arousal 1–10, if-then used Y/N, one evidence line. 2. Follow your plan this week. 3. Within five minutes of each session, fill in a row. Record misses honestly, with a reason. 4. At the end of the week, compute your adherence (sessions done ÷ planned) and your week-one average. 5. Stop and see a doctor for sharp pain, dizziness or chest tightness. About 15 minutes to set up, then five minutes after each session.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin204-15',
    title: 'Project: read your data and improve the plan',
    minutes: 14,
    goals: [
      'Compute adherence, change in average and your best arousal level from your log',
      'Tell a real trend from one lucky day',
      'Choose one change, write it as an if-then plan and set a date to look again',
    ],
    steps: [
      {
        say: 'You are about halfway. A good practitioner stops here, reads the data and only then changes the plan. Today you do exactly that.',
        board: {
          title: 'Lesson 15: Read and Improve',
          lines: [
            'Four numbers from the log',
            'Trend or luck?',
            'Pick the cause, then one change',
            'Write the change as an if-then plan',
          ],
        },
      },
      { say: 'Four numbers tell you most of what you need to know. You can compute all of them in a few minutes, on paper or in a spreadsheet.' },
      { say: 'None of this needs fancy software. Paper and a calculator are enough. What matters is the order: numbers first, then a cause, then one decision.' },
      {
        say: 'Here is your review sheet. Fill it in from your log, then read it as a whole before you decide anything.',
        board: {
          title: 'The review sheet',
          lines: [
            '1. ADHERENCE: sessions done ÷ planned',
            '2. TREND: week-1 average vs week-2 average',
            '3. ZONE: your average score at each arousal level',
            '4. EVIDENCE: which sources your log lines came from',
          ],
        },
      },
      {
        solve: {
          title: 'The trend',
          prompt: 'Week 1 sessions scored 12, 12, 13 and 13. Week 2 sessions scored 14, 13, 15 and 14. How much did the average rise from week 1 to week 2?',
          answer: 1.5,
          hints: [
            'Week 1 total is 50, so its average is 12.5.',
            'Week 2 total is 56, so its average is 14.',
            '14 − 12.5 = 1.5.',
          ],
          solution: 'Week 1: 50 ÷ 4 = 12.5. Week 2: 56 ÷ 4 = 14. The average rose 14 − 12.5 = 1.5.',
          after: 'A rise of one and a half is faster than the one-a-week pace a 12-to-16 goal needs.',
        },
      },
      {
        say: 'But is that a trend or luck? Look at the direction across all the rows, not at one.',
        board: {
          title: 'Trend or luck?',
          lines: [
            'Trend: several points moving the same way',
            'Luck: one jump, then back to normal',
            'Ask: would a lower day next time surprise me?',
            'Wait for four to six rows before acting',
          ],
        },
      },
      {
        check: {
          ask: 'Scores were 12, 13, 12, then one day of 17. What is the best reading?',
          replies: [
            'She has improved a lot',
            'One high day is not a trend; keep logging and watch the next few',
            'The log is broken',
            'She should change the plan now',
          ],
          right: 1,
          why: 'A single high number could be luck or an easy day. A trend shows up as several points moving the same way, so wait for more rows before acting.',
        },
      },
      { say: 'Now your zone. Group the rows by arousal rating and average each group, as you did for Mia in Lesson 6.' },
      {
        solve: {
          title: 'Your zone, from four rows',
          prompt: 'Your rows: arousal 3 scored 12; arousal 5 scored 14; arousal 5 scored 15; arousal 8 scored 11. What was your average score at arousal 5?',
          answer: 14.5,
          hints: [
            'Use only the two rows with arousal 5.',
            '14 + 15 = 29.',
            '29 ÷ 2 = 14.5.',
          ],
          solution: 'Rows at arousal 5: 14 and 15. Average = (14 + 15) ÷ 2 = 14.5. Your best level so far looks like 5, and you say “looks like” until you have more rows.',
          after: 'If your best rows sit near 5, a warm-up that lands you there is worth building.',
        },
      },
      { say: 'Be fair to yourself in the numbers. Compare you with the you of four weeks ago, never with someone else’s best day.' },
      { say: 'Then the evidence lines. Tag each: mastery, vicarious, persuasion or body state. With no mastery lines, you are not collecting your own proof.' },
      {
        say: 'Now match what you found to a change. Make exactly one change, so that you can tell afterward whether it helped.',
        board: {
          title: 'Diagnose, then change one thing',
          lines: [
            'Adherence low → shrink or move the session',
            'Adherence fine, no progress → change the practice itself',
            'Scores fall when tense → add breathing or a cue routine',
            'Motivation low → restore a need: choice, progress, a partner',
          ],
        },
      },
      {
        check: {
          ask: 'A player kept only 50% of sessions, and the misses were all on days with early classes. What is the best change?',
          replies: [
            'Tell herself to try harder',
            'Move the sessions to a time that fits her schedule',
            'Add more sessions',
            'Switch to a new target',
          ],
          right: 1,
          why: 'The log points at a schedule clash, so fix the schedule. Trying harder or adding sessions leaves the cause untouched.',
        },
      },
      { say: 'Write the change as an if-then plan with a date to look again. Leave everything else alone for those two weeks, or you will not know what worked.' },
      {
        say: 'Most mistakes at this step are avoidable. Here are the four to watch for.',
        board: {
          title: 'Review mistakes',
          lines: [
            'Reading too much into a few rows',
            'Changing five things at once',
            'Blaming yourself instead of the plan',
            'Treating a plateau as failure (plateaus are normal)',
          ],
        },
      },
      { say: 'After you change one thing, keep logging exactly as before. The log is the test of whether the change worked.' },
      {
        code: {
          title: 'Write your review note',
          kind: 'write',
          prompt: 'Write a short review note. Give your adherence, how your average changed, one change you will make and why. Use real or realistic numbers.',
          starter: 'Things are going okay and I will keep going.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Gives an adherence figure', uses: 'adherence|\\d+\\s*%|percent', flags: 'i' },
            { name: 'Mentions the average', uses: 'average', flags: 'i' },
            { name: 'Names a change', uses: 'change|move|add|shrink|switch', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|since|so that', flags: 'i' },
            { name: 'Includes numbers', count: '\\d+', min: 3 },
          ],
          hints: [
            'Start with the numbers: adherence and the change in your average.',
            'Name one change, such as moving sessions to mornings.',
            'Say why, using something from your log.',
          ],
          solution: 'Review at the end of week 2. My adherence was 75%, six of eight sessions. My average rose from 12.5 to 14. The two misses were both Tuesdays with an early class. I will make one change: move Tuesday’s session to 7 PM because the log shows I am free then. I will look again at the end of week 4 and keep everything else the same.',
          review: 'The note should give real numbers from the log, name one change, tie it to a cause in the data and say when it will be looked at again.',
          after: 'One change, one reason, one date. That is how a plan improves instead of drifting.',
        },
      },
      {
        explain: {
          ask: 'Explain why you change only one thing at a time after a review.',
          look: ['one', 'cause', 'tell', 'effect', 'data'],
          model: 'If I change several things at once and my numbers move, I will not know which change did it. One change makes the next two weeks of data a fair test of that change.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Review four numbers: adherence, the change in your average, your average at each arousal level, and the sources of your evidence lines.',
      'A trend is several points moving together. One lucky or unlucky day proves nothing.',
      'Match the problem to the change: low adherence means fix the schedule or size; no progress means change the practice; tension means add a routine.',
      'Make one change, write it as an if-then plan, set a review date and leave the rest alone.',
    ],
    words: [
      { term: 'trend', means: 'several data points moving in the same direction over time' },
      { term: 'plateau', means: 'a stretch where progress levels off, which is normal' },
      { term: 'review sheet', means: 'a short summary of adherence, trend, zone and evidence' },
      { term: 'one-change rule', means: 'changing one thing at a time so you can tell what worked' },
    ],
    homework: {
      deed: 'Project step 3: review your log, pick one change and try it',
      how: '1. Compute your adherence, week-1 and week-2 averages and your average at each arousal level (say “looks like” if you have few rows). 2. Tag your evidence lines by source. 3. Decide the likely cause of your biggest problem. 4. Choose one change and write it as an if-then plan. 5. Write a half-page review note with the numbers, the change, the reason and the date you will look again. 6. Start the change this week. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin204-16',
    title: 'Project: finish it, show it and use it',
    minutes: 14,
    goals: [
      'Compare final results with the baseline and report them honestly',
      'Write a one-page report and a truthful résumé bullet',
      'Tell the project as a short interview story and choose what to learn next',
    ],
    steps: [
      {
        say: 'Four weeks are done. This lesson turns your project into something finished that you can show: a report, a résumé line and a story you can tell.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Final numbers against the baseline',
            'An honest one-page report',
            'A résumé bullet and a portfolio page',
            'An interview story, and what to learn next',
          ],
        },
      },
      { say: 'First, the result. Compare your last week’s average with your baseline. Do it as a percent change, because percents are what people compare.' },
      {
        solve: {
          title: 'The percent change',
          prompt: 'Your baseline was 12 makes out of 20. Your last-week average is 15. By what percent did you improve?',
          answer: 25,
          unit: 'percent',
          accept: ['25%', '25.0'],
          hints: [
            'The gain is the final number minus the baseline.',
            '15 − 12 = 3.',
            '3 ÷ 12 = 0.25, which is 25%.',
          ],
          solution: 'Gain = 15 − 12 = 3. Percent change = 3 ÷ 12 = 0.25 = 25%. (Note: 12 of 20 is 60%, and 15 of 20 is 75%, which is 15 percentage points higher. Say which one you mean.)',
          after: 'Notice the two ways to say it: a 25% improvement, or 60% to 75%. Both are true, so say which.',
        },
      },
      { say: 'Report it honestly, even if you missed the goal. A missed goal with a clear reason is still a strong project. A neat story that is not true is not.' },
      {
        say: 'The report is one page. Anyone should be able to read it in two minutes and see what you did and what you found.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, target and dates',
            'Baseline → final, with a small chart or table',
            'What I did: the plan in two lines',
            'What the data showed: adherence, zone, evidence',
            'What I would change next time',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence in the report is the most honest?',
          replies: [
            'My plan caused a 25% improvement and proves this method works for everyone.',
            'My makes rose from 12 to 15 of 20 with 80% of sessions kept; other things may have helped.',
            'I improved because I have natural talent.',
            'I improved a lot, no need for numbers.',
          ],
          right: 1,
          why: 'It gives the numbers and admits that one person’s four weeks cannot prove a cause. A project like this shows a pattern, not a proven method.',
        },
      },
      { say: 'Now the résumé. It is a personal project, so call it that. Do not claim clients, credentials or a job you did not have. Facts and numbers do the work.' },
      {
        say: 'A résumé bullet has a simple formula: a strong verb, what you did and a number that shows the result.',
        board: {
          title: 'The résumé bullet',
          lines: [
            'VERB + WHAT + NUMBER + RESULT',
            'Designed and tracked a four-week performance plan',
            'using goal setting and a daily log;',
            'raised free-throw accuracy from 60% to 75%.',
            'Label it “personal project.” Do not overclaim.',
          ],
        },
      },
      {
        check: {
          ask: 'Which bullet is best for a résumé?',
          replies: [
            'Sport psychologist who worked with clients to raise performance',
            'Did a project about getting better at basketball',
            'Planned and logged a 4-week personal plan; raised free throws from 60% to 75%',
            'Expert in mental skills training',
          ],
          right: 2,
          why: 'It uses an action, a method and a number, and it claims only what you did. The first and last overclaim, and the second is vague.',
        },
      },
      { say: 'For a portfolio, add the report, a simple chart of your numbers and the plan. Leave private details, such as health or mood, out of what you share.' },
      { say: 'In an interview, use STAR: Situation, Task, Action, Result. Keep it to about a minute: a story with a number in the middle and a lesson at the end.' },
      {
        say: 'Here is your project told in STAR form. Say yours aloud once before you need it.',
        board: {
          title: 'The project as a STAR story',
          lines: [
            'SITUATION: I wanted to make the intramural team',
            'TASK: raise my free throws from 12 to 16 of 20',
            'ACTION: goals, a daily log, if-then plans, a week-2 review',
            'RESULT: 15 of 20, 80% adherence, one change that helped',
          ],
        },
      },
      {
        code: {
          title: 'Write two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets about your project, each on its own line starting with a dash. Each should use a verb, say what you did, give a number and claim nothing untrue.',
          starter: 'Did a project about sports psychology.',
          tests: [
            { name: 'About 25 to 80 words', words: [25, 80] },
            { name: 'Two bullet lines', count: '(^|\\n)\\s*-\\s', min: 2 },
            { name: 'Includes numbers', count: '\\d+', min: 2 },
            { name: 'Uses an action verb', uses: 'planned|designed|tracked|raised|improved|built|analyzed|logged|increased', flags: 'i' },
            { name: 'No overclaiming', lacks: 'expert|certified|clients|patients|licensed', flags: 'i' },
          ],
          hints: [
            'Start each line with a dash and a verb such as Planned, Tracked or Raised.',
            'Use your real numbers, such as 12 to 15 makes or 80% of sessions.',
            'Avoid words that claim a job you did not have.',
          ],
          solution: '- Planned and tracked a four-week personal performance plan with goal setting and a daily log, keeping 80% of planned sessions.\n- Raised free-throw accuracy from 60% to 75% (12 to 15 of 20) and cut my misses by moving sessions after a week-2 data review.',
          review: 'Each bullet should lead with a verb, say what was done and include a number, with nothing that claims a credential or clients.',
          after: 'Those two bullets are true, specific and checkable, which is what a reader trusts.',
        },
      },
      { say: 'Whatever the final numbers are, you did something most people only plan: you measured, adjusted and finished. That is worth saying out loud.' },
      { say: 'What next? SPSY 301 teaches imagery, breathing and routines. COACH 202 teaches practice design. KIN 203 explains how skills are learned.' },
      { say: 'As work, this usually runs through coaching, a degree, supervised hours and certification. Volunteer coaching is the cheapest way to try it.' },
      {
        explain: {
          ask: 'Tell your project to an interviewer in your own words: the situation, what you did and what the data showed.',
          look: ['goal', 'log', 'baseline', 'data', 'change'],
          model: 'I wanted to improve my free throws, so I measured a baseline of 12 of 20, set goals and kept a daily log. At week two I read the data, made one change to my schedule and finished at 15 of 20, keeping 80% of my sessions.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Report the result as a number against your baseline, and say whether it is a percent change or a change in percentage points.',
      'Be honest. One person over four weeks shows a pattern, not a proven method. A missed goal with a clear reason is still strong.',
      'A résumé bullet is verb, what you did, a number and the result, labeled a personal project and claiming nothing you did not do.',
      'Tell it as a one-minute STAR story, then choose what to learn next: mental skills, practice design, motor learning.',
    ],
    words: [
      { term: 'percent change', means: 'the gain divided by the starting number, as a percent' },
      { term: 'percentage points', means: 'the plain difference between two percents' },
      { term: 'portfolio', means: 'a small collection of work you can show to others' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a work story' },
      { term: 'overclaiming', means: 'stating something that sounds bigger than what you actually did' },
    ],
    homework: {
      deed: 'Project step 4: finish your report, write a résumé bullet and share it',
      how: '1. Compute your final average, your percent change from baseline and your overall adherence. 2. Write the one-page report: title, baseline to final, what you did, what the data showed and what you would change. 3. Write two honest résumé bullets and a one-minute STAR story. 4. Show the report to one person (a coach, teacher or friend) and ask for one suggestion. 5. Save a copy of the log and report together in a folder you will keep. 40 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A coach lets players choose which warm-up drill to run each day. Which need in self-determination theory does this feed most?',
    replies: ['Autonomy', 'Competence', 'Relatedness', 'Extrinsic reward'],
    right: 0,
    why: 'Having some choice is autonomy. It can raise motivation even when the coach keeps control of the overall plan.',
  },
  {
    ask: 'After a loss, a player says, “I hit my serve target and improved my footwork.” Which orientation does this show?',
    replies: [
      'Ego orientation',
      'Task orientation',
      'Amotivation',
      'Extrinsic motivation only',
    ],
    right: 1,
    why: 'She judges success by improvement against her own plan, not by beating others. That is a task orientation, which tends to keep players learning after a loss.',
  },
  {
    ask: 'Which goal is a performance goal, as opposed to an outcome or process goal?',
    replies: [
      'Win the state championship',
      'Keep my eyes on the target through the whole throw',
      'Finish in the top three at the meet',
      'Cut my 400-meter time from 62 to 60 seconds',
    ],
    right: 3,
    why: 'A measurable standard the athlete can reach by her own effort, whoever else races, is a performance goal. Winning and placing depend on others.',
  },
  {
    ask: 'A coach gives the same loud pep talk to the whole team, and one player gets worse. Which idea best explains this?',
    replies: [
      'Arousal always hurts performance',
      'Each athlete has an individual zone of optimal arousal',
      'That player lacks motivation',
      'Anxiety never affects performance',
    ],
    right: 1,
    why: 'Individual zones differ. The same talk can lift one athlete into her best zone and push another past hers.',
  },
  {
    ask: 'Before the free throw, a shooter worries, “What if I miss and everyone blames me?” Which kind of anxiety is this?',
    replies: [
      'Somatic anxiety',
      'Physical arousal',
      'Cognitive anxiety',
      'Trait confidence',
    ],
    right: 2,
    why: 'Worry and doubts in the mind are cognitive anxiety. Somatic anxiety shows in the body, such as a pounding heart or sweaty palms.',
  },
  {
    ask: 'A quarterback reads the whole defense before the snap. Which type of attention is this?',
    replies: [
      'Broad-external',
      'Narrow-external',
      'Broad-internal',
      'Narrow-internal',
    ],
    right: 0,
    why: 'Broad means a wide field of view, and external means outside the body. Narrow-external would be eyes locked on a single target.',
  },
  {
    ask: 'Which action builds self-efficacy through its strongest source?',
    replies: [
      'Watching a champion on video',
      'Reading a motivational quote',
      'Succeeding at a series of small, achievable practice tasks',
      'Hearing a friend say, “You’ve got this”',
    ],
    right: 2,
    why: 'Mastery experience, doing it yourself, is the strongest source of self-efficacy because it is real evidence.',
  },
  {
    ask: 'A gymnast thinks, “Don’t fall off the beam.” What is a better approach, based on what you studied?',
    replies: [
      'Try harder not to think about falling',
      'Ignore the thought and say nothing',
      'Replace it with a short instructional cue about the movement',
      'Think about the crowd instead',
    ],
    right: 2,
    why: 'Trying to ban a thought often brings it up more. A short cue about what to do gives attention a job.',
  },
  {
    ask: 'A friend says, “I want to start running someday, but I’m not sure I’ll stick with it.” Which stage of change is she in?',
    replies: [
      'Contemplation',
      'Action',
      'Maintenance',
      'Precontemplation',
    ],
    right: 0,
    why: 'She is thinking about changing but unsure. Contemplators benefit from talking through pros and cons rather than being handed a rigid plan.',
  },
  {
    ask: 'A tug-of-war team does worse together than the sum of what each member can pull alone. Which idea best fits?',
    replies: [
      'Social cohesion has no effect on teams',
      'Only individual talent matters in team sports',
      'Teams always improve when effort is not measured',
      'Actual output is potential minus process losses, such as social loafing and poor coordination',
    ],
    right: 3,
    why: 'Steiner’s formula says that actual performance equals potential minus process losses. Loafing and poor timing are two such losses, and visible individual effort can shrink them.',
  },
  {
    ask: 'A swimmer’s 200 m time is 2:40 and she wants 2:30 in 10 weeks, improving the same amount each week. How much must she improve per week?',
    replies: ['0.5 seconds', '10 seconds', '1 second', '1.5 seconds'],
    right: 2,
    why: 'The gap is 2:40 − 2:30 = 10 seconds. Spread over 10 weeks, that is 10 ÷ 10 = 1 second per week, a pace she can picture.',
  },
  {
    ask: 'A shooter’s makes out of 20 at different arousal ratings: rating 3 gave 11 and 13, rating 5 gave 15 and 17, rating 8 gave 12 and 10. Which level looks like her zone?',
    replies: [
      'About 5: its average of 16 is highest, though two rows is a small sample',
      'About 3, because lower arousal is always better',
      'About 8, because high energy wins',
      'None; the numbers vary, so there is no zone',
    ],
    right: 0,
    why: 'The averages are 12 at rating 3, 16 at rating 5 and 11 at rating 8. Her best looks like 5, and with so few rows she says “looks like,” not “is.”',
  },
  {
    ask: 'A diver tells herself, “Don’t rush the approach.” Which rewrite follows what you studied about cues?',
    replies: [
      'Never rush again.',
      'I am the best diver here.',
      'Do not think about the approach at all.',
      'Smooth steps, tall posture.',
    ],
    right: 3,
    why: 'A cue is short, says what to do and is believable. The others are commands about what not to do, a slogan she may not believe, or a ban on a thought.',
  },
  {
    ask: 'Four rowers can each produce 250 watts alone, so the crew’s potential is 1,000 watts. Together they produce 850. What percent of potential was lost to process losses?',
    replies: ['5 percent', '15 percent', '25 percent', '85 percent'],
    right: 1,
    why: 'Loss = 1,000 − 850 = 150 watts. 150 ÷ 1,000 = 0.15, or 15%. Steiner’s idea: actual performance equals potential minus process losses.',
  },
  {
    ask: 'For several weeks a 14-year-old player seems withdrawn and says she feels worthless. What is the best thing her coach can do?',
    replies: [
      'Wait and see, because it is probably a phase',
      'Diagnose depression and start a mental skills plan',
      'Tell a parent what she has seen and suggest a doctor or school counselor',
      'Cut her practice time so she feels less pressure',
    ],
    right: 2,
    why: 'A coach notices and passes the worry on without diagnosing. A parent, a doctor or a counselor can help. If she talks of harming herself, call or text 988 in the U.S.',
  },
  {
    ask: 'A coach asks you to run a pre-match check-in for the team. Which approach is the most respectful and useful?',
    replies: [
      'Post everyone’s ratings so the team can support each other',
      'Require it, and bench anyone who skips',
      'Use it to diagnose anxiety disorders in players',
      'Keep it short and voluntary, say who sees it, and report averages without names',
    ],
    right: 3,
    why: 'A short, voluntary check-in with clear sharing rules keeps trust, so players answer honestly. Posting names, forcing answers or diagnosing all break that trust.',
  },
  {
    ask: 'A new gym member says, “I came three times, then work got crazy.” Which reply is a reflection?',
    replies: [
      'Work took over your evenings, so the gym slipped.',
      'You should come in the mornings.',
      'Why did you stop coming?',
      'Everyone gets busy, so try harder.',
    ],
    right: 0,
    why: 'A reflection says back what the person meant in your own words, so she feels heard. The others are advice, a question that may feel like blame, or a brush-off.',
  },
  {
    ask: 'A team survey shows “I enjoy being with this team” averaging 4.6 and “I know my role” averaging 2.9. What should the captain’s meeting focus on?',
    replies: [
      'More team dinners to raise cohesion',
      'Clarifying roles and shared goals, since task cohesion is weak',
      'Dropping the survey',
      'Replacing the lowest-rated players',
    ],
    right: 1,
    why: 'The team likes each other, so social cohesion is fine. Unclear roles point to weak task cohesion, which a meeting on roles and goals can fix.',
  },
  {
    ask: 'Why should you measure a baseline on two or three days before starting a four-week performance plan?',
    replies: [
      'To make the goal easier to hit',
      'To compare yourself with other people',
      'To know where you started, so you can tell whether anything changed',
      'Baselines are only for professional athletes',
    ],
    right: 2,
    why: 'Without a starting number you cannot tell whether four weeks changed anything. Averaging a few days keeps one lucky or bad day from setting your starting point.',
  },
  {
    ask: 'After four weeks a player’s free throws rose from 12 to 15 of 20, and she kept her plan on 80% of days. Which statement is the most honest?',
    replies: [
      'My makes rose from 12 to 15 while I followed the plan most days, though other things may have helped',
      'My plan caused a 25% improvement and proves the method works for everyone',
      'I improved because I have natural talent',
      'The result does not mean anything',
    ],
    right: 0,
    why: 'It states the numbers and the adherence and admits that one person’s four weeks cannot prove a cause. Overclaiming or dismissing the data would both be inaccurate.',
  },
];
