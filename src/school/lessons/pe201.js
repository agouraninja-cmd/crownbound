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
      { term: 'locomotor skill', means: 'a way of traveling from place to place, such as running, hopping or skipping' },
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
          review: 'The plan should have a labeled objective that can be observed, with a number, an activity where every student practices at once, and a check that matches the objective. Flag anything that cannot be seen or measured.',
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
  {
    id: 'pe201-5',
    title: 'Observe, cue and fix the throw, catch and kick',
    minutes: 13,
    goals: [
      'Watch a skill one body part at a time and name the most useful fix',
      'Match a cue to a common fault in the catch and the kick',
      'Give feedback to a whole class by using partner checklists',
    ],
    steps: [
      {
        say: 'Welcome back to the Gym Floor. In unit one you learned the stages of a skill. Today you use them live, with a whole class moving at once.',
        board: {
          title: 'Lesson 5: Observe, Cue, Fix',
          lines: [
            'Watch one body part at a time',
            'Pick the ONE fix that helps most',
            'Match a short cue to the fault',
            'Reach every child with partner checklists',
          ],
        },
      },
      { say: 'Here is the trap. A beginner has five faults at once, and a new teacher tries to fix all five. The child hears noise and learns nothing.' },
      {
        say: 'Use a method. Watch the feet for three tries, then the trunk for three, then the arm. One look, one body part. You see more.',
        board: {
          title: 'Observe in passes',
          lines: [
            'Pass 1: feet. Planted? Stepping? Which foot?',
            'Pass 2: hips and shoulders. Do they turn?',
            'Pass 3: arm and hand. Back, forward, follow-through',
            'Then choose ONE thing to say',
          ],
        },
      },
      { say: 'Which fault do you fix first? Usually the one the others grow from. A good base makes the step and the turn easier, so start there.' },
      {
        say: 'Now the catch. These are the faults you will see most, and each has a short cue. Notice that fear causes many of them.',
        board: {
          title: 'Catching: faults and cues',
          lines: [
            'Turns head away or shuts eyes: “Eyes on the ball”',
            'Stiff arms, ball bounces off: “Give” (pull it in)',
            'Hands wrong: thumbs together above the waist,',
            '   pinkies together below the waist',
            'Reaches without moving: “Feet to the ball”',
          ],
        },
      },
      {
        check: {
          ask: 'A girl catches with straight, stiff arms and the ball keeps bouncing out. Which cue fits best?',
          replies: ['“Throw it back faster”', '“Give: pull it in toward you”', '“Stand farther away”', '“Hold your breath”'],
          right: 1,
          why: 'Stiff arms are the fault, and “give” names the fix: let the arms bend and pull the ball in, like catching an egg.',
        },
      },
      { say: 'If a child flinches, fix the ball before the child. Try a scarf, a balloon or a soft foam ball: it floats slowly and cannot hurt. Then move up.' },
      {
        say: 'Now the kick. A beginner often pokes at the ball with the toe or plants the standing foot behind it. Here are the usual faults.',
        board: {
          title: 'Kicking: faults and cues',
          lines: [
            'Toe poke, ball goes nowhere: “Laces through the ball”',
            'Standing foot behind the ball: “Plant beside it”',
            'Stops the leg at contact: “Kick through, follow',
            '   through toward the target”',
          ],
        },
      },
      {
        lab: {
          title: 'Three children, three faults',
          at: 1,
          intro: 'Come out to the gym floor. Noor has a kicker, a catcher and a thrower. Name the fault, then pick the cue. Watch carefully.',
          steps: [
            {
              do: 'Watch the kicker',
              see: 'He runs up and plants his standing foot a full step behind the ball, then pokes it with his toe. The ball dribbles forward a few feet.',
            },
            {
              do: 'Pick the cue',
              ask: 'Which one cue should he hear first?',
              replies: ['“Plant beside the ball”', '“Kick harder”', '“Use your other foot”'],
              right: 0,
              why: 'Planting behind the ball is the base fault. Fix the base and the leg can swing through the ball. More power would only make the miss bigger.',
            },
            {
              do: 'Watch the catcher',
              see: 'She turns her face to the side as a soft ball arrives, holds her hands open, and misses. When the ball is slower she watches it and catches it.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best first move for her?',
              replies: ['Scold her for not looking', 'Use a slower, softer ball, then cue “eyes on the ball”', 'Throw the ball harder'],
              right: 1,
              why: 'She watches a slow ball just fine, so fear of the fast one is the cause. Lower the fear first, then bring the speed back up.',
            },
            {
              do: 'Watch the thrower',
              see: 'He is side-on and steps with the opposite foot, but his arm stays low and the ball goes into the ground a few feet away.',
            },
            {
              do: 'Choose the feedback',
              ask: 'Which feedback is best?',
              replies: ['“Good stance and step! Now bring the ball up by your ear.”', '“Throw it again.”', '“Your arm is all wrong.”'],
              right: 0,
              why: 'It praises what is right, names ONE thing to change, and uses a picture he can follow. The others give him nothing to work with.',
            },
          ],
          record: 'In your own words: why fix the ball or the base before the arm?',
          after: 'Good eye. You found the fault, the cause and the fix. That is the whole skill of watching children move.',
        },
      },
      { say: 'Good feedback is short, specific and kind. Name one thing they did well, give one cue to try, then say “go again.” Then watch the next try.' },
      { say: 'There is one problem. You cannot reach every child. Do the arithmetic, because it explains why teachers use class cues and partners.' },
      {
        solve: {
          title: 'How long to reach everyone?',
          prompt: 'You give each child one piece of feedback, and it takes about 20 seconds. The class has 30 children. How many minutes does one round of feedback take for the whole class?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Multiply the children by the seconds each: 30 × 20.',
            '30 × 20 = 600 seconds.',
            'Divide 600 seconds by 60 to get minutes.',
          ],
          solution: '30 × 20 seconds = 600 seconds. 600 ÷ 60 = 10 minutes. In a 12-minute practice block, the last child waits ten minutes for help, and your first child has practiced the mistake the whole time.',
          after: 'So you cannot be the only coach in the room. The partners can help.',
        },
      },
      {
        say: 'Give each pair a card. One partner throws and the other watches ONE cue and ticks yes or no. You walk the room and read the tick marks.',
        board: {
          title: 'The partner checklist',
          lines: [
            'A throws 5 times, B watches ONE cue',
            'B ticks yes or no on a card, with a picture',
            'Swap after 5 throws',
            'You scan the ticks and teach to what you see',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a partner checklist work better than the teacher shouting fixes across the gym?',
          replies: [
            'It gives every child feedback and a job while you watch the whole room',
            'It keeps children from throwing hard',
            'It means the teacher can sit down',
            'It makes the class quieter',
          ],
          right: 0,
          why: 'Every child gets a coach and a watching job, and you get information from the ticks. You still scan the room and step in where it is needed.',
        },
      },
      { say: 'Mistake to avoid: do not make the checklist long. One cue, one tick. A card with six boxes turns a seven-year-old into a clipboard.' },
      {
        note: {
          prompt: 'Write a short cue, in your own words, for the throw, the catch and the kick.',
          example: 'Throw: side, step, throw. Catch: eyes, hands, give. Kick: beside, laces, through.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Feedback that works',
          kind: 'write',
          prompt: 'A seven-year-old faced the wall and pushed the ball with her arm only. Write what you say to her: one thing done well, one cue, and a go-again. Use 25 to 60 words.',
          starter: 'You need to step, turn your hips, turn your shoulders and follow through. Not like that.',
          tests: [
            { name: '25 to 60 words', words: [25, 60] },
            { name: 'Says something she did well', uses: '\\b(good|nice|great|strong|liked|like how|well)\\b', flags: 'i' },
            { name: 'Gives a cue about turning or stepping', uses: '\\b(side|sideways|turn|step)\\b', flags: 'i' },
            { name: 'Sends her back to try again', uses: '\\b(try|again|one more|next)\\b', flags: 'i' },
            { name: 'No harsh words (wrong, bad, not like that)', lacks: '\\b(wrong|bad|not like that)\\b', flags: 'i' },
          ],
          hints: [
            'Start with something true she did, like keeping her eyes on the target.',
            'Give only one cue, such as “turn your side to the wall.”',
            'Finish by sending her back to try again.',
          ],
          solution: 'I liked how you kept your eyes on the target. For your next try, turn your side to the wall, like you are about to show me your shoulder. Ready? Try again, three throws, and I will watch.',
          review: 'Look for a specific true compliment, exactly one cue, and an invitation to try again, in a warm tone that a seven-year-old would follow. Flag a list of several fixes.',
          after: 'Warm, short and one cue. That works on a seven-year-old, and it works on adults too.',
        },
      },
      { say: 'Next time you watch someone throw, pass by their feet, then trunk, then arm. See how much more you notice. See you in Lesson 6.' },
    ],
    recap: [
      'Watch in passes: feet, then trunk, then arm. Then choose ONE thing to say.',
      'Fix the cause first: a soft ball for a fearful catcher, a planted foot for a kicker who pokes.',
      'Feedback is short and specific: one thing done well, one cue, and go again.',
      'You cannot reach thirty children one at a time, so give class cues and use one-cue partner checklists.',
    ],
    words: [
      { term: 'cue', means: 'a very short phrase that holds one key part of a skill in memory' },
      { term: 'fault', means: 'a part of a movement that is holding the skill back' },
      { term: 'feedback', means: 'specific information that tells a learner what to keep or change' },
      { term: 'peer checklist', means: 'a card on which a partner marks yes or no for one cue' },
    ],
    homework: {
      deed: 'Watch someone throw and catch, and write one cue and one feedback line',
      how: 'Ask a friend, a sibling or a family member to throw and catch a soft ball with you for five minutes. 1) Watch only their feet for five throws, then only their trunk, then only their arm. 2) Write what you saw in each pass. 3) Pick ONE fix. 4) Write one sentence of feedback: one thing done well, one cue, a go-again. 5) Say it to them and try again. Keep your notes.',
    },
  },
  {
    id: 'pe201-6',
    title: 'Change a game with four levers',
    minutes: 13,
    goals: [
      'Use space, task, equipment and people to change a game',
      'Count touches per player to compare two versions of a game',
      'Rewrite a game so that no child is out or left waiting',
    ],
    steps: [
      {
        say: 'Today you fix games hands-on. Noor found some problem games in the supply closet. We will use one simple tool for all of them.',
        board: {
          title: 'Lesson 6: Four Levers',
          lines: [
            'SPACE: bigger, smaller, zones, lanes',
            'TASK: simpler, harder, new rule, new goal',
            'EQUIPMENT: size, weight, speed, number',
            'PEOPLE: groups of 2 to 4, partners, roles',
          ],
        },
      },
      { say: 'Teachers often call this STEP: space, task, equipment, people. It is one mental checklist you run whenever a game is not working.' },
      { say: 'Why change a game at all? Because a game that is perfect for half the class is a problem for the other half. You adjust the game, not the children.' },
      {
        say: 'Here is the first lever at work. A game too hard for most can be made easier by changing one thing, and harder for the best by changing another.',
        board: {
          title: 'One game, two directions',
          lines: [
            'Throw at a target from 20 feet',
            'Easier: move closer, bigger target, softer ball',
            'Harder: step back, smaller target, add a catch',
            'Let each child pick a line to stand on',
          ],
        },
      },
      {
        check: {
          ask: 'In a passing game, nobody on one team can complete a pass. Which single change helps most?',
          replies: [
            'Shrink the space so passes are shorter',
            'Make the ball heavier',
            'Add more defenders',
            'Make the rules longer',
          ],
          right: 0,
          why: 'A smaller space is a SPACE lever, and passes get shorter and easier. A heavier ball or more defenders would make the game harder.',
        },
      },
      { say: 'Next, a smaller group. Small groups mean more touches. Let me show you the numbers, because a principal who watches a big game cannot see the problem.' },
      {
        solve: {
          title: 'Touches per child',
          prompt: 'In a 12 v 12 game, the ball is touched 48 times in 12 minutes. The class then splits into 4 v 4 games, and in each game the ball is touched 60 times in the same 12 minutes. How many touches does each child get in a 4 v 4 game?',
          answer: 7.5,
          tolerance: 0.05,
          unit: 'touches',
          hints: [
            'Each 4 v 4 game has 8 children in it.',
            'Divide 60 touches by 8 children.',
            '60 ÷ 8.',
          ],
          solution: 'A 4 v 4 game has 8 children. 60 ÷ 8 = 7.5 touches each. In the big game it was 48 ÷ 24 = 2 each, so small games gave almost four times as many touches.',
          after: 'Same ball, same time, almost four times the practice. That is the people lever.',
        },
      },
      { say: 'You can measure a game without a stopwatch. Pick one child, watch for one minute and tally her touches. Do it for three children, then compare.' },
      {
        say: 'Equipment is the quiet lever. A larger, softer, slower ball makes catching easier. A balloon turns a volleyball skill into a game for a first grader.',
        board: {
          title: 'Equipment changes',
          lines: [
            'Bigger, softer, slower: easier to catch',
            'Smaller or faster: harder, for the best',
            'One ball per pair or group, not one per class',
            'Different colors can mark roles or teams',
          ],
        },
      },
      {
        say: 'The task lever changes the goal or the rule. A common one: change “score points” to “keep the ball moving for ten passes.” Both teams can win.',
        board: {
          title: 'Task changes that include',
          lines: [
            'Score for the whole group, not one against another',
            'Everybody must touch the ball before a score',
            'A tagged player does a skill and rejoins',
            'Count your personal best, not the other team',
          ],
        },
      },
      {
        lab: {
          title: 'Noor’s three problem games',
          at: 1,
          intro: 'Come to the gym floor. Noor will describe three games. You pick the lever that fixes each fastest.',
          steps: [
            {
              do: 'Hear game one',
              see: 'It is a relay with six lines of five. Each child runs once every three minutes and spends the rest waiting.',
            },
            {
              do: 'Pick a lever',
              ask: 'Which lever fixes the waiting most directly?',
              replies: ['People: pairs or threes, each with a ball, all moving at once', 'Equipment: a louder whistle', 'Space: a bigger gym'],
              right: 0,
              why: 'Waiting is a people problem. Pairs and threes with their own equipment keep everyone active at the same time.',
            },
            {
              do: 'Hear game two',
              see: 'It is a game of catch in a circle. One child in the middle gets hit by the ball and is out for the rest of the game.',
            },
            {
              do: 'Pick a lever',
              ask: 'Which change keeps everyone in?',
              replies: ['Task: a hit child does five jumping jacks and rejoins', 'Space: a smaller circle', 'Equipment: a harder ball'],
              right: 0,
              why: 'The rule that sends a child out is the task. A rejoin rule keeps all children moving, and a soft ball and no targeting keeps it safe and kind.',
            },
            {
              do: 'Hear game three',
              see: 'Two children are always chosen last for teams, and one of them has stopped trying.',
            },
            {
              do: 'Pick a fix',
              ask: 'Which one fix is best?',
              replies: ['Make teams quickly with a count-off, no captains', 'Ask the captains to be nicer', 'Let him sit out'],
              right: 0,
              why: 'A neutral method such as a count-off or colored dots takes the humiliation out of choosing, and it is fast. Teachers should never ask captains to pick.',
            },
          ],
          record: 'In your own words: why change the game rather than the child?',
          after: 'Three levers, three fixes. Notice that none of them took more than a minute to explain.',
        },
      },
      {
        say: 'A final check on every change. If the answer to all three questions is yes, keep it. If not, change it again.',
        board: {
          title: 'Check every change',
          lines: [
            'Does everyone get MORE practice?',
            'Is it still safe?',
            'Is it still fun, and still about the skill?',
          ],
        },
      },
      { say: 'Try it live, with the class. If a change flops, say “let’s try it a different way” and move on. Children forgive a fix that happens fast.' },
      {
        check: {
          ask: 'You change a game so that a class plays 3 v 3 with a ball for each game. Which lever is that?',
          replies: ['Space only', 'People and equipment', 'Task only', 'Time only'],
          right: 1,
          why: 'Smaller groups are the people lever, and a ball per group is the equipment lever. Most good fixes use two levers together.',
        },
      },
      { say: 'One more caution. Never change a game so much that you lose the skill. If the lesson is dribbling, the fixed game must still be about dribbling.' },
      {
        explain: {
          ask: 'In your own words: what are the four levers, and how would you use one to fix a game where children wait?',
          look: ['space', 'task', 'equipment', 'people', 'wait'],
          model: 'The four levers are space, task, equipment and people. For a game where children wait, I would change the people lever: make small groups with their own equipment, so all the children are moving at once.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite Simon Says',
          kind: 'write',
          prompt: 'In Simon Says, a child who does a move without “Simon says” sits out. Rewrite the game so that nobody is out. Name at least two levers. Use 50 to 130 words.',
          starter: 'Simon Says: if you do the wrong move, you sit out until the game ends.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Names at least two of the levers', count: '\\b(space|task|equipment|people)\\b', min: 2, flags: 'i' },
            { name: 'Nobody sits out or is eliminated', lacks: '\\b(sit out|sits out|eliminated)\\b', flags: 'i' },
            { name: 'Says what a child does after a mistake', uses: '\\b(rejoin|stay|keep|continue|do a)\\b', flags: 'i' },
          ],
          hints: [
            'Decide what a child does after a mistake, such as five jumping jacks, then rejoins.',
            'Name the task lever for that rule change.',
            'Name a second lever, such as making space for a spread-out game or giving partners a role.',
          ],
          solution: 'Nobody is out. The task lever changes the rule: a child who moves without “Simon says” does five quick jumping jacks and can rejoin at once. The space lever changes where we play: the children spread out on the gym floor with arm’s length between them. The people lever adds a job: partners watch each other and give a thumbs up. Every child keeps moving the whole game.',
          review: 'The model rewrites the rule so no child sits out, and names at least two of the four levers (space, task, equipment, people) with a concrete change for each. Flag a rewrite that still sends children out.',
          after: 'Same game, everyone in. That is the kind of change a principal will notice from the hallway.',
        },
      },
      { say: 'Practice the four levers on any game you meet this week. See you in Lesson 7.' },
    ],
    recap: [
      'Run STEP when a game is not working: space, task, equipment, people.',
      'Smaller groups with their own equipment raise touches per child, and touches are practice.',
      'Change the rule that sends children out or leaves them waiting, and keep the skill the lesson is about.',
      'Check every change: more practice for everyone, still safe, still fun.',
    ],
    words: [
      { term: 'STEP', means: 'space, task, equipment, people: four things you can change to adapt a game' },
      { term: 'touches', means: 'the number of times each child handles the ball or does the skill' },
      { term: 'elimination', means: 'a rule that sends a player out of a game before it ends' },
      { term: 'modify', means: 'change a game’s rules or setup to fit the players' },
    ],
    homework: {
      deed: 'Change a game you know using the four levers and play it',
      how: 'Pick a simple game you know, such as tag, catch or Simon Says. 1) Write what is wrong with it (waiting, elimination, too hard). 2) Change two levers and write them down. 3) Play the new version with two or more people for ten minutes. 4) Write what got better and what you would change next. Keep the page.',
    },
  },
  {
    id: 'pe201-7',
    title: 'Transitions, groups and equipment',
    minutes: 12,
    goals: [
      'Plan a transition as a routine with a signal and a time',
      'Make groups and partners quickly without captains',
      'Hand out and collect equipment without losing minutes',
    ],
    steps: [
      {
        say: 'Time for the unglamorous skill that decides whether a lesson works: the minutes between activities. Experienced teachers spend real effort on them.',
        board: {
          title: 'Lesson 7: Transitions',
          lines: [
            'A transition is time with no learning in it',
            'Routine: signal, move, freeze, listen',
            'Fast groups, no captains',
            'Equipment: out before, one cue to get and return',
          ],
        },
      },
      { say: 'Here is why it matters. Every minute spent getting organized is a minute not spent practicing. Let me show you the loss in numbers.' },
      {
        solve: {
          title: 'Minutes given back',
          prompt: 'A 30-minute class has 4 transitions of 2 minutes each. After practicing routines, each takes 45 seconds. How many minutes go back to activity?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'First find the old total: 4 × 2 minutes.',
            'New total: 4 × 45 seconds = 180 seconds = 3 minutes.',
            'Old total 8 minutes minus new total 3 minutes.',
          ],
          solution: 'Old: 4 × 2 = 8 minutes. New: 4 × 45 seconds = 180 seconds = 3 minutes. 8 − 3 = 5 minutes back. That is about a sixth of the class, from routines alone.',
          after: 'Five minutes a class adds up to hours of practice over a school year.',
        },
      },
      {
        say: 'A transition is a routine, so teach it like one. Say it, show it, have the class do it, and time it. Praise the speed of the first group ready.',
        board: {
          title: 'Teaching a transition',
          lines: [
            'SAY it: “On go, ball on the floor, find a partner”',
            'SHOW it, then have a small group try',
            'TIME it: “Last time was one minute; beat it”',
            'PRAISE the first group ready, then thank the rest',
          ],
        },
      },
      { say: 'Teach each routine in the first week and rehearse it three times. A routine that takes a whole lesson to teach pays for itself within a month.' },
      { say: 'Make the end of a transition a freeze: “ball down, feet still, eyes on me.” A child holding a ball is not listening.' },
      {
        check: {
          ask: 'A teacher gives directions while thirty children hold balls. What happens, and what is the fix?',
          replies: [
            'They fidget and dribble; say “ball down, eyes here,” then give the directions',
            'Nothing; children listen better with a ball',
            'They listen; talk longer',
            'The ball gets dirty; use a cleaner ball',
          ],
          right: 0,
          why: 'Balls in hand pull attention away. Having them put the ball down first makes the directions short and heard the first time.',
        },
      },
      {
        say: 'Now groups. Never let children choose, and never use captains. Use a count-off, a color dot, a card or “find someone who lives on your street.”',
        board: {
          title: 'Quick groups and partners',
          lines: [
            'Count off: 1, 2, 3, 4. All the 1s together',
            'Cards or dots handed out at the door',
            'Elbow partner: whoever is closest',
            'Change partners often so no one is stuck',
          ],
        },
      },
      {
        say: 'Equipment is the last piece. Set it out before the class arrives. Ten seconds of fetching time becomes minutes across thirty children.',
        board: {
          title: 'Equipment routine',
          lines: [
            'Set out BEFORE class, spread in hoops or spots',
            'One cue to get it: “one each, walk, freeze”',
            'One cue to return it: “back in your hoop”',
            'Count what comes back; a missing ball is a hazard',
          ],
        },
      },
      { say: 'Watch for the child who is always last to be ready. Often she is not defiant. She did not hear, or does not understand. Walk over and show her.' },
      { say: 'Mark the boundaries with cones or lines, and say them once: “inside the cones.” A child who knows the edge does not have to guess.' },
      { say: 'Start class with an instant activity the moment children walk in, such as jogging a path or a skill on the spot. No silent lining up.' },
      {
        lab: {
          title: 'Choose the routine',
          at: 1,
          intro: 'Come to the gym floor. Noor has four trouble spots in her class. For each, pick the smoothest routine.',
          steps: [
            {
              do: 'Watch the equipment grab',
              see: 'At “get a ball,” thirty children run to one bin. Two children collide and the bin tips over.',
            },
            {
              do: 'Pick the fix',
              ask: 'Which routine works best?',
              replies: ['Place balls in hoops around the floor; send one group at a time', 'Throw the balls to the children', 'Keep one bin and shout louder'],
              right: 0,
              why: 'Spreading the equipment into hoops puts it close to everyone and avoids a crowd at one spot. Sending one group at a time keeps it calm.',
            },
            {
              do: 'Watch the pairing',
              see: 'Noor says “find a partner.” Six children are left standing alone while the rest pair up with friends.',
            },
            {
              do: 'Pick the fix',
              ask: 'What should she do next time?',
              replies: ['Use an elbow partner or a card match so everyone is paired in seconds', 'Let the loners work it out', 'Cancel partner work'],
              right: 0,
              why: 'An assigned method pairs every child quickly and nobody feels chosen last. Free choice always leaves someone out.',
            },
            {
              do: 'Watch the cleanup',
              see: 'At the end, children toss balls at the bin from across the gym, and two rolling balls end up under the bleachers.',
            },
            {
              do: 'Pick the fix',
              ask: 'Which routine ends the lesson best?',
              replies: ['Return each ball to its hoop, count to 10, freeze', 'Throw them all into the bin', 'Leave them for the next class'],
              right: 0,
              why: 'A walking return and a count make the cleanup safe and finished. The game ends with a calm class, not a chase for balls.',
            },
          ],
          record: 'In your own words: which routine will you teach on the very first day, and why?',
          after: 'Three routines fixed. That is a calmer gym before the lesson even starts.',
        },
      },
      {
        check: {
          ask: 'Which is the fastest, fairest way to make four groups?',
          replies: [
            'Let captains pick friends',
            'Count off by fours',
            'Ask volunteers to line up',
            'Put the strongest children together',
          ],
          right: 1,
          why: 'A count-off takes about ten seconds, it is fair, and it mixes the class. Captains and volunteers leave someone chosen last.',
        },
      },
      { say: 'Keep directions short. After two or three minutes of talking, the children are standing and you have lost them. Show it, then let them move.' },
      {
        note: {
          prompt: 'Write the signal and the first three steps of your own transition routine, in words you would say to children.',
          example: 'Signal: whistle, one long blast. “Ball down, find a hoop, freeze.” I count to ten.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Script a transition',
          kind: 'write',
          prompt: 'Write the words you say to move thirty children from partner practice to a team game. Include a signal, the steps in order and a time. Use 40 to 100 words.',
          starter: 'Okay everybody, listen up, we are going to play a game now so go get ready.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Uses a signal (whistle, stop, freeze, go)', uses: '\\b(whistle|signal|stop|freeze|go)\\b', flags: 'i' },
            { name: 'Gives steps in order (first, then, next)', uses: '\\b(first|then|next)\\b', flags: 'i' },
            { name: 'Gives a time or a count (seconds, count)', uses: '\\b(\\d+\\s*seconds?|count)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the signal, like one whistle blast and a freeze.',
            'Give the steps in order: put the ball down, then walk to the line, then find a group.',
            'Add a time challenge, such as “can you be ready in 30 seconds?”',
          ],
          solution: 'On one whistle, freeze with your ball on the floor. First, put your ball in the hoop. Then walk to the blue line and count off by fours. Next, find your team color. Can you be ready in 30 seconds? I will count out loud, and the first team seated gets the first ball.',
          review: 'Look for a clear signal, a short sequence in order, and a time challenge. The tone should be warm and brisk, and the steps few enough for a child to remember.',
          after: 'That is a transition a class can follow on the first try.',
        },
      },
      { say: 'Practice that script out loud once. You will hear if it is too long. See you in Lesson 8.' },
    ],
    recap: [
      'A transition is time with no learning, so teach it as a routine with a signal and a time.',
      'Ball down, feet still, eyes here: no directions while children hold equipment.',
      'Make groups with a count-off, dots or elbow partners, never captains.',
      'Set equipment out before class, spread it in hoops, and return it by walking.',
    ],
    words: [
      { term: 'transition', means: 'the time and moves between one activity and the next' },
      { term: 'routine', means: 'a short set of steps children learn and repeat the same way each time' },
      { term: 'count-off', means: 'numbering children around a group to split them quickly and fairly' },
      { term: 'freeze', means: 'a signal for everyone to stop moving and look at the teacher' },
    ],
    homework: {
      deed: 'Time a routine with friends or family, then improve it',
      how: 'Choose a task that moves a group of three or more, such as setting a table, splitting into two teams or putting away game equipment. 1) Write the signal and the steps. 2) Time it with a phone. 3) Change one step and time it again. 4) Write both times and what made it faster.',
    },
  },
  {
    id: 'pe201-8',
    title: 'Planning with space, time and safety checks',
    minutes: 14,
    goals: [
      'Work out how much floor each child has and spot a crowded plan',
      'Walk a gym for hazards before a class arrives',
      'Write easier and harder versions into a plan line',
    ],
    steps: [
      {
        say: 'Last lesson of unit two. You can teach a skill, change a game and run a routine. Now we make the plan safe and fit the room it is taught in.',
        board: {
          title: 'Lesson 8: Space, Time, Safety',
          lines: [
            'How much floor does each child have?',
            'Walk the floor before class',
            'Easier and harder, written into the plan',
            'One line of reflection afterward',
          ],
        },
      },
      { say: 'Start with space, because crowds cause collisions. A full-size high school basketball court is 84 feet by 50 feet. Many elementary gyms are smaller.' },
      {
        solve: {
          title: 'Floor per child',
          prompt: 'A gym floor measures 84 feet by 50 feet. Twenty-eight children are moving in it at once. About how many square feet does each child have?',
          answer: 150,
          unit: 'square feet',
          hints: [
            'Find the area first: 84 × 50.',
            '84 × 50 = 4,200 square feet.',
            'Divide 4,200 by 28.',
          ],
          solution: 'Area = 84 × 50 = 4,200 square feet. 4,200 ÷ 28 = 150 square feet each. That is a square about 12 feet on a side, enough for walking, but tight for running or throwing.',
          after: 'Now compare that with what the activity needs. A running game needs far more.',
        },
      },
      { say: 'The number is not right or wrong. Match the space to the activity: more for running and throwing, less for balancing or a skill on the spot.' },
      {
        say: 'Walk the floor before every class. Two minutes of looking will prevent more injuries than any rule you teach. Here is the list.',
        board: {
          title: 'Walk the floor first',
          lines: [
            'Floor: dry, clean, nothing loose or wet',
            'Walls and doors: clear, with room to stop before them',
            'Equipment: not broken; goals and posts secure',
            'Your plan: first aid kit, phone, nurse’s number',
            'Students: shoes tied; follow your school’s rules',
          ],
        },
      },
      {
        say: 'Here is a rough guide to match the activity with the room. It is a way of thinking, and your school may have its own rules.',
        board: {
          title: 'Match the space to the task',
          lines: [
            'Chasing, running games: the most open floor',
            'Throwing, kicking: lanes with a margin behind',
            'Balancing, skills on the spot: the least space',
            'Crowded? Use zones or half the class at a time',
          ],
        },
      },
      { say: 'Safety also means knowing your students. The school nurse tells you who has an inhaler or an allergy. Keep it private and follow the school’s plan.' },
      { say: 'Many schools set their own safety rules, such as how far from a wall children may run. Learn yours on the first day, and follow them.' },
      {
        check: {
          ask: 'You find a wet spot near the water fountain just before class. What do you do?',
          replies: [
            'Dry it, or block it off, before children come in',
            'Tell the children to avoid it',
            'Ignore it; it will dry',
            'Move the game to the wet spot',
          ],
          right: 0,
          why: 'Remove the hazard before children arrive. Telling thirty children to avoid a spot does not work, because they will forget in the middle of a game.',
        },
      },
      {
        lab: {
          title: 'Walk the floor',
          at: 1,
          intro: 'Come to the gym floor. Noor wants a second pair of eyes before her class. Spot the hazards.',
          steps: [
            {
              do: 'Look at the doorway',
              see: 'A cart of balls sits in the middle of the floor. Its wheels are not locked and it rolls when pushed.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the best move?',
              replies: ['Park it at the wall and lock the wheels', 'Leave it as a boundary marker', 'Tell the children to go around it'],
              right: 0,
              why: 'A rolling cart in a play area is a hazard. Park it where nobody runs, and lock the wheels.',
            },
            {
              do: 'Look at the wall',
              see: 'A folding mat leans against a wall with the corner curled. Children will run toward that wall in the first game.',
            },
            {
              do: 'Decide what to do',
              ask: 'What should change in the plan?',
              replies: ['Move the mat and leave plenty of room before the wall', 'Add a rule not to touch the mat', 'Make the game faster'],
              right: 0,
              why: 'Remove the hazard and give a margin before any wall. A rule about a mat is a rule children will break.',
            },
            {
              do: 'Check the plan',
              see: 'The plan has a game with sprinting, thirty children, and a gym that is half full of stored equipment.',
            },
            {
              do: 'Decide what to do',
              ask: 'Which change makes it safer?',
              replies: ['Use a slower activity, or clear more floor first', 'Have children sprint faster', 'Skip the safety check'],
              right: 0,
              why: 'Match the activity to the free space. If you cannot clear more floor, switch to an activity that needs less.',
            },
          ],
          record: 'In your own words: what are the first three things you look at before class?',
          after: 'Three hazards, three fixes. Make that a habit before every class.',
        },
      },
      { say: 'Now make the plan fit every child. Write an easier and a harder version of the main activity, so no child is bored or stuck. Name both in the plan.' },
      {
        say: 'Here is one plan line, before and after. The second one tells a substitute what to do for a child who succeeds quickly and for one who struggles.',
        board: {
          title: 'Plan line, before and after',
          lines: [
            'Before: Everyone throws at the target.',
            'After: Throw at the target, 4 of 5 hits',
            'EASIER: stand 10 feet away, use a larger target',
            'HARDER: step back to 25 feet, use a smaller one',
          ],
        },
      },
      { say: 'Put a time on every part of the plan, and write one thing you will cut if you run late. Cutting a game is easy. Cutting the check is a mistake.' },
      { say: 'Choice helps. A child who picks her own distance feels in charge, and a teacher spends less time telling anyone what to do.' },
      {
        check: {
          ask: 'A plan has one task for everyone: kick a ball from 30 feet at a goal. Which edit helps the whole class?',
          replies: [
            'Add three marked distances: 15, 25 and 35 feet, and let each child choose',
            'Move everyone closer',
            'Move everyone farther back',
            'Remove the goal',
          ],
          right: 0,
          why: 'Three distances let a beginner, an average kicker and a strong one all succeed. A single change would help some and not others.',
        },
      },
      { say: 'After the class, write one line of reflection: what worked, and what you will change. It takes 60 seconds. Teachers who do it get better each term.' },
      {
        explain: {
          ask: 'In your own words: what do you check before class, and how do you plan for children of different skill?',
          look: ['floor', 'hazard', 'space', 'easier', 'harder'],
          model: 'Before class I walk the floor: dry floor, clear walls, secure equipment, first aid kit and phone. In the plan I write an easier and a harder version of the main activity so every child can succeed.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Easier and harder',
          kind: 'write',
          prompt: 'Rewrite the plan line “Everyone dribbles a ball across the gym” so that it has a number, an easier version and a harder version. Use 40 to 110 words.',
          starter: 'Everyone dribbles a ball across the gym.',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Gives a number (a count, a distance or a time)', uses: '\\b\\d+\\b' },
            { name: 'Has an easier version', uses: '\\beasier\\b', flags: 'i' },
            { name: 'Has a harder version', uses: '\\bharder\\b', flags: 'i' },
          ],
          hints: [
            'Add a number: how many times, how far, or how many seconds.',
            'Write “Easier:” and make the task simpler, such as a bigger ball or walking.',
            'Write “Harder:” and add a challenge, such as the other hand or going faster.',
          ],
          solution: 'Students dribble a ball across the gym and back, 3 times, keeping it under control. Easier: walk, use a larger, softer ball, and dribble with the stronger hand. Harder: jog, use the weaker hand, or keep your eyes up and call out how many fingers the teacher shows. Every student picks a version and can switch at any time.',
          review: 'The line should have a number, an easier version and a harder version that fit the same skill, and let children choose. Flag versions that change the skill or leave a child with no option.',
          after: 'A plan with options is a plan every child in the room can succeed at.',
        },
      },
      { say: 'Unit two is done. You have been practicing the craft. Unit three takes you into a school, with real forms, real parents and a real emergency plan.' },
    ],
    recap: [
      'Compare floor per child with what the activity needs: running and throwing want more.',
      'Walk the floor before every class: floor, walls, equipment, first aid kit, phone.',
      'Write an easier and a harder version into the plan, and let children choose.',
      'Add one line of reflection after each class: what worked, what to change.',
    ],
    words: [
      { term: 'hazard', means: 'anything in the space that could cause an injury' },
      { term: 'differentiation', means: 'planning easier and harder versions so each child can succeed' },
      { term: 'reflection', means: 'a short note afterward on what worked and what to change' },
      { term: 'margin', means: 'the clear space left between the play area and a wall or obstacle' },
    ],
    homework: {
      deed: 'Walk a play space, write its hazards and a plan with two levels',
      how: 'Pick a place where people exercise, such as a driveway, a park field, a gym or a living room. 1) Measure or pace it and estimate the square feet per person for four people. 2) Walk it with a checklist: floor, walls, objects, lighting. Write what you find. 3) Write a one-line activity for it with an easier and a harder version. Keep your notes.',
    },
  },
  {
    id: 'pe201-9',
    title: 'Your first week at a school',
    minutes: 13,
    goals: [
      'Name the documents and people a new PE teacher needs in week one',
      'Walk a gym for exits, first aid and an AED, and record them',
      'Write a first email to a principal that is short and clear',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. You are the new PE teacher at an elementary school, and you start Monday. Here is what the work looks like.',
        board: {
          title: 'Lesson 9: Your First Week',
          lines: [
            'Know your people, schedule and standards',
            'Know the building: exits, first aid, AED',
            'Protect student privacy',
            'Write to your principal',
          ],
        },
      },
      { say: 'Most of week one is not teaching. It is finding out where things are and who to ask. Teachers who do this early save themselves a lot of trouble.' },
      {
        say: 'Here are the documents you will meet. Each has a name your colleagues will use, so learn them.',
        board: {
          title: 'Documents you will meet',
          lines: [
            'Class rosters: who is in each class',
            'Master schedule: when each class comes to you',
            'Curriculum and standards: what you must teach',
            'Emergency action plan: what to do in a crisis',
            'Equipment inventory: what you have and where',
          ],
        },
      },
      { say: 'Your state sets PE standards, and SHAPE America publishes national ones. Ask your principal which your school follows, and check your state.' },
      { say: 'Student privacy is serious. In the U.S., a law called FERPA protects student education records. You share what you know only with people who need it.' },
      {
        check: {
          ask: 'The nurse tells you a student in your third-period class has asthma and keeps an inhaler. What do you do with that?',
          replies: [
            'Keep it private, know where the inhaler is, and follow the nurse’s plan',
            'Tell the whole class so they are careful',
            'Post it on the gym wall',
            'Forget it unless the child mentions it',
          ],
          right: 0,
          why: 'You need the information to keep the child safe, and the nurse’s plan tells you what to do. It is not for the class or the wall.',
        },
      },
      {
        say: 'Now the building. In your first days, walk the gym and the route to the main office. This is the list you carry in your head.',
        board: {
          title: 'Week-one walk-through',
          lines: [
            'Exits and the posted fire route',
            'First aid kit: what is in it, who restocks it',
            'The nearest AED (a heart-rescue device)',
            'A phone or radio, and the nurse’s number',
            'Where the equipment is stored and who has keys',
          ],
        },
      },
      { say: 'Many schools also expect PE teachers to hold first aid and CPR certification. Ask what yours expects, and sign up early if you are not certified.' },
      {
        lab: {
          title: 'Walk the building',
          at: 1,
          intro: 'Come to the gym floor. I will walk you through the safety tour a new teacher gets. Tell me what you would do at each stop.',
          steps: [
            {
              do: 'Find the exits',
              see: 'The gym has two doors. A posted map by the hallway door shows the fire route. The other door leads outside, but it is not on the map.',
            },
            {
              do: 'Decide the route',
              ask: 'A fire alarm sounds with a full class. Which way do you lead them?',
              replies: ['The posted route, and practice it in the first week', 'Whichever door is closest', 'Wait for someone to tell you'],
              right: 0,
              why: 'The posted route is the plan the whole school practices. Using a different door can cross another class or block the firefighters.',
            },
            {
              do: 'Open the first aid cabinet',
              see: 'It holds bandages and an ice pack, but the glove box is empty and a bottle of antiseptic has expired.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right move?',
              replies: ['Tell the nurse or the office today and ask for a restock', 'Use it as it is', 'Bring your own supplies from home'],
              right: 0,
              why: 'The kit belongs to the school, and the nurse knows what it must hold. Report the gap now, before the day it matters.',
            },
            {
              do: 'Ask the secretary about the AED',
              see: 'She says it hangs in the hallway by the main office, about two minutes’ walk at a fast pace from the gym.',
            },
            {
              do: 'Decide what to do',
              ask: 'What do you do with that fact?',
              replies: ['Write it on a card by the phone and tell your helper', 'Remember it for later', 'Assume a student will know'],
              right: 0,
              why: 'In an emergency, nobody remembers well. A written card by the phone, and a helper who knows it, saves the minutes that count.',
            },
          ],
          record: 'In your own words: what are the three safety facts you will find out on your first day?',
          after: 'Exits, kit and AED, on a card by the phone. That is a good first day.',
        },
      },
      { say: 'You teach every grade, so you meet every child. Learn names fast: name tags or an assigned floor spot help in the first weeks.' },
      { say: 'Now the schedule. In many elementary schools, PE is one of several “specials,” and classes come to you in a rotation, one after another.' },
      {
        solve: {
          title: 'The day’s schedule',
          prompt: 'Six classes come to the gym in a row. Each class is 30 minutes, with a 5-minute change between classes. How many minutes after your first class starts does the sixth class end?',
          answer: 205,
          unit: 'minutes',
          hints: [
            'Six classes of 30 minutes each: 6 × 30.',
            'There are 5 changes between six classes, 5 minutes each.',
            '180 + 25.',
          ],
          solution: '6 × 30 = 180 minutes of class. Six classes have 5 changes between them, 5 × 5 = 25 minutes. 180 + 25 = 205 minutes, which is a little over three hours with no break unless you plan one.',
          after: 'That is why routines and a water bottle matter. A day like that is physical for you too.',
        },
      },
      {
        say: 'Write to your principal by the end of the first week. Keep it short, and give them what they need to answer you quickly.',
        board: {
          title: 'A first email to the principal',
          lines: [
            'Greeting, and who you are in one line',
            'What you have done: safety walk, schedule check',
            'What you need: keys, rosters, inventory, nurse’s list',
            'One question you want answered',
            'Thanks, and your name',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the email?',
          replies: [
            'Hey, so I need a bunch of stuff.',
            'Hello, Ms. Rivera. I finished my safety walk and have three schedule questions.',
            'I hope you are having a nice day.',
            'Can you tell me everything about the school?',
          ],
          right: 1,
          why: 'It is polite, tells her what you did, and says exactly what you want. A request that is clear is answered fast.',
        },
      },
      { say: 'Also meet the custodian, the nurse and the front office. Those three people can fix more of your problems than anyone else in the building.' },
      {
        note: {
          prompt: 'List the five things you will find out on your first day at a school gym.',
          example: 'Exits, first aid kit, AED, nurse’s number, and who has keys to the equipment room.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A first email to the principal',
          kind: 'write',
          prompt: 'Write your first email to the principal. Say what you did, ask for what you need, and ask one question. Include safety and schedule. Use 60 to 140 words.',
          starter: 'hey, i start monday, can u send me the stuff i need',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Mentions safety', uses: '\\bsafety\\b', flags: 'i' },
            { name: 'Mentions the schedule', uses: '\\bschedule\\b', flags: 'i' },
            { name: 'Asks a question', count: '\\?', min: 1 },
            { name: 'Thanks the reader', uses: '\\b(thank|thanks)\\b', flags: 'i' },
            { name: 'No slang (u, ur, hey, lol)', lacks: '\\b(u|ur|hey|lol)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a greeting and one line about what you have done, such as a safety walk of the gym.',
            'List what you need: the roster, the schedule, the inventory and the nurse’s list.',
            'Ask one question, then thank her and sign your name.',
          ],
          solution: 'Hello Ms. Rivera, I am the new PE teacher. This week I walked the gym for safety: exits, the first aid kit and the AED. The kit needs gloves, and I will tell the nurse. Could you send me the class rosters, the master schedule and the equipment inventory? Also, which standards does our school follow? Thank you for your help. Sincerely, Sam Lee',
          review: 'Look for a polite, specific email: what was done, what is needed, and one question, in plain, professional language with safety and the schedule mentioned. Flag slang or a vague request.',
          after: 'Short, clear and polite. A principal will remember an email like that.',
        },
      },
      { say: 'Next lesson is the one every teacher dreads and every teacher must be ready for: a child gets hurt.' },
    ],
    recap: [
      'Week one is mostly learning: rosters, the schedule, standards, the emergency plan and the inventory.',
      'Find the exits, the first aid kit and the AED, and write them on a card by the phone.',
      'Student information is private: share only with people who need it to keep the child safe.',
      'Write the principal a short, clear email that says what you did, what you need and one question.',
    ],
    words: [
      { term: 'roster', means: 'the list of students in a class' },
      { term: 'master schedule', means: 'the school’s timetable of which class goes where, and when' },
      { term: 'emergency action plan', means: 'the written steps a school follows in an emergency' },
      { term: 'AED', means: 'automated external defibrillator, a device that shocks a heart back to a normal rhythm in cardiac arrest' },
      { term: 'FERPA', means: 'a U.S. law that protects the privacy of student education records' },
    ],
    homework: {
      deed: 'Write a safety card for a gym or rec center you can visit',
      how: 'Visit your campus gym, a community rec center or a local pool. 1) Find the exits and read the posted map. 2) Ask at the front desk where the first aid kit and the AED are, and how to call for help. 3) Write a one-page card: exits, kit, AED, phone, who to ask. 4) Keep it. Do not move or open anything without permission.',
      link: 'https://www.shapeamerica.org/',
    },
  },
  {
    id: 'pe201-10',
    title: 'When a child is hurt: respond, report, follow up',
    minutes: 13,
    goals: [
      'Take the right first steps when a child is hurt in class',
      'Tell facts from guesses in an incident report',
      'Write a short, factual report that others can rely on',
    ],
    steps: [
      {
        say: 'Almost every PE teacher has this day. A child falls, or two children collide, and everyone looks at you. Practice makes you calm.',
        board: {
          title: 'Lesson 10: When a Child Is Hurt',
          lines: [
            'RESPOND: stop, protect, call for help',
            'Do not diagnose',
            'REPORT: facts, not guesses',
            'FOLLOW UP: fix the cause',
          ],
        },
      },
      { say: 'I am not a doctor and you are not either. Your job is to keep everyone safe, get help fast, stay with the child and write down what happened.' },
      {
        say: 'Here are the first minutes. Follow your school’s emergency action plan, because it is the one that your school has practiced.',
        board: {
          title: 'The first minutes',
          lines: [
            'STOP the class with your signal; sit them at a wall',
            'Go to the child. Look, and talk calmly',
            'Neck, head or back hurt? Do not move the child',
            'Send for the nurse, or call, as your plan says',
            'Serious signs: call 911, as your plan says',
          ],
        },
      },
      { say: 'Stay with the injured child. If you must leave to call, send a student runner or another adult, and keep the rest of the class where you can see them.' },
      {
        check: {
          ask: 'A boy falls from the climbing wall mat and says his neck hurts. What is the best first move?',
          replies: [
            'Help him sit up and walk to the nurse',
            'Keep him still, stay with him, and call for the nurse or emergency help as your plan says',
            'Tell him to walk it off',
            'Ask the class to gather round',
          ],
          right: 1,
          why: 'A possible head, neck or back injury means do not move him. Keep him calm and still, and get trained help. The others could make an injury worse.',
        },
      },
      { say: 'After the child is in good hands, you write the report. The same day, while you remember. Facts only, in your own words, and sign and date it.' },
      {
        say: 'The hardest rule: facts, not guesses. A report may be read by parents, a principal and an insurance company. Say only what you saw.',
        board: {
          title: 'Facts, not guesses',
          lines: [
            'FACT: Mia fell on her left wrist at 10:20, in tag.',
            'FACT: She cried and held the wrist. I sent for the nurse.',
            'GUESS: Mia was running wildly. It was her fault.',
            'GUESS: It is probably broken.',
          ],
        },
      },
      {
        lab: {
          title: 'Fill in the report',
          at: 0,
          intro: 'Come to the demonstration table. A first grader has hurt her wrist, and here is the report form. Let’s fill it in with facts.',
          steps: [
            {
              do: 'Read the first note',
              see: 'You write: “Ava was clumsy and tripped over her own feet while chasing a friend.”',
            },
            {
              do: 'Judge it',
              ask: 'What is wrong with this sentence?',
              replies: ['“Clumsy” is a judgment, not something you saw', 'It is too short', 'It names the child'],
              right: 0,
              why: 'Clumsy is a label. “Ava fell while running in a tag game” says the same thing without blaming her.',
            },
            {
              do: 'Read the second note',
              see: 'You write: “Her wrist is definitely broken. The nurse should have been faster.”',
            },
            {
              do: 'Judge it',
              ask: 'Which part belongs in a report?',
              replies: ['Neither: you saw swelling and she held it, so write that', 'Both are fine', 'Only the part about the nurse'],
              right: 0,
              why: 'You cannot know it is broken, and a complaint about a colleague is not a fact about the injury. Write what you saw and did.',
            },
            {
              do: 'Read the third note',
              see: 'You write: “10:20, gym floor. Ava fell on her right wrist during tag. She cried. I stopped class and sent a student for the nurse, who came at 10:24.”',
            },
            {
              do: 'Judge it',
              ask: 'What do you add last?',
              replies: ['Who else saw it, and who was told', 'What you think the cause was', 'How you feel about it'],
              right: 0,
              why: 'Witnesses and who was told complete the record. The cause and your feelings are not facts, and they do not belong in it.',
            },
          ],
          record: 'In your own words: what is the difference between a fact and a guess in a report?',
          after: 'Facts: who, when, where, what happened and what you did. That is the whole report.',
        },
      },
      {
        say: 'Here is the shape of every incident report. Your school has its own form, but these questions are always on it.',
        board: {
          title: 'What goes in a report',
          lines: [
            'WHO was hurt, and who saw it',
            'WHEN and WHERE, with the time',
            'WHAT happened, in plain, factual words',
            'WHAT you did, and who you told, and when',
          ],
        },
      },
      { say: 'Parents are usually called by the nurse or the office, by school policy. Be honest and kind. Do not guess about the injury or blame anyone.' },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: [
            'The collision was Jordan’s fault for running wild.',
            'It looked like a bad break.',
            'Two children collided at 1:15 by the north wall. I walked one to the nurse.',
            'This would not have happened with a better gym.',
          ],
          right: 2,
          why: 'It states what, when and where, and what you did, with no judgment. The other three are opinions or guesses.',
        },
      },
      { say: 'Follow up. Next day, check in with the child. Find the cause (a wet floor, a crowded game) and fix it. Tell your principal if it is bigger.' },
      { say: 'Get trained. The American Red Cross and the American Heart Association teach first aid, CPR and AED courses. That is the real preparation.' },
      { say: 'Look after yourself too. After a hard incident, talk it through with a colleague or your principal. You do not have to carry it alone.' },
      {
        explain: {
          ask: 'In your own words: what do you do in the first minutes when a child is hurt, and what does the report say?',
          look: ['stop', 'nurse', 'facts', 'stay', 'report'],
          model: 'I stop the class, keep them safe, and stay with the child without moving them if the head, neck or back may be hurt. I send for the nurse. Afterward I write a report of facts: who, when, where, what happened, what I did and who I told.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the report',
          kind: 'write',
          prompt: 'A boy fell on his left wrist in a tag game at 10:20. Write the “what happened” part of the report, with facts only and what you did. Use 40 to 110 words.',
          starter: 'Jake was being reckless and fell and probably broke his arm. It was his own fault.',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Gives a time', uses: '\\b\\d{1,2}:\\d{2}\\b' },
            { name: 'Says what happened (fell, collided, tripped)', uses: '\\b(fell|collided|tripped|landed)\\b', flags: 'i' },
            { name: 'Says the nurse was sent for or called', uses: '\\bnurse\\b', flags: 'i' },
            { name: 'No judgments or guesses', lacks: '\\b(reckless|fault|probably|careless|clumsy|wild|wildly|broke|broken)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time and place: 10:20, the gym floor.',
            'Say what you saw: he fell on his left wrist in tag. Say what he did: held it and cried.',
            'Say what you did: stopped class, stayed with him and sent a student for the nurse.',
          ],
          solution: 'At 10:20 on the gym floor, Jake fell on his left wrist while playing tag. He held the wrist and cried. I stopped the class and sat the other students at the wall. I stayed with Jake and sent a student to get the nurse, who arrived at 10:24. The nurse took Jake to her office. Two students, Mia and Leo, saw the fall.',
          review: 'The report should give a time and place, say what happened and what the teacher did in neutral language, and name the nurse and witnesses. Flag blame, guesses about the injury and opinions.',
          after: 'Facts, in order, and no blame. That is a report you can stand behind.',
        },
      },
      { say: 'Next lesson is a happier one: running an event for the whole school.' },
    ],
    recap: [
      'Stop the class, keep the others safe, stay with the child and get help as your school’s plan says.',
      'Do not move a child with a possible head, neck or back injury, and do not diagnose.',
      'A report states facts: who, when, where, what happened, what you did and who you told.',
      'Afterward, find and fix the cause, and train in first aid, CPR and AED use.',
    ],
    words: [
      { term: 'incident report', means: 'a written record of an accident or injury, made the same day' },
      { term: 'fact', means: 'something you saw or did, stated without judgment' },
      { term: 'witness', means: 'a person who saw what happened' },
      { term: 'follow-up', means: 'checking on the child and fixing the cause afterward' },
    ],
    homework: {
      deed: 'Write a facts-only report of a small event from your week',
      how: 'Choose a small real event, such as a spilled drink, a missed bus or a fall in a game. 1) Write a short report of 5 to 8 lines: who, when, where, what happened, what you did. 2) Give it to a friend and ask them to underline any guess or opinion. 3) Rewrite those lines as facts. Optional: look up a first aid and CPR course near you.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
  {
    id: 'pe201-11',
    title: 'Running a field day for 240 children',
    minutes: 13,
    goals: [
      'Plan a station rotation that keeps every child active',
      'Work out the schedule and roles for a school event',
      'Write a parent letter that covers health, weather and what to bring',
    ],
    steps: [
      {
        say: 'Your principal stops by with a request: “Can you run a field day for 240 students, one morning, next month?” You say yes. Here is how you do it.',
        board: {
          title: 'Lesson 11: A Field Day',
          lines: [
            'Stations, not races',
            'A rotation schedule',
            'Helpers and station cards',
            'Heat, water and rain plan',
            'A letter home',
          ],
        },
      },
      { say: 'A field day can be chaos. It can also be the day children remember all year. The difference is planning, and you can plan it on one page.' },
      {
        say: 'Start with design rules. They are the same ones you used for games, scaled up to the whole school.',
        board: {
          title: 'Field day design rules',
          lines: [
            'Every child active at every station',
            'No elimination, no “last place”',
            'Cooperative and personal-best challenges',
            'Stations that work for every ability',
          ],
        },
      },
      { say: 'The plan: eight stations, and eight groups of thirty. The groups move from station to station on one signal. That is called a rotation.' },
      {
        solve: {
          title: 'How long does it take?',
          prompt: 'There are 8 stations. Each group spends 15 minutes at a station, and there are 7 moves between stations, each taking 2 minutes. How many minutes does the whole rotation take?',
          answer: 134,
          unit: 'minutes',
          hints: [
            'Time at stations: 8 × 15.',
            '8 × 15 = 120. Moves: 7 × 2 = 14.',
            '120 + 14.',
          ],
          solution: '8 stations × 15 minutes = 120 minutes. 7 moves × 2 minutes = 14 minutes. 120 + 14 = 134 minutes, a bit over two hours. A 9:00 start finishes around 11:15, so plan water and a short break in the middle.',
          after: 'Do this arithmetic before you promise a time. It is easy to forget the moves.',
        },
      },
      { say: 'Now the people. You cannot run eight stations alone, so recruit teachers, parents and older students. Give each station a leader and a helper.' },
      {
        say: 'Hand every station a one-page card, so a volunteer with no PE background can run it. Print it, laminate it and tie it to the cone.',
        board: {
          title: 'The station card',
          lines: [
            'Name and goal: “Keep the parachute up for 30 seconds”',
            'How to play, in three steps',
            'Safety: boundaries, spacing, what to stop',
            'Easier and harder versions',
            'Signal: when to stop and rotate',
          ],
        },
      },
      {
        check: {
          ask: 'Which station idea best fits the design rules?',
          replies: [
            'A race where the top three finishers win a medal',
            'A tug of war where the losing team is out',
            'A parachute challenge: the whole group keeps the ball bouncing for as long as it can',
            'A relay with lines of fifteen',
          ],
          right: 2,
          why: 'Everyone is moving, nobody is out, and the group works toward its own goal. Medals, elimination and long lines leave children waiting or left out.',
        },
      },
      {
        say: 'Health comes next. A morning outdoors can be hot. Plan water, shade and a check on each child, and tell families what to bring.',
        board: {
          title: 'Health and weather',
          lines: [
            'Water at every station, and shade breaks',
            'Sunscreen and hats from home',
            'Check medical needs with the nurse beforehand',
            'A first aid point and a phone or radio',
            'A rain plan: an indoor version or a new date',
          ],
        },
      },
      { say: 'If a child looks pale or dizzy, or has a headache in the heat, bring her to shade, give water and send for the nurse. Do not diagnose.' },
      {
        lab: {
          title: 'Check the station plan',
          at: 1,
          intro: 'Come to the gym floor. Noor has laid out the station list for the field day. Help her catch the problems before the day.',
          steps: [
            {
              do: 'Read station three',
              see: 'It is a sack race relay in lines of fifteen. Each child races once and then waits ten minutes.',
            },
            {
              do: 'Decide what to do',
              ask: 'What fix keeps the idea but fits the rules?',
              replies: ['Make a course for pairs, so everyone hops at once', 'Add more sacks to the lines', 'Remove the station'],
              right: 0,
              why: 'Small groups all moving at once solve the waiting. It is still a sack race, and nobody is left standing in a line.',
            },
            {
              do: 'Read station six',
              see: 'It is a tug of war. The losing team leaves the field and the winners play again.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the problem?',
              replies: ['It eliminates children and many wait', 'Rope is too heavy', 'It needs more helpers'],
              right: 0,
              why: 'Elimination breaks the “no one is out” rule. Make it a cooperative challenge, such as pulling a weighted cone across a line together.',
            },
            {
              do: 'Read the water plan',
              see: 'One water cooler stands at the school entrance, a five-minute walk from the stations.',
            },
            {
              do: 'Decide what to do',
              ask: 'What change helps most?',
              replies: ['Put water at every station or a cooler at each cluster of stations', 'Tell children to bring their own', 'Skip water breaks'],
              right: 0,
              why: 'Water must be close, or children will not drink. Plan it into the layout, as you would plan the equipment.',
            },
          ],
          record: 'In your own words: what are the three things that must be on every station card?',
          after: 'Three fixes before the day. That is what a plan is for.',
        },
      },
      {
        say: 'Last, the letter home. Families need the date, what to wear and bring, how to share a health need and how to help. Keep it to one page.',
        board: {
          title: 'The letter home',
          lines: [
            'Date, time, and the rain plan',
            'What to wear and bring: sneakers, hat, water bottle',
            'Tell us about allergies or health needs',
            'How parents can volunteer',
            'Plain words, one page, a friendly tone',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the letter to families?',
          replies: [
            'Winners will receive a trophy.',
            'Please send a note with any allergies or health needs we should know about.',
            'Children who are slow may sit out.',
            'Bring any shoes you like, even sandals.',
          ],
          right: 1,
          why: 'It asks for the health information a safe event needs. A trophy and sitting out go against the plan, and sandals are a safety risk.',
        },
      },
      { say: 'Add a quiet corner or a rest option too. Some children are overwhelmed by noise and crowds, and a calm spot keeps them part of the day.' },
      { say: 'Afterward, ask the helpers and a few children what worked. Write three lines about what to change. Next year’s plan starts with this year’s notes.' },
      {
        note: {
          prompt: 'Write the three rules you would put on every field day station card.',
          example: 'Everyone moves. Stop at the whistle. Be kind and cheer for each other.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The letter home',
          kind: 'write',
          prompt: 'Write the letter to families for the field day. Give the day and time, what to wear and bring, and ask about health needs. Use 60 to 130 words.',
          starter: 'Dear parents, there is a field day soon. The fastest children will win prizes.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'Gives a day or time', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|a\\.m\\.|p\\.m\\.|AM|PM|\\d{1,2}:\\d{2})\\b' },
            { name: 'Says what to bring (water, hat, sneakers)', uses: '\\b(water|hat|sneakers|sunscreen)\\b', flags: 'i' },
            { name: 'Asks about allergies or health needs', uses: '\\b(allerg\\w+|medical|health)\\b', flags: 'i' },
            { name: 'No winners or prizes for the fastest', lacks: '\\b(winner|winners|prize|prizes|fastest)\\b', flags: 'i' },
          ],
          hints: [
            'Say the day and time in the first lines, and what the event is.',
            'List what to wear and bring: sneakers, a hat, sunscreen and a water bottle.',
            'Ask families to tell you about any allergies or health needs, and invite volunteers.',
          ],
          solution: 'Dear families, our field day is on Friday morning, from 9:00 to 11:15 a.m. Children will rotate through eight stations of games and challenges, and everyone takes part. Please send your child in sneakers and a hat, with sunscreen on and a water bottle. If your child has an allergy or any health need we should know about, please tell the nurse. If it rains, we will hold the stations in the gym. We would love your help. Thank you!',
          review: 'The letter should give the day, time and rain plan, what to wear and bring, ask for health information and invite helpers, in friendly plain words. Flag a focus on winners or prizes for the fastest.',
          after: 'Clear, friendly and complete. Parents will thank you for it.',
        },
      },
      { say: 'Next, a quieter job that matters just as much: asking for the equipment that makes your lessons work.' },
    ],
    recap: [
      'Design a field day with stations, so every child is active and nobody is out or waiting.',
      'Work out the rotation time: time at stations plus the moves between them.',
      'Give every station a leader, a helper and a one-page card with a goal, steps, safety and a signal.',
      'Plan water, shade, health needs and a rain plan, and tell families in one friendly page.',
    ],
    words: [
      { term: 'station', means: 'one place with its own activity that a group visits' },
      { term: 'rotation', means: 'groups moving from station to station on a signal, so each visits every one' },
      { term: 'station card', means: 'a one-page guide that lets a volunteer run a station' },
      { term: 'rain plan', means: 'what the event does if the weather is bad' },
    ],
    homework: {
      deed: 'Plan a small field day for ten people, with a schedule and a letter',
      how: 'Plan a 60-minute field day for friends, family or neighbors. 1) Pick 4 stations and write a one-card plan for each: goal, three steps, safety, easier and harder. 2) Work out a rotation in a spreadsheet or on paper, with 2 minutes to move. 3) Write a short invitation that says the time, what to bring and asks about health needs. 4) Keep all three pages.',
    },
  },
  {
    id: 'pe201-12',
    title: 'Ask for what you need: an equipment request',
    minutes: 12,
    goals: [
      'Build an equipment list with quantities, prices and totals',
      'Read a vendor quote correctly, including packs and shipping',
      'Write a short request that ties each item to students and safety',
    ],
    steps: [
      {
        say: 'Your principal says there is $600 for PE equipment this year, and 168 students will use it. You need to turn that into a list that wins support.',
        board: {
          title: 'Lesson 12: The Equipment Request',
          lines: [
            'List: item, quantity, price, total',
            'Read quotes carefully',
            'Rank by safety and students served',
            'Give reasons, not wishes',
          ],
        },
      },
      { say: 'Equipment is not a luxury in PE. With one ball for twenty-eight children, twenty-seven are standing. The request is part of teaching.' },
      {
        say: 'Build the list in a spreadsheet, such as Excel or Google Sheets. One row per item. The computer does the arithmetic and you check it.',
        board: {
          title: 'The equipment sheet',
          lines: [
            'Item | Quantity | Price each | Total',
            'Foam balls | 14 | $6.00 | =B2*C2',
            'Beanbags | 28 | $2.50 | =B3*C3',
            'Last row: =SUM(D2:D3) for the grand total',
          ],
        },
      },
      { say: 'Base each quantity on your lesson plans. If you plan one ball per pair for a class of twenty-eight, you need fourteen. Say how you got the number.' },
      {
        solve: {
          title: 'The total and what is left',
          prompt: 'The list is 14 foam balls at $6 each, 28 beanbags at $2.50 each and 3 sets of cones at $20 per set. The budget is $600. How much of the budget is left?',
          answer: 386,
          unit: 'dollars',
          hints: [
            'Foam balls: 14 × 6.',
            '14 × 6 = 84. Beanbags: 28 × 2.5 = 70. Cones: 3 × 20 = 60.',
            'Total = 84 + 70 + 60 = 214. Subtract from 600.',
          ],
          solution: '14 × $6 = $84. 28 × $2.50 = $70. 3 × $20 = $60. The total is $214. $600 − $214 = $386 left for the next items on the list.',
          after: 'Now you can show your principal exactly where the money goes.',
        },
      },
      { say: 'Prices come from vendor catalogs or websites. Ask the school office which vendors the district approves, and ask for a written quote.' },
      { say: 'Keep the vendor’s own quote and attach it. A request with real paper behind it is easy to approve, and nobody has to take your word for the price.' },
      {
        lab: {
          title: 'Read the quote',
          at: 0,
          intro: 'Come to the demonstration table. A vendor sent Noor a quote. Let’s read it line by line, because a small slip costs real money.',
          steps: [
            {
              do: 'Read the quote line',
              see: 'It says: “Foam balls, 8.5 inch, pack of 12, $72.” Noor assumed that $72 was the price of one ball.',
            },
            {
              do: 'Work it out',
              ask: 'What is the price of one ball?',
              replies: ['$6', '$72', '$0.50'],
              right: 0,
              why: '$72 for a pack of 12 is $72 ÷ 12 = $6 each. Always check whether a price is per item or per pack.',
            },
            {
              do: 'Check the quantity',
              see: 'Noor needs 14 balls. Packs come in 12.',
            },
            {
              do: 'Work it out',
              ask: 'How many packs should she order?',
              replies: ['1 pack', '2 packs', '3 packs'],
              right: 1,
              why: 'One pack gives only 12, which is short. Two packs give 24, ten more than needed, but you cannot buy part of a pack.',
            },
            {
              do: 'Read the bottom line',
              see: 'Shipping of $15 is listed below the items and is not included in the item prices.',
            },
            {
              do: 'Work it out',
              ask: 'What is the cost for two packs with shipping?',
              replies: ['$144', '$159', '$87'],
              right: 1,
              why: '2 × $72 = $144. Add $15 shipping: $159. Always add shipping and tax before you ask for money.',
            },
          ],
          record: 'In your own words: what three things do you check on every quote?',
          after: 'Per pack, packs needed and shipping. Those three catch most mistakes.',
        },
      },
      {
        say: 'Now make the case. A good request answers four questions, and none of them is “I want it.” It answers what, for whom, why and how much.',
        board: {
          title: 'Make the case',
          lines: [
            'THE NEED: 28 children, 6 balls',
            'THE GOAL: practice at once, every child',
            'SAFETY / INCLUSION: soft balls for beginners',
            'THE COST: one total, and per student',
          ],
        },
      },
      { say: 'If the list is over budget, rank it: safety first, then what serves the most students, then extras. Offer a good version and a better one.' },
      {
        check: {
          ask: 'Your list is over budget. Which item do you drop first?',
          replies: [
            'The replacement for a cracked helmet',
            'The balls that every class uses',
            'A small set of fancy cones used by one class',
            'The first aid supplies',
          ],
          right: 2,
          why: 'Safety and wide use come first. Extras for one class go last. Rank with a reason you can say out loud.',
        },
      },
      { say: 'Timing matters. Orders can take weeks to arrive, so ask early, before the unit that needs the equipment.' },
      {
        say: 'There are other sources: a PTA fund, a district grant or a local business partner. Sites like DonorsChoose let teachers post a request.',
        board: {
          title: 'Other ways to fund it',
          lines: [
            'PTA or parent group fund',
            'District or state grants',
            'Local business sponsors',
            'DonorsChoose: public school teachers post requests',
            'Always follow your district’s rules for donations',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per student',
          prompt: 'The $214 list is shared by 168 students. What is the cost per student, rounded to the nearest cent?',
          answer: 1.27,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Divide the total cost by the number of students.',
            '214 ÷ 168.',
            'About 1.27.',
          ],
          solution: '$214 ÷ 168 = $1.2738… which rounds to $1.27 per student. A cost of about $1.27 a student for equipment that lasts for years is a strong thing to say to a principal.',
          after: 'A small cost per student is the number people remember.',
        },
      },
      { say: 'When you get the equipment, label it, count it at the start and end of the year, and thank the people who paid for it. They will remember.' },
      {
        check: {
          ask: 'Which sentence makes the best argument in the request?',
          replies: [
            'We really need new balls.',
            '14 foam balls so every pair practices; the $214 list is $1.27 a student.',
            'The old balls are boring.',
            'Other schools have better equipment.',
          ],
          right: 1,
          why: 'It gives the numbers, the goal and the cost per student. “We need” and “other schools” give the reader nothing to decide on.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you build an equipment request that a principal will approve?',
          look: ['list', 'quantity', 'price', 'quote', 'students'],
          model: 'I list each item with the quantity, the price from a written quote and the total, in a spreadsheet. I explain how many students it serves and why it is safe and fair, rank the items, and give the total and the cost per student.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The request memo',
          kind: 'write',
          prompt: 'Write a short request to your principal for 14 foam balls and 28 beanbags. Say who needs them, why, and the cost. Use 70 to 150 words.',
          starter: 'I want new equipment because the old stuff is bad. Please buy it.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Mentions students', uses: '\\bstudents?\\b', flags: 'i' },
            { name: 'Gives a dollar amount', uses: '\\$\\s?\\d' },
            { name: 'Ties it to practice or safety', uses: '\\b(practice|safe|safety)\\b', flags: 'i' },
            { name: 'Is not a wish (no “I want”)', lacks: '\\bI want\\b', flags: 'i' },
          ],
          hints: [
            'Start with the need: how many students and how many balls you have now.',
            'Say what the equipment lets students do, such as practice at once, and why it is safe.',
            'End with the total cost and the cost per student.',
          ],
          solution: 'Dear Ms. Rivera, I am requesting 14 foam balls and 28 beanbags for physical education. Our classes of 28 students share 6 balls, so most children wait. With 14 soft foam balls, every pair practices at once, and the foam is safe for beginners. The beanbags let younger students practice catching without fear. The total is $154, which is about $0.92 per student for 168 students. Thank you for considering it.',
          review: 'The memo should state the need with numbers, tie the items to practice and safety, and give a dollar total, in a respectful tone. Flag requests that are only wishes or complaints.',
          after: 'Numbers, reasons and a clear ask. That is a request people can say yes to.',
        },
      },
      { say: 'Unit three is done. You have run the job: week one, an emergency, an event and a budget. Now, unit four: a project of your own.' },
    ],
    recap: [
      'Build the list in a spreadsheet: item, quantity, price each, total, and a sum at the bottom.',
      'Read every quote for price per pack, packs needed and shipping, and base quantities on your plans.',
      'Make the case with the need, the goal, safety and the cost per student, never “I want.”',
      'Rank the list, look for other funding, and label and count what you get.',
    ],
    words: [
      { term: 'quote', means: 'a written price from a vendor for specific items' },
      { term: 'vendor', means: 'a company that sells supplies to the school' },
      { term: 'cost per student', means: 'the total cost divided by the number of students who use it' },
      { term: 'inventory', means: 'a list of what equipment you have and where it is kept' },
    ],
    homework: {
      deed: 'Build an equipment list in a spreadsheet and write a request',
      how: 'Pick a small group, such as a youth team, a club or a family. 1) List 5 items they need, with quantity and a real price from a store website. 2) Put them in a spreadsheet with a total formula. 3) Write a 100-word request that says who needs it, why and the cost per person. 4) Keep the sheet and the request.',
      link: 'https://www.donorschoose.org/',
    },
  },
  {
    id: 'pe201-13',
    title: 'Plan your four-session mini unit',
    minutes: 13,
    goals: [
      'Choose one skill, a willing group and a safe place for the project',
      'Write an objective with a number and a baseline check',
      'Lay out four sessions that build on each other',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you plan, teach, check and show a real mini unit. Today you plan it, and the plan is its backbone.',
        board: {
          title: 'Lesson 13: Plan It',
          lines: [
            'One skill, a willing group, a safe place',
            'An objective with a number',
            'A baseline check, done first',
            'Four sessions, each building on the last',
          ],
        },
      },
      {
        say: 'Here is the whole project in one picture. Keep it, and bring it back each lesson.',
        board: {
          title: 'The project',
          lines: [
            'Teach ONE skill in FOUR short sessions (20–30 minutes)',
            'To 2–6 willing learners you know',
            'You make: four plans, two game cards, a log',
            'You show: before and after, and a reflection',
          ],
        },
      },
      { say: 'Choose the skill first. Pick one learners can improve in four sessions: an overhand throw, a catch, a kick, a one-foot balance or a landing.' },
      { say: 'Next, the learners. They must want to take part. Friends, family and neighbors all work, and adults can learn a throw as well as children can.' },
      { say: 'If a learner is under eighteen, a parent or guardian must agree and be present. Never teach a child you do not know. Safety comes first.' },
      {
        check: {
          ask: 'Who is a good choice for your learners?',
          replies: [
            'Two cousins and a friend, with a parent present and everyone willing',
            'Children at a park you do not know',
            'A younger sibling who says no',
            'Anyone who walks by',
          ],
          right: 0,
          why: 'People you know, who want to take part, with a parent present for minors. Strangers and children who say no are never part of it.',
        },
      },
      {
        say: 'Now set up a safe place. You already know the checklist. Use the walk-the-floor list from Lesson 8, and add one rule: anyone can stop at any time.',
        board: {
          title: 'A safe setup',
          lines: [
            'Walk the space: ground, edges, objects, lighting',
            'Soft equipment: foam, beanbags, tennis balls',
            'First aid kit and a phone within reach',
            'A parent or adult present for minors',
            'Anyone may stop; nobody is pushed',
          ],
        },
      },
      { say: 'Then the objective. You know the formula from Lesson 4: who, does what, how well. Add the baseline: the check done before the first lesson.' },
      {
        lab: {
          title: 'Plan with Noor',
          at: 0,
          intro: 'Come to the demonstration table. Noor is planning her own mini unit on throwing. Let’s check her plan the way a coach would.',
          steps: [
            {
              do: 'Read her objective',
              see: 'It says: “Learners will get better at throwing.”',
            },
            {
              do: 'Fix it',
              ask: 'Which objective can she actually check?',
              replies: ['Throw 5 balls at a target from 15 feet and hit it 3 of 5', 'Learners will love throwing', 'Throw as far as possible'],
              right: 0,
              why: 'It names a skill, a distance and a number, so she can count it before and after. “Better” and “love” cannot be measured.',
            },
            {
              do: 'Read her session plan',
              see: 'Session 1 is a game with no teaching. Session 2 is a full game of baseball. Sessions 3 and 4 are blank.',
            },
            {
              do: 'Fix it',
              ask: 'What is the best change?',
              replies: ['Session 1: baseline and one cue; each later session builds on the one before', 'Skip the cue', 'Add a fifth session'],
              right: 0,
              why: 'Sessions are a staircase. Start with the baseline and a first cue, then add practice, a harder version and a final check.',
            },
            {
              do: 'Read her setup',
              see: 'She plans to use hard baseballs in a narrow yard next to a street, with no adult nearby.',
            },
            {
              do: 'Fix it',
              ask: 'What changes first?',
              replies: ['Soft balls, a safe open space away from the street, an adult present', 'Throw softer', 'Nothing; they will be careful'],
              right: 0,
              why: 'Safety is a setup choice. Soft equipment, a protected space and a present adult remove the hazards before anyone throws.',
            },
          ],
          record: 'In your own words: what makes a project plan safe and checkable?',
          after: 'Objective, staircase and setup, all three fixed. That is a plan you can trust.',
        },
      },
      {
        say: 'Here is a staircase for four sessions. Your skill and learners may need something different, but the shape works for most.',
        board: {
          title: 'Four sessions',
          lines: [
            'S1: baseline check, show the first cue, practice',
            'S2: more practice, a game that uses the skill',
            'S3: a harder version, partner checklists',
            'S4: the same check again, a game of their choice',
          ],
        },
      },
      {
        solve: {
          title: 'Total practice time',
          prompt: 'Each session has a 12-minute practice block and a 7-minute game. You teach four sessions. How many minutes of practice and game does each learner get in all?',
          answer: 76,
          unit: 'minutes',
          hints: [
            'Add one session’s practice and game: 12 + 7.',
            '12 + 7 = 19 minutes a session.',
            'Multiply by 4.',
          ],
          solution: '12 + 7 = 19 minutes of practice and game each session. 19 × 4 = 76 minutes in all. That is about an hour and a quarter, a real amount of practice for one skill.',
          after: 'Seventy-six minutes can change a skill. It is worth planning each one.',
        },
      },
      {
        check: {
          ask: 'Which baseline check best fits the objective “catch a tossed beanbag, 4 of 5 times”?',
          replies: [
            'Ask each learner how they feel about catching',
            'Toss 5 beanbags to each learner from 6 feet and count the catches',
            'Time how fast they run',
            'Watch someone else catch',
          ],
          right: 1,
          why: 'The check repeats exactly what the objective asks, with the same distance and count, so before and after can be compared.',
        },
      },
      { say: 'Keep the project small enough to finish. Four short sessions done well are worth more than ten you never run. You can always teach more later.' },
      { say: 'Put dates on the calendar now, one session every few days. A session that is not scheduled usually does not happen.' },
      { say: 'Tell your learners the plan in a friendly way: what you will do, that it is fun, that the first check is not a grade, and that they can stop any time.' },
      {
        explain: {
          ask: 'In your own words: what must be in your project plan before you teach the first session?',
          look: ['skill', 'learners', 'objective', 'baseline', 'safe'],
          model: 'I need one skill, a willing group with a parent present for minors, a safe place, an objective with a number, a baseline check to do first, and four sessions that build on each other.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The objective and the baseline',
          kind: 'write',
          prompt: 'Write your project’s objective and the baseline check that goes with it. Give a number and a distance or time. Use 40 to 100 words.',
          starter: 'Learners will get better at throwing.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Has an objective, labelled', uses: '\\bobjective\\b', flags: 'i' },
            { name: 'Has a baseline check, labelled', uses: '\\b(baseline|check)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\b\\d+\\b' },
            { name: 'No unseeable verbs (better, understand, appreciate)', lacks: '\\b(better|understand|appreciate)\\b', flags: 'i' },
          ],
          hints: [
            'Write “Objective:” and say what a learner will do, how many times and how far.',
            'Write “Baseline check:” and say how you will count the same thing in Session 1.',
            'Use numbers: 5 throws, 15 feet, 3 of 5.',
          ],
          solution: 'Objective: each learner will throw a soft ball at a wall target from 15 feet and hit it 3 of 5 times by Session 4. Baseline check: in Session 1, before any teaching, each learner throws 5 times from 15 feet and I record how many hit. I will repeat the same check in Session 4 and compare the two scores for each person.',
          review: 'The writing should have a labelled objective with a skill, distance and number, and a baseline check that repeats the same measure. Flag vague verbs such as “better.”',
          after: 'Now you have the target and the ruler. The rest is teaching.',
        },
      },
      { say: 'Next lesson you run the first sessions. Walk through your plan once, out loud, before then.' },
    ],
    recap: [
      'The project is one skill, four short sessions, a willing group, and a before-and-after check.',
      'Choose learners who want to take part, with a parent present for anyone under eighteen.',
      'Set up safely: soft equipment, a clear space, a first aid kit and a phone, and anyone may stop.',
      'Write an objective with a number, a baseline check that repeats it, and sessions that build like stairs.',
    ],
    words: [
      { term: 'mini unit', means: 'a short series of lessons that teaches one skill' },
      { term: 'baseline', means: 'the starting score, measured before any teaching' },
      { term: 'learner', means: 'a person you are teaching' },
      { term: 'sequence', means: 'lessons arranged so each builds on the one before' },
    ],
    homework: {
      deed: 'Write the one-page plan for your four-session mini unit',
      how: 'Do these in about 45 minutes. 1) Pick one skill and two to six willing learners, and ask any parent for permission. 2) Walk your space with the Lesson 8 list and write what you find. 3) Write your objective with a number and your baseline check. 4) Write a one-line plan for each of the four sessions. 5) Put it all on one page and keep it.',
    },
  },
  {
    id: 'pe201-14',
    title: 'Teach the first sessions and keep a log',
    minutes: 13,
    goals: [
      'Run a short session with a signal, one cue, practice and a game',
      'Record each learner’s baseline and what you saw',
      'Adjust on the spot when a session does not go as planned',
    ],
    steps: [
      {
        say: 'Today you teach. A session is the lesson plan you learned in unit one, run with real people. Do not wait for it to be perfect.',
        board: {
          title: 'Lesson 14: Run the Sessions',
          lines: [
            'Before: walk the floor, set out equipment',
            'Open: an instant activity',
            'Teach: show, cue, practice',
            'Game, then closure and a log',
          ],
        },
      },
      {
        say: 'Here is a thirty-minute session, minute by minute. If your session is twenty minutes, trim the practice and the game, never the check or the closure.',
        board: {
          title: 'A session, minute by minute',
          lines: [
            '0–3  Instant activity: move and freeze',
            '3–7  Show and cue the skill',
            '7–19 Practice, with partner checklists',
            '19–26 A game that uses the skill',
            '26–30 Closure: check, thanks, log',
          ],
        },
      },
      { say: 'Before they arrive, walk the floor, set out the equipment and put your plan on a clipboard or your phone. Have a timer going where you can see it.' },
      { say: 'Session 1 begins with the baseline. Say it is a game: “I want to see where we start. Nobody is graded.” Then write down each score.' },
      {
        check: {
          ask: 'Why tell learners the first check is not a grade?',
          replies: [
            'So they relax and show their real starting point',
            'So they do not try',
            'So you can skip the check',
            'So the parents are not told',
          ],
          right: 0,
          why: 'People who are worried about being judged freeze up, and the baseline is wrong. Relaxed learners show you where they truly start.',
        },
      },
      {
        say: 'Keep a log from the first minute. It takes ten minutes after each session, and it is the evidence that your project is real.',
        board: {
          title: 'The log sheet',
          lines: [
            'Date, place, who came',
            'Each learner: baseline score, like 2 of 5',
            'The cue you used, and how it went',
            'What went well; what to change next time',
          ],
        },
      },
      { say: 'In the practice block use ONE cue, the same words every time. Use partner checklists, walk the room, and teach to what you see on the checklists.' },
      {
        solve: {
          title: 'The group’s baseline',
          prompt: 'Five learners each threw 5 times in the baseline check. They hit 1, 2, 2, 3 and 2 times. What percent of all the throws hit the target?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Add the hits: 1 + 2 + 2 + 3 + 2.',
            'That is 10 hits out of 25 throws.',
            '10 ÷ 25 as a percent.',
          ],
          solution: '1 + 2 + 2 + 3 + 2 = 10 hits. 5 learners × 5 throws = 25 throws. 10 ÷ 25 = 0.40, or 40 percent. The group average is 2 hits out of 5, and that is your starting point.',
          after: 'Write it on the log. In Session 4 you will measure again and compare.',
        },
      },
      { say: 'Stand where you can see everyone, with your back to a wall or fence, never to the group. Scan the whole space every few seconds, as in Lesson 3.' },
      { say: 'Things will go wrong, and that is normal. Someone is bored, someone is frustrated, someone does not want to play. Have an answer ready for each.' },
      {
        lab: {
          title: 'Fix it on the fly',
          at: 1,
          intro: 'Come to the gym floor. Noor is teaching her first session, and three things are going wrong. Help her decide.',
          steps: [
            {
              do: 'Watch the first learner',
              see: 'He hits 5 of 5 on the baseline and starts tossing the ball up and catching it instead of practicing.',
            },
            {
              do: 'Choose a response',
              ask: 'What should Noor do?',
              replies: ['Give him a harder version, such as a smaller target or farther back', 'Tell him to stop', 'Send him home'],
              right: 0,
              why: 'He is bored because the task is too easy. A harder version is the differentiation you planned, and it keeps him learning.',
            },
            {
              do: 'Watch the second learner',
              see: 'She misses 4 of 5 and says, “I am bad at this.” Her shoulders drop.',
            },
            {
              do: 'Choose a response',
              ask: 'What is the best next move?',
              replies: ['An easier version, a closer target, and praise for one thing she did well', 'Ask her to keep trying the same way', 'Say it does not matter'],
              right: 0,
              why: 'Success builds confidence. Make the task easier, name something real that she did well, and let her try again.',
            },
            {
              do: 'Watch the third learner',
              see: 'A younger cousin says he does not want to throw today and sits at the edge.',
            },
            {
              do: 'Choose a response',
              ask: 'What should Noor do?',
              replies: ['Let him watch, or give him a job like scorer, and welcome him back', 'Insist he plays', 'End the session'],
              right: 0,
              why: 'Nobody is pushed. A job such as scorer keeps him part of the group, and he can join when he is ready.',
            },
          ],
          record: 'In your own words: how do you decide between an easier and a harder version?',
          after: 'Three problems, three calm answers. That is how a session stays on track.',
        },
      },
      {
        say: 'Keep a short plan B list in your pocket. Most surprises are one of these five.',
        board: {
          title: 'Plan B',
          lines: [
            'Too easy or too hard: change the task',
            'Chaos: use your signal and re-teach it',
            'Weather: an indoor or smaller version',
            'Someone hurt: stop, follow Lesson 10',
            'Fewer people come: run it with who is there',
          ],
        },
      },
      {
        check: {
          ask: 'A learner has hit 5 of 5 for several rounds and says it is boring. What is the best response?',
          replies: [
            'Say it is a good thing to repeat',
            'Move the target farther back or make it smaller, and let her choose',
            'Stop the session',
            'Ask her to wait until the others catch up',
          ],
          right: 1,
          why: 'A harder challenge she picks keeps her busy and learning. Waiting is the boredom you were trying to avoid.',
        },
      },
      { say: 'If you cannot run a session, tell the learners early and set a new date. Respect for people’s time is part of being a good teacher.' },
      { say: 'Keep it fun. If learners are laughing and moving, the plan is working, even when the numbers are small. Write the log while you remember.' },
      {
        note: {
          prompt: 'Write the one cue you will use in Session 1 and the exact words you will say.',
          example: 'Cue: “Side, step, throw.” I will say it before every practice round.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your opening words',
          kind: 'write',
          prompt: 'Write what you say to your learners to open Session 1: what you will do, that the first check is only a starting point, and your one cue. Use 40 to 100 words.',
          starter: 'Okay, we are going to test you on throwing and see who is any good.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Says nobody is graded', uses: '\\b(not graded|no grades|nobody is graded|no one is graded|just a starting point)\\b', flags: 'i' },
            { name: 'Names a cue or a skill step', uses: '\\b(cue|step|side|turn|eyes)\\b', flags: 'i' },
            { name: 'Sounds like a game (play, game, fun)', uses: '\\b(play|game|fun)\\b', flags: 'i' },
            { name: 'No testing or failing words', lacks: '\\b(fail|failure|test|any good)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you will do today in a friendly way: play a throwing game.',
            'Say the first check is just a starting point and nobody is graded.',
            'Give your one cue in a few words, such as “side, step, throw.”',
          ],
          solution: 'Today we are going to play a throwing game. First I want to see where we all start, so each of you will throw five times at the target. Nobody is graded; it is just a starting point, and we will do it again at the end. Then I will teach one cue, side, step, throw, and we will practice in pairs.',
          review: 'Look for a warm, game-like opening that names the first check as a starting point and nobody as graded, and gives one short cue. Flag words that sound like a test or a judgment.',
          after: 'Warm and clear. Learners will relax when they hear that.',
        },
      },
      { say: 'Teach Session 1, and Session 2 if you can. Fill in the log honestly. Next lesson we look at what it says.' },
    ],
    recap: [
      'A session has an opening, a short show-and-cue, practice, a game and a closing, with a timer running.',
      'Start Session 1 with the baseline, called a starting point and not a grade, and write each score down.',
      'Use one cue and partner checklists, and teach to what you see.',
      'Adjust on the spot with easier or harder versions, jobs and plan B, and write the log within ten minutes.',
    ],
    words: [
      { term: 'log', means: 'a written record of what happened in each session' },
      { term: 'instant activity', means: 'a short activity learners start the moment they arrive' },
      { term: 'plan B', means: 'what you do when something in the plan does not work' },
      { term: 'starting point', means: 'the score you begin from, which is not a grade' },
    ],
    homework: {
      deed: 'Teach Session 1 of your mini unit and fill in the log',
      how: 'About 40 minutes. 1) Walk the space and set out equipment. 2) Run Session 1: instant activity, baseline check (nobody graded), show and cue, practice with a partner checklist, a short game, closing. 3) Write each learner’s baseline score and the cue you used. 4) Write what went well and one thing to change. Keep the log.',
    },
  },
  {
    id: 'pe201-15',
    title: 'Check the results and improve the plan',
    minutes: 13,
    goals: [
      'Compare before and after scores and work out the change',
      'Ask learners for feedback and read it without arguing',
      'Change one thing in the plan and say why, honestly',
    ],
    steps: [
      {
        say: 'You have run sessions and kept a log. Now ask what it says. Checking your own work is what good teachers do, and it makes the project worth showing.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Compare before and after',
            'Ask the learners three questions',
            'Change ONE thing',
            'Say only what the evidence shows',
          ],
        },
      },
      { say: 'Start with the numbers. Here is an example from a group of five learners, before and after three sessions of practice.' },
      {
        say: 'Put the scores in two rows and find each average. This is the arithmetic you did with the baseline, done twice.',
        board: {
          title: 'Before and after',
          lines: [
            'Before: 1, 2, 2, 3, 2  →  average 2.0',
            'After: 3, 3, 4, 4, 3  →  average 3.4',
            'Change: 3.4 − 2.0 = 1.4 more hits out of 5',
          ],
        },
      },
      { say: 'A change of 1.4 hits sounds small. To compare it with other things, turn it into a percent of where the group started.' },
      {
        solve: {
          title: 'The percent change',
          prompt: 'The group’s average rose from 2.0 hits to 3.4 hits out of 5. By what percent did the average increase?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Find the change: 3.4 − 2.0.',
            'The change is 1.4. Divide it by where they started: 1.4 ÷ 2.',
            '1.4 ÷ 2 = 0.7. Write as a percent.',
          ],
          solution: '3.4 − 2.0 = 1.4. 1.4 ÷ 2.0 = 0.70, which is a 70 percent increase in the average. You divide by the starting number, not the ending one.',
          after: 'Seventy percent is a real number, but be careful what you say it means.',
        },
      },
      { say: 'Share the numbers with your learners too: “as a group, we went from 2 to 3.4.” People like seeing their own progress, and it builds pride.' },
      { say: 'Be honest about small numbers. Five people is one group, with nobody to compare against, and they may also have improved by practicing alone.' },
      {
        check: {
          ask: 'Which statement is honest about the result above?',
          replies: [
            'My teaching proved that this method works for everyone',
            'In my group of five, the average rose from 2.0 to 3.4 hits out of 5',
            'Every learner became an expert',
            'Cues are a waste of time',
          ],
          right: 1,
          why: 'It states what was measured, in your group, with the numbers. “Proved” and “everyone” claim far more than five people can show.',
        },
      },
      {
        say: 'Next, ask the learners. They know what it felt like. Ask three questions, then stop talking and write down their exact words.',
        board: {
          title: 'Ask the learners',
          lines: [
            'What was the most fun?',
            'What was hard or boring?',
            'What would you change?',
            'Write the exact words. Do not argue.',
          ],
        },
      },
      { say: 'Listen for patterns. If two learners say the same thing, it matters. If one says it, note it and keep going. Thank everyone, even for hard answers.' },
      {
        lab: {
          title: 'Read the results',
          at: 0,
          intro: 'Come to the demonstration table. Noor has her scores and her learners’ comments in front of her. Help her read them.',
          steps: [
            {
              do: 'Read the scores',
              see: 'Four learners went up by one or two hits. One learner, Leo, went from 3 to 2.',
            },
            {
              do: 'Choose a reading',
              ask: 'What does Noor do about Leo?',
              replies: ['Ask him how it felt, watch his throw, and adjust his cue', 'Ignore him', 'Say the method failed'],
              right: 0,
              why: 'One score is a clue, not a verdict. A conversation and another look at his throw will tell her more than the number alone.',
            },
            {
              do: 'Read the comments',
              see: 'Three of five learners say, “The practice part was too long and boring.”',
            },
            {
              do: 'Choose a change',
              ask: 'What is the best one change for the next session?',
              replies: ['Shorten practice into two rounds with a mini game between them', 'Add more practice', 'Remove the game'],
              right: 0,
              why: 'Three learners said the same thing, so it is a pattern. Splitting the practice and adding a short game addresses it directly.',
            },
            {
              do: 'Read her claim',
              see: 'Noor has written: “My unit works perfectly and fixed everyone’s throw.”',
            },
            {
              do: 'Choose the fix',
              ask: 'How should she rewrite it?',
              replies: ['“In my group, the average rose from 2.0 to 3.4, and one learner dropped.”', 'Leave it', 'Delete the numbers'],
              right: 0,
              why: 'It reports the numbers and the exception. Evidence you can stand behind is more impressive than a claim nobody can check.',
            },
          ],
          record: 'In your own words: why is “one clue, not a verdict” a good rule for a single score?',
          after: 'Read the data, read the people, and say only what you saw.',
        },
      },
      { say: 'Now change ONE thing. If you change five, you cannot tell which helped. Pick the pattern that matters most and fix that for the last sessions.' },
      { say: 'Also ask how confident each learner feels about the skill, from 1 to 5. Confidence is a result too, and it is often what keeps people playing.' },
      {
        check: {
          ask: 'Scores rose a little and three learners said the warm-up was too long. What is the best plan change?',
          replies: [
            'Rewrite the whole unit',
            'Change the warm-up, practice and game, and add a quiz',
            'Shorten the warm-up and note that you changed only that',
            'Make no change',
          ],
          right: 2,
          why: 'One change, tied to what learners said, is easy to check later. Changing everything hides what worked.',
        },
      },
      {
        say: 'Write a short revision note each time you change the plan. It is a few lines, and it is what a teacher’s notebook looks like.',
        board: {
          title: 'The revision note',
          lines: [
            'WHAT I SAW: scores, comments, a pattern',
            'WHAT I WILL CHANGE: one thing',
            'WHY: tied to the evidence',
            'HOW I WILL KNOW: the check I will repeat',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you check a project’s results and decide what to change?',
          look: ['before', 'after', 'average', 'feedback', 'one'],
          model: 'I compare before and after scores and find the averages and the percent change, ask learners for feedback, look for patterns, change one thing tied to the evidence, and say only what the numbers show.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your revision note',
          kind: 'write',
          prompt: 'Write a revision note for your project: what you saw, one thing you will change, why, and how you will know it worked. Use 50 to 120 words.',
          starter: 'Everything was fine and nothing needs to change. It was perfect.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'Uses a number from the scores', uses: '\\b\\d+(\\.\\d+)?\\b' },
            { name: 'Says what will change', uses: '\\b(change|shorten|add|switch|move)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|since)\\b', flags: 'i' },
            { name: 'Says how you will know', uses: '\\b(repeat|check|measure|compare)\\b', flags: 'i' },
            { name: 'No overclaims (perfect, proved)', lacks: '\\b(perfect|proved|prove|everyone)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what the scores and the comments showed, using a number.',
            'Say one change and why, using “because.”',
            'End with how you will check that the change worked.',
          ],
          solution: 'The average hits rose from 2.0 to 3.4 out of 5, but three of my five learners said the practice block was too long. I will shorten practice into two short rounds with a mini game in between, because that is what they asked for. I am changing only that. In Session 4 I will repeat the same check and compare the new average with 3.4, and I will ask the learners again how it felt.',
          review: 'The note should use real numbers, name exactly one change tied to the learners’ feedback with a reason, and say how the result will be checked. Flag overclaims and long lists of changes.',
          after: 'Evidence, one change and a check. That is how teachers get better.',
        },
      },
      { say: 'Teach Session 3 with your one change. Then collect the feedback and write the note. Next lesson we finish and show it.' },
    ],
    recap: [
      'Find the averages before and after, and the percent change: the change divided by the starting number.',
      'Ask learners what was fun, what was hard and what to change, and write their exact words.',
      'Change only one thing at a time, tied to a pattern, so you can tell what helped.',
      'State only what your small group showed, with the exceptions, and write a revision note.',
    ],
    words: [
      { term: 'average', means: 'the total of the scores divided by how many there are' },
      { term: 'percent change', means: 'the change divided by the starting number, written as a percent' },
      { term: 'pattern', means: 'the same thing showing up for several people or times' },
      { term: 'revision note', means: 'a short record of what you will change, why and how you will check it' },
    ],
    homework: {
      deed: 'Teach Session 3, collect feedback and write a revision note',
      how: 'About 45 minutes. 1) Work out the average before and after with what you have, and the percent change. 2) Ask each learner the three questions and write their exact words. 3) Choose ONE change and teach Session 3 with it. 4) Write the revision note: what you saw, what you changed, why, how you will know. Keep the page.',
    },
  },
  {
    id: 'pe201-16',
    title: 'Finish, show and say it: portfolio, résumé, interview',
    minutes: 14,
    goals: [
      'Run a final check and assemble a one-page project portfolio',
      'Write a résumé line with a verb, a number and a result',
      'Answer an interview question about the project in a minute',
    ],
    steps: [
      {
        say: 'This is the last lesson of the course. The final session comes first, then the page you keep, the line on your résumé and the answer you say aloud.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Final session and the same check',
            'The portfolio page',
            'The résumé line',
            'The interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'In the final session, repeat the baseline check exactly as before. Celebrate personal bests, not who is best. Then thank each learner, and any parent.' },
      {
        say: 'Now put the project on one page. Employers, teachers and program directors skim. Make it easy to see what you did and what happened.',
        board: {
          title: 'The portfolio page',
          lines: [
            'Title, skill, learners (a number, not names)',
            'The objective, and the safety setup',
            'Two game cards and one plan, attached',
            'Before and after table, with the averages',
            'A reflection of three to five sentences',
          ],
        },
      },
      { say: 'Protect privacy. Use a count, or initials at most. Take no photos of children unless a parent says yes. Ask before quoting anyone.' },
      {
        check: {
          ask: 'Which may go into your portfolio page?',
          replies: [
            'A photo of a child learner, posted online without asking',
            'A table of averages, with the learners described as “five learners”',
            'The full names of the learners and their ages',
            'A child’s comment, quoted without permission',
          ],
          right: 1,
          why: 'Numbers and a count protect everyone’s privacy and still show your results. The others need a parent’s permission, or should not be shared.',
        },
      },
      { say: 'The reflection tells the story: what you set out to do, what happened with numbers, what you changed and why, and what you would do next time.' },
      { say: 'Do not oversell. Only claim what your own data shows. A small, honest, well-explained project beats a big claim that falls apart under a question.' },
      {
        say: 'Next, the résumé line. A good line starts with a strong past-tense verb, says what you did, gives a number and ends with a result.',
        board: {
          title: 'A résumé line',
          lines: [
            'VERB + WHAT + NUMBER + RESULT',
            'Designed and taught a four-session throwing unit to',
            '5 learners; the group average rose from 2.0 to',
            '3.4 hits out of 5 throws.',
            'Past tense. Honest numbers. No “helped with.”',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project. Start with a verb, say what you did, give a number and a result. Use 15 to 40 words.',
          starter: 'Helped with a thing where I taught some people to throw.',
          tests: [
            { name: '15 to 40 words', words: [15, 40] },
            { name: 'Starts with a strong verb (designed, taught, planned, ran, led)', uses: '^\\s*(Designed|Taught|Planned|Ran|Led|Created|Built|Coached)\\b' },
            { name: 'Gives a number', uses: '\\b\\d+(\\.\\d+)?\\b' },
            { name: 'Names a result (rose, improved, increased)', uses: '\\b(rose|improved|increased|grew)\\b', flags: 'i' },
            { name: 'Avoids weak phrases (helped with, a thing)', lacks: '\\b(helped with|a thing|some people)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb in the past tense, like Designed or Taught.',
            'Say how many sessions and learners.',
            'End with the result: how much the average rose.',
          ],
          solution: 'Designed and taught a four-session throwing unit to 5 learners, using games and partner checklists; the group average rose from 2.0 to 3.4 hits out of 5.',
          review: 'The line should start with a past-tense verb, say what was done, include a number and state a result in plain, honest words. Flag vague language or inflated claims.',
          after: 'One line a hiring manager can read in five seconds.',
        },
      },
      { say: 'Now the interview. Someone says, “Tell me about a project you are proud of.” Use four beats: the situation, the task, what you did and the result.' },
      {
        check: {
          ask: 'Which is the best first sentence of your interview answer?',
          replies: [
            'Um, so I kind of did this thing with some friends.',
            'I planned a four-session throwing unit for five learners to teach one skill well.',
            'I am really good at teaching.',
            'It was nothing special.',
          ],
          right: 1,
          why: 'It gives the situation and the task in one clear, confident sentence. The other three are vague, boastful or dismissive.',
        },
      },
      {
        code: {
          title: 'Your interview answer',
          kind: 'write',
          prompt: 'Write what you would say in about a minute: the situation, what you did, the result with a number, and what you would do next. Use 60 to 140 words.',
          starter: 'It was fine. I did some stuff with people and it went okay.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Says what you did (I planned, taught, changed, ran)', uses: '\\bI (planned|taught|chose|changed|ran|wrote|measured)\\b' },
            { name: 'Gives a number', uses: '\\b\\d+(\\.\\d+)?\\b' },
            { name: 'Gives a result (rose, improved, increased)', uses: '\\b(rose|improved|increased|grew)\\b', flags: 'i' },
            { name: 'Says what you learned or would change', uses: '\\b(learned|next time|would change|would do)\\b', flags: 'i' },
          ],
          hints: [
            'Start with why you did it and who the learners were.',
            'Say what you did: planned, taught, measured and changed one thing.',
            'Give the numbers, and end with what you learned or would do next time.',
          ],
          solution: 'I wanted to learn whether I could teach one skill well, so I planned a four-session throwing unit for five learners I know. I measured everyone before teaching, taught one cue at a time, used partner checklists and changed one thing after Session 2, because three people said practice was too long. The group average rose from 2.0 to 3.4 hits out of 5. Next time I would test it with a larger group and ask for their confidence as well.',
          review: 'The answer should have a clear situation, specific actions in the first person, a result with numbers and a reflection on what was learned or would change. Flag vagueness and overclaiming.',
          after: 'A minute, four beats, and every one of them true. That is a strong answer.',
        },
      },
      {
        say: 'Last, where next. If you like this work, here are real steps. In the U.S., check your own state’s rules, because teacher licensing differs.',
        board: {
          title: 'What to learn next',
          lines: [
            'Volunteer at a rec program, camp or youth league',
            'Take first aid, CPR and AED training',
            'Study PE or kinesiology; student teaching',
            'Public school PE: a state teaching license',
            'Next in this hall: PE 202, curriculum and assessment',
          ],
        },
      },
      { say: 'If a hiring manager or professor asks a hard question about your project, “I do not know, but here is how I would find out” is a good answer.' },
      { say: 'Keep your portfolio in a folder. After your next project, add it. Show it to a mentor, a professor or a coach and ask what they would change.' },
      {
        note: {
          prompt: 'Write the one step you will take in the next month toward teaching or coaching.',
          example: 'Email the town recreation department about helping with the spring youth program.',
        },
      },
      { pause: PAUSE },
      { say: 'You have finished PE 201. You can teach a skill, fix a game, run a gym, write a plan, handle an emergency and prove what you did. That is real work.' },
    ],
    recap: [
      'Repeat the baseline check in the final session, celebrate personal bests and thank everyone.',
      'Put the project on one page: objective, setup, plans, before and after, and a reflection, with privacy protected.',
      'A résumé line is a past-tense verb, what you did, a number and a result, with honest numbers.',
      'In an interview, use four beats: situation, task, action and result, and say only what your data shows.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that shows what you can do' },
      { term: 'résumé line', means: 'one short sentence about something you did, with a number and a result' },
      { term: 'reflection', means: 'a short account of what happened, what you learned and what you would change' },
      { term: 'license', means: 'official permission from a state to work in a profession, such as teaching' },
    ],
    homework: {
      deed: 'Finish the project: final check, portfolio page and résumé line',
      how: 'About 45 minutes. 1) Run a short final session (20 minutes) with the same check as Session 1 and thank everyone. 2) Make a one-page portfolio: objective, setup, before and after table, a three-sentence reflection. Protect privacy. 3) Write your résumé line. 4) Say your interview answer aloud once and time it. Keep all of it.',
      link: 'https://www.shapeamerica.org/',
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
    right: 2,
    why: 'One child at a time means most are watching, not practicing. The activity must give every child many catches, with beanbags in pairs, so it lines up with the objective.',
  },
  {
    ask: 'A seven-year-old throws badly in several ways at once. What is the best way to watch her throw?',
    replies: [
      'Watch everything at once and list every fault',
      'Watch one body part at a time in passes, then pick one fix',
      'Watch only the ball',
      'Ask her what is wrong',
    ],
    right: 1,
    why: 'Passes over feet, trunk and arm show you more, and one fix at a time is something a child can use. A long list of faults overloads her.',
  },
  {
    ask: 'A girl flinches and turns her head away from a thrown ball but catches a slow, soft ball well. What is the best first step?',
    replies: [
      'Throw the ball harder so she gets used to it',
      'Tell her to stop being scared',
      'Have her sit out',
      'Use a softer, slower ball first, then raise the speed',
    ],
    right: 3,
    why: 'Her skill is fine, so fear is the cause. Fix the ball first, then bring the speed back up as she gains confidence.',
  },
  {
    ask: 'In a relay game, each child runs once and then waits ten minutes. Which lever fixes the waiting most directly?',
    replies: [
      'People: small groups with their own equipment, all moving at once',
      'Space: a larger gym',
      'Equipment: a louder whistle',
      'Task: a longer race',
    ],
    right: 0,
    why: 'Waiting is a people problem. Small groups with their own equipment keep every child moving at the same time.',
  },
  {
    ask: 'A class has 3 transitions of 2 minutes each. After practicing routines, each takes 1 minute. How many minutes go back to activity?',
    replies: ['1 minute', '2 minutes', '3 minutes', '6 minutes'],
    right: 2,
    why: 'Before: 3 × 2 = 6 minutes. After: 3 × 1 = 3 minutes. 6 − 3 = 3 minutes back to activity.',
  },
  {
    ask: 'A child falls from the climbing wall mat and says his neck hurts. What is the best first move?',
    replies: [
      'Help him up and walk him to the nurse',
      'Tell him to walk it off',
      'Keep him still, stay with him and get help as your school’s plan says',
      'Have the class gather round',
    ],
    right: 2,
    why: 'A possible head, neck or back injury means do not move him. Stay with him, keep him calm and get trained help.',
  },
  {
    ask: 'Which sentence belongs in an incident report?',
    replies: [
      'Two children collided at 1:15 by the north wall, and I walked one to the nurse.',
      'The collision was Jordan’s fault for being careless.',
      'It looked like a bad break.',
      'This would not happen in a bigger gym.',
    ],
    right: 0,
    why: 'It states what happened, when, where and what you did, with no judgment. The other three are opinions or guesses.',
  },
  {
    ask: 'A field day has 6 stations. Groups spend 10 minutes at each and take 2 minutes to move between stations, with 5 moves. How long is the rotation?',
    replies: ['60 minutes', '62 minutes', '65 minutes', '70 minutes'],
    right: 3,
    why: '6 × 10 = 60 minutes at stations, and 5 moves × 2 = 10 minutes. 60 + 10 = 70 minutes.',
  },
  {
    ask: 'A quote lists cones in sets of 12 for $30 per set. You need 30 cones. What do you order?',
    replies: ['2 sets for $60', '3 sets for $90', '3 sets for $30', '30 sets for $900'],
    right: 1,
    why: 'Two sets give only 24 cones, so you need three sets: 3 × $30 = $90. Check whether a price is per set or per item.',
  },
  {
    ask: 'Your five learners’ average rose from 2.0 to 3.4 hits out of 5. Which statement is honest?',
    replies: [
      'In my group of five, the average rose from 2.0 to 3.4 hits out of 5',
      'My method is proven to work for all children',
      'Every learner is now an expert',
      'The cues did nothing',
    ],
    right: 0,
    why: 'It reports exactly what was measured, in your group. “Proven” and “all children” claim far more than five people can show.',
  },
  {
    ask: 'What may go on your portfolio page about the child learners you taught?',
    replies: [
      'Their full names and photos, posted online',
      'A quote from each child without asking',
      'Their home addresses so others can contact them',
      'A table of averages and a count of learners, with a parent’s permission for anything more',
    ],
    right: 3,
    why: 'Numbers and a count keep your results and protect privacy. Anything more, such as a photo or a quote, needs the parent’s permission.',
  },
];
