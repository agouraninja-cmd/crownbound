// COACH 202 — Teaching Skills & Designing Practice. Professor Eliane Rutayisire,
// the Coaching Room in the Training Hall at Laurelcrest (stations: the
// demonstration table, the whiteboard of drills; Jasper the assistant coach
// stands at the whiteboard). Breaking a skill into teachable parts, practice
// plans with time and groups, feedback that changes behavior, and small-sided
// games. Builds on COACH 201 and on KIN 203 (motor learning). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'coach202-1',
    title: 'Breaking a skill into teachable parts',
    minutes: 13,
    goals: [
      'Break a skill into a short list of steps with one or two cues each',
      'Teach in three beats: explain, demonstrate, let them try',
      'Choose between teaching a skill whole or in parts, and find the first error in a chain',
    ],
    steps: [
      {
        say: 'Welcome back. In COACH 201 you learned who you want to be. Now the craft: teaching a skill so a real person can do it by Thursday.',
        board: {
          title: 'COACH 202 · Lesson 1: Teachable Parts',
          lines: [
            'Task analysis: a skill as a list of steps',
            'Cues: one or two words per step',
            'Explain, demonstrate, let them try',
            'Whole or part? Find the first error',
          ],
        },
      },
      { say: 'Think of something you do without thinking, like tying a shoe. Now try to explain it to a four-year-old. You will find out how many steps you skip.' },
      {
        say: 'Experts skip steps. A coach has to put them back. That is task analysis: breaking a skill into the steps a beginner needs.',
        board: {
          title: 'Task analysis: the right-handed layup',
          lines: [
            '1. Dribble toward the basket, ball in your right hand',
            '2. Step right, step left, jump off the LEFT foot',
            '3. Drive the right knee up, ball high on the right',
            '4. Lay the ball off the backboard with the right hand',
            'Cue: “Right, left, up.”',
          ],
        },
      },
      { say: 'Four steps, one cue. The cue is a handful of words that holds the whole thing in a player’s head while her body is moving.' },
      { say: 'Good cues are short, positive and about the movement. “Right, left, up.” “Eyes on the target.” “Reach.” A paragraph is not a cue.' },
      {
        check: {
          ask: 'You are teaching the push pass in soccer. Which cue is best?',
          replies: ['Don’t miss', 'Plant, point, push through the middle of the ball', 'Try to do it better', 'Remember everything from last week'],
          right: 1,
          why: 'It names three actions in order: plant the foot, point it at the target, push through. The others are wishes, not instructions.',
        },
      },
      {
        say: 'Now how to teach it. Three beats, and the order matters.',
        board: {
          title: 'Explain · Show · Try',
          lines: [
            'EXPLAIN: what and why, in under 30 seconds',
            'SHOW: from where they can see it, at full speed, then slowly',
            'TRY: as soon as you can, the first reps within a minute',
            'Then watch, and give feedback after the rep',
          ],
        },
      },
      { say: 'Players learn by doing, not listening. The longer you talk before they move, the less they keep. Keep the explanation short and the demo good.' },
      { say: 'Show it from the player’s own view. If you face them, your right arm looks like their left. Stand beside them, or have them mirror you.' },
      { say: 'Next question: do you teach the whole skill at once, or in parts? The answer depends on the skill.' },
      {
        say: 'A simple rule of thumb.',
        board: {
          title: 'Whole or part?',
          lines: [
            'WHOLE: quick, rhythmic skills (a swing, a throw)',
            '   The parts depend on each other. Slow it down, simplify.',
            'PART: long skills with separate pieces (a gymnastics routine)',
            '   Then put the parts back together right away',
            'Whole → parts → whole again',
          ],
        },
      },
      { say: 'Even when you teach in parts, you start and finish with the whole. Players need to see why each piece matters, and where it fits.' },
      { say: 'One more idea: errors come in chains. A shot may miss short because of a poor stance three steps earlier. Fix the first link.' },
      {
        check: {
          ask: 'A player’s layups keep hitting the front of the rim. She is jumping off her right foot. What do you fix first?',
          replies: ['The release of the ball', 'Which foot she jumps off, since the rest follows from it', 'How hard she shoots', 'Her eyes'],
          right: 1,
          why: 'Jumping off the wrong foot throws off her balance and her knee drive, and the miss follows. Fix the earliest error in the chain and the later ones often fix themselves.',
        },
      },
      {
        lab: {
          title: 'Jasper’s layup, slow motion',
          at: 0,
          intro: 'Come over to the demonstration table. Jasper will walk a layup through for us in slow motion, and you will watch for the error.',
          steps: [
            {
              do: 'Watch the approach',
              see: 'Jasper dribbles in with his right hand. He steps right, then left. His left foot plants and he rises. His weight is balanced over that foot.',
            },
            {
              do: 'Watch the finish',
              see: 'His right knee drives up, the ball goes high on the right, and his fingertips lay it off the backboard softly. He lands on two feet.',
            },
            {
              do: 'Watch a beginner try',
              ask: 'A beginner steps left, then right, and jumps off her right foot. Her shot goes wide. What is the FIRST error?',
              replies: ['She shot too hard', 'Her step order, so she jumps off the wrong foot', 'She looked at the hoop'],
              right: 1,
              why: 'Everything after the steps depends on the steps. Her jump foot is wrong, so her balance and knee drive are off. Fix it first.',
            },
            {
              do: 'Pick the cue',
              ask: 'Which cue fixes it?',
              replies: ['“Don’t jump off your right.”', '“Right, left, up.”', '“Try harder.”'],
              right: 1,
              why: 'It says what TO do, in order, in three words. She can hold that in her head while she moves.',
            },
          ],
          record: 'In your own words: how do you decide which error to fix first?',
          after: 'That is the whole method: look for the earliest error, give one cue, and watch the next rep.',
        },
      },
      {
        explain: {
          ask: 'A parent asks why you taught the layup in a slow, simple form and not by scrimmaging. Explain your reasoning.',
          look: ['steps', 'simple', 'slow', 'cue', 'whole'],
          model: 'Beginners cannot handle all the parts at once. I break the skill into steps, teach it slowly with one cue, and then put it back into the whole movement and later into games. That is how skills stick.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Break down a skill',
          kind: 'write',
          prompt: 'Pick a skill from a sport you know. Write 4 to 6 numbered steps for a beginner, then one short cue you would say. Use numbers 1., 2., 3.',
          starter: 'Hit the ball well.',
          tests: [
            { name: 'About 40 to 130 words', words: [40, 130] },
            { name: 'Has at least four numbered steps', count: '(^|\\n)\\s*\\d\\.', min: 4 },
            { name: 'Has no more than six numbered steps', count: '(^|\\n)\\s*\\d\\.', max: 6 },
            { name: 'Gives a cue', uses: '\\bcue\\b', flags: 'i' },
            { name: 'Steps are positive (no “don’t” or “never”)', lacks: '\\b(don[’\']t|do not|never)\\b', flags: 'i' },
          ],
          hints: [
            'List the steps in the order the body does them. Use the number and a period.',
            'Each step is one action: “1. Stand sideways to the net.” No more than six.',
            'End with “Cue: …” in two to four words, in positive words.',
          ],
          solution: '1. Stand with your feet shoulder-width apart and your side to the net.\n2. Toss the ball up in front of your hitting shoulder.\n3. Bend your knees, then reach up and hit the ball at full stretch.\n4. Finish with your racquet across your body.\nCue: “Toss, reach, finish.”',
          review: 'The steps should be in order, each one a single action a beginner could do, four to six of them, with one short positive cue. Flag steps that bundle several actions or are written as warnings.',
          after: 'Now try them on a friend. If they get stuck on a step, you have found a step that needs splitting.',
        },
      },
    ],
    recap: [
      'Task analysis puts the steps experts skip back into a skill. Give each step one or two cues, short and positive.',
      'Teach in three beats: explain briefly, show from the player’s view, then let them try.',
      'Teach quick, rhythmic skills whole; long skills with separate pieces in parts, then put them back together.',
      'Errors come in chains. Find the first one and fix it first.',
    ],
    words: [
      { term: 'task analysis', means: 'breaking a skill into the ordered steps a beginner needs' },
      { term: 'cue', means: 'a short word or phrase that holds a step or sequence in the athlete’s mind' },
      { term: 'demonstration', means: 'showing a skill so players can see it, from their own point of view' },
      { term: 'whole-part-whole', means: 'showing the whole skill, practicing the parts, then putting it back together' },
      { term: 'progression', means: 'a sequence of versions of a skill, from easier to harder' },
    ],
    homework: {
      deed: 'Teach someone a physical skill in three beats, with one cue',
      how: 'Choose a skill you know well, such as a free throw, a jump rope trick or a basic yoga pose. Write 4 to 6 steps and one cue. Teach it to someone in under 15 minutes: explain in 30 seconds, show it, let them try. Note which step they struggled with. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'coach202-2',
    title: 'Practice plans: time, groups, drills',
    minutes: 13,
    goals: [
      'Write a practice plan with blocks that have a time, a purpose and a group size',
      'Count how many repetitions each player gets and redesign a drill to raise it',
      'Run transitions and groups without losing practice time',
    ],
    steps: [
      {
        say: 'Last time, one skill. Now a whole practice. Look at the practice plan board on the wall, because we will fill it in together.',
        board: {
          title: 'Lesson 2: The Practice Plan',
          lines: [
            'Blocks: warm-up, skill, game-like, cool-down',
            'Each block: time, purpose, group, drill',
            'Active time: who is moving, and how often',
            'Transitions without lost minutes',
          ],
        },
      },
      { say: 'Jasper has a rule. If a player is standing in a line for more than a minute, he has designed a bad drill. That one rule will fix most practices.' },
      {
        say: 'Here is the shape of a practice, with times for a 60-minute session.',
        board: {
          title: 'A 60-minute practice',
          lines: [
            'Warm-up: 10 min, dynamic, ball skills built in',
            'Skill block: 15 min, the cue of the day, in stations',
            'Game-like block: 20 min, small-sided, uses the skill',
            'Team play or scrimmage: 10 min',
            'Cool-down and talk: 5 min',
          ],
        },
      },
      { say: 'Notice what is not there: standing and listening. Instructions are folded into the blocks, in short bursts between reps.' },
      { say: 'Group size is your first design choice. Pairs and threes keep everyone busy. A group of eight with one ball is a line in disguise.' },
      {
        say: 'Every block on a plan answers five questions. Write them in a grid.',
        board: {
          title: 'The plan grid',
          lines: [
            'WHAT: the drill, in a few words',
            'WHY: the one skill or idea it serves',
            'HOW LONG: minutes, and a hard stop',
            'WHO: groups and sizes, with a coach or captain',
            'WHAT NEEDED: balls, cones, space',
          ],
        },
      },
      { say: 'The “why” matters most. If you cannot say in one sentence why a drill is on the plan, cut it. Drills are there to teach, not to fill time.' },
      {
        check: {
          ask: 'Which line belongs on a good practice plan?',
          replies: ['Drill: shooting. Time: when it feels done.', 'Drill: 3-line layups. Why: they like it. Time: until the bell.', 'Drill: 2v1 passing. Why: spacing. 12 min. Groups of 3, two balls per group.', 'Drill: scrimmage. Why: fun. Time: rest of practice.'],
          right: 2,
          why: 'It has a purpose, a time, a group size and the equipment. The others have no end, no purpose or no plan for who does what.',
        },
      },
      {
        check: {
          ask: 'You have 20 players, four balls, 15 minutes, and you and Jasper to coach. Which setup is best?',
          replies: ['One line at one basket', 'Four groups of five, one ball each, you and Jasper circulating', 'Everyone watches a demonstration', 'A 10v10 scrimmage on one ball'],
          right: 1,
          why: 'Every player is in a small group with a ball, and two coaches can move between groups. The others leave most players standing or watching.',
        },
      },
      { say: 'Now the big lever: active time. Every extra minute a player is moving with a ball is a minute of learning. Watch what a simple change does.' },
      {
        say: 'A line drill versus stations. The same 15-minute block, the same 18 players, one rep takes 10 seconds.',
        board: {
          title: 'Reps per player in 15 minutes',
          lines: [
            '15 min = 900 seconds. One rep = 10 seconds.',
            'LINE: 18 players share one ball. 900 ÷ 10 = 90 reps.',
            '   90 reps ÷ 18 players = 5 reps each',
            'STATIONS: 3 groups of 6 each with a ball.',
            '   90 reps per ball ÷ 6 players = 15 reps each',
          ],
        },
      },
      { say: 'Same space, coach and time, three times the reps. All we did was split the line into groups and give each group a ball.' },
      {
        lab: {
          title: 'Fix Jasper’s plan',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper’s plan has a problem, and you are going to find it.',
          steps: [
            {
              do: 'Read the plan',
              see: 'Jasper wrote: “Warm-up laps 15 min. Layup lines 20 min, one ball. Scrimmage 15 min, ten players on one court, six on the bench. Cool-down 5 min.”',
            },
            {
              do: 'Find the waste',
              ask: 'Which block wastes the most player time?',
              replies: ['The cool-down', 'Layup lines with one ball', 'The warm-up laps'],
              right: 1,
              why: 'Twenty minutes with one ball and a line means most players are standing. Reps per player are tiny. That is the largest loss in the plan.',
            },
            {
              do: 'Choose the fix',
              ask: 'How do you fix the layup block?',
              replies: ['Make the line shorter and the lecture longer', 'Three baskets, three small groups, a ball each', 'Cut the block'],
              right: 1,
              why: 'More baskets and more balls mean more reps with no extra time. The skill still gets taught, and each player gets about three times the reps.',
            },
            {
              do: 'Fix the scrimmage',
              ask: 'Six players sit out the 15-minute scrimmage. What is a better way?',
              replies: ['Play 4v4 on two courts so all sixteen are in', 'Let them watch and learn', 'Run the bench players laps'],
              right: 0,
              why: 'Small-sided games put everyone in, and each player touches the ball more. Watching is not practice.',
            },
          ],
          record: 'In your own words: what is the single question you would ask of every block in a plan?',
          after: 'Ask this about every block: “Who is moving right now?” If the answer is “only a few,” redesign it.',
        },
      },
      {
        solve: {
          title: 'Reps with stations',
          prompt: 'A 12-minute block: 16 players and one ball in a line drill. Each rep takes 12 seconds. You redesign it as 4 groups of 4, each group with its own ball. How many reps does each player get now?',
          answer: 15,
          unit: 'reps',
          accept: ['15 reps'],
          hints: [
            '12 minutes is 720 seconds. One rep takes 12 seconds, so a ball can do a certain number of reps in the block.',
            'That is 720 ÷ 12 = 60 reps per ball. Now share them among the players in one group.',
            'Each group of 4 shares 60 reps: 60 ÷ 4 players.',
          ],
          solution: '12 min = 720 s. 720 ÷ 12 = 60 reps per ball. Each group of 4 shares one ball, so 60 ÷ 4 = 15 reps each. (In the single line each player got 60 ÷ 16 = 3.75.)',
          after: 'From under 4 reps to 15, with no extra time. This simple sum belongs on every plan you write.',
        },
      },
      { say: 'Transitions are the other leak. Set up equipment early, give the next instruction as players jog over, and use a signal to start and stop.' },
      { say: 'Plan a spare. Keep one five-minute game in your pocket for when a drill ends early, and know which block you will cut if you run late.' },
      {
        note: {
          prompt: 'Write a one-block plan for a skill you know: what, why, how long, who, and what you need.',
          example: 'Passing: 2v1 in groups of 3. Why: spacing. 12 minutes. Two balls per group. Cones for the grid.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A 60-minute practice plan',
          kind: 'write',
          prompt: 'Write a 60-minute practice plan for a team you choose. Give each block a number of minutes, a purpose and the group size. Include a warm-up, a game-like block and a cool-down.',
          starter: 'Practice: run laps, then play.',
          tests: [
            { name: 'About 60 to 170 words', words: [60, 170] },
            { name: 'Has a warm-up', uses: '\\bwarm', flags: 'i' },
            { name: 'Has a game-like block (game, scrimmage, small-sided)', uses: '\\b(game|games|scrimmage|small-sided|3v3|2v2|4v4)\\b', flags: 'i' },
            { name: 'Has a cool-down', uses: '\\b(cool|stretch|wrap)', flags: 'i' },
            { name: 'Gives minutes for at least four blocks', count: '\\b\\d{1,2}\\s?(min|minutes)\\b', min: 4 },
            { name: 'Names group sizes or groups', uses: '\\b(groups?|pairs?|partners?|teams? of|stations?|\\d ?v ?\\d)\\b', flags: 'i' },
          ],
          hints: [
            'Make a list: warm-up, skill block, game-like block, team play, cool-down. Put minutes on each.',
            'Say how the players are grouped: “groups of 4,” “pairs,” “3v3.”',
            'Check that the minutes add up to 60, and that no block leaves most players standing.',
          ],
          solution: 'Warm-up, 10 minutes: pairs pass the ball while jogging, to get loose and touch the ball. Skill block, 15 minutes: stations of 4 players with one ball each, using the cue “plant, point, push.” Game-like block, 20 minutes: 4v4 games on small grids, with points for three passes in a row. Team scrimmage, 10 minutes: two full teams, coach stops play only once or twice. Cool-down and talk, 5 minutes: walk, stretch, and name one thing we did well.',
          review: 'The plan should have a block for each part of practice, with minutes, a stated purpose and group sizes. Look for blocks where players stand, and for a plan that does not add up to the time available.',
          after: 'Check your own math: do the blocks add to 60? If not, cut the least useful one.',
        },
      },
    ],
    recap: [
      'A good plan gives each block a time, a purpose, a group and the equipment. If you cannot say why a drill is there, cut it.',
      'Active time is the measure: reps per player. Split lines into groups with a ball each to multiply it.',
      'Put everyone in the game: small-sided games beat having half the team watch.',
      'Cut transitions: set up early, give the next instruction on the move, and use a start-and-stop signal.',
    ],
    words: [
      { term: 'practice plan', means: 'a written schedule of blocks with times, purposes, groups and equipment' },
      { term: 'block', means: 'one timed part of a practice with a single purpose' },
      { term: 'active time', means: 'the minutes a player is actually moving and doing the skill' },
      { term: 'station', means: 'a small area where a small group repeats one drill' },
      { term: 'transition', means: 'the time spent moving from one activity to the next' },
      { term: 'repetition', means: 'one attempt at a skill; the unit of practice' },
    ],
    homework: {
      deed: 'Write a one-hour practice plan and count the reps per player',
      how: 'Use a sport you know and a skill you could teach. Write a plan with at least four blocks, each with minutes, a purpose, groups and equipment. Pick one block and compute reps per player with the seconds-per-rep method. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'coach202-3',
    title: 'Feedback that changes behavior',
    minutes: 13,
    goals: [
      'Tell feedback about results from feedback about the movement',
      'Give one clear, positive cue and then watch the next rep',
      'Give less feedback as players improve, and ask before you tell',
    ],
    steps: [
      {
        say: 'A perfect lesson and a perfect plan still go nowhere without feedback. But a lot of feedback does not help. Let’s see why.',
        board: {
          title: 'Lesson 3: Feedback That Works',
          lines: [
            'Two kinds: results and movement',
            'One cue, then watch the next rep',
            'Where players should put their attention',
            'Give less over time. Ask before you tell.',
          ],
        },
      },
      { say: 'The test of feedback is simple. Did the next attempt change? If it did not, the feedback did not work, however true it was.' },
      {
        say: 'Two kinds of feedback.',
        board: {
          title: 'Results vs movement',
          lines: [
            'KNOWLEDGE OF RESULTS: what happened',
            '   “It landed two feet long.”',
            'KNOWLEDGE OF PERFORMANCE: how it was done',
            '   “Your toss drifted behind your head.”',
            'Beginners need the second more than experts do.',
          ],
        },
      },
      { say: 'Players can see results themselves: the ball is long or short. What they cannot feel is the movement that caused it. That is where you help.' },
      {
        say: 'Good feedback about movement has four traits.',
        board: {
          title: 'A good correction',
          lines: [
            'SPECIFIC: one thing, not three',
            'POSITIVE: what to do, not what to avoid',
            'USEFUL NOW: tied to the next rep',
            'SHORT: a cue, not a lecture',
          ],
        },
      },
      { say: 'Timing counts too. Let the rep finish. Give a few seconds so the player can feel what happened, then speak.' },
      { say: 'Praise works the same way. “Good job” is nice. “Your toss stayed in front of you that time” tells her what to repeat.' },
      {
        check: {
          ask: 'A player’s free throws fall short. Which feedback is best?',
          replies: ['You need to shoot better', 'That was short again.', 'Use your legs. Push up and follow through to the rim.', 'Stop rushing, stop dropping your elbow, and shoot higher'],
          right: 2,
          why: 'It gives one specific, positive cue she can use on the very next shot. The others judge, only repeat the result, or give three corrections at once.',
        },
      },
      { say: 'Here is a useful finding. Where a player puts her attention changes how she moves. Thinking of the target, not the body, often smooths a movement.' },
      {
        say: 'This is called an external focus. Compare two cues for a golf swing or a throw.',
        board: {
          title: 'Internal vs external focus',
          lines: [
            'INTERNAL: “Straighten your elbow, snap your wrist.”',
            'EXTERNAL: “Throw the ball through the hoop.”',
            'External cues point at the effect, the target',
            'Research on motor learning generally favors external',
            'Use body cues only when you must',
          ],
        },
      },
      { say: 'Next, how often. If you comment on every rep, players start to wait for you and stop feeling for themselves. Give less as they improve.' },
      { say: 'Start with feedback often, then pull back. After a few reps, let a player try several in a row, and give a short summary at the end.' },
      { say: 'And before you correct, ask. “What did you feel?” “What would you change?” Then she thinks, and you learn what she noticed. She also owns the fix.' },
      {
        check: {
          ask: 'A player has made 12 good serves in a row. How should your feedback change?',
          replies: ['Comment on every serve to keep her sharp', 'Say less, and ask her to rate the next few', 'Stop watching', 'Give her three new things to fix'],
          right: 1,
          why: 'As skill grows, feedback should fade so the player learns to feel her own movement. Ask her to rate and adjust. You step in when something changes.',
        },
      },
      {
        lab: {
          title: 'Jasper’s three comments',
          at: 0,
          intro: 'Come to the demonstration table. Jasper is working with a player on a throw, and he is going to try three kinds of comments. Choose the winner.',
          steps: [
            {
              do: 'Hear the first comment',
              see: 'Jasper says, “No, no, not like that! Your arm is all wrong.” The player freezes. The next throw is stiffer than the last.',
            },
            {
              do: 'Hear the second comment',
              see: 'Jasper says, “Step toward the target and throw it to my glove.” The next throw is smoother and lands in the glove.',
            },
            {
              do: 'Read the difference',
              ask: 'Why did the second comment work better?',
              replies: ['It was louder', 'It was positive, tied to a target, and gave one thing to do', 'It was longer'],
              right: 1,
              why: 'It said what to do, named a target and kept to one idea. The first one only judged, and a judged player freezes.',
            },
            {
              do: 'Try an open question',
              ask: 'After the third throw Jasper asks, “What did you feel?” What is the main benefit of that?',
              replies: ['It saves time', 'She notices her own movement, and you learn what she noticed', 'It avoids saying anything'],
              right: 1,
              why: 'Self-assessment builds the player’s own feel for the skill. Your feedback then fills the gap in what she did not notice.',
            },
          ],
          record: 'In your own words: how will you tell whether your feedback worked?',
          after: 'Watch the next rep. Behavior is the proof. If nothing changes, change the cue, not the volume.',
        },
      },
      {
        explain: {
          ask: 'A new assistant coaches by shouting corrections after every single rep. Explain why that backfires and what to do instead.',
          look: ['less', 'ask', 'one', 'cue', 'next'],
          model: 'Constant correction teaches players to wait for you, and it overloads them. Give one clear cue, then watch the next rep. Ask the player what she felt, and give feedback less often as she improves.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite three comments',
          kind: 'write',
          prompt: 'Rewrite these comments as good feedback. Use a positive cue, one idea each, and ask one question: “You’re always late on the volley.” “Stop dropping your elbow.” “That was awful.”',
          starter: 'You’re always late. Stop dropping it. That was awful.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Has no “stop”, “don’t”, “never” or “always”', lacks: '\\b(stop|don[’\']t|do not|never|always|awful)\\b', flags: 'i' },
            { name: 'Gives a positive cue (try, aim, reach, step, keep, send)', uses: '\\b(try|aim|reach|step|keep|send|lead|finish|hold|move)\\b', flags: 'i' },
          ],
          hints: [
            'Turn a judgment into a thing to do: “Step in early and meet the ball in front of you.”',
            'Replace “stop dropping your elbow” with what the elbow should do: “Keep your elbow up.”',
            'Add one question, like “What did you feel on that one?”, and avoid “always” and “never.”',
          ],
          solution: 'Step in early and meet the ball out in front of you. Keep your elbow up as you swing. That one got away from you, so what did you feel at contact? Try the next three and tell me what changes.',
          review: 'Each rewrite should replace a judgment or a prohibition with one specific positive cue, ask at least one open question, and avoid always, never and labels.',
          after: 'Say them out loud once. Feedback sounds different spoken, and it is easy to slip back into the old words.',
        },
      },
    ],
    recap: [
      'Feedback works if the next rep changes. Judge it by behavior, not by whether it was true.',
      'Results are what happened; performance is how it was done. Correct the movement with one specific, positive cue.',
      'External cues that point at the target tend to work better than cues about body parts.',
      'Ask before you tell, and give less as players improve so they learn to feel it themselves.',
    ],
    words: [
      { term: 'knowledge of results', means: 'feedback about the outcome of an attempt, such as where the ball landed' },
      { term: 'knowledge of performance', means: 'feedback about how the movement was done' },
      { term: 'external focus', means: 'attention on the effect of a movement, such as the target, rather than on body parts' },
      { term: 'internal focus', means: 'attention on the body’s own movement, such as the elbow or wrist' },
      { term: 'fading feedback', means: 'giving less frequent feedback as a player improves' },
      { term: 'self-assessment', means: 'the player judging her own attempt, such as “what did you feel?”' },
    ],
    homework: {
      deed: 'Coach a friend on a skill and give three pieces of feedback',
      how: 'Teach a friend a small skill like a basketball free throw or a juggling pattern. Give three pieces of feedback: one that is a positive cue, one that points at the target, and one that is an open question. Note whether the next rep changed each time. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'coach202-4',
    title: 'Small-sided games and fun that teaches',
    minutes: 13,
    goals: [
      'Explain why small-sided games teach tactics and give more touches',
      'Change a game with four levers: players, space, rules and equipment',
      'Design a game that rewards the skill you are teaching and keeps everyone in',
    ],
    steps: [
      {
        say: 'Jasper told you at the start: end every practice with a game. Today I’ll show you why, and how to build games that teach.',
        board: {
          title: 'Lesson 4: Games That Teach',
          lines: [
            'Why small-sided games work',
            'Four levers to change a game',
            'Rewarding the skill you are teaching',
            'Keeping everyone in, and everyone happy',
          ],
        },
      },
      { say: 'Drills teach technique. Games teach decisions: when to pass, where to stand, when to go. A player who can only do drills has half a skill.' },
      {
        say: 'The idea has a name: Teaching Games for Understanding. You start with a game, not a drill.',
        board: {
          title: 'Game · Question · Practice · Game',
          lines: [
            '1. PLAY a simple version of the game',
            '2. ASK: “What problem did you run into?”',
            '3. PRACTICE the skill or idea that solves it',
            '4. PLAY again and see if it helps',
          ],
        },
      },
      { say: 'The players meet the problem before they hear the answer. A player who has just been trapped without a pass option really wants to hear about spacing.' },
      { say: 'Small-sided games give more touches and more decisions. A full game has twenty-two players and one ball. A 3v3 has six.' },
      {
        say: 'Let me show the arithmetic of touches. Suppose a ball gets 120 touches in a 10-minute game, shared evenly.',
        board: {
          title: 'Touches per player',
          lines: [
            '120 touches per ball in 10 minutes (assume)',
            '12 players, one ball: 120 ÷ 12 = 10 touches each',
            '6 players, one ball: 120 ÷ 6 = 20 touches each',
            'Fewer players per ball = more touches',
            'More balls = more games at once',
          ],
        },
      },
      {
        check: {
          ask: 'You have 12 players and want the most touches for each. Which setup?',
          replies: ['One 12-person game', 'Two 6v6 games on a big field', 'Three 2v2 games with a ball each', 'A line drill with one ball'],
          right: 2,
          why: 'Fewer players per ball means more touches and more decisions for each. Three 2v2 games put every player in with a ball of their own.',
        },
      },
      {
        say: 'Now the part that makes a coach valuable: changing a game so it teaches what you want. You have four levers.',
        board: {
          title: 'Four levers',
          lines: [
            'PLAYERS: how many, and how they are matched',
            'SPACE: bigger, smaller, narrow, with zones',
            'RULES: scoring, touches, restrictions',
            'EQUIPMENT: ball, goal, net height, targets',
            'Change ONE, watch, then change another',
          ],
        },
      },
      { say: 'Keep the rules few: one or two a game. If it takes a paragraph to explain the game, it is too complicated for the practice.' },
      { say: 'Say your team crowds around the ball. Give them a wide field and a rule: a goal only counts after a pass to a player on the sideline.' },
      { say: 'Same game, new problem. Now spreading out is how you win, and the players find it themselves, without a speech.' },
      {
        check: {
          ask: 'Your players keep shooting without passing. Which rule change most directly teaches passing?',
          replies: ['Make the goals bigger', 'A goal counts only after three passes in a row', 'Add more defenders', 'Shorten the game'],
          right: 1,
          why: 'The rule changes the scoring so the skill you want, passing, is the way to win. Bigger goals invite more shots, and more defenders do not target passing.',
        },
      },
      { say: 'A few guardrails. No elimination games where the weakest player sits out first. Keep teams balanced. Change the game when it stops working.' },
      {
        lab: {
          title: 'Design a game on the board',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has a problem: his players hold the ball too long. Help him design the game.',
          steps: [
            {
              do: 'Read the problem',
              see: 'Jasper writes: “Eight players, one ball each pair. They hold it forever, so nobody gets in position. We need a quick pass.”',
            },
            {
              do: 'Pick the lever',
              ask: 'Which rule best teaches a quick pass?',
              replies: ['A touch limit: two touches, then you must pass', 'A longer game', 'Bigger goals'],
              right: 0,
              why: 'A limit of two touches forces a quick decision. The other changes do not touch the problem, which is holding the ball.',
            },
            {
              do: 'Set the score',
              ask: 'How do you reward the skill in the score?',
              replies: ['A goal counts double if it follows three one-touch passes', 'Only the scorer gets credit', 'No score at all'],
              right: 0,
              why: 'Bonus points for the target skill make it the smart way to win. You do not have to nag.',
            },
            {
              do: 'Check everyone is in',
              see: 'Jasper makes it two 2v2 games on small fields, a ball each, so all eight play. When a ball goes out, a second one is in play within seconds.',
            },
          ],
          record: 'In your own words: what question do you ask yourself when you design a game?',
          after: 'The question is: “What skill do I want, and how can the score reward it?” You have just designed one.',
        },
      },
      {
        solve: {
          title: 'Touches in small games',
          prompt: 'Assume a ball gets 180 touches in a 12-minute game, shared evenly. You switch 12 players from one game on one ball to three 2v2 games, each with its own ball. How many touches per player in a 2v2?',
          answer: 45,
          unit: 'touches',
          accept: ['45 touches'],
          hints: [
            'In a 2v2 there are 4 players using one ball.',
            'Each game’s ball gets 180 touches, shared among its 4 players.',
            '180 ÷ 4 is the answer. (For comparison, 12 players on one ball would get 180 ÷ 12 = 15.)',
          ],
          solution: 'A 2v2 has 4 players on one ball. 180 ÷ 4 = 45 touches each. With all 12 on one ball it would be 180 ÷ 12 = 15, so the smaller games give three times as many.',
          after: 'Three times as many touches, and each one a decision. That is the arithmetic behind small-sided games.',
        },
      },
      {
        note: {
          prompt: 'Describe a game for a skill you know: the players, the space, one rule that rewards the skill, and the equipment.',
          example: '3v3 on a narrow court. A point only if the ball is passed to the wing first. One ball per game, cones for lines.',
        },
      },
      { say: 'And remember what Jasper said: players remember the fun parts, and that is how they come back. The game is not the dessert. It is part of the lesson.' },
      { pause: PAUSE },
    ],
    recap: [
      'Games teach decisions that drills cannot. Play, ask a question, practice, and play again.',
      'Smaller games mean more touches and more decisions. Fewer players per ball is the arithmetic.',
      'Change one lever at a time: players, space, rules or equipment. Let the score reward the skill you want.',
      'Keep everyone in, no elimination, balanced teams. Fun is how players come back.',
    ],
    words: [
      { term: 'small-sided game', means: 'a game with fewer players on a smaller space so each player gets more touches and decisions' },
      { term: 'Teaching Games for Understanding', means: 'a method that starts with a game, finds the problem, practices the skill, and returns to the game' },
      { term: 'constraint', means: 'a change to players, space, rules or equipment that steers what players do' },
      { term: 'touch', means: 'one contact with the ball by one player' },
      { term: 'game sense', means: 'a player’s ability to read a game and choose well' },
    ],
    homework: {
      deed: 'Invent and test a small game that teaches one skill',
      how: 'Pick a skill from a sport you know. Design a small-sided game: players, space, one rule that rewards the skill, equipment. Try it with two or more friends for ten minutes. Change one lever and try again. Write down what changed in how they played. 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A beginner’s overhand throws are wild. You notice she never steps toward the target. What should you coach first?',
    replies: ['The step toward the target, since the rest follows from it', 'Wrist snap', 'Throwing harder', 'Her follow-through height'],
    right: 0,
    why: 'Errors come in chains, and the step starts the chain. Fix the earliest error, give one cue, and watch the next throw.',
  },
  {
    ask: 'Which cue best fits “one or two words that hold a step in the player’s head”?',
    replies: ['Don’t lose your balance', 'Think about everything we covered', 'Plant, turn, throw', 'Try harder this time'],
    right: 2,
    why: 'It is short, positive and ordered. The others are wishes, prohibitions or too long to hold while moving.',
  },
  {
    ask: 'In the three-beat method for teaching a new skill, what is the order?',
    replies: ['Long lecture, one demo, then practice', 'Explain briefly, show it, then let players try', 'Let them try, then explain', 'Show it once and never explain'],
    right: 1,
    why: 'Short explanation, a good demonstration from the players’ view, and reps within a minute. The more players move, the more they keep.',
  },
  {
    ask: 'A drill has 16 players and one ball in a line. Each rep takes 10 seconds, and the block is 10 minutes. How many reps does each player get?',
    replies: ['6', '2.5', '10', '3.75'],
    right: 3,
    why: '10 minutes is 600 seconds, so 60 reps total. 60 ÷ 16 = 3.75 reps each. That tiny number is the case for stations.',
  },
  {
    ask: 'Which line belongs on a good practice plan?',
    replies: ['3v3 passing, 12 min, spacing, groups of 3, two balls each', 'Shooting drill: until it feels right', 'Run lines for the team, no purpose needed', 'Scrimmage for the rest of the time'],
    right: 0,
    why: 'It has a purpose, a time, group sizes and equipment. Without those a block is just time filled.',
  },
  {
    ask: 'A player hits long. Which feedback is clearest and most useful for the next attempt?',
    replies: ['Don’t hit so long', 'Try to be better', 'Short backswing; finish across your body', 'That was bad'],
    right: 2,
    why: 'It gives specific, positive things to do on the next rep. The others only judge or prohibit.',
  },
  {
    ask: 'Why do many coaches prefer an external focus (“hit the target”) to an internal one (“straighten your elbow”)?',
    replies: ['It is easier to say', 'Attention on the effect often makes movement smoother and learning stronger', 'It uses fewer words', 'Players like it better'],
    right: 1,
    why: 'Attention on the effect of a movement tends to produce smoother and more lasting skill than attention on body parts. Use body cues only when you must.',
  },
  {
    ask: 'A player has performed a skill well many times. How should your feedback change?',
    replies: ['Give feedback less often and ask her to judge her own attempts', 'Comment on every rep', 'Stop watching her', 'Add new corrections each rep'],
    right: 0,
    why: 'Fading feedback lets the player build her own feel for the skill. Constant feedback can make her dependent on you.',
  },
  {
    ask: 'You have 12 players and want each to get the most decisions with the ball. Which setup is best?',
    replies: ['One 12-player game', 'Two 6v6 games', 'Three 2v2 games, each with a ball', 'A drill line with one ball'],
    right: 2,
    why: 'Fewer players per ball means more touches and more decisions. Three 2v2 games put all twelve to work.',
  },
  {
    ask: 'Your team shoots without passing. Which rule change most directly teaches passing?',
    replies: ['Add more defenders', 'Make the goals bigger', 'Shorten the field', 'A goal counts only after three passes'],
    right: 3,
    why: 'Changing the scoring so the target skill is the way to win teaches it without lecturing. The other changes do not address passing.',
  },
];
