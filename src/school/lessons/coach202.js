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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'coach202-5',
    title: 'Teaching a complex skill in chunks',
    minutes: 12,
    goals: [
      'Group a skill’s many small movements into three to five chunks',
      'Give each chunk one cue and teach the chunks in a sensible order',
      'Test your own breakdown on a real beginner and fix the step that stalls',
    ],
    steps: [
      {
        say: 'Unit one gave you task analysis. Now a skill with a dozen moving pieces: the tennis serve. I taught it for fifteen years, and I got it wrong at first.',
        board: {
          title: 'Lesson 5: Chunking a Complex Skill',
          lines: [
            'Too many steps overload a beginner',
            'Chunks: group the pieces that go together',
            'One cue a chunk, one chunk at a time',
            'Test it on a real person',
          ],
        },
      },
      { say: 'Think of a skill you teach, or could. Count its small movements out loud. If you pass six, a beginner cannot hold them all in her head.' },
      { say: 'My first serve breakdown had eleven steps. Players nodded, then stood there. A list of eleven things is not teaching. It is a reading assignment.' },
      { say: 'The fix is chunking. You group movements that happen together into a few bigger pieces. A beginner can hold three or four pieces. Not eleven.' },
      {
        say: 'Here is the serve, rebuilt as three chunks.',
        board: {
          title: 'The serve in three chunks',
          lines: [
            'TOSS: side to the net, toss arm reaches up. “Reach, release.”',
            'LOAD: knees bend, racquet drops, elbow lifts. “Sit, drop.”',
            'HIT: legs push, reach, swing through. “Up and through.”',
          ],
        },
      },
      { say: 'Each chunk holds several small movements, but the player only has to remember one idea and one cue. The body supplies the details.' },
      { say: 'Practice the chunks apart. For the toss, lay a towel on the court. Toss ten balls with no racquet and count the landings on it. That is a score.' },
      { say: 'Then link chunks. Toss and load together, then all three. Whole, then parts, then whole again, just as in unit one.' },
      { say: 'Some coaches teach backward, finish first. A beginner ends on the good part, and the early chunks make more sense once she has felt the end.' },
      { say: 'Try both ways with different players. Whichever order gets a beginner to a clean first success is the right one for her.' },
      {
        say: 'Here are the mistakes I see most, in my own coaching and in new coaches.',
        board: {
          title: 'Chunking mistakes',
          lines: [
            '1. Too many cues at once',
            '2. Teaching HIT before TOSS works',
            '3. Cues that are only body parts, like “elbow, wrist”',
            '4. Never putting the chunks back together',
          ],
        },
      },
      {
        check: {
          ask: 'A coach gives players all eleven serve steps in the first session. What is the best fix?',
          replies: ['Say the steps faster', 'Group them into three or four chunks and cue one chunk at a time', 'Skip the explanation and just serve', 'Add three more steps for detail'],
          right: 1,
          why: 'A beginner can hold a few ideas at once. Chunks keep the detail in the body and give the head one idea and one cue.',
        },
      },
      {
        say: 'How do you know your breakdown is any good? Use the stuck-step test. Teach it to a real person and watch for the place where she stalls.',
        board: {
          title: 'Check your breakdown',
          lines: [
            'Can a beginner do each step without extra explaining?',
            'Does every chunk have one short, positive cue?',
            'Are the chunks in the order the body does them?',
            'Teach it to a real person. Where does she stall?',
          ],
        },
      },
      {
        check: {
          ask: 'A player’s toss lands all over the court, and her serves are wild. What do you work on first?',
          replies: ['The hit, because that is where the ball goes', 'The toss chunk, since the later chunks depend on it', 'Her grip strength', 'A new racquet'],
          right: 1,
          why: 'An unreliable toss spoils the load and the hit. Fix the first chunk in the chain, then check whether the others improve on their own.',
        },
      },
      {
        note: {
          prompt: 'Name one skill you know well with many small parts, and say how you would group them into three chunks.',
          example: 'A jump shot: Set (feet and ball), Rise (knees, lift), Release (follow through).',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Jasper’s slow-motion serve',
          at: 0,
          intro: 'Come to the demonstration table. Jasper will serve in slow motion with a flaw in it, and you will chunk it and find the stall.',
          steps: [
            {
              do: 'Watch Jasper’s toss',
              see: 'He stands sideways, reaches up and lets the ball go. It rises a little behind his head and he leans back to chase it.',
            },
            {
              do: 'Name the chunk',
              ask: 'Which of the three chunks has the error?',
              replies: ['Toss', 'Load', 'Hit'],
              right: 0,
              why: 'The ball was released behind his head, so everything after it has to compensate. The toss is the first link to repair.',
            },
            {
              do: 'Choose the cue',
              ask: 'Which cue would you give for the next toss?',
              replies: ['“Don’t toss behind you.”', '“Reach up and release in front.”', '“Hit it harder.”'],
              right: 1,
              why: 'It says what to do, it fits the chunk and a player can hold it while she moves.',
            },
            {
              do: 'Run the stuck-step test',
              ask: 'A real beginner stalls at “drop the racquet behind.” What do you do?',
              replies: ['Say it louder', 'Split that step or show it again from beside her', 'Skip to the hit'],
              right: 1,
              why: 'A stall tells you the step is too big or poorly shown. Split it or demonstrate it from her point of view.',
            },
          ],
          record: 'In your own words: what does a stalled step tell you about your breakdown?',
          after: 'The player’s stall is data about your teaching, not about her ability.',
        },
      },
      {
        solve: {
          title: 'How many chunks?',
          prompt: 'A cartwheel breakdown has 9 small movements. You want chunks of at most 3 movements each, in order. What is the fewest number of chunks you can use?',
          answer: 3,
          unit: 'chunks',
          hints: [
            'Each chunk holds at most 3 movements.',
            'Divide the 9 movements by the largest chunk size.',
            '9 ÷ 3.',
          ],
          solution: '9 movements ÷ 3 per chunk = 3 chunks. Fewer chunks is usually better, as long as each chunk still feels like one idea and has one cue.',
          after: 'Three chunks, three cues. That is a lesson a beginner can hold in her head.',
        },
      },
      {
        code: {
          title: 'Chunk a skill you know',
          kind: 'write',
          prompt: 'Pick a skill with at least eight small movements, such as a jump shot, a golf swing or a cartwheel. Group it into three or four numbered chunks. Name each chunk and give each a cue.',
          starter: 'Do the skill well and follow through.',
          tests: [
            { name: 'About 45 to 150 words', words: [45, 150] },
            { name: 'Has at least three numbered chunks', count: '(^|\\n)\\s*\\d\\.', min: 3 },
            { name: 'Has no more than four numbered chunks', count: '(^|\\n)\\s*\\d\\.', max: 4 },
            { name: 'Gives a cue for each chunk', count: '\\bcue\\b', min: 3, flags: 'i' },
            { name: 'Cues are positive (no “don’t” or “never”)', lacks: '\\b(don[’\']t|do not|never)\\b', flags: 'i' },
          ],
          hints: [
            'Number the chunks 1., 2., 3. and give each a one-word name, like Toss or Set.',
            'Under each chunk write the small movements that go with it, and then “Cue: …”.',
            'Keep each cue to two to four positive words.',
          ],
          solution: '1. Toss: stand sideways, reach the toss arm up and let the ball go high and in front. Cue: “Reach and release.”\n2. Load: bend your knees, drop the racquet behind your back and lift the elbow. Cue: “Sit and drop.”\n3. Hit: push up through your legs, reach for the ball and swing through to a finish across your body. Cue: “Up and through.”',
          review: 'Look for three or four chunks in a sensible order, each grouping several small movements under one idea, each with a short positive cue. Flag chunks that are really single tiny steps, or cues that are warnings.',
          after: 'Now try it on a friend. The place she stalls is the place to rewrite.',
        },
      },
    ],
    recap: [
      'A beginner can hold three or four ideas. Group a skill’s small movements into that many chunks.',
      'Give each chunk one short positive cue, and teach the chunks in order. Put them together at the end.',
      'The first chunk with a problem is the one to fix, because the later ones depend on it.',
      'Test your breakdown on a real person. The step where she stalls is the step to rewrite.',
    ],
    words: [
      { term: 'chunk', means: 'a group of small movements taught and remembered as one idea' },
      { term: 'stuck-step test', means: 'teaching a breakdown to a real person to find where she stalls' },
      { term: 'backward chaining', means: 'teaching the last chunk first, then adding earlier ones' },
      { term: 'micro-step', means: 'one small movement inside a chunk' },
    ],
    homework: {
      deed: 'Chunk a skill into 3 cues and run the stuck-step test on someone',
      how: '1. Choose a physical skill you know well, such as a jump shot, a free throw or a golf putt.\n2. Write its small movements, then group them into three or four chunks, each with a short positive cue.\n3. Teach it to one willing person in about ten minutes, chunk by chunk.\n4. Write down the one step where she stalled and how you would rewrite it.\nKeep the page. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'coach202-6',
    title: 'Progressions: easier first, then harder',
    minutes: 12,
    goals: [
      'Build a progression of three or four steps from an easy version to the real skill',
      'Use the success rate to decide when to move a player up or back',
      'Offer choices so one drill fits players at different levels',
    ],
    steps: [
      {
        say: 'You can break a skill into chunks. Now make it fit the player in front of you. That is a progression: a ladder from easy to the real thing.',
        board: {
          title: 'Lesson 6: Progressions',
          lines: [
            'A ladder: easy version to full skill',
            'Change one thing per step',
            'Success rate says when to climb',
            'Choice lets one drill fit many levels',
          ],
        },
      },
      { say: 'Too-easy drills bore players. Too-hard drills make them guess and quit. You want the middle: they have to try, and they still win often.' },
      {
        say: 'Here is a progression for catching a ball. Each step changes one thing.',
        board: {
          title: 'Catching: a four-rung ladder',
          lines: [
            '1. Soft ball, rolled to the player',
            '2. Soft ball, tossed underhand from 3 steps',
            '3. Real ball, tossed from 3 steps',
            '4. Real ball, thrown from 6 steps',
          ],
        },
      },
      { say: 'Change one thing per step: the ball, the distance or the speed. Change two at once, and when she fails you cannot tell which change caused it.' },
      { say: 'The levers are lesson four’s: players, space, rules, equipment. A bigger target, a lighter ball, a shorter distance or more time all make it easier.' },
      { say: 'Now, when to climb? Do not guess. Count. Have her try ten, and count how many she gets.' },
      {
        say: 'A common rule of thumb, used by many coaches, not a law of nature.',
        board: {
          title: 'Success rate rule of thumb',
          lines: [
            'Almost always (9 of 10): too easy, move up',
            'About 3 of 4 to 4 of 5: the sweet spot, stay and polish',
            'About half or less: too hard, step back down',
            'Count a few tries, not one',
          ],
        },
      },
      { say: 'The target depends on the skill and the person. Some drills are meant to be hard. But if everyone misses most tries, the ladder is missing a rung.' },
      {
        check: {
          ask: 'A player catches 4 of 10 tosses from three steps. What is your best move?',
          replies: ['Throw it harder to challenge her', 'Step back to an easier rung, such as a softer ball or a shorter toss', 'Tell her to concentrate', 'Move on to the next skill'],
          right: 1,
          why: 'Missing most tries means the step is too hard. A softer ball or a shorter toss lets her succeed, learn the pattern and climb again.',
        },
      },
      { say: 'Going back down is not failure. A good coach steps a player back for a minute, lets her win, and then climbs again. That is how skills get built.' },
      { say: 'Mistake one: climbing too fast because the coach is bored. Mistake two: staying on one rung all practice. Mistake three: the same ladder for everyone.' },
      {
        say: 'Mistake three has a fix. Put the ladder on stations and let players choose.',
        board: {
          title: 'Choose your challenge',
          lines: [
            'Station A: target 2 m wide, 3 steps away',
            'Station B: target 1 m wide, 4 steps away',
            'Station C: target 0.5 m wide, 5 steps away',
            'Move up after 8 of 10, or back after 4 of 10',
          ],
        },
      },
      { say: 'Players pick where to start, and they move by their own count. Beginners stop being embarrassed, and stronger players stop being bored.' },
      {
        check: {
          ask: 'One drill is too easy for half the group and too hard for the other half. Which fix keeps everyone busy?',
          replies: ['Slow the whole practice to the weakest player', 'Set up two or three levels of the same drill and let players move by their own count', 'Send the stronger players home', 'Give the stronger players a lecture'],
          right: 1,
          why: 'Levels of the same drill keep the practice simple to run while each player works at the right difficulty.',
        },
      },
      {
        explain: {
          ask: 'A parent asks why her daughter practices with a soft ball when other kids use real ones. Explain it in your own words.',
          look: ['easier', 'success', 'ladder', 'step', 'move up'],
          model: 'She is on an easier rung of a ladder. A soft ball lets her succeed and learn the pattern, and when she gets most of them she moves up to the real ball.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Move up or back?',
          prompt: 'In ten tries at a 1-metre target, a player hit it 6 times. Your rule: move up at 80% or more, step back at 50% or less. In the next block she hits 9 of 10. What percent is that?',
          answer: 90,
          unit: 'percent',
          accept: ['90%'],
          hints: [
            'Success rate is tries made divided by tries taken.',
            '9 of 10 as a fraction is 9/10.',
            'Multiply by 100.',
          ],
          solution: '9 ÷ 10 = 0.9, so 90%. That is above the 80% line, so she moves up a rung. (The first block, 6 of 10 or 60%, was between the lines, so she stayed.)',
          after: 'A number makes the decision. You are not guessing about whether she is ready.',
        },
      },
      {
        code: {
          title: 'Build a progression',
          kind: 'write',
          prompt: 'Choose a skill. Write a progression of four numbered steps from easiest to the full skill. Change one thing a step, and say what changes. Then say when a player moves up.',
          starter: 'Practice the skill until it gets better.',
          tests: [
            { name: 'About 50 to 150 words', words: [50, 150] },
            { name: 'Has exactly four numbered steps', count: '(^|\\n)\\s*\\d\\.', min: 4, max: 4 },
            { name: 'Mentions what changes (distance, size, speed, target, ball, time)', uses: '\\b(distance|size|speed|target|ball|time|height|lighter|bigger|closer)\\b', flags: 'i' },
            { name: 'Says when to move up (a count, rate or number of tries)', uses: '\\b(\\d+ (of|out of) \\d+|\\d+%|percent|tries|attempts|success)\\b', flags: 'i' },
          ],
          hints: [
            'Number four rungs. Rung 1 is the easiest version a beginner can succeed at.',
            'Change one thing a rung: the distance, the size of the target, or the speed.',
            'End with a rule like “move up after 8 of 10.”',
          ],
          solution: '1. Underhand throw to a 2-metre target from 3 steps.\n2. Same throw to a 1-metre target from 3 steps.\n3. Same throw to a 1-metre target from 5 steps.\n4. Overhand throw to a 1-metre target from 5 steps.\nMove up a step after 8 of 10 tries hit the target, and back a step if only 4 of 10 do.',
          review: 'The steps should rise in difficulty, change one thing at a time, and end with a clear rule for moving up based on a count of tries.',
          after: 'Test it on a friend. If she skips a rung easily, the ladder had too many.',
        },
      },
    ],
    recap: [
      'A progression is a ladder from an easy version to the full skill. Change one thing per rung.',
      'Count a few tries to decide: easy at 9 of 10, a sweet spot around 3 of 4, too hard at about half.',
      'Do not climb too fast, camp on one rung or use one ladder for everyone.',
      'Stations with choices let one drill fit players at different levels.',
    ],
    words: [
      { term: 'progression', means: 'a ladder of versions of a skill from easier to harder' },
      { term: 'success rate', means: 'the share of tries a player gets right, used to decide when to move up' },
      { term: 'constraint', means: 'a limit you change, such as distance or target size, to make a task easier or harder' },
      { term: 'scaffolding', means: 'temporary support, such as a softer ball, that is removed as the player improves' },
    ],
    homework: {
      deed: 'Build a 4-rung ladder for a skill and test it on one person',
      how: '1. Pick a skill with a target, such as throwing, serving or shooting.\n2. Write four rungs from easy to full, changing one thing per rung.\n3. Try it with a willing friend or family member. Count 10 tries on each rung she attempts.\n4. Write down the counts and which rung she ended on.\nKeep the page. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'coach202-7',
    title: 'Making a practice fit the clock',
    minutes: 13,
    goals: [
      'Divide a time block among stations, including the time lost moving',
      'Check a plan’s minutes add up and decide what to cut when time runs short',
      'Estimate how many reps each player gets from the plan alone',
    ],
    steps: [
      {
        say: 'You can write a plan. Now make it fit the clock. Real practices lose minutes to water breaks, late players and missing balls.',
        board: {
          title: 'Lesson 7: Plans That Fit the Clock',
          lines: [
            'Add up the minutes',
            'Stations: share time, subtract moves',
            'Build in a cut line',
            'Estimate reps before practice starts',
          ],
        },
      },
      { say: 'Step one is plain arithmetic, and many coaches skip it. Add up your blocks. If the total is over your time, the plan is broken.' },
      {
        say: 'Here is a plan that does not add up.',
        board: {
          title: 'A 60-minute plan, checked',
          lines: [
            'Warm-up: 12',
            'Skill stations: 20',
            'Small-sided games: 20',
            'Scrimmage: 10',
            'Cool-down and talk: 5      Total: 67 minutes',
          ],
        },
      },
      { say: 'Sixty-seven minutes in a sixty-minute slot. The cool-down gets eaten and you do not notice until the plan has already failed.' },
      { say: 'Fix it with a cut line. Mark one block as the first to shrink, and one as the last to touch. Here, trim the scrimmage and keep the skill block.' },
      {
        say: 'Now rotating stations. Time per station is not simply the block divided by the number of stations, because the players must move.',
        board: {
          title: 'Station time',
          lines: [
            'Block: 40 min · 4 stations · 1 min to rotate',
            'Moves: 4 turns, so 4 min of moving',
            'Left for work: 40 − 4 = 36 min',
            'Each station: 36 ÷ 4 = 9 min',
          ],
        },
      },
      { say: 'The moves are the leak. Make them short with a signal, with the next station already set up, and with players who know the order.' },
      {
        check: {
          ask: 'A 30-minute block has 3 stations and 1 minute to rotate after each turn. How long does each station last?',
          replies: ['10 minutes', '9 minutes', '8 minutes', '11 minutes'],
          right: 1,
          why: 'Three turns with 1 minute of moving is 3 minutes. That leaves 27, and 27 ÷ 3 is 9 minutes at each station.',
        },
      },
      { say: 'Time is also lost to talking. A two-minute talk to sixteen players costs thirty-two player-minutes. Keep talks short and put them between reps.' },
      { say: 'Next, reps from the plan alone. You did this in unit one with a ball and a line. Now do it with stations and several balls.' },
      {
        say: 'Count balls and seconds.',
        board: {
          title: 'Reps from the plan',
          lines: [
            'Station time: 9 min = 540 seconds',
            'One rep: 9 seconds, so 60 reps per ball',
            'Group of 4 sharing one ball: 15 reps each',
            'Group of 4 with two balls: about 30 each',
          ],
        },
      },
      { say: 'Two balls double the reps. When reps are low, ask whether a ball, a cone or a wall could be added before you change anything else.' },
      { say: 'Last, the backup. Keep a five-minute game ready for a drill that ends early, and know which block to cut when you start late.' },
      {
        check: {
          ask: 'Practice starts 10 minutes late. What is the best response?',
          replies: ['Run every block at full length and go over time', 'Cut the block you marked first, such as part of the scrimmage, and keep the skill work', 'Skip the warm-up', 'Cancel the practice'],
          right: 1,
          why: 'A cut line decided in advance means you choose calmly. Keep the skill block, which is the point of practice, and shorten what matters least.',
        },
      },
      {
        note: {
          prompt: 'Write the cut line for a practice you run or could run: which block shrinks first, and which block you protect.',
          example: 'Shrink the scrimmage first. Protect the 15-minute skill stations.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Fix Jasper’s clock',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper’s plan looks full, but he never added it up. Check his math.',
          steps: [
            {
              do: 'Read the plan',
              see: 'The board says: warm-up 15, stations 25, game 20, relay 10, talk 5. Practice is 60 minutes.',
            },
            {
              do: 'Add it up',
              ask: 'What do his five blocks come to?',
              replies: ['75 minutes', '65 minutes', '60 minutes'],
              right: 0,
              why: '15 + 25 + 20 + 10 + 5 is 75 minutes. His slot is 60, so he is 15 minutes over before any water break or late start.',
            },
            {
              do: 'Choose the cut',
              ask: 'Which cuts keep the plan’s purpose?',
              replies: ['Cut the stations to 10', 'Drop the relay and trim the warm-up to 10', 'Cut the cool-down talk and the stations'],
              right: 1,
              why: 'Stations teach the skill, so protect them. The relay is an extra, and a warm-up can fold in ball touches while it shrinks.',
            },
            {
              do: 'Check again',
              ask: 'After dropping the relay and trimming the warm-up to 10, what do the blocks come to?',
              replies: ['60 minutes, which fits', '65 minutes', '55 minutes'],
              right: 0,
              why: '10 + 25 + 20 + 5 is 60 minutes. It fits the slot exactly, so he should keep a spare game ready in case a drill ends early.',
            },
          ],
          record: 'In your own words: what do you do the moment a plan adds up to more than the time you have?',
          after: 'Add it up twice. A wrong sum on paper is a mess on the field.',
        },
      },
      {
        solve: {
          title: 'Reps with two balls',
          prompt: 'A 36-minute stations block has 4 stations, with 1 minute to rotate after each turn. Each station is a group of 4 with 2 balls. One rep takes 8 seconds per ball. How many reps does each player get at one station?',
          answer: 30,
          unit: 'reps',
          hints: [
            'First find the time at each station: take off the 4 minutes of moving, then divide by 4.',
            'That is 8 minutes, or 480 seconds. Reps per ball: 480 ÷ 8 = 60. Two balls is 120 reps in the group.',
            '120 reps ÷ 4 players.',
          ],
          solution: '36 − 4 = 32 min ÷ 4 stations = 8 min = 480 s. 480 ÷ 8 = 60 reps per ball. Two balls: 120 reps for the group. 120 ÷ 4 players = 30 reps each.',
          after: 'Estimating reps in advance tells you whether a drill is worth a place on the plan.',
        },
      },
    ],
    recap: [
      'Add up your blocks before practice. A plan longer than the time slot has already failed.',
      'Station time is the block, minus the minutes spent moving, divided by the stations.',
      'Estimate reps per player from balls, seconds and group size, and add a ball when the number is low.',
      'Mark your cut line and carry a spare game, so late starts and early finishes do not wreck practice.',
    ],
    words: [
      { term: 'cut line', means: 'the block you decide in advance to shorten first if time runs out' },
      { term: 'rotation', means: 'groups moving from one station to the next on a signal' },
      { term: 'spare game', means: 'a short game kept ready for when a drill ends early' },
      { term: 'time budget', means: 'the minutes you have, divided among the blocks of a practice' },
    ],
    homework: {
      deed: 'Write a plan, add up the minutes, and name your cut line',
      how: '1. Write a 45 or 60 minute plan for any team or group you could coach, with at least four blocks.\n2. Add up the minutes, and fix it if it does not match.\n3. For one station block, work out the time at each station and the reps per player.\n4. Write the cut line: which block shrinks first and which one you protect.\nKeep the page. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'coach202-8',
    title: 'Watching practice and counting what matters',
    minutes: 12,
    goals: [
      'Take a quick active-time count during practice and turn it into a percent',
      'Tally your own feedback and notice patterns, such as who you talk to',
      'Change one thing in the next practice based on what you counted',
    ],
    steps: [
      {
        say: 'A plan says what you meant to do. Counting tells you what happened. The best coaches measure their own practices, and it takes a pencil.',
        board: {
          title: 'Lesson 8: Watching and Counting',
          lines: [
            'Active-time snapshots',
            'A tally of your own feedback',
            'Who got your attention, and who did not',
            'Change one thing next time',
          ],
        },
      },
      { say: 'Memory is bad evidence. After practice every coach thinks it went fine. A count gives you something to compare with next week.' },
      {
        say: 'First, active time by snapshots. Every minute or two, look at the group and count how many players are moving or doing the skill.',
        board: {
          title: 'Active-time snapshots',
          lines: [
            '12 players. Count who is moving, six times.',
            'Counts: 9, 8, 10, 6, 12, 7',
            'Total moving: 9+8+10+6+12+7 = 52',
            'Possible: 12 × 6 = 72      52 ÷ 72 ≈ 72%',
          ],
        },
      },
      { say: 'Do not count everyone each time. Count a sample: one group, or five players picked before practice. A small, steady count beats a big one you abandon.' },
      { say: 'Seventy-two percent means about one player in four was standing. That is a number to improve, and the snapshots show you which blocks drag it down.' },
      { say: 'Write the time next to each count. You will usually find the dip right where there was a long explanation or a line.' },
      {
        check: {
          ask: 'You take snapshots with 10 players and 5 counts: 6, 7, 5, 9, 8. What percent of the possible player-moments were active?',
          replies: ['70%', '35%', '58%', '82%'],
          right: 0,
          why: 'The counts total 35, and the possible number is 10 × 5 = 50. 35 ÷ 50 is 70%.',
        },
      },
      { say: 'Second, a feedback tally. Keep a small card in your pocket. Each time you give a correction, a praise or a question, put a mark in a column.' },
      {
        say: 'Three columns tell a lot.',
        board: {
          title: 'The feedback tally',
          lines: [
            'CORRECTION: tells a player what to change',
            'PRAISE: names something specific she did well',
            'QUESTION: asks what she noticed or felt',
            'Also mark names, to see who you coach and who you miss',
          ],
        },
      },
      { say: 'Coaches are often surprised. The best players and the loudest ones collect most comments. The quiet beginner in the corner gets almost none.' },
      { say: 'If you have an assistant, ask them to keep the tally for you. A second pair of eyes sees what you cannot see while you are busy coaching.' },
      { say: 'Tallies are for you, not for show. Do not share a count to shame an assistant or to compare players. Use it to decide one change.' },
      {
        say: 'Then pick ONE change. More than one and you will not know what helped.',
        board: {
          title: 'One change per practice',
          lines: [
            'Count: 72% active, mostly during the demonstration',
            'Change: cut the demonstration to 30 seconds',
            'Next practice: count again, same way',
            'Keep it if the number rose',
          ],
        },
      },
      {
        check: {
          ask: 'Your tally shows 30 corrections, 3 praises and 0 questions. What is the most useful change?',
          replies: ['More corrections', 'Add specific praise and ask players what they noticed', 'Stop giving feedback', 'Give feedback only to the best players'],
          right: 1,
          why: 'Players need to hear what to repeat, and questions build their own feel. Adding praise and questions balances a tally full of corrections.',
        },
      },
      {
        note: {
          prompt: 'Write the one number you would count in your next practice, and the change you would try if it came out low.',
          example: 'Active time by snapshots. If it is under 75 percent I would split the line into groups.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Active-time percent',
          prompt: 'You take six snapshots of a group of 16 players. The number moving each time: 12, 10, 14, 8, 16, 12. What percent of the possible player-moments were active?',
          answer: 75,
          unit: 'percent',
          accept: ['75%'],
          hints: [
            'Add the six counts to find the total moving.',
            'The total is 72. The most possible is 16 × 6.',
            '72 ÷ 96.',
          ],
          solution: '12 + 10 + 14 + 8 + 16 + 12 = 72. Possible: 16 × 6 = 96. 72 ÷ 96 = 0.75, so 75%.',
          after: 'Next practice, aim for a higher number and see which change raised it.',
        },
      },
      {
        code: {
          title: 'Design your observation card',
          kind: 'write',
          prompt: 'Design a small card to use at your next practice. List what you will tally (at least three kinds of feedback or events), how often you will count active time, and the one change you plan if the count looks poor.',
          starter: 'I will watch practice and see how it goes.',
          tests: [
            { name: 'About 45 to 140 words', words: [45, 140] },
            { name: 'Names three things to tally (praise, correction, question, active, names)', count: '\\b(praise|correction|question|active|names?)\\b', min: 3, flags: 'i' },
            { name: 'Says how often to count', uses: '\\b(every|each|once|twice|minutes?)\\b', flags: 'i' },
            { name: 'Names one change to try', uses: '\\b(change|try|adjust|shorten|split|add)\\b', flags: 'i' },
          ],
          hints: [
            'List the columns on your card: for example praise, correction, question.',
            'Say when you will count active time, such as every two minutes.',
            'End with one change you would make if the number looks low.',
          ],
          solution: 'My card has three columns: praise, correction and question. I put a mark each time I give one, and I write the player’s name beside it to see who I miss. Every two minutes I count how many players are active and write the time beside the count. If active time is under 75 percent, I will change one thing: split the longest line into small groups with a ball each.',
          review: 'The card should name at least three things to tally, say how often active time is counted, and commit to one change if the number looks poor. Flag cards that count everything or promise several changes.',
          after: 'Keep the card simple enough to use with a whistle in one hand.',
        },
      },
    ],
    recap: [
      'Count what happened. Take active-time snapshots and turn them into a percent you can compare next week.',
      'Tally your own feedback in three columns, correction, praise and question, and note who you coach.',
      'Use counts for yourself, not to shame anyone.',
      'Change one thing at a time, then count again to see whether it helped.',
    ],
    words: [
      { term: 'snapshot count', means: 'a quick count of how many players are active at one moment' },
      { term: 'active time', means: 'the share of practice a player spends moving and doing the skill' },
      { term: 'feedback tally', means: 'marks you keep of the corrections, praise and questions you give' },
      { term: 'baseline', means: 'a first measurement to compare later ones against' },
    ],
    homework: {
      deed: 'Count active time and a feedback tally during one real session',
      how: '1. Coach, or lead a game or warm-up with at least four people.\n2. Every two minutes, count how many are active. Write the counts down.\n3. Keep a tally of praise, correction and questions for ten minutes.\n4. Work out the active-time percent and choose one change for next time.\nKeep the card. 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'coach202-9',
    title: 'On the job: a volunteer coach’s first week',
    minutes: 13,
    goals: [
      'Prepare for a first practice with a day-one checklist',
      'Shape a practice for eight-year-olds around touches, games and short talks',
      'Write a short, warm email to parents before the first session',
    ],
    steps: [
      {
        say: 'Unit three is the real job. Here is a real case: your league emails you. You are the coach of twelve eight-year-olds, Saturdays at nine, one field.',
        board: {
          title: 'Lesson 9: The Volunteer Coach',
          lines: [
            'The coach packet and the roster',
            'A day-one checklist',
            'A practice shaped for eight-year-olds',
            'The email to parents',
          ],
        },
      },
      { say: 'Most coaches are volunteers. A parent says yes at a sign-up table and gets a whistle, a bag of balls and a team. This lesson is for that person.' },
      { say: 'Start with the league’s coach packet: age-group rules, equipment, fields and who to call. Read it before you plan anything.' },
      {
        say: 'Here is a day-one checklist you can copy into your phone.',
        board: {
          title: 'Day-one checklist',
          lines: [
            'Packet read: age-group rules, game format, schedule',
            'Required training done (many leagues ask for it)',
            'Roster and parent contacts in a spreadsheet',
            'Emergency plan: phone, first-aid kit, nearest address',
            'Field walked: holes, glass, goals anchored',
          ],
        },
      },
      { say: 'Many leagues in the U.S. require a background check and abuse-prevention training before you coach. Check yours. It protects the children and you.' },
      { say: 'Now the children. Eight-year-olds listen for about half a minute and then their minds wander. That is normal, and a good plan expects it.' },
      {
        say: 'A practice shape that works at that age.',
        board: {
          title: 'A 60-minute practice, age eight',
          lines: [
            'Arrive and play: 5 min, a ball each, free touches',
            'Skill game: 15 min, pairs and threes',
            'Small-sided games: 25 min, 3v3 or 4v4',
            'Fun finish: 10 min, a game they pick',
            'Huddle and water: 5 min',
          ],
        },
      },
      { say: 'No laps and no standing in lines. Explain in thirty seconds or less, and give every child a ball and something to do while you walk around.' },
      {
        check: {
          ask: 'You have 12 eight-year-olds and four balls. Which plan gives each child the most touches?',
          replies: ['One line, one ball, taking turns', 'Four groups of three, each with a ball', 'A 12-person scrimmage', 'Five minutes of laps first'],
          right: 1,
          why: 'Small groups with a ball each keep every child busy. Lines, laps and a big scrimmage leave most children waiting.',
        },
      },
      { say: 'Follow the league’s rules for your age group. Many leagues set the game format, the ball size and how much of the game must be played by each child.' },
      { say: 'The ethics are simple. Every child plays. Praise effort and specific things. Never compare children out loud. Last today may be first next year.' },
      {
        say: 'Last, the email to parents. It should answer the questions they have before they ask them.',
        board: {
          title: 'The parent email',
          lines: [
            'What and when: place, day and time of the first practice',
            'What to bring: water, the gear the league requires',
            'What to expect: games, fun, every child plays',
            'How to reach you, and questions welcome',
          ],
        },
      },
      { say: 'Keep it under 150 words. Get medical and allergy details through the league’s forms, not by guessing. Send it three or four days ahead.' },
      {
        check: {
          ask: 'Which belongs in the first email to parents?',
          replies: ['A list of players ranked by skill', 'The practice time and place, what to bring, and how to reach you', 'Your plan to win the league', 'A request for a diagnosis of each child’s injuries'],
          right: 1,
          why: 'Parents need the basics: when, where, what to bring and who to call. Rankings, win plans and medical guesses do not belong in it.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would put in your own day-one checklist that a new volunteer might forget.',
          example: 'Water for everyone, a charged phone with the emergency numbers, and the parent contact sheet.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Fix the first practice',
          at: 1,
          intro: 'Come to the whiteboard of drills. A new volunteer wrote this plan for twelve eight-year-olds. Help her fix it.',
          steps: [
            {
              do: 'Read her plan',
              see: 'Her board says: laps 10, a ten-minute talk on passing, a one-ball line drill 15, a full scrimmage 20, a lecture on sportsmanship 5.',
            },
            {
              do: 'Find the main problem',
              ask: 'What costs the children the most?',
              replies: ['The scrimmage is too long', 'Long talks and a one-ball line, so most children stand still', 'There is no water break'],
              right: 1,
              why: 'A ten-minute talk and a one-ball line leave children waiting. At that age, doing and playing are the teaching.',
            },
            {
              do: 'Fix the line drill',
              ask: 'What is the best change to the line drill?',
              replies: ['Three groups of four, each with a ball', 'Make the line shorter and the talk longer', 'Add a second line'],
              right: 0,
              why: 'Small groups with a ball each multiply touches without extra time or coaches.',
            },
            {
              do: 'Fix the scrimmage',
              ask: 'How do you change a full scrimmage for twelve eight-year-olds?',
              replies: ['Keep it, but add a referee', 'Two 3v3 games on small fields, rotating players', 'Cut it and add laps'],
              right: 1,
              why: 'Two small games give every child many more touches and decisions than one crowded game.',
            },
          ],
          record: 'In your own words: what is the biggest difference between coaching eight-year-olds and coaching teenagers?',
          after: 'Short talks, small games and a ball for everyone. That is the whole recipe for the youngest players.',
        },
      },
      {
        solve: {
          title: 'Touches in small games',
          prompt: 'In a 10-minute game a ball gets about 120 touches, shared evenly by the players on it. Twelve children play two 3v3 games, one ball each. How many touches does each child get?',
          answer: 20,
          unit: 'touches',
          hints: [
            'Each game has 6 players (3v3) and one ball.',
            'Each ball gets 120 touches, shared by 6 players.',
            '120 ÷ 6.',
          ],
          solution: 'A 3v3 game has 6 players. 120 touches ÷ 6 players = 20 touches each. (In one 6v6 game with 12 children, it would be 120 ÷ 12 = 10.)',
          after: 'Twice the touches, just by splitting into two games.',
        },
      },
      {
        code: {
          title: 'Write the parent email',
          kind: 'write',
          prompt: 'You coach twelve eight-year-olds. Write the first email to parents: the day, time and place of the first practice, what to bring, what to expect, and how to reach you.',
          starter: 'Practice is Saturday. See you there.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Gives a day or time', uses: '\\b(Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|\\d{1,2}(:\\d\\d)?\\s?(am|pm))', flags: 'i' },
            { name: 'Says what to bring', uses: '\\bbring\\b', flags: 'i' },
            { name: 'Says how to reach you', uses: '\\b(reach me|contact|email me|call|text me|questions)\\b', flags: 'i' },
            { name: 'Mentions that every child plays', uses: '\\b(every|each|all) (child|kid|player)', flags: 'i' },
            { name: 'Does not promise wins', lacks: '\\b(win the league|undefeated|champion)', flags: 'i' },
          ],
          hints: [
            'Open with a warm hello and the practice day, time and place.',
            'Add what to bring (water, the gear the league requires) and what the practice will be like.',
            'End with how to reach you and a line that every child will play and have fun.',
          ],
          solution: 'Hello, parents! I am Coach Sam, and I am excited to coach this team. Our first practice is Saturday at 9:00 am at Riverside Field, by the blue gate. Please bring a water bottle, the gear the league requires and a good attitude. Practice lasts about an hour and is mostly games, because eight-year-olds learn best by playing. Every child will play and every child will touch the ball a lot. If you have questions, or your child has anything I should know about, email me at the address below or text me. See you Saturday!',
          review: 'Look for a warm tone, a clear day, time and place, what to bring, what to expect, a line that every child plays, and how to reach the coach. It should be short and free of promises about winning.',
          after: 'Read it as a parent would. Does it answer the three questions you would ask?',
        },
      },
    ],
    recap: [
      'Start with the league’s packet, the required training, a roster, an emergency plan and a walk of the field.',
      'For eight-year-olds: short talks, small games, a ball each, and every child playing.',
      'Follow the league’s rules for the age group, and never compare children out loud.',
      'Email parents early: when, where, what to bring, what to expect and how to reach you.',
    ],
    words: [
      { term: 'coach packet', means: 'the league’s handbook of rules, schedules and contacts for coaches' },
      { term: 'roster', means: 'the list of players and their parents’ contact details' },
      { term: 'emergency action plan', means: 'a written plan of who calls whom and where help is, ready before practice' },
      { term: 'modified game', means: 'a version of a sport with fewer players or smaller fields, for young players' },
    ],
    homework: {
      deed: 'Write a day-one checklist and a parent email for a team you might coach',
      how: '1. Imagine you coach twelve eight-year-olds in a sport you know, Saturdays at 9.\n2. Write a day-one checklist with at least five items.\n3. Write a parent email under 150 words with the day, time, place, what to bring and how to reach you.\n4. Read it aloud and cut anything that is not needed.\nSave both. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'coach202-10',
    title: 'On the job: one practice, many levels',
    minutes: 13,
    goals: [
      'Plan one session that works for beginners, average and advanced players together',
      'Use choice stations, roles and scoring rules to adjust difficulty fairly',
      'Write a handoff note so an assistant can run a station without you',
    ],
    steps: [
      {
        say: 'Here is a case every coach meets. Fourteen players: four have played for years, six are average, four joined last week. One field, one hour.',
        board: {
          title: 'Lesson 10: Many Levels, One Practice',
          lines: [
            'The mixed group is normal, not a problem',
            'Choice stations and rules that adjust',
            'Roles that stretch strong players',
            'A handoff note for your assistant',
          ],
        },
      },
      { say: 'Real teams are never even. Making groups by ability is the first idea people try, and it is often the wrong one. Let me show you why.' },
      { say: 'If you label a group “the weak ones,” everyone knows it by the second drill. Players hear the label and live up to it. Avoid it.' },
      {
        say: 'Instead, adjust the task, not the player. You already know the levers from lesson four.',
        board: {
          title: 'Adjust the task',
          lines: [
            'SPACE: a bigger or smaller area',
            'TASK: an easier or harder version',
            'EQUIPMENT: a lighter ball, a bigger target',
            'PEOPLE: groups of mixed or similar skill',
          ],
        },
      },
      { say: 'Choice stations are the simplest tool: three versions of one drill. Players pick where to start and move on their own results, as in lesson six.' },
      { say: 'Name the stations by what they are, not how hard they are. “Wide goal, close” and “Small goal, far” tell the truth without a ranking.' },
      { say: 'Strong players need a challenge, not a lecture. Give them a harder job in the same drill: the weaker foot, two touches, or coaching a teammate.' },
      {
        say: 'Scoring can level a game as well.',
        board: {
          title: 'Rules that level a game',
          lines: [
            'Advanced players: goals only count off two touches',
            'Newer players: any goal counts double',
            'Rotate the teams often, so no label sticks',
            'Everyone gets the same amount of time on the ball',
          ],
        },
      },
      {
        check: {
          ask: 'Four advanced players keep taking all the shots. What is the best fix?',
          replies: ['Tell them to stop playing well', 'Give them a harder job, such as two touches or the weaker foot, and rotate teams', 'Bench them for ten minutes', 'Label them the “A team”'],
          right: 1,
          why: 'A harder job keeps strong players growing and gives others room to play. Benching or labeling teaches the wrong lesson.',
        },
      },
      { say: 'There is a second benefit. Players who can choose their challenge feel respected. Players who are told where they belong feel judged.' },
      { say: 'Now the paperwork. Keep a roster sheet, in Google Sheets or on paper, with notes like “new this week.” Those notes are private.' },
      { say: 'Do not post those notes where players or parents can see them. A coach’s note is a tool for planning, not a label for a child.' },
      {
        say: 'Last tool: the handoff note. When an assistant or parent helper runs a station, give them one clear page.',
        board: {
          title: 'The handoff note',
          lines: [
            'Station name and goal in one line',
            'Setup: cones, balls, group size',
            'The one cue to repeat',
            'What to do if it is too easy or too hard',
            'Who to ask if something is wrong',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs on a handoff note for a helper?',
          replies: ['Fix whatever looks wrong', 'Station 2: passing in threes. One cue: “Pass and move.” If easy, add a defender.', 'Ask the players what to do', 'Whatever you think is best'],
          right: 1,
          why: 'It gives the goal, the group size, one cue and a way to adjust. A helper can run it with no coach nearby.',
        },
      },
      {
        explain: {
          ask: 'A parent asks why her daughter was put with a mix of players and not “with kids her own level.” Explain your approach.',
          look: ['task', 'choice', 'mixed', 'challenge', 'label'],
          model: 'I adjust the task, not the player. Players choose among versions of a drill, strong players get a harder job, and the groups change often so no label sticks. Everyone is challenged and everyone learns.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Set up Jasper’s choice stations',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has a shooting drill and fourteen mixed players. Set it up so every player is challenged.',
          steps: [
            {
              do: 'Read the problem',
              see: 'One basket, one distance. The new players miss nearly every shot and look away. The advanced players score every time and look bored.',
            },
            {
              do: 'Choose the fix',
              ask: 'Which setup helps both groups?',
              replies: ['Three baskets at three distances, players choose and move by their count', 'Keep one basket and talk more', 'Send the new players to run laps'],
              right: 0,
              why: 'Choice stations let each player start where she can succeed and still be challenged, with no label.',
            },
            {
              do: 'Name the stations',
              ask: 'Which names are best?',
              replies: ['Beginners, Middle, Pros', 'Close, Middle and Far', 'Easy, Medium, Hard for experts'],
              right: 1,
              why: 'Names that describe the task do not rank the players. Ranking names become labels fast.',
            },
            {
              do: 'Stretch the strong players',
              ask: 'The advanced players finish easily. What do you add?',
              replies: ['A rule: shots count only from the far line or off two dribbles', 'A longer lecture', 'Nothing'],
              right: 0,
              why: 'A harder rule gives advanced players a real challenge inside the same drill.',
            },
          ],
          record: 'In your own words: how will you keep stations from becoming labels?',
          after: 'Move players between stations often. When everyone has been at every station, there is no “bottom group.”',
        },
      },
      {
        solve: {
          title: 'Balanced groups',
          prompt: 'You have 14 players, including 4 advanced. You make groups with exactly one advanced player each, and spread the other players as evenly as possible. How many players are in the largest group?',
          answer: 4,
          unit: 'players',
          hints: [
            'One advanced player in each group means 4 groups.',
            'Divide 14 players among 4 groups as evenly as possible.',
            '14 = 4 + 4 + 3 + 3.',
          ],
          solution: 'Four advanced players means four groups. 14 ÷ 4 = 3 remainder 2, so two groups have 4 players and two have 3. The largest group has 4.',
          after: 'Mixed groups also make it easier to give each group a leader and a cue card.',
        },
      },
      {
        code: {
          title: 'Write a handoff note',
          kind: 'write',
          prompt: 'Write a handoff note for a helper who will run one station while you coach elsewhere. Include the goal, the setup, one cue, and what to do if it is too easy or too hard.',
          starter: 'Run the station and keep the kids busy.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Gives the goal', uses: '\\b(goal|aim|purpose|practice|work on)\\b', flags: 'i' },
            { name: 'Gives the setup (cones, balls, groups)', uses: '\\b(cones?|balls?|groups?|pairs?|area|grid|setup)\\b', flags: 'i' },
            { name: 'Gives a cue', uses: '\\bcue\\b', flags: 'i' },
            { name: 'Says what to do if too easy or too hard', uses: '\\b(too easy|too hard|if it is|if they)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the station name and its goal in one line.',
            'Say how to set it up: number of cones, balls, group size.',
            'Finish with one cue, and what to change if it is too easy or too hard.',
          ],
          solution: 'Station 2: Passing in threes. Goal: pass and move to open space. Setup: use four cones to make a 10-by-10 grid, groups of three with one ball each. Cue: “Pass and move.” If it is too easy, add one defender in the middle. If it is too hard, make the grid bigger or let them take two touches. Change roles every two minutes. If anyone is hurt, stop the group and call me.',
          review: 'The note should state the goal, the setup, a single cue, and what to change if it is too easy or too hard, so a helper can run it alone.',
          after: 'Hand it to a friend. If they have to ask a question, add that answer to the note.',
        },
      },
    ],
    recap: [
      'A mixed-ability group is normal. Adjust the task, not the player, using space, task, equipment and people.',
      'Choice stations named by the task, not the level, let each player start where she can succeed.',
      'Give strong players a harder job and rotate groups so labels never stick.',
      'Keep roster notes private, and give helpers a one-page handoff note.',
    ],
    words: [
      { term: 'choice station', means: 'one of several versions of a drill that players pick among' },
      { term: 'differentiation', means: 'changing a task so players at different levels can each be challenged' },
      { term: 'handoff note', means: 'a short page that lets a helper run a station without you' },
      { term: 'label', means: 'a name like “the weak group” that sticks to players and shapes how they see themselves' },
    ],
    homework: {
      deed: 'Plan a three-level drill and write a one-page handoff note for it',
      how: '1. Choose a drill from a sport you know.\n2. Write three versions (A, B, C) named by the task, such as distance or target size.\n3. Add a harder job for strong players.\n4. Write a handoff note with the goal, setup, one cue and what to change if it is too easy or hard.\nSave the page. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'coach202-11',
    title: 'On the job: the private lesson for an adult',
    minutes: 13,
    goals: [
      'Run an intake chat and set one clear goal with a new adult student',
      'Plan a 45-minute lesson with a warm-up, one teaching focus, a game and a recap',
      'Send a short follow-up message that makes the next session easy to start',
    ],
    steps: [
      {
        say: 'Another real case. A forty-year-old writes: “I have never played tennis. Can you teach me?” Private lessons are how many coaches earn a living.',
        board: {
          title: 'Lesson 11: The Private Lesson',
          lines: [
            'The first conversation',
            'A 45-minute lesson plan',
            'Video, with permission',
            'The follow-up message',
          ],
        },
      },
      { say: 'Adults are different from children. They come with a goal, a body that has history and some fear of looking silly. Respect all three.' },
      {
        say: 'Start with a short intake chat, in person or by message.',
        board: {
          title: 'The intake chat',
          lines: [
            'Goal: what do you want to be able to do?',
            'Experience: what have you tried before?',
            'Time: how often can you practice?',
            'Health: anything I should know before we start?',
          ],
        },
      },
      { say: 'Ask about health, but do not assess it. If someone mentions pain or a heart condition, say “check with your doctor first.” Coaching is not treatment.' },
      { say: 'Turn the goal into one sentence you can test: “Rally ten balls in a row from the service line in six weeks.” Now both of you know what success means.' },
      {
        say: 'Here is a 45-minute lesson with a shape you can reuse.',
        board: {
          title: 'A 45-minute lesson',
          lines: [
            'Warm-up and chat: 8 min, easy rallies, how are you today?',
            'Teach one thing: 15 min, explain, show, try, feed balls',
            'Game-like play: 15 min, a simple point game',
            'Recap and homework: 7 min, one cue, one thing to practice',
          ],
        },
      },
      { say: 'One teaching focus per lesson, as in unit one. Adults often want ten fixes at once, and you will have to gently say no.' },
      { say: 'Count the balls too. Sixty balls fed every six seconds last six minutes. Plan your feeding blocks around that, with time to pick balls up.' },
      {
        check: {
          ask: 'A new adult student mentions a sore shoulder. What do you do?',
          replies: ['Diagnose it and give her exercises', 'Say to check with her doctor, and adapt what you teach to what is comfortable', 'Ignore it and continue', 'Cancel the lessons'],
          right: 1,
          why: 'A coach does not diagnose or treat. Suggest a doctor, and keep the lesson within what she says is comfortable.',
        },
      },
      { say: 'Video helps adults a lot. A phone clip lets them see what their body does. But always ask first, say who will see it, and delete it if they ask.' },
      {
        say: 'Standards for private coaching, in short.',
        board: {
          title: 'Good practice for private coaching',
          lines: [
            'Ask permission before filming, and delete on request',
            'Keep notes private',
            'Do not give medical or treatment advice',
            'Meet in a public place, such as the courts',
          ],
        },
      },
      { say: 'Many coaches also carry liability insurance, or coach through a club that does. Check what applies where you live, and what your club requires.' },
      {
        say: 'After the lesson, send a short message. It keeps the student practicing and tells her what next time will be.',
        board: {
          title: 'The follow-up message',
          lines: [
            'Thank her, and name one thing that went well',
            'The one cue, in her own words',
            'One thing to practice this week, with the numbers',
            'When and where you will meet next',
          ],
        },
      },
      {
        check: {
          ask: 'Which follow-up message is best?',
          replies: ['Good lesson. Practice more.', 'Great toss! This week: 20 tosses on a towel. Cue: “reach, release.” Thursday, 6.', 'You need to work on a lot of things.', 'Nothing, since she knows what we did'],
          right: 1,
          why: 'It names something good, gives one cue and one task with a number, and says when you meet next. The others give vague or discouraging notes.',
        },
      },
      {
        note: {
          prompt: 'Write the one-sentence goal you would set with a new adult student in a sport you know.',
          example: 'Hit ten forehands in a row over the net from a gentle feed in six weeks.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Jasper’s intake chat',
          at: 0,
          intro: 'Come to the demonstration table. Jasper is meeting an adult beginner for the first time. Help him run the chat.',
          steps: [
            {
              do: 'Hear her goal',
              see: 'She says: “I want to be good.” She hasn’t played since school. She mentions that her right knee “acts up” on stairs.',
            },
            {
              do: 'Sharpen the goal',
              ask: 'Which goal is clearest?',
              replies: ['Get good at tennis', 'Rally ten balls in a row from the service line in six weeks', 'Never miss'],
              right: 1,
              why: 'A goal you can count and date tells both of you what success looks like.',
            },
            {
              do: 'Handle the knee',
              ask: 'How should Jasper respond to the knee?',
              replies: ['Tell her what to do for it', 'Suggest she check with her doctor, and keep early lessons gentle on the knee', 'Say it is probably nothing'],
              right: 1,
              why: 'A coach does not diagnose or treat. Referring her and adjusting the lesson is the right scope.',
            },
            {
              do: 'Plan her first lesson',
              ask: 'What is the teaching focus of the first 15 minutes?',
              replies: ['Every stroke, quickly', 'One thing, such as the ready position and a simple forehand', 'The serve, since it is the hardest'],
              right: 1,
              why: 'One focus keeps the first lesson clear and successful. More comes in later lessons.',
            },
          ],
          record: 'In your own words: how do you tell an adult student that she should not try everything at once?',
          after: 'A clear goal, a referral where needed and one focus. That is a good first lesson.',
        },
      },
      {
        solve: {
          title: 'Baskets in a feeding block',
          prompt: 'A basket holds 60 balls and you feed one every 6 seconds. How many full baskets can you feed in a 24-minute block, ignoring time to pick balls up?',
          answer: 4,
          unit: 'baskets',
          hints: [
            'First find how long one basket lasts: 60 balls × 6 seconds.',
            'That is 360 seconds, or 6 minutes.',
            '24 ÷ 6.',
          ],
          solution: '60 balls × 6 s = 360 s = 6 minutes a basket. 24 ÷ 6 = 4 baskets. In practice, leave a few minutes to pick balls up.',
          after: 'Plan the minutes, and the balls will take care of themselves.',
        },
      },
      {
        code: {
          title: 'Write the follow-up message',
          kind: 'write',
          prompt: 'After a first lesson, write a short message to an adult beginner. Name one thing that went well, give one cue, one task with a number, and when you will meet next.',
          starter: 'Thanks for coming.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'Names one good thing', uses: '\\b(great|good|nice|well|improved|proud)\\b', flags: 'i' },
            { name: 'Gives a cue', uses: '\\b(cue|remember)\\b', flags: 'i' },
            { name: 'Gives a task with a number', uses: '\\b\\d+\\b', flags: 'i' },
            { name: 'Says when you will meet', uses: '\\b(next|see you|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks and one specific good thing she did.',
            'Give one cue and one task with a number, such as 20 tosses.',
            'Say when and where the next lesson is.',
          ],
          solution: 'Thanks for a great first lesson! Your ready position looked steady today. This week, try 20 easy forehands against a wall or with a friend, and remember the cue “turn and brush.” Please stop if anything hurts. Let’s meet again Thursday at 6 on Court 2, and I will bring the balls.',
          review: 'The message should thank her, name one specific good thing, give one cue and one task with a number, and say when the next meeting is. It should be short and encouraging.',
          after: 'Send it within a day. A prompt message keeps a new student coming back.',
        },
      },
    ],
    recap: [
      'Start with an intake chat: goal, experience, time and health. Turn the goal into one sentence you can test.',
      'Plan 45 minutes: warm-up, one teaching focus, game-like play, recap. A coach refers health problems to a doctor.',
      'Film only with permission, keep notes private and meet in a public place.',
      'Send a short follow-up: one good thing, one cue, one task with a number, and the next meeting.',
    ],
    words: [
      { term: 'intake chat', means: 'the first conversation to learn a student’s goal, history and limits' },
      { term: 'scope of practice', means: 'what a coach does, such as teaching skills, and does not do, such as treating injuries' },
      { term: 'follow-up message', means: 'a short note after a session that sets one task and the next meeting' },
      { term: 'feeding', means: 'a coach hitting or tossing balls to a student for repeated practice' },
    ],
    homework: {
      deed: 'Plan a 45-minute lesson for an imaginary adult beginner',
      how: '1. Choose a sport you know and imagine an adult beginner with a goal.\n2. Write an intake chat with four questions and a one-sentence goal.\n3. Write a 45-minute lesson plan with four parts and one teaching focus.\n4. Write the follow-up message you would send after.\nSave all three. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'coach202-12',
    title: 'On the job: tracking progress and reporting it',
    minutes: 13,
    goals: [
      'Build a simple skill checklist and baseline in a spreadsheet',
      'Retest the same way and compute the change fairly',
      'Write a progress note that leads with strengths and gives one focus',
    ],
    steps: [
      {
        say: 'Last case in unit three. At the end of a season, a parent asks, “Did my son improve?” Without records, the honest answer is “I think so.”',
        board: {
          title: 'Lesson 12: Tracking and Reporting',
          lines: [
            'A skill checklist and a baseline',
            'Retest the same way',
            'Compare fairly',
            'A progress note people can use',
          ],
        },
      },
      { say: 'Coaches who track progress improve faster, and so do their players. It does not take software. A Google Sheet or a sheet of paper is enough.' },
      {
        say: 'Start by choosing three to five skills that matter for your sport and level.',
        board: {
          title: 'A simple skills checklist',
          lines: [
            'Pick 3 to 5 skills (for soccer: pass, dribble, receive)',
            'Define each test in one line, the same every time',
            'Score on a 1 to 4 scale, or by counts out of 10',
            'Record the date next to each score',
          ],
        },
      },
      { say: 'A good test is repeatable. “Ten passes to a cone from ten paces, count the hits” works. “Rate his passing” does not. Your mood changes the rating.' },
      { say: 'Test at the start. That is the baseline, the number everything else is compared with. Without a baseline you can never show progress.' },
      {
        say: 'A tiny sheet looks like this.',
        board: {
          title: 'A sheet in Google Sheets',
          lines: [
            'Columns: Player, Date, Skill, Score out of 10',
            'One row per test, nothing fancy',
            'Test day one and again after four to six weeks',
            'Use a formula to find the change, such as =D3-D2',
          ],
        },
      },
      {
        check: {
          ask: 'Which test is best for tracking passing?',
          replies: ['I rate each pass as good or bad in my head', '10 passes to a cone from 10 paces, count the hits, same way each time', 'Ask the player how he feels about passing', 'Watch one game and decide'],
          right: 1,
          why: 'It is repeatable and gives a number. Mood ratings and impressions change from day to day and cannot show progress.',
        },
      },
      { say: 'Compare fairly: similar days and weather, same distance and equipment. One bad day tells you little, so two tests beat one.' },
      { say: 'Tell players why you test. It is to find the next thing to work on, not to rank them. Said plainly, testing feels like help and not a verdict.' },
      { say: 'Beware the small sample. Ten tries is rough. If a child goes from 5 to 6 of 10, that is a small change and may be luck. Look for the trend over time.' },
      {
        say: 'When you report, use the same order every time.',
        board: {
          title: 'The progress note',
          lines: [
            'Start with a real strength, with the numbers',
            'Show the change: from 5 of 10 to 8 of 10',
            'Give one focus for next time',
            'Say how the family can help, in one line',
          ],
        },
      },
      { say: 'Privacy matters. Share results only with the player and, for minors, their parents. Do not post a ranking or compare children to each other.' },
      { say: 'Be honest and kind. If a child did not improve, say so gently, say what you think the cause is, and give the next step. Vague praise is not a report.' },
      {
        check: {
          ask: 'A child went from 4 of 10 to 8 of 10 on passing but stayed at 3 of 10 on receiving. What is a good progress note?',
          replies: ['Great job, you are the best on the team', 'Passing doubled, 4 to 8 of 10. Next, receiving (3 of 10): first touches against a wall.', 'You need to try harder on receiving', 'Receiving is hopeless, so skip it'],
          right: 1,
          why: 'It leads with a real strength and its numbers, names one focus, and gives the family something to do. The others are vague or discouraging.',
        },
      },
      {
        explain: {
          ask: 'A parent says, “Why do you test every skill the same way each time?” Explain it to her.',
          look: ['same', 'compare', 'baseline', 'progress', 'number'],
          model: 'If I test the same way each time, the numbers are comparable. The first test is a baseline, and each later test shows how much the player has really changed, not just how I felt that day.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Read Jasper’s sheet',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper tracks his players in a sheet. Help him read it and report.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Mina: passing 4 of 10 in week one and 7 of 10 in week six. Receiving 3 then 3. Dribbling around cones: 12 seconds then 10 seconds.',
            },
            {
              do: 'Find the strength',
              ask: 'Which result belongs first in her progress note?',
              replies: ['Receiving, since it needs help', 'Passing, up from 4 to 7 of 10', 'Nothing, since she is only an average player'],
              right: 1,
              why: 'Lead with a real strength and its numbers. It tells her what her work has done and keeps her listening for the rest.',
            },
            {
              do: 'Choose the focus',
              ask: 'What should the one focus be?',
              replies: ['Everything at once', 'Receiving, which did not change', 'Dribbling, because it improved'],
              right: 1,
              why: 'The skill that did not change is the best next target. Only one focus keeps the note clear.',
            },
            {
              do: 'Check for fairness',
              ask: 'What would make the comparison more reliable?',
              replies: ['Testing with the same distance, equipment and conditions both times', 'Using different distances each time', 'Not testing again'],
              right: 0,
              why: 'Comparing like with like means the change is the player’s, not the test’s.',
            },
          ],
          record: 'In your own words: why do you give a player one focus and not three?',
          after: 'Numbers, a strength, one focus. That is a report a family can use.',
        },
      },
      {
        solve: {
          title: 'How much did she improve?',
          prompt: 'A player made 9 of 20 free throws at the start of the season and 14 of 20 at the end. By how many percentage points did her success rate rise?',
          answer: 25,
          unit: 'percentage points',
          hints: [
            'Turn each score into a percent by dividing by 20.',
            '9 ÷ 20 = 45%. 14 ÷ 20 = 70%.',
            '70 − 45.',
          ],
          solution: '9 ÷ 20 = 45%. 14 ÷ 20 = 70%. The rise is 70 − 45 = 25 percentage points. Twenty tries is a small sample, so report it as a good sign, not a guarantee.',
          after: 'A number is persuasive, as long as you say how it was measured.',
        },
      },
      {
        code: {
          title: 'Write a progress note',
          kind: 'write',
          prompt: 'Use these results: passing went from 4 of 10 to 7 of 10, receiving stayed at 3 of 10. Write a short progress note to a player’s parent. Lead with the strength, give one focus, and say how the family can help.',
          starter: 'He is doing okay but needs to improve.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Uses the passing numbers', uses: '\\b4\\b.*\\b7\\b|\\b7\\b.*\\b4\\b' },
            { name: 'Mentions receiving as the focus', uses: '\\breceiv', flags: 'i' },
            { name: 'Says how the family can help', uses: '\\b(at home|practice|you can|help)\\b', flags: 'i' },
            { name: 'Does not compare to other players', lacks: '\\b(best on the team|worst|better than the others|ranked)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the strength: passing, up from 4 to 7 out of 10.',
            'Then give one focus: receiving, still at 3 out of 10.',
            'End with one thing the family can do at home.',
          ],
          solution: 'Dear Ms. Lopez, Sam has made real progress this season. His passing rose from 4 of 10 on target to 7 of 10, thanks to steady practice. Next, we will focus on receiving, which is still at 3 of 10. A good way to help at home is ten minutes of kicking a ball against a wall and trapping it each time. I will retest in four weeks and send you the new numbers. Thank you for all your support.',
          review: 'The note should lead with the passing improvement and its numbers, give receiving as the single focus, offer one way the family can help, and avoid comparing the player with others.',
          after: 'Keep a copy. Next season, your sheet will remember what you cannot.',
        },
      },
    ],
    recap: [
      'Pick three to five skills with simple tests that are the same every time, and record a baseline first.',
      'Compare like with like: same conditions, same equipment, and look at the trend, not one result.',
      'A progress note leads with a strength and numbers, gives one focus and one way the family can help.',
      'Share results only with the player and the parents. Never post rankings.',
    ],
    words: [
      { term: 'baseline', means: 'the first test, which later tests are compared against' },
      { term: 'skills checklist', means: 'a short list of skills with a repeatable test and score for each' },
      { term: 'percentage points', means: 'the difference between two percentages, such as 45% to 70%' },
      { term: 'progress note', means: 'a short report of a player’s change, a strength and one focus' },
    ],
    homework: {
      deed: 'Make a 3-skill test sheet and take a baseline on yourself or a friend',
      how: '1. Choose a sport and three skills, and write each test in one line, with a count out of 10.\n2. Make a sheet in Google Sheets or on paper with Player, Date, Skill and Score.\n3. Test yourself or a willing friend and record the baseline.\n4. Write the date you will retest in four weeks.\nSave the sheet. 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'coach202-13',
    title: 'Project: plan your four-session skill unit',
    minutes: 13,
    goals: [
      'Choose a safe skill, a small group and a baseline test',
      'Write a goal and a four-session outline with a cue for each chunk',
      'Set up a simple sheet to record every session',
    ],
    steps: [
      {
        say: 'Unit four is yours. You will teach a real skill to real people in four short sessions, track what happens and keep it. This lesson is the plan.',
        board: {
          title: 'Lesson 13: The Project Plan',
          lines: [
            'The project: a four-session skill unit',
            'Choose the skill, the people, the test',
            'Write the goal and four sessions',
            'Set up your tracking sheet',
          ],
        },
      },
      { say: 'The project in four steps. Thirteen: plan. Fourteen: teach the first sessions. Fifteen: check and improve. Sixteen: finish and show it.' },
      { say: 'Choose a skill that is low-risk and easy to count: free throws, juggling two balls, a jump rope step, throwing at a target, a tennis ball toss.' },
      { say: 'Avoid anything with a real chance of injury: heavy lifting, tumbling, contact, or skills that need a spotter. Pick what you can stop anytime.' },
      {
        say: 'Next, your people. You need at least three, and they must be willing.',
        board: {
          title: 'Choose your people',
          lines: [
            'Three or more willing adults, such as friends or family',
            'Or a group you already help, with its adult in charge',
            'Children only with a parent or a program present',
            'Tell them what you will do, and that they can stop',
          ],
        },
      },
      { say: 'Safety first. Ask each person if anything stops them taking part. Anyone with pain or a health condition checks with their own doctor first.' },
      { say: 'Now your baseline. Choose one repeatable test, such as ten free throws, counting makes. Do it with everyone before session one and record the scores.' },
      {
        say: 'Then a goal you can measure.',
        board: {
          title: 'A measurable goal',
          lines: [
            'Weak: “Get better at free throws.”',
            'Strong: “Raise the group’s average from 4 to 6 of 10.”',
            'Pick a test, a number and a date',
            'Be honest: four short sessions give modest gains',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is best for your project?',
          replies: ['Make everyone great', 'Raise the group’s average makes from 4 to 6 out of 10 free throws in four weeks', 'Have fun', 'Win a trophy'],
          right: 1,
          why: 'It names a test, a number and a deadline, so you will know at the end whether it worked. The others cannot be checked.',
        },
      },
      {
        say: 'Now the four sessions. Keep each about fifteen to twenty minutes, so you and your group can fit them in a busy week.',
        board: {
          title: 'The four-session arc',
          lines: [
            '1. Chunk one: teach the first cue, reps with feedback',
            '2. Chunks two and three: link them, add a game',
            '3. Whole skill: a progression, choice stations',
            '4. Show what you know: a game and the final test',
          ],
        },
      },
      { say: 'Every session has the same shape you learned: a short warm-up, one teaching focus, a game-like block and a one-line recap with a task for next time.' },
      { say: 'Write your task analysis too: three or four chunks, a cue each. Use the chunking and the cue rules from unit two.' },
      {
        say: 'Last, the sheet. Use Google Sheets or paper, and keep it simple.',
        board: {
          title: 'Your tracking sheet',
          lines: [
            'Tab one: People and baseline scores',
            'Tab two: Each session, with date and minutes',
            'Columns: active-time count, notes, one change',
            'Tab three: Retests, with the formula for change',
          ],
        },
      },
      {
        check: {
          ask: 'You pick tumbling as your skill. What is the best response?',
          replies: ['Go ahead, with a mat', 'Choose a lower-risk skill, since tumbling can injure people without a trained spotter', 'Ask the group to be careful', 'Do it outside'],
          right: 1,
          why: 'A coach picks skills that are safe to teach without special training. Tumbling needs trained spotters and a proper setting.',
        },
      },
      {
        note: {
          prompt: 'Write the skill, the three people you could ask and the one-line goal you would use for the project.',
          example: 'Free throws; Mom, Dev and Priya; raise our average from 4 to 6 of 10 in four weeks.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Reps in a session block',
          prompt: 'In session one, an 8-minute practice block has 3 people sharing 2 balls. One rep takes 8 seconds per ball. How many reps does each person get?',
          answer: 40,
          unit: 'reps',
          hints: [
            '8 minutes is 480 seconds. Each ball does 480 ÷ 8 reps.',
            'That is 60 reps per ball. Two balls give 120 reps.',
            '120 reps ÷ 3 people.',
          ],
          solution: '8 min = 480 s. 480 ÷ 8 = 60 reps per ball. Two balls: 120 reps. 120 ÷ 3 people = 40 reps each.',
          after: 'Check this number for each block in your own plan before you start.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan: the skill, your people, the baseline test, a measurable goal and a four-session outline with numbers 1. to 4. Name one cue.',
          starter: 'I will teach a skill and see what happens.',
          tests: [
            { name: 'About 70 to 190 words', words: [70, 190] },
            { name: 'Names a baseline test', uses: '\\b(baseline|test)\\b', flags: 'i' },
            { name: 'States a goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'Has exactly four numbered sessions', count: '(^|\\n)\\s*\\d\\.', min: 4, max: 4 },
            { name: 'Names a cue', uses: '\\bcue\\b', flags: 'i' },
          ],
          hints: [
            'Start with the skill, the people, and the baseline test you will do first.',
            'State the goal with a number and a date.',
            'Then list sessions 1. to 4. in one line each, and name your cue.',
          ],
          solution: 'Skill: free throws. People: Mom, Dev and Priya, all willing adults. Baseline test: ten shots each, count the makes. Goal: raise the group’s average from 4 to 6 of 10 in four weeks. Cue: “Bend, reach, follow through.”\n1. Teach the stance and the bend, with reps.\n2. Link the bend and the reach, add a points game.\n3. Whole shot, with a close and a far line to choose.\n4. A friendly game and the final test.',
          review: 'The plan should name a low-risk skill, willing people, a repeatable baseline test, a measurable goal with a number and a date, a cue, and exactly four numbered sessions.',
          after: 'Save the plan and the sheet. They are the start of your portfolio.',
        },
      },
    ],
    recap: [
      'Choose a low-risk skill, at least three willing people, and a baseline test you can repeat.',
      'Write a goal with a test, a number and a date, and be honest about what four short sessions can do.',
      'Outline four sessions with chunks, cues, a game-like block and a recap each time.',
      'Set up a simple sheet for people, sessions and retests before you begin.',
    ],
    words: [
      { term: 'project plan', means: 'a written plan with a skill, people, a test, a goal and session outlines' },
      { term: 'baseline test', means: 'the first score for each person, taken before teaching begins' },
      { term: 'measurable goal', means: 'a goal with a test, a number and a date, so you can tell whether it was met' },
      { term: 'session outline', means: 'a short description of one practice’s focus, blocks and task' },
    ],
    homework: {
      deed: 'Project step 1: write your plan, take baseline scores, set up the sheet',
      how: '1. Choose a low-risk, countable skill and at least three willing people.\n2. Write a plan with a goal, a cue and a four-session outline.\n3. Take everyone’s baseline test, such as 10 shots, and record the scores.\n4. Make a sheet with a tab for people, sessions and retests.\nLeave out anyone with pain or a health worry. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'coach202-14',
    title: 'Project: run your first two sessions',
    minutes: 13,
    goals: [
      'Run a session with a clear shape and a short explanation',
      'Record active time, one tally and a three-line note',
      'Change one thing between sessions one and two',
    ],
    steps: [
      {
        say: 'Your plan is written and your baseline is in. Now you coach. This lesson is about running sessions one and two and learning from them.',
        board: {
          title: 'Lesson 14: Running Your Sessions',
          lines: [
            'A session script you can follow',
            'What to record during',
            'A three-line note after',
            'One change before session two',
          ],
        },
      },
      { say: 'Nerves are normal. The best cure is a script on a card, small enough to hold in one hand. You do not have to remember a thing.' },
      {
        say: 'Here is the script for a 15 to 20 minute session.',
        board: {
          title: 'Session script',
          lines: [
            'Warm-up, 3 min: easy reps, ask how everyone is',
            'Teach, 8 min: explain 30 sec, show, try, feed back',
            'Game-like, 5 min: a simple points game',
            'Recap, 2 min: one cue, one task for next time',
          ],
        },
      },
      { say: 'Greet everyone by name and say the plan in one sentence: “Today we work on the first cue, then play a game.” People relax when they know the shape.' },
      { say: 'Use the three beats: explain briefly, show from beside them, then let them try. Give one cue, and watch the next rep before you say anything else.' },
      { say: 'Count while you coach. Every few minutes, count how many people are active, and put a mark for each praise, correction and question.' },
      { say: 'It feels odd to count and coach at once. Keep a pencil and card in your pocket, or ask someone in the group to keep the tally for you.' },
      {
        say: 'Afterward, write a three-line note while it is fresh.',
        board: {
          title: 'The three-line note',
          lines: [
            'WENT WELL: one real thing, with a number if you can',
            'STUCK: the step or the person who struggled',
            'CHANGE: one thing you will do differently next time',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through session one, one person is clearly lost. What is the best move?',
          replies: ['Keep going exactly as planned', 'Pause, show that chunk again from beside her, and give one clear cue', 'Skip her turn', 'Explain it again, longer'],
          right: 1,
          why: 'A stall shows the step needs a clearer demonstration or a smaller piece. Showing again from her view, with one cue, is the right fix.',
        },
      },
      { say: 'Mistakes in session one are normal. You will talk too long or give three cues at once. Write it in the note and fix it in session two.' },
      {
        say: 'Safety stays on, every session, however small the group.',
        board: {
          title: 'Safety, every session',
          lines: [
            'Stop at the first sign of pain, dizziness or heat trouble',
            'Water is always at hand',
            'Nobody is pushed past what they say is comfortable',
            'Start easy, and build up over the session',
          ],
        },
      },
      { say: 'If you coach in a public park or a gym, follow its rules and keep clear of other people. Know where the nearest phone and first-aid kit are.' },
      { say: 'Between sessions, change one thing, never three. If active time was low, shorten the talk. If a chunk stalled, split it. Then count again.' },
      {
        check: {
          ask: 'Your note says: “Too much talking; only 60% active.” What change is best for session two?',
          replies: ['Add two more drills', 'Cut the explanation to 30 seconds and put cues between reps', 'Count less', 'Make session two longer'],
          right: 1,
          why: 'The note points to talking as the problem. A shorter explanation raises active time, and one change makes it easy to see the result.',
        },
      },
      {
        explain: {
          ask: 'A friend in your group asks why you write notes and count after each session. Explain it to her.',
          look: ['count', 'note', 'change', 'one', 'improve'],
          model: 'The counts and notes show what really happened, not what I remember. Then I change one thing and count again, so I can tell what helped. That is how my coaching improves.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Jasper’s first session',
          at: 0,
          intro: 'Come to the demonstration table. Jasper ran his first session of a free-throw unit. Read his notes and help him plan the second.',
          steps: [
            {
              do: 'Read his tally',
              see: 'Three people, eight minutes of teaching. Jasper talked for four of them. Counts of people moving: 1, 3, 3, 2. He gave eleven corrections, no praise, no questions.',
            },
            {
              do: 'Find the biggest problem',
              ask: 'What is the biggest problem?',
              replies: ['Too little talking', 'Too much talking and too little moving', 'Too many people'],
              right: 1,
              why: 'Four of eight minutes spent talking, and only about one or two of three people moving at a time. Active time is the lever to fix.',
            },
            {
              do: 'Pick the one change',
              ask: 'What single change for session two?',
              replies: ['Explain for 30 seconds, then reps with a cue', 'Add a second drill and a longer talk', 'Skip the warm-up and the game'],
              right: 0,
              why: 'A short explanation puts people on the ball sooner. One change keeps the next count easy to read.',
            },
            {
              do: 'Fix the feedback mix',
              ask: 'How should his feedback change?',
              replies: ['Give only corrections', 'Add specific praise and a question each few reps', 'Say nothing'],
              right: 1,
              why: 'Specific praise tells people what to repeat, and a question builds their feel. A diet of corrections discourages.',
            },
          ],
          record: 'In your own words: what was the most useful thing the count told Jasper?',
          after: 'A count and a note turned a vague feeling into a plan for session two.',
        },
      },
      {
        solve: {
          title: 'Active-time percent',
          prompt: 'In session one you count the active people, out of 3, at five checks: 2, 1, 3, 2, 2. What percent of the possible person-moments were active, to the nearest whole percent?',
          answer: 67,
          unit: 'percent',
          tolerance: 1,
          hints: [
            'Add the counts to find the total active.',
            'The total is 10. The most possible is 3 × 5 = 15.',
            '10 ÷ 15.',
          ],
          solution: '2 + 1 + 3 + 2 + 2 = 10. Possible: 3 × 5 = 15. 10 ÷ 15 = 0.667, about 67%. Aim to raise that number in session two.',
          after: 'Now you have a number to beat.',
        },
      },
      {
        code: {
          title: 'Write your session note',
          kind: 'write',
          prompt: 'Imagine session one: people stalled on the second chunk, and you talked too much. Write the three-line note: what went well, where they got stuck, and the one change for session two.',
          starter: 'It went okay.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Says what went well', uses: '\\b(went well|worked|good|improved)\\b', flags: 'i' },
            { name: 'Says where they got stuck', uses: '\\b(stuck|stalled|struggled|second chunk)\\b', flags: 'i' },
            { name: 'Gives one change', uses: '\\b(change|next time|session two|instead)\\b', flags: 'i' },
          ],
          hints: [
            'Use three short lines: went well, stuck, change.',
            'Name the second chunk as where people got stuck.',
            'End with one specific change, such as a shorter talk.',
          ],
          solution: 'Went well: everyone made at least three shots in the warm-up, and they liked the points game.\nStuck: all three of us stalled at the second chunk, the knee bend.\nChange: next time I will talk for 30 seconds instead of two minutes and split the bend into two steps.',
          review: 'The note should have three clear parts: something that went well, where people got stuck, and one specific change. Flag notes that list several changes or only praise or only blame.',
          after: 'Do this after every session. It takes two minutes and pays back all week.',
        },
      },
    ],
    recap: [
      'Run each session from a card: warm-up, teach, game-like block, recap. Explain briefly, show, then let them try.',
      'Count active people and tally praise, correction and questions, or ask a helper to.',
      'Write a three-line note right after: went well, stuck, one change.',
      'Safety stays on. Change one thing between sessions and count again.',
    ],
    words: [
      { term: 'session script', means: 'a short card that lists the blocks and times of a session' },
      { term: 'session note', means: 'a three-line record of what went well, where people stuck and one change' },
      { term: 'active check', means: 'a quick count of how many people are moving at one moment' },
      { term: 'feedback mix', means: 'the balance of corrections, praise and questions you give' },
    ],
    homework: {
      deed: 'Project step 2: run sessions one and two and write both notes',
      how: '1. Run session one from your outline with your group, about 15 to 20 minutes.\n2. Do five active checks and tally praise, corrections and questions.\n3. Write a three-line note, and choose one change.\n4. Run session two with that change, count again and write its note.\nStop anyone at the first sign of pain. 45 minutes in all.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'coach202-15',
    title: 'Project: measure, compare and improve',
    minutes: 13,
    goals: [
      'Retest your group the same way and compute the change fairly',
      'Read the results honestly, including small samples and people who did not improve',
      'Choose one improvement and run session three with it',
    ],
    steps: [
      {
        say: 'You have taught two sessions and have notes. Now ask the honest question: is it working? This lesson is about measuring and improving.',
        board: {
          title: 'Lesson 15: Measure and Improve',
          lines: [
            'Retest the same way',
            'Compute the change',
            'Read it honestly',
            'Choose one improvement',
          ],
        },
      },
      { say: 'Test again, exactly as you did the baseline: same test, same distance, same equipment, ten tries. Write each score beside the first one.' },
      {
        say: 'Then work out the change for each person, and for the group.',
        board: {
          title: 'Reading the results',
          lines: [
            'Baseline: 3, 5, 4 of 10   Group total 12',
            'Mid-check: 6, 8, 7 of 10  Group total 21',
            'Change per person: +3, +3, +3',
            'Average change: (21 − 12) ÷ 3 = +3',
          ],
        },
      },
      { say: 'In a sheet that is one formula, a subtraction per person and an average for the group. If you do it on paper, it is the same arithmetic.' },
      { say: 'Be a fair judge. Ten shots is a small sample, so one extra make is a normal swing. Rough guide: one or two means little, four or five is notable.' },
      { say: 'Check for easy explanations. Was the retest at a different distance, in a different mood, or after a warm-up? Anything unequal weakens the comparison.' },
      {
        check: {
          ask: 'A person goes from 4 to 5 of 10 on a retest. What is the fairest reading?',
          replies: ['She has clearly improved', 'It is a small change that could be luck, so look at the trend over more tests', 'She got worse', 'The test was useless'],
          right: 1,
          why: 'With only ten tries, one extra make is within normal swings. More tests over time show whether a change is real.',
        },
      },
      { say: 'Look at each person, too, not only the average. An average can hide someone who did not improve. That person is your biggest clue.' },
      {
        say: 'When someone does not improve, ask these questions before you blame anyone.',
        board: {
          title: 'When someone is stuck',
          lines: [
            'Which chunk or rung is she stuck at?',
            'Is my cue clear to her? Ask her what she hears',
            'Is the task too hard? Step back a rung',
            'Did she get enough reps? Count them',
          ],
        },
      },
      { say: 'The answer is almost never “she is not trying.” It is usually a step that needs splitting, a cue she does not understand or too few reps.' },
      { say: 'Choose one improvement. Maybe a clearer cue, an easier rung for one person, or more reps in the weak chunk. One change, so you can see its effect.' },
      {
        check: {
          ask: 'The group average rose by 3 but one person stayed flat. What is the best next step?',
          replies: ['Ignore her, since the average is good', 'Ask her what she feels, check her chunk and cue, and give her an easier rung or more reps', 'Tell her to try harder', 'Remove her score from the sheet'],
          right: 1,
          why: 'An average hides individuals. Asking her and adjusting the task are the right moves. Removing her score would make the results dishonest.',
        },
      },
      {
        say: 'Honesty matters in how you keep records.',
        board: {
          title: 'Honest records',
          lines: [
            'Same test, same way, every time',
            'Note the small sample next to the result',
            'Keep every score, even the flat ones',
            'Say what did not work, as well as what did',
          ],
        },
      },
      { say: 'Honest numbers are your best teacher. A project that shows a flat score and a fix teaches you more than a perfect-looking page ever could.' },
      {
        note: {
          prompt: 'Write one improvement you would make for session three, and the number you will look at afterward to see if it worked.',
          example: 'Split the bend into two steps for Dev; I will check his makes out of 10 again after session three.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Jasper reads his retest',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper retested his three players after two sessions. Help him read the numbers.',
          steps: [
            {
              do: 'Read the results',
              see: 'Baseline: Ana 3, Ben 5, Cy 4. Retest: Ana 6, Ben 5, Cy 7. Jasper ran both tests from the same line with the same ball.',
            },
            {
              do: 'Find the change',
              ask: 'What is the group’s average change?',
              replies: ['+1', '+2', '+3'],
              right: 1,
              why: 'The baseline total is 12 and the retest total is 18. The difference is 6, and 6 ÷ 3 is +2 per person.',
            },
            {
              do: 'Find the person to look at',
              ask: 'Who needs a closer look?',
              replies: ['Ana', 'Ben, who did not change', 'Cy'],
              right: 1,
              why: 'Ben is flat while the others rose. He is the clue to what may be wrong with a chunk, a cue or his reps.',
            },
            {
              do: 'Choose the first question',
              ask: 'What should Jasper do first?',
              replies: ['Tell Ben to focus', 'Ask Ben which part feels hardest, and watch his shot', 'Change the test'],
              right: 1,
              why: 'Asking and watching tells him which chunk to fix. Changing the test would hide the problem.',
            },
          ],
          record: 'In your own words: why look at each person and not only the average?',
          after: 'One flat score pointed to one fix. That is what measuring is for.',
        },
      },
      {
        solve: {
          title: 'The group’s average change',
          prompt: 'Your baseline scores out of 10 are 3, 5 and 4. Your mid-check scores are 6, 8 and 7. What is the average change per person, in makes out of 10?',
          answer: 3,
          unit: 'makes',
          hints: [
            'Add the baseline scores, then add the mid-check scores.',
            'Baseline total 12, mid-check total 21.',
            '(21 − 12) ÷ 3 people.',
          ],
          solution: 'Baseline: 3 + 5 + 4 = 12. Mid-check: 6 + 8 + 7 = 21. Change: 21 − 12 = 9. 9 ÷ 3 people = +3 makes each.',
          after: 'Whatever your number, write it down. It goes in your final report.',
        },
      },
      {
        code: {
          title: 'Write your improvement plan',
          kind: 'write',
          prompt: 'One person in your group stayed at 3 of 10 while the others improved. Write what you would ask or check first, and the one change you would make for session three.',
          starter: 'She needs to try harder.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Says to ask her', uses: '\\b(ask|asked|question|listen)\\b', flags: 'i' },
            { name: 'Checks the chunk, cue, rung or reps', uses: '\\b(chunk|cue|rung|step|progression|reps|easier)\\b', flags: 'i' },
            { name: 'Makes one change', uses: '\\b(one change|one thing|will change|I will)\\b', flags: 'i' },
            { name: 'Does not blame her', lacks: '\\b(lazy|not trying|try harder|her fault)\\b', flags: 'i' },
          ],
          hints: [
            'First, say you will ask her what feels hardest and watch her shot.',
            'Then name what you will check: the chunk, the cue, how hard the step is, her reps.',
            'End with the one change you will make for session three.',
          ],
          solution: 'First I will ask her what feels hardest, and watch a few of her shots. I will check which chunk she is stuck at, whether my cue makes sense to her and how many reps she got. I think the bend may be too big a step. So my one change for session three is to split the bend into two small steps and give her an easier rung with more reps. I will retest her makes out of 10 afterward.',
          review: 'Look for asking the person first, checking the chunk, cue, difficulty and reps, and making exactly one change. Flag any blaming language or several changes at once.',
          after: 'Do not forget to write down the result after session three.',
        },
      },
    ],
    recap: [
      'Retest exactly as you did the baseline, then compute each person’s change and the group’s average.',
      'Ten tries is a small sample: a one-make change could be luck, so look at the trend.',
      'Look at each person, since an average can hide someone who did not improve.',
      'When someone is stuck, ask, then check the chunk, cue, difficulty and reps. Make one change and never delete a score.',
    ],
    words: [
      { term: 'retest', means: 'taking the same test again, the same way, to compare with the baseline' },
      { term: 'sample size', means: 'how many tries or people a result is based on; small samples swing a lot' },
      { term: 'trend', means: 'the direction of results over several tests' },
      { term: 'improvement plan', means: 'one change you will make, and the number you will check afterward' },
    ],
    homework: {
      deed: 'Project step 3: retest, read the results, change one thing, run session three',
      how: '1. Retest everyone with the same test as your baseline, and record the scores.\n2. Work out each person’s change and the group’s average in your sheet.\n3. Pick the one person or chunk to improve and write one change.\n4. Run session three with that change and write a three-line note.\nKeep every score, even the flat ones. 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'coach202-16',
    title: 'Project: finish, show it and say it',
    minutes: 13,
    goals: [
      'Run the last session and the final test, and compare with the baseline',
      'Put the project on one honest page and one résumé line',
      'Tell the project as a short interview story and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the project and the unit. You finish the coaching, then turn it into something you can show a coach, a school or an employer.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Session four and the final test',
            'The one-page summary',
            'A résumé line with real numbers',
            'A short interview story, and what is next',
          ],
        },
      },
      { say: 'Session four is a celebration of what the group can do. Use a friendly game that needs the skill, then the final test, run exactly like the baseline.' },
      { say: 'Thank your group at the end. They gave you their time to learn how to coach. Ask what helped them most and what was confusing. Write their words down.' },
      {
        say: 'Now one honest page. Keep it short enough that a busy person will read it.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The skill, the people, the dates',
            'The goal and the test',
            'Baseline, mid-check and final scores',
            'What worked, what did not, what you would change',
            'One quote from your group, with permission',
          ],
        },
      },
      { say: 'Say what did not work, too. A page with honest weak points reads as more trustworthy than one where everything is perfect.' },
      { say: 'Share a person’s results only with permission. Use first names or initials, and post no photo without asking. Children’s information stays private.' },
      {
        check: {
          ask: 'Which belongs on your one-page summary?',
          replies: ['Only the best scores', 'Baseline and final scores, what worked, what did not, and what you would change', 'A photo of a minor posted without asking', 'A ranking of the people'],
          right: 1,
          why: 'An honest summary shows the real results and what you learned. Cherry-picked scores, unapproved photos and rankings are not honest or respectful.',
        },
      },
      {
        say: 'Now a résumé line. It states what you did, with numbers, in one sentence, in plain verbs.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb first: designed, taught, tracked',
            'Say who, how many, how long',
            'Give a real number from your sheet',
            'Do not inflate: “three adults,” not “a team”',
          ],
        },
      },
      { say: 'For example: “Taught a four-session free-throw unit to three adults, tracking results in Google Sheets; average makes rose from 4 to 7 of 10.”' },
      {
        check: {
          ask: 'Your group went from an average of 4 to 7 makes out of 10. Which line is honest and strong?',
          replies: ['Transformed shooting skills of a whole team', 'Taught a four-session shooting unit to three adults; average makes rose from 4 to 7 of 10', 'Guaranteed better shooting for anyone', 'Coached for years with proven results'],
          right: 1,
          why: 'It states what you did, how many people and the real numbers. The others inflate or promise more than your small project showed.',
        },
      },
      {
        say: 'In an interview, tell it as a story with four parts.',
        board: {
          title: 'The interview story',
          lines: [
            'SITUATION: I wanted to learn to coach a skill',
            'TASK: raise my group’s average, with a goal',
            'ACTION: chunks, cues, a game, notes, one change a week',
            'RESULT: the numbers, and what I learned',
          ],
        },
      },
      { say: 'You can put the same story in a portfolio page, a college essay or a volunteer application. One real project is worth ten claims.' },
      { say: 'Keep it under two minutes. Name one mistake and what you changed. An interviewer wants to know that you notice your own errors and fix them.' },
      {
        say: 'And what next? Real coaching asks for training you cannot do on your own. Plan for it.',
        board: {
          title: 'What to learn next',
          lines: [
            'Abuse-prevention training, such as U.S. Center for SafeSport',
            'First aid and CPR through a recognized provider',
            'Concussion training, such as the CDC’s HEADS UP',
            'COACH 301 for your sport and COACH 302 for leadership',
          ],
        },
      },
      {
        explain: {
          ask: 'An interviewer asks, “Tell me about a time you improved something.” Tell your project story in your own words.',
          look: ['goal', 'baseline', 'change', 'result', 'learned'],
          model: 'I set a goal to raise my group’s free-throw average, took a baseline, taught in short sessions with one cue at a time and made one change after each. The average rose from 4 to 7 of 10, and I learned to talk less and count more.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Percent increase, not points',
          prompt: 'Your group’s average rose from 4 of 10 makes to 7 of 10. By what percent did the average number of makes increase? Compare 7 to the starting 4.',
          answer: 75,
          unit: 'percent',
          accept: ['75%'],
          hints: [
            'Percent increase is the change divided by the starting number.',
            'The change is 7 − 4 = 3 makes.',
            '3 ÷ 4.',
          ],
          solution: 'Change: 7 − 4 = 3. 3 ÷ 4 = 0.75, so makes rose 75 percent. In points of success rate it is 40% to 70%, a rise of 30 percentage points. Both are true; say which one you mean.',
          after: 'Say plainly which kind of change you mean, so no one is misled.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project, in one or two sentences. Start with a verb, say who and how many, and give a real number. Use your own results, or the example of 4 to 7 makes out of 10.',
          starter: 'Coached stuff.',
          tests: [
            { name: 'About 20 to 70 words', words: [20, 70] },
            { name: 'Starts with a verb like taught, designed or coached', uses: '^\\s*(taught|designed|coached|led|ran|planned|tracked|created)', flags: 'i' },
            { name: 'Gives a number', uses: '\\b\\d+\\b' },
            { name: 'Says how many people', uses: '\\b(\\d+|two|three|four|five|six) (adults|people|players|friends|athletes|students|participants)', flags: 'i' },
            { name: 'Does not inflate (no guarantee or proven)', lacks: '\\b(guarantee|guaranteed|proven|expert|transformed)', flags: 'i' },
          ],
          hints: [
            'Start with “Designed and taught” or “Coached.”',
            'Say how many people and what the unit was.',
            'End with the real numbers, such as “from 4 to 7 of 10.”',
          ],
          solution: 'Designed and taught a four-session free-throw unit to three adults, tracking results in Google Sheets; average makes rose from 4 to 7 of 10 over four weeks.',
          review: 'The line should start with a plain verb, say who and how many, include a real number and avoid hype. Flag exaggerated words and vague claims.',
          after: 'Put it in your résumé, your portfolio page and your next application.',
        },
      },
    ],
    recap: [
      'End with a friendly game and the same final test as the baseline. Thank your group and ask what helped them.',
      'Write one honest page: the plan, the scores, what worked and what did not, with permission for anything about a person.',
      'A résumé line starts with a verb, says who and how many, gives a real number and never inflates.',
      'Tell the project as a story: situation, task, action, result. Then plan the training a real coach needs.',
    ],
    words: [
      { term: 'portfolio page', means: 'a one-page summary of a project that you can show to others' },
      { term: 'résumé line', means: 'one sentence with a verb, who and how many, and a number' },
      { term: 'percent increase', means: 'the change divided by the starting value, as a percent' },
      { term: 'STAR story', means: 'situation, task, action, result: a four-part way to tell an experience' },
    ],
    homework: {
      deed: 'Project step 4: run session four, the final test, and write the one-page summary',
      how: '1. Run session four with a friendly game, then the final test the same way as the baseline.\n2. Record all scores and work out the change.\n3. Write a one-page summary and one résumé line with your real numbers.\n4. Practice the two-minute interview story out loud once.\nSave the page. Optional: look up SafeSport training at uscenterforsafesport.org. 45 minutes.',
      link: 'https://uscenterforsafesport.org/',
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
  {
    ask: 'A coach gives beginners all eleven steps of a tennis serve in the first session. What is the best fix?',
    replies: ['Repeat the steps louder', 'Add a twelfth step for detail', 'Group the steps into three or four chunks, with one cue each', 'Skip the explanation and let them serve'],
    right: 2,
    why: 'A beginner can hold only a few ideas at once. Chunks keep the detail in the body and give the head one idea and one cue.',
  },
  {
    ask: 'A player made 10 of 10 catches from a soft toss at three steps. What is the best next move?',
    replies: ['Move her up one rung by changing one thing, such as distance', 'Keep her there for the whole practice', 'Change the ball, distance and speed all at once', 'Move her to a different sport'],
    right: 0,
    why: 'Nearly always succeeding means the rung is too easy. Change one thing at a time so you can see what made it harder.',
  },
  {
    ask: 'A 45-minute block has 3 stations and 1 minute to rotate after each turn. How long is each station?',
    replies: ['13 minutes', '15 minutes', '12 minutes', '14 minutes'],
    right: 3,
    why: 'Three rotations take 3 minutes, leaving 42. Divided among 3 stations, that is 14 minutes at each.',
  },
  {
    ask: 'Eight players are checked four times, and the counts moving are 6, 8, 5 and 5. What percent of the possible player-moments were active?',
    replies: ['60%', '75%', '80%', '85%'],
    right: 1,
    why: 'The counts total 24, and the possible number is 8 × 4 = 32. 24 ÷ 32 is 75%.',
  },
  {
    ask: 'You coach twelve eight-year-olds on a Saturday morning. Which approach fits the age best?',
    replies: ['A ten-minute talk on strategy, then laps', 'Short explanations, small games and a ball for each group', 'Elimination games so the winners stand out', 'One long line drill with one ball'],
    right: 1,
    why: 'Eight-year-olds learn by playing in small groups with a ball and short talks. Long talks, laps and lines leave them waiting.',
  },
  {
    ask: 'A mixed group has experienced and new players. Which plan keeps everyone challenged without labels?',
    replies: ['Put the beginners in a “B team” group', 'Bench the experienced players first', 'Keep one version of every drill', 'Choice stations named by the task, with harder jobs for strong players and groups that rotate'],
    right: 3,
    why: 'Adjusting the task, not the player, lets each person start where she can succeed. Rotating groups stops labels from sticking.',
  },
  {
    ask: 'A new adult student says her knee hurts on stairs. What is the right response from her private coach?',
    replies: ['Suggest she check with her doctor, and keep early lessons gentle on the knee', 'Diagnose it and give her exercises', 'Ignore it, since it is her business', 'Tell her to stop coming'],
    right: 0,
    why: 'A coach teaches skills but does not diagnose or treat. Suggesting a doctor and adapting the lesson is the right scope.',
  },
  {
    ask: 'A player made 6 of 20 free throws at the start and 11 of 20 at the end. By how many percentage points did her rate rise?',
    replies: ['5', '55', '25', '30'],
    right: 2,
    why: '6 of 20 is 30% and 11 of 20 is 55%. The rise is 55 − 30 = 25 percentage points.',
  },
  {
    ask: 'Before teaching your four-session project, what should you record for each person?',
    replies: ['Nothing, since you will remember', 'A baseline test score, such as makes out of 10', 'Who is the best player', 'A ranking of the group'],
    right: 1,
    why: 'Without a baseline you cannot show progress later. A repeatable test gives each person a starting number to compare with.',
  },
  {
    ask: 'The group average rose, but one person stayed flat after two sessions. What is the best first move?',
    replies: ['Tell her to try harder', 'Take her score off the sheet', 'Ask her what feels hardest, watch her, and check the chunk, cue and reps', 'Ignore it, since the average is fine'],
    right: 2,
    why: 'An average can hide a person who needs a different step or cue. Asking and watching find the cause. Deleting a score would be dishonest.',
  },
];
