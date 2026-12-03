// MGT 201 — Principles of Management. Professor Gunnar Stavnsbo, the Boardroom
// (the Guild Hall). What managers do (plan, organize, lead, control), goals and
// decisions, leading and motivating a team, and organizing work and change — the
// first management course as it is taught today. Its stations: 0 the
// demonstration table, 1 the boardroom table (Rashid, the team lead), 2 the
// project wall (Delphine, the project coordinator). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mgt201-1',
    title: 'Planning, organizing, leading and controlling',
    minutes: 12,
    goals: [
      'Say what a manager does, in the four classic functions',
      'Sort real manager tasks into planning, organizing, leading or controlling',
      'Work out how many managers a span of control needs',
    ],
    steps: [
      {
        say: 'Welcome to the Boardroom. I’m Professor Stavnsbo. Sit anywhere, but watch the clock on the wall. We end on time, always.',
        board: {
          title: 'MGT 201 · Lesson 1: What managers do',
          lines: [
            'A manager gets results through other people',
            'Four functions: plan, organize, lead, control',
            'Three levels: top, middle, front line',
            'Today: a manager’s day, sorted',
          ],
        },
      },
      { say: 'I ran a factory floor. Nobody handed me a manual. My first week as a supervisor, I did the work of three people and still missed the target.' },
      {
        say: 'That is the first lesson. A manager is not the best worker on the team. A manager’s job is to get results through other people’s work.',
        board: {
          title: 'What is a manager?',
          lines: [
            'Someone who is responsible for the work of others',
            'Success = the team’s results, not your own output',
            'Doing it yourself feels fast, but it does not scale',
          ],
        },
      },
      { say: 'A French mining executive, Henri Fayol, wrote down what managers do. His book came out in 1916, and the idea has lasted over a century.' },
      {
        say: 'Textbooks now boil it down to four functions. Learn these four words. We will use them all term.',
        board: {
          title: 'The four functions',
          lines: [
            'Planning: choose goals and how to reach them',
            'Organizing: divide the work, give each task an owner',
            'Leading: guide, motivate and communicate',
            'Controlling: measure, compare with the plan, correct',
          ],
        },
      },
      { say: 'Picture Dana, who runs a restaurant’s dinner shift. Before opening, she checks the reservations and sees the night needs four cooks. That is planning.' },
      { say: 'She then puts Luis on desserts and Amy on grill, and writes their names on the station sheet. That is organizing: every job has an owner.' },
      {
        check: {
          ask: 'At 6 PM Dana sees the dessert station is empty. She asks Luis to cover it and tells him exactly what to prepare first. Which function is that?',
          replies: ['Planning', 'Organizing', 'Controlling'],
          right: 1,
          why: 'She is assigning a task to a person and making it clear what the job is. That is organizing. Planning would be deciding in advance how many cooks to schedule.',
        },
      },
      { say: 'Leading is the people part: explaining why tonight matters, praising a good plate, staying calm when the rush hits. People follow a calm manager.' },
      {
        say: 'Controlling closes the loop. Without it, a plan is just a wish. The loop has four short steps, and it repeats.',
        board: {
          title: 'The control loop',
          lines: [
            '1. Set a standard: 90% of tickets out in 12 minutes',
            '2. Measure what actually happened',
            '3. Compare the two',
            '4. Act on the gap, then plan again',
          ],
        },
      },
      { say: 'Notice that step four sends you back to planning. So the four functions are a cycle, not a straight line from one to the next.' },
      {
        check: {
          ask: 'Last month a team’s average repair took 5 days against a 3-day standard. A manager looks into why. Which control step is this?',
          replies: ['Setting the standard', 'Measuring the result', 'Acting on the gap', 'Comparing the result with the standard'],
          right: 2,
          why: 'The standard was set, the repairs were measured, and the gap was already seen. Looking into why and fixing it is acting on the gap, step four.',
        },
      },
      {
        say: 'Managers sit at three levels. Higher up, the horizon is longer and the skills shift. Robert Katz described this back in 1955.',
        board: {
          title: 'Levels and skills',
          lines: [
            'Top: direction for years. Mostly conceptual skill',
            'Middle: turn direction into plans for units',
            'Front line: daily work of the people who do the job',
            'Human skill matters at every level',
            'Technical skill matters most near the front line',
          ],
        },
      },
      { say: 'Henry Mintzberg followed executives around in the 1970s. He found that real days come in short bursts and constant interruptions. They are not tidy.' },
      {
        lab: {
          title: 'A manager’s Tuesday',
          at: 1,
          intro: 'Come over to the boardroom table. Rashid has his calendar open. Let’s sort one real day into the four functions.',
          steps: [
            {
              do: 'Read the 8:00 slot',
              ask: 'Rashid compares yesterday’s output, 94 units, with the target of 100. Which function?',
              replies: ['Planning', 'Leading', 'Controlling'],
              right: 2,
              why: 'He is measuring and comparing against a standard. That is controlling. The next step, deciding what to do about the six missing units, is also part of the loop.',
            },
            {
              do: 'Read the 9:30 slot',
              ask: 'He meets two new hires, explains why the team exists and what good work looks like. Which function?',
              replies: ['Organizing', 'Leading', 'Controlling'],
              right: 1,
              why: 'Giving people direction and meaning is leading. He is not assigning tasks yet and not measuring anything.',
            },
            {
              do: 'Read the 11:00 slot',
              ask: 'He sets next month’s goal, 500 orders shipped by the 30th, and lists what must happen each week. Which function?',
              replies: ['Planning', 'Organizing', 'Leading'],
              right: 0,
              why: 'Choosing a goal and the steps to reach it is planning. Naming who does each step would be organizing.',
            },
            {
              do: 'Read the 1:00 slot',
              ask: 'He draws the Saturday cover chart and puts one name beside each station. Which function?',
              replies: ['Controlling', 'Planning', 'Organizing'],
              right: 2,
              why: 'Dividing the work and giving each piece one owner is organizing.',
            },
            {
              do: 'Read the 3:30 slot',
              see: 'A machine breaks. Rashid stops everything for forty minutes. Nothing on his calendar says “break”, yet this is the work. Afterward he returns to the plan.',
            },
          ],
          record: 'List what you did yesterday and mark each item plan, organize, lead or control.',
          after: 'Real days are messy. The four functions are what the mess is for.',
        },
      },
      { say: 'One more idea before we count. Span of control is the number of people who report directly to one manager.' },
      {
        say: 'A narrow span means close supervision but many layers. A wide span means fewer layers and faster decisions, but each manager is stretched.',
        board: {
          title: 'Span of control',
          lines: [
            'Span = direct reports of one manager',
            'Narrow span: more layers, closer supervision',
            'Wide span: fewer layers, more independence needed',
            'Routine work allows wider spans than complex work',
            'No magic number: it depends on the work',
          ],
        },
      },
      {
        solve: {
          title: 'How many managers?',
          prompt: 'A company has 125 front-line workers. Every manager, at every level, has exactly 5 direct reports, up to a single top manager. How many managers are there in total?',
          answer: 31,
          unit: 'managers',
          hints: [
            'Start at the bottom. 125 workers with 5 per manager need how many front-line managers?',
            'That is 25 supervisors. Now they need managers too: 25 ÷ 5 = 5. Those 5 need one more manager above them.',
          ],
          solution: '125 ÷ 5 = 25 supervisors. 25 ÷ 5 = 5 middle managers. 5 ÷ 5 = 1 top manager. Total managers: 25 + 5 + 1 = 31 (156 people in all).',
          after: 'Widen the span to 25 and you need only 5 + 1 managers. The layers shrink, and so does the attention each worker gets.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why are the four functions a loop and not a one-way list?',
          look: ['measure', 'compare', 'plan', 'correct'],
          model: 'Controlling measures results against the plan and finds the gaps. Acting on a gap means changing the plan or how work is organized or led, so the cycle starts again.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: a manager plans, organizes, leads and controls, and judges success by what the team produces.' },
    ],
    recap: [
      'A manager gets results through other people. Success is the team’s results, not your own output.',
      'The four functions are planning, organizing, leading and controlling. They repeat in a cycle.',
      'Controlling is a loop: set a standard, measure, compare, act on the gap.',
      'Span of control is the number of direct reports. Wider spans mean fewer layers but less attention each.',
    ],
    words: [
      { term: 'manager', means: 'a person responsible for getting results through the work of others' },
      { term: 'planning', means: 'choosing goals and the steps to reach them' },
      { term: 'organizing', means: 'dividing work and giving each task an owner and a place in the structure' },
      { term: 'leading', means: 'guiding, motivating and communicating with people' },
      { term: 'controlling', means: 'measuring results, comparing them with the plan and correcting the gap' },
      { term: 'span of control', means: 'the number of people who report directly to one manager' },
    ],
    homework: {
      deed: 'Sort one day of your own into plan, organize, lead, control',
      how: 'Write down everything you did yesterday, in order, including study, a club, a job, a group project. Beside each item write plan, organize, lead or control, or “just doing the work.” Count each. Which function did you skip? Pick one small thing you will do tomorrow to use it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mgt201-2',
    title: 'Setting goals and making decisions',
    minutes: 13,
    goals: [
      'Turn a vague goal into a specific, measurable one',
      'Run a simple weighted-criteria decision',
      'Name two traps that spoil decisions',
    ],
    steps: [
      {
        say: 'Today is the two things every manager does all week: set goals and decide. Both are skills, and both get better with a method.',
        board: {
          title: 'MGT 201 · Lesson 2: Goals and decisions',
          lines: [
            'A good goal is specific, measurable and dated',
            'A good decision starts with criteria',
            'Weights show what matters most',
            'Beware sunk costs and a favorite you already picked',
          ],
        },
      },
      { say: 'Start with goals. “Do better this quarter” sounds fine in a meeting. A month later nobody can say whether it happened.' },
      { say: 'Psychologists Edwin Locke and Gary Latham spent decades on this. Specific, hard goals beat “do your best,” if people accept them and get feedback.' },
      {
        say: 'A popular test for a goal is SMART. People word it a little differently, but the idea is the same.',
        board: {
          title: 'SMART goals',
          lines: [
            'Specific: exactly what, and for whom',
            'Measurable: a number you can check',
            'Achievable: a stretch, but possible',
            'Relevant: it matters to the larger aim',
            'Time-bound: a date or a rhythm',
          ],
        },
      },
      {
        say: 'Vague: “Improve customer service.” SMART: “Raise our average review rating from 4.1 to 4.4 stars by June 30.” Same hope, but now you can win or lose.',
        board: {
          title: 'Vague to SMART',
          lines: [
            'Vague: Improve customer service',
            'SMART: Raise the average rating from 4.1 to 4.4',
            '       stars by June 30',
            'A number, a start, an end, and an owner to hold it',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is the most SMART?',
          replies: [
            'Cut the time to answer a support ticket from 8 hours to 4 by March 31',
            'Be faster at support tickets this year',
            'Make customers happier with our support',
            'Answer support tickets as soon as you can',
          ],
          right: 0,
          why: 'Only the first has a number to check, a baseline, a target and a date. The others sound positive but could never be shown to have failed.',
        },
      },
      { say: 'Goals also cascade. The company’s goal becomes each unit’s goal, then a person’s. Peter Drucker called this management by objectives in 1954.' },
      {
        say: 'Now decisions. Most poor decisions are not stupid. They skip a step: nobody wrote down what the decision had to achieve.',
        board: {
          title: 'A simple decision method',
          lines: [
            '1. State the decision and the goal behind it',
            '2. List the criteria, then weight them',
            '3. List real options, including “do nothing”',
            '4. Score each option on each criterion',
            '5. Multiply, add, and check the result against your gut',
          ],
        },
      },
      { say: 'Herbert Simon pointed out that nobody can know every option. We stop at one that is good enough. He called that satisficing, and it is normal.' },
      { say: 'So aim for a decision that is good, made on time, and written down. Next month you can check it against what happened and learn.' },
      {
        lab: {
          title: 'Choosing a scheduling tool',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has to pick scheduling software for the team. Watch how he decides without letting a favorite win.',
          steps: [
            {
              do: 'List the criteria',
              see: 'Rashid writes three on the board before he looks at any product: cost, ease of use, and support. “Criteria first,” he says, “or I’ll choose my favorite and then explain why.”',
            },
            {
              do: 'Weight the criteria',
              ask: 'Money is tight, ease matters next, support least. Which weights, adding to 100%, fit?',
              replies: ['Cost 50, ease 30, support 20', 'Cost 20, ease 30, support 50', 'Cost 34, ease 33, support 33'],
              right: 0,
              why: 'Weights should reflect what really matters. The first set puts the most on cost, then ease, then support. Equal weights say nothing matters more than anything else.',
            },
            {
              do: 'Score option A',
              ask: 'A scores 9 on cost, 4 on ease and 6 on support (each out of 10). With weights 0.5, 0.3 and 0.2, what is A’s total?',
              replies: ['6.9', '7.0', '6.5'],
              right: 0,
              why: '9 × 0.5 = 4.5. 4 × 0.3 = 1.2. 6 × 0.2 = 1.2. The sum is 6.9.',
            },
            {
              do: 'Score option B',
              ask: 'B scores 5 on cost, 8 on ease and 7 on support. Which option wins?',
              replies: ['B, 7.3', 'A, 6.9 against 6.3', 'A and B tie'],
              right: 1,
              why: 'B: 5 × 0.5 = 2.5, 8 × 0.3 = 2.4, 7 × 0.2 = 1.4, total 6.3. A wins on the weights Rashid chose.',
            },
            {
              do: 'Check against your gut',
              see: 'Rashid asks the team how A feels. Two people hate its interface. “Then the scores missed something,” he says. “I’ll raise the weight on ease or test A for a week.” The matrix is a thinking aid, not a judge.',
            },
          ],
          record: 'Pick a real choice you face this week. Write three criteria and a weight for each.',
          after: 'Criteria, weights, scores, then a sanity check. That is a method you can use for a laptop or a hire.',
        },
      },
      { say: 'Two traps to know. The first is the sunk cost: money or time already spent that you cannot get back. It should not decide what you do next.' },
      { say: 'The second is anchoring. The first number you hear, like a quote or last year’s budget, pulls your judgment toward it, even when it shouldn’t.' },
      {
        check: {
          ask: 'A team spent $40,000 on a project that now looks like a poor fit. A manager says, “Finish it or the money is wasted.” What is wrong with that?',
          replies: [
            'The $40,000 is gone either way. Only the future costs and benefits should decide',
            'Nothing. Money already spent should always decide',
            'He should ask for another $40,000 to be safe',
          ],
          right: 0,
          why: 'That money is a sunk cost. Finishing or stopping, it is spent. The question is whether the remaining cost is worth the remaining benefit.',
        },
      },
      {
        code: {
          title: 'Rewrite a vague goal',
          kind: 'write',
          prompt: 'Rewrite this goal so it is specific, measurable and time-bound: “Get better at answering customer emails.” One or two sentences.',
          starter: 'Get better at answering customer emails.',
          tests: [
            { name: 'Contains a number to check', uses: '\\d' },
            { name: 'Has a deadline or a rhythm', uses: '\\b(by|before|within|until|through|every|each|weekly|daily)\\b', flags: 'i' },
            { name: 'Says how it is measured or checked', uses: '\\b(measure|measured|report|track|tracked|count|counted|check|checked|log|logged)\\b', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 55 words', words: [15, 55] },
            { name: 'No “try to” or “as much as possible”', lacks: '\\b(try to|as much as possible|do my best|as soon as you can)\\b', flags: 'i' },
          ],
          hints: [
            'Pick something you can count: how fast you reply, or what share of emails get an answer.',
            'Add how you will check it, and a date or day. Example: “Reply to 90% of …”',
          ],
          solution: 'Reply to 90% of customer emails within 4 business hours, measured from the inbox report every Friday, starting this week and holding it through June 30.',
          review: 'The professor looks for a number, a baseline or target that can be checked, a way to measure it, and a date or rhythm. Vague words like “better” should be gone.',
          after: 'Now at the end of June nobody has to argue. The report says yes or no.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why list and weight the criteria before you look at the options?',
          look: ['favorite', 'criteria', 'bias', 'weight'],
          model: 'If you look at the options first, you tend to choose a favorite and then pick criteria that make it win. Writing and weighting criteria first keeps the decision tied to what you actually need.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: make the goal checkable, make the criteria explicit, and do not let money you already spent make the call.' },
    ],
    recap: [
      'A good goal is specific, measurable and dated. Specific, hard goals beat “do your best” when people accept them and get feedback.',
      'Decide with a method: goal, weighted criteria, real options, scores, then a check against your gut.',
      'Sunk costs are spent either way. Judge only the future costs and benefits.',
      'Anchoring pulls your estimate toward the first number you hear. Notice it and look for other reference points.',
    ],
    words: [
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'management by objectives', means: 'a system where goals cascade from the top and each person’s goals are agreed and reviewed' },
      { term: 'criteria', means: 'the things a decision has to satisfy, such as cost or speed' },
      { term: 'weighted score', means: 'each criterion’s score multiplied by its weight, then added up' },
      { term: 'satisficing', means: 'choosing the first option that is good enough rather than hunting for the best' },
      { term: 'sunk cost', means: 'money or effort already spent that cannot be recovered and should not drive the next decision' },
      { term: 'anchoring', means: 'letting the first number you hear pull your judgment' },
    ],
    homework: {
      deed: 'Write one SMART goal for the next 30 days and test it',
      how: 'Choose something real: a grade, a savings amount, a workout habit, a club project. Write it in one sentence with a number, a way to check, and a date. Then check each SMART letter. If one fails, rewrite. Tell one person the goal and when you will report back.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mgt201-3',
    title: 'Motivating and leading a team',
    minutes: 13,
    goals: [
      'Tell what leaders add to management',
      'Match a leadership style to a person and a task',
      'Delegate a task with a clear outcome, deadline and decision rights',
    ],
    steps: [
      {
        say: 'Today: leading. You can have a perfect plan and still fail, because people carry out plans. How you lead decides how much of the plan they give you.',
        board: {
          title: 'MGT 201 · Lesson 3: Leading a team',
          lines: [
            'Management: order. Leadership: direction and drive',
            'Your assumptions about people shape your style',
            'Style should fit the person and the task',
            'Delegation: outcome, deadline, authority, check-in',
          ],
        },
      },
      { say: 'A common way to separate the two: managers keep the work orderly with plans and budgets. Leaders point people toward something and help them go.' },
      { say: 'You need both. A leader with no order is exciting but chaotic. A manager with no direction keeps the machine running toward nowhere.' },
      {
        say: 'Douglas McGregor asked what a manager secretly believes about people. His answer, from 1960, was two sets of assumptions.',
        board: {
          title: 'McGregor: Theory X and Theory Y',
          lines: [
            'X: people dislike work, need pushing and close control',
            'Y: people want to do good work and will take ownership',
            'Treat people by X and many act like X',
            'Most managers should start from Y and adjust',
          ],
        },
      },
      { say: 'Neither is always right. Some tasks and some people need clear rules. But start by assuming good intent, and people tend to live up to it.' },
      {
        say: 'What actually motivates people at work? Frederick Herzberg interviewed workers about good and bad days. He found two separate lists.',
        board: {
          title: 'Herzberg: two factors',
          lines: [
            'Hygiene: pay, conditions, policies, supervision',
            '  Missing them upsets people. Adding them stops complaints',
            'Motivators: achievement, recognition, the work itself,',
            '  responsibility, growth. These create drive',
          ],
        },
      },
      {
        check: {
          ask: 'A company gives everyone a 3% raise. Herzberg would most likely say the effect on drive to do excellent work is…',
          replies: [
            'Small. Pay mostly prevents unhappiness; it does not create lasting drive',
            'Huge. Pay is the strongest long-term motivator',
            'None. Employees never care about pay',
          ],
          right: 0,
          why: 'Herzberg called pay a hygiene factor. It must be fair or people complain, but a raise alone does not create engagement. Meaningful work and recognition do.',
        },
      },
      { say: 'Now style. In 1939 Kurt Lewin compared three: autocratic, where the leader decides; democratic, where the group shares; and laissez-faire, hands-off.' },
      { say: 'Real leaders do not pick one forever. Paul Hersey and Ken Blanchard turned this into a grid: match your style to how ready a person is for this task.' },
      {
        say: 'Readiness has two parts: skill at this task and confidence or commitment. The same person can be ready for one task and brand new at another.',
        board: {
          title: 'Situational leadership',
          lines: [
            'New, eager, unskilled → DIRECT: tell exactly how',
            'Some skill, discouraged → COACH: explain and encourage',
            'Skilled, unsure → SUPPORT: listen, let them decide',
            'Skilled and committed → DELEGATE: hand it over',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing a style for four people',
          at: 1,
          intro: 'Back to the boardroom table. Rashid has four people on his team. He’ll tell you where each one stands, and you choose how to lead them.',
          steps: [
            {
              do: 'Meet Priya',
              ask: 'Priya is on day one. She’s eager and has never done invoicing. How should Rashid lead her on invoices?',
              replies: ['Delegate it and check back next week', 'Direct: show her each step and watch the first few', 'Support: ask what she thinks the steps are'],
              right: 1,
              why: 'She has high energy but no skill at this task. A new person needs clear steps. Delegating would set her up to fail.',
            },
            {
              do: 'Meet Marcus',
              ask: 'Marcus has been here three months. He’s decent at reports but gets frustrated after errors. Which style fits?',
              replies: ['Coach: explain why the errors happened and praise progress', 'Delegate: he needs space', 'Direct: take over the reports'],
              right: 0,
              why: 'He has some skill but his confidence is dipping. Coaching gives both: guidance on what went wrong and encouragement that he is improving.',
            },
            {
              do: 'Meet Elena',
              ask: 'Elena is experienced, but since the reorg she doubts her calls. Which style fits?',
              replies: ['Direct: tell her what to decide', 'Support: listen, ask questions, let her make the call', 'Coach: give her a checklist'],
              right: 1,
              why: 'She has the skill. What is missing is confidence. Listening and leaving the decision with her rebuilds it. Telling her what to do would confirm her doubts.',
            },
            {
              do: 'Meet Tom',
              ask: 'Tom has five years on the task and likes it. What does Rashid do?',
              replies: ['Supervise closely to stay safe', 'Delegate: agree on the result and step back', 'Coach him on basics'],
              right: 1,
              why: 'Skill and commitment are both high. Hovering over him wastes his time and tells him he is not trusted. Agree on the result and let him work.',
            },
          ],
          record: 'Think of someone you work with. For one specific task, which style fits them and why?',
          after: 'One manager, four styles. The task and the person decide, not the manager’s mood.',
        },
      },
      { say: 'Delegation is the style most beginners do badly. They either dump a task with no detail or hover over every step.' },
      {
        say: 'A good delegation has four parts. Say all four in one short message. You will be amazed how many bosses leave out three.',
        board: {
          title: 'Delegating well',
          lines: [
            'Outcome: what done looks like',
            'Deadline: when, and what comes first',
            'Authority: what they may decide without asking',
            'Check-in: when you will touch base, not every hour',
            'You delegate the task; you stay accountable for the result',
          ],
        },
      },
      {
        check: {
          ask: 'Which message is real delegation?',
          replies: [
            'Please handle the vendor survey sometime soon',
            'Own the survey: summary by Friday noon. You choose who to call. We check in Wednesday',
            'Do the vendor survey, and send me each result before you call the next vendor',
          ],
          right: 1,
          why: 'It has an outcome, a deadline, decision rights and a check-in. The first has none of the four. The third keeps all the decisions with the manager, which is not delegation.',
        },
      },
      {
        code: {
          title: 'Write a delegation message',
          kind: 'write',
          prompt: 'You manage a small team. Delegate a task such as a vendor survey to a teammate, Sam, in 3 to 6 sentences. Give the outcome, the deadline, what Sam may decide, and a check-in time.',
          starter: 'Hi Sam, can you take care of the vendor survey?',
          tests: [
            { name: 'Says what done looks like', uses: '\\b(goal|outcome|result|summary|report|deliver|one-page|list|draft)\\b', flags: 'i' },
            { name: 'Names a deadline', uses: '\\b(by|before|no later than|due)\\b', flags: 'i' },
            { name: 'Gives Sam decision rights', uses: '\\b(you (can|may|decide|choose)|your call|up to you|you own)\\b', flags: 'i' },
            { name: 'Sets a check-in', uses: '\\b(check[- ]?in|touch base|update|catch up|meet)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the result: “I’d like you to own …” and say what it should look like.',
            'Then the date, one thing Sam may decide alone, and one meeting time to check in.',
          ],
          solution: 'Sam, I’d like you to own the vendor survey. The goal is a one-page summary of what our five vendors cost and how reliable they are. Please have it to me by Friday at noon. You can choose which vendors to call and what to ask, so that is your call. Let’s check in Wednesday for ten minutes so I can help if you are stuck.',
          review: 'The professor looks for all four parts: a clear outcome, a deadline, a decision Sam owns, and a time to check in. It should sound like a person, not a form.',
          after: 'Four parts, five sentences. Sam knows what to do, when, and where he is trusted.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should the leadership style change from person to person and task to task?',
          look: ['skill', 'confidence', 'task', 'ready', 'delegate'],
          model: 'People differ in skill and confidence, and the same person can be expert at one task and new at another. A style that suits a beginner smothers an expert, and one that suits an expert abandons a beginner.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: lead the person in front of you, for the task in front of them, and when you delegate, say all four parts.' },
    ],
    recap: [
      'Management keeps work orderly. Leadership supplies direction and drive. Teams need both.',
      'Herzberg: hygiene factors like pay prevent unhappiness; motivators like growth and recognition create drive.',
      'Match style to readiness for the task: direct, coach, support or delegate.',
      'Delegate with an outcome, a deadline, decision rights and a check-in. You stay accountable for the result.',
    ],
    words: [
      { term: 'Theory X and Theory Y', means: 'McGregor’s two sets of assumptions: people avoid work and need control, or people want to do good work' },
      { term: 'hygiene factor', means: 'in Herzberg’s theory, something like pay or conditions that prevents unhappiness but does not motivate' },
      { term: 'motivator', means: 'in Herzberg’s theory, something like achievement or growth that creates real drive' },
      { term: 'situational leadership', means: 'matching directing, coaching, supporting or delegating to a person’s readiness for a task' },
      { term: 'delegation', means: 'handing a task and the authority to do it to someone else, while staying accountable' },
      { term: 'accountable', means: 'answerable for a result, even when someone else did the work' },
    ],
    homework: {
      deed: 'Delegate one real task with a four-part message',
      how: 'Choose a small real task in a club, group project, job or at home. Write a message to the person with the outcome, the deadline, what they may decide, and a check-in time. Send it. Afterward note what they asked you, and what you left out.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mgt201-4',
    title: 'Organizing work and managing change',
    minutes: 13,
    goals: [
      'Give each task one owner and one date',
      'Explain why larger groups need structure, with the channels formula',
      'Plan a change with the three Lewin stages and answer why people resist',
    ],
    steps: [
      {
        say: 'Last lesson: leading. Today we finish the course with organizing, and then the hardest part of any manager’s work: change.',
        board: {
          title: 'MGT 201 · Lesson 4: Organizing and change',
          lines: [
            'Organizing: who does what, who reports to whom',
            'One task, one owner, one date',
            'Groups need structure as they grow',
            'Change: unfreeze, change, refreeze',
          ],
        },
      },
      { say: 'Organizing answers three questions. What are the pieces of work? Who owns each piece? Who reports to whom, so that decisions have a home?' },
      { say: 'Adam Smith’s pin factory is the old example: split a job into steps and each worker gets quick at one. That is division of labor.' },
      {
        say: 'Once work is split, you group people. Departmentation is the grouping. Here are the four classic ways.',
        board: {
          title: 'Ways to group people',
          lines: [
            'By function: marketing, finance, operations',
            'By product: one team per product line',
            'By geography: one team per region',
            'By customer: one team per type of customer',
            'Matrix: a person with two bosses, function and project',
          ],
        },
      },
      { say: 'Every structure trades something. Function groups build deep skill. Product groups move fast. A matrix shares people, but two bosses may disagree.' },
      {
        say: 'Three words people mix up. Authority is the right to decide. Responsibility is the duty to do the work. Accountability is answering for the result.',
        board: {
          title: 'Authority, responsibility, accountability',
          lines: [
            'Authority: the right to make the call',
            'Responsibility: the duty to do the task',
            'Accountability: answering for how it turned out',
            'You can hand off the first two. The third stays with you',
          ],
        },
      },
      {
        check: {
          ask: 'A manager gives a teammate a task and the authority to decide, and the teammate makes a poor choice. Who is accountable to the manager’s boss?',
          replies: ['Only the teammate', 'Nobody, since authority was delegated', 'The manager still answers for the result'],
          right: 2,
          why: 'You can delegate the task and the authority, but your boss holds you accountable for your team’s results. That is why you check in.',
        },
      },
      {
        lab: {
          title: 'Reading the project wall',
          at: 2,
          intro: 'Come over to the project wall. Delphine keeps one rule: every card has an owner and a date. Let’s see what breaks when a card lacks one.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Order paper: Mia, Monday. Book the room: Leo and Sam, Wednesday. Send invites: no owner, Thursday. Print signs: Noor, no date. Cater lunch: Ben, Friday.',
            },
            {
              do: 'Check “Book the room”',
              ask: 'Two names sit on this card. What is the most likely problem?',
              replies: ['Each assumes the other one did it', 'It gets done twice as fast', 'Nothing. Two owners is safer'],
              right: 0,
              why: 'With two owners, nobody is the owner. Each can wait for the other, and the room never gets booked. One name, even if a helper joins.',
            },
            {
              do: 'Check “Send invites”',
              ask: 'This card has a date but no owner. What does Delphine do first?',
              replies: ['Wait to see who picks it up', 'Name one person as owner today', 'Move the date later'],
              right: 1,
              why: 'A card without an owner is a wish. Delphine names someone today, with their agreement, so there is a person to ask on Thursday.',
            },
            {
              do: 'Check “Print signs”',
              ask: 'Noor owns it, but there is no date. What goes wrong?',
              replies: ['Nothing, since Noor knows the job', 'Noor will do it right away', 'Nobody can tell whether it is late, and other work can’t plan around it'],
              right: 2,
              why: 'Without a date, “soon” means different things to different people, and the card can slip unseen. A date lets everyone plan and notice a slip early.',
            },
          ],
          record: 'Take one project you are in. For each task, write its one owner and its date.',
          after: 'Delphine’s rule is small. It is also why her wall rarely has a surprise.',
        },
      },
      { say: 'Why does this matter as a group grows? Everyone must talk to everyone, and the number of conversations grows much faster than the headcount.' },
      {
        say: 'The count of two-way links among n people is n times n minus one, divided by two. Try it: three people have three links, four have six.',
        board: {
          title: 'Why big groups need structure',
          lines: [
            'Links among n people = n × (n − 1) ÷ 2',
            '3 people: 3 · 4 people: 6 · 5 people: 10',
            'Double the people, roughly four times the links',
            'Fix: small teams, clear owners, one lead each',
          ],
        },
      },
      {
        solve: {
          title: 'Count the channels',
          prompt: 'A project team grows to 8 people. Using n × (n − 1) ÷ 2, how many two-way communication links exist among them?',
          answer: 28,
          unit: 'links',
          hints: [
            'n = 8, so n − 1 = 7. Multiply them.',
            '8 × 7 = 56. Divide by 2 because a link between A and B is the same as B and A.',
          ],
          solution: '8 × 7 = 56. Divide by 2: 28 links. At 12 people there would be 66. Two teams of 4 have only 6 links each, 12 inside the teams, plus whatever links their leads keep.',
          after: 'That is why a manager splits a big group and gives each part a lead.',
        },
      },
      { say: 'Now change. Every plan you make in this course changes how someone works. The best plan on paper dies if the people won’t follow it.' },
      {
        say: 'Kurt Lewin gave a simple picture: unfreeze the old way, move to the new one, then refreeze so the new way sticks.',
        board: {
          title: 'Lewin’s three stages',
          lines: [
            'Unfreeze: show why the old way no longer works',
            'Change: train, try, and support the new way',
            'Refreeze: make it the normal way — process, rewards',
            'Skip a stage and people slide back',
          ],
        },
      },
      { say: 'People resist for reasons. They fear a loss of status, skill or a teammate. They don’t see the need. Or the change just means more work for them.' },
      { say: 'Resistance is information. When someone pushes back, ask what they are afraid of. Often they know something about the work that you don’t.' },
      {
        check: {
          ask: 'A manager will switch the team to new software next month. Which step most reduces resistance?',
          replies: [
            'Announce it by email on the first day',
            'Explain the reason early, let users try it, and fix what they find',
            'Tell people who dislike it to adapt or leave',
            'Delay the news until it is mandatory',
          ],
          right: 1,
          why: 'Early reasons address the “why”. Trying it addresses the fear. Fixing what they find shows you listened. Surprise and threats raise resistance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a task with two owners often end up done by nobody?',
          look: ['owner', 'assume', 'accountable', 'responsibility'],
          model: 'When two people share ownership, each can assume the other is handling it, so neither feels fully responsible. One named owner means one person answers for it, and others can help.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course. Plan, organize, lead and control — and keep one owner and one date on every task. Next, you take what you know deeper.' },
    ],
    recap: [
      'Organizing splits the work, groups the people, and gives every task one owner and one date.',
      'Authority and responsibility can be delegated. Accountability stays with the manager.',
      'Links among n people = n(n − 1) ÷ 2. Big groups need small teams and clear leads.',
      'Change goes best in three stages: unfreeze, change, refreeze. Resistance is information, so ask what is behind it.',
    ],
    words: [
      { term: 'division of labor', means: 'splitting a job into parts so each person specializes' },
      { term: 'departmentation', means: 'grouping jobs into units by function, product, geography or customer' },
      { term: 'matrix structure', means: 'a design where people report to both a function boss and a project boss' },
      { term: 'accountability', means: 'being answerable for a result, even when others did the work' },
      { term: 'unfreeze', means: 'the first stage of change: showing why the old way must go' },
      { term: 'resistance to change', means: 'pushback from people who fear a loss, don’t see the need or face extra work' },
    ],
    homework: {
      deed: 'Make an owner-and-date list for one real project',
      how: 'Pick a project you share with others: a club event, a group assignment, a family trip. List every task. Give each one name and one date. Send it to the group and ask if anything is missing or unclear. Notice which task was hardest to give an owner.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A shift lead checks the day’s scrap rate against the 2% standard, finds 4%, and investigates. Which part of the control loop is the investigation?',
    replies: ['Setting the standard', 'Acting on the gap', 'Measuring the result', 'Comparing results with the plan'],
    right: 1,
    why: 'The standard, the measurement and the comparison are done. Finding the cause and fixing it is acting on the gap. After that, planning begins again.',
  },
  {
    ask: 'A supervisor in a call center has 40 direct reports on routine work. A research lab manager has 6 on complex projects. What does the difference in span best reflect?',
    replies: [
      'The call center manager is more skilled',
      'The lab manager is less trusted',
      'Routine work needs less individual attention than complex work',
      'Wide spans are always better',
    ],
    right: 2,
    why: 'Routine, well-defined work lets one manager oversee many people. Complex work needs more guidance and discussion per person, so spans are narrower.',
  },
  {
    ask: 'Which goal is specific, measurable and time-bound?',
    replies: [
      'Raise on-time delivery from 82% to 92% by September 30',
      'Improve delivery performance',
      'Be the best delivery team',
      'Try to deliver faster this year',
    ],
    right: 0,
    why: 'Only the first has a baseline, a target, a measure and a date, so everyone will know at the end whether it was reached.',
  },
  {
    ask: 'Two options score 6.8 and 6.3 on a weighted matrix, but the team strongly prefers the second. What is the best next step?',
    replies: [
      'Ignore the team; the numbers decide',
      'Throw out the matrix',
      'Pick the second without discussion',
      'Ask what the matrix missed, then adjust the weights or scores if needed',
    ],
    right: 3,
    why: 'A strong gut reaction signals that a criterion may be missing or mis-weighted. The matrix supports judgment. It does not replace it.',
  },
  {
    ask: 'Hotel A spent $2 million on a remodel that is now failing. A manager wants to keep funding it because quitting would waste the $2 million. What is the flaw?',
    replies: [
      'Remodels never fail',
      'The $2 million is a sunk cost; only future costs and benefits should count',
      'He should have spent more at the start',
      'Failing projects should always continue',
    ],
    right: 1,
    why: 'Spent money cannot be recovered whichever way he chooses. The decision should compare the cost of finishing with what finishing will earn.',
  },
  {
    ask: 'Herzberg’s theory says which of these is most likely to create lasting motivation for a nurse?',
    replies: [
      'A small raise',
      'A nicer break room',
      'A strict dress code',
      'Being trusted with more responsibility and getting recognition for good work',
    ],
    right: 3,
    why: 'Pay, conditions and policies are hygiene factors. They prevent dissatisfaction. Responsibility and recognition are motivators and lift drive.',
  },
  {
    ask: 'A skilled, committed analyst has done monthly reports for years. Which style fits her best on that task?',
    replies: [
      'Delegate: agree on the result and step back',
      'Direct: tell her each step',
      'Coach: explain the basics again',
      'Support: ask her to justify every choice',
    ],
    right: 0,
    why: 'High skill and high commitment call for delegating. Directing or re-teaching tells her she is not trusted and wastes her time.',
  },
  {
    ask: 'Which delegation message has all four parts: outcome, deadline, authority and check-in?',
    replies: [
      'Please look into pricing when you can',
      'Do the pricing study and clear each step with me first',
      'Own the pricing study: three options, due Thursday. Pick your sources. Let’s check in Tuesday',
      'Pricing is yours, I’m sure it will be fine',
    ],
    right: 2,
    why: 'The third gives a result (three options), a deadline, decision rights over sources and a check-in. The others miss at least two parts.',
  },
  {
    ask: 'A card on a team’s task board lists two owners. What is the most likely result?',
    replies: [
      'It gets done twice as quickly',
      'Each assumes the other is handling it, and it may not get done',
      'The two share the credit evenly',
      'The manager is no longer accountable',
    ],
    right: 1,
    why: 'Shared ownership blurs responsibility. One named owner, with helpers, makes it clear who answers for the task.',
  },
  {
    ask: 'A manager must announce a change to how orders are handled. According to Lewin, what comes first?',
    replies: [
      'Refreeze: make the new way permanent',
      'Change: roll out the new process',
      'Unfreeze: show why the old way no longer works',
      'Punish those who object',
    ],
    right: 2,
    why: 'Unfreezing comes first. Until people see why the old way fails, they will not move, and change imposed without a reason is resisted.',
  },
];
