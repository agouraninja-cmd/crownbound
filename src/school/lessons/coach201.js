// COACH 201 — Principles of Coaching. Professor Eliane Rutayisire, the Coaching
// Room in the Training Hall at Laurelcrest (stations: the demonstration table,
// the whiteboard of drills; Jasper the assistant coach stands at the whiteboard).
// What a coach does and a philosophy and goals to match; communication and
// motivation; athlete welfare and everyday boundaries (the formal rules are
// COACH 302); a season from tryouts to the last game. U.S. practice as it is
// today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'coach201-1',
    title: 'What a coach does: philosophy and goals',
    minutes: 13,
    goals: [
      'Name the jobs of a coach and what a coaching philosophy is for',
      'Write a philosophy that shows up in real decisions, like playing time',
      'Tell outcome, performance and process goals apart and set all three',
    ],
    steps: [
      {
        say: 'Welcome to the Coaching Room. I’m Professor Rutayisire. I coached college tennis for fifteen years. First question: why do you want to coach?',
        board: {
          title: 'COACH 201 · Lesson 1: Philosophy and Goals',
          lines: [
            'The jobs of a coach',
            'A philosophy: what you value, shown in what you do',
            'Three kinds of goals: outcome, performance, process',
            'Write your own, for a real team',
          ],
        },
      },
      { say: 'Take a second with that. Your answer is the beginning of your philosophy, whether you have written it down or not.' },
      {
        say: 'First, what the job is. Most people say “teach the sport.” That is one of four jobs.',
        board: {
          title: 'Four jobs of a coach',
          lines: [
            'Teach: skills, tactics, how to learn',
            'Organize: practices, schedules, rosters, rides',
            'Protect: safety, fairness, dignity of every athlete',
            'Lead: set the tone, the standards, the example',
          ],
        },
      },
      { say: 'Notice the order of the work. Players forgive a slow drill. They do not forgive a coach they cannot trust to be fair and safe.' },
      {
        say: 'A coaching philosophy is a short statement of what you value and how those values show up in your decisions.',
        board: {
          title: 'A philosophy has two halves',
          lines: [
            'Values: what matters most to you',
            '   (learning, effort, fun, winning, character…)',
            'Behaviors: what you actually DO because of them',
            'If it changes nothing you do, it is a slogan',
          ],
        },
      },
      { say: 'Picture two coaches with a close game, twelve players, and a weaker player on the bench. Coach A subs her in. Coach B leaves the best five in.' },
      { say: 'Neither is a villain. They hold different philosophies. Trouble starts when a coach says one thing in September and does another in the playoffs.' },
      { say: 'So the test of a philosophy is the decision under pressure. Playing time is the clearest one, because everybody can see it.' },
      {
        check: {
          ask: 'A coach says, “We’re here to develop everyone.” In every close game, the same five play the whole time. Which is her real philosophy?',
          replies: ['Development, as she said', 'Winning now, whatever she says', 'Both are equally true', 'No one can tell without a survey'],
          right: 1,
          why: 'Philosophy shows in behavior under pressure. Winning is fine as a value. The problem is saying one thing and doing another, and players notice quickly.',
        },
      },
      {
        say: 'Now goals. A philosophy says what you care about. Goals say what you will try to do this season. There are three kinds, and the difference matters.',
        board: {
          title: 'Three kinds of goals (tennis team)',
          lines: [
            'OUTCOME: finish top three in the conference',
            'PERFORMANCE: first serves in at 65% or better',
            'PROCESS: everyone hits 10 minutes of serves each day',
            'Outcome = results you do not fully control',
            'Process = actions you fully control',
          ],
        },
      },
      { say: 'You cannot control the other team. A great season can still finish second. Outcome goals alone can make a good year feel like a failure.' },
      { say: 'So build from the bottom. Process goals are the daily actions. They produce performance. Performance, over time, makes the outcome more likely.' },
      {
        check: {
          ask: 'Which of these is a PROCESS goal for a volleyball team?',
          replies: ['Win the league title', 'Serve 70% in all season', 'Every player takes 25 serves after each practice', 'Beat our rival at home'],
          right: 2,
          why: 'A process goal is an action the players fully control. Winning and beating a rival are outcomes. A serving percentage is a performance. The 25 serves are the daily work.',
        },
      },
      {
        lab: {
          title: 'Jasper’s season goal sheet',
          at: 1,
          intro: 'Come over to the whiteboard of drills. Jasper wrote a goal sheet for his under-14 team, and I want you to sort it.',
          steps: [
            {
              do: 'Read the first goal',
              ask: '“Go undefeated.” What kind of goal is this?',
              replies: ['Outcome', 'Performance', 'Process'],
              right: 0,
              why: 'It depends on results, and results depend on the other teams too. It is an outcome goal. It is fine to hope for, but it cannot be the plan.',
            },
            {
              do: 'Read the second goal',
              ask: '“Complete 80% of our passes in games.” What kind?',
              replies: ['Outcome', 'Performance', 'Process'],
              right: 1,
              why: 'It is a number measured in games. It is a performance goal: mostly yours, but the opponent has a say.',
            },
            {
              do: 'Read the third goal',
              ask: '“Do the 8-minute passing warm-up with a partner before every practice.” What kind?',
              replies: ['Outcome', 'Performance', 'Process'],
              right: 2,
              why: 'Every part of it is an action the players do themselves, so it is a process goal. It is the one you can check each day.',
            },
            {
              do: 'Choose the daily one',
              see: 'Jasper circles the third goal. “That’s the one I put on the wall,” he says. “The others live on the sheet, and we look at them once a month.”',
            },
          ],
          record: 'In your own words: why is a daily goal usually a process goal?',
          after: 'Good sorting. Keep all three kinds, but let the process goals run the week.',
        },
      },
      { say: 'One more tool. Good goals are specific, measurable and time-bound, and the players should help write them. Goals players write are goals players use.' },
      {
        note: {
          prompt: 'In your own words: why do you want to coach, and what do you want a player to say about you in ten years?',
          example: 'I want to coach because a teacher once saw something in me. I want my players to say I believed in them and was fair.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your philosophy in one paragraph',
          kind: 'write',
          prompt: 'Write your coaching philosophy for a real team in 4 to 6 sentences: what you value, what you will do about playing time because of it, and one process goal.',
          starter: 'I want to win.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'States a value (I value / believe / want / coach)', uses: '\\bI (value|believe|want|coach|care)\\b', flags: 'i' },
            { name: 'Says what you will do about playing time', uses: '\\b(playing time|minutes|every player|everyone plays|everyone will play|play in every)\\b', flags: 'i' },
            { name: 'Names a process goal', uses: '\\b(process|every (practice|day|player)|each (practice|day))\\b', flags: 'i' },
          ],
          hints: [
            'Start with a value: “I believe …” or “I value …”. Pick one or two, not ten.',
            'Then turn it into a decision: “Because of that, every player will …” about playing time.',
            'End with a daily action players control, like “Each practice we …”.',
          ],
          solution: 'I value effort and learning above the score. Because of that, every player will play at least half of each game, and I will tell the team that at the first meeting. I believe a player who feels trusted works harder. Our process goal is that each practice we spend ten minutes on the skill we missed in the last game.',
          review: 'The paragraph should state a value, turn it into a visible decision about playing time, and name a process goal made of actions the players control. Slogans with no behavior behind them are the main thing to flag.',
          after: 'Keep it. Put it in your phone. When a hard decision comes, read it before you decide.',
        },
      },
    ],
    recap: [
      'A coach teaches, organizes, protects and leads. Trust comes from the last two.',
      'A philosophy is values plus behaviors. Playing time under pressure shows what yours really is.',
      'Outcome goals are results you do not fully control. Performance goals are measured numbers. Process goals are daily actions.',
      'Build from the bottom: process goals run the week, and players should help write them.',
    ],
    words: [
      { term: 'coaching philosophy', means: 'a short statement of what a coach values and how those values show up in decisions' },
      { term: 'outcome goal', means: 'a goal about a result, such as a place in the standings, that others also influence' },
      { term: 'performance goal', means: 'a measurable standard of your own play, such as a serving percentage' },
      { term: 'process goal', means: 'a daily action the athlete fully controls, such as 25 extra serves after practice' },
      { term: 'standard', means: 'a clear expectation for how the team behaves or performs' },
    ],
    homework: {
      deed: 'Write your coaching philosophy and share it with one person',
      how: 'Use your paragraph from the writing desk, or write a new one. Add one outcome, one performance and one process goal for a real or imagined team. Read it to someone who has played a sport and ask: “Would you want to be coached by this person?” 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'coach201-2',
    title: 'Communication and motivation',
    minutes: 13,
    goals: [
      'Give an instruction a player can act on at once, in positive words',
      'Use questions and listening so communication runs both ways',
      'Support motivation with choice, progress and belonging, and write a clear message to parents',
    ],
    steps: [
      {
        say: 'Last time, your philosophy. Today, how it comes out of your mouth. Most of coaching is talking, and most talking is not heard.',
        board: {
          title: 'Lesson 2: Communication and Motivation',
          lines: [
            'Instructions a player can use',
            'Asking and listening',
            'What keeps players motivated',
            'A clear message to parents',
          ],
        },
      },
      { say: 'Say a sprinter gets “Run faster!” from the sideline. What can she do with that? She is already trying. A good instruction tells her what to do next.' },
      {
        say: 'Four habits of a clear instruction.',
        board: {
          title: 'A clear instruction',
          lines: [
            'Say what TO do, not what not to do',
            'One idea at a time, in a few words',
            'Say why, in one short phrase',
            'Say it before or after the rep, not during',
          ],
        },
      },
      { say: '“Don’t drop your elbow” paints a picture of a dropped elbow. “Lead with the elbow” says where to go. Players tend to act out the picture you give.' },
      { say: 'Timing matters as much as wording. A player in the middle of a rep has no room for a new thought. Wait until the rep is done.' },
      {
        check: {
          ask: 'A player keeps landing a jump flat-footed. Which instruction is clearest?',
          replies: ['Quit landing flat!', 'Land softly on the balls of your feet, knees bent, so it doesn’t jar your joints', 'You’re not trying hard enough', 'Think about everything we worked on'],
          right: 1,
          why: 'It says what to do, it is specific, and it gives a short reason. The others only criticize, blame effort or pile on ideas.',
        },
      },
      { say: 'Your body speaks too. Get down to their level, face them, relax your arms, and turn the group so the sun is behind them, not in their eyes.' },
      {
        say: 'Communication runs both ways. The best coaches ask more than they tell.',
        board: {
          title: 'Ask, listen, check',
          lines: [
            'Ask open questions: “What did you notice on that one?”',
            'Wait. Count to five in your head.',
            'Check they got it: “Tell me what you’ll do next.”',
            'Listen for what is said AND what is not',
          ],
        },
      },
      { say: '“Do you understand?” gets a nod every time. “What are you going to do on the next rep?” shows you whether they do.' },
      {
        say: 'Now motivation. KIN 204 goes deep on the science. Here is what a coach can use tomorrow.',
        board: {
          title: 'Three things that keep players coming back',
          lines: [
            'CHOICE: some say in what and how they practice',
            'GROWTH: they can see themselves getting better',
            'BELONGING: they matter to the team',
            'Pressure and sarcasm wear all three down',
          ],
        },
      },
      { say: 'Choice can be small. “Pick two of these three drills for the last block” costs you nothing and changes how a player feels about practice.' },
      { say: 'Praise what players control: effort, choices, strategy. “Nice job finding the open teammate” beats “You’re a natural.” You can build on the first.' },
      {
        check: {
          ask: 'A player just lost a hard set. Which comment best supports her motivation?',
          replies: ['Shake it off, it doesn’t matter', 'Your second serve held up under pressure. What do you want to work on this week?', 'You choked in the tiebreak', 'Everyone has a bad day'],
          right: 1,
          why: 'It names something real she did, then hands her a choice about what to work on. That builds growth and choice. The others dismiss, shame or say nothing useful.',
        },
      },
      { say: 'Last, parents. They want to know what, when, where and who to call. Clear and early beats clever and late.' },
      {
        say: 'A parent message is a short checklist.',
        board: {
          title: 'A message to parents',
          lines: [
            'WHAT: event, with the date',
            'WHEN and WHERE: time, full address, arrive-by time',
            'BRING: gear, water, uniform',
            'HOW to reach you, and when you will reply',
            'One channel for the whole team',
          ],
        },
      },
      {
        lab: {
          title: 'Jasper’s three drafts',
          at: 1,
          intro: 'Come to the whiteboard. Jasper drafted a message and a sideline line. Help him pick the ones to send.',
          steps: [
            {
              do: 'Read the sideline line',
              ask: 'A defender is out of position. Jasper wants to shout. Which is best?',
              replies: ['What are you doing?!', 'Step up to the center line when the ball goes wide', 'Wake up!'],
              right: 1,
              why: 'It says where to go and when. The other two are heard as anger and give her nothing to do.',
            },
            {
              do: 'Read draft one of the text',
              see: '“Practice moved. Be there.” It has no day, no time and no place.',
            },
            {
              do: 'Pick the better text',
              ask: 'Which version should Jasper send?',
              replies: ['“Practice moved. Be there.”', '“Practice is now Thu 5/9, 5:30–7 PM, Oak Park Field 2. Bring water. Questions: text me.”', '“Hey all, check the site later.”'],
              right: 1,
              why: 'It answers what, when, where and bring, and tells them how to reach him. The other two leave parents guessing and send them to text him one by one.',
            },
            {
              do: 'Check the tone',
              see: 'Jasper adds one line: “Thanks for the rides!” It costs ten seconds, and parents notice who says thank you.',
            },
          ],
          record: 'In your own words: what does a message to parents always have to answer?',
          after: 'Yes. Short, complete, same channel every time. That alone prevents most arguments.',
        },
      },
      {
        explain: {
          ask: 'A nervous player hears “Don’t be nervous!” before her match. Explain why that doesn’t help and what you would say instead.',
          look: ['what to do', 'specific', 'breath', 'focus', 'cue'],
          model: 'Nobody can turn off nerves by being told to. Give her something to do: breathe out slowly, pick a first target, and remember her first-serve routine. A clear action beats a command to feel something different.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Text to parents',
          kind: 'write',
          prompt: 'Write a text to the parents of your team: the game is moved. Include the day, the time, the place, what to bring and how to reach you. Use at least four sentences.',
          starter: 'Game moved. Be there.',
          tests: [
            { name: 'About 35 to 100 words', words: [35, 100] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Has a day or a date', uses: '\\b(mon|tue|wed|thu|fri|sat|sun)[a-z]*\\b|\\b\\d{1,2}/\\d{1,2}\\b', flags: 'i' },
            { name: 'Has a time (like 5:30)', uses: '\\b\\d{1,2}(:\\d\\d)?\\s?(am|pm|a\\.m\\.|p\\.m\\.)\\b|\\b\\d{1,2}:\\d\\d\\b', flags: 'i' },
            { name: 'Says what to bring', uses: '\\bbring\\b', flags: 'i' },
            { name: 'Says how to reach you', uses: '\\b(text|call|email|reach|contact|question)', flags: 'i' },
          ],
          hints: [
            'Lead with the change: what moved, and the new day and time.',
            'Then the place with a field number or address, and “Bring …”.',
            'Finish with how to reach you, and a thank-you.',
          ],
          solution: 'Hi families, Saturday’s game has moved. It is now Sunday 5/12 at 2:00 PM at Riverside Park, Field 3. Please arrive by 1:30 for warm-ups. Bring water, cleats and the white jersey. If you cannot make it, text me by Saturday night. Thank you all for being so flexible!',
          review: 'The text should be short and complete: what changed, the day and time, the place, what to bring and how to reach the coach. It should be polite and have no blame or sarcasm.',
          after: 'That is a message a parent can act on without texting you back. You just saved yourself twenty replies.',
        },
      },
    ],
    recap: [
      'A clear instruction says what to do, is short, gives a reason, and comes between reps.',
      'Ask open questions, wait, and check understanding with “What will you do next?”',
      'Choice, growth and belonging keep players motivated. Praise what they control.',
      'A parent message answers what, when, where, bring and how to reach you, in one channel.',
    ],
    words: [
      { term: 'cue', means: 'a short word or phrase that points the athlete’s attention to one useful thing' },
      { term: 'open question', means: 'a question that cannot be answered yes or no and draws out the athlete’s thinking' },
      { term: 'check for understanding', means: 'asking a player to say or show what they will do rather than whether they understand' },
      { term: 'autonomy', means: 'a player’s sense of having some say in what they do' },
      { term: 'competence', means: 'a player’s sense that they are getting better at something that matters' },
      { term: 'belonging', means: 'the sense of mattering to a group' },
    ],
    homework: {
      deed: 'Give three clear instructions to someone and check each one landed',
      how: 'Teach a friend or sibling a small physical skill, such as a free throw or a jump rope trick. Give three instructions in positive words, one at a time, between tries. After each, ask: “What will you do next?” Write down what they said. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'coach201-3',
    title: 'Athlete welfare and boundaries',
    minutes: 13,
    goals: [
      'Explain a coach’s duty of care and what it asks of you each day',
      'Apply a simple three-part test to contact, messages and rides',
      'Respond to pain, punishment and body talk in ways that protect athletes',
    ],
    steps: [
      {
        say: 'Today is the part of coaching parents do not see: keeping athletes safe and respected. This is a first look. COACH 302 goes deeper.',
        board: {
          title: 'Lesson 3: Welfare and Boundaries',
          lines: [
            'Duty of care',
            'Everyday boundaries: touch, texts, rides',
            'Pain, punishment and talk about bodies',
            'When to ask for help or report',
          ],
        },
      },
      { say: 'Parents hand you their children for two hours and trust you with something precious. That trust is what the law and ethics call duty of care.' },
      {
        say: 'Duty of care is an obligation to act as a reasonable, careful coach would. Details vary by state, but the basics are the same everywhere.',
        board: {
          title: 'Duty of care: the basics',
          lines: [
            'Supervise: never leave a group alone on the field',
            'Prepare: safe space, equipment, a sensible plan',
            'Match: right level of challenge for each athlete',
            'Respond: first aid, an emergency plan, calling 911',
            'Warn: players know the real risks of the sport',
          ],
        },
      },
      { say: 'Get CPR and first aid certified. Many leagues and schools require it, and you will be glad of it the one day you need it.' },
      { say: 'Allow water any time. When an athlete says something hurts, believe her. You do not diagnose: you stop the activity and get help.' },
      {
        check: {
          ask: 'A player says her ankle “really hurts” and wants to keep going. What do you do?',
          replies: ['Let her play; tough players push through', 'Stop her, have it checked, and follow your emergency plan if needed', 'Tape it and put her back in', 'Wait until the next practice and see'],
          right: 1,
          why: 'Pain is information. You do not diagnose. You protect her, get the right person to look at it, and let a health professional decide when she returns.',
        },
      },
      { say: 'Now boundaries. A coach has more power than the athletes, and that is the reason the rules are the coach’s to keep.' },
      {
        say: 'Here is the test I use for any touch, message or ride. Three questions.',
        board: {
          title: 'The three-part test',
          lines: [
            'PURPOSE: is it for the athlete’s sport or safety?',
            'PUBLIC: could others see or read it?',
            'PERMISSION: is it welcome, and do parents know?',
            'No on any one? Do not do it.',
          ],
        },
      },
      { say: 'Touch: a high-five, a fist bump, a side hug, a hand to show a technique with a word first. Out in the open. If a player pulls back, you stop.' },
      { say: 'Messages: use the team group chat or messages parents can see, about team business, at reasonable hours. No secrets, no private chats.' },
      { say: 'Rides: do not drive one athlete home alone. If a ride cannot be avoided, tell the parents first, and take two kids or have another adult with you.' },
      {
        check: {
          ask: 'It is 11 PM. A player texts you privately, “Can we talk? I’m upset.” What is the best reply?',
          replies: ['Call her right away and talk for an hour', 'Ignore it so you don’t get involved', 'Reply kindly, invite a parent in, talk at practice; act now if she may be unsafe', 'Meet her somewhere private tomorrow'],
          right: 2,
          why: 'You respond with care, keep it open and invite a parent in. If the message suggests danger, you act now. Ignoring a child is not neutral, but a private late-night conversation breaks the test.',
        },
      },
      {
        say: 'Two more everyday boundaries. First, punishment. Laps or push-ups as punishment teach players to dread the training that makes them better.',
        board: {
          title: 'Two common slips',
          lines: [
            'Exercise as punishment: it teaches dread of training',
            '   Instead: loss of a privilege, a talk, a role change',
            'Comments on bodies or weight: never',
            '   Talk about skills, strength, effort, health habits',
            'Correct one athlete in private, not in front of the team',
          ],
        },
      },
      { say: 'Comments on weight or shape can do real harm, most in sports that prize leanness. If you worry, talk privately and refer. SPSY 302 covers it.' },
      {
        lab: {
          title: 'Jasper’s five situations',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has five situations on cards. For each, tell me the right call.',
          steps: [
            {
              do: 'Turn over card one',
              ask: 'Practice ends; the last child’s parent is 20 minutes late. What do you do?',
              replies: ['Drive the child home alone', 'Wait in a public spot with another adult, and keep calling the parent', 'Leave; the parent will come'],
              right: 1,
              why: 'You do not leave a child alone, and you avoid a one-on-one ride. Staying in a public place with another adult, and contacting the parent, meets duty of care and the three-part test.',
            },
            {
              do: 'Turn over card two',
              ask: 'A player cries after a loss and wants a hug. What do you do?',
              replies: ['Refuse, since touching is never allowed', 'A brief side hug in the open if she wants one, then talk to her', 'Take her to the locker room to talk privately'],
              right: 1,
              why: 'Comfort is part of care. A short side hug, in public, that she welcomes, passes purpose, public and permission. The locker room fails public.',
            },
            {
              do: 'Turn over card three',
              ask: 'A teen says, “Coach, can you follow me on my private account?” What do you say?',
              replies: ['Follow and message her there', 'Keep team contact in the team chat and not on her private account', 'Follow, but never message'],
              right: 1,
              why: 'Keep communication in channels the parents and the club can see. A private follow starts a private channel, and the three-part test says no.',
            },
            {
              do: 'Turn over card four',
              see: 'A tired team fumbles a drill. Jasper’s card says “10 laps for everyone.” He crosses it out and writes: “Slow down. Tell them what I saw, then run it again.”',
            },
            {
              do: 'Turn over card five',
              ask: 'A player tells you a coach from another team gives her rides and “hugs her in his car.” What is your first step?',
              replies: ['Ask the other coach about it quietly', 'Listen, write down her words, and take it to the safety contact', 'Tell the team to stay away from him'],
              right: 1,
              why: 'You do not investigate or confront. You listen, note her words, and report to the person responsible for safety. Some reports are required by law. COACH 302 covers it.',
            },
          ],
          record: 'In your own words: which of the five cards would be hardest for you to handle, and why?',
          after: 'You will meet versions of these in your first season. Rehearsing them now is what keeps you steady later.',
        },
      },
      {
        explain: {
          ask: 'A coach says, “I’m the nicest guy, so a private chat with one player can’t be a problem.” Explain what is wrong with that thinking.',
          look: ['power', 'parents', 'public', 'trust', 'rules'],
          model: 'Good intentions are not the test. A coach holds power over athletes, and private contact makes harm possible and suspicion easy. Rules like keeping chats in the open and ride rules protect the athlete and the coach.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'My boundary rules',
          kind: 'write',
          prompt: 'Write your boundary rules for a team of teenagers: where you will text, how you will handle rides, and what touch you use. Say why. Use at least four sentences.',
          starter: 'I am a friendly coach and I will do whatever works.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Covers messages (text, chat, message)', uses: '\\b(text|texts|texting|chat|message|messages|email)\\b', flags: 'i' },
            { name: 'Covers rides', uses: '\\b(ride|rides|drive|driving|transport|carpool)\\b', flags: 'i' },
            { name: 'Covers touch', uses: '\\b(touch|hug|hugs|high-fives?|high fives?|fist bumps?|contact)\\b', flags: 'i' },
            { name: 'Involves parents or others who can see', uses: '\\b(parent|parents|group|team chat|another adult|public|open)\\b', flags: 'i' },
          ],
          hints: [
            'Messages: where? “Only in the team chat the parents can see.”',
            'Rides: what is your rule? Name who else is present or who knows.',
            'Touch: say which kinds are fine, and that you will stop if an athlete pulls back.',
          ],
          solution: 'I will text only in the team group chat, where parents can read it, and only about team business. I will not drive a player home alone; if a ride is unavoidable, the parent knows first and a second player or adult is in the car. I will use high-fives, fist bumps and side hugs, out in the open, and I will stop if anyone pulls back. These rules protect the players and me.',
          review: 'The writer should cover messages, rides and touch with a concrete rule for each, in the open and with parents involved, and give a reason. Reject secrecy, private channels and vague promises to be careful.',
          after: 'Share these with parents at the first meeting. They will trust you more, not less.',
        },
      },
    ],
    recap: [
      'Duty of care means supervising, preparing, matching challenge, responding to injury and warning of risks.',
      'The three-part test for touch, messages and rides: purpose, public, permission. A no on any one means do not.',
      'Do not use exercise as punishment, and never comment on athletes’ bodies. Talk privately and refer when worried.',
      'Take any concern about a child seriously: write it down and take it to the person responsible. Reporting rules vary by state.',
    ],
    words: [
      { term: 'duty of care', means: 'the obligation to act as a reasonable, careful coach would to keep athletes safe' },
      { term: 'supervision', means: 'having a responsible adult watching and in charge of athletes at all times' },
      { term: 'boundary', means: 'a limit on contact or behavior that keeps a relationship professional and safe' },
      { term: 'power imbalance', means: 'the gap between a coach’s authority and an athlete’s, which makes the coach responsible for the limits' },
      { term: 'mandatory reporter', means: 'a person the law requires to report suspected abuse; who counts varies by state' },
    ],
    homework: {
      deed: 'Look up your state’s rule on who must report suspected child abuse',
      how: 'Search “[your state] mandatory reporter child abuse.” Find out whether every adult must report or only certain jobs, and who to call. Write down the phone number and which category a volunteer coach falls in. Then check whether your school or club has a written code of conduct. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'coach201-4',
    title: 'Season planning from tryouts to finals',
    minutes: 13,
    goals: [
      'Run a fair tryout with posted criteria and kind, clear decisions',
      'Lay out a season in phases and work it backwards from the first game',
      'Budget practice time and plan a review at the end of the season',
    ],
    steps: [
      {
        say: 'Last lesson in this class. A season is a story with a beginning, a middle and an end. Today we plan one.',
        board: {
          title: 'Lesson 4: A Season from Start to Finish',
          lines: [
            'Tryouts that are fair',
            'Phases: pre-season, in-season, post-season, off-season',
            'Working backwards from the first game',
            'The end-of-season review',
          ],
        },
      },
      { say: 'Start with tryouts, because nothing in a season feels as personal. Someone is told no. How you do it is remembered for years.' },
      {
        say: 'A fair tryout is built before anyone arrives.',
        board: {
          title: 'A fair tryout',
          lines: [
            'Post dates, format and criteria ahead of time',
            'Same drills and same chances for every player',
            'At least two evaluators, scoring on a sheet',
            'Include game play, not only drills',
            'Tell each player privately, with a reason',
          ],
        },
      },
      { say: 'Criteria might be skills, fitness, game sense and attitude in drills. Whatever they are, they are written down and weighted before the first whistle.' },
      { say: 'Many youth and rec leagues have no cuts: everyone plays. Then your job is to balance the teams so no team gets all the beginners.' },
      {
        check: {
          ask: 'You cut a player after a tryout. What is the best way to tell her?',
          replies: ['Post the list on the door with no comment', 'Privately and soon: one or two strengths, one thing to work on, next steps', 'Have a friend tell her', 'Tell her the coaches “just went another way”'],
          right: 1,
          why: 'A private, honest and kind talk lets her ask questions and leave with a plan. A posted list or a vague line leaves her with a wound and no information.',
        },
      },
      {
        say: 'Next, the shape of the season. Plan it in phases, each with its own purpose.',
        board: {
          title: 'The four phases',
          lines: [
            'PRE-SEASON: tryouts, fitness, fundamentals, team rules',
            'IN-SEASON: tactics, games, adjust to what you see',
            'POST-SEASON: playoffs or finals, then close the season',
            'OFF-SEASON: rest, then light, optional development',
          ],
        },
      },
      { say: 'The in-season phase has a rhythm too: basics early, tactics and game practice in the middle, and sharpening with fresh legs at the end.' },
      { say: 'The rule for planning is to work backwards. Put the first game and the last game on the calendar. Then fill in what must be ready by when.' },
      {
        say: 'Here is a backwards plan for a spring team with an eight-week season.',
        board: {
          title: 'A backwards plan (8 game weeks)',
          lines: [
            'Last game: week 8 (playoffs follow)',
            'Weeks 6–8: sharpen, rest, finals plan',
            'Weeks 3–5: tactics and game-like practice',
            'Weeks 1–2: fundamentals and the team rules',
            'Two weeks before: tryouts, parent meeting, paperwork',
          ],
        },
      },
      { say: 'Then protect rest. Mark exam weeks, holidays and school breaks. A season that ignores real life loses players to it.' },
      {
        check: {
          ask: 'In week 5 of an 8-week season your team still has not learned its defense. What does backwards planning tell you?',
          replies: ['Keep adding new plays', 'Teach defense now; weeks 6–8 are for sharpening', 'Wait until week 8', 'Skip rest days'],
          right: 1,
          why: 'Work backwards from the last game. Anything the team must know has to be taught before the sharpening weeks, so cut something less important to make room.',
        },
      },
      {
        lab: {
          title: 'Which tryout is fair?',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has three tryout plans. I want you to pick the fair one and say why.',
          steps: [
            {
              do: 'Read plan A',
              see: 'Plan A: “Last year’s starters are in. Everyone else plays one scrimmage while I watch from my car.” Jasper writes “returning starters guaranteed?” in red.',
            },
            {
              do: 'Read plan B',
              see: 'Plan B: criteria posted a week ahead, the same three drills for everyone, a scrimmage, two coaches scoring on one sheet, and results given privately.',
            },
            {
              do: 'Choose',
              ask: 'Which plan is fairest to the players?',
              replies: ['Plan A, because experience matters', 'Plan B', 'Neither: only a vote by the players is fair'],
              right: 1,
              why: 'Plan B is open, equal and scored by more than one person. Experience can count, but then it should be a posted criterion. Players voting turns it into a popularity contest.',
            },
            {
              do: 'Check the sheet',
              ask: 'A coach says, “I know good players when I see them.” What is the weakness?',
              replies: ['Nothing; experience is enough', 'It can’t be explained to a player or checked, and it favors bias', 'Coaches should never judge'],
              right: 1,
              why: 'Written criteria let you explain a decision and let other coaches check it. Gut feeling is a start, but “I just know” can hide bias.',
            },
          ],
          record: 'In your own words: what makes a tryout fair, and what do you say to a player who is cut?',
          after: 'Fair does not mean everyone is happy. It means everyone knows the rules and was given the same chance.',
        },
      },
      { say: 'Now the time budget. A season is a fixed number of practices. If you do not count them, you will run out before you have taught everything.' },
      {
        say: 'Here is the math, worked once. A team practices Tuesday and Thursday for 12 weeks.',
        board: {
          title: 'Practice time budget',
          lines: [
            '12 weeks × 2 practices = 24 practices',
            'Minus 2 for a holiday week = 22 practices',
            '22 practices × 60 minutes = 1,320 minutes',
            '1,320 ÷ 60 = 22 hours in the whole season',
            'Give each skill its share of those 22 hours',
          ],
        },
      },
      {
        solve: {
          title: 'The minutes of a season',
          prompt: 'A team practices Mon, Wed and Fri for 10 weeks, but loses 3 practices to a school trip. Each practice is 90 minutes. You want 20% of all practice time on set plays. How many minutes is that?',
          answer: 486,
          unit: 'minutes',
          accept: ['486 minutes', '486 min'],
          hints: [
            'First count practices: 3 a week for 10 weeks, then take away 3.',
            'Multiply practices by 90 minutes to get total minutes.',
            '27 practices × 90 = 2,430 minutes. Now take 20% of that: 0.2 × 2,430.',
          ],
          solution: 'Practices: 3 × 10 = 30, minus 3 = 27. Total time: 27 × 90 = 2,430 minutes. Set plays: 20% of 2,430 = 0.2 × 2,430 = 486 minutes, a little over 8 hours.',
          after: 'Do this sum before the season. It shows at once whether the list of things you want to teach actually fits.',
        },
      },
      {
        note: {
          prompt: 'Sketch the four phases of a season for a team you know, with one sentence of purpose for each phase.',
          example: 'Pre-season: tryouts, rules, fundamentals. In-season: tactics and games. Post-season: finals and thanks. Off-season: rest and optional skills.',
        },
      },
      { say: 'Last, close the season on purpose. A meeting with each player, a thank-you to parents and volunteers, and a review of what worked and what did not.' },
      { pause: PAUSE },
    ],
    recap: [
      'A fair tryout has posted criteria, the same chances for all, more than one scorer, and private, kind results.',
      'A season has four phases: pre-season, in-season, post-season and off-season, each with its own purpose.',
      'Plan backwards from the first and last games, and count your practices and minutes before you plan content.',
      'Close the season with player meetings, thanks and a review. Rest is part of the plan.',
    ],
    words: [
      { term: 'tryout', means: 'an evaluation event used to choose players for a team, run with posted criteria' },
      { term: 'pre-season', means: 'the weeks before games begin, used for fitness, fundamentals and team rules' },
      { term: 'in-season', means: 'the period of scheduled games, focused on tactics and adjustment' },
      { term: 'post-season', means: 'playoffs or finals and the close of the season' },
      { term: 'off-season', means: 'the rest and light development period between seasons' },
      { term: 'backwards planning', means: 'starting from the final goal or date and working back to what must be done by when' },
    ],
    homework: {
      deed: 'Plan a mini season for a real team on one page',
      how: 'Pick a real or imagined team. On one page write: the first and last game dates, the four phases with the weeks each covers, the number of practices, the total practice minutes, and how you will split them across three skills. Add a 5-line tryout criteria list. 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'coach201-5',
    title: 'From a big goal to daily actions',
    minutes: 12,
    goals: [
      'Start a goal from evidence, not a guess, and set an honest baseline',
      'Build a ladder from one outcome down to performance and process goals',
      'Catch the common mistakes in a goal list before the season starts',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 1 you sorted goals into three kinds. Today you build a whole ladder from one big goal, as a real coach does before a season.',
        board: {
          title: 'Lesson 5: From a Big Goal to Daily Actions',
          lines: [
            'Start from evidence',
            'Build the ladder: outcome, performance, process',
            'Make every number honest',
            'Catch the mistakes in a goal list',
          ],
        },
      },
      { say: 'One worked case. An under-12 basketball team won one of ten games last year. Before picking any goal, the coach asked: where did we lose those games?' },
      {
        say: 'She read the scorebook and watched a phone video. The pattern was plain. Evidence first, goals second.',
        board: {
          title: 'Start from evidence',
          lines: [
            'Sources: the scorebook, phone video, last year’s stats',
            'Question: where are games really lost?',
            'Finding: about 22 turnovers a game',
            'That number is the BASELINE',
          ],
        },
      },
      {
        say: 'Now the ladder. Start at the top with the result she wants, then step down to what produces it.',
        board: {
          title: 'A goal ladder (U12 basketball)',
          lines: [
            'OUTCOME: win 4 of 12 games (was 1 of 10)',
            'PERFORMANCE: 16 or fewer turnovers a game (was 22)',
            'PROCESS: 10 minutes of passing under pressure each practice',
            'PROCESS: a player counts turnovers on a chart each game',
          ],
        },
      },
      { say: 'Read it from the bottom. The passing minutes and the chart are things the team does itself. They move the number, and the number moves the result.' },
      { say: 'Say it top-down as an “if”: if we pass under pressure daily, we turn it over less; if we turn it over less, we win more. It should make sense.' },
      { say: 'Notice she did not write “zero turnovers.” She chose 16 from 22, a step the players could believe. A goal nobody believes gets ignored by week two.' },
      {
        check: {
          ask: 'A team makes 40% of its free throws. Which performance goal is best?',
          replies: ['Make 100% by Friday', 'Make 50% by the last game, tracked on a chart each game', 'Shoot better', 'Win the free throw contest'],
          right: 1,
          why: 'It starts from the real baseline, asks for a believable step, has a date and says how it is measured. The others are impossible, vague or an outcome.',
        },
      },
      {
        say: 'Four checks make any number honest.',
        board: {
          title: 'Make a number honest',
          lines: [
            'Start from a real baseline, not a hope',
            'Ask for a step the players believe in',
            'Put a date on it',
            'Say exactly how you will measure it',
          ],
        },
      },
      { say: 'Then bring the players in. Offer three process goals and let the team pick two. People protect goals they chose.' },
      { say: 'A parent or an assistant can help too. Ask them, “If this goal works, what would we see on the court by midseason?” Their answer sharpens the number.' },
      {
        check: {
          ask: 'A coach’s only goal is “beat Central High.” What is the most useful fix?',
          replies: ['Keep it and say it louder', 'Drop goals and just play', 'Make the goal bigger: win the league', 'Add performance and process goals under it that the team controls'],
          right: 3,
          why: 'Beating Central is an outcome the other team also affects. Goals underneath it give the players something to do on Tuesday that improves their chances.',
        },
      },
      {
        say: 'Here are the mistakes I see most often in a goal list.',
        board: {
          title: 'Four mistakes in goal lists',
          lines: [
            'Too many: keep it to three or four',
            'All outcome, nothing to do on Tuesday',
            'Depends on the other team or the referee',
            'Written once, never looked at again',
          ],
        },
      },
      { say: 'The last one is the quiet killer. Put the process goal on the wall, check it every week, and change it if it is not working. Checking is coaching.' },
      { say: 'Now you try. Jasper has a ladder on the whiteboard that breaks most of these rules. Fix it with him.' },
      {
        lab: {
          title: 'Fix Jasper’s goal ladder',
          at: 1,
          intro: 'Come to the whiteboard. Jasper wrote a ladder for his under-10 soccer team. It has problems. Find them.',
          steps: [
            {
              do: 'Read his ladder',
              see: 'It reads: “Win the tournament. Shoot more. Be better at passing. Never lose focus.” Four lines, no numbers, no dates.',
            },
            {
              do: 'Find the missing baseline',
              ask: 'Jasper wants “shoot more.” What should he do first?',
              replies: ['Count last season’s shots per game from the scorebook or video', 'Pick a big number to scare the team', 'Ask the other coach'],
              right: 0,
              why: 'A baseline comes first. If the team took 5 shots a game, then “8 shots a game by midseason” is a goal. Without the baseline there is nothing to measure.',
            },
            {
              do: 'Pick the daily action',
              ask: 'Which process goal would most likely produce more shots?',
              replies: ['Try harder', 'Ten minutes of shooting at a moving ball in every practice', 'Be more aggressive'],
              right: 1,
              why: 'It is an action, it has a size, and the players control it. “Try harder” and “be aggressive” cannot be checked.',
            },
            {
              do: 'Set the check',
              see: 'Jasper writes “Fridays: count shots from the last game, post the number.” He crosses out “Never lose focus.” “Nobody can measure that,” he says.',
            },
          ],
          record: 'In your own words: what makes a goal something you can check on a Friday?',
          after: 'Exactly. If you cannot check it, you cannot coach it.',
        },
      },
      {
        note: {
          prompt: 'Pick a goal in your own life, such as a class, a gym habit or a sport. Write its baseline, one performance number and one daily action.',
          example: 'Goal: run a 5K. Baseline: I can run 1 mile without stopping. Performance: 2 miles by March 1. Daily action: run 15 minutes, three days a week.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A goal ladder with numbers',
          kind: 'write',
          prompt: 'Write a goal ladder for a real or imagined team. Three labeled lines: Outcome, Performance and Process. Give each a number or a date, and the performance goal a baseline.',
          starter: 'Outcome: do well. Performance: play better. Process: try hard.',
          tests: [
            { name: 'About 30 to 110 words', words: [30, 110] },
            { name: 'Has an Outcome line', uses: '\\boutcome\\b', flags: 'i' },
            { name: 'Has a Performance line', uses: '\\bperformance\\b', flags: 'i' },
            { name: 'Has a Process line', uses: '\\bprocess\\b', flags: 'i' },
            { name: 'Uses at least four numbers', count: '\\d+', min: 4 },
            { name: 'Names a baseline (was, now, last year, currently)', uses: '\\b(was|now|last (year|season)|currently|average)\\b', flags: 'i' },
          ],
          hints: [
            'Write the three labels first: Outcome:, Performance:, Process:.',
            'For performance, include where you are now: “22 turnovers a game, down to 16.”',
            'For process, give a size and a rhythm: “10 minutes, every practice.”',
          ],
          solution: 'Outcome: win 4 of our 12 games this season (we won 1 last year). Performance: cut turnovers to 16 a game by week 6; we average 22 now. Process: 10 minutes of passing under pressure every practice, and one player counts turnovers on a chart at each game.',
          review: 'Look for three labeled goals of the right kinds, each with a number or date, and a performance goal that names where the team is now. Flag vague process goals like “work hard” and outcome goals that the team does not control.',
          after: 'That is a ladder you could put on a wall. Keep the baseline on it so you can see progress.',
        },
      },
    ],
    recap: [
      'Start from evidence, such as the scorebook or video, and write down the baseline.',
      'A ladder runs from an outcome down to a performance number and daily process actions.',
      'Make numbers honest: a real baseline, a believable step, a date, and a way to measure.',
      'Keep goals few, controllable and checked every week. Let players help choose the process goals.',
    ],
    words: [
      { term: 'baseline', means: 'where a team or athlete stands now, measured before a goal is set' },
      { term: 'goal ladder', means: 'an outcome goal broken down into performance goals and daily process goals' },
      { term: 'scorebook', means: 'the written record of a game, used to find real patterns in what happens' },
      { term: 'measurable', means: 'able to be counted or checked so you know whether it was reached' },
    ],
    homework: {
      deed: 'Build a goal ladder for a real team and show it to one person',
      how: '1. Pick a real team: a rec league, intramural, club or school team you know. 2. Find one real baseline: last season’s record, a stat from a scorebook, or ask the coach what loses them games. 3. Write one outcome, one performance (with the baseline) and two process goals. 4. Show it to a player or coach and ask: “Could you check this on a Friday?” Fix one thing they point out. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'coach201-6',
    title: 'Hard talks: playing time and upset parents',
    minutes: 13,
    goals: [
      'Tell a player about a role or playing time in four steps',
      'Answer an upset parent by listening first and keeping other players out of it',
      'Set a waiting rule so hard talks happen calmly and in private',
    ],
    steps: [
      {
        say: 'In lesson 2 you learned clear instructions. Today the hard part: talking when someone is upset. The most common reason is playing time.',
        board: {
          title: 'Lesson 6: Hard Talks',
          lines: [
            'Telling a player about a role',
            'Listening to an upset parent',
            'What never to say',
            'A waiting rule that keeps it calm',
          ],
        },
      },
      { say: 'Start with the player. A player should never learn about a bench role from the lineup sheet. You tell her first, in private, before the game.' },
      {
        say: 'Four steps, in this order.',
        board: {
          title: 'Telling a player about her role',
          lines: [
            'SAY IT FIRST: before the game, in private',
            'SAY WHY: skills and behaviors, not comparisons',
            'SAY WHAT SHE CAN DO: one or two things to work on',
            'SAY WHEN: “Let’s check in two weeks”',
          ],
        },
      },
      { say: '“Comparisons” is the trap. “Jess is better than you” teaches nothing and hurts. “Your first step on defense is late; try this drill” gives her a path.' },
      { say: 'Be honest, too. Do not promise more time you may not give. Say what you will do: check again on a date. A kept small promise beats a broken big one.' },
      {
        check: {
          ask: 'You are moving a player to a smaller role. Which opening is best?',
          replies: ['Let her find out at game time', 'Meet her alone before the game, say it plainly, then say what she can work on', 'Tell the team group at once', 'Have her parent break it to her'],
          right: 1,
          why: 'She hears it from you, in private, with a reason and a next step. Surprise, an audience or a messenger all add embarrassment and take away her chance to respond.',
        },
      },
      { say: 'Now the parent. It is Saturday, the game just ended in a loss, and a parent walks up: “Why is my son only playing five minutes?”' },
      { say: 'Your gut wants to defend. Do not. That moment is the worst time to talk: they are upset, you are tired, and kids are listening.' },
      {
        say: 'Here is the order that works. Listening comes before explaining.',
        board: {
          title: 'Answering an upset parent',
          lines: [
            'LISTEN: let them finish, do not interrupt',
            'REPEAT: “You’re worried he isn’t getting enough time.”',
            'EXPLAIN: his own skills and what he is working on',
            'AGREE a next step: a call or meeting, a date',
          ],
        },
      },
      { say: 'Repeating what you heard is not agreeing. It tells the parent they were heard, and heard people calm down.' },
      { say: 'Then explain, and keep it about their child: one strength, one or two skills to build, and when you will look again. That is a plan, not an excuse.' },
      {
        say: 'Three things never to say, and the habit that protects you.',
        board: {
          title: 'What never to say',
          lines: [
            'Anything about another player’s ability',
            'Promises you may not keep (“He’ll start next week”)',
            'Anything while angry, or in front of players',
            'Habit: set a 24-hour waiting rule at the first meeting',
          ],
        },
      },
      { say: 'The 24-hour rule is a gift to both sides. A parent who waits a day writes a calmer message. A coach who waits a day answers better.' },
      {
        check: {
          ask: 'A parent says, “Why does Maya play more than my daughter?” What is the best reply?',
          replies: ['Maya is simply stronger right now', 'I don’t discuss other players. Let’s talk about your daughter and what she can work on', 'It is my decision', 'I will try to give her more time'],
          right: 1,
          why: 'You never discuss another child. Moving to her own skills and next steps keeps it fair and useful. The other replies compare, shut the parent out or make a promise.',
        },
      },
      {
        check: {
          ask: 'It is 11 PM. A parent’s angry email arrives. What do you do?',
          replies: ['Reply at once with a long defense', 'Forward it to the other parents', 'Reply tomorrow, shorter and calm, offering a call or meeting', 'Ignore it for the rest of the season'],
          right: 2,
          why: 'Waiting keeps you from writing something you regret. A reply the next day that offers to talk shows respect. Silence feels like contempt, and forwarding is a breach of trust.',
        },
      },
      {
        lab: {
          title: 'Jasper’s role play',
          at: 1,
          intro: 'Come to the whiteboard. Jasper will play a parent. You pick how I should answer each line.',
          steps: [
            {
              do: 'Hear the first line',
              see: 'Jasper, in his best parent voice: “My daughter practices every day and she sits! That is not fair!” He folds his arms.',
            },
            {
              do: 'Choose the first words',
              ask: 'How do you begin?',
              replies: ['“Her playing time is my call.”', '“It sounds like you’re worried she isn’t getting a real chance. Tell me more.”', '“Other kids work hard too.”'],
              right: 1,
              why: 'You listen and repeat first. It lowers the temperature and tells you what the real worry is before you say a word about your decision.',
            },
            {
              do: 'Hear the second line',
              see: 'Jasper unfolds his arms. “I just don’t know what she’s supposed to do to get more minutes.”',
            },
            {
              do: 'Choose the next step',
              ask: 'Which answer helps most?',
              replies: ['“Nothing, really, it is up to me.”', '“Two skills: her first step on defense and her left hand. We’ll recheck in four games.”', '“Ask her to talk to me.”'],
              right: 1,
              why: 'It gives a clear, honest path with a date. The parent leaves with something to do, which turns the argument into a plan.',
            },
          ],
          record: 'In your own words: what changed when Jasper felt heard?',
          after: 'Most upset parents are really asking, “Do you see my child?” Show that first, and the rest is easier.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should listen and repeat back what a parent said before you explain your decision.',
          look: ['heard', 'calm', 'worry', 'listen', 'trust'],
          model: 'A parent who feels heard is calmer and more willing to listen. Repeating the worry shows you understood it and shows what the real concern is. Only then does an explanation have a chance of being received.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Reply to an upset parent',
          kind: 'write',
          prompt: 'A parent emailed: “My son sits most games. Why?” Write your reply: thank them, repeat the worry, say you will focus on their son and offer a call or meeting. Do not mention other players.',
          starter: 'Your son plays less because Maya and Sam are better. Please stop emailing me.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Thanks the parent', uses: '\\b(thank|thanks|appreciate)\\b', flags: 'i' },
            { name: 'Shows you heard the worry', uses: '\\b(hear|heard|understand|sounds like|worried|concern|concerned)\\b', flags: 'i' },
            { name: 'Offers a call or meeting', uses: '\\b(call|meet|meeting|talk|chat)\\b', flags: 'i' },
            { name: 'Does not name or compare other players', lacks: '\\b(Maya|Sam|better than|worse than)\\b', flags: 'i' },
          ],
          hints: [
            'Open by thanking them for writing and saying what you heard: “It sounds like you are worried…”',
            'Keep it about their son: what he does well and one thing to work on.',
            'End with a next step and a time: “Could we talk by phone on Thursday?”',
          ],
          solution: 'Thank you for writing. It sounds like you are worried that your son is not getting enough chances to play, and I understand why that matters to you both. I would like to talk about where he is and what he can work on to earn more time. Could we talk by phone on Thursday evening, or meet before practice? I want him to have a good season.',
          review: 'The reply should thank, repeat the worry in the coach’s words, keep the focus on the parent’s own child, and propose a concrete next step. Flag any comparison to other players, defensiveness, or a promise of minutes.',
          after: 'Wait a day before you send it, then read it once more. If it still sounds calm, send it.',
        },
      },
    ],
    recap: [
      'Tell a player first, in private: say why, say what she can do, and say when you will check.',
      'With an upset parent: listen, repeat the worry, explain about their own child, agree a next step.',
      'Never discuss another player, promise what you may not give, or answer while angry or in front of players.',
      'A 24-hour waiting rule, set early, makes hard talks calmer for everyone.',
    ],
    words: [
      { term: 'role', means: 'the part a player has on the team, such as starter, rotation player or developing player' },
      { term: '24-hour rule', means: 'a team rule that parents wait a day after a game before raising a concern' },
      { term: 'repeat back', means: 'saying in your own words what someone just told you, so they know they were heard' },
      { term: 'next step', means: 'a clear action and date that closes a hard talk, such as a call on Thursday' },
    ],
    homework: {
      deed: 'Practice a playing-time talk out loud and record it',
      how: '1. Write a four-line script: say it first, say why, say what to work on, say when you will check. 2. Ask a friend to play a player who just learned she is on the bench; use a real sport you know. 3. Say the talk out loud, once, and record the audio on your phone. 4. Listen back: did you compare her to anyone? Did you promise minutes? Redo it once if you did. Keep the recording. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'coach201-7',
    title: 'Gray-area calls under pressure',
    minutes: 13,
    goals: [
      'Use the three-part test plus two more questions on situations with no clear rule',
      'Handle a sick or hurt athlete by acting, not diagnosing',
      'Write a short decision note that shows what you did and who you told',
    ],
    steps: [
      {
        say: 'In lesson 3 you learned the three-part test. Real days are messier than the cards. Today we practice the calls with no easy answer.',
        board: {
          title: 'Lesson 7: Gray-Area Calls',
          lines: [
            'The test, plus two more questions',
            'A heat day and a hurt player',
            'A body-talk question from a player',
            'The decision note',
          ],
        },
      },
      {
        say: 'Keep the test, purpose, public, permission, and add two questions for hard moments.',
        board: {
          title: 'Five questions for a gray call',
          lines: [
            'PURPOSE: is it for the athlete’s sport or safety?',
            'PUBLIC: could others see or read it?',
            'PERMISSION: is it welcome, and do parents know?',
            'EXPLAIN: could I say it aloud to the parents?',
            'SECOND ADULT: who else should know or help?',
          ],
        },
      },
      { say: 'The explain question is my favorite. If you would not want to read what you did aloud at the next parent meeting, stop and rethink it.' },
      { say: 'The second-adult question is the quiet one. Hard calls feel lighter when someone else knows. A coach who decides alone makes mistakes alone.' },
      { say: 'First case. A parent says: “I work nights. Could you drive my daughter home after practice every week?” It is kind, and it is a trap.' },
      {
        say: 'One-on-one rides fail the test. A better answer is a carpool set up the right way.',
        board: {
          title: 'A carpool done right',
          lines: [
            'Three or more kids, never one alone with you',
            'Written permission from every parent',
            'A second adult in the car with you, every ride',
            'Drop-offs at the door, with the parent seen',
          ],
        },
      },
      {
        check: {
          ask: 'The one carpool option is you driving one player alone on Tuesdays. What is the best response?',
          replies: ['Say yes, just this once', 'Say no kindly, offer to help the parent set up a carpool with other families', 'Say yes but ask her to sit in the back', 'Say nothing and hope it goes away'],
          right: 1,
          why: 'You protect the player and yourself, and you still help the family. “Just this once” becomes a pattern, and the seat does not change the one-on-one problem.',
        },
      },
      { say: 'Second case. It is 95 degrees. A player says, “I feel dizzy.” This is not a gray call. It is a health call, and you act.' },
      {
        say: 'You do not diagnose. You protect and you get help.',
        board: {
          title: 'A dizzy player on a hot day',
          lines: [
            'Stop the activity. Move her to shade.',
            'Give water if she is alert. Loosen gear.',
            'Never leave her alone. Tell a parent.',
            'Confused, faint, or not sweating? Call 911.',
          ],
        },
      },
      { say: 'Heat illness gets serious fast. If a player is confused, faints or acts strangely, do not wait and see. Call 911 and keep cooling her down.' },
      { say: 'Third case, a quiet one. A teenager asks, “Coach, do you think I should lose weight for this sport?” Your answer matters more than you think.' },
      { say: 'Say it plainly: you are not a doctor or a dietitian. Your job is to notice, listen kindly and send her to someone who is. That is care, not avoidance.' },
      { say: 'Do not give weight advice. Talk about skills, strength, sleep and energy. Name a doctor or dietitian as the right person, and tell her parent.' },
      {
        check: {
          ask: 'A player asks whether she should cut calories before the season. What is the best reply?',
          replies: ['Yes, lighter is faster', 'Say nothing and change the subject', 'Weigh her publicly each week', 'Talk about strength and energy, suggest her doctor or a dietitian, and let her parent know'],
          right: 3,
          why: 'Comments on weight can do harm, and you are not a medical professional. Referring her protects her. Public weigh-ins and changing the subject both fail her.',
        },
      },
      {
        lab: {
          title: 'Jasper’s gray-area cards',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has four gray cards. Run the five questions on each.',
          steps: [
            {
              do: 'Turn over card one',
              ask: 'A player’s parent offers you a gift card for “all your extra time.” What is the best response?',
              replies: ['Keep it quietly', 'Thank them, decline a personal gift, and suggest a team donation or a note', 'Take it and give the player more minutes'],
              right: 1,
              why: 'A private gift can look like a payment for favors. Declining kindly and pointing to the team keeps it public and keeps playing time out of it.',
            },
            {
              do: 'Turn over card two',
              ask: 'A player slips off to the locker room alone, crying. What do you do?',
              replies: ['Follow her in and close the door', 'Ask a second adult to go with you, or send one, and call to her from the doorway', 'Let her cry; it is none of your business'],
              right: 1,
              why: 'She needs care, and the test says not alone and not private. A second adult covers both. Ignoring her fails duty of care.',
            },
            {
              do: 'Turn over card three',
              see: 'Jasper wrote: “A player is mean to a teammate in the group chat.” Under it: “Screenshot, take it out of the chat, talk to both players, tell the parents what I saw.”',
            },
            {
              do: 'Turn over card four',
              ask: 'A coach from another team asks to take your star player to a private “camp.” What is your first step?',
              replies: ['Say yes; it is good exposure', 'Ask for details in writing, talk with the parents, and have the club or school look at it', 'Tell the player to decide alone'],
              right: 1,
              why: 'Any offer involving your player goes through the parents and the organization. Details in writing and a second adult let people check it.',
            },
          ],
          record: 'In your own words: which question, explain or second adult, would help you most in a real moment?',
          after: 'None of those had a rule written for it. The questions are the rule.',
        },
      },
      {
        note: {
          prompt: 'Write about a situation you might face as a coach where no rule gives the answer. Which of the five questions would you ask first?',
          example: 'A player asks me to keep a secret from her parents. I would ask EXPLAIN first: could I say this aloud to her parents? The answer is probably no.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A decision note',
          kind: 'write',
          prompt: 'Write a decision note on a gray call you made or might make: what happened, which question guided you, what you did, who you told. Use at least four sentences and no secrets.',
          starter: 'I handled it myself. Nobody needs to know.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Uses one of the test questions', uses: '\\b(purpose|public|permission|explain|second adult)\\b', flags: 'i' },
            { name: 'Says who was told', uses: '\\b(told|tell|informed|notified|called|emailed|let .{1,20} know)\\b', flags: 'i' },
            { name: 'Names a parent or another adult', uses: '\\b(parent|parents|mother|father|guardian|mom|dad|director|coach|league)\\b', flags: 'i' },
            { name: 'Keeps no secret', lacks: '\\b(secret|nobody needs to know|no one needs to know)\\b', flags: 'i' },
          ],
          hints: [
            'Say what happened in one or two plain sentences.',
            'Name the question you used: “I asked whether I could explain it to the parents.”',
            'Say what you did and who you told, with a day or time.',
          ],
          solution: 'On Tuesday a player asked if she should lose weight for the season. I asked whether I could explain my answer to her parents, and I decided I could. I told her I would talk about strength and energy, and that her doctor was the right person for weight questions. That evening I told her mother what the player asked and how I answered, and I wrote this note for the club director.',
          review: 'The note should state what happened plainly, name which of the five questions guided the coach, say what the coach did, and say who was told, with a parent or another adult involved. Flag secrecy, diagnosis and notes that skip the who-was-told.',
          after: 'A note like that is your best friend if anyone ever asks. Write it the same day.',
        },
      },
    ],
    recap: [
      'For gray calls, ask purpose, public, permission, then: could I explain this to the parents, and who else should know?',
      'Rides alone fail the test. Help families arrange a group carpool with written permission instead.',
      'A sick or hurt player: stop, protect, get help. You never diagnose. Confusion or fainting on a hot day means 911.',
      'Never give weight advice. Talk strength and energy, refer to a doctor or dietitian, tell the parent. Write a note the same day.',
    ],
    words: [
      { term: 'gray area', means: 'a situation that no written rule clearly covers, where judgment is needed' },
      { term: 'second adult', means: 'another responsible adult who is present or informed, which protects athletes and the coach' },
      { term: 'decision note', means: 'a short written record of what happened, what the coach did and who was told' },
      { term: 'referral', means: 'sending an athlete to a professional, such as a doctor or dietitian, instead of handling it yourself' },
      { term: 'heat illness', means: 'a serious condition from heat and exertion; confusion or fainting needs 911' },
    ],
    homework: {
      deed: 'Make a pocket card of your five gray-call questions and find a real code',
      how: '1. Write the five questions on a phone note or index card. 2. Find a real code of conduct for coaches: your school, a local rec league or a youth club, usually on its website. 3. Read it and find one rule that matches a lesson from this unit. 4. Add the safety contact’s name or number to your card. Show the card to someone. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'coach201-8',
    title: 'Season math: minutes, rosters and rotations',
    minutes: 13,
    goals: [
      'Work out equal playing time for any roster, field size and game length',
      'Check an answer by estimating before and after you calculate',
      'Split a roster into balanced teams without a popularity contest',
    ],
    steps: [
      {
        say: 'Fair play is a promise that sounds simple and fails in practice, because nobody did the math. Today we do the math, and learn to check it.',
        board: {
          title: 'Lesson 8: Season Math',
          lines: [
            'Equal playing time by the numbers',
            'Check by estimating',
            'Practice minutes by percent',
            'Balanced teams: the snake draft',
          ],
        },
      },
      { say: 'You have probably seen a coach hand out minutes by feel. Parents notice. A coach with a number can say “every player gets about 28,” and mean it.' },
      { say: 'Start with one idea: player-minutes. A game has a number of minutes and a number of players on the field. Multiply them. That is the total to share.' },
      {
        say: 'Worked once. A 7-on-7 soccer team has 10 players. The game is two 20-minute halves.',
        board: {
          title: 'Equal playing time, worked',
          lines: [
            'Game length: 2 × 20 = 40 minutes',
            'Player-minutes: 7 on field × 40 = 280',
            'Share among 10 players: 280 ÷ 10 = 28 minutes each',
            'Every player: 28 of 40 minutes, about 70%',
          ],
        },
      },
      { say: 'Notice the order: players on the field, times minutes, divided by roster. Divide the other way and you get nonsense. Here is how to catch it.' },
      {
        check: {
          ask: 'A 5-on-5 game lasts 40 minutes and the roster has 8 players. How many minutes should each player get?',
          replies: ['20 minutes', '25 minutes', '5 minutes', '64 minutes'],
          right: 1,
          why: 'Player-minutes: 5 × 40 = 200. Share among 8 players: 200 ÷ 8 = 25. If you got 64, you divided the wrong way, and no one can play longer than the game.',
        },
      },
      {
        lab: {
          title: 'Jasper checks his math',
          at: 1,
          intro: 'Come to the whiteboard. Jasper wrote his playing-time math, and I want you to catch a mistake.',
          steps: [
            {
              do: 'Read his work',
              see: 'Jasper: “10 players, 7 on the field, 40 minutes. 10 × 40 ÷ 7 = 57 minutes each.” He looks proud.',
            },
            {
              do: 'Estimate first',
              ask: 'The game is only 40 minutes long. Can one player get 57?',
              replies: ['Yes, it is close', 'No, nobody can play longer than the game', 'Only a goalkeeper can'],
              right: 1,
              why: 'A quick estimate catches the error. No answer can be bigger than the game. The check takes five seconds and saves an embarrassing lineup.',
            },
            {
              do: 'Fix the setup',
              ask: 'Which setup is right?',
              replies: ['7 × 40 ÷ 10', '10 × 40 ÷ 7', '40 ÷ 7 ÷ 10'],
              right: 0,
              why: 'Players on the field times minutes gives player-minutes. Divide by the roster. 7 × 40 = 280, and 280 ÷ 10 = 28 minutes.',
            },
            {
              do: 'Check the other way',
              see: 'Jasper adds it up: ten players × 28 minutes = 280. “It matches the 280 we had,” he says. “Now I trust it.”',
            },
          ],
          record: 'In your own words: what are two quick ways to check a playing-time answer?',
          after: 'Estimate before, add up after. Those two habits catch almost every mistake.',
        },
      },
      {
        solve: {
          title: 'Equal minutes for a basketball team',
          prompt: 'A basketball team has 12 players. Five are on the court at a time. The game is four 8-minute quarters. How many minutes should each player get for equal playing time? Round to two decimals.',
          answer: 13.33,
          tolerance: 0.05,
          unit: 'minutes',
          accept: ['13 1/3', '13.3'],
          hints: [
            'First find the game length: 4 quarters × 8 minutes.',
            'Player-minutes = 5 players on the court × the game length.',
            'Game is 32 minutes. 5 × 32 = 160. Now divide by 12 players.',
          ],
          solution: 'Game length: 4 × 8 = 32 minutes. Player-minutes: 5 × 32 = 160. Share among 12 players: 160 ÷ 12 = 13.33 minutes each. Check: 12 × 13.33 is about 160.',
          after: 'About 13 minutes each. Now you know what “everyone plays” costs, and you can tell parents the number.',
        },
      },
      { say: 'Real life will not divide cleanly. Players arrive late, a child gets hurt, a game runs short. Treat the number as a target and fix it at halftime.' },
      { say: 'Next, practice time by percent. You plan the share of practice for each skill, then turn that into minutes. Percent of the total, not of one practice.' },
      {
        say: 'Worked once.',
        board: {
          title: 'Practice minutes by percent',
          lines: [
            '8 weeks × 2 practices = 16, minus 2 holidays = 14',
            '14 practices × 75 minutes = 1,050 minutes',
            'Fitness 20%: 0.20 × 1,050 = 210 minutes',
            'Check: 210 ÷ 14 practices = 15 minutes a practice',
          ],
        },
      },
      {
        solve: {
          title: 'Minutes for scrimmages',
          prompt: 'A team practices twice a week for 9 weeks, and loses 2 practices to a holiday. Each practice is 75 minutes. You want 40% of all practice time spent on scrimmages. How many minutes is that?',
          answer: 480,
          unit: 'minutes',
          accept: ['480 minutes', '480 min'],
          hints: [
            'Count practices: 2 × 9, then take away 2.',
            'Multiply the practices by 75 for the total minutes.',
            '16 practices × 75 = 1,200 minutes. Take 40% of that: 0.4 × 1,200.',
          ],
          solution: 'Practices: 2 × 9 = 18, minus 2 = 16. Total time: 16 × 75 = 1,200 minutes. Scrimmages: 40% of 1,200 = 480 minutes, which is 30 minutes a practice.',
          after: '30 minutes a practice is a lot of game play. That might be exactly what you want. The math lets you decide on purpose.',
        },
      },
      { say: 'Equal minutes also mean equal looks. Write the rotation on the whiteboard before the game so nobody, including you, forgets who sits next.' },
      { say: 'Fairness also covers practice. Count touches, not only minutes: a player who stands in line for ten minutes got a practice but not a rep.' },
      { say: 'Last tool: balanced teams. A rec coach often splits twelve kids into two scrimmage teams. Skip captains’ picks, because someone is always picked last.' },
      {
        say: 'Rank the players from your own notes, then snake the picks.',
        board: {
          title: 'The snake draft (two teams)',
          lines: [
            'Rank players 1 to 12 from your tryout notes',
            'Team A gets 1, Team B gets 2',
            'Then reverse: B gets 3, A gets 4, A gets 5, B gets 6…',
            'Swap the teams around every few weeks',
          ],
        },
      },
      {
        check: {
          ask: 'Why is a snake draft fairer than two captains picking in turn?',
          replies: ['It is not; captains know best', 'It balances ability and nobody is picked last in front of friends', 'It makes the teams random every time', 'It saves the coach from ranking anyone'],
          right: 1,
          why: 'Reversing the order evens out the top picks, so the teams are close. And you do the picking from your notes, so no child is chosen last in front of the group.',
        },
      },
      {
        note: {
          prompt: 'Write the formula for equal playing time in your own words, then try it on a team you know.',
          example: 'Players on the field × game minutes ÷ players on the roster. For my intramural team: 6 × 50 ÷ 9 = 33 minutes each.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Equal playing time = players on the field × game minutes ÷ players on the roster.',
      'Estimate first and add up after: no player can get more minutes than the game has.',
      'Plan practice by percent of the total minutes, after you subtract holidays and cancellations.',
      'Use a snake draft from your own notes to balance teams so no child is picked last.',
    ],
    words: [
      { term: 'player-minutes', means: 'players on the field times minutes of the game, the total playing time to share' },
      { term: 'rotation', means: 'a planned order for substituting players so each gets a set share of playing time' },
      { term: 'estimate', means: 'a quick rough answer used to check whether a calculated one is reasonable' },
      { term: 'snake draft', means: 'picking players in an order that reverses each round so the teams stay balanced' },
    ],
    homework: {
      deed: 'Do the playing-time math for a real league and build a rotation chart',
      how: '1. Look up a real youth or rec league near you (or a sport you play) and find the game length and number of players on the field. 2. Pick a roster size, 9 to 13. 3. Work out each player’s equal minutes, and check it by estimating and adding up. 4. In Google Sheets, Excel or on paper make a chart of quarters or halves down the side and players across, marking who is on. 5. Add each row and column; do the totals match? Save it. 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'coach201-9',
    title: 'The first parent meeting and the team handbook',
    minutes: 13,
    goals: [
      'Plan a thirty-minute parent meeting and send the handbook ahead of it',
      'Write a one-page handbook that adds to the league’s rules, not replaces them',
      'Send a welcome email an employer or league would recognize as professional',
    ],
    steps: [
      {
        say: 'Welcome to unit 3. Each lesson is now one real case from the job. Today: Dana, a new volunteer coach, has three days before her first parent meeting.',
        board: {
          title: 'Lesson 9: The First Parent Meeting',
          lines: [
            'The tools a new coach really uses',
            'A thirty-minute agenda',
            'A one-page team handbook',
            'The welcome email',
          ],
        },
      },
      { say: 'Dana coaches an under-10 rec soccer team: twelve families, a league she has never worked with, and a first practice on Saturday. What does she need?' },
      {
        say: 'Here is the real toolkit. Nothing fancy, and every coach has used some version of it.',
        board: {
          title: 'A new coach’s tools',
          lines: [
            'The league manual and code of conduct: read first',
            'A team app, such as TeamSnap or SportsEngine',
            'Google Docs or Word for a one-page handbook',
            'Google Forms for a volunteer sign-up',
          ],
        },
      },
      { say: 'Rule one: the league’s rules come first. Read its manual before you write a word. Your handbook adds to those rules and never replaces them.' },
      {
        say: 'Meeting plan. Keep it to thirty minutes, and email the handbook before you arrive, so the meeting is for questions, not for reading aloud.',
        board: {
          title: 'A thirty-minute meeting',
          lines: [
            'Welcome and names: 3 minutes',
            'My philosophy in plain words: 5 minutes',
            'Schedule and logistics: 7 minutes',
            'Safety and communication: 7 minutes',
            'Volunteers 3, then questions 5',
          ],
        },
      },
      {
        say: 'The handbook is one page. If it runs longer, nobody reads it. These are the sections that matter.',
        board: {
          title: 'The one-page handbook',
          lines: [
            'Who I am and what I value',
            'Practices and games: dates, place, arrive-by time',
            'Playing time: what families can expect',
            'Communication: one channel and a 24-hour rule',
            'Safety: water, injuries, rides, code of conduct',
          ],
        },
      },
      { say: 'Make the playing-time promise plain, and only as big as you can keep.' },
      { say: '“Every player plays about half of every game” is clear. “Everyone gets equal time” is easy to break.' },
      { say: 'Medical and allergy details belong on the league’s own form, which you carry in your bag.' },
      { say: 'Do not collect them in a group chat, and never repeat one family’s details to another.' },
      {
        check: {
          ask: 'A parent wants you to know their son’s peanut allergy. Where should that information go?',
          replies: ['In the team group chat so everyone knows', 'On the league’s medical form, which you keep in your bag', 'In your head only', 'On a poster at the field'],
          right: 1,
          why: 'The form is private, written and in your hands when you need it. A group chat spreads private health facts, and memory fails when it matters.',
        },
      },
      { say: 'Share the work: snacks, water, a scorekeeper, a team parent. A sign-up form shows every family the same list, so nobody is volunteered by surprise.' },
      { say: 'Then the welcome email. It is the real handoff: it goes out the day before, with the handbook attached. Short, warm, one ask.' },
      {
        say: 'Here is the shape of a welcome email.',
        board: {
          title: 'A welcome email',
          lines: [
            'Subject: team name, “Welcome”, first date',
            'Line one: a welcome and who you are',
            'Three facts: day, time, place',
            'Attached: the handbook. One ask: reply or sign up.',
            'Sign with your phone or email',
          ],
        },
      },
      {
        check: {
          ask: 'Which line should open the welcome email?',
          replies: ['Please read the whole handbook before asking me anything.', 'Welcome! I’m Dana, your under-10 coach, and I’m glad your child is on the team.', 'We are going to win this year.', 'Practice is Saturday.'],
          right: 1,
          why: 'It is warm, says who you are and sets a friendly tone. Orders sound cold, a prediction promises too much, and four bare words tell them nothing.',
        },
      },
      {
        lab: {
          title: 'Check Dana’s draft handbook',
          at: 1,
          intro: 'Come to the whiteboard. Jasper copied Dana’s first draft onto it. Let’s check it against the league’s rules.',
          steps: [
            {
              do: 'Read the draft',
              see: 'It says: “I’ll text players directly about practice. Medical info: send it to me by text. Playing time is my decision. Don’t complain.”',
            },
            {
              do: 'Fix the messages',
              ask: 'The league wants coaches to message in channels parents can see. What should Dana write?',
              replies: ['Keep texting players directly', 'Message only in the team app or group chat, with parents included', 'Message players on social media'],
              right: 1,
              why: 'Open channels protect the players and Dana, and it is what most leagues require. Direct texts to children fail the three-part test.',
            },
            {
              do: 'Fix the medical line',
              ask: 'What should replace “send medical info by text”?',
              replies: ['Fill in the league’s medical form and hand it to me', 'Email me a photo of the form', 'Tell the other parents'],
              right: 0,
              why: 'The league’s form is the right container, and Dana keeps it in her bag. Texts and emails of health information can travel anywhere.',
            },
            {
              do: 'Fix the tone',
              see: 'Jasper rewrites the last line: “I’m happy to talk about playing time. Please wait 24 hours after a game and message me, and we’ll set a time.”',
            },
          ],
          record: 'In your own words: what did Dana’s draft get wrong that the league would have noticed?',
          after: 'A handbook is a promise to the families. Check it against the real rules before you hand it over.',
        },
      },
      {
        explain: {
          ask: 'Explain why a coach puts the 24-hour rule in writing before the season starts, not after the first complaint.',
          look: ['calm', 'fair', 'before', 'everyone', 'rule'],
          model: 'A rule announced before any problem applies to everyone and does not look aimed at one parent. It gives families a calm path to raise a concern and gives the coach time to answer well.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The welcome email',
          kind: 'write',
          prompt: 'Write the welcome email to the parents of your team: a welcome, the first practice day, time and place, the handbook attached, and one thing you want them to do. At least five sentences.',
          starter: 'Hi all. Practice is Saturday.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Welcomes the families', uses: '\\bwelcome\\b', flags: 'i' },
            { name: 'Gives a day', uses: '\\b(mon|tues|wednes|thurs|fri|satur|sun)day\\b|\\b\\d{1,2}/\\d{1,2}\\b', flags: 'i' },
            { name: 'Gives a time', uses: '\\b\\d{1,2}(:\\d\\d)?\\s?(am|pm|a\\.m\\.|p\\.m\\.)\\b|\\b\\d{1,2}:\\d\\d\\b', flags: 'i' },
            { name: 'Mentions the handbook', uses: '\\b(handbook|attached|attachment)\\b', flags: 'i' },
            { name: 'Asks for one thing (reply, sign up, fill in)', uses: '\\b(reply|sign up|fill|let me know|please)\\b', flags: 'i' },
          ],
          hints: [
            'Open warmly: “Welcome! I’m … and I’m glad your child is on the team.”',
            'Give three facts: the day, the time and the place, with an arrive-by time.',
            'Say the handbook is attached, then ask for one thing, such as a reply with allergies on the form.',
          ],
          solution: 'Subject: Welcome to the Comets, first practice Saturday. Welcome, families! I’m Dana, your under-10 coach, and I’m glad your child is on the team. Our first practice is Saturday at 9:00 AM at Oak Park, Field 2; please arrive by 8:50. The one-page handbook is attached and covers games, playing time and how to reach me. Please reply to confirm that you got this, and bring the league’s signed medical form. I’ll see you on the field.',
          review: 'The email should open warmly, give day, time and place, mention the attached handbook and make one clear ask. Flag any email that is cold, long or missing a fact a parent needs on Saturday morning.',
          after: 'Send it the day before, not the morning of. Parents plan their weekends around coaches.',
        },
      },
    ],
    recap: [
      'Read the league’s manual and code of conduct first. Your handbook adds to them.',
      'Run a thirty-minute meeting, with the handbook sent ahead so the time is for questions.',
      'Keep health information on the league’s form in your bag, not in group chats.',
      'A welcome email is warm, short and complete: who you are, day, time, place, the handbook and one ask.',
    ],
    words: [
      { term: 'league manual', means: 'the league’s written rules and code of conduct, which come before a coach’s own rules' },
      { term: 'handbook', means: 'a one-page team document that tells families what to expect and how to reach the coach' },
      { term: 'team app', means: 'a program such as TeamSnap or SportsEngine for schedules, messages and sign-ups' },
      { term: 'team parent', means: 'a parent volunteer who helps organize snacks, rides and communication' },
    ],
    homework: {
      deed: 'Write a one-page team handbook and get one reader’s comments',
      how: '1. Pick a real or imagined team. 2. Find a real league’s code of conduct online and read it for five minutes. 3. In Google Docs or Word write one page with the five sections from today, and put the league rules in your own words. 4. Ask one person who has played a sport or has a child in one: “What would you want to know that this does not say?” Add one thing. Save it as a PDF. 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'coach201-10',
    title: 'Rosters, forms and the paperwork of a season',
    minutes: 13,
    goals: [
      'Name the forms a team needs and what each one protects',
      'Keep private information private and know what a waiver does and does not do',
      'Report the status of the paperwork to a league coordinator in a short email',
    ],
    steps: [
      {
        say: 'Paperwork is the part nobody posts about, and the part that matters on the day something goes wrong. Meet Marcus, who coaches a 12U baseball team.',
        board: {
          title: 'Lesson 10: Paperwork of a Season',
          lines: [
            'The forms, and what each is for',
            'Privacy and waivers',
            'Coach requirements',
            'A status email to the league',
          ],
        },
      },
      { say: 'The club’s coordinator, Priya, has sent him a checklist. Everything is due by Friday, before the first practice on Saturday.' },
      {
        say: 'This is the paperwork almost every youth team has, with a reason for each.',
        board: {
          title: 'The paperwork of a team',
          lines: [
            'Roster and registration: who is on the team',
            'Emergency and medical form: for every player',
            'Waiver or release: signed by a parent',
            'Permission slips: trips and photos',
            'Coach screening and training: required by the league',
          ],
        },
      },
      { say: 'Ages first. The league checks each player’s age against the age group. That is its job, not yours. Send the names it asks for and nothing more.' },
      { say: 'The emergency form has parent phone numbers, a second contact, allergies, conditions and a doctor. You carry a copy to every practice and game.' },
      { say: 'Those forms are private. Keep them in a folder in your bag, not in a group chat or on a shared drive.' },
      { say: 'At season end, return or shred them as the league says. Private means private all the way to the end.' },
      { say: 'A waiver is a form a parent signs to accept the normal risks of the sport. It does not excuse carelessness, and how courts treat it varies by state.' },
      {
        check: {
          ask: 'Every parent signed the league’s waiver. What does that change about the coach’s duties?',
          replies: ['Nothing; duty of care still applies', 'The coach no longer has to supervise', 'The coach can skip the emergency plan', 'The coach is protected from any lawsuit'],
          right: 0,
          why: 'A waiver covers normal risks, not carelessness. You still supervise, prepare and respond. Do not treat a signature as permission to cut corners.',
        },
      },
      { say: 'Coach requirements vary. Many leagues ask for a background check, a first-aid or CPR card, and training such as concussion education or SafeSport.' },
      { say: 'All U.S. states have youth concussion laws, and many require coaches to complete training. Check your state and your league; do not guess.' },
      {
        say: 'Before the first practice, a checklist. Print it or keep it in a note.',
        board: {
          title: 'Before the first practice',
          lines: [
            'Screening and required courses done',
            'Every form in hand, one folder',
            'First-aid kit stocked and in the bag',
            'Field address and nearest hospital written down',
            'Who calls 911, and where the phone works',
          ],
        },
      },
      {
        solve: {
          title: 'How many forms are missing?',
          prompt: 'Marcus has 14 players. Each needs 3 forms: emergency, waiver and photo permission. So far he has 9 emergency forms, 12 waivers and 10 photo permissions. How many forms are still missing?',
          answer: 11,
          unit: 'forms',
          accept: ['11 forms'],
          hints: [
            'Total needed: 14 players times 3 forms each.',
            'Forms in hand: add 9, 12 and 10.',
            '42 needed, 31 in hand. Subtract.',
          ],
          solution: 'Needed: 14 × 3 = 42. In hand: 9 + 12 + 10 = 31. Missing: 42 − 31 = 11 forms.',
          after: 'Eleven is a number you can send. “Most are in” is not.',
        },
      },
      {
        say: 'Now the handoff. Priya does not want a story. She wants numbers, names of what is missing, and a date.',
        board: {
          title: 'A status email to the coordinator',
          lines: [
            'Subject: team, “forms status”, today’s date',
            'What is done, in numbers',
            'What is missing, and from whom',
            'Your plan and the date you will finish',
            'What you need from her, if anything',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line of a status email is best?',
          replies: ['Things are mostly fine, just a few forms to chase.', 'As of Thursday, 31 of 42 forms are in; 11 are missing from five families.', 'I’m really busy this week.', 'Why do we need all these forms?'],
          right: 1,
          why: 'It is specific, with a date, a count and where the gap is. Vague or complaining lines make the coordinator ask follow-up questions.',
        },
      },
      {
        lab: {
          title: 'Sort the paperwork',
          at: 0,
          intro: 'Come to the demonstration table. Jasper laid out a pile of papers. Decide where each one belongs.',
          steps: [
            {
              do: 'Pick up the first paper',
              ask: 'A player’s emergency form lists an allergy. Where does it go?',
              replies: ['In your folder in your bag, with the others', 'In the group chat so parents can see', 'On the team’s shared drive'],
              right: 0,
              why: 'It is private health information. A folder you carry keeps it safe and available. The other two spread it.',
            },
            {
              do: 'Pick up the second paper',
              see: 'A signed waiver. Jasper checks a box on the tracker and puts it in the folder. “Signed, dated, parent’s name printed,” he says. “I check all three.”',
            },
            {
              do: 'Pick up the third paper',
              ask: 'A form arrives unsigned. What do you do?',
              replies: ['Treat it as done; the child is here', 'Ask the family to sign it before the child plays', 'Sign it yourself'],
              right: 1,
              why: 'An unsigned form is not a form. Ask kindly and set a date. Signing for a parent would be falsifying a record.',
            },
            {
              do: 'Check the tracker',
              see: 'Jasper adds a column: “Date received.” “If anyone asks later, I can show what I had and when.”',
            },
          ],
          record: 'In your own words: what are two reasons to keep the paperwork organized?',
          after: 'Tidy paper is what lets you answer one question on a bad day: what did we know, and when?',
        },
      },
      {
        note: {
          prompt: 'List the three things you would check first for a team you coach, and why each comes before the first practice.',
          example: 'Screening and training done, because the league will not let me coach without it. Forms in hand, so I can help a hurt player. Field address, so I can tell 911.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Status email to the coordinator',
          kind: 'write',
          prompt: 'Write Marcus’s status email to Priya: how many forms are in, what is missing, when he will finish and what he needs from her. At least five sentences.',
          starter: 'Hi Priya. Things are mostly fine.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Uses at least three numbers', count: '\\d+', min: 3 },
            { name: 'Names what is missing (missing, still need, outstanding)', uses: '\\b(missing|still need|outstanding|waiting on|not yet)\\b', flags: 'i' },
            { name: 'Gives a date or a day to finish', uses: '\\b(by|before|on) (mon|tues|wednes|thurs|fri|satur|sun)day\\b|\\b\\d{1,2}/\\d{1,2}\\b', flags: 'i' },
            { name: 'Mentions the forms', uses: '\\b(form|forms|waiver|waivers|medical)\\b', flags: 'i' },
            { name: 'Asks for something or offers help', uses: '\\b(could you|can you|please|would you|let me know)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the count: “As of Thursday, 31 of 42 forms are in.”',
            'Say what is missing and from how many families, without naming a child’s health details.',
            'Give your plan with a day, and ask for one thing, such as a reminder email.',
          ],
          solution: 'Subject: Comets forms status, Thursday. Hi Priya, here is where we stand. As of Thursday, 31 of 42 forms are in, and 11 are still missing from five families. I have 9 emergency forms, 12 waivers and 10 photo permissions. I will call the five families tonight and collect the rest by Friday. Could you send a reminder email to the whole team from the club? Thank you for your help.',
          review: 'The email should open with a count and date, say what is missing and from how many families, give a plan with a day, and make a specific ask. Flag stories, complaints, and any mention of a child’s medical details in an email.',
          after: 'That is an email a coordinator can act on in thirty seconds. Coaches who send them get help faster.',
        },
      },
    ],
    recap: [
      'A team’s paperwork: roster, emergency and medical forms, waivers, permission slips, and coach screening and training.',
      'Keep health information in a private folder you carry, never in a group chat. Return or shred it as the league says.',
      'A waiver covers normal risks of the sport, not carelessness. Duty of care still applies.',
      'A status email gives numbers, what is missing, a plan with a date, and one clear ask.',
    ],
    words: [
      { term: 'waiver', means: 'a form a parent signs to accept the normal risks of a sport; it does not excuse carelessness' },
      { term: 'emergency form', means: 'a card with a player’s contacts, allergies and conditions, carried to every practice and game' },
      { term: 'screening', means: 'the background check and training a league requires before an adult can coach' },
      { term: 'tracker', means: 'a simple spreadsheet or list showing what has been received and from whom' },
    ],
    homework: {
      deed: 'Build a form tracker and read one real league’s forms',
      how: '1. In Google Sheets or Excel make a tracker for a 12-player team: players down the side; columns for emergency form, waiver, photo permission and date received. 2. Find a real youth league’s registration or medical release form online and read it. 3. Write down three things it asks for and one thing it promises about privacy. 4. Add a row of totals with a formula. Use made-up names only. Save the file. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'coach201-11',
    title: 'Game day: lineups, officials and the huddle',
    minutes: 13,
    goals: [
      'Pack for and arrive at a game ready for anything, including an injury',
      'Run a fair substitution plan and speak to officials the way a professional does',
      'Send parents a short post-game note that names something specific',
    ],
    steps: [
      {
        say: 'Meet Kemal. His under-12 basketball team plays at 10 on Saturday against the unbeaten team. A good game day starts the night before.',
        board: {
          title: 'Lesson 11: Game Day',
          lines: [
            'The game bag and the arrival',
            'A lineup that stays fair',
            'Officials: how to disagree',
            'The huddle and the post-game note',
          ],
        },
      },
      {
        say: 'Start with the bag. If you forget something, kids pay for it.',
        board: {
          title: 'The game-day bag',
          lines: [
            'Roster, lineup card and rotation chart',
            'Emergency forms and a stocked first-aid kit',
            'Water, an ice pack, a spare ball and a pump',
            'Pen, clipboard, charged phone',
            'Field address and the plan for an injury',
          ],
        },
      },
      { say: 'Arrive thirty minutes early. Look over the floor or field for wet spots and hazards, and count your players.' },
      { say: 'Then shake the other coach’s hand. The tone of a game starts before the whistle.' },
      { say: 'Your lineup card is a promise written down. Start from the rotation chart you built in lesson 8, then change it for who actually showed up.' },
      {
        say: 'A fair rotation stays fair when things change. Here are the habits.',
        board: {
          title: 'Subs that stay fair',
          lines: [
            'Write who sits each period before the game',
            'Substitute at stoppages, not mid-play',
            'Tell players when they are up, before the moment',
            'Check the chart at halftime',
            'Fix a shortfall next period, not at the end',
          ],
        },
      },
      { say: 'Now officials. Many are teenagers or volunteers, and they will miss calls. So will you. What matters is how you disagree in front of children.' },
      {
        say: 'Here is how professionals handle a call they dislike.',
        board: {
          title: 'Speaking to officials',
          lines: [
            'Ask at a stoppage, calmly: “Can you explain that call?”',
            'One voice: the head coach speaks, parents do not',
            'No shouting, no gestures, no walking onto the court',
            'Unsafe conditions? Tell the league rep',
            'Say thank you at the end, win or lose',
          ],
        },
      },
      { say: 'Many leagues eject a coach or forfeit a game for abusing officials. More important, players copy your sideline.' },
      { say: 'A calm coach in a loss teaches more than a loud coach in a win.' },
      {
        check: {
          ask: 'A referee misses a clear foul on your player. What do you do?',
          replies: ['Shout from the bench until he hears you', 'Wait for a stoppage, then ask calmly for an explanation', 'Tell your players the ref is cheating', 'Pull the team off the floor'],
          right: 1,
          why: 'A calm question at a stoppage is how professionals disagree. It shows the players how to handle a bad call, and it keeps you in the game.',
        },
      },
      { say: 'Keep a few notes during the game: one good moment per player, one thing to fix, and who played when.' },
      { say: 'Two minutes of scribbling gives you the post-game message, so you are not working from memory.' },
      { say: 'After the final whistle, the handshake line, then the huddle. One thing you liked, one thing for Tuesday, and then send them to their families.' },
      {
        check: {
          ask: 'Your team lost by 20. Which huddle is best?',
          replies: ['A list of every mistake, loudly', 'Silence and a hard look', 'One specific thing you liked, one thing to work on Tuesday, then thanks', 'Blame the officials so they feel better'],
          right: 2,
          why: 'Specific praise plus one thing to fix gives them something to do and something to be proud of. Lists of errors and blame teach nothing and sting.',
        },
      },
      {
        lab: {
          title: 'Check Jasper’s lineup chart',
          at: 1,
          intro: 'Come to the whiteboard. Jasper drew a rotation for a 10-player team and an 8-minute-quarter game. Check it.',
          steps: [
            {
              do: 'Read the chart',
              see: 'In four quarters, player 7 starts, plays Q1, Q2 and Q3 and sits only in Q4. Player 10 sits Q1, Q2 and Q3 and plays only Q4.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is wrong with this rotation?',
              replies: ['Nothing; both play some', 'It is lopsided: player 7 plays 24 minutes and player 10 plays 8', 'It has too many substitutions'],
              right: 1,
              why: 'Three quarters is 24 minutes and one is 8. A fair plan puts every player near 16 of the 32 minutes. The numbers show the problem at once.',
            },
            {
              do: 'Check the halftime fix',
              ask: 'At halftime player 10 has played 0 minutes. What is the best fix?',
              replies: ['Wait and see', 'Start player 10 in the third quarter and sit someone who has played the most', 'Tell player 10 he will play next game'],
              right: 1,
              why: 'Fix it as soon as you see it. A player who has not played by halftime has nothing to look forward to but a promise.',
            },
            {
              do: 'Rewrite the chart',
              see: 'Jasper redraws it so every player is on court about 16 of the 32 minutes. “Now my sums match what I promised,” he says.',
            },
          ],
          record: 'In your own words: what is the benefit of checking the chart at halftime?',
          after: 'Halftime is when you can still fix it. At the end of the game, all you can do is apologize.',
        },
      },
      {
        explain: {
          ask: 'Explain why a coach’s calm sideline behavior teaches players more than anything said in the huddle.',
          look: ['copy', 'example', 'calm', 'respect', 'players'],
          model: 'Players copy what the coach does under pressure. A coach who stays calm with officials and with a loss shows how to handle a hard moment, which is a skill they will use long after the season.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The post-game note',
          kind: 'write',
          prompt: 'Write the note you send parents after a loss: one specific good thing, one thing to work on, the next practice day and time. No blame. At least four sentences.',
          starter: 'We lost. The ref was terrible.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names something that went well', uses: '\\b(proud|great|well|good|nice|improved|strong)\\b', flags: 'i' },
            { name: 'Names something to work on', uses: '\\b(work on|practice|improve|focus on|next)\\b', flags: 'i' },
            { name: 'Gives the next practice day', uses: '\\b(mon|tues|wednes|thurs|fri|satur|sun)day\\b', flags: 'i' },
            { name: 'Gives a time', uses: '\\b\\d{1,2}(:\\d\\d)?\\s?(am|pm|a\\.m\\.|p\\.m\\.)\\b|\\b\\d{1,2}:\\d\\d\\b', flags: 'i' },
            { name: 'Does not blame', lacks: '\\b(ref|refs|referee|referees|terrible|awful|blame|fault)\\b', flags: 'i' },
          ],
          hints: [
            'Open with something specific you saw: “Our passing in the second half was our best this year.”',
            'Name one thing to work on, kindly, and say you will do it at practice.',
            'End with the next practice day and time, and a thank-you for the rides.',
          ],
          solution: 'Thank you all for being at the game today. I was proud of how the team moved the ball in the second half; we made twelve passes in a row at one point. We lost by eight, and the one thing we will work on is rebounding. At practice on Tuesday at 5:30 PM we will spend fifteen minutes on it. Thanks for the rides and for cheering for every player.',
          review: 'The note should name one specific good thing, one thing to work on without blame, and the next practice day and time. Flag blame of players, officials or parents, and a focus on the score.',
          after: 'Send it within a day. Families remember how a coach talks after a loss.',
        },
      },
    ],
    recap: [
      'Pack the game bag the night before, including the forms and the first-aid kit, and arrive thirty minutes early.',
      'Write the rotation before the game, substitute at stoppages and check the chart at halftime.',
      'Disagree with officials calmly, at a stoppage, with one voice. Players copy the sideline.',
      'Huddle with one specific praise and one thing to work on, then send a short note with the next practice.',
    ],
    words: [
      { term: 'lineup card', means: 'a written list of who starts and how substitutions will go' },
      { term: 'rotation chart', means: 'a grid of periods and players that shows who is on and who sits' },
      { term: 'official', means: 'a referee, umpire or other person who runs a game under its rules' },
      { term: 'huddle', means: 'a short talk with the team gathered close, before, during or after a game' },
    ],
    homework: {
      deed: 'Pack a game bag and write a post-game note for a real game you watch',
      how: '1. Make a game-bag checklist on your phone from today’s board, and add two items for your sport. 2. Watch one real youth, school or intramural game, or a recorded one. 3. Jot down one good moment per two players and one thing to fix. 4. Write the post-game note you would send parents in 60 to 100 words, with no blame. Save it. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'coach201-12',
    title: 'When something goes wrong: injuries and reports',
    minutes: 14,
    goals: [
      'Act in the first minute of a head or other serious injury without diagnosing',
      'Hand an injured player to a parent and know what a health professional decides',
      'Write an incident report that sticks to facts',
    ],
    steps: [
      {
        say: 'This is the hardest case of the unit, and the one you hope never to use. Tuesday, 5:40 PM, practice. Two twelve-year-olds collide going for a rebound.',
        board: {
          title: 'Lesson 12: When Something Goes Wrong',
          lines: [
            'The first minute',
            'Danger signs and the handoff',
            'The incident report',
            'A concern that is not an injury',
          ],
        },
      },
      { say: 'One player is up quickly. The other, Kelsey, sits up slowly, holds her head and says, “I feel foggy.” You have about a minute to get this right.' },
      {
        say: 'The first minute has a short list.',
        board: {
          title: 'The first minute',
          lines: [
            'Stop the practice. Go to her and bring the kit.',
            'Neck or back pain? Do not move her.',
            'Send an adult or player to get help',
            'Stay with her. Keep the team calm and away.',
            'Know when to call 911 (next board)',
          ],
        },
      },
      { say: 'You are not diagnosing. You are noticing, protecting and calling for help. Her word “foggy” is information, and you treat it as real.' },
      { say: 'The rule in youth sports is “When in doubt, sit them out.” The CDC’s HEADS UP program teaches it. She does not return that day, however she pleads.' },
      {
        say: 'Some signs are an emergency, and you call 911 at once.',
        board: {
          title: 'Danger signs: call 911',
          lines: [
            'Knocked out, even for a moment',
            'A headache that gets worse',
            'Repeated vomiting',
            'A seizure, or she cannot be woken',
            'Slurred speech, weakness or growing confusion',
          ],
        },
      },
      { say: 'For a milder case she sits out, you call a parent at once and hand her over in person. Say what you saw. Never say “it’s nothing.”' },
      { say: 'A health care professional decides what it is and when she can return. Many states require their written clearance before a young athlete plays again.' },
      {
        check: {
          ask: 'Kelsey says her head hurts but she feels okay and begs to keep playing. What do you do?',
          replies: ['Let her play if she stays out of contact drills', 'Let her finish the drill, then decide', 'Sit her out for the day, call her parent and say what you saw', 'Ask her teammates if she looks fine'],
          right: 2,
          why: 'When in doubt, sit them out. You protect her, tell her parent and leave the decision to a health professional. Her wish to play is not evidence that she is safe.',
        },
      },
      { say: 'Now the paper. An incident report is a short factual record. It protects the player, the family and you. Write it that day, while memory is fresh.' },
      {
        say: 'Here are its parts.',
        board: {
          title: 'An incident report',
          lines: [
            'Date, time, place and who was present',
            'What you saw and heard: facts only, no guesses',
            'What you did, in order, with times',
            'Who you told: parent, league, with times',
            'Signed and dated; a copy to the league',
          ],
        },
      },
      { say: 'Facts only means no “clumsy,” no “faking,” no “she should have.” Write what you could see and hear, and quote the player’s own words.' },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: ['Kelsey was clumsy and probably fine.', 'Kelsey said, “I feel foggy,” and sat out at 5:41 PM.', 'It was nobody’s fault.', 'She was just trying to get out of drills.'],
          right: 1,
          why: 'It is a fact: what she said and what you did, with a time. The others are guesses, judgments or blame, which can hurt the player and you.',
        },
      },
      { say: 'One more concern, not an injury. If a child says she is unsafe, do not investigate. Listen, write her words, tell the league’s safety contact.' },
      {
        lab: {
          title: 'Fix Jasper’s incident report',
          at: 0,
          intro: 'Come to the demonstration table. Jasper wrote a rough report from last season. Help me fix it.',
          steps: [
            {
              do: 'Read his draft',
              see: 'It says: “Tuesday. Kelsey was clumsy and bumped heads, probably fine. I told her to walk it off. Her mom was annoyed.”',
            },
            {
              do: 'Find the guess',
              ask: 'Which part should come out first?',
              replies: ['“probably fine”', '“Tuesday”', '“bumped heads”'],
              right: 0,
              why: 'Nobody on the field can know she is fine. “Probably fine” is a guess, and a guess about a head injury is the one that hurts people.',
            },
            {
              do: 'Find the wrong action',
              ask: 'What should Jasper have done instead of “walk it off”?',
              replies: ['Sit her out, call her parent and say what he saw', 'Send her to run laps', 'Have her check with her friends'],
              right: 0,
              why: 'A suspected head injury means the player sits out and a parent is told. “Walk it off” can leave an injured child on the field.',
            },
            {
              do: 'Add what is missing',
              see: 'Jasper adds a time, the exact words Kelsey used, who he called and when, and a signature. “Now it reads like a record,” he says.',
            },
          ],
          record: 'In your own words: how does a good report differ from a bad one?',
          after: 'A report is not a confession and not a defense. It is a record of what happened, so it should read like one.',
        },
      },
      {
        note: {
          prompt: 'Write what you would say to a parent on the phone in the first minute after an injury, in two or three sentences.',
          example: 'Hi, this is Coach Kemal. Kelsey bumped heads at practice and says she feels foggy. She is sitting out and I am with her. Can you come now? I’d like a doctor to look at her.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'An incident report',
          kind: 'write',
          prompt: 'Write an incident report for a collision at practice: date, time and place, what you saw and heard, what you did, who you told and when. Facts only. At least five sentences.',
          starter: 'Kelsey was clumsy and bumped her head. She is probably fine.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Has a time', uses: '\\b\\d{1,2}:\\d\\d\\s?(am|pm|a\\.m\\.|p\\.m\\.)?\\b', flags: 'i' },
            { name: 'Says what you saw or heard', uses: '\\b(I saw|I heard|she said|he said|said|I observed)\\b', flags: 'i' },
            { name: 'Says who you told', uses: '\\b(called|told|notified|informed|emailed)\\b', flags: 'i' },
            { name: 'Names a parent or the league', uses: '\\b(parent|mother|father|guardian|mom|dad|league|director)\\b', flags: 'i' },
            { name: 'Has no guesses or blame', lacks: '\\b(clumsy|faking|probably|obviously|fault|stupid|careless)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date, time and place, then say what happened in plain words.',
            'Quote what the player said and say what you did, in order, with times.',
            'End with who you told and when. Leave out any guess about what it “was.”',
          ],
          solution: 'On Tuesday, March 4, at 5:40 PM at Oak Park Field 2, two players collided going for a rebound. I saw Kelsey sit up slowly and hold her head. She said, “I feel foggy.” I stopped practice, sat her out and stayed with her. At 5:45 PM I called her mother, who arrived at 6:05 PM. I told her mother what I saw and that a health professional should see Kelsey. I emailed the league director at 8:00 PM.',
          review: 'The report should give date, time and place, state what the coach saw and heard as facts, list actions in order with times, and say who was told. Flag guesses, labels such as clumsy, blame and any diagnosis.',
          after: 'Sign it, date it and send the league its copy. You will be glad you did it that night.',
        },
      },
    ],
    recap: [
      'In the first minute: stop, go to her, do not move her if her neck or back hurts, get help and stay with her.',
      'When in doubt, sit them out. Call 911 for danger signs, and leave the diagnosis and return to a health professional.',
      'An incident report is facts only: date, time, place, what you saw and did, who you told and when.',
      'If a child tells you she is unsafe, listen, write her words and tell the league’s safety contact. In danger now? Call 911.',
    ],
    words: [
      { term: 'incident report', means: 'a short factual written record of an injury or problem, written the same day' },
      { term: 'concussion', means: 'a brain injury from a blow or jolt; only a health professional can diagnose it' },
      { term: 'return to play', means: 'the step of an athlete going back to sport, which a health professional clears after an injury' },
      { term: 'emergency action plan', means: 'a written plan for who calls 911, where the field address is and who meets the ambulance' },
    ],
    homework: {
      deed: 'Make an emergency card for a real field and a blank incident form',
      how: '1. Choose a real park or field near you. 2. Look up its address and the nearest hospital in a maps app, and note where your phone has a signal. 3. On one card write: field address, 911, the league contact, who calls and who meets the ambulance. 4. Make a one-page blank incident form with the five parts from today. Read the CDC’s HEADS UP concussion material for coaches. Save both files. 30 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'coach201-13',
    title: 'Project: plan your season packet',
    minutes: 13,
    goals: [
      'Choose a real team and a safe way to work with it',
      'Gather the facts a season plan needs by asking the right people',
      'Write a one-paragraph season brief with your philosophy and goals',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, carried through four lessons: a season packet for a real team. At the end you will have something you can show and keep.',
        board: {
          title: 'Lesson 13: Plan Your Season Packet',
          lines: [
            'What the packet holds',
            'Choosing a real team, safely',
            'The five facts to gather',
            'Your season brief',
          ],
        },
      },
      {
        say: 'Here is the whole packet. Each lesson of this unit builds a piece of it, and each homework is that piece done in real life.',
        board: {
          title: 'The season packet',
          lines: [
            '1. Philosophy and a goal ladder',
            '2. Season calendar and practice minutes',
            '3. Rotation chart and three practice plans',
            '4. Parent handbook and welcome email',
            '5. Safety card and incident form',
          ],
        },
      },
      { say: 'It should come to three or four pages. A league coordinator could read it in five minutes, and a team could actually run on it.' },
      { say: 'Do not worry if you have never coached. The packet is a plan, and a clear plan is something real teams are glad to get help with.' },
      {
        say: 'First decision: whose team? It must be real, because a real team has real dates, real rules and a real person who can tell you when you are wrong.',
        board: {
          title: 'Choosing a team',
          lines: [
            'A rec or club team: help as a volunteer assistant',
            'A campus intramural or club team',
            'A relative’s team, with the coach’s and parents’ OK',
            'No team yet? Use a real league’s rules and calendar',
          ],
        },
      },
      { say: 'One safety rule. Never run practices for other people’s children on your own.' },
      { say: 'Working with minors goes through a league or school that screens and trains its coaches.' },
      {
        check: {
          ask: 'You want to practice coaching with the neighborhood kids on your own. What is the right move?',
          replies: ['Go ahead; you mean well', 'Offer to help a league or school team that screens volunteers and has a head coach', 'Do it only on weekends', 'Ask the kids to keep it quiet'],
          right: 1,
          why: 'Working with children belongs inside an organization with screening, training and another adult. Good intentions are not the test. Secrecy is a red flag.',
        },
      },
      { say: 'Second: gather facts. You are not guessing at a season. You are asking the people who know, and writing down what they say.' },
      {
        say: 'Five questions, in this order.',
        board: {
          title: 'Five facts to gather',
          lines: [
            'Who: how many players, what ages?',
            'Game: how long, how many on the field?',
            'Practice: which days, how long, where?',
            'Calendar: first game, last game, holidays?',
            'Rules: playing time, tryouts, coach requirements?',
          ],
        },
      },
      { say: 'Ask a coach or a coordinator in person or by email, and thank them. Most people are glad to be asked, and you will learn things no website says.' },
      { say: 'Write each answer in a notes file with the date and the person’s name. If two sources disagree, the league’s written rule wins.' },
      { say: 'Third: a first draft of your philosophy and goal ladder. Use lesson 5: start from evidence, and write “to be measured” if you have no baseline yet.' },
      { say: 'Use lesson 1 for the philosophy: one or two values, and a decision they change, such as playing time. A paragraph, not an essay.' },
      {
        check: {
          ask: 'You have no stats for the team yet. How should you write the performance goal?',
          replies: ['Make up a number so it looks complete', 'Leave goals out until the season ends', 'Write “to be measured at practice one,” then set the number', 'Copy a pro team’s number'],
          right: 2,
          why: 'An honest placeholder beats an invented number. You measure the baseline at the first practice and set a believable step from it.',
        },
      },
      {
        lab: {
          title: 'Pick the right project',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has three project ideas for his own packet. Help him choose.',
          steps: [
            {
              do: 'Read idea one',
              see: 'Idea one: “Coach a pickup team of kids at the park, starting Saturday. I don’t know their parents yet.” Jasper writes “unscreened” beside it.',
            },
            {
              do: 'Read idea two',
              see: 'Idea two: help the head coach of his cousin’s under-10 team, with the parents’ OK, and write the team’s season packet for the league.',
            },
            {
              do: 'Choose',
              ask: 'Which idea fits the rules and teaches the most?',
              replies: ['Idea one, because it starts sooner', 'Idea two', 'Neither; you cannot learn without a real team'],
              right: 1,
              why: 'Idea two has a head coach, parents who know, and a real league’s rules. Idea one skips every protection you learned in this class.',
            },
            {
              do: 'Check the ask',
              ask: 'What should he do first about idea two?',
              replies: ['Start planning in secret', 'Ask the head coach what the team needs and what the league requires', 'Send the parents a long email'],
              right: 1,
              why: 'The head coach knows the team’s real needs and rules. Asking first makes the project useful to them, not just to you.',
            },
          ],
          record: 'In your own words: which team will you use, and who is the person who can answer your questions?',
          after: 'A real person who can say “that won’t work” is the best part of a real project.',
        },
      },
      {
        note: {
          prompt: 'Write which team you will use, the person you will ask for facts, and the first question you will ask them.',
          example: 'My cousin’s under-10 soccer team. I will ask her coach, Ms. Ortiz, how many practices the league allows before the first game.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your season brief',
          kind: 'write',
          prompt: 'Write your season brief: the team and ages, how many players, game length, practice days, the first and last game dates (or “to be asked”), one value and an outcome, performance and process goal. At least five sentences.',
          starter: 'My team is good and will win.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Uses at least five numbers', count: '\\d+', min: 5 },
            { name: 'Names a value or belief', uses: '\\b(I value|I believe|values|believe|matters most|care most)\\b', flags: 'i' },
            { name: 'Mentions practices', uses: '\\bpractices?\\b', flags: 'i' },
            { name: 'Names a process goal', uses: '\\bprocess\\b', flags: 'i' },
            { name: 'Names the team or league', uses: '\\b(team|league|club|squad)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the facts: the team, the ages, the number of players and the game length.',
            'Then the schedule: practice days and the first and last games, or “to be asked.”',
            'End with one value and three goals: an outcome, a performance with its baseline and a process goal.',
          ],
          solution: 'I am planning a season for a recreational under-10 soccer team of 12 players in a town league. Games are two 20-minute halves with 7 players on the field, and practices are Tuesday and Thursday for 60 minutes. The season runs 10 game weeks, and the dates are to be asked. I value learning and fun over the score. Outcome: win 4 of 10 games. Performance: take 6 shots a game, up from 3. Process: 10 minutes of shooting at a moving ball every practice.',
          review: 'The brief should give the team, the numbers a plan needs, the schedule or an honest to-be-asked, a stated value and an outcome, performance and process goal. Flag invented stats, a missing process goal and vague values.',
          after: 'Keep this paragraph at the top of your packet. Everything else is built from it.',
        },
      },
    ],
    recap: [
      'The packet: philosophy and goals, calendar and minutes, rotation and practice plans, handbook and email, safety card.',
      'Choose a real team through a league, school or club that screens its coaches. Never coach other people’s children alone.',
      'Gather five facts from real people: who, game, practice, calendar and rules.',
      'Write an honest season brief. Use “to be measured” instead of an invented number.',
    ],
    words: [
      { term: 'season packet', means: 'the set of documents a coach prepares for a season: plan, calendar, rotation, handbook and safety card' },
      { term: 'season brief', means: 'a one-paragraph summary of the team, schedule, values and goals' },
      { term: 'placeholder', means: 'an honest note such as “to be measured” standing in for a fact you do not yet have' },
    ],
    homework: {
      deed: 'Choose your team, ask for the five facts, and write your season brief',
      how: '1. Choose a real team from the four options in class, and contact its coach or coordinator, or use a real league’s public rules and calendar. 2. Get the five facts: who, game, practice, calendar and rules. Write down the answers and thank the person. 3. Write your season brief paragraph with a value and an outcome, performance and process goal. 4. Save it as the first page of a folder called “Season Packet.” 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'coach201-14',
    title: 'Project: build the calendar, rotation and practices',
    minutes: 14,
    goals: [
      'Build a backwards season calendar and count your practice minutes',
      'Make a rotation chart that gives every player a fair share',
      'Write practice plans in timed blocks that add up to the practice',
    ],
    steps: [
      {
        say: 'Today you build the middle of the packet. A plan that adds up is a plan you can trust, and one that does not will be found out on the first Tuesday.',
        board: {
          title: 'Lesson 14: Build the Plan',
          lines: [
            'The calendar, built backwards',
            'Practice minutes and percent',
            'The rotation chart',
            'Three practice plans in blocks',
          ],
        },
      },
      {
        say: 'Step one: the calendar. Put the first and last games in, then work back as in lesson 4. Mark every holiday and exam week first.',
        board: {
          title: 'The calendar, backwards',
          lines: [
            'Write the first and last game dates',
            'Mark holidays, breaks, exams and no-field days',
            'Count the practices that are really left',
            'Give each phase its weeks',
            'Leave one open week for the weather',
          ],
        },
      },
      { say: 'Use a spreadsheet or a printed month grid. Color the phases, so you can see in one glance when the team is learning, playing and resting.' },
      { say: 'Keep every number in its own spreadsheet cell, so one change flows through. Move a holiday and the whole plan adds itself up again.' },
      {
        say: 'Step two: minutes. Use the sums from lesson 8 with your own numbers, in this order.',
        board: {
          title: 'From practices to minutes',
          lines: [
            'Practices: weeks × practices a week',
            'Subtract holidays and cancellations',
            'Multiply by the length of one practice',
            'Multiply by each skill’s percent',
            'Divide by practices: minutes a practice',
          ],
        },
      },
      {
        solve: {
          title: 'Minutes for game play',
          prompt: 'A team has 2 pre-season weeks with 2 practices each, then 10 game weeks with 1 practice each. One practice is lost to a holiday. Each practice is 60 minutes. You want 25% of all practice time on game play. How many minutes?',
          answer: 195,
          unit: 'minutes',
          accept: ['195 minutes', '195 min'],
          hints: [
            'Count pre-season practices: 2 weeks × 2. Then count in-season ones: 10 weeks × 1.',
            'Add them, then take away the one lost practice.',
            '4 + 10 = 14, minus 1 = 13 practices. 13 × 60 = 780 minutes. Now find 25% of 780.',
          ],
          solution: 'Practices: 2 × 2 = 4 before the season, 10 × 1 = 10 during it, 14 in all, minus 1 = 13. Total time: 13 × 60 = 780 minutes. Game play: 25% of 780 = 0.25 × 780 = 195 minutes, or 15 minutes a practice.',
          after: '195 minutes is 15 a practice on average. Does that match what you promised? If not, change one of them now.',
        },
      },
      { say: 'Say the totals aloud: thirteen practices, 780 minutes. A plan you can say in one breath is a plan you can remember in the gym.' },
      { say: 'Step three: the rotation chart. You know the formula. Players on the field times game minutes divided by the roster gives each player’s share.' },
      { say: 'Draw the chart and check it twice: add each player’s row and each period’s column. If a row misses the share, fix the chart now.' },
      {
        check: {
          ask: 'Your rotation chart gives player 4 six minutes less than the others. What does that tell you?',
          replies: ['Nothing; the chart is fine', 'The chart does not match your promise; fix it before the season', 'Player 4 can make it up next game', 'The formula is wrong'],
          right: 1,
          why: 'A row that does not match the share means the chart breaks your promise on paper, before a child ever sits. Fix the chart, not the child.',
        },
      },
      {
        say: 'Step four: practice plans. Each is a list of timed blocks that adds up to the practice. Jasper’s rule: nobody stands in line over a minute.',
        board: {
          title: 'A 75-minute practice in blocks',
          lines: [
            'Warm-up with a ball: 10 minutes',
            'Skill block, small groups: 20 minutes',
            'Game-like drill, everyone moving: 20 minutes',
            'Small-sided game: 20 minutes',
            'Cool-down, water and a talk: 5 minutes',
          ],
        },
      },
      { say: 'Add them: 10 plus 20 plus 20 plus 20 plus 5 is 75. If your blocks do not add up, the plan is a wish. Always include a water break and a game.' },
      { say: 'Practice plans come from your goal ladder. If your process goal is ten minutes of shooting, that block must be in the plan every week.' },
      { say: 'Write each plan so an assistant could run it without asking you anything. If they would have to ask, add the missing line.' },
      {
        check: {
          ask: 'A plan has blocks of 10, 25, 20 and 15 minutes for a 75-minute practice. What is the problem?',
          replies: ['It is perfect', 'The blocks add to 70, leaving 5 minutes with no plan, probably for water', 'It has too many blocks', 'It needs a longer warm-up'],
          right: 1,
          why: 'Adding the blocks catches the gap. Five minutes unplanned will be spent standing around. Give it a purpose, such as a water break and a talk.',
        },
      },
      {
        lab: {
          title: 'Fix Jasper’s practice plan',
          at: 1,
          intro: 'Come to the whiteboard. Jasper drew a practice plan for 12 nine-year-olds. Something is wrong with it.',
          steps: [
            {
              do: 'Read the plan',
              see: 'Jasper’s block three: “Dribbling relay, 20 minutes, four lines of three.” In a relay each child runs for about 30 seconds, then waits.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is wrong with the relay?',
              replies: ['It is too short', 'Most children stand in line most of the time', 'It needs more cones'],
              right: 1,
              why: 'In a line of three, each child moves 30 seconds and waits 60. Players learn from touches, and standing in line gives almost none.',
            },
            {
              do: 'Fix it',
              ask: 'Which fix keeps everyone moving?',
              replies: ['Make the lines longer', 'Give each pair one ball and let them dribble and pass in a grid', 'Cut it to 10 minutes'],
              right: 1,
              why: 'A ball for each pair means every child is touching it all the time. The same 20 minutes gives many more repetitions.',
            },
            {
              do: 'Add up the blocks',
              see: 'Jasper adds: 10 + 20 + 20 + 20 + 5 = 75. “It matches,” he says. “Water break is in the cool-down.”',
            },
          ],
          record: 'In your own words: what are two quick checks for a practice plan?',
          after: 'Adding the blocks and counting the line-ups catches most bad plans before they meet children.',
        },
      },
      {
        explain: {
          ask: 'Explain why a plan whose blocks do not add up to the practice length is a problem, and why it matters for the players.',
          look: ['time', 'standing', 'wasted', 'plan', 'minutes'],
          model: 'If blocks do not add up, some minutes have no purpose and are spent standing around or improvising. Players get fewer repetitions and the coach looks unprepared. Adding the blocks is a ten-second check.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'One practice plan',
          kind: 'write',
          prompt: 'Write one practice plan for your team in timed blocks. Give each block a name, minutes and what the players do, and include a warm-up, a game and a water break. The blocks should add up.',
          starter: 'Practice: run some drills, then scrimmage.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Uses at least five numbers', count: '\\d+', min: 5 },
            { name: 'Has a warm-up', uses: '\\bwarm[- ]?up\\b', flags: 'i' },
            { name: 'Has a game or scrimmage', uses: '\\b(game|scrimmage|small-sided|match)\\b', flags: 'i' },
            { name: 'Has a water break', uses: '\\b(water|drink|hydrat)', flags: 'i' },
            { name: 'Says how long in minutes', uses: '\\bminutes?\\b|\\bmin\\b', flags: 'i' },
          ],
          hints: [
            'List four or five blocks, each with a number of minutes.',
            'Say what players do in each block, in a few words: “partners pass in a grid.”',
            'Add the minutes to the practice length, and put the water break in a block of its own.',
          ],
          solution: 'Practice length: 60 minutes. Warm-up, 10 minutes: partners dribble with a ball. Skill block, 15 minutes: passing in a grid, one ball per pair. Water break, 5 minutes. Game-like drill, 15 minutes: 3 against 2, rotating every two minutes. Small-sided game, 10 minutes: 4 against 4. Cool-down, 5 minutes: stretch and one thing we liked. That is 10 plus 15 plus 5 plus 15 plus 10 plus 5, which is 60.',
          review: 'The plan should list timed blocks that add up to the stated length, say what players do in each, and include a warm-up, a game and a water break. Flag plans where players mostly wait, and sums that do not match.',
          after: 'Make three of these for the first week. You can copy the shape and change the skill.',
        },
      },
    ],
    recap: [
      'Build the calendar backwards: first and last games, holidays marked, practices counted, phases colored.',
      'Count practices, multiply by length, then split minutes by percent. Check that the promise matches the number.',
      'A rotation chart is checked by adding every row and column. A mismatch is a broken promise on paper.',
      'Practice plans are timed blocks that add up to the practice, with a game, a water break and no long lines.',
    ],
    words: [
      { term: 'calendar grid', means: 'a month-by-month chart of a season with games, practices, holidays and phases marked' },
      { term: 'block', means: 'a timed part of a practice, such as a 15-minute skill block' },
      { term: 'repetition', means: 'one chance to do a skill, such as one touch of the ball, which is how players learn' },
      { term: 'small-sided game', means: 'a game with fewer players on each side so every child has many touches' },
    ],
    homework: {
      deed: 'Build your season calendar, rotation chart and three practice plans',
      how: '1. In Google Sheets, Excel or on paper, make a calendar with your first and last game, holidays and phases. 2. Count your practices and minutes, then split them by percent across three skills. 3. Build a rotation chart and check every row and column adds up. 4. Write three practice plans in timed blocks that add to the practice length, each with a game and a water break. Save them in your Season Packet folder. 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'coach201-15',
    title: 'Project: check it, test it, improve it',
    minutes: 13,
    goals: [
      'Check your packet against a short list of what makes a season fair, safe and clear',
      'Stress-test the plan with three real surprises',
      'Ask for feedback in a way that gets honest answers, and use it',
    ],
    steps: [
      {
        say: 'A first draft is never the packet. Today you check yours the way a good coach checks a plan, then you ask someone else to find what you cannot.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'A five-point checklist',
            'Three stress tests',
            'Asking for feedback',
            'Using what you hear',
          ],
        },
      },
      {
        say: 'Start alone. Read your packet the next morning, out loud, with this checklist in hand.',
        board: {
          title: 'The packet checklist',
          lines: [
            'FAIR: posted criteria, a playing-time promise that adds up',
            'SAFE: water breaks, rest, ride rule, emergency plan',
            'CLEAR: one page, one channel, a 24-hour rule',
            'REAL: every number checked by adding it up',
            'KIND: how will each player hear this?',
          ],
        },
      },
      { say: 'Reading aloud matters. Your ear finds the sentence your eye skipped, and a clumsy plan is easier to hear than to see.' },
      { say: 'Reading alone catches typos. Other people catch gaps: the thing you know so well that you forgot to write it down.' },
      {
        say: 'Next, stress tests. A plan is only a plan until something goes wrong. Try these three on yours.',
        board: {
          title: 'Three stress tests',
          lines: [
            'A rainout: what moves, and what is dropped?',
            'Three players absent: does the rotation survive?',
            'A star player is hurt: what changes for the others?',
          ],
        },
      },
      { say: 'You are not hunting for a perfect answer. You are checking you have an answer, written down, before the morning of the game.' },
      { say: 'Keep a short list of what you find. By week’s end you will see the kind of mistake you make most, which is good to know about yourself.' },
      {
        check: {
          ask: 'Three players are absent on game day and your rotation chart assumed all of them. What do you do?',
          replies: ['Play everyone equally anyway; the chart will sort itself out', 'Recompute the shares for the players who came and redraw the chart', 'Cancel the game', 'Start the same five and sit the rest'],
          right: 1,
          why: 'Use the formula again with the new roster. Fewer players means more minutes for each, and a quick sum keeps the promise.',
        },
      },
      { say: 'Now feedback. “Is it good?” gets a polite yes. A better ask is specific, and it invites a critique.' },
      {
        say: 'Three questions that get real answers.',
        board: {
          title: 'How to ask for feedback',
          lines: [
            '“What is one thing you would change?”',
            '“Where did you get lost or bored?”',
            '“What would a parent ask that this does not answer?”',
            'Ask a coach, a teacher and a parent if you can',
          ],
        },
      },
      { say: 'When feedback comes, write it down and say thank you. Do not defend. Defending teaches people not to tell you the truth.' },
      { say: 'Time-box it. An hour of checking and a night’s sleep beat a week of fiddling. At some point the packet is good enough to use.' },
      {
        say: 'Then sort what you heard. Change what several people said. Think about what one person said, and decide on purpose about the rest.',
        board: {
          title: 'Using feedback',
          lines: [
            'Write every comment down as it comes',
            'Wait a day before you decide',
            'Fix what two or more people said',
            'Fix what is plainly wrong, even if one person said it',
            'Note what you chose not to change, and why',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is most likely to get honest feedback on your plan?',
          replies: ['Do you like it?', 'Tell me it’s good.', 'What is one thing you would change, and what would a parent ask?', 'Is it perfect?'],
          right: 2,
          why: 'It asks for a change and for a missing answer, so a polite “yes” will not do. Questions that fish for praise get praise.',
        },
      },
      {
        lab: {
          title: 'Stress-test Jasper’s plan',
          at: 0,
          intro: 'Come to the demonstration table. Jasper tests his packet on three cards. Tell me what he should do.',
          steps: [
            {
              do: 'Turn over the rainout card',
              ask: 'Saturday is rained out, and Tuesday’s practice is needed for set plays. What is the best change?',
              replies: ['Drop the game plan and just scrimmage', 'Move it indoors, cut the least important block, tell families early', 'Cancel the rest of the season'],
              right: 1,
              why: 'Keep what matters, drop what matters least, and tell families early. A plan with one spare week can absorb a rainout.',
            },
            {
              do: 'Turn over the injury card',
              see: 'Jasper’s star player is out for three weeks. “My rotation still gives everyone their share,” he says. “The chart shows who moves up, and I wrote a line for his parents.”',
            },
            {
              do: 'Turn over the parent card',
              ask: 'A parent asks, “What if my child is sick on game day?” Does Jasper’s handbook answer it?',
              replies: ['No, so he should add a line', 'Yes, always', 'It does not matter'],
              right: 0,
              why: 'A question one parent asks, many will ask. Adding the answer now saves messages later and shows families you thought ahead.',
            },
            {
              do: 'Write the fix',
              see: 'He adds: “If your child is sick, text me by 8 AM on game day. No explanation needed.” Then he ticks the KIND box.',
            },
          ],
          record: 'In your own words: which stress test would your own packet fail first?',
          after: 'Better to fail on paper than on a Saturday morning with twelve kids.',
        },
      },
      {
        note: {
          prompt: 'List three things you will change in your packet because of the checklist, the stress tests or feedback.',
          example: 'Add a line for a sick child. Move the water break to the middle of practice. Cut one drill from the second plan, because the blocks added to 80.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A revision note',
          kind: 'write',
          prompt: 'Write a revision note for your packet: what feedback you got or imagine getting, what you changed and why, and one thing you chose not to change. At least four sentences.',
          starter: 'It is perfect already.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Mentions feedback (said, asked, feedback, told)', uses: '\\b(feedback|said|asked|told|suggested|noticed)\\b', flags: 'i' },
            { name: 'Says what was changed', uses: '\\b(changed|added|cut|moved|fixed|rewrote|dropped)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Names something left alone', uses: '\\b(kept|left|did not change|didn’t change|chose not)\\b', flags: 'i' },
            { name: 'Does not claim to be perfect', lacks: '\\b(perfect|flawless|nothing to fix)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who gave feedback and what they said, in one sentence.',
            'Say what you changed and why, using “because.”',
            'Finish with something you kept, and why you chose to keep it.',
          ],
          solution: 'My cousin’s coach said the handbook did not say what to do when a child is sick. I added a line asking families to text me by 8 AM on game day, because it will save messages later. A friend noticed that one practice plan had blocks adding up to 80 minutes, so I cut a drill and fixed the sum. I kept the 24-hour rule exactly as written, because it was the part the coach liked best.',
          review: 'The note should say who gave feedback and what was said, what changed and why, and one thing kept. Flag claims of perfection, no reasons, and notes that skip the feedback altogether.',
          after: 'Keep the revision note in the folder. It shows an employer you can take feedback, which is a rare skill.',
        },
      },
    ],
    recap: [
      'Check your packet against five points: fair, safe, clear, real and kind. Read it aloud the next morning.',
      'Stress-test the plan with a rainout, absent players and a hurt star, and write the answers down.',
      'Ask for feedback with specific questions. Write comments down, say thank you and do not defend.',
      'Change what several people said, fix what is plainly wrong and note what you chose to keep.',
    ],
    words: [
      { term: 'stress test', means: 'trying a plan against a likely problem, such as a rainout, to see whether it still works' },
      { term: 'feedback', means: 'what others tell you about your work so you can improve it' },
      { term: 'revision', means: 'a changed version of a document made after checking and feedback' },
      { term: 'checklist', means: 'a short list of points used to check that nothing important was left out' },
    ],
    homework: {
      deed: 'Check your packet, stress-test it and get feedback from one real person',
      how: '1. Next morning, read your whole packet aloud with the five-point checklist and mark each point yes or no. 2. Answer the three stress tests in writing, one line each. 3. Ask one real person (a coach, teacher or parent) the three feedback questions; write down what they say without defending. 4. Make at least three changes and write a revision note. Save version 2. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'coach201-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Assemble the packet so a reader gets the point in thirty seconds',
      'Describe the project honestly on a résumé and in an interview',
      'Choose the next courses and certifications that make you a better coach',
    ],
    steps: [
      {
        say: 'Last lesson of the unit and of the class’s work on the job. Today you finish the packet and learn to show it truthfully to people who matter.',
        board: {
          title: 'Lesson 16: Finish, Show, What Next',
          lines: [
            'Assembling the packet',
            'A résumé line, honestly',
            'The 60-second interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Assemble it so a busy reader gets the point in thirty seconds. Put the most useful page first and name the files like a professional.',
        board: {
          title: 'Assembling the packet',
          lines: [
            'Page 1: the season brief and the goal ladder',
            'Then: calendar, rotation chart, practice plans',
            'Then: parent handbook, welcome email, safety card',
            'One PDF, named “Season Packet – Team – Your Name”',
            'Keep the editable files in a folder too',
          ],
        },
      },
      { say: 'Read it as a stranger would. Is anything private in it, such as a child’s name, a health detail, a phone number or an address? Take it out.' },
      {
        check: {
          ask: 'Your handbook mentions a real child’s allergy by name. Before sharing the packet you should:',
          replies: ['Leave it in; it shows detail', 'Remove or replace it with an example, since it is private', 'Blur it in the PDF', 'Ask the child to approve it'],
          right: 1,
          why: 'Health information is private. Use made-up examples in anything you show. A blur can be undone, and asking a child to approve a share is not the way.',
        },
      },
      {
        say: 'Now the résumé. A good line has a strong verb, the thing you did, a number and a result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + a number + a result',
            'Designed a 10-week season plan for a 12-player team',
            'Built a rotation giving each player about 28 minutes',
            'Wrote a parent handbook and welcome email',
          ],
        },
      },
      { say: 'Honesty is the rule that protects you. If you planned a season and did not run it, say “designed” and “planned.” Say “coached” only if you coached.' },
      { say: 'A packet is also a gift. Offer the head coach a copy. Many volunteer coaches never get one, and a thank-you is a reference you cannot buy.' },
      {
        check: {
          ask: 'You wrote a season plan for your cousin’s team but never ran a practice. Which line is honest?',
          replies: ['Coached a 12-player team for a full season', 'Led the program for a youth soccer league', 'Designed a 10-week season plan and rotation for a 12-player youth team', 'Managed a team of 12 coaches'],
          right: 2,
          why: 'It says what you really did, with a number. The others claim a job you did not hold, and an interviewer can check that with one question.',
        },
      },
      {
        say: 'Then the story you tell in an interview. Sixty seconds, in four parts.',
        board: {
          title: 'The 60-second story',
          lines: [
            'SITUATION: a team, its size and its problem',
            'ACTION: what you did, in two or three steps',
            'RESULT: what happened or what it let the team do',
            'LEARNED: one thing you would do differently',
          ],
        },
      },
      { say: 'The last part is the one interviewers remember. Saying “I would check the practice minutes earlier” shows you can look back at your own work.' },
      { say: 'Say it aloud to a friend once, then fix the places you stumbled. Two tries make it smooth, and it will feel less like bragging.' },
      { say: 'Put the packet where it can be found: a Drive folder with a link on your résumé, or a page in a portfolio. Keep it simple, and keep it yours.' },
      {
        say: 'Last, what comes next. Coaching grows by courses, certificates and real time with real teams.',
        board: {
          title: 'What to learn next',
          lines: [
            'COACH 202: teaching skills and designing practice',
            'COACH 302: leadership, ethics and safety',
            'First aid and CPR (Red Cross or another provider)',
            'Concussion training, free from the CDC’s HEADS UP',
            'Coach screening and SafeSport, where a league asks',
          ],
        },
      },
      { say: 'Do the certificates before you need them. Leagues say yes faster to a current CPR card and concussion training, and you will be ready when it counts.' },
      {
        lab: {
          title: 'Review Jasper’s résumé lines',
          at: 1,
          intro: 'Come to the whiteboard. Jasper wrote three lines from his packet. Let’s see which ones an interviewer would believe.',
          steps: [
            {
              do: 'Read line one',
              see: 'Line one: “Helped with a youth team.” It has no verb you can picture, no number and no result.',
            },
            {
              do: 'Read line two',
              ask: 'Line two says “Coached a championship team.” Jasper only drafted the plan. What should he do?',
              replies: ['Keep it; the plan helped them win', 'Change it to say what he did, such as “Designed a season plan for a 12-player team”', 'Add “award-winning”'],
              right: 1,
              why: 'It must match what he did. Claiming a title he did not hold can end an interview or a job. The honest version is strong enough.',
            },
            {
              do: 'Improve line one',
              ask: 'Which rewrite is best?',
              replies: ['Assisted with an exciting youth team', 'Built a 10-week plan and rotation for a 12-player team, minutes within 2 of equal', 'Worked with kids in sports'],
              right: 1,
              why: 'It has a verb, a number and a result that can be checked in the packet. The others stay vague.',
            },
            {
              do: 'Tell the story',
              see: 'Jasper says his 60-second story aloud: team, plan, rotation, one thing he would change. “Under a minute,” he says, “and I didn’t panic.”',
            },
          ],
          record: 'In your own words: which line of your own would you be proud to defend in an interview?',
          after: 'If you can defend a line with the packet in your hand, it is a good line.',
        },
      },
      {
        note: {
          prompt: 'Write your 60-second story in four short lines: situation, action, result and what you learned.',
          example: 'A 12-player under-10 team had no plan. I built a calendar, rotation and three practices. Every player had about 28 minutes. I would check practice minutes earlier.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one honest résumé line about your packet, then a 60-second interview answer with situation, action, result and what you learned. At least five sentences in all.',
          starter: 'Coached a team and it was awesome.',
          tests: [
            { name: 'About 70 to 160 words', words: [70, 160] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Uses an action verb for what you did', uses: '\\b(designed|built|wrote|planned|created|organized|made)\\b', flags: 'i' },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says what you learned or would change', uses: '\\b(learned|would change|would do differently|next time)\\b', flags: 'i' },
            { name: 'Names a result', uses: '\\b(result|so that|which|let|gave|meant)\\b', flags: 'i' },
            { name: 'No inflated claims', lacks: '\\b(world-class|expert|best coach|award-winning|championship)\\b', flags: 'i' },
          ],
          hints: [
            'Résumé line first: verb, what, number, result. Use “designed” if you did not run it.',
            'Then the story: situation, what you did, what happened.',
            'End with one thing you would do differently.',
          ],
          solution: 'Résumé line: Designed a 10-week season plan and rotation for a 12-player youth soccer team, giving each player about 28 minutes a game. For my interview answer: a youth team had no written plan and 12 players to share. I built a calendar, a rotation chart and three practice plans, and I asked a coach to review them. The result was a plan that gave every player an equal share, which the head coach used. I learned to add up my practice blocks earlier, because two of mine did not match.',
          review: 'The answer should have an honest résumé line with a strong verb and numbers, then a short story with situation, action and result, and something learned. Flag inflated titles and claims, vague language and missing numbers.',
          after: 'Say it out loud twice. A story you have said aloud is a story you can tell under pressure.',
        },
      },
    ],
    recap: [
      'Assemble one PDF with the brief first, then the plan, then the handbook and safety card; remove anything private.',
      'A résumé line is verb, what you did, a number and a result, and it says only what you really did.',
      'Tell the project in sixty seconds: situation, action, result and what you learned.',
      'Next: COACH 202 and 302, first aid and CPR, concussion training and any screening a league asks for.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, such as a folder or page, that you show to others' },
      { term: 'résumé line', means: 'one short bullet saying what you did, with a number and a result' },
      { term: 'certification', means: 'a course or card, such as CPR, that shows you have completed specific training' },
      { term: 'interview story', means: 'a 60-second account of a project with situation, action, result and what you learned' },
    ],
    homework: {
      deed: 'Finish your packet as a PDF and write your résumé line and 60-second story',
      how: '1. Assemble your final packet as one PDF with the season brief first; remove any real child’s name or health detail. 2. Write one honest résumé line (verb, what, number, result). 3. Write your 60-second story in four lines and say it aloud twice. 4. Put the PDF in a folder you can share, and sign up for one course from the list, such as the CDC’s free HEADS UP training or a Red Cross CPR class. Keep everything. 40 minutes.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
];

