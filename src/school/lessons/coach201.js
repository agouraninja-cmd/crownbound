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
];
