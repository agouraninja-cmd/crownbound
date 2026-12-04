// PE 201 — Teaching Games & Movement. Professor Beau Landreneau, the Gym Floor in
// the Fieldhouse at Laurelcrest (stations: the demonstration table, the gym floor,
// the climbing wall; Noor the student teacher sets out cones on the floor).
// Fundamental movement skills and how to teach them; games that keep every child
// active; managing a big class with routines and signals; the lesson plan.
// Adapting for disability is PE 301; standards, units and assessment are PE 202.
// U.S. practice as it is today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pe201-1',
    title: 'Fundamental movement skills for children',
    minutes: 13,
    goals: [
      'Sort movement skills into locomotor, manipulative and stability skills',
      'Tell an initial, elementary and mature pattern of a skill apart by what you see',
      'Teach a skill with a short cue, plenty of practice and one piece of feedback',
    ],
    steps: [
      {
        say: 'Welcome to the Gym Floor. I’m Professor Landreneau. I taught gym to eight-year-olds for ten years. Today: the moves every other game is built from.',
        board: {
          title: 'PE 201 · Lesson 1: Movement Skills',
          lines: [
            'Three families of fundamental movement skills',
            'Stages: how a skill looks as it grows',
            'Teaching a skill: show, cue, practice, feedback',
            'Why practice time matters most',
          ],
        },
      },
      { say: 'Think of a seven-year-old you know. Can she skip? Throw overhand? Those moves are not automatic. Children learn them, or they don’t.' },
      {
        say: 'Educators sort the basics into three families. Learn these words, because every lesson plan you write will use them.',
        board: {
          title: 'Fundamental movement skills',
          lines: [
            'LOCOMOTOR: travel: walk, run, hop, gallop, skip, leap, jump',
            'MANIPULATIVE: handle objects: throw, catch, kick, dribble',
            'STABILITY: control the body: balance, twist, bend, land',
          ],
        },
      },
      {
        check: {
          ask: 'A child bounces a ball with one hand while walking across the gym. Which families is she using?',
          replies: ['Locomotor only', 'Manipulative only', 'Locomotor and manipulative together', 'Stability only'],
          right: 2,
          why: 'Walking is locomotor and bouncing is manipulative. Real games mix the families, which is why the basics need to be solid first.',
        },
      },
      { say: 'They are called fundamental because games and sports sit on top of them. A child who cannot catch will not enjoy softball at ten.' },
      { say: 'That child will not complain. She will just quietly stop trying, and her gym teacher may never know why. Early skill is a door to play for life.' },
      { say: 'Here is the key idea. Skills grow in stages, and the stage is about how the skill LOOKS, not how old the child is.' },
      {
        say: 'Educators often name three stages: initial, elementary and mature. Here is the overhand throw at each one.',
        board: {
          title: 'The overhand throw: three stages',
          lines: [
            'INITIAL: faces target, arm pushes, feet stay still',
            'ELEMENTARY: some step (often the same-side foot), some turn',
            'MATURE: side to target, opposite foot steps,',
            '   hips then shoulders turn, arm follows through',
          ],
        },
      },
      { say: 'A ten-year-old who never threw much can be at the initial stage. An age is not a stage. Only practice moves a child along.' },
      {
        lab: {
          title: 'Three throwers at the wall',
          at: 1,
          intro: 'Come out to the gym floor. Noor has three students throwing tennis balls at the wall. Watch each one and tell me the stage.',
          steps: [
            {
              do: 'Watch the first thrower',
              see: 'She faces the wall squarely, feet together. The ball is pushed out with a bent elbow. There is almost no turning of the body.',
            },
            {
              do: 'Make your call',
              ask: 'Which stage is this throw?',
              replies: ['Initial', 'Elementary', 'Mature'],
              right: 0,
              why: 'Square to the target, feet still, arm-only push: that is the initial pattern. Nothing is wrong with her. She just needs practice and cues.',
            },
            {
              do: 'Watch the second thrower',
              see: 'He steps forward with the foot on the same side as his throwing arm and turns his trunk a little. The arm swings back and forward but the follow-through is short.',
            },
            {
              do: 'Make your call',
              ask: 'Which stage is this throw?',
              replies: ['Initial', 'Elementary', 'Mature'],
              right: 1,
              why: 'There is a step and some turn, but it is the same-side foot and the body does not rotate fully. That is the elementary stage.',
            },
            {
              do: 'Watch the third thrower',
              see: 'She stands side-on to the wall, steps with the foot opposite her throwing hand, turns her hips and then her shoulders, and her arm finishes across her body.',
            },
            {
              do: 'Make your call',
              ask: 'The third thrower shows the mature pattern. The first thrower needs one cue first. Which?',
              replies: ['Side to the wall, then step', 'Throw harder', 'Watch the ball longer'],
              right: 0,
              why: 'Turning side-on sets up the step and the body turn. Telling a beginner to throw harder only strains the arm. One cue at a time.',
            },
          ],
          record: 'In your own words: why teach one cue at a time?',
          after: 'Good eye. Spotting the stage is half of teaching. The other half is knowing what to say next.',
        },
      },
      {
        say: 'Now the teaching itself. There are four moves, and they go in this order.',
        board: {
          title: 'Teaching a skill',
          lines: [
            '1. SHOW it, from the side and from the front',
            '2. CUE it: two to four words, the same every time',
            '3. PRACTICE: many tries, own equipment, own space',
            '4. FEEDBACK: one specific thing, then another try',
          ],
        },
      },
      { say: 'A cue is a tiny phrase that holds the skill in memory. For the overhand throw: “Side, step, throw.” For catching: “Eyes, hands out, give.”' },
      {
        check: {
          ask: 'A child throws with her feet planted and her arm only. Which feedback is best?',
          replies: [
            'Great job!',
            'You need to step, turn your hips, turn your shoulders and follow through',
            'Good eyes on the target. Next try, turn your side to the wall',
            'No, not like that',
          ],
          right: 2,
          why: 'It names something she did well, gives ONE specific change that matches the cue, and sends her back to practice. Four fixes at once is too much.',
        },
      },
      { say: 'Practice is where learning happens. The biggest mistake in a gym is not a wrong cue. It is a line of children waiting for a turn.' },
      {
        solve: {
          title: 'Turns in ten minutes',
          prompt: 'Five children share one ball in a line, and each throw takes about 12 seconds. In 10 minutes each child gets 10 turns. If each child had a ball and a wall, they could throw all the time. How many MORE throws would each child get in 10 minutes?',
          answer: 40,
          unit: 'throws',
          hints: [
            'Ten minutes is 600 seconds. A throw takes 12 seconds.',
            '600 ÷ 12 = 50 throws with a ball each. The line gives each child 10.',
            '50 minus 10.',
          ],
          solution: '10 minutes = 600 seconds. At 12 seconds a throw, a child with a ball of her own throws 600 ÷ 12 = 50 times. In the line of five, a child throws once per round of 5 × 12 = 60 seconds, so 600 ÷ 60 = 10 turns. 50 − 10 = 40 more throws.',
          after: 'Five times the practice, with no new skill from the teacher. Setup is teaching.',
        },
      },
      { say: 'A lesson to take from that: the best gym teachers are not the best talkers. They keep every child busy with the skill.' },
      { say: 'Last idea: success. Children need to succeed most of the time to stay in the game. Offer choices: a bigger ball, a closer target, a softer toss.' },
      {
        note: {
          prompt: 'In your own words: pick one skill. Describe what a beginner’s version looks like and what a mature version looks like.',
          example: 'Catching. A beginner closes her eyes and traps the ball against her chest. A mature catch has eyes on the ball, hands reaching, and a give with the elbows.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fundamental movement skills come in three families: locomotor, manipulative and stability.',
      'Skills grow through initial, elementary and mature patterns. Age does not tell you the stage; practice does.',
      'Teach in four moves: show, cue (a few words), practice, and one specific piece of feedback.',
      'More tries beats more talk. A ball for each child can multiply practice several times over.',
    ],
    words: [
      { term: 'locomotor skill', means: 'a way of travelling from place to place, such as running, hopping or skipping' },
      { term: 'manipulative skill', means: 'handling an object, such as throwing, catching, kicking or dribbling' },
      { term: 'stability skill', means: 'controlling the body in place, such as balancing, twisting or landing' },
      { term: 'mature pattern', means: 'the efficient, fully developed form of a skill' },
      { term: 'cue', means: 'a short phrase, a few words, that reminds a learner of the key part of a skill' },
    ],
    homework: {
      deed: 'Watch someone throw a ball ten times and name the stage',
      how: 'Ask a friend, sibling or child to throw a ball at a wall ten times. Watch feet, trunk turn and follow-through. Write three sentences: the stage you saw, what they did well, and ONE cue you would give. Adults can be beginners too. 10 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pe201-2',
    title: 'Games that include every child',
    minutes: 13,
    goals: [
      'Spot the parts of a game that leave children out',
      'Change a game so every child is active and has a chance to succeed',
      'Explain why smaller teams and more equipment multiply practice',
    ],
    steps: [
      {
        say: 'Last time, the skills. Today, the games where children use them. A game is only good if everyone is in it.',
        board: {
          title: 'Lesson 2: Games for Everyone',
          lines: [
            'What leaves children out',
            'Four fixes: teams, equipment, rules, challenge',
            'Games for understanding',
            'Fair teams, kind gyms',
          ],
        },
      },
      { say: 'Picture dodgeball in a school gym. The first children hit sit down on the wall. Who were they? Often the ones who needed the practice most.' },
      {
        say: 'Four things leave children out of games. You can find all four in a gym this week.',
        board: {
          title: 'Four ways games leave children out',
          lines: [
            'ELIMINATION: out, then sitting',
            'WAITING: long lines, one turn at a time',
            'PICKING: teams chosen by captains',
            'SPOTLIGHT: everyone watches one child perform',
          ],
        },
      },
      { say: 'Noor is out there with cones for a tag game. Her rule is that nobody is ever out. A tagged player does five jumping jacks and rejoins.' },
      {
        check: {
          ask: 'Musical chairs sends a child out every round. Which version keeps everyone in the game?',
          replies: [
            'Play it as is, but the out children sit quietly',
            'Hoops on the floor; each round some hoops go away and children share a hoop',
            'Play it faster so the out children sit for less time',
            'Let the teacher pick who is out',
          ],
          right: 1,
          why: 'Sharing hoops keeps every child moving and adds teamwork. The others all still send children to the sideline.',
        },
      },
      {
        say: 'A common target is that children are in moderate-to-vigorous activity for at least half of each class. Many traditional games fall short.',
        board: {
          title: 'Four fixes for a game',
          lines: [
            'SMALLER TEAMS: 3 v 3 beats 8 v 8',
            'MORE EQUIPMENT: a ball each, or one a pair',
            'RULES THAT KEEP EVERYONE IN: tagged = do a skill, rejoin',
            'CHOICE OF CHALLENGE: near or far target, big or small ball',
          ],
        },
      },
      { say: 'Why smaller teams? Because touches add up. In a small game each child handles the ball far more often. Let’s count it.' },
      {
        solve: {
          title: 'Touches per player',
          prompt: 'Say a ball is touched about once every 5 seconds in a game. In 10 minutes that is 120 touches. Twelve children play one 6 v 6 game, so each gets about 10 touches. Instead you set up two 3 v 3 games, one ball each. How many touches does each child get in 10 minutes?',
          answer: 20,
          unit: 'touches',
          hints: [
            'Each game makes 120 touches in 10 minutes, and there are two games.',
            '2 × 120 = 240 touches shared among 12 children.',
            '240 ÷ 12.',
          ],
          solution: 'Two games × 120 touches = 240 touches in 10 minutes. Shared by 12 children, that is 240 ÷ 12 = 20 touches each. One big game gives 120 ÷ 12 = 10 each. Twice the practice, with the same twelve children.',
          after: 'The numbers are rough, but the lesson is real. Cut the game smaller and every child plays more.',
        },
      },
      {
        say: 'There is a way to teach through games. British teachers Bunker and Thorpe proposed it in the early 1980s: Teaching Games for Understanding.',
        board: {
          title: 'Teaching Games for Understanding',
          lines: [
            '1. Play a small, simple game',
            '2. Ask a question: “Where is the open space?”',
            '3. Teach the skill the game just asked for',
            '4. Play again and notice the difference',
          ],
        },
      },
      {
        lab: {
          title: 'Noor’s tag game, with nobody out',
          at: 1,
          intro: 'Come to the gym floor. Noor is running her tag game. Watch who is moving and who is waiting.',
          steps: [
            {
              do: 'Watch the first two minutes',
              see: 'Twenty children scatter inside a square of cones. Two taggers chase. A tagged child does five jumping jacks at her spot, then runs again within about ten seconds.',
            },
            {
              do: 'Make your call',
              ask: 'After two minutes, how many children are sitting out?',
              replies: ['None', 'About five', 'About ten'],
              right: 0,
              why: 'Tagged children do a skill and return, so no one sits down. Compare that with elimination tag, where half the class may be on the wall by minute three.',
            },
            {
              do: 'Watch the fastest child',
              see: 'One runner is too quick. Taggers cannot catch him. He weaves around the cones and the others stop trying to chase him.',
            },
            {
              do: 'Make your call',
              ask: 'What is the best fix?',
              replies: [
                'Send him out so it is fair',
                'Make him dribble a ball or hop while he runs',
                'Stop the game',
              ],
              right: 1,
              why: 'Change the challenge, not who gets to play. A ball to dribble slows him and gives him a harder task, and no one is removed.',
            },
            {
              do: 'Watch a small child who tags no one',
              see: 'She dodges, runs and counts her jumping jacks. She never makes a tag, but she is active nearly the whole time and she is laughing.',
            },
            {
              do: 'Make your call',
              ask: 'Why is this game working for her?',
              replies: [
                'She is active without needing to be the best',
                'She is better at tag than she looks',
                'She is hiding from the game',
              ],
              right: 0,
              why: 'A good game rewards taking part. Success is not limited to the child who tags the most.',
            },
          ],
          record: 'In your own words: what rule in this game keeps children from being out?',
          after: 'That is a game that includes. It took one rule to fix.',
        },
      },
      { say: 'Some children sit out on their own. They drift to the edge and never get the ball. Watch for them, and invite them in.' },
      { say: 'Teams. Never let captains pick, ever. Count off, use colored vests handed out at random, or make partners by drawing cards. Change groups often.' },
      { say: 'The spotlight problem. A relay where one child runs while 25 watch is stressful for the child who is slow. Let everyone move at once, in partners.' },
      {
        check: {
          ask: 'You have 24 children and 12 basketballs for a dribbling lesson. Which setup is best?',
          replies: [
            'Twelve lines of two, one ball per line',
            'Pairs share a ball and swap every 30 seconds, the partner giving a cue',
            'Twelve children dribble for five minutes while the rest wait, then they swap',
            'Skip dribbling until there are 24 balls',
          ],
          right: 1,
          why: 'Short swaps keep the wait brief, and the partner learns the cue by watching and gives feedback. Lines and long waits are the waiting problem in disguise.',
        },
      },
      { say: 'Equipment can include or exclude as well. A ball too hard or too big for small hands is a ball that children avoid. Have two sizes out.' },
      { say: 'Inclusion is also about how children treat each other. Set the norm early: we cheer effort, we do not tease. Compete against your own best score.' },
      {
        note: {
          prompt: 'In your own words: think of a game you played in school that left someone out. How would you change it?',
          example: 'Red rover, because the strongest kids get picked and the smallest get pulled over. I would make it a team challenge where all of us together cross the gym.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix a game',
          kind: 'write',
          prompt: 'Rewrite this game so everyone stays active: name the problem, then change at least two things (teams, equipment, rules or challenge). Use 3 to 6 sentences.',
          starter: 'Dodgeball: children who are hit are out and sit on the bench until the game ends.',
          tests: [
            { name: 'About 40 to 130 words', words: [40, 130] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Names the problem (out, sitting, waiting, elimination)', uses: '\\b(out|sit|sitting|wait|waiting|elimination|eliminated)\\b', flags: 'i' },
            { name: 'Keeps children in (rejoin, everyone, every child)', uses: '\\b(rejoin|everyone|every child|all children|each child|every student)\\b', flags: 'i' },
            { name: 'Changes equipment, teams or rules', uses: '\\b(ball|balls|equipment|team|teams|group|groups|rule|rules)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the problem: “Children who are hit sit out and stop practicing.”',
            'Add a rule that brings them back, such as doing a skill and rejoining.',
            'Add a second change: more balls, smaller teams, or softer equipment.',
          ],
          solution: 'The problem is that children who are hit sit out and stop practicing, and they are often the ones who need it most. In the new game, a child who is hit does five squats and rejoins right away. We also use four small teams and a soft ball each, so every child throws and dodges the whole time. Nobody sits, and everyone gets more turns.',
          review: 'The rewrite should name what excludes children (elimination, waiting), then change at least two things so that every child is active nearly all the time. A rewrite that only says "be nice" does not fix the game.',
          after: 'Good. Now you can fix a game as well as spot a bad one.',
        },
      },
    ],
    recap: [
      'Elimination, waiting, picked teams and the spotlight leave children out of games.',
      'Fix a game with smaller teams, more equipment, rules that keep everyone in, and choice of challenge.',
      'Smaller games multiply touches: two 3 v 3 games give each child about twice the practice of one 6 v 6 game.',
      'Teach through small games, and set a norm of cheering effort, never teasing.',
    ],
    words: [
      { term: 'elimination game', means: 'a game that sends players out and leaves them waiting' },
      { term: 'moderate-to-vigorous activity', means: 'activity that raises breathing and heart rate; the goal is at least half of class time' },
      { term: 'small-sided game', means: 'a game with few players on a side, so each plays more' },
      { term: 'Teaching Games for Understanding', means: 'teaching by playing a small game first, then teaching the skill the game calls for' },
      { term: 'inclusion', means: 'designing so every child can take part and succeed' },
    ],
    homework: {
      deed: 'Take a game you know and rewrite its rules so no one sits out',
      how: 'Pick a playground or party game (tag, dodgeball, Duck Duck Goose, musical chairs). Write what leaves children out and two changes. Then, if you can, try the new version with a few friends or kids and note what happened. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pe201-3',
    title: 'Managing a gym of thirty kids',
    minutes: 13,
    goals: [
      'Teach and practice routines and a stop signal with a class',
      'Position yourself, group students and plan transitions to save time',
      'Respond to off-task behavior calmly and keep a gym safe',
    ],
    steps: [
      {
        say: 'Thirty children, one adult, one big echoing room and a cart of balls. This is the lesson that makes everything else possible.',
        board: {
          title: 'Lesson 3: Managing the Gym',
          lines: [
            'Routines and the stop signal',
            'Where you stand and how you group',
            'Time lost in transitions',
            'Behavior and safety',
          ],
        },
      },
      { say: 'Classroom management is not discipline. It is design. Most problems are prevented by good routines, before anyone misbehaves.' },
      {
        say: 'The first thing to teach, on day one, is the stop signal. A hand up and a word, like “Freeze.” Everything else depends on it.',
        board: {
          title: 'The stop signal',
          lines: [
            'ONE signal: a raised hand and “Freeze,” or a whistle',
            'Practice it: “Move … Freeze!”',
            'Praise the first group frozen, by name',
            'Then speak, only once everyone is still',
          ],
        },
      },
      {
        check: {
          ask: 'You say “Stop!” but children keep chattering and bouncing balls, so you shout louder. Which is the better fix?',
          replies: [
            'Shout louder next time',
            'Blow the whistle for longer',
            'Re-teach and practice the signal, and praise the first group that freezes',
            'Take the balls away for the whole lesson',
          ],
          right: 2,
          why: 'A signal is a skill the class has to learn. Practice it, then notice the children who do it right. Shouting teaches them that your voice is just more noise.',
        },
      },
      { say: 'Routines work like any skill: explain, show, practice and feedback. How to enter, how to find a spot, how to get and put back equipment.' },
      { say: 'Time is the next problem. A class is short, and most of it leaks away in moving from one thing to the next. These are the transitions.' },
      {
        solve: {
          title: 'How much time is left to move?',
          prompt: 'A 40-minute class has 5 minutes to enter and get ready, 3 minutes of teacher talk, and four transitions of 2 minutes each. How many minutes are left for activity?',
          answer: 24,
          unit: 'minutes',
          hints: [
            'Add up the time that is not activity: 5, 3, and the transitions.',
            'Four transitions at 2 minutes is 8 minutes.',
            '5 + 3 + 8 = 16. Subtract from 40.',
          ],
          solution: 'Entering 5, talking 3, transitions 4 × 2 = 8. That is 5 + 3 + 8 = 16 minutes not spent moving. 40 − 16 = 24 minutes of activity. Cutting each transition to 1 minute would save 4 minutes: 28 minutes of activity.',
          after: 'Four minutes saved is a whole extra game. Transitions are worth rehearsing.',
        },
      },
      {
        say: 'Where you stand matters too. Stand with your back to a wall or the edge of the space, so you can see every child. Never turn your back on the class.',
        board: {
          title: 'Your place in the gym',
          lines: [
            'Back to the wall, eyes on all of the room',
            'Scan: left to right, near to far, often',
            'Move around the edge during practice',
            'Stand near the children who need attention',
          ],
        },
      },
      {
        lab: {
          title: 'The stop signal and the scan',
          at: 1,
          intro: 'Come to the gym floor. Noor has the class moving. Stand by the wall, give the signal, and see what you notice.',
          steps: [
            {
              do: 'Stand at the wall and scan',
              see: 'From the wall you can see every child and every door. Nobody is behind you. Two children near the far corner are heading toward the same cone.',
            },
            {
              do: 'Give the stop signal',
              see: 'You raise your hand and say “Freeze.” About half the class stops at once, a few take two seconds, and one child is still bouncing a ball.',
            },
            {
              do: 'Make your call',
              ask: 'What do you do first?',
              replies: [
                'Praise the groups that froze fast, by name',
                'Scold the child still bouncing',
                'Blow the whistle again, louder',
              ],
              right: 0,
              why: 'Name what you want to see: “Red group, you stopped right away.” The slower children copy what gets noticed. Fix the stragglers quietly afterwards.',
            },
            {
              do: 'Check the far corner',
              see: 'The two children at the corner froze a step apart. A ball rolled onto the floor from the next court and is near their feet.',
            },
            {
              do: 'Make your call',
              ask: 'What is the safest next move?',
              replies: [
                'Walk over and clear the ball while everyone is frozen',
                'Say “carry on” and watch',
                'Run to them and shout',
              ],
              right: 0,
              why: 'The freeze made the room safe. Fix the hazard, then restart the game. Without the signal you would have had a collision.',
            },
          ],
          record: 'In your own words: what are the first three routines you would teach on day one?',
          after: 'The stop signal buys you safety, attention and time. That is why you teach it first.',
        },
      },
      {
        say: 'Now behavior. Catch children being good, and give far more praise than corrections. Start with the smallest response that works.',
        board: {
          title: 'Responding to off-task behavior',
          lines: [
            '1. Stand near: proximity',
            '2. A quiet word: private and short',
            '3. A choice: “Join in now, or sit two minutes, then rejoin”',
            '4. A short break, then a restart',
            '5. School office or parent, per school policy',
          ],
        },
      },
      { say: 'Never use exercise as a punishment, and never take away PE as one. Laps teach that moving is a penalty, the opposite of your job.' },
      {
        check: {
          ask: 'A child keeps throwing a ball at the wall while you explain. What is the best first response?',
          replies: [
            'Send her to run laps',
            'Stop the whole lesson and lecture',
            'Walk near her, quietly ask for the ball, and thank the children who are listening',
            'Ignore it until the end',
          ],
          right: 2,
          why: 'Proximity and a quiet word handle most cases. Thanking the listeners shows the others what you want, with no public embarrassment.',
        },
      },
      { say: 'Noor told me her first week was chaos until she made the first minute the same every day. Children relax when they know what comes next.' },
      { say: 'Grouping. Do not leave it to the children. Count off, hand out pinnies at random, or use cards. It takes ten seconds and no one is picked last.' },
      { say: 'Safety. Check the floor and the equipment before class. Know which students have asthma, allergies or other medical needs. Have a plan for an injury.' },
      { say: 'And you never leave thirty children alone. Active supervision means you are moving, scanning and listening the whole time. Ask another adult for help.' },
      {
        check: {
          ask: 'You need 30 children to get hoops from a stack. Which routine saves the most time and is safest?',
          replies: [
            'Children line up and take one at a time',
            'Hoops are spread out; on “go,” each pair picks up one hoop and takes it to their spot',
            'The teacher hands each child a hoop',
            'Children run to the stack at once',
          ],
          right: 1,
          why: 'Pairs spread over the floor avoid a crowd at the stack, so there is no pushing and no waiting. A single line wastes minutes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which three routines would you teach in week one, and what is your stop signal?',
          example: 'Enter and sit on the line, find a spot with arms out, freeze on a raised hand. My signal is a raised hand and “Freeze.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Management is design. Teach routines like skills: explain, show, practice, feedback.',
      'The stop signal comes first. Practice it, and praise the first group that freezes.',
      'Transitions eat class time. Count them, and plan routines that cut them.',
      'Respond to off-task behavior in small steps, and never use exercise or lost PE as punishment.',
    ],
    words: [
      { term: 'stop signal', means: 'a short, practiced cue such as a raised hand and “Freeze” that gets everyone to stop' },
      { term: 'routine', means: 'a practiced way of doing something that happens every class, like getting equipment' },
      { term: 'transition', means: 'the time spent moving from one activity or formation to the next' },
      { term: 'proximity', means: 'standing near a student, which often corrects behavior without a word' },
      { term: 'active supervision', means: 'moving, scanning and listening while students are active, so you see problems early' },
    ],
    homework: {
      deed: 'Plan and say aloud your stop signal and one routine',
      how: 'Write a signal (a hand and a word) and one routine, such as getting and returning equipment, in 3 steps. Say them out loud in the voice you would use, then teach them to a friend or sibling as if they were a class. Ask which step was unclear. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pe201-4',
    title: 'Lesson plans: objective, activity, check',
    minutes: 14,
    goals: [
      'Write a measurable objective that says what a student will do and how well',
      'Match an activity and a check to the objective',
      'Lay out a 30-minute lesson plan with a time for each part',
    ],
    steps: [
      {
        say: 'We have skills, games and a managed gym. Now put it together on paper. A lesson plan is what lets you teach well on a day when you are tired.',
        board: {
          title: 'Lesson 4: The Lesson Plan',
          lines: [
            'Objective: what will students DO?',
            'Activity: practice for the objective',
            'Check: how will you know?',
            'A time for every part',
          ],
        },
      },
      {
        say: 'Here are the parts of a basic PE lesson plan. Not every school’s form looks the same, but these show up everywhere.',
        board: {
          title: 'Parts of a lesson plan',
          lines: [
            'OBJECTIVE and the standard it serves',
            'EQUIPMENT, space and safety notes',
            'INSTANT ACTIVITY: students move as they enter',
            'INSTRUCTION, then PRACTICE and a game',
            'CLOSURE: a check and a cool-down',
          ],
        },
      },
      {
        say: 'The objective comes first, and it must be something you can see. “Learn about throwing” cannot be seen. “Throw at a target” can.',
        board: {
          title: 'A good objective',
          lines: [
            'WHO + DOES WHAT + HOW WELL',
            '“Students will throw overhand at a wall target',
            ' from 20 feet, hitting it 4 of 5 times.”',
            'Use: throw, catch, balance, name, show',
            'Avoid: understand, appreciate, enjoy',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best objective for a dribbling lesson?',
          replies: [
            'Students will appreciate basketball',
            'Students will learn dribbling',
            'The teacher will demonstrate dribbling',
            'Students will dribble the length of the gym, 8 of 10 times, with control',
          ],
          right: 3,
          why: 'It says who, what and how well, and you can see it. “Appreciate” and “learn” cannot be seen, and the teacher’s demonstration is what you do, not what they do.',
        },
      },
      { say: 'Objectives can be about doing, knowing or behaving. Most PE lessons have one main objective about moving, and maybe a second about teamwork.' },
      {
        say: 'Next is alignment. The activity must give every child practice at exactly the objective. If it does not, change the activity.',
        board: {
          title: 'Alignment',
          lines: [
            'OBJECTIVE: kick a rolling ball to a partner',
            'ACTIVITY: pairs, a ball each pair, kicking back and forth',
            'CHECK: watch each child kick with a 3-cue checklist',
            'If a piece does not point at the objective, change it',
          ],
        },
      },
      { say: 'Many teachers write the objective on the board in child words: “Today I can kick to a partner.” Children work harder when they know the target.' },
      { say: 'You will not teach every plan exactly as written, and that is fine. A plan is a map. If the class needs another minute on the skill, give it.' },
      {
        say: 'The check shows whether the objective was met: a cue checklist, an exit question or a thumbs-up. Watch a few children closely each lesson.',
      },
      {
        lab: {
          title: 'Repair Noor’s draft plan',
          at: 0,
          intro: 'Come to the demonstration table. Noor wrote a draft plan on a clipboard and asked me to check it. Let’s do it together.',
          steps: [
            {
              do: 'Read the objective',
              see: 'It says: “Students will have fun playing kickball.”',
            },
            {
              do: 'Make your call',
              ask: 'What is wrong with this objective?',
              replies: [
                'It does not name a skill you can watch or check',
                'It is too long',
                'It mentions a sport',
              ],
              right: 0,
              why: 'Fun matters, but you cannot check it off for each child, and it does not say what students will learn to do. Name a skill and a standard.',
            },
            {
              do: 'Read the main activity',
              see: 'Two teams of fifteen, one ball. One child kicks while the rest stand in the field and wait.',
            },
            {
              do: 'Make your call',
              ask: 'About how many children are active at any moment?',
              replies: ['Nearly all thirty', 'A few: the kicker and a handful of fielders'],
              right: 1,
              why: 'One ball means a few touches per minute for thirty children. Most are waiting. That is the “waiting” problem from Lesson 2.',
            },
            {
              do: 'Read the check',
              see: 'The check says: “See how it goes.”',
            },
            {
              do: 'Make your call',
              ask: 'Which check fits a kicking objective?',
              replies: [
                'A quiz on the rules of kickball',
                'Watch each child kick three times with a short cue checklist',
                'Ask who had fun',
              ],
              right: 1,
              why: 'A check should match the objective. If the objective is a kick, you watch kicks. A rules quiz tests something else.',
            },
          ],
          record: 'In your own words: which part of a plan do new teachers most often leave out, and why does it matter?',
          after: 'Noor’s fix: kick to a partner, 4 of 5, pairs with a ball, a cue checklist. Now all thirty children are kicking at once.',
        },
      },
      {
        say: 'Time. A written plan puts a number next to each part. Here is a sample 30-minute lesson. Notice that practice gets the biggest share.',
        board: {
          title: 'A 30-minute plan',
          lines: [
            '0–3  Instant activity: move and freeze',
            '3–7  Show and cue the skill',
            '7–19 Practice in pairs',
            '19–26 A small game that uses the skill',
            '26–30 Closure: check, cool-down',
          ],
        },
      },
      {
        solve: {
          title: 'Fit the closure',
          prompt: 'A 30-minute lesson has 3 minutes of instant activity, 4 minutes of instruction, 12 minutes of practice and a 7-minute game. How many minutes are left for closure and clean-up?',
          answer: 4,
          unit: 'minutes',
          hints: [
            'Add the parts that are planned: 3, 4, 12 and 7.',
            '3 + 4 + 12 + 7 = 26.',
            '30 − 26.',
          ],
          solution: '3 + 4 + 12 + 7 = 26 minutes are planned. 30 − 26 = 4 minutes for closure and clean-up. If your game runs three minutes long, only one minute is left for closure, so plan it first.',
          after: 'Closing is the part teachers skip when they run late. Put it in the plan.',
        },
      },
      { say: 'A good plan says what to do if the activity is too easy or too hard. Write one harder and one easier version, so every child succeeds.' },
      { say: 'Write the plan so that a substitute could teach it. Name the equipment, say where it lives, and say where the children stand.' },
      { say: 'After the lesson, write one line: what worked, and what to change. A year of those little notes makes you a better teacher than any course.' },
      {
        check: {
          ask: 'The objective is “catch a tossed beanbag with two hands, 4 of 5 times.” Students sit in a circle while the teacher catches. What is wrong?',
          replies: [
            'The objective is too hard',
            'Students are not practicing the skill; the activity should have them catching',
            'The beanbag is the wrong color',
            'Nothing; watching is the same as practice',
          ],
          right: 1,
          why: 'Learning to catch requires catching. The activity must give each child many tries, in pairs with a beanbag each, not a demonstration to a seated audience.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the objective, the activity and the check fit together in a lesson plan?',
          look: ['objective', 'activity', 'check', 'practice', 'match'],
          model: 'The objective says what students will be able to do. The activity gives every student practice at that exact thing. The check watches whether they can do it. If one does not match the others, the plan has a hole.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a mini lesson plan',
          kind: 'write',
          prompt: 'Write a mini plan for one skill: an objective with a number, one activity that has everyone practicing, and how you will check. Label the three parts. Use about 50 to 140 words.',
          starter: 'Objective: students will learn basketball.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Has an objective, labelled', uses: '\\bobjective\\b', flags: 'i' },
            { name: 'Has an activity, labelled', uses: '\\bactivity\\b', flags: 'i' },
            { name: 'Has a check', uses: '\\b(check|assess|assessment)\\b', flags: 'i' },
            { name: 'Gives a number (e.g. 4 of 5, 10 feet)', uses: '\\b\\d+\\b' },
            { name: 'Uses no unseeable verbs (appreciate, understand, learn about)', lacks: '\\b(appreciate|understand|learn about)\\b', flags: 'i' },
          ],
          hints: [
            'Write “Objective:” and a skill students can show, with a number: “4 of 5” or “10 feet.”',
            'Write “Activity:” and say how many children practice at once, and what equipment they use.',
            'Write “Check:” and say what you will watch for, such as a cue checklist.',
          ],
          solution: 'Objective: Students will catch a tossed beanbag with two hands, 4 of 5 times, from 6 feet away. Activity: Pairs with a beanbag each toss and catch for two minutes, then step back one foot after each successful catch, so every student practices the whole time. Check: I walk the room with a checklist of three cues (eyes on it, hands out, give) and mark each student I watch for five catches.',
          review: 'The plan should have a labelled objective that can be observed, with a number, an activity where every student practices at once, and a check that matches the objective. Flag anything that cannot be seen or measured.',
          after: 'That is a lesson plan you could teach tomorrow. Keep a folder of them.',
        },
      },
    ],
    recap: [
      'An objective says who does what and how well, in words you can see: throw, catch, balance, not understand.',
      'The activity must give every child practice at exactly the objective, and the check must watch that same thing.',
      'A plan puts a time on each part and saves room for closure and a note on what to change.',
      'When a plan does not line up, change the activity or the check to point at the objective.',
    ],
    words: [
      { term: 'objective', means: 'what students will be able to do by the end of a lesson, stated so you can see it' },
      { term: 'alignment', means: 'the objective, activity and check all pointing at the same skill' },
      { term: 'instant activity', means: 'a short activity students start as soon as they enter the gym' },
      { term: 'closure', means: 'the end of a lesson: a check, a cool-down and a look back' },
      { term: 'check for understanding', means: 'a quick way to see whether students can do or know what the lesson aimed at' },
    ],
    homework: {
      deed: 'Write a full 30-minute lesson plan for one skill',
      how: 'Pick a skill from Lesson 1 (throwing, catching, kicking, balancing). Write the objective with a number, the equipment, the five timed parts of a 30-minute lesson, one harder and one easier version, and your check. Show it to a friend and ask whether they could teach it. 30 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A child skips across the gym while bouncing a ball. Which families of fundamental skills is she using?',
    replies: ['Locomotor only', 'Locomotor and manipulative', 'Manipulative only', 'Stability only'],
    right: 1,
    why: 'Skipping is locomotor and bouncing a ball is manipulative. Real games mix the families, which is why the basics must be solid.',
  },
  {
    ask: 'A ten-year-old throws with feet planted and arm only, facing the wall. What can you say about her?',
    replies: [
      'She is at the initial stage of the throw and needs practice and cues',
      'She is too old to learn the mature throw',
      'She has a physical problem',
      'She is at the mature stage because of her age',
    ],
    right: 0,
    why: 'Stage describes how the skill looks, not the child’s age. Practice and short cues move a child along, at any age.',
  },
  {
    ask: 'Which sequence is the best order for teaching a skill?',
    replies: [
      'Practice, cue, show, feedback',
      'Feedback, show, practice, cue',
      'Show, cue, practice, then feedback and another try',
      'Cue, feedback, practice, show',
    ],
    right: 2,
    why: 'Children need to see the skill and a few key words, then lots of tries, with specific feedback on the way.',
  },
  {
    ask: 'Which change does the most to keep a tag game from sending children to the sideline?',
    replies: [
      'Pick the fastest children as taggers',
      'End the game when half are out',
      'Have captains pick teams',
      'A tagged child does a quick skill and rejoins',
    ],
    right: 3,
    why: 'A rule that returns every child to the game keeps them all active. The others still leave children waiting or out.',
  },
  {
    ask: 'Twelve children and plenty of balls. Which setup gives each child the most touches in 10 minutes?',
    replies: [
      'One 6 v 6 game',
      'A relay with two lines of six',
      'Two 3 v 3 games, one ball each',
      'Two teams of six taking turns while the others watch',
    ],
    right: 2,
    why: 'Each small game with its own ball produces touches, so two games give about twice as many touches per child as one big game. A relay or turns means waiting.',
  },
  {
    ask: 'A class ignores “Stop!” when it is shouted. What is the best long-term fix?',
    replies: [
      'Re-teach the signal, practice it and praise the first group frozen',
      'Shout louder',
      'Give everyone a punishment lap',
      'Stop using a signal',
    ],
    right: 0,
    why: 'A signal is a routine that must be taught and practiced. Punishment laps also teach that exercise is a penalty.',
  },
  {
    ask: 'A 40-minute class spends 5 minutes entering, 3 minutes listening and four transitions of 2 minutes. How many minutes are left for activity?',
    replies: ['16', '27', '32', '24'],
    right: 3,
    why: '5 + 3 + 8 = 16 minutes lost, and 40 − 16 = 24 minutes remain for activity. Shortening transitions gives that time back.',
  },
  {
    ask: 'A student keeps talking and bouncing a ball during instruction. Which is the least intrusive first response?',
    replies: [
      'Send her out of the gym',
      'Move close to her and quietly ask her to hold the ball',
      'Stop the class and lecture',
      'Ignore it and keep talking',
    ],
    right: 1,
    why: 'Start with proximity and a quiet word. They fix most problems, and nobody is embarrassed.',
  },
  {
    ask: 'Which objective is best written for a PE lesson plan?',
    replies: [
      'Students will understand how to kick',
      'Students will enjoy soccer',
      'Students will kick a rolling ball to a partner 10 feet away, 4 of 5 times',
      'The teacher will explain kicking',
    ],
    right: 2,
    why: 'It says who does what and how well, and you can watch it. “Understand” and “enjoy” cannot be seen, and a teacher explaining is not what students do.',
  },
  {
    ask: 'An objective is to catch a beanbag with two hands. The activity is a game where one child at a time takes a turn while others watch. What is the main problem?',
    replies: [
      'Beanbags are too soft',
      'The objective is too easy',
      'Most children get almost no practice at catching',
      'The game is too short',
    ],
    right: 3,
    why: 'One child at a time means most are watching, not practicing. The activity must give every child many catches, with beanbags in pairs, so it lines up with the objective.',
  },
];