export const EXAM = [
  {
    ask: 'A coach tells parents, “We play everyone,” yet in each close game the weakest players never leave the bench. Which statement is best?',
    replies: ['Her decisions show her real philosophy', 'Her words are her real philosophy', 'Close games do not count', 'Philosophy cannot be judged'],
    right: 0,
    why: 'A philosophy is values shown in behavior, and the decision under pressure is the truest test of it. Players and parents see it.',
  },
  {
    ask: 'A swim team’s goals are: “win the league,” “drop 2 seconds in the 100 free,” and “everyone swims the drill set before every practice.” Which is the process goal?',
    replies: ['Win the league', 'Drop 2 seconds in the 100 free', 'Everyone swims the drill set before every practice', 'None of them'],
    right: 2,
    why: 'The drill set is an action the swimmers fully control. Winning is an outcome, and a time drop is a performance.',
  },
  {
    ask: 'A runner is coasting in a workout. Which comment gives the clearest instruction?',
    replies: ['Don’t slow down!', 'Come on, push!', 'You’re better than this', 'Keep your arms driving and your eyes on the cone ahead'],
    right: 3,
    why: 'It says what to do and points attention to something specific. The others only describe what not to do or comment on effort.',
  },
  {
    ask: 'You explained a drill. Which question best checks whether the players got it?',
    replies: ['Does everyone understand?', 'Any questions?', 'Okay?', 'What will you do when the ball goes to your left?'],
    right: 3,
    why: 'Asking players to say what they will do shows whether the instruction landed. Yes-or-no questions get a nod whether or not it did.',
  },
  {
    ask: 'Which choice supports a team’s motivation the most?',
    replies: ['Letting players pick two of three drills for the last block', 'Sarcasm to push them harder', 'Praising only the best player', 'Telling them they are naturals'],
    right: 0,
    why: 'Some say in what they do supports a player’s sense of choice at no cost. Sarcasm and favoritism wear down belonging, and “naturals” praise gives no action to repeat.',
  },
  {
    ask: 'A coach wants to drive one athlete home alone because the parent is late. What should the coach do instead?',
    replies: ['Do it quickly and tell no one', 'Wait with the athlete in a public place with another adult, and keep calling the parent', 'Leave and trust the parent will arrive', 'Have the athlete walk home'],
    right: 1,
    why: 'Supervision continues until the parent arrives, and a one-on-one ride fails the test. A public place and another adult meets both duties.',
  },
  {
    ask: 'A coach makes the team run laps after a poor game. What is the main trouble with this?',
    replies: ['Running is too hard on the body', 'Laps are not tiring enough', 'It teaches players to dread the very training that makes them better', 'It wastes the field'],
    right: 2,
    why: 'Using exercise as punishment turns conditioning into a penalty. A talk, a clear standard or a loss of a privilege does the job without that cost.',
  },
  {
    ask: 'Which touch fits purpose, public and permission?',
    replies: ['A private hug in a locker room', 'A massage after practice', 'A hug from behind', 'A high-five in front of the team'],
    right: 3,
    why: 'A high-five is open, brief and welcome. The others are private, unwelcome or inappropriate, and a coach should avoid them.',
  },
  {
    ask: 'A coach wants a fair tryout. Which step helps most?',
    replies: ['Guarantee last year’s starters a spot without telling anyone', 'Post the criteria ahead, run the same drills for all, and use two scorers', 'Let parents vote', 'Judge only from one scrimmage'],
    right: 1,
    why: 'Open criteria, equal chances and more than one scorer make a decision explainable and checkable. Hidden guarantees and one-look judgment do not.',
  },
  {
    ask: 'A team practices 2 times a week for 8 weeks and misses 2 practices for holidays. Each practice is 60 minutes. How many minutes of practice does the team get?',
    replies: ['960 minutes', '840 minutes', '780 minutes', '720 minutes'],
    right: 1,
    why: '2 × 8 = 16 practices, minus 2 = 14. 14 × 60 = 840 minutes. Counting minutes shows how little time there is.',
  },
  {
    ask: 'A team’s scorebook shows 18 turnovers a game. Which performance goal is best?',
    replies: ['Zero turnovers by Friday', 'Fewer turnovers', 'Under 15 a game by midseason, counted at every game', 'Win the league'],
    right: 2,
    why: 'It starts from the real baseline, asks for a believable step, has a date and says how it is measured. Zero by Friday is impossible, and the others are vague or an outcome.',
  },
  {
    ask: 'A parent asks why another child plays more than theirs. What is the best reply?',
    replies: ['I do not compare players; let’s talk about your child and what she can work on', 'The other child is simply better', 'It is my decision and that is final', 'I will give her more time'],
    right: 0,
    why: 'You never discuss another child. Turning to the parent’s own child gives a fair, useful talk. The other replies compare, shut the parent out or promise minutes you may not give.',
  },
  {
    ask: 'A game has 6 players on the field for each side and lasts 40 minutes. The roster is 12. What is each player’s equal share?',
    replies: ['10 minutes', '15 minutes', '40 minutes', '20 minutes'],
    right: 3,
    why: 'Player-minutes: 6 × 40 = 240. Share among 12 players: 240 ÷ 12 = 20 minutes each. Check: no share can be longer than the game.',
  },
  {
    ask: 'A parent who works nights asks you to drive her daughter home alone every Tuesday. What is the best response?',
    replies: ['Say yes, just for the season', 'Decline kindly and offer to help set up a carpool with written permission and a second adult', 'Say yes and keep it a secret', 'Say yes if the girl sits in the back'],
    right: 1,
    why: 'A regular one-on-one ride fails the test of public and permission. A group carpool helps the family and protects the player and you.',
  },
  {
    ask: 'On a hot day a player is confused and stumbling. What do you do first?',
    replies: ['Call 911, move her to shade and begin cooling her', 'Give her a snack and wait ten minutes', 'Send her back to practice after water', 'Ask her teammates if she looks fine'],
    right: 0,
    why: 'Confusion on a hot day is a medical emergency. You do not diagnose. You call for help and cool her down while you wait.',
  },
  {
    ask: 'A team practices twice a week for 10 weeks and loses 2 practices. Each is 60 minutes. You want 25% on scrimmage. How many minutes?',
    replies: ['300 minutes', '360 minutes', '240 minutes', '270 minutes'],
    right: 3,
    why: 'Practices: 20 − 2 = 18. Time: 18 × 60 = 1,080 minutes. 25% of 1,080 is 270. Plan minutes by percent of the total, not of a single practice.',
  },
  {
    ask: 'Your handbook says players may text you directly, but the league’s code of conduct says messages must include parents. Which rule wins?',
    replies: ['Yours, since you are the coach', 'The league’s, and your handbook should follow it', 'Whichever is easier', 'The one the players prefer'],
    right: 1,
    why: 'The league’s rules come first. Your handbook adds to them and never replaces them, and open channels protect the players and you.',
  },
  {
    ask: 'You want honest feedback on your season packet. Which request is best?',
    replies: ['Do you like it?', 'Tell me it is great.', 'What is one thing you would change, and what would a parent ask that it does not answer?', 'Is there anything wrong at all?'],
    right: 2,
    why: 'It asks for a specific change and a missing answer, so a polite yes will not do. Questions that fish for praise get praise.',
  },
  {
    ask: 'A player collides with a teammate, says she feels foggy and begs to keep playing. What is the right call?',
    replies: ['Let her play if she avoids contact', 'Let her finish the drill, then decide', 'Ask the other players whether she seems fine', 'Sit her out for the day, call a parent and say what you saw'],
    right: 3,
    why: 'When in doubt, sit them out. You protect her and tell her parent, and a health professional decides about return. Her wish to play is not evidence she is safe.',
  },
  {
    ask: 'You designed a season plan for your cousin’s team but never ran a practice. Which résumé line is honest?',
    replies: ['Coached a 12-player team through a full season', 'Designed a 10-week season plan and rotation for a 12-player youth team', 'Led a youth soccer program', 'Managed a staff of coaches'],
    right: 1,
    why: 'It says what you really did, with a number. The other lines claim a job you did not hold, which an interviewer can test with one question.',
  },
];
