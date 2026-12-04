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
];
