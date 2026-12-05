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
];
