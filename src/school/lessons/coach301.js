// COACH 301 — Coaching Tennis & Racket Sports. Professor Eliane Rutayisire, the
// Coaching Room in the Training Hall at Laurelcrest (stations: the demonstration
// table, the whiteboard of drills; Jasper the assistant coach; the racquet rack
// by the wall). What to teach first, grips, strokes and the serve; footwork,
// patterns and singles tactics; doubles positions and communication; running a
// lesson, a clinic and a team. Tennis as it is coached in the U.S. today, with
// the ideas carried over to other racket sports. Builds on COACH 202. The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'coach301-1',
    title: 'Grips, strokes and the serve: what to teach first',
    minutes: 13,
    goals: [
      'Choose what to teach a new player first, and why rallying comes before technique',
      'Name the four main forehand grips and the grip for the serve',
      'Teach the forehand and the serve in a short sequence of cues',
    ],
    steps: [
      {
        say: 'Welcome to COACH 301. This is my sport. I coached tennis for fifteen years, so I will be a little biased. Take a racquet from the rack.',
        board: {
          title: 'COACH 301 · Lesson 1: What to Teach First',
          lines: [
            'First, make the game fit the player',
            'Grips: where the hand sits on the handle',
            'Forehand in four cues',
            'The serve, taught early and in pieces',
          ],
        },
      },
      { say: 'Why do beginners quit tennis? Very often because they cannot keep a ball in play, so there is no game. Your first job is to get them rallying.' },
      {
        say: 'You do that by changing the game, not by lecturing. Make it smaller and slower.',
        board: {
          title: 'Make the game fit the player',
          lines: [
            'Shorter court and lower net for small players',
            'Slower, lower-bouncing balls (red, orange, green)',
            'A shorter racquet that a child can control',
            'Goal of session one: a rally of five hits',
          ],
        },
      },
      { say: 'Look at the racquet rack. Heads are about a hundred square inches today. A bigger head forgives; a smaller one gives control. Match racquet to player.' },
      {
        say: 'After rallying, here is a teaching order that works for most beginners.',
        board: {
          title: 'A teaching order',
          lines: [
            '1. Ready position and watching the ball',
            '2. Forehand: hit it over, rally from a short court',
            '3. Backhand, usually with two hands at first',
            '4. The serve, started in small pieces from day one',
            '5. Playing points as soon as they can rally',
          ],
        },
      },
      { say: 'Notice the serve is there from day one, in small pieces. It takes longest to learn, and every point starts with it.' },
      {
        say: 'Now grips. The handle is an eight-sided shape, and the grip is where the base knuckle of your index finger sits.',
        board: {
          title: 'The forehand grips (right-hander)',
          lines: [
            'Continental: knuckle on bevel 2, like holding a hammer',
            'Eastern: bevel 3, “shake hands” with the handle',
            'Semi-Western: bevel 4, common for topspin today',
            'Western: bevel 5, extreme topspin, hard on the wrist',
            'Bevel 1 is the top flat; they count clockwise',
          ],
        },
      },
      { say: 'A good first forehand grip for beginners is the Eastern. Shake hands with the racquet: the palm sits flat behind the handle, in line with the strings.' },
      { say: 'The serve and volley use the continental grip: hold a hammer, racquet edge forward. Teach it early, because switching later is hard.' },
      {
        check: {
          ask: 'Which grip do most coaches teach for the serve?',
          replies: ['Western', 'Semi-Western', 'Continental', 'Eastern backhand'],
          right: 2,
          why: 'Continental lets the wrist turn the racquet so the player can hit through the ball with spin. The forehand grips make that motion awkward.',
        },
      },
      {
        say: 'The forehand in four cues, for a right-hander.',
        board: {
          title: 'Forehand in four cues',
          lines: [
            'TURN: shoulders sideways as the ball is coming',
            'STEP: step toward the ball with the left foot',
            'HIT IN FRONT: contact ahead of the body',
            'FINISH: racquet ends over the left shoulder',
            'Cue words: “Turn, step, hit, finish.”',
          ],
        },
      },
      { say: 'The most common beginner error is hitting the ball beside or behind the body. The cue “hit in front” is worth more than most corrections.' },
      {
        say: 'The serve is a throwing motion with a racquet. If a player can throw overhand, she already knows the shape.',
        board: {
          title: 'The serve in pieces',
          lines: [
            '1. Continental grip, side to the net',
            '2. Toss up and a little in front, arm straight up',
            '3. Trophy: knees bent, racquet up behind the head',
            '4. Reach up and hit at full stretch',
            '5. Finish across the body. Cue: “Toss, trophy, reach.”',
          ],
        },
      },
      {
        check: {
          ask: 'A grown-up beginner arrives for her first lesson. What should the first ten minutes be?',
          replies: ['Serve toss drills only', 'A long talk about grips and rules', 'Mini-tennis on a short court with soft balls, trying to rally', 'A full match against you'],
          right: 2,
          why: 'Rallying is the fun and the foundation, and mini-tennis gets her there fast. Grips and serves come in small pieces after she has felt the game.',
        },
      },
      {
        lab: {
          title: 'Grips at the racquet rack',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has laid out three racquets and will show you grips on the handle. You tell me which is which.',
          steps: [
            {
              do: 'Hold racquet one',
              see: 'Jasper stands the racquet on its edge, shakes hands with the handle, and puts his palm behind it. The strings face the court, the knuckle on bevel 3.',
            },
            {
              do: 'Name that grip',
              ask: 'What is the “shake hands” grip called?',
              replies: ['Eastern forehand', 'Continental', 'Western'],
              right: 0,
              why: 'Shaking hands puts the knuckle on bevel 3, the Eastern forehand. It is the usual starting grip because it feels natural.',
            },
            {
              do: 'Rotate to the hammer',
              see: 'He turns the handle one bevel toward the top, edge facing forward, like swinging a hammer. The knuckle now sits on bevel 2.',
            },
            {
              do: 'Choose the grip for a heavy topspin forehand',
              ask: 'A teenager wants a heavy topspin forehand. Which grip is most common today?',
              replies: ['Continental', 'Semi-Western', 'Eastern backhand'],
              right: 1,
              why: 'Semi-Western, bevel 4, lets the racquet brush up the back of the ball and make topspin. Many club players use it.',
            },
            {
              do: 'Check a serve grip',
              ask: 'A player serves with a Western grip, and the ball keeps sailing long with no spin. What do you teach?',
              replies: ['Hit it harder', 'Switch to continental so the wrist can turn through the ball', 'Toss lower'],
              right: 1,
              why: 'A forehand grip locks the wrist for the serve. Continental opens the racquet face and lets her hit with spin and control.',
            },
          ],
          record: 'In your own words: which grip would you teach a child first, and which for the serve?',
          after: 'Good. Grips are the easiest thing to see and the hardest to change later, so spend the first week on them.',
        },
      },
      {
        explain: {
          ask: 'A parent asks why her eight-year-old is on a short court with a soft ball and not a full court. Explain your reasoning.',
          look: ['rally', 'smaller', 'slower', 'control', 'fun'],
          model: 'A full court and a fast ball are too big for a small player, so she cannot rally and quits. A shorter court and a soft, slower ball let her keep the ball in play from the first day. The strokes come easier and it is more fun.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A first lesson for a beginner',
          kind: 'write',
          prompt: 'Write the first 30 minutes of a lesson for a new player: what you teach first, second and third, and the grip for each. Name your cues.',
          starter: 'We will hit a lot of balls and see how it goes.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gets the player rallying early', uses: '\\b(rally|rallying|mini-tennis|short court)\\b', flags: 'i' },
            { name: 'Names a grip', uses: '\\b(continental|eastern|semi-western|grip)\\b', flags: 'i' },
            { name: 'Includes the serve in some form', uses: '\\bserve|serving\\b', flags: 'i' },
            { name: 'Includes a cue', uses: '\\b(cue|turn|step|hit in front|finish|toss)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the ready position and a short-court rally, so the player feels success early.',
            'Name the grip: Eastern for the forehand, continental for the serve.',
            'Give cue words, like “Turn, step, hit, finish,” and put the serve in as a small piece.',
          ],
          solution: 'First 10 minutes: mini-tennis inside the service boxes with soft balls, working up to a rally of five hits. Next 10 minutes: the forehand with an Eastern grip, using the cue “Turn, step, hit in front, finish.” Last 10 minutes: the serve in pieces, with a continental grip and the cue “Toss, trophy, reach.” She should leave feeling that she can rally, and wanting to come back.',
          review: 'The plan should start with rallying on a modified court, then add the forehand with a grip and cues, and introduce the serve in small pieces. Flag plans that begin with a lecture or only drills.',
          after: 'Notice that the first thing you taught was a rally, not a technique. That is how people stay.',
        },
      },
    ],
    recap: [
      'Make the game fit the player: shorter court, slower ball, a smaller racquet, and a first goal of rallying.',
      'Grips: Eastern forehand to start, semi-Western for topspin, continental for the serve and volley.',
      'Forehand cues: turn, step, hit in front, finish. The most common error is hitting the ball beside or behind the body.',
      'Teach the serve from day one in pieces: grip, toss, trophy, reach, finish.',
    ],
    words: [
      { term: 'bevel', means: 'one of the eight flat sides of a racquet handle, used to describe a grip' },
      { term: 'continental grip', means: 'a grip with the base knuckle on bevel 2, used for the serve and volley' },
      { term: 'Eastern grip', means: 'the “shake hands” grip with the base knuckle on bevel 3, a common first forehand grip' },
      { term: 'semi-Western grip', means: 'a grip with the knuckle on bevel 4, common for topspin forehands' },
      { term: 'mini-tennis', means: 'rallying inside the service boxes with soft balls to learn control' },
      { term: 'trophy position', means: 'the serve position with knees bent, tossing arm up and racquet up behind the head' },
    ],
    homework: {
      deed: 'Teach someone to rally on a short court and note what changed',
      how: 'Find a friend and a court, or a driveway with a line as the net. With a soft ball or a foam ball, rally in a small space for 10 minutes. Teach the forehand with the cue “Turn, step, hit in front, finish.” Write down how many hits you reached in a row, before and after. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'coach301-2',
    title: 'Footwork, patterns and singles tactics',
    minutes: 13,
    goals: [
      'Teach the split step, the first step and recovery',
      'Explain why most rally balls are hit crosscourt, using the court’s measurements',
      'Build a simple singles plan from a few patterns',
    ],
    steps: [
      {
        say: 'Players spend years working on strokes and not enough on feet. The best strokes in the world are no use if the player is in the wrong place.',
        board: {
          title: 'Lesson 2: Footwork and Singles Patterns',
          lines: [
            'The split step and the first step',
            'Recovery: where to stand after you hit',
            'Why the crosscourt rally is the basic pattern',
            'A simple game plan for a singles match',
          ],
        },
      },
      {
        say: 'Footwork has four parts, in order.',
        board: {
          title: 'Four parts of footwork',
          lines: [
            'SPLIT STEP: a small hop as the opponent hits',
            'FIRST STEP: push toward the ball right away',
            'ADJUSTING STEPS: small steps to set up the hit',
            'RECOVERY: back toward the center after you hit',
          ],
        },
      },
      { say: 'The split step is a small hop timed so you land as your opponent hits the ball. Landing with both feet lets you push off in any direction.' },
      { say: 'Beginners often stand still, then run. The cue is “Hop as they hit.” Notice that it ties the movement to something the player can see.' },
      { say: 'After the ball, she should recover: back to a spot behind the baseline near the middle. Where exactly shifts with where her opponent might hit.' },
      {
        check: {
          ask: 'A player hits a good shot and stands still, admiring it. What is the best cue?',
          replies: ['Don’t stand still', 'Hit, then recover to the middle', 'Run more', 'Watch the ball longer'],
          right: 1,
          why: 'It says what to do and when. “Hit, then recover” builds a habit. The others are vague or point her attention away from the next ball.',
        },
      },
      { say: 'Now patterns. Most rally balls go crosscourt, from one corner toward the opposite one. Here is why, in numbers.' },
      {
        say: 'A singles court is 78 feet long and 27 feet wide. The net is 3 feet high in the middle and 3 and a half at the posts.',
        board: {
          title: 'Why crosscourt?',
          lines: [
            'Singles court: 78 ft long, 27 ft wide',
            'Net: 3 ft at the center, 3 ft 6 in at the posts',
            'Down the line: 78 ft, over the higher net',
            'Corner to corner: √(78² + 27²) = √6,813 ≈ 82.5 ft',
            '82.5 − 78 = 4.5 ft more room, over the lower net',
          ],
        },
      },
      { say: 'Crosscourt is longer and it crosses the net where it is lowest. Both give extra margin. It also keeps you near the middle, so you recover faster.' },
      {
        solve: {
          title: 'The doubles diagonal',
          prompt: 'A doubles court is 78 feet long and 36 feet wide. How many feet longer is the corner-to-corner diagonal than 78 feet? Use the Pythagorean theorem, and round to the nearest tenth.',
          answer: 7.9,
          tolerance: 0.3,
          unit: 'feet',
          accept: ['7.9 ft'],
          hints: [
            'The diagonal is the hypotenuse of a right triangle with sides 78 and 36.',
            '78² = 6,084 and 36² = 1,296. Add them and take the square root.',
            '6,084 + 1,296 = 7,380, and √7,380 ≈ 85.9. Subtract 78.',
          ],
          solution: '78² + 36² = 6,084 + 1,296 = 7,380. √7,380 ≈ 85.9 ft. 85.9 − 78 ≈ 7.9 feet longer than the straight line down the court.',
          after: 'That extra room, plus the lower net in the middle, is what the crosscourt rally buys. Teach it as the safe default.',
        },
      },
      { say: 'So the basic pattern is: rally crosscourt, forehand to forehand and backhand to backhand, until you get a ball you can attack.' },
      {
        say: 'A neutral rally is not the whole game. These patterns give a plan.',
        board: {
          title: 'Four simple patterns',
          lines: [
            'CROSSCOURT RALLY: the safe, neutral pattern',
            'CHANGE DIRECTION: down the line off a short, easy ball',
            'SERVE PLUS ONE: serve, then attack the first reply',
            'ATTACK THE WEAKNESS: more balls to the weaker side',
          ],
        },
      },
      { say: 'Teach “change direction” only off a short or comfortable ball. Hitting down the line from a hard, stretched position gives the point away.' },
      { say: 'The best patterns start from what the opponent cannot do. Watch the warm-up: weak backhand? Slow first step? Struggle with high balls?' },
      {
        check: {
          ask: 'In the warm-up, your player’s opponent hits weak backhands. What is a sensible plan?',
          replies: ['Hit mostly to her forehand', 'Send most balls, with depth, to her backhand, and keep some variety', 'Only hit winners', 'Wait for her to miss'],
          right: 1,
          why: 'Aim at the weakness, with depth, and keep enough variety that she cannot sit and wait. Hitting only winners or waiting both lose points.',
        },
      },
      {
        lab: {
          title: 'Jasper’s whiteboard points',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has drawn four points on the court. For each one, tell me where the ball goes.',
          steps: [
            {
              do: 'Read point one',
              ask: 'A neutral rally, baseline to baseline, nothing special. Where do most balls go?',
              replies: ['Crosscourt, with depth', 'Down the line', 'Over the net post'],
              right: 0,
              why: 'Crosscourt has the longer court and the lower net, and it keeps you near the middle. It is the safe default.',
            },
            {
              do: 'Read point two',
              ask: 'Your player is pulled wide on the forehand side and is stretched. What shot buys time?',
              replies: ['A hard down-the-line winner', 'A high, deep crosscourt ball', 'A drop shot'],
              right: 1,
              why: 'A high, deep ball gives her time to get back to the middle, and it goes to the long diagonal. A risky winner usually misses.',
            },
            {
              do: 'Read point three',
              ask: 'The opponent’s reply lands short in the court, in the middle, and is easy to hit. What is a good choice?',
              replies: ['Hit it back to her baseline center', 'Attack it, changing direction down the line', 'Lob it'],
              right: 1,
              why: 'A short, easy ball is the moment to change direction and attack. Her recovery is long, and you are balanced and in front of the ball.',
            },
            {
              do: 'Read point four',
              see: 'Jasper’s serve lands deep. The reply is a weak, floating ball. He steps in, hits it into the open court, and the point is over. “Serve plus one,” he says.',
            },
          ],
          record: 'In your own words: why is crosscourt the default and when would you change direction?',
          after: 'Patterns are not tricks. They are the simple choices that win most points and lose few.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line singles plan: your serve target, your rally pattern, and what you do when pulled wide.',
          example: 'Serve to the backhand. Rally crosscourt deep. When pulled wide, hit high and deep crosscourt and recover to the middle.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A singles game plan',
          kind: 'write',
          prompt: 'Write a game plan for a player facing someone with a weak backhand: serve target, rally pattern, what to do on a short ball and when pulled wide.',
          starter: 'Just hit it back and wait for a mistake.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names a serve target', uses: '\\bserve|serving\\b', flags: 'i' },
            { name: 'Mentions crosscourt', uses: '\\bcross-?court\\b', flags: 'i' },
            { name: 'Says what to do on a short ball (attack, change direction)', uses: '\\b(short|attack|change (the )?direction|down the line)\\b', flags: 'i' },
            { name: 'Mentions recovering to the middle or the center', uses: '\\b(recover|recovery|middle|center)\\b', flags: 'i' },
          ],
          hints: [
            'Serve: where will she aim? To the weakness, for example the backhand.',
            'Rally: crosscourt, deep. Short ball: attack, changing direction.',
            'When pulled wide: a high, deep crosscourt ball, and recover to the middle.',
          ],
          solution: 'I will serve most balls to her backhand, mixing in a wide serve to keep her honest. In the rally I will hit crosscourt and deep, mostly to her backhand. If I get a short, easy ball, I will attack and change direction down the line. When she pulls me wide, I will hit a high, deep crosscourt ball and recover to the middle of the court.',
          review: 'The plan should aim serve and rally at the weakness, use crosscourt as the neutral pattern, attack a short ball, and defend wide with a high deep ball and recovery. Flag plans that rely on winners or luck.',
          after: 'Share that plan with your player before the match, and ask her to say it back in her own words.',
        },
      },
    ],
    recap: [
      'Footwork: split step as the opponent hits, first step at once, adjusting steps, then recover to the middle.',
      'Crosscourt gives a longer court and a lower net. On a singles court that is about 82.5 feet instead of 78.',
      'Four simple patterns: crosscourt rally, change direction off a short ball, serve plus one, attack the weakness.',
      'Build a plan from what the opponent cannot do, and keep variety so she cannot wait for you.',
    ],
    words: [
      { term: 'split step', means: 'a small hop timed to land as the opponent hits, so you can push off in any direction' },
      { term: 'recovery', means: 'moving back toward a good central position after your shot' },
      { term: 'crosscourt', means: 'hitting diagonally from one corner toward the opposite side of the court' },
      { term: 'down the line', means: 'hitting straight along the sideline' },
      { term: 'neutral rally', means: 'an exchange where neither player has a clear advantage' },
      { term: 'serve plus one', means: 'the serve followed by an attacking first ball after the return' },
    ],
    homework: {
      deed: 'Watch a tennis match and chart ten rally patterns',
      how: 'Watch part of a match on video. For ten rallies, note: crosscourt or down the line, whether a short ball was attacked, and where the winner or error came from. Write a one-line pattern for each player. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'coach301-3',
    title: 'Doubles strategy and communication',
    minutes: 13,
    goals: [
      'Describe the main doubles formations and where each partner stands',
      'Explain why partners move as a unit and how to cover the middle',
      'Set up the calls and signals a pair uses, and chart a first-serve percentage',
    ],
    steps: [
      {
        say: 'Most club and school tennis is doubles. It is a different game: less court per player, and a partner who helps or hurts you.',
        board: {
          title: 'Lesson 3: Doubles',
          lines: [
            'Formations and positions',
            'Moving as a team; the middle',
            'Calls and signals',
            'Charting a pair’s serve',
          ],
        },
      },
      {
        say: 'The doubles court is 36 feet wide, which is 4 and a half feet wider on each side than singles. Those strips are called the alleys.',
        board: {
          title: 'The doubles court',
          lines: [
            'Length: 78 ft. Width: 36 ft (singles is 27 ft)',
            'Alleys: 4.5 ft strips on each side, in play',
            'Each player serves a whole game, in a set order',
            'Receivers keep their sides for the set',
          ],
        },
      },
      {
        say: 'There are four formations worth knowing.',
        board: {
          title: 'Formations',
          lines: [
            'ONE UP, ONE BACK: the server stays back, partner at the net',
            'TWO UP: both at the net, the strongest position',
            'TWO BACK: both on the baseline, defensive',
            'I-formation: server and partner both start near the center',
          ],
        },
      },
      { say: 'In one up, one back, the net player stands a few steps off the net, in the middle of her half, ready to cut off a return. Her partner serves.' },
      { say: 'Two up wins points because volleys are steep and fast. Two back is a rescue position, not a plan.' },
      { say: 'The goal of doubles is usually to get both players to the net. Two players at the net cover the court better than any pair on the baseline.' },
      { say: 'The second principle: move as a team, as if tied by a rope. When one goes wide, the other slides over. Never leave a gap between you.' },
      {
        check: {
          ask: 'Your partner is pulled wide to the right. What should you do?',
          replies: ['Stay where you are', 'Slide toward the middle to cover the open space', 'Run to the net post', 'Chase the ball too'],
          right: 1,
          why: 'Partners move as a unit. When one is wide, the other shifts toward the gap in the middle so no big space is left open.',
        },
      },
      {
        say: 'The middle is where doubles points are often won, and where teams collide. The reason is simple: that is where the net is lowest.',
        board: {
          title: 'The middle',
          lines: [
            'Net is lowest in the middle: safest, most room',
            'It splits the two opponents: confusion',
            'Hit to the middle when unsure',
            'Agree who takes it: often the forehand, or the stronger',
          ],
        },
      },
      { say: 'A ball down the middle can paralyze a pair, each thinking the other has it. Agree before the match who takes it, and call it out loud and early.' },
      {
        say: 'Communication is mostly a few short words. Teach your pairs these.',
        board: {
          title: 'Calls and signals',
          lines: [
            '“Mine” / “Yours”: say it early and loud',
            '“Switch”: swap sides on a lob over the net player',
            '“Stay”: you hold your side',
            'Signals behind the back before each serve',
            'Pairs agree their own: e.g., a finger for “I will poach”',
          ],
        },
      },
      { say: 'Poaching is when the net player crosses to cut off a return. Signal it before the serve, so the server knows to cover the open side.' },
      { say: 'Practice the calls in drills. A call you only use in matches is one you will forget when you are nervous.' },
      {
        solve: {
          title: 'First-serve percentage',
          prompt: 'In a doubles match you chart your player. She served 30 points and got her first serve in on 21 of them. What was her first-serve percentage?',
          answer: 70,
          unit: 'percent',
          accept: ['70%', '70 percent'],
          hints: [
            'Divide the first serves in by the total points served.',
            '21 ÷ 30 = 0.7.',
            'Multiply by 100 to get a percentage.',
          ],
          solution: '21 ÷ 30 = 0.70. 0.70 × 100 = 70%. (Another example: 20 first serves in out of 25 points is 20 ÷ 25 = 0.80, or 80%.)',
          after: 'Chart first serves for your pair every match. It is simple to count and it tells you where to practice.',
        },
      },
      {
        check: {
          ask: 'A lob goes over the net player’s head, and her partner is closer to the ball. What should the pair do?',
          replies: ['The net player lets it go', 'The partner calls “mine” early, and they may switch sides', 'Both run for it', 'The ball is out'],
          right: 1,
          why: 'Someone must call it early. The player nearest takes it and they usually switch sides, so the court stays covered. Silence or two chasing means a collision or a miss.',
        },
      },
      {
        lab: {
          title: 'Jasper’s doubles whiteboard',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has drawn a doubles court. You are the coach: tell the pair what to do.',
          steps: [
            {
              do: 'Read the first drawing',
              ask: 'Both opponents are at the net, and your pair is on the baseline. What is a good shot?',
              replies: ['A hard drive at the net player', 'A lob over their heads', 'A drop shot'],
              right: 1,
              why: 'A lob over two net players pushes them back and wins the net. A hard drive at a net player is volleyed away.',
            },
            {
              do: 'Read the second drawing',
              ask: 'Both partners stand side by side on the baseline, 15 feet apart. What is the problem?',
              replies: ['The gap between them in the middle', 'They stand too far back', 'They look too tired'],
              right: 0,
              why: 'The space between them is open for the middle ball. They should stand closer together and move as a unit.',
            },
            {
              do: 'Read the third drawing',
              ask: 'A ball goes down the middle. Both partners hesitate and it drops. What fix?',
              replies: ['Agree who takes the middle and call it', 'Stand farther apart', 'Hit harder'],
              right: 0,
              why: 'A rule like “forehand takes the middle” and a loud early “mine” prevent most of these. Agreement beats effort.',
            },
            {
              do: 'Watch a signal',
              see: 'The net player puts a hand behind her back with one finger up. The server nods and serves wide. The net player crosses and cuts off the return for a winner.',
            },
          ],
          record: 'In your own words: what are the three calls your pair will use and what do they mean?',
          after: 'Doubles is won by pairs who agree before the point. The agreement is the strategy.',
        },
      },
      {
        explain: {
          ask: 'A pair keeps losing points down the middle and blaming each other. Explain what you would do, and why it will help.',
          look: ['agree', 'call', 'middle', 'rule', 'together'],
          model: 'I would sit them down before practice and agree a rule for the middle, such as the forehand takes it, plus a loud early “mine.” Then we would drill it. Most middle errors come from not agreeing, not from effort, so the fix is a shared rule and a call.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A doubles agreement',
          kind: 'write',
          prompt: 'Write a doubles agreement for a pair: the formation on serve, who takes the middle, two calls and one signal.',
          starter: 'We will just play and see how it goes.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names a formation (up and back, two up, I-formation)', uses: '\\b(one up|up and back|two up|both up|i-formation|australian|at the net)\\b', flags: 'i' },
            { name: 'Says who takes the middle', uses: '\\bmiddle\\b', flags: 'i' },
            { name: 'Includes calls (mine, yours, switch, stay)', uses: '\\b(mine|yours|switch|stay)\\b', flags: 'i' },
            { name: 'Includes a signal', uses: '\\b(signal|finger|hand)\\b', flags: 'i' },
          ],
          hints: [
            'Say how you line up on serve: for example one up, one back.',
            'Pick a rule for the middle: “forehand takes the middle.”',
            'List two calls and what they mean, then a hand signal behind the back.',
          ],
          solution: 'On serve we play one up and one back, with the server’s partner at the net. The forehand takes the middle, and we call it early. We use “mine” and “switch”: “mine” means I have it, and “switch” means we swap sides after a lob. Before each serve the net player shows one finger behind her back when she will poach, and a fist when she will stay.',
          review: 'The agreement should name a formation, a clear rule for the middle, at least two calls with meanings and a signal. Reject vague promises like “we will talk.”',
          after: 'Try it at your next practice. If a point goes wrong, ask whether the agreement was clear before you blame the player.',
        },
      },
    ],
    recap: [
      'The doubles court is 36 feet wide. The goal is usually to get both players to the net.',
      'Partners move as a unit, like two players tied together by a rope. When one goes wide, the other slides to cover the middle.',
      'The middle is where the net is lowest. Agree who takes it before the match and call it early and loud.',
      'Short calls and signals, agreed in advance, prevent most doubles errors. Chart first serves to see where to practice.',
    ],
    words: [
      { term: 'alley', means: 'the strip along each side of a singles court that is in play in doubles' },
      { term: 'poach', means: 'when the net player crosses to cut off a ball that was meant for her partner' },
      { term: 'switch', means: 'swapping sides after a lob so the court stays covered' },
      { term: 'one up, one back', means: 'a doubles formation with one player at the net and one on the baseline' },
      { term: 'I-formation', means: 'a doubles formation where the server’s partner crouches near the center line' },
      { term: 'first-serve percentage', means: 'the share of service points where the first serve goes in' },
    ],
    homework: {
      deed: 'Chart a doubles match: first serves and the middle',
      how: 'Watch a doubles match, live or on video. For ten service points, note whether the first serve was in, and count how many points ended with a ball down the middle. Compute the first-serve percentage. Write two sentences on what the pair should practice. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'coach301-4',
    title: 'Running a lesson, a clinic and a team',
    minutes: 13,
    goals: [
      'Plan a private lesson and a group clinic with time, groups and balls',
      'Feed balls so a player can practice, and work out how long a basket lasts',
      'Run a team practice and match day, and carry the same teaching to other racket sports',
    ],
    steps: [
      {
        say: 'Last lesson. You can teach a stroke and plan a match. Now the three settings coaches work in: a lesson, a clinic and a team.',
        board: {
          title: 'Lesson 4: Lesson, Clinic, Team',
          lines: [
            'A private lesson in four blocks',
            'Feeding balls',
            'A clinic: many players, few courts',
            'A team: practice and match day',
          ],
        },
      },
      {
        say: 'Start with the private lesson. One coach, one or two players, usually an hour.',
        board: {
          title: 'A 60-minute private lesson',
          lines: [
            'Warm-up and rally: 10 min',
            'Teach one skill with feeding: 20 min',
            'Play points or a game using it: 20 min',
            'Cool-down, one thing to practice: 10 min',
            'One focus per lesson, not five',
          ],
        },
      },
      { say: 'End by telling the player one thing to work on before next time. Not five. A player can carry one idea home.' },
      { say: 'Feeding is the core skill of a tennis coach. You toss or hit balls so the player can practice a stroke over and over, with you as the machine.' },
      {
        say: 'A good feed has four habits.',
        board: {
          title: 'A good feed',
          lines: [
            'Same spot every time, so she can find her rhythm',
            'Bounce at waist height in her strike zone',
            'Speed to suit her: slower for beginners',
            'Say “ready,” then feed. Watch the stroke, not the ball.',
          ],
        },
      },
      { say: 'Hand-feeding, tossing an underhand ball to her side, is best for beginners. Racquet-feeding is for rallies and faster balls.' },
      {
        say: 'A basket holds a fixed number of balls, so you must plan the pickup time. Here is the math, worked once.',
        board: {
          title: 'How long does a basket last?',
          lines: [
            'Hopper: 40 balls. One feed every 5 seconds.',
            '40 × 5 = 200 seconds',
            '200 ÷ 60 ≈ 3.3 minutes of feeding',
            'Plan a pickup after every basket',
          ],
        },
      },
      {
        solve: {
          title: 'One hopper',
          prompt: 'Your hopper holds 60 balls. You feed one ball every 6 seconds without stopping. How many minutes does it last?',
          answer: 6,
          unit: 'minutes',
          accept: ['6 minutes', '6 min'],
          hints: [
            'Multiply the number of balls by the seconds per ball.',
            '60 × 6 = 360 seconds.',
            'Divide the seconds by 60 to get minutes.',
          ],
          solution: '60 balls × 6 seconds = 360 seconds. 360 ÷ 60 = 6 minutes.',
          after: 'Six minutes, then a pickup. A good coach plans for it, with the players helping so no one stands around.',
        },
      },
      {
        check: {
          ask: 'During a feeding drill, the player misses most balls. What should you check first?',
          replies: ['Her grip', 'Your feed: same spot, right height, right speed', 'Her shoes', 'The weather'],
          right: 1,
          why: 'Most misses at a feeding drill come from a bad feed. Check that it lands in the same spot at a height she can hit. Then look at her stroke.',
        },
      },
      {
        say: 'Now the clinic: many players, few courts. The trick is stations, so everyone is moving and no one waits.',
        board: {
          title: 'A 60-minute clinic: 12 players, 3 courts',
          lines: [
            'Group players by level, four to a court',
            'Warm-up rally in pairs: 10 min',
            'Stations, 10 min each: feeding, volley, serve',
            'Points in small groups: 20 min',
            'One coach per station; rotate on a signal',
          ],
        },
      },
      { say: 'The same ideas from COACH 202 apply. Keep groups small, give each player a ball, and use games to finish. Only the court is different.' },
      {
        lab: {
          title: 'Plan the clinic on the whiteboard',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has twelve players and three courts, and an hour. Help him plan it.',
          steps: [
            {
              do: 'Count the players',
              see: 'Twelve players, three courts, two coaches: you and Jasper. Jasper writes: “4 per court, but only two coaches for three courts.” He circles the problem.',
            },
            {
              do: 'Choose the structure',
              ask: 'What keeps everyone moving with only two coaches?',
              replies: ['One court at a time while the rest watch', 'Stations: each coach runs one, and the third is a self-run drill', 'A long lecture first'],
              right: 1,
              why: 'Stations keep every group busy: each coach runs one, and the third is a drill the players run themselves, like serving at targets. Watching is not practice.',
            },
            {
              do: 'Set the rotation',
              ask: 'Three stations, 30 minutes of station time in all. How long at each?',
              replies: ['5 minutes', '10 minutes', '15 minutes'],
              right: 1,
              why: '30 ÷ 3 = 10 minutes at each. Rotating on a signal keeps the clinic tight.',
            },
            {
              do: 'Finish with play',
              see: 'Jasper ends the clinic with doubles points in groups of four. “They remember the games,” he says. “That’s how they come back.”',
            },
          ],
          record: 'In your own words: what makes a clinic work with many players and few courts?',
          after: 'Stations, small groups and games. It works for twelve players or for forty.',
        },
      },
      { say: 'The third setting is a team. A school or club team has a roster, a ladder and a match schedule.' },
      { say: 'A ladder ranks players by challenge matches during practice. It decides the lineup for singles and doubles, and keeps players working for their spot.' },
      {
        check: {
          ask: 'On the team ladder a lower-ranked player beats the player above her in a challenge match. What happens?',
          replies: ['Nothing; the ladder is fixed for the season', 'They swap places on the ladder', 'The winner is cut', 'Both drop a place'],
          right: 1,
          why: 'A ladder moves by results in challenge matches, so winners climb. That keeps every player working for her place and gives you a fair basis for the lineup.',
        },
      },
      { say: 'On match day, set the lineup and warm up the team. Whether you may coach during a match differs by league and level, so check the rulebook.' },
      { say: 'These ideas carry to other racket sports. In pickleball the non-volley zone is 7 feet from the net. Break the skill down; start with a rally.' },
      {
        explain: {
          ask: 'A new club asks you to run a Saturday clinic for twelve beginners on three courts. Explain how you would run it.',
          look: ['stations', 'groups', 'rally', 'game', 'rotate'],
          model: 'I would group players by level, four to a court, and start with a short-court rally. Then I would run three stations that rotate every ten minutes, so one coach feeds, the other coaches volleys, and the third is a self-run drill. I would finish with doubles points, so everyone leaves having played.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A clinic plan',
          kind: 'write',
          prompt: 'Write a one-hour clinic plan for 12 beginners on 3 courts: groups, stations, a game and who coaches what.',
          starter: 'We will all hit balls for an hour.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Uses groups or four per court', uses: '\\b(groups?|four per court|4 per court|pairs?)\\b', flags: 'i' },
            { name: 'Uses stations', uses: '\\bstations?\\b', flags: 'i' },
            { name: 'Ends with a game or points', uses: '\\b(game|points|doubles|match play)\\b', flags: 'i' },
            { name: 'Gives times in minutes', count: '\\b\\d{1,2}\\s?(min|minutes)\\b', min: 3 },
          ],
          hints: [
            'Say how the twelve players are grouped across three courts.',
            'List the stations with minutes at each, and say when they rotate.',
            'End with points or doubles so everyone plays.',
          ],
          solution: 'I will group the twelve players by level, four per court. We start with a short-court rally in pairs for 10 minutes. Then three stations at 10 minutes each: feeding with me, volleys with my assistant, and a self-run serve-at-targets drill. We rotate on a whistle. We finish with 20 minutes of doubles points in groups of four, so everyone ends the hour playing.',
          review: 'The plan should group the players, use stations with times and a rotation signal, name who coaches what, and finish with play. Flag plans where players wait in lines.',
          after: 'A clinic is practice design again. The court and the racquets are new; the principles are the ones from COACH 202.',
        },
      },
    ],
    recap: [
      'A private lesson has a warm-up, one skill with feeding, points, and one thing to practice. One focus, not five.',
      'A good feed lands in the same spot at waist height at a speed she can handle. Plan basket pickups: balls times seconds per ball tells you when.',
      'A clinic runs on stations, small groups and a finishing game, so no one stands in line.',
      'A team needs a roster, a ladder and a match plan. Check your league’s rules on coaching during a match.',
    ],
    words: [
      { term: 'feeding', means: 'hitting or tossing balls to a player so she can practice a stroke repeatedly' },
      { term: 'hopper', means: 'a basket that holds a coach’s practice balls' },
      { term: 'clinic', means: 'a group session for several players, often run in stations' },
      { term: 'ladder', means: 'a ranking of players, set by challenge matches, that decides the lineup' },
      { term: 'strike zone', means: 'the height range where a player hits the ball most easily, around waist height' },
      { term: 'non-volley zone', means: 'in pickleball, the area 7 feet from the net where a player may not volley' },
    ],
    homework: {
      deed: 'Plan a one-hour lesson or clinic and a feeding basket plan',
      how: 'Choose a real or imagined setting: a private lesson or a 12-player clinic. Write the blocks with minutes, one focus skill, and how many balls and how long a basket lasts at your feeding speed. Share it with a friend who plays and ask what looks boring. 25 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'coach301-5',
    title: 'Reading the ball: fixing a groundstroke',
    minutes: 13,
    goals: [
      'Read where a ball goes wrong and trace it back to contact',
      'Choose one cue that fixes the cause, not the symptom',
      'Check your own fix with a count and a short phone video',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In unit 1 you learned what to teach first. Now we practice the hardest part of coaching: seeing what is wrong and fixing it.',
        board: {
          title: 'Lesson 5: Fixing a Groundstroke',
          lines: [
            'The ball tells you what happened at contact',
            'Find the cause, not the symptom',
            'One cue at a time',
            'Count before and after',
          ],
        },
      },
      { say: 'A coach who says “watch the ball” after every miss is guessing. The flight of the ball tells you what the racquet did. Learn to read it.' },
      {
        say: 'At contact, four things decide where the ball goes. Everything else, feet and turn included, matters because it changes these.',
        board: {
          title: 'What contact decides',
          lines: [
            'Face: open, square or closed at contact',
            'Path: low to high, flat, or high to low',
            'Speed of the racquet head',
            'Contact point: in front, beside, or behind',
          ],
        },
      },
      {
        say: 'Now match the miss to its usual cause. These are starting guesses, which you then test by watching.',
        board: {
          title: 'Read the miss',
          lines: [
            'Into the net: face closed, or a path with no lift',
            'Long: face open, or a flat swing with no topspin',
            'Wide to the right: often late, contact behind',
            'Wide to the left: often early, contact far in front',
            '(For a right-hander’s forehand)',
          ],
        },
      },
      {
        check: {
          ask: 'A right-handed player’s forehands keep flying long, and you see the strings facing the sky at contact. What is the likely cause?',
          replies: ['A closed racquet face', 'An open racquet face', 'Too much topspin', 'Standing too far back'],
          right: 1,
          why: 'An open face sends the ball up and long. A cue that brushes up the back of the ball with a squarer face adds spin and brings it down.',
        },
      },
      { say: 'On a right-hander’s backhand the sides flip: a late contact sends the ball wide to the left, an early one wide to the right.' },
      { say: 'Now the hard part: the cause of the cause. A late contact is often not an arm problem at all. It is a late turn or no split step.' },
      { say: 'So watch in layers. First the ball. Then the contact. Then the feet and the turn before it. Fix the first link in the chain that breaks.' },
      {
        say: 'Then give ONE cue, and keep it short. A player can hold one idea in a live rally, rarely two.',
        board: {
          title: 'A good correction',
          lines: [
            '1. Praise one thing that is working',
            '2. One cue, five words or fewer',
            '3. Twenty balls with only that cue',
            '4. Count makes before and after',
            '5. Then the next link, not before',
          ],
        },
      },
      { say: 'Use a phone. Most phones film slow motion at 120 or 240 frames a second. Film from the side, at hip height, and you will see contact clearly.' },
      { say: 'Ask before you film anyone, and never film a minor without a parent’s OK. Delete the clip when the lesson is done unless they want to keep it.' },
      {
        check: {
          ask: 'A player hits late on every forehand. The slow-motion clip shows she turns only after the ball bounces. What is your one cue?',
          replies: ['“Swing faster”', '“Turn as it crosses the net”', '“Watch the ball”', '“Use more wrist”'],
          right: 1,
          why: 'The late contact is caused by a late turn. Tie the turn to something she can see, the ball crossing the net, and contact moves forward.',
        },
      },
      {
        lab: {
          title: 'Read a miss at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jasper will hit forehands into the net on the side court, and you read each one.',
          steps: [
            {
              do: 'Watch Jasper’s first five balls',
              see: 'Four of five go into the bottom of the net. His contact is out in front, but the racquet comes through flat at chest height, with no lift.',
            },
            {
              do: 'Name the cause',
              ask: 'What is sending the ball into the net?',
              replies: ['A swing path with no low-to-high lift', 'A late contact behind the body', 'An open face'],
              right: 0,
              why: 'Contact is in front and the face is square, so the path is the link that breaks. The racquet must start below the ball and rise through it.',
            },
            {
              do: 'Choose a cue',
              ask: 'Which cue fits?',
              replies: ['“Hit harder”', '“Low to high, finish over the shoulder”', '“Bend your knees and wait”'],
              right: 1,
              why: 'It names the path and gives an end point he can check himself. Five words or fewer, and he can feel it in a rally.',
            },
            {
              do: 'Count twenty balls with the cue',
              see: 'Before the cue: 8 of 20 over the net. After: 16 of 20, landing deep with a little topspin. One cue, one count, proof on paper.',
            },
          ],
          record: 'In your own words: why do you count makes before and after a cue?',
          after: 'Notice what you did not say: nothing about his feet or his grip. One link at a time. The count tells you when to move on.',
        },
      },
      { say: 'Expect the count to dip on the second day, as the new habit fights the old one. That is normal. Keep the cue for a week before you judge it.' },
      { say: 'And praise what is working first. A player who hears only faults stops trying new things, and new things are what you are asking for.' },
      {
        note: {
          prompt: 'Write the four contact factors and one miss you see often, with its usual cause.',
          example: 'Face, path, speed, contact point. Ball in the net: often no low-to-high lift.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write a correction the way a coach writes it in a lesson log: seen, traced, cued and counted.' },
      {
        code: {
          title: 'A correction note',
          kind: 'write',
          prompt: 'A player’s backhands keep landing wide and she hits late. Write your correction: what you saw, the cause, one cue, and how you will count it.',
          starter: 'Just watch the ball better.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names what you saw', uses: '\\b(I saw|I noticed|the clip|the video|I watched)\\b', flags: 'i' },
            { name: 'Names a cause', uses: '\\b(late|turn|contact|split step|face|path)\\b', flags: 'i' },
            { name: 'Gives a cue in quotation marks', uses: '[“"][^”"]{3,40}[”"]' },
            { name: 'Counts before and after', uses: '\\b(count|out of|of 20|before and after)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “I saw …” and what the ball did, then where contact was.',
            'Trace the late contact back: a late turn or a missed split step.',
            'Give one cue in quotes, and say you will count makes out of 20 before and after.',
          ],
          solution: 'I saw her backhands land wide on the left side, and the slow-motion clip shows contact beside her hip. The cause is a late turn: she starts her shoulder turn after the bounce. My one cue is “Turn as it crosses.” We will hit 20 balls before the cue and 20 after, and count how many land inside the singles court. If the count rises, we keep the cue for the rest of the week.',
          review: 'Look for an observation, a cause traced back to the turn or timing, a single short cue, and a before-and-after count. Flag corrections with several cues at once.',
          after: 'That is a coach’s note: seen, traced, cued and counted. Put the same four parts in every correction you make.',
        },
      },
    ],
    recap: [
      'Face, path, speed and contact point decide where the ball goes.',
      'Read the miss, then trace it back to the first link that breaks: often the turn or the split step.',
      'Give one cue of five words or fewer, and count makes before and after.',
      'Film from the side in slow motion, with permission, and never a minor without a parent’s OK.',
    ],
    words: [
      { term: 'racquet face', means: 'the strings’ angle at contact: open faces the sky, closed faces the ground' },
      { term: 'swing path', means: 'the direction the racquet travels through contact, such as low to high' },
      { term: 'contact point', means: 'where the ball meets the strings, ideally in front of the body' },
      { term: 'root cause', means: 'the first link in the chain that breaks, which causes the visible miss' },
      { term: 'error detection', means: 'reading a player’s miss and tracing it back to its cause' },
    ],
    homework: {
      deed: 'Film a friend’s forehand, find one cause, and count before and after one cue',
      how: 'With a friend who plays and agrees to be filmed, record 10 forehands from the side in slow motion. Note where contact is and which miss is most common. Give one cue of five words or fewer. Count makes out of 20 before and after. Write the two numbers and the cue. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'coach301-6',
    title: 'The serve under repair: toss, rhythm and the second serve',
    minutes: 13,
    goals: [
      'Fix the three most common serve faults, starting with the toss',
      'Teach a second serve with spin that a player can trust',
      'Measure a serve with first-serve and double-fault percentages',
    ],
    steps: [
      {
        say: 'In lesson 1 you taught the serve in pieces. Today the serve is built, and it is breaking. Most serve faults start in one place: the toss.',
        board: {
          title: 'Lesson 6: The Serve Under Repair',
          lines: [
            'Fix the toss first',
            'Rhythm: toss and swing as one motion',
            'A second serve she can trust',
            'Measure it: first-serve % and double faults',
          ],
        },
      },
      {
        say: 'Read the toss the way you read a groundstroke miss. Where it goes decides where the racquet must go.',
        board: {
          title: 'Read the toss (right-hander)',
          lines: [
            'Too far in front: serves go into the net',
            'Too far behind the head: long, and a bent back',
            'Too far left or right: wide, and a twisted swing',
            'Too low: a rushed, cramped swing',
            'Aim: up and a little in front, toward the right',
          ],
        },
      },
      { say: 'Here is a quick test. Have her toss and NOT swing. Where should it land? About a racquet’s length in front of her front foot, a little to the right.' },
      { say: 'Ten tosses with no swing, and a racquet laid on the ground where it should land, give her a target she can see. It is the cheapest drill in tennis.' },
      { say: 'Cue the toss arm, not the hand: “Lift, don’t flick.” The arm rises straight and the fingers open late, so the ball does not spin off the side.' },
      {
        check: {
          ask: 'A server’s balls keep hitting the net, and you notice her toss drifts well out in front. What do you fix first?',
          replies: ['Her grip', 'Her toss: up, and less far in front', 'Her follow-through', 'Her footwork after the serve'],
          right: 1,
          why: 'A toss far in front pulls contact forward and down, so the ball goes into the net. Fix the toss and the swing often fixes itself.',
        },
      },
      { say: 'Second fault: no rhythm. The player tosses, waits, then swings. Toss and swing should start together and flow, like a throw.' },
      { say: 'Cue it with counting: “One” as both arms go down, “two” as both rise, “three” on the hit. Say it out loud with her at first.' },
      { say: 'Third fault: the foot fault. The rule: before contact, the server may not touch the baseline or the court inside it with either foot.' },
      { say: 'Club players foot-fault all the time without knowing. Film the feet once. It is a free point she is giving away, and a habit to fix early.' },
      {
        say: 'Now the second serve. It needs margin: spin pulls the ball down into the box, so she can swing fully and still land it.',
        board: {
          title: 'A second serve she can trust',
          lines: [
            'Continental grip, always',
            'Slice: brush the side of the ball, curves away',
            'Kick: brush up the back, bounces high',
            'Swing as fast as the first serve, just more spin',
            'Never “push” it in: a slow swing breaks under nerves',
          ],
        },
      },
      { say: 'The worst second serve is a slow push. It feels safe in practice, and it is the first thing to fail when a match gets tight.' },
      {
        say: 'And measure it. Two numbers tell you almost everything about a serve.',
        board: {
          title: 'Two serve numbers',
          lines: [
            'First-serve %: first serves in ÷ points served',
            'Double-fault %: double faults ÷ points served',
            'Club players: a first-serve % near 60 is solid',
            'Chart a set, practice, chart again',
          ],
        },
      },
      {
        check: {
          ask: 'Which second serve holds up best under pressure?',
          replies: ['A slow, flat push into the middle of the box', 'A full swing with slice or kick spin', 'The same flat serve as the first, just aimed lower', 'An underarm serve every time'],
          right: 1,
          why: 'Spin gives margin while the swing stays full and relaxed. A slow push tightens up when nerves arrive, and that is when doubles come.',
        },
      },
      {
        solve: {
          title: 'Double-fault percentage',
          prompt: 'You chart a player over one set. She serves 48 points and double-faults 6 times. What is her double-fault percentage?',
          answer: 12.5,
          tolerance: 0.1,
          unit: '%',
          accept: ['12.5%'],
          hints: ['Divide the double faults by the points served.', '6 ÷ 48 = 0.125. Now make it a percentage.'],
          solution: '6 ÷ 48 = 0.125, and 0.125 × 100 = 12.5%. About one point in eight is given away on her serve.',
          after: 'One point in eight is a lot. That number tells you where next week’s practice goes.',
        },
      },
      {
        explain: {
          ask: 'A player asks why you keep making her toss without swinging. Explain it so she wants to do the drill.',
          look: ['toss', 'contact', 'target', 'consistent', 'net'],
          model: 'Where the toss goes decides where you hit the ball. If it drifts, your swing has to chase it, and the ball goes into the net or long. Ten tosses at a target make it land in the same spot, so your swing can be the same every time.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A serve practice plan',
          kind: 'write',
          prompt: 'Your player double-faults 12% of points with a slow pushed second serve. Write a 20-minute serve practice for her, with the numbers you will track.',
          starter: 'Serve a lot until it gets better.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Works on the toss', uses: '\\btoss', flags: 'i' },
            { name: 'Adds spin to the second serve', uses: '\\b(spin|kick|slice)\\b', flags: 'i' },
            { name: 'Gives minutes', count: '\\b\\d+ minutes?\\b', min: 2, flags: 'i' },
            { name: 'Tracks a percentage', uses: '(%|percent)', flags: 'i' },
          ],
          hints: [
            'Start with toss targets and no swing, then add rhythm.',
            'Give the second serve its own block with slice or kick, swinging fully.',
            'Say how many minutes each block takes and that you will track double-fault % next match.',
          ],
          solution: 'For 4 minutes she tosses ten balls at a racquet on the ground, with no swing. For 4 minutes she serves with the count “one, two, three” for rhythm. For 8 minutes she hits only second serves with kick spin, swinging fully, aiming deep in the box. For the last 4 minutes she plays a game where she gets one serve only. We will track her double-fault percentage in her next match, aiming to go from 12% to under 8%.',
          review: 'A good plan works on the toss, builds rhythm, gives the second serve its own block with spin and a full swing, times each block, and tracks a serve number. Flag plans that only say “serve more.”',
          after: 'The one-serve game at the end is pressure on purpose. Practice the serve the way it will feel in a match.',
        },
      },
    ],
    recap: [
      'Most serve faults start with the toss: up and a little in front, at a target she can see.',
      'Toss and swing start together, like a throw; count “one, two, three” for rhythm.',
      'The second serve is a full swing with slice or kick spin, never a slow push.',
      'Track first-serve % and double-fault % before and after practice.',
    ],
    words: [
      { term: 'toss', means: 'the throw of the ball up for the serve, which decides where contact happens' },
      { term: 'foot fault', means: 'touching the baseline or the court inside it with a foot before contact on the serve' },
      { term: 'slice serve', means: 'a serve hit across the side of the ball so it curves away' },
      { term: 'kick serve', means: 'a serve hit up the back of the ball with topspin, so it bounces high' },
      { term: 'double fault', means: 'missing both the first and the second serve, losing the point' },
      { term: 'first-serve percentage', means: 'first serves in divided by points served' },
    ],
    homework: {
      deed: 'Chart one set of serving and plan a 20-minute serve practice from it',
      how: 'Watch a set, your own on video or a friend’s, or a pro match online. Chart each point served: first in, second in, or double fault. Work out first-serve % and double-fault %. Then write a 20-minute serve practice that targets the weaker number. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'coach301-7',
    title: 'From fed balls to live balls: drills that decide',
    minutes: 12,
    goals: [
      'Move a stroke from fed balls to live rallies in steps',
      'Build decisions into a drill so practice looks like a match',
      'Count ball touches and cut the time players stand still',
    ],
    steps: [
      {
        say: 'A player who hits a perfect fed forehand and misses it in a match is common. Fed balls teach the shape. Live balls teach the game.',
        board: {
          title: 'Lesson 7: Drills That Decide',
          lines: [
            'Closed to open: fed, then live',
            'Add a decision to every drill',
            'Count touches, cut the lines',
            'Score it, so it matters',
          ],
        },
      },
      { say: 'In COACH 202 you met blocked and random practice. Blocked: the same shot again and again. Random: the shots mixed, as in a game.' },
      { say: 'Blocked practice looks better during the session. Random practice is what sticks a week later. A coach must accept messier practice for that.' },
      {
        say: 'So step a stroke from closed to open, one rung at a time, and climb only when she makes most of them.',
        board: {
          title: 'The ladder from fed to live',
          lines: [
            '1. Fed from the basket, same spot each time',
            '2. Fed to two spots she does not know in advance',
            '3. Coach rallies with her, cooperative',
            '4. Player against player, cooperative, then scored',
            '5. Play points that start with that shot',
          ],
        },
      },
      {
        check: {
          ask: 'Your player makes 9 of 10 fed forehands but misses half in matches. What is your next step?',
          replies: ['Feed her another 200 forehands from the same spot', 'Feed to two spots she cannot predict, then rally live', 'Change her grip', 'Tell her to try harder in matches'],
          right: 1,
          why: 'She has the shape. Now she needs to read and move. Unpredictable feeds, then live rallies, carry the stroke into the match.',
        },
      },
      { say: 'Next, add a decision. Every match shot is a choice: where, how hard, how high. A drill with no choice trains half the skill.' },
      {
        say: 'Simple rules turn a rally into a decision drill.',
        board: {
          title: 'Rules that add a decision',
          lines: [
            'Crosscourt until a short ball, then change line',
            'Deep past the service line = 1 point, short = 0',
            'Any ball above the shoulder must be hit high and deep',
            'Coach calls a target as the ball crosses the net',
          ],
        },
      },
      { say: 'Watch what happens: the player has to look at the ball early to decide. Decisions sharpen her eyes for free.' },
      { say: 'Now touches. A line of eight players waiting for one feed is the most common waste in tennis. Count how often each player actually hits.' },
      {
        solve: {
          title: 'Touches in ten minutes',
          prompt: 'In a crosscourt rally drill, each player hits once every 4 seconds. How many balls does each player hit in a 10-minute block?',
          answer: 150,
          unit: 'hits',
          hints: ['Turn 10 minutes into seconds first.', '600 seconds ÷ 4 seconds per hit.'],
          solution: '10 minutes = 600 seconds. 600 ÷ 4 = 150 hits each. In a line of eight with one feed every 4 seconds, each player hits about once every 32 seconds: about 19 hits.',
          after: 'One hundred fifty against about nineteen. That is why coaches break lines into pairs.',
        },
      },
      { say: 'Score it. A rally drill with a score feels like a match: a little pressure, a little fun. Keep the scoring short, games to 7 or 11.' },
      { say: 'And watch the quality. If makes fall below about half, the drill is too hard. Step down a rung, then climb again.' },
      {
        say: 'Put it together and every good live drill has the same four parts.',
        board: {
          title: 'A good live drill',
          lines: [
            'Everyone hitting: pairs or small groups',
            'A rule that forces a choice',
            'A short score: games to 7 or 11',
            'A step down ready if makes fall below half',
          ],
        },
      },
      { say: 'Other racket sports work the same way. A pickleball dink rally scored to 11 is a decision drill too: soft, short, and waiting for a ball to attack.' },
      {
        check: {
          ask: 'You run a live drill and players make only 3 rallies in 10. What do you do?',
          replies: ['Keep going; they will figure it out', 'Step down a rung, for example to cooperative rallies, then climb again', 'Stop and lecture on technique for ten minutes', 'Move them to the full-court match'],
          right: 1,
          why: 'A drill with constant misses teaches failure, not the stroke. Step down until most rallies work, then add the challenge back.',
        },
      },
      {
        lab: {
          title: 'Turn a line drill into a live drill',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has drawn a drill from a club’s schedule. Help me fix it.',
          steps: [
            {
              do: 'Read the drill',
              see: 'Eight players, two courts, but all in one line on court 1. Each in turn takes a fed forehand from Jasper, then walks to the back. Twenty minutes.',
            },
            {
              do: 'Count the touches',
              ask: 'About how often does each player hit?',
              replies: ['Every 4 seconds', 'Once every half minute or so', 'Every 10 seconds'],
              right: 1,
              why: 'One feed every 4 seconds, shared by eight, is one hit each about every 32 seconds. Most of the twenty minutes is standing.',
            },
            {
              do: 'Redesign it',
              ask: 'Which redesign keeps the skill and fixes the waste?',
              replies: ['Four pairs rallying crosscourt, two pairs on each court, scored to 7', 'The same line, but faster feeds', 'Two lines instead of one'],
              right: 0,
              why: 'Two crosscourt pairs on each court put all eight to work, live. Scoring to 7 adds pressure, and the crosscourt rule keeps the focus on the forehand.',
            },
            {
              do: 'Add a decision',
              see: 'Jasper writes the rule: crosscourt until a ball lands short of the service line, then go down the line. The players start watching the depth of each ball.',
            },
          ],
          record: 'In your own words: what changed for the players between the old drill and the new one?',
          after: 'The drill was not bad because of the forehand. It was bad because of the waiting. Always count the touches.',
        },
      },
      {
        note: {
          prompt: 'Write the five rungs from fed to live in your own words, and one rule that adds a decision.',
          example: 'Same-spot feed, mixed feed, coach rally, player rally, points. Rule: crosscourt until short, then change line.',
        },
      },
      { pause: PAUSE },
      { say: 'Write one drill now, built the way we built Jasper’s.' },
      {
        code: {
          title: 'A drill that decides',
          kind: 'write',
          prompt: 'Write a 10-minute live drill for four players on one court: the setup, the rule that adds a decision, the scoring, and how you step down if it is too hard.',
          starter: 'Players line up and I feed them balls.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Uses pairs or the half-courts', uses: '\\b(pairs?|half[- ]courts?|two on two|crosscourt)\\b', flags: 'i' },
            { name: 'Has a rule that adds a decision', uses: '\\b(until|if|when|then)\\b', flags: 'i' },
            { name: 'Has a score', uses: '\\b(score|points?|to \\d+|game to)\\b', flags: 'i' },
            { name: 'Says how to step down', uses: '\\b(step down|easier|cooperative|too hard)\\b', flags: 'i' },
            { name: 'No waiting line', lacks: '\\bline up\\b', flags: 'i' },
          ],
          hints: [
            'Put two pairs on the court, each rallying crosscourt in its own half.',
            'Add a rule such as “crosscourt until a short ball, then down the line,” and score games to 7.',
            'Say what you do if fewer than half the rallies work: step down to cooperative rallies.',
          ],
          solution: 'Two pairs rally crosscourt, each in its own half-court, for 10 minutes. The rule: keep it crosscourt until a ball lands short of the service line, then hit down the line and play the point out. Each pair plays games to 7, and the winners swap partners. If fewer than half the rallies get past four hits, I step down to cooperative rallies with no score for two minutes, then bring the rule back.',
          review: 'Look for everyone hitting at once, a rule that forces a choice, a short score, and a plan to step down if it is too hard. Flag drills with players waiting in a line.',
          after: 'Everyone hits, everyone decides, and it is a game. That is a drill players ask to play again.',
        },
      },
    ],
    recap: [
      'Fed balls teach the shape; live balls teach the game. Climb from fed to live one rung at a time.',
      'Random practice looks messier but sticks better than blocked practice.',
      'Add a decision to every drill with a simple rule, and score it.',
      'Count touches: pairs rallying crosscourt beat a line of eight by many times.',
    ],
    words: [
      { term: 'closed drill', means: 'a drill where the ball comes the same way each time, with no decision to make' },
      { term: 'open drill', means: 'a drill where the ball and the choice change, as in a match' },
      { term: 'live ball', means: 'a ball played in a rally rather than fed from a basket' },
      { term: 'touches', means: 'the number of times each player actually hits the ball in a drill' },
      { term: 'decision drill', means: 'a drill with a rule that makes the player choose where or how to hit' },
    ],
    homework: {
      deed: 'Redesign a drill so everyone hits more, and count the touches before and after',
      how: 'Find a drill from a practice you have seen, a coaching video online, or your own memory. Estimate how many balls each player hits in 10 minutes. Redesign it with pairs or small groups, a decision rule and a score. Work out the new touch count. Write both versions on one page. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'coach301-8',
    title: 'Doubles and pickleball on the practice court',
    minutes: 13,
    goals: [
      'Run doubles drills that train the poach, the middle and the lob',
      'Coach a pair through signals and a between-point talk',
      'Carry the same teaching into pickleball: the kitchen, the drop and the dink',
    ],
    steps: [
      {
        say: 'In lesson 3 you drew doubles on the board. Today it goes on court, where partners forget everything they agreed the moment the ball comes.',
        board: {
          title: 'Lesson 8: Doubles in Practice',
          lines: [
            'Drills for the net player: the poach',
            'Drills for the middle and the lob',
            'Signals and the ten-second talk',
            'Pickleball: the same coaching, a smaller court',
          ],
        },
      },
      { say: 'Most club doubles players stand still at the net. The first drill job is to make the net player move, and to make it feel safe to miss.' },
      {
        say: 'Here are three drills that every doubles coach uses in some form.',
        board: {
          title: 'Three doubles drills',
          lines: [
            'Poach drill: crosscourt rally, net player crosses on a signal',
            'Middle drill: feed between the pair, they call it',
            'Two up, two back: volleyers vs. lobbers, scored',
            'Each ends in live points',
          ],
        },
      },
      { say: 'The poach drill: two players rally crosscourt from the baseline. When you call “now,” the net player crosses and volleys into the open middle.' },
      { say: 'Then take your call away. She must read it herself: a low, slow crosscourt ball is the one to take. Reading is the real skill.' },
      {
        check: {
          ask: 'Your net player poaches, and the opponent passes her down the line every time. What is the most likely fix?',
          replies: ['Never poach again', 'Cross later, after the opponent commits to her shot', 'Stand closer to the sideline', 'Poach on every ball'],
          right: 1,
          why: 'Crossing too early shows the move, and the opponent hits behind her. Crossing as the opponent swings, not before, keeps the poach hidden.',
        },
      },
      { say: 'The middle drill: feed balls between the pair and make them call. Use the lesson 3 rule, “forehand takes the middle,” and make them call it.' },
      { say: 'Two up, two back: the pair at the net volleys, the pair at the baseline lobs and drives. Score it to 11. It trains the overhead and the retreat.' },
      {
        say: 'Signals are the other half. Before a point, the net player shows her partner a hand behind her back.',
        board: {
          title: 'Common signals and the talk',
          lines: [
            'Closed fist: I stay. Open hand: I poach',
            'Partner says “yes” so both know',
            'Between points: ten seconds, one plan',
            '“Same again” after a won point',
            '“What changes?” after a lost one',
          ],
        },
      },
      { say: 'Coach the talk itself. Many pairs say nothing, or argue. Give them the words: one plan, ten seconds, then play.' },
      {
        say: 'Now pickleball, the fastest-growing racket sport in the U.S. Most of what you know carries over, with a few new rules.',
        board: {
          title: 'Pickleball for a tennis coach',
          lines: [
            'Court 20 by 44 feet; usually doubles',
            'Serve underhand, contact below the waist',
            'Two-bounce rule: serve and return must bounce',
            'Kitchen: no volley within 7 feet of the net',
            'Third-shot drop: a soft shot into the kitchen',
          ],
        },
      },
      { say: 'Tennis players make one mistake above all in pickleball: they hit everything hard. The game is won by the soft shot, the drop and the dink.' },
      { say: 'Teach the kitchen rule clearly: a player may stand in it, but may not volley there, and her momentum must not carry her into it after a volley.' },
      {
        check: {
          ask: 'In pickleball, what is the third-shot drop for?',
          replies: ['To end the point with a smash', 'To land soft in the kitchen so the serving team can move up to the net', 'To serve again', 'To lob over both opponents'],
          right: 1,
          why: 'The two-bounce rule keeps the serving team back. A soft drop into the kitchen gives them time to come forward to the line.',
        },
      },
      {
        lab: {
          title: 'Coach a pair between points',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has charted a doubles pair for six points. Read it and coach them.',
          steps: [
            {
              do: 'Read the chart',
              see: 'Six points: three lost on balls down the middle, one lost on a lob over the net player, two won on poaches. Neither player spoke between points.',
            },
            {
              do: 'Find the biggest leak',
              ask: 'Where are they losing most?',
              replies: ['The middle', 'The lob', 'The serve'],
              right: 0,
              why: 'Three of six points went down the middle with no call. That is the first thing to fix, before anything technical.',
            },
            {
              do: 'Give them one plan',
              ask: 'What do you tell them at the changeover?',
              replies: ['“Middle is the forehand’s, call it early, every time.”', '“Play better.”', '“Poach on every ball.”'],
              right: 0,
              why: 'One rule, one call, said in ten seconds. They can do it on the next point without thinking.',
            },
            {
              do: 'Watch the next six points',
              see: 'Two balls come down the middle. Both are called and won by the forehand player. They start saying “same again” after points.',
            },
          ],
          record: 'In your own words: why fix the middle before the lob?',
          after: 'The chart told you where to look. One plan, said in ten seconds, changed the next six points.',
        },
      },
      {
        explain: {
          ask: 'A tennis player tries pickleball and keeps losing at the net. Explain what you would teach her first and why.',
          look: ['soft', 'kitchen', 'dink', 'drop', 'patience'],
          model: 'She is hitting hard from the baseline, as in tennis. I would teach the soft game first: the dink into the kitchen and the third-shot drop. Pickleball points are won by patience at the kitchen line, waiting for a high ball to attack.',
        },
      },
      { pause: PAUSE },
      { say: 'Now plan a practice for a real pair, the way you just coached Jasper’s.' },
      {
        code: {
          title: 'A doubles practice',
          kind: 'write',
          prompt: 'Write a 30-minute doubles practice for four club players who never poach and never talk. Name the drills, the minutes and the signals you will teach.',
          starter: 'We will just play some sets.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Has a poach drill', uses: '\\bpoach', flags: 'i' },
            { name: 'Teaches a signal or a call', uses: '\\b(signal|fist|open hand|call)\\b', flags: 'i' },
            { name: 'Gives minutes', count: '\\b\\d+ minutes?\\b', min: 2, flags: 'i' },
            { name: 'Ends in live points', uses: '\\b(points|play|game|scored?)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a poach drill on your call, then without it.',
            'Teach the fist and open-hand signals and the ten-second talk.',
            'Give minutes to each block and finish with live scored points.',
          ],
          solution: 'For 10 minutes we run the poach drill: a crosscourt rally, and the net player crosses when I call “now.” Then I stop calling and she reads the ball herself. For 8 minutes we feed balls down the middle and the pair must call each one. For 4 minutes I teach signals: a closed fist to stay, an open hand to poach, and the partner says yes. For the last 8 minutes they play scored points using a signal before every serve.',
          review: 'A good plan trains the poach with a fading call, practices calling the middle, teaches simple signals, times the blocks and ends in live points. Flag plans that just play sets.',
          after: 'Notice the call fades: first you say “now,” then they read it. That is how a drill hands the decision to the player.',
        },
      },
    ],
    recap: [
      'Train the poach with your call first, then take the call away so the player reads the ball.',
      'Feed the middle until the pair calls every ball; run two up, two back for the lob and the overhead.',
      'Teach signals and a ten-second plan between points: “same again” or “what changes?”',
      'Pickleball rewards the soft game: the kitchen, the dink and the third-shot drop.',
    ],
    words: [
      { term: 'poach', means: 'the net player crossing to volley a ball meant for her partner' },
      { term: 'two up, two back', means: 'a doubles drill of one pair at the net against one pair at the baseline' },
      { term: 'kitchen', means: 'pickleball’s non-volley zone, 7 feet from the net on each side' },
      { term: 'two-bounce rule', means: 'in pickleball, the serve and the return must each bounce before anyone volleys' },
      { term: 'third-shot drop', means: 'a soft pickleball shot into the kitchen that lets the serving team reach the net' },
      { term: 'dink', means: 'a soft pickleball shot from near the kitchen line that lands in the opponent’s kitchen' },
    ],
    homework: {
      deed: 'Chart six doubles points and write the one plan you would give the pair',
      how: 'Watch a doubles match, live at a park or a club, or a tennis or pickleball match online. Chart six points: how each was won or lost, and whether the pair spoke. Find the biggest leak and write the one plan you would give them in ten seconds. 25 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'coach301-9',
    title: 'A new private client: intake, plan and follow-up',
    minutes: 13,
    goals: [
      'Run an intake with a new adult client: goals, level, health and schedule',
      'Turn the intake into a four-lesson plan with a measure of progress',
      'Write a follow-up email that keeps the client coming back',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now you are a club pro. A new client has booked a lesson, and how you handle the first hour decides whether she books a second.',
        board: {
          title: 'Lesson 9: A New Private Client',
          lines: [
            'The intake: five questions',
            'A quick assessment on court',
            'A four-lesson plan with a measure',
            'The follow-up email',
          ],
        },
      },
      { say: 'Meet the client. Dana is 42, played in college, stopped for fifteen years, and wants to join her club’s league in the spring.' },
      {
        say: 'Before she hits a ball, ask. Most clubs use a short intake form, on paper or in their booking app. These are the questions that matter.',
        board: {
          title: 'The intake',
          lines: [
            '1. What do you want from tennis? By when?',
            '2. How much have you played, and recently?',
            '3. Any injuries, pain or health limits?',
            '4. How often can you play or practice?',
            '5. What do you enjoy, and what do you dread?',
          ],
        },
      },
      { say: 'Question three is about safety, and your job there is to listen and refer, not to diagnose. You are a coach, not a doctor or a physical therapist.' },
      { say: 'Dana says her elbow aches after hitting. You do not name the cause. You suggest a doctor or physical therapist, and keep today easy.' },
      {
        check: {
          ask: 'A client tells you her shoulder hurts when she serves. What is the right response?',
          replies: ['Tell her it is rotator cuff tendinitis and give her exercises', 'Suggest she see a doctor or physical therapist, and skip serves today', 'Tell her to play through it', 'Cancel all her future lessons'],
          right: 1,
          why: 'Pain is for a licensed professional to assess. You adjust the session and refer. Naming a diagnosis is outside a coach’s scope.',
        },
      },
      { say: 'Then the assessment: ten minutes of rallying, a few serves, a few volleys. You are watching, not correcting yet. Note one strength and two needs.' },
      { say: 'Many U.S. clubs describe level with the USTA’s NTRP scale, from 1.5 up to 7.0. Others use UTR. Either gives you a shared word for her level.' },
      {
        say: 'Turn what you saw into a plan she can see, with one number to track.',
        board: {
          title: 'Dana’s four-lesson plan',
          lines: [
            'Strength: solid forehand. Needs: second serve, net play',
            'L1: rally and serve toss; L2: second serve spin',
            'L3: volleys and the approach; L4: doubles points',
            'Measure: second serves in, out of 20',
            'Practice between lessons: 15 minutes of serves',
          ],
        },
      },
      { say: 'Give her the measure on day one. Hers is second serves in, out of twenty. When it moves, she sees her money working.' },
      { say: 'Then the business side. Know the club’s rates, its cancellation policy, often 24 hours, and how lessons are booked and paid. Say them plainly.' },
      { say: 'Most clubs ask coaches to hold a certification, such as from the USPTA or PTR, and to keep CPR and first aid current. Ask yours what it requires.' },
      {
        check: {
          ask: 'Which is the best measure to track for a client whose goal is a reliable second serve?',
          replies: ['How tired she feels', 'Second serves in, out of 20, each lesson', 'Her NTRP rating every week', 'How many balls you fed'],
          right: 1,
          why: 'A count of second serves in is simple, tied to her goal, and quick to repeat. Ratings move slowly and say little week to week.',
        },
      },
      {
        say: 'Last, the follow-up email, sent the same day. It is what turns one lesson into a season.',
        board: {
          title: 'A follow-up email',
          lines: [
            'Thank her, and one thing she did well',
            'What you worked on and her number today',
            'One thing to practice before next time',
            'The next lesson: date, time, what we will do',
            'Short: five or six sentences',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five intake questions in your own words, and what you would do if a client mentions pain.',
          example: 'Goal, history, injuries, schedule, likes. Pain: listen, keep it easy, refer to a doctor or PT.',
        },
      },
      {
        code: {
          title: 'The follow-up email to Dana',
          kind: 'write',
          prompt: 'Write Dana’s follow-up email after her first lesson. Thank her, name her number, give one thing to practice, and set the next lesson.',
          starter: 'Hey, good lesson. See you.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Five sentences or more', sentences: [5, null] },
            { name: 'Greets her by name', uses: '^(Hi|Hello|Dear) Dana', flags: 'i' },
            { name: 'Thanks her', uses: '\\bthank', flags: 'i' },
            { name: 'Gives her number out of 20', uses: '\\b\\d+ (of|out of) 20\\b', flags: 'i' },
            { name: 'Sets the next lesson with a day', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\\b' },
            { name: 'Mentions seeing a doctor or PT about the elbow', uses: '\\b(doctor|physical therapist|PT)\\b' },
          ],
          hints: [
            'Open with “Hi Dana,” thank her, and name one thing she did well.',
            'Give her number today, for example “9 out of 20 second serves in,” and one thing to practice.',
            'Set the next lesson by day and time, and remind her kindly to have the elbow checked by a doctor or PT.',
          ],
          solution: 'Hi Dana,\n\nThank you for today. Your forehand is still a real weapon, and it came back fast. We worked on your serve toss and second serve, and you landed 9 out of 20 second serves. Before next time, toss ten balls at a target without swinging, three times this week. Please do have that elbow checked by a doctor or PT before you play much more. Our next lesson is Thursday at 6 PM, when we will add spin to the second serve.\n\nSee you then,\nCoach',
          review: 'Look for a warm opening by name, one specific strength, the number tracked, one practice task, a gentle referral about the elbow, and the next lesson set. Flag emails that diagnose the elbow or say nothing concrete.',
          after: 'Six sentences, all useful. Clients keep emails like that, and they come back.',
        },
      },
    ],
    recap: [
      'Start with an intake: goals, history, injuries, schedule, and what she enjoys.',
      'For pain, listen, adjust the session and refer to a doctor or PT. Never diagnose.',
      'Assess before you correct, then give a four-lesson plan with one number to track.',
      'Send a short follow-up the same day: thanks, her number, one task, the next lesson.',
    ],
    words: [
      { term: 'intake', means: 'the first questions a coach asks a new client about goals, history, health and schedule' },
      { term: 'NTRP', means: 'the USTA’s National Tennis Rating Program, a level scale from 1.5 to 7.0' },
      { term: 'UTR', means: 'Universal Tennis Rating, a rating calculated from match results' },
      { term: 'scope of practice', means: 'what a professional is trained and allowed to do; a coach refers pain to a licensed clinician' },
      { term: 'cancellation policy', means: 'the club’s rule for how late a lesson can be canceled without paying, often 24 hours' },
    ],
    homework: {
      deed: 'Run a five-question intake with a real player and write a four-lesson plan',
      how: 'Ask a friend or family member who plays any racket sport the five intake questions. Watch them hit for 10 minutes if you can, or ask them to describe their game. Write one strength, two needs, a four-lesson plan and one number to track. If they mention pain, write that you would refer them, and do not diagnose. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'coach301-10',
    title: 'A junior clinic: balls, courts, safety and parents',
    minutes: 13,
    goals: [
      'Match court size and ball to a child’s age with the red, orange and green stages',
      'Run a junior clinic in stations with the safety rules youth programs require',
      'Tell parents what their child did and what comes next',
    ],
    steps: [
      {
        say: 'Today you run the Saturday junior clinic: sixteen children, ages 7 to 10, two courts, you and Jasper, ninety minutes.',
        board: {
          title: 'Lesson 10: The Junior Clinic',
          lines: [
            'Red, orange, green: the right ball and court',
            'Stations, not lines',
            'Safety: screening, two adults, weather, water',
            'A word to parents at pickup',
          ],
        },
      },
      { say: 'In lesson 1 you shrank the game for a beginner. U.S. youth tennis does that by stages, with a ball and a court for each age.' },
      {
        say: 'These are the USTA’s youth stages. Ages are a guide; move a child up when she can rally and serve on her stage.',
        board: {
          title: 'Youth stages in the U.S.',
          lines: [
            'Red ball: about 8 and under, 36-foot court',
            'Orange ball: about 9 and 10, 60-foot court',
            'Green ball: about 10 and up, the full 78-foot court',
            'Then the yellow ball',
            'Move up by skill, not by birthday',
          ],
        },
      },
      {
        check: {
          ask: 'A 7-year-old who has never played joins your clinic. Which setup fits?',
          replies: ['A yellow ball on the full court', 'A red ball on a 36-foot court', 'A green ball on a 60-foot court', 'A pickleball paddle and ball'],
          right: 1,
          why: 'A red ball is slower and bounces lower, and the 36-foot court is her size. She can rally on day one, which is what keeps her coming.',
        },
      },
      { say: 'Next, lines. A line of sixteen children waiting for one feed loses them in five minutes. Children need to hit, and they need to play.' },
      { say: 'Now split sixteen children into groups of four. Four groups, four stations, eight minutes each, then rotate on a whistle.' },
      {
        solve: {
          title: 'How long is the station block?',
          prompt: 'Sixteen children in groups of four rotate through every station once. Each station lasts 8 minutes, and moving between stations takes 1 minute each time. How many minutes is the block, counting three moves?',
          answer: 35,
          unit: 'minutes',
          hints: ['Sixteen in groups of four is four groups, so four stations.', '4 stations × 8 minutes, plus 3 moves × 1 minute.'],
          solution: '16 ÷ 4 = 4 groups, so 4 stations. 4 × 8 = 32 minutes at stations, plus 3 moves of 1 minute = 35 minutes.',
          after: 'Thirty-five minutes. That leaves time for a warm-up game and a finishing game in ninety.',
        },
      },
      { say: 'Write the plan on one card and keep it in your pocket. Children notice a coach who knows what comes next, and so do their parents.' },
      {
        say: 'Before any child arrives, the safety work. Youth programs in the U.S. expect it, and it protects the children and you.',
        board: {
          title: 'Safety for a junior clinic',
          lines: [
            'Background screening and SafeSport training',
            'No adult alone with a child, out of sight',
            'Emergency plan: phone, address, first aid kit',
            'Water breaks; shorten play in high heat',
            'Lightning: thunder heard, everyone indoors',
          ],
        },
      },
      { say: 'USTA programs call this Safe Play: a background check and SafeSport training for adults working with juniors. Check what your program requires.' },
      { say: 'The two-adult rule matters most at the edges: the bathroom trip, the child picked up late. Keep any one-on-one moment observable and interruptible.' },
      { say: 'Weather: when thunder roars, go indoors. Wait 30 minutes after the last thunder before going back out. A tennis court is no shelter.' },
      {
        check: {
          ask: 'The clinic ends and one child’s parent is twenty minutes late. What do you do?',
          replies: ['Drive the child home yourself', 'Wait in an open, visible place, with another adult if you can, and call the parent', 'Leave the child on the bench and go', 'Wait alone with the child in the locked clubhouse'],
          right: 1,
          why: 'Stay visible and keep another adult near if you can. Never drive a child home alone or wait behind closed doors. Call the parent and follow your program’s policy.',
        },
      },
      { say: 'At each station, think games, not drills: “keep it going” rallies, a serving target, a footwork course. Children practice more when they play.' },
      {
        lab: {
          title: 'Lay out the stations',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper has drawn two courts. Place the four stations with me.',
          steps: [
            {
              do: 'Place station one',
              see: 'Red-ball rally: two pairs in mini-courts across the first court, counting their longest rally out loud. Jasper runs it.',
            },
            {
              do: 'Choose station two',
              ask: 'Which station keeps four seven-year-olds hitting the most?',
              replies: ['Serving at hoops with a basket of balls each', 'Waiting in a line for one feed from you', 'Listening to a talk about the rules'],
              right: 0,
              why: 'Each child has her own balls and a target. Nobody waits, and the hoops make a game of the serve.',
            },
            {
              do: 'Place stations three and four',
              see: 'Footwork course with cones and a split-step on a clap, and a “volley catch” game at the net. Each has its own balls and a coach’s eye.',
            },
            {
              do: 'Plan the water break',
              ask: 'It is 88°F and humid. When is the water break?',
              replies: ['Only at the end', 'Between every rotation, in the shade', 'When a child asks'],
              right: 1,
              why: 'Children get lost in play and often do not drink until they are very thirsty. A drink at every rotation, in the shade, is the simple rule.',
            },
          ],
          record: 'In your own words: how do the stations keep every child busy?',
          after: 'Four stations, every child hitting, a drink at every whistle. That is a clinic parents bring their children back to.',
        },
      },
      {
        say: 'At pickup, give each parent ten seconds: one thing their child did well, and one thing to try at home. Parents remember specifics.',
        board: {
          title: 'Ten seconds at pickup',
          lines: [
            '“Maya rallied eight in a row today!”',
            '“Try catching a ball on the bounce at home.”',
            'Specific, true, short',
            'Problems go in a private call, not at pickup',
          ],
        },
      },
      {
        explain: {
          ask: 'A parent asks why his 8-year-old uses a red ball and a small court when he wants her to play “real tennis.” Answer him.',
          look: ['slower', 'rally', 'size', 'move up', 'skill'],
          model: 'The red ball is slower and the court is her size, so she can rally and serve properly now instead of chasing balls. She learns real strokes faster this way. When she can rally and serve on this court, she moves up to orange, then green, then the yellow ball.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the clinic plan and the parent note, the two pages a program director asks every new coach for.' },
      {
        code: {
          title: 'The clinic plan and the parent note',
          kind: 'write',
          prompt: 'Write the plan for a 60-minute clinic for 12 children aged 8 to 10, and the short note you will send parents after it.',
          starter: 'The kids will play tennis for an hour.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Two paragraphs or more', paragraphs: [2, null] },
            { name: 'Uses stations or groups', uses: '\\b(stations?|groups? of)\\b', flags: 'i' },
            { name: 'Names the ball stage', uses: '\\b(red|orange|green) balls?\\b', flags: 'i' },
            { name: 'Plans water breaks', uses: '\\bwater\\b', flags: 'i' },
            { name: 'Gives minutes', count: '\\b\\d+ minutes?\\b', min: 2, flags: 'i' },
          ],
          hints: [
            'Choose the ball: orange for 9- and 10-year-olds is a good fit, red for the youngest.',
            'Use three groups of four rotating through stations, with a water break at each rotation.',
            'Put the parent note in its own paragraph: what they did, and one thing to try at home.',
          ],
          solution: 'Plan: 8 minutes of a warm-up game. Then three groups of four rotate through three stations of 10 minutes each, using orange balls on 60-foot courts: rally pairs, serving at hoops, and a footwork course. Water break at every rotation. We finish with 15 minutes of team games and 5 minutes of cool-down and goodbyes.\n\nParents: today your children worked on rallying and serving with orange balls. Most rallied five in a row by the end. At home, try a game of catching a ball after one bounce. See you next Saturday!',
          review: 'Look for the right ball stage, small groups rotating through stations, timed blocks, water breaks and a parent note that is specific and kind. Flag plans with children waiting in a line.',
          after: 'Plan and note together. That is what a program director wants to see from a coach.',
        },
      },
    ],
    recap: [
      'U.S. youth stages: red ball on a 36-foot court, orange on 60 feet, green on the full 78; move up by skill.',
      'Run juniors in stations of games, with each child hitting, and a water break at every rotation.',
      'Safety: screening and SafeSport training, no unobserved one-on-one, an emergency plan, indoors when thunder roars.',
      'Give parents ten specific seconds at pickup; save problems for a private call.',
    ],
    words: [
      { term: 'red ball', means: 'the slowest youth ball, used on a 36-foot court, for about ages 8 and under' },
      { term: 'orange ball', means: 'a slower youth ball used on a 60-foot court, for about ages 9 and 10' },
      { term: 'green ball', means: 'a slightly slower ball used on the full court before the yellow ball' },
      { term: 'Safe Play', means: 'the USTA’s program of background screening and SafeSport training for adults working with juniors' },
      { term: 'observable and interruptible', means: 'the SafeSport standard that any one-on-one moment with a minor can be seen and joined by others' },
      { term: 'emergency action plan', means: 'a written plan for an emergency: who calls 911, the address, the first aid kit and the AED' },
    ],
    homework: {
      deed: 'Plan a 60-minute junior clinic with stations, safety and a parent note',
      how: 'Write a 60-minute clinic plan for 12 children: their ball stage, groups, three or four stations of games, minutes, and water breaks. Add a one-paragraph safety plan (adults present, the emergency number and address, weather). Then write the parent note. Look up your nearest youth tennis program online and compare. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'coach301-11',
    title: 'The high school team: lineup, match day and the chart',
    minutes: 13,
    goals: [
      'Set a lineup fairly with challenge matches and say how it works in writing',
      'Run match day: warm-up, the coaching you are allowed, and the chart',
      'Turn a match chart into next week’s practice',
    ],
    steps: [
      {
        say: 'Today you are the head coach of a high school team: fourteen players, two courts at school, a match on Thursday.',
        board: {
          title: 'Lesson 11: The School Team',
          lines: [
            'A fair lineup: the ladder and challenges',
            'Match day: warm-up, rules, coaching',
            'The chart: winners, errors, serve %',
            'From the chart to Monday’s practice',
          ],
        },
      },
      { say: 'High school match formats vary by state: how many singles and doubles positions, how matches are scored. Your state association publishes the rules.' },
      { say: 'Read them before the season, along with the rules on when a coach may talk to a player during a match. Those vary too.' },
      { say: 'In lesson 4 you met the ladder: players ranked by challenge matches. On a school team it keeps the lineup fair and out of arguments.' },
      {
        say: 'Write the ladder rules down and give them to players and parents on day one.',
        board: {
          title: 'Ladder rules, in writing',
          lines: [
            'A player may challenge one or two spots above',
            'Challenges are played at practice, one set',
            'Winner takes the higher spot',
            'Coach may set doubles pairs, and says why',
            'Behavior standards apply to the lineup too',
          ],
        },
      },
      {
        check: {
          ask: 'A parent says her daughter should play No. 2 singles, not No. 4. What is your best answer?',
          replies: ['Move her up to keep the parent happy', 'Point to the written ladder rules and how her daughter can challenge up', 'Tell the parent coaching decisions are none of her business', 'Bench the daughter for a match'],
          right: 1,
          why: 'Written rules take the argument out of it. The daughter has a fair, clear way to move up, and you have treated her like everyone else.',
        },
      },
      {
        say: 'Match day runs on a routine, so nerves have less room.',
        board: {
          title: 'Match-day routine',
          lines: [
            'Arrive early: lineup handed in, courts checked',
            'Team warm-up: moving, then hitting, 15 minutes',
            'Water and the heat or lightning plan ready',
            'Coach only within your state’s rules',
            'Shake hands; thank the officials and the other team',
          ],
        },
      },
      { say: 'In most high school matches players call their own lines. Teach honest calls: a ball you are not sure is out is in. That is part of your record.' },
      { say: 'While they play, chart one match at a time. A chart is the difference between “we played badly” and knowing exactly what lost the points.' },
      {
        say: 'Keep the chart simple enough to fill in live.',
        board: {
          title: 'A simple match chart',
          lines: [
            'Winner: a shot the opponent could not touch',
            'Forced error: a miss under real pressure',
            'Unforced error: a miss on a ball she could handle',
            'First serves in, out of points served',
            'Where errors happened: forehand, backhand, net',
          ],
        },
      },
      {
        solve: {
          title: 'Where were the points lost?',
          prompt: 'Your No. 3 singles player lost 52 points in her match. Your chart shows 31 of them were her unforced errors. What percentage of her lost points were unforced errors? Round to the nearest whole percent.',
          answer: 60,
          tolerance: 0.6,
          unit: '%',
          accept: ['60%'],
          hints: ['Divide unforced errors by the points she lost.', '31 ÷ 52 ≈ 0.596. Now make it a percentage and round.'],
          solution: '31 ÷ 52 ≈ 0.596, which is about 60%. She lost six points in ten by her own errors, not to her opponent’s shots.',
          after: 'Six in ten. She did not lose to a better player as much as to her own errors. That is good news: it is fixable.',
        },
      },
      {
        check: {
          ask: 'The chart shows most of her unforced errors came off the backhand when trying to hit winners down the line. What goes into Monday’s practice?',
          replies: ['More serves', 'Backhand crosscourt rallies with a rule: down the line only off a short ball', 'A day off', 'Running laps for losing'],
          right: 1,
          why: 'The chart names the shot and the choice. A crosscourt rule with a decision trains both, and running laps teaches nothing about backhands.',
        },
      },
      { say: 'Then tell the player what the chart says, privately and kindly. Start with what went well, then the one pattern, then the plan for Monday.' },
      { say: 'Many teams now keep charts and scores in a shared spreadsheet or a stats app. Either works if it is filled in every match, the same way.' },
      {
        lab: {
          title: 'Read Thursday’s chart',
          at: 1,
          intro: 'Come to the whiteboard. Jasper charted our No. 1 doubles team. Read it with me and decide Monday’s practice.',
          steps: [
            {
              do: 'Read the chart',
              see: 'Lost 6–3, 6–4. First serves in: 22 of 50. Double faults: 7. Volley errors: 4. Winners at the net: 9. Return errors: 6.',
            },
            {
              do: 'Find the biggest leak',
              ask: 'What cost this team most?',
              replies: ['Their net play', 'Their serve: 44% first serves and 7 double faults', 'Their returns'],
              right: 1,
              why: '22 of 50 is 44% first serves in, and seven double faults gave away seven points. Their net play actually won points.',
            },
            {
              do: 'Plan Monday',
              ask: 'Which block goes first in Monday’s practice?',
              replies: ['20 minutes of second serves with spin, then a one-serve game', '20 minutes of volleys', 'A fitness test'],
              right: 0,
              why: 'Fix the biggest leak first. Second serves with spin, then a game with one serve only, trains the serve under pressure.',
            },
          ],
          record: 'In your own words: what did the chart show that the score did not?',
          after: 'The score said they lost. The chart said why, and what to practice. Keep every chart for the season.',
        },
      },
      {
        explain: {
          ask: 'A player asks why you chart her matches instead of just watching. Explain it in plain words.',
          look: ['points', 'errors', 'pattern', 'practice', 'proof'],
          model: 'Watching, I remember the big moments and forget most points. The chart counts every point, so it shows the pattern, like where your errors come from. Then we practice the thing that actually lost you points, and the next chart shows whether it worked.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the lineup message. A clear message before the match saves you a dozen hard conversations after it.' },
      {
        code: {
          title: 'The lineup message',
          kind: 'write',
          prompt: 'Write the message to players and parents that sends Thursday’s lineup, explains how the ladder works, and gives the time to arrive.',
          starter: 'Lineup is up. Dont complain.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names the ladder or challenges', uses: '\\b(ladder|challeng)', flags: 'i' },
            { name: 'Gives an arrival time', uses: '\\b\\d{1,2}(:\\d{2})? ?(AM|PM|a\\.m\\.|p\\.m\\.)', flags: 'i' },
            { name: 'Says Thursday', uses: '\\bThursday\\b' },
            { name: 'Tells them how to raise a question privately', uses: '\\b(privately|in private|talk to me|email me|call me|come see me)\\b', flags: 'i' },
            { name: 'No “complain”', lacks: '\\bcomplain', flags: 'i' },
          ],
          hints: [
            'Open with the match: who, where, and the arrival time.',
            'Explain the ladder in one or two sentences: challenges at practice, winner takes the higher spot.',
            'Close by inviting questions privately, by email or after practice.',
          ],
          solution: 'Hi team and families, Thursday’s match is at home against Westfield. Please arrive by 3:15 PM for the warm-up. The lineup is posted on the team page and follows our ladder. Any player may challenge one or two spots above at practice, and the winner of the set takes the higher spot. If you have a question about the lineup, please email me or talk to me privately after practice. Let’s compete hard and play with honest calls.',
          review: 'A good message gives the match, the arrival time, how the lineup was set by the ladder, and a private way to raise a concern, in a calm tone. Flag messages that dismiss questions.',
          after: 'Clear rules and a private door for questions. That message prevents most of the parent emails you would otherwise get.',
        },
      },
    ],
    recap: [
      'Match formats and in-match coaching rules vary by state: read your state association’s rules first.',
      'Set the lineup by a written ladder with challenge matches, given to players and parents on day one.',
      'Chart matches: winners, forced and unforced errors, first serves in, and where the errors happen.',
      'Fix the biggest leak first, and tell the player the chart privately, starting with what went well.',
    ],
    words: [
      { term: 'lineup', means: 'the order of players in singles and doubles positions for a team match' },
      { term: 'challenge match', means: 'a practice set that decides whether a player moves up the ladder' },
      { term: 'winner', means: 'a shot the opponent could not touch' },
      { term: 'unforced error', means: 'a miss on a ball the player could have handled' },
      { term: 'forced error', means: 'a miss caused by the opponent’s pressure' },
      { term: 'state association', means: 'the body that sets high school sport rules in a U.S. state' },
    ],
    homework: {
      deed: 'Chart a full set of a real match and write the next practice from it',
      how: 'Watch a singles set, live or a full match video online. Chart every point for one player: winners, forced errors, unforced errors, first serves in, and where errors happened. Work out her unforced-error share of lost points and first-serve %. Write a 30-minute practice that fixes the biggest leak. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'coach301-12',
    title: 'Other courts: pickleball, padel, badminton and squash',
    minutes: 13,
    goals: [
      'Name what carries over from tennis to four other racket sports, and what does not',
      'Teach a first session of a new racket sport to tennis players',
      'Announce a new program to members clearly and safely',
    ],
    steps: [
      {
        say: 'Your club manager has a request: members want pickleball and padel, and the school down the road wants badminton. Can you teach them?',
        board: {
          title: 'Lesson 12: Other Courts',
          lines: [
            'What carries over from tennis',
            'What each sport changes',
            'A first session for tennis players',
            'Announcing the program',
          ],
        },
      },
      { say: 'The good news: most of your coaching carries over. Ready position, the split step, watching contact, feeding, stations, the ladder, the chart.' },
      { say: 'What changes is the ball, the court, the serve, and above all the tempo. Learn the rules of each sport before you teach it, from its governing body.' },
      {
        say: 'Here is each sport in five lines.',
        board: {
          title: 'Four racket sports',
          lines: [
            'Pickleball: 20 × 44 ft, underhand serve, the kitchen',
            'Padel: doubles in a glass-walled 10 × 20 m court',
            'Badminton: a shuttle, net about 5 ft, overhead game',
            'Squash: indoor, ball off the front wall above the tin',
            'Same coach: feet, contact, decisions',
          ],
        },
      },
      { say: 'Padel is growing fast. The serve is underhand, after a bounce, hit at or below the waist, and after the bounce the ball may come off the walls.' },
      { say: 'Tennis players in padel swing too big. Teach a compact swing and patience with the walls: let the ball come off the back glass, then hit.' },
      {
        check: {
          ask: 'A strong tennis player keeps losing padel points by swinging hard at balls coming off the back wall. What do you teach first?',
          replies: ['Swing harder', 'Wait for the ball to come off the glass, then a compact, controlled shot', 'Never let the ball touch a wall', 'Serve overhand'],
          right: 1,
          why: 'Padel rewards control and patience. Letting the ball come off the glass gives time, and a compact swing keeps it low and in play.',
        },
      },
      { say: 'Badminton is an overhead game with a light shuttle. The wrist and forearm do more work, and footwork is short, quick lunges to the corners.' },
      { say: 'Squash is played in a closed court beside your opponent. Teach safety first: eyewear, and stopping play, a “let,” if a swing could hit someone.' },
      {
        check: {
          ask: 'What is the first safety rule you teach a new squash group?',
          replies: ['Hit as hard as you can', 'Wear protective eyewear and stop play rather than swing near your opponent', 'Stand as close to the front wall as possible', 'Keep your eyes closed on the serve'],
          right: 1,
          why: 'A squash ball can injure an eye, and players share a small closed space. Eyewear and the let rule prevent the worst injuries.',
        },
      },
      {
        say: 'A first session for tennis players in any of the four follows the plan you already know.',
        board: {
          title: 'A first session, any racket sport',
          lines: [
            'Five minutes of rules, with a demonstration',
            'Cooperative rallies: the soft or the safe shot first',
            'The serve, in pieces',
            'A game with one new rule at a time',
            'End with points, and a sign-up for next week',
          ],
        },
      },
      { say: 'Many clubs now share courts between sports. Check which lines are which before a session, and keep the two games’ balls apart.' },
      { say: 'Learn it yourself first. Take a lesson in the new sport or get its basic coaching certificate before you charge for teaching it.' },
      {
        lab: {
          title: 'Paddles, racquets and a shuttle',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has laid out a pickleball paddle, a padel racquet, a badminton racquet and a squash racquet.',
          steps: [
            {
              do: 'Pick up the padel racquet',
              see: 'Solid, with no strings: a perforated foam face and a wrist strap. Short handle. It wants a compact swing, more like a volley than a forehand.',
            },
            {
              do: 'Choose the grip for a badminton beginner',
              ask: 'Which grip do coaches often teach first for badminton?',
              replies: ['A “shake hands” grip, held loosely in the fingers', 'A fist clenched tight', 'A two-handed grip'],
              right: 0,
              why: 'A relaxed shake-hands grip lets the fingers and forearm snap the racquet. A tight fist kills the wrist action the shuttle needs.',
            },
            {
              do: 'Drop the shuttle',
              see: 'It turns cork first and slows sharply as it falls. Every shot slows down in the air, so players have more time than they think.',
            },
            {
              do: 'Choose a first game for tennis players new to pickleball',
              ask: 'Which game teaches the soft game fastest?',
              replies: ['Dink rallies at the kitchen line, scored to 11', 'Serve competitions only', 'Full-court singles'],
              right: 0,
              why: 'Dinking rallies force soft hands and patience, the two things tennis players lack in pickleball. Scoring makes it a game.',
            },
          ],
          record: 'In your own words: what carries over from tennis to these sports, and what must change?',
          after: 'Feet, eyes and decisions travel. The swing and the tempo change. Teach the change first.',
        },
      },
      {
        note: {
          prompt: 'For one of the four sports, write two things that carry over from tennis and two that change.',
          example: 'Pickleball: the split step and the ready position carry over. The underhand serve and the soft game change.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last, tell the members. A program announcement answers five questions, or the phone at the front desk will.',
        board: {
          title: 'A program announcement',
          lines: [
            'Who it is for, and the level',
            'When: day, time, how many weeks',
            'What to bring, and what is lent',
            'What it costs',
            'How and by when to sign up',
          ],
        },
      },
      { say: 'Post it where members already look: the club’s email list, its booking app and a sign by the courts. Say the same thing in all three.' },
      {
        code: {
          title: 'Announce a new program',
          kind: 'write',
          prompt: 'Write the club email announcing a four-week beginner pickleball or padel program for tennis members. Say who, when, what to bring, cost and how to sign up.',
          starter: 'New sport coming. Ask at the desk.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Names the sport', uses: '\\b(pickleball|padel)\\b', flags: 'i' },
            { name: 'Gives a day and a time', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)s?\\b.{0,40}\\d' },
            { name: 'Says what to bring', uses: '\\bbring\\b', flags: 'i' },
            { name: 'Gives the cost', uses: '\\$\\s?\\d+|\\bfree\\b', flags: 'i' },
            { name: 'Says how to sign up', uses: '\\b(sign up|register|book)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who it is for: tennis members new to the sport.',
            'Give the day and time, how many weeks, and what to bring: shoes, water, and a paddle if they have one.',
            'Give the cost and how to sign up, and end with a line that makes it sound fun.',
          ],
          solution: 'Dear members, we are starting a four-week beginner pickleball program for tennis players. It runs on Tuesdays from 6 to 7 PM on courts 5 and 6, starting March 4. Bring court shoes and water; we will lend paddles and balls. The cost is $60 for all four sessions. Sign up at the front desk or in the booking app by March 1, as places are limited to 16. Come learn the dink, the drop and the kitchen, and meet some new partners.',
          review: 'Look for the audience, the day and time, what to bring, the cost, how to sign up and a warm close. Flag announcements missing a time or a way to sign up.',
          after: 'Everything a member needs, in six sentences. Clear announcements fill programs.',
        },
      },
    ],
    recap: [
      'Feet, eyes, feeding, stations and decisions carry over; the ball, court, serve and tempo change.',
      'Padel and pickleball reward compact swings and patience; badminton is an overhead, wrist-and-forearm game.',
      'In squash, teach eyewear and the let rule first.',
      'Learn a new sport yourself before you charge to teach it, and announce programs with who, when, cost and sign-up.',
    ],
    words: [
      { term: 'padel', means: 'a doubles racket sport on a small court enclosed by glass and mesh walls, with an underhand serve' },
      { term: 'shuttlecock', means: 'the feathered or plastic projectile used in badminton, also called a shuttle or birdie' },
      { term: 'tin', means: 'the strip at the bottom of a squash front wall; a ball that hits it is out' },
      { term: 'let', means: 'a point replayed, as when play stops in squash to avoid hitting an opponent' },
      { term: 'governing body', means: 'the organization that writes a sport’s official rules' },
    ],
    homework: {
      deed: 'Learn the basic rules of a new racket sport and plan its first session',
      how: 'Pick pickleball, padel, badminton or squash. Read its official rules or a beginner guide from its governing body online. Write two things that carry over from tennis and two that change. Then write a 45-minute first session for four tennis players. If you can, play it once with friends at a public court. 40 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'coach301-13',
    title: 'Project: plan a four-session racket program',
    minutes: 13,
    goals: [
      'Choose real players and a goal you can reach in four sessions',
      'Set a baseline test you can repeat at the end',
      'Write a four-session plan with a safety plan and consent',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one real thing: a four-session program you coach for real people, in tennis or another racket sport.',
        board: {
          title: 'Lesson 13: Plan Your Program',
          lines: [
            '13 Plan it · 14 Do it',
            '15 Check and improve it · 16 Finish and show it',
            'Real players, real court, real numbers',
            'Yours to keep and to show',
          ],
        },
      },
      { say: 'Pick your players first. One to four people who want to learn: friends, a roommate, a sibling, a parent. Beginners are best; you see change fastest.' },
      { say: 'If any player is under 18, you need a parent’s permission, and a parent or another adult present at every session. That is not optional.' },
      { say: 'Pick the place: a public park court, a school court open to the public, or a driveway with a line for mini-tennis. Check the court’s rules and hours.' },
      {
        say: 'Then a goal you can reach in four sessions. Small and measurable beats big and vague.',
        board: {
          title: 'A goal you can measure',
          lines: [
            'Vague: “get better at tennis”',
            'Better: “rally ten in a row on a short court”',
            'Better: “land 5 of 10 serves in the box”',
            'Better: “play a full game of pickleball, with the rules”',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal fits a four-session program for two adult beginners?',
          replies: ['Win a local tournament', 'Rally ten in a row in the service boxes, and land 5 of 10 serves', 'Learn every shot in tennis', 'Reach a 4.0 NTRP rating'],
          right: 1,
          why: 'It is small enough for four sessions and you can count it. Tournaments and ratings take months and depend on things you cannot control.',
        },
      },
      {
        say: 'Next, the baseline: the test you give in session one and repeat in session four. Keep it short, the same every time, and written down.',
        board: {
          title: 'A baseline test (10 minutes)',
          lines: [
            'Longest rally in the service boxes, best of 3 tries',
            'Serves in, out of 10, from the baseline',
            'Forehands over the net, out of 10 fed balls',
            'Same balls, same court, same order each time',
          ],
        },
      },
      { say: 'Write the numbers on a sheet with a row for each player and a column for each test. You will fill the same sheet in session four.' },
      { say: 'The baseline is what makes this a project you can show. “They improved” is a feeling. “Rally went from 3 to 11” is a result.' },
      {
        say: 'Now the four sessions, each 30 to 40 minutes, each built from what you learned this term.',
        board: {
          title: 'A four-session outline',
          lines: [
            'S1: baseline test, mini-tennis, forehand cues',
            'S2: backhand, serve toss and rhythm',
            'S3: serve with spin, live drills with a rule',
            'S4: points and games, then the baseline again',
            'Every session: warm-up, water, a game to finish',
          ],
        },
      },
      { say: 'Write a safety plan on one card: water, the weather rule, the nearest address for an emergency, your phone charged, and who to call.' },
      { say: 'Ask your players two questions before you start: any injuries or health limits, and whether they agree to be filmed. Write the answers down.' },
      { say: 'If a player mentions pain or a health condition, keep it gentle and suggest a doctor’s OK first. You plan around it; you do not treat it.' },
      {
        check: {
          ask: 'One of your players is 15. What must be in your plan?',
          replies: ['Nothing different from the adults', 'A parent’s permission, and a parent or another adult present at every session', 'A signed waiver from the player alone', 'Sessions only at night'],
          right: 1,
          why: 'Working with a minor needs a parent’s permission and another adult present. It protects the player and you, and it is what youth programs require.',
        },
      },
      {
        solve: {
          title: 'Balls and minutes',
          prompt: 'Your baseline has 10 fed forehands and 10 serves for each of 3 players, and you feed one ball every 6 seconds. How many minutes do the fed forehands take for all three? Count only the feeds.',
          answer: 3,
          unit: 'minutes',
          hints: ['3 players × 10 forehands = 30 feeds.', '30 feeds × 6 seconds = 180 seconds.'],
          solution: '3 × 10 = 30 feeds. 30 × 6 = 180 seconds = 3 minutes. With serves and rallies the whole baseline fits in about 10 minutes.',
          after: 'Three minutes. Short enough to repeat in session four without stealing the fun.',
        },
      },
      {
        explain: {
          ask: 'A friend asks why you are testing them on the first day instead of just teaching. Explain the baseline.',
          look: ['start', 'compare', 'measure', 'same', 'improve'],
          model: 'The test shows where you start. In the last session we do exactly the same test, so we can compare. Then we both know how much you improved, instead of guessing. It only takes ten minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the plan. One page is enough. You will come back to it in every lesson of this unit, so make it clear.' },
      {
        code: {
          title: 'The project plan',
          kind: 'write',
          prompt: 'Write your program plan: who, where, the goal, the baseline test, the four sessions in one line each, and the safety plan.',
          starter: 'I will coach some people and see what happens.',
          tests: [
            { name: 'About 100 to 220 words', words: [100, 220] },
            { name: 'Three paragraphs or more', paragraphs: [3, null] },
            { name: 'Names the goal with a number', uses: '\\bgoal\\b[^.]*\\d', flags: 'i' },
            { name: 'Has a baseline test', uses: '\\bbaseline\\b', flags: 'i' },
            { name: 'Lists sessions 1 to 4', count: '\\b(session|S) ?[1-4]\\b', min: 4, flags: 'i' },
            { name: 'Has a safety plan', uses: '\\b(water|weather|emergency|lightning)\\b', flags: 'i' },
          ],
          hints: [
            'First paragraph: who, where and the goal with a number in it.',
            'Second: the baseline test, then one line for each of Session 1, Session 2, Session 3, Session 4.',
            'Third: the safety plan: water, weather, the emergency address, and permission for anyone under 18.',
          ],
          solution: 'Players: my roommate and her brother, both adults and new to tennis. Place: the public courts at Riverside Park, Saturday mornings. The goal is a rally of 10 in the service boxes and 5 of 10 serves in.\n\nBaseline: longest of three short-court rallies, serves in out of 10, and forehands over out of 10 feeds. Session 1: baseline, mini-tennis, forehand cues. Session 2: backhand and serve toss. Session 3: second serve with spin and a live drill. Session 4: games, then the baseline again.\n\nSafety: water breaks every 15 minutes, indoors if thunder is heard, the park’s address saved in my phone for 911, and both players asked about injuries before we start.',
          review: 'Look for real players, a measurable goal, a repeatable baseline, four sessions that build, and a safety plan. Flag plans with no number in the goal or no permission for minors.',
          after: 'That is a real plan: who, what, how you will know, and how you keep them safe. Next lesson, you run session one.',
        },
      },
    ],
    recap: [
      'Pick one to four real beginners, a public court, and a goal small enough to count in four sessions.',
      'A baseline test, given in session one and repeated in session four, is what makes the result real.',
      'Plan four sessions that build, each with a warm-up, water and a game to finish.',
      'Write a safety plan; for anyone under 18, a parent’s permission and an adult present every time.',
    ],
    words: [
      { term: 'baseline test', means: 'a short test given at the start and repeated at the end to measure change' },
      { term: 'measurable goal', means: 'a goal with a number in it that can be counted, such as 5 of 10 serves in' },
      { term: 'session outline', means: 'a one-line plan of what each session covers' },
      { term: 'consent', means: 'a player’s agreement, or a parent’s for a minor, to take part or be filmed' },
    ],
    homework: {
      deed: 'Write your four-session program plan and book your players and court',
      how: 'Choose one to four real beginners and ask them. For anyone under 18, get a parent’s permission and arrange for an adult to be present. Pick a public court and four times. Write your plan: goal, baseline test, four sessions, safety plan. Send the dates to your players. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'coach301-14',
    title: 'Project: run your first session and log it',
    minutes: 12,
    goals: [
      'Run session one from your plan: baseline, teaching, a game',
      'Change the plan on court when a drill is too hard or too easy',
      'Write a session log the same day',
    ],
    steps: [
      {
        say: 'Lesson 14: you do it. Today is session one. Bring your plan, a pen, your safety card, water and the baseline sheet.',
        board: {
          title: 'Lesson 14: Run Session One',
          lines: [
            'Before: check the court, set out targets',
            'During: baseline, teach, game',
            'Change the plan when you must',
            'After: the session log, the same day',
          ],
        },
      },
      { say: 'Arrive ten minutes early. Check the court for wet patches, glass or loose balls. Set out targets and cones before your players arrive.' },
      {
        say: 'Then the first five minutes set the tone.',
        board: {
          title: 'The first five minutes',
          lines: [
            'Greet each player by name',
            'Ask about injuries again; anything new?',
            'Say the goal for the four weeks in one sentence',
            'A warm-up game, not a lecture',
          ],
        },
      },
      { say: 'Run the baseline exactly as you wrote it. Same order, same court, same balls. Write each number down at once; memory lies.' },
      { say: 'Keep your voice light during the test. Say it is a starting point, not a grade. Nervous players score low, and you want a true number.' },
      {
        check: {
          ask: 'During the baseline one player says, “I’m terrible at this.” What do you say?',
          replies: ['“Yes, you are, but we will fix it.”', '“This is just where we start. The point is to see how far you come.”', '“Try harder.”', '“Let’s skip the test, then.”'],
          right: 1,
          why: 'The baseline is a starting line, not a judgment. Saying so keeps her relaxed, and a relaxed player gives you a true number.',
        },
      },
      { say: 'Then teach, using what you learned this term: rally first, one cue at a time, a count before and after.' },
      { say: 'Talk less than you think you should. A good ratio for beginners is about one minute of talk for every five of hitting.' },
      {
        say: 'Things will not go to plan. Here is how to change on court without losing the session.',
        board: {
          title: 'Change the plan on court',
          lines: [
            'Most misses: step down a rung, then climb again',
            'Bored: add a score or a rule that forces a choice',
            'One player far ahead: give her a harder target',
            'Tired or hot: water, shade, a shorter block',
            'Write down every change you made',
          ],
        },
      },
      { say: 'Watch the clock. The finishing game must not get squeezed out. If you run late, cut a teaching block, not the game.' },
      {
        check: {
          ask: 'Twenty minutes in, your two players are missing nearly every serve. What do you do?',
          replies: ['Keep going until they get it', 'Step down: move them to the service line and toss only, then build back', 'Skip the serve for the rest of the program', 'Tell them to watch a video at home instead'],
          right: 1,
          why: 'Constant misses teach failure. Closer, simpler and successful first, then step back. And you write down the change for your log.',
        },
      },
      { say: 'End with the game and a sentence about next week: “Next time we add the backhand.” People come back to something they can picture.' },
      { say: 'Thank them, and ask one question: “What was the most fun part?” Their answer tells you what to keep.' },
      { say: 'Then the log, the same day, while you remember. A coach’s log is short, honest and useful to the next session.' },
      {
        say: 'Here is the shape of a session log.',
        board: {
          title: 'A session log',
          lines: [
            'Date, place, players, minutes',
            'Numbers: the baseline or the counts',
            'What worked, and what did not',
            'Changes made on court, and why',
            'Plan for next session',
          ],
        },
      },
      {
        lab: {
          title: 'Session one, minute by minute',
          at: 1,
          intro: 'Come to the whiteboard of drills. Jasper ran a first session last week and wrote down what happened. Help him decide.',
          steps: [
            {
              do: 'Read his first ten minutes',
              see: 'He spent the first 12 minutes explaining grips and scoring. The two players stood with their racquets down. One checked her phone.',
            },
            {
              do: 'Name the problem',
              ask: 'What should the first minutes have been?',
              replies: ['A warm-up game with balls in play', 'A longer talk about rules', 'The serve, from the baseline'],
              right: 0,
              why: 'Start with the ball moving. Grips and rules come in small pieces once they are hitting.',
            },
            {
              do: 'Read the rest',
              see: 'Mini-tennis went well: rally from 2 to 7. The serve block ran over by 15 minutes, and there was no time left for the game.',
            },
            {
              do: 'Write his next-session plan',
              ask: 'What is the most useful change for session two?',
              replies: ['Start with a game, cap the serve at 10 minutes, keep the final game', 'Drop the serve entirely', 'Add a second lecture'],
              right: 0,
              why: 'Move the talking out, put a time cap on the block that ran over, and protect the game. Three small changes from one honest log.',
            },
          ],
          record: 'In your own words: what did Jasper’s log let him fix?',
          after: 'An honest log is what lets you get better as a coach. Nobody else sees it unless you choose. Write the true version.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a session log, and the one change you most expect to make on court.',
          example: 'Date and players, numbers, what worked, changes, next plan. I expect to step down the serve.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your session-one log',
          kind: 'write',
          prompt: 'Write the log of a first session (yours if you have run it, or a realistic one): the numbers, what worked, what you changed on court, and the plan for session two.',
          starter: 'It went fine.',
          tests: [
            { name: 'About 80 to 180 words', words: [80, 180] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Gives baseline numbers', count: '\\b\\d+ (of|out of) 10\\b|\\brally of \\d+\\b|\\b\\d+ in a row\\b', min: 2, flags: 'i' },
            { name: 'Says what worked', uses: '\\b(worked|went well|enjoyed)\\b', flags: 'i' },
            { name: 'Names a change made on court', uses: '\\b(changed|stepped down|moved|switched|cut)\\b', flags: 'i' },
            { name: 'Plans session two', uses: '\\b(session two|session 2|next session|next week)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the date, place, players and minutes, then each player’s baseline numbers.',
            'Say what worked and what did not, and the change you made on court and why.',
            'End with the plan for session two in one or two sentences.',
          ],
          solution: 'Saturday, Riverside Park, 40 minutes, with Maya and Theo. Baseline: Maya had a best rally of 4, 3 of 10 serves in and 6 of 10 forehands over. Theo had a rally of 2, 1 of 10 serves in and 4 of 10 forehands over. Mini-tennis worked well, and by the end they rallied 9 in a row. The serve did not: almost every ball went into the net, so I stepped down to tossing at a target from the service line. They enjoyed the final game most. In session two we start with a game, add the backhand, and keep the serve block to 10 minutes.',
          review: 'Look for the baseline numbers, an honest note of what worked and what did not, a change made on court with its reason, and a concrete next-session plan. Flag logs with no numbers.',
          after: 'Numbers, honesty, a change and a plan. Keep this log: it is the first page of your project.',
        },
      },
    ],
    recap: [
      'Arrive early, check the court, set targets, and greet each player by name.',
      'Run the baseline exactly as written, lightly, and write each number down at once.',
      'Change the plan on court when you must: step down, add a rule, water and shade, and protect the final game.',
      'Write the session log the same day: numbers, what worked, changes, next plan.',
    ],
    words: [
      { term: 'session log', means: 'a coach’s short written record of a session: numbers, what worked, changes and next steps' },
      { term: 'step down', means: 'make a drill easier, closer or slower so most attempts succeed, then build back' },
      { term: 'time cap', means: 'a fixed limit on how long a block may run' },
      { term: 'court check', means: 'a look over the court before play for hazards like water, glass or loose balls' },
    ],
    homework: {
      deed: 'Run session one of your program and write the session log the same day',
      how: 'Run your first session, 30 to 40 minutes, as planned, with an adult present if any player is under 18. Give the baseline test and write every number on your sheet. Teach, change what you must, and finish with a game. The same day, write the session log: numbers, what worked, changes, next plan. About 45 minutes with the session.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'coach301-15',
    title: 'Project: check the numbers, ask the players, improve',
    minutes: 13,
    goals: [
      'Compare a mid-program check with the baseline and read what it says',
      'Ask your players for honest feedback in a way they will answer',
      'Revise the last session from the numbers and the feedback',
    ],
    steps: [
      {
        say: 'Lesson 15: check and improve. You have run sessions two and three. Before the last one, stop and look at what is actually working.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'A short check against the baseline',
            'Read the numbers honestly',
            'Ask the players two questions',
            'Change session four',
          ],
        },
      },
      { say: 'At the end of session three, run one or two items from the baseline, the ones tied to your goal. It takes five minutes and tells you where you stand.' },
      {
        say: 'Then read the numbers the way a coach does, not the way a hopeful friend does.',
        board: {
          title: 'Reading a check',
          lines: [
            'Up clearly: keep doing it, and say so',
            'Flat: change the drill or the cue, not the goal',
            'Down: step down; look for fatigue or a new habit',
            'One player far behind: a different task for her',
            'Small groups: judge each player, not the average',
          ],
        },
      },
      {
        solve: {
          title: 'Percentage points',
          prompt: 'At the baseline Theo landed 1 of 10 serves. At the session-three check he lands 5 of 10. By how many percentage points did his serve rise?',
          answer: 40,
          unit: 'percentage points',
          accept: ['40%', '40 points'],
          hints: ['Turn each into a percentage: 1 of 10 and 5 of 10.', '10% to 50%. Subtract.'],
          solution: '1 of 10 = 10%. 5 of 10 = 50%. 50 − 10 = 40 percentage points. (Five times as many serves in, which also sounds impressive but says the same thing.)',
          after: 'Forty points in three sessions. Say it that way in your report: plain, exact, true.',
        },
      },
      { say: 'Percentage points are the plain difference between two percentages. Use them, and your report cannot be read two ways.' },
      { say: 'Be careful with small numbers. Ten serves is a small sample: 5 of 10 one day can be 3 of 10 the next. Look for a trend across sessions.' },
      {
        check: {
          ask: 'Maya’s best rally went 4, 9, 8, 12 across your counts so far. Theo’s went 2, 3, 3, 3. What should you do in session four?',
          replies: ['Change nothing; the average went up', 'Keep Maya’s plan and give Theo a different drill or a simpler cue', 'Drop Theo from the program', 'Give Maya the easier drill'],
          right: 1,
          why: 'Maya is improving, so keep it. Theo is flat for three sessions, so the drill or the cue is not working for him. Change his, not hers.',
        },
      },
      { say: 'Now ask them. Players often tell a friend what they think the friend wants to hear. Ask in a way that makes honesty easy.' },
      {
        say: 'Two questions, asked privately or on paper, work better than “Did you like it?”',
        board: {
          title: 'Two feedback questions',
          lines: [
            '“What helped you most so far?”',
            '“If you could change one thing, what would it be?”',
            'Ask privately, or on a slip of paper',
            'Thank them for anything critical',
          ],
        },
      },
      { say: 'A slip of paper works well: two questions, no names needed. People write what they would never say to your face.' },
      { say: 'Thank them for any criticism, even if it stings. The player who says “too much talking” just gave you the most useful thing you will hear.' },
      { say: 'If you filmed with permission, compare a clip from session one with one from session three. Look at one thing only: the contact point, or the toss.' },
      {
        say: 'Then change session four. Change the smallest thing that fixes the biggest problem.',
        board: {
          title: 'Revising session four',
          lines: [
            'Keep what the numbers and the players say works',
            'Change one drill or cue for a flat player',
            'Leave time for the full baseline again',
            'End with a game they asked for',
            'Write down what you changed, and why',
          ],
        },
      },
      {
        check: {
          ask: 'Both players say “too much talking” and the numbers are flat. What is the best change?',
          replies: ['Explain things in more detail next time', 'Cut talk to short cues and add more hitting and games', 'Cancel session four', 'Ignore it; players always say that'],
          right: 1,
          why: 'The feedback and the numbers agree. More hitting and shorter cues is the most common fix in coaching, and the easiest to make.',
        },
      },
      { say: 'This check is what real coaches and program directors do every season. Plan, do, check, adjust. Your project now has all four.' },
      {
        explain: {
          ask: 'Explain why you change the drill and not the goal when a player’s numbers are flat.',
          look: ['goal', 'drill', 'cue', 'flat', 'method'],
          model: 'The goal is still right for him; the way we are getting there is not working. A flat number after three sessions tells me the drill or the cue does not fit him. So I change the method and keep the goal, and the next check shows whether that worked.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write your check: the numbers, what the players told you, and what you change.' },
      {
        code: {
          title: 'The check and the revision',
          kind: 'write',
          prompt: 'Write your mid-program check: each player’s numbers against the baseline, what they told you, and exactly what you will change for session four.',
          starter: 'Everyone is doing great.',
          tests: [
            { name: 'About 80 to 180 words', words: [80, 180] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Compares to the baseline', uses: '\\bbaseline\\b', flags: 'i' },
            { name: 'Gives numbers from two points', count: '\\b\\d+ (of|out of) 10\\b|\\b(from|to) \\d+\\b', min: 2, flags: 'i' },
            { name: 'Reports what a player said', uses: '\\b(said|told me|wrote|asked for)\\b', flags: 'i' },
            { name: 'Names the change', uses: '\\b(change|instead|replace|switch|cut|add)\\b', flags: 'i' },
            { name: 'No “great” with nothing behind it', lacks: '\\bdoing great\\b', flags: 'i' },
          ],
          hints: [
            'Give each player’s numbers at the baseline and at the check.',
            'Quote what each player said when you asked your two questions.',
            'Say exactly what you change in session four and why, in one or two sentences.',
          ],
          solution: 'At the baseline Maya’s best rally was 4; at the session-three check it was 12, and her serves went from 3 of 10 to 6 of 10. Theo’s rally went from 2 to 3, and his serves from 1 of 10 to 5 of 10. Maya said the cue “turn as it crosses” helped most. Theo said there was too much talking and asked for more games. For session four I will cut my talking to one cue per block, add a rally game in place of the second feeding drill, and give Theo a bigger target. I will keep time for the full baseline at the end.',
          review: 'Look for numbers at the baseline and at the check for each player, honest feedback quoted, and a specific change tied to both. Flag reports that say only that everyone is doing well.',
          after: 'That is coaching from evidence: the numbers, their words, one clear change. Next lesson, you finish it and show it.',
        },
      },
    ],
    recap: [
      'Check against the baseline before the last session: the items tied to the goal, five minutes.',
      'Read each player’s trend, not one number or the average; small samples bounce.',
      'Ask two questions privately: what helped most, and one thing to change. Thank them for criticism.',
      'Change the method, not the goal: the smallest change that fixes the biggest problem.',
    ],
    words: [
      { term: 'percentage point', means: 'the plain difference between two percentages, such as 10% to 50% being 40 points' },
      { term: 'trend', means: 'the direction a number moves across several checks, more reliable than one result' },
      { term: 'small sample', means: 'too few tries for one result to be trusted on its own' },
      { term: 'feedback', means: 'what the players tell you about the coaching, used to improve it' },
      { term: 'plan, do, check, adjust', means: 'the cycle of improving any program from evidence' },
    ],
    homework: {
      deed: 'Run your mid-program check, ask the two questions, and revise session four',
      how: 'At the end of session three, repeat the baseline items tied to your goal and write the numbers beside the first ones. Ask each player the two questions privately or on paper. Write a one-page check: numbers, what they said, and the change you will make for session four. 30 minutes after the session.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'coach301-16',
    title: 'Project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Run the last session and the full baseline, and put the results side by side',
      'Write a one-page program summary you can hand to anyone',
      'Name the project on a résumé and in an interview, and choose your next step',
    ],
    steps: [
      {
        say: 'Lesson 16: finish it and show it. Today you run session four, test again, and turn four weeks of coaching into something you can show.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Session four and the final baseline',
            'Before and after, side by side',
            'A one-page summary',
            'A résumé line, an interview story, a next step',
          ],
        },
      },
      { say: 'Run the full baseline at the end of session four, exactly as in session one: same court, same balls, same order. Then let them play a last game.' },
      { say: 'Tell the players their numbers right away, starting with what improved. They earned it, and it is the best reason to keep playing.' },
      {
        say: 'Put the results in a small table. A table makes the change visible in a glance.',
        board: {
          title: 'Before and after',
          lines: [
            'Player · Rally · Serves in · Forehands over',
            'Maya · 4 → 13 · 3 → 7 of 10 · 6 → 9 of 10',
            'Theo · 2 → 8 · 1 → 5 of 10 · 4 → 7 of 10',
            'Goal: rally 10, 5 of 10 serves in',
          ],
        },
      },
      { say: 'Be honest about the goal. Maya met both parts. Theo met the serve but not the rally. Say that plainly, and say what you would do next for him.' },
      {
        check: {
          ask: 'Theo missed the rally goal by two. How should your summary say it?',
          replies: ['Leave him out of the summary', '“Theo met the serve goal and reached a rally of 8 of the 10 aimed for; next I would…”', '“Everyone met every goal”', 'Round his rally up to 10'],
          right: 1,
          why: 'An honest result with a plan is worth more than a perfect one. Anyone reading it trusts the rest of your numbers because of it.',
        },
      },
      {
        say: 'Now the one-page summary. Anyone should understand it in a minute: a club manager, a coach you want to work for, your players.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The program: who, where, four sessions',
            'The goal and the baseline test',
            'Before and after table',
            'What you changed along the way, and why',
            'What you would do next time',
          ],
        },
      },
      { say: 'Send it to your players with a thank-you. Ask one of them, if they are willing, for a sentence you may quote. That is a reference in miniature.' },
      {
        say: 'Next, a résumé line. Lead with a verb, say what you did and for whom, and end with the result in numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Designed and coached a four-session beginner',
            'tennis program for two adults; rally length rose',
            'from 4 and 2 to 13 and 8, and serves in from',
            '3 and 1 to 7 and 5 out of 10.',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, what you had to do, what you did, the result. Interviewers often call that STAR.' },
      { say: 'Pick the moment you changed the plan, like Theo’s drill. Interviewers want to hear how you think when something is not working.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time a plan did not work.” Which part of your project answers best?',
          replies: ['Your before-and-after table, read aloud', 'The flat check for Theo, what you changed, and what happened after', 'Your favorite drill', 'That everything went to plan'],
          right: 1,
          why: 'It is a real problem, a decision you made from evidence, and a result. That is exactly what the question is looking for.',
        },
      },
      {
        say: 'Then choose what to learn next. These are real next steps in U.S. tennis coaching.',
        board: {
          title: 'Next steps',
          lines: [
            'Certification: USPTA or PTR, from entry level up',
            'USTA Safe Play and CPR, AED and first aid',
            'Volunteer at a youth program or an NJTL chapter',
            'Assistant coach at a school or club',
            'Learn a second racket sport properly',
          ],
        },
      },
      { say: 'Many clubs hire assistant pros and summer camp coaches with exactly this: a certification in progress, safety training, and a project like yours.' },
      { say: 'And keep coaching your players if they want to. A program that ends with “want to keep going?” is how a coach’s first clients become a business.' },
      {
        explain: {
          ask: 'In two or three sentences, tell me what this project taught you about coaching, as you would in an interview.',
          look: ['baseline', 'changed', 'result', 'players', 'feedback'],
          model: 'I learned to measure before I teach. My baseline showed where each player started, the check in week three showed one drill was not working, and the players’ feedback agreed. I changed it, and both players finished with better numbers than they started.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your summary and résumé line',
          kind: 'write',
          prompt: 'Write the one-page summary of your program in short paragraphs, then a résumé line on its own at the end.',
          starter: 'I coached tennis and it went well.',
          tests: [
            { name: 'About 120 to 260 words', words: [120, 260] },
            { name: 'Four paragraphs or more', paragraphs: [4, null] },
            { name: 'Names the goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'Gives before and after numbers', count: '\\b\\d+ (to|→) \\d+\\b', min: 2 },
            { name: 'Says what you changed', uses: '\\b(changed|switched|replaced|cut|added)\\b', flags: 'i' },
            { name: 'Says what you would do next', uses: '\\b(next time|next step|would)\\b', flags: 'i' },
            { name: 'Ends with a résumé line that starts with a verb', uses: '\\n\\s*(Designed|Coached|Planned|Led|Ran|Built|Created|Organized)\\b[^\\n]*\\d[^\\n]*$' },
          ],
          hints: [
            'Paragraph one: who, where, four sessions, the goal. Paragraph two: the baseline and the results, before to after.',
            'Paragraph three: what you changed along the way and why. Paragraph four: what you would do next time.',
            'Finish with one line that starts with a verb such as “Designed” and ends with a number.',
          ],
          solution: 'Program: four 40-minute beginner tennis sessions for two adults, Maya and Theo, at Riverside Park. The goal was a rally of 10 in the service boxes and 5 of 10 serves in.\n\nResults: Maya’s best rally went from 4 to 13 and her serves from 3 to 7 out of 10. Theo’s rally went from 2 to 8 and his serves from 1 to 5 out of 10. Maya met both goals; Theo met the serve goal and came two short on the rally.\n\nChanges: after a flat check in session three and Theo’s feedback, I cut my talking to one cue per block and replaced a feeding drill with a rally game.\n\nNext time I would run a short check every session, and I would give Theo a closer target from the start.\n\nDesigned and coached a four-session beginner tennis program for two adults; rallies rose from 4 to 13 and 2 to 8.',
          review: 'Look for the goal, a before-and-after for each player, an honest note where a goal was missed, a change made from evidence, what comes next, and a résumé line that starts with a verb and ends in a number.',
          after: 'That is a page you can hand to a club manager tomorrow. You finished a real coaching project, and you can prove it. Well done.',
        },
      },
    ],
    recap: [
      'Run the full baseline at the end of the last session exactly as at the start, and tell the players at once.',
      'A one-page summary: program, goal, before-and-after table, changes, next time. Be honest where a goal was missed.',
      'A résumé line starts with a verb and ends with a number; an interview story says what you changed and why.',
      'Next: USPTA or PTR certification, Safe Play, CPR and first aid, and coaching where you can learn from others.',
    ],
    words: [
      { term: 'program summary', means: 'a one-page account of a program: its goal, results, changes and next steps' },
      { term: 'STAR', means: 'a way to tell a work story in an interview: situation, task, action, result' },
      { term: 'USPTA', means: 'the United States Professional Tennis Association, which certifies tennis teaching professionals' },
      { term: 'PTR', means: 'the Professional Tennis Registry, an organization that certifies tennis coaches' },
      { term: 'NJTL', means: 'National Junior Tennis & Learning, a network of community youth tennis programs in the U.S.' },
    ],
    homework: {
      deed: 'Finish your program, write the one-page summary and your résumé line',
      how: 'Run session four with the full baseline at the end. Fill in the before-and-after table. Write the one-page summary: program, goal, results, changes, next time. Add a résumé line that starts with a verb and ends with a number. Send the summary to your players with a thank-you, and save it in your portfolio. 45 minutes after the session.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A first-time adult player arrives for a lesson. Which start is best?',
    replies: ['Mini-tennis on a short court, aiming for a short rally', 'Twenty minutes on grips and rules', 'Serve practice only', 'A full set against you'],
    right: 0,
    why: 'Rallying is the fun and the base, and a smaller court makes it possible fast. Grips and the serve come in small pieces after.',
  },
  {
    ask: 'Which grip do most coaches teach for the serve and the volley?',
    replies: ['Western', 'Continental', 'Semi-Western', 'Eastern forehand'],
    right: 1,
    why: 'Continental (bevel 2) lets the wrist turn through the ball, which the serve and the volley both need. Forehand grips lock the wrist.',
  },
  {
    ask: 'A player hits the ball beside her body on every forehand. Which cue targets the problem?',
    replies: ['Hit harder', 'Look at the net', 'Hit in front of you', 'Bend your elbow'],
    right: 2,
    why: 'Contact in front of the body is the most common correction on the forehand, and “hit in front” says what to do in three words.',
  },
  {
    ask: 'What is the main purpose of the split step?',
    replies: ['To stay warm', 'To confuse the opponent', 'To hit the ball harder', 'To land balanced as the opponent hits so you can push off in any direction'],
    right: 3,
    why: 'A small hop timed to the opponent’s hit gets both feet on the ground and ready to push off toward the ball.',
  },
  {
    ask: 'On a singles court (78 ft long, 27 ft wide), why is the crosscourt rally the default?',
    replies: ['It crosses the lower part of the net and has a longer court', 'It is faster', 'It always wins the point', 'It stays inside the alley'],
    right: 0,
    why: 'The diagonal is about 82.5 feet versus 78, and it passes the net near the center where it is lowest. That gives margin for error.',
  },
  {
    ask: 'Your opponent’s reply lands short and in the middle of the court. What is a sensible choice?',
    replies: ['Hit it back to her baseline center', 'Attack it and change direction', 'Hit a very slow lob', 'Wait and see'],
    right: 1,
    why: 'A short, easy ball is the chance to attack and change direction. She has a long way to recover, and you are balanced and in front of the ball.',
  },
  {
    ask: 'Two doubles partners both hesitate on a ball down the middle and it drops between them. What is the best fix?',
    replies: ['Stand farther apart', 'Hit harder', 'Agree who takes the middle and call it early', 'Switch partners'],
    right: 2,
    why: 'Most middle errors come from not agreeing. A shared rule and a loud, early call prevent them.',
  },
  {
    ask: 'In a doubles match you chart a server who served 25 points and got the first serve in on 15. What is her first-serve percentage?',
    replies: ['50%', '75%', '65%', '60%'],
    right: 3,
    why: '15 ÷ 25 = 0.60, which is 60%. Charting first serves shows where the pair should practice.',
  },
  {
    ask: 'Your hopper holds 48 balls. You feed one every 5 seconds. About how long does a basket last?',
    replies: ['2 minutes', '4 minutes', '8 minutes', '10 minutes'],
    right: 1,
    why: '48 × 5 = 240 seconds, and 240 ÷ 60 = 4 minutes. Plan a pickup after each basket.',
  },
  {
    ask: 'You run a clinic for 12 beginners on 3 courts with one assistant. Which design keeps everyone moving?',
    replies: ['One court plays while nine watch', 'A long talk, then a match', 'Stations in small groups that rotate, ending with games', 'Everyone in one line feeding from one basket'],
    right: 2,
    why: 'Stations in small groups put everyone to work, and rotating on a signal keeps it tight. A finishing game sends them home wanting to return.',
  },
  // ── Units 2–4
  {
    ask: 'A right-hander’s forehands keep landing in the bottom of the net. Contact is in front and the face is square. What is the likely cause?',
    replies: ['A swing path with no low-to-high lift', 'An open racquet face', 'A late contact behind the body', 'Standing too close to the net'],
    right: 0,
    why: 'With contact and face fine, the path is the broken link. A low-to-high swing lifts the ball over the net with topspin.',
  },
  {
    ask: 'A server’s balls keep going into the net, and her toss drifts well out in front. What do you fix first?',
    replies: ['Her grip on the follow-through', 'The toss: up, and not so far in front', 'Her shoes', 'The speed of her swing'],
    right: 1,
    why: 'Where the toss goes decides where contact happens. A toss far in front pulls contact down, so the ball goes into the net.',
  },
  {
    ask: 'A player double-faults on 6 of 48 points served. What is her double-fault percentage?',
    replies: ['6%', '8%', '12.5%', '15%'],
    right: 2,
    why: '6 ÷ 48 = 0.125, which is 12.5%: about one point in eight given away on her serve.',
  },
  {
    ask: 'Eight players wait in a line for one fed ball every 4 seconds. What change gives each player the most hits?',
    replies: ['Feed faster to the same line', 'Split into two lines of four', 'Add a lecture between feeds', 'Pairs rallying crosscourt at the same time, scored'],
    right: 3,
    why: 'In pairs each player hits every few seconds instead of about once every half minute, and a score adds pressure and decisions.',
  },
  {
    ask: 'In pickleball, why do coaches teach the third-shot drop?',
    replies: ['To end the point with power', 'To serve from the kitchen', 'To land soft in the kitchen so the serving team can move up to the net', 'To make the return bounce twice'],
    right: 2,
    why: 'The two-bounce rule keeps the serving team back. A soft drop into the kitchen gives them time to come forward.',
  },
  {
    ask: 'A new adult client tells you her elbow aches after she plays. What is the right response?',
    replies: ['Suggest a doctor or physical therapist, and keep today’s session easy', 'Tell her it is tennis elbow and give her a brace', 'Tell her to play through it', 'Give her stretches to treat it'],
    right: 0,
    why: 'Assessing pain is a licensed clinician’s job. A coach listens, adjusts the session and refers; naming or treating it is outside a coach’s scope.',
  },
  {
    ask: 'In U.S. youth tennis, which setup fits a beginner of about 7?',
    replies: ['A yellow ball on the full court', 'A green ball on the full court', 'An orange ball on a 78-foot court', 'A red ball on a 36-foot court'],
    right: 3,
    why: 'The red stage, a slower, lower ball on a 36-foot court, fits about 8 and under. Orange plays on 60 feet, green on the full 78.',
  },
  {
    ask: 'Your No. 3 singles player lost 52 points, and 31 of them were her unforced errors. What does the chart tell you?',
    replies: ['She lost to a much better opponent', 'About 60% of her lost points were her own errors, so practice should cut them', 'Her serve was the main problem', 'Charts say little about singles'],
    right: 1,
    why: '31 ÷ 52 ≈ 60%. Most points went on her own misses, which is fixable in practice, starting with the shot the chart names.',
  },
  {
    ask: 'At a four-session program’s check, a player’s rally has been 2, 3, 3, 3. What is the best response?',
    replies: ['Change the drill or the cue for him and keep the goal', 'Lower the goal to 3', 'Keep everything the same; it will come', 'Remove him from the program'],
    right: 0,
    why: 'A flat trend says the method is not working for him, not that the goal is wrong. Change the drill or cue, then check again.',
  },
  {
    ask: 'Which résumé line shows a coaching project best?',
    replies: ['Responsible for tennis stuff', 'Good with people and passionate about sport', 'Designed and coached a four-session tennis program for two adults; rallies rose from 4 to 13', 'Played tennis for many years'],
    right: 2,
    why: 'It starts with a verb, says what was done and for whom, and ends with a measured result. A reader believes numbers.',
  },
];
