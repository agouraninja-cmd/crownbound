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
          ask: 'At 6 PM Amy calls in sick. Dana moves Luis from desserts to the grill and writes his name on the station sheet. Which function is that?',
          replies: ['Planning', 'Organizing', 'Controlling'],
          right: 1,
          why: 'She is assigning a job to a person and recording who owns it. That is organizing. Planning would be deciding in advance how many cooks to schedule.',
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
          ask: 'Repairs averaged 5 days against a 3-day standard. The manager finds the cause and changes the process to fix it. Which control step is this?',
          replies: ['Setting the standard', 'Measuring the result', 'Acting on the gap', 'Comparing the result with the standard'],
          right: 2,
          why: 'The standard was set, the repairs were measured, and the gap was already seen. Finding the cause and fixing it is acting on the gap, step four.',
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
            'Beware sunk costs, anchoring and a pet favorite',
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
        say: 'Once work is split, you group people. Departmentation is the grouping. Here are four classic ways, and a hybrid.',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mgt201-5',
    title: 'Sharper goals and honest measures',
    minutes: 13,
    goals: [
      'Choose a measure that shows real results, not just busy work',
      'Pair measures so that chasing one does not wreck another',
      'Work out a target from a baseline and a percentage',
    ],
    steps: [
      {
        say: 'Unit one taught you what a good goal looks like. Now we practice on messy cases, because a goal is only as good as the number you pick to track it.',
        board: {
          title: 'MGT 201 · Lesson 5: Goals and measures',
          lines: [
            'A goal needs a baseline, a target and a date',
            'Measure results, not just effort',
            'Pair measures so one cannot be gamed',
            'Check the arithmetic before you promise it',
          ],
        },
      },
      { say: 'Here is a case. A manager of a small repair shop sets this goal: “Do 20 more repairs a week.” Sounds fine. What could go wrong?' },
      { say: 'The crew could rush. Repairs go out half fixed and customers return. The count looks great while the shop loses money. Speed alone was rewarded.' },
      {
        say: 'That is why we pair measures. Put a speed measure beside a quality measure, so improving one at the other’s expense shows up right away.',
        board: {
          title: 'Pair your measures',
          lines: [
            'Speed: repairs finished per week',
            'Quality: share of repairs that come back',
            'Cost: parts and labor per repair',
            'A goal that moves one should watch the others',
          ],
        },
      },
      {
        check: {
          ask: 'A call center goal is “shorter calls.” Which measure best sits beside it so the goal does not backfire?',
          replies: ['Number of agents on shift', 'Share of callers whose problem was solved', 'Average hold music length', 'Calls answered per hour'],
          right: 1,
          why: 'Agents can shorten calls by hanging up on people. Whether the problem got solved is the quality check that keeps “shorter” honest.',
        },
      },
      { say: 'Next, two kinds of measures. A lagging measure reports a result after the fact. A leading measure moves first and predicts the result.' },
      {
        say: 'Sales are lagging. Customer calls made this week are leading. You cannot steer by a lagging number alone, because it is over by the time you read it.',
        board: {
          title: 'Leading and lagging',
          lines: [
            'Lagging: the result, seen late (sales, grades)',
            'Leading: the habit that drives it (calls, study hours)',
            'Track both. Act on the leading one weekly',
          ],
        },
      },
      { say: 'Many companies write goals as OKRs: an objective, and a few key results. Andy Grove used the method at Intel, and John Doerr spread it to other firms.' },
      {
        say: 'The objective says where you want to go, in words people can feel. The key results are two to four numbers that prove you got there.',
        board: {
          title: 'An OKR in one glance',
          lines: [
            'Objective: Make our help desk the one people like',
            'KR1: Raise satisfaction from 78% to 88%',
            'KR2: Cut first response from 6 hours to 2',
            'KR3: Close 90% of tickets within 2 days',
          ],
        },
      },
      {
        lab: {
          title: 'Which measure would you track?',
          at: 2,
          intro: 'Come to the project wall. Delphine has goal cards pinned up, and each needs the right measure. Let’s judge them together.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'Goal: “Keep the stockroom tidy.” Which measure is best?',
              replies: ['Hours spent tidying', 'Weekly spot check: items in the right bin, out of 20', 'How much the manager likes it'],
              right: 1,
              why: 'A spot check turns “tidy” into a number anyone can repeat. Hours spent measures effort, not the result.',
            },
            {
              do: 'Read the second card',
              ask: 'Goal: “Deliver on time.” Today 82% of orders arrive on time. What is the missing piece of a good goal?',
              replies: ['A target and a date, such as 90% by June 30', 'A bigger team', 'A new logo'],
              right: 0,
              why: 'The baseline is there, 82%. A goal needs a target and a date, so everyone knows when it counts as won.',
            },
            {
              do: 'Read the third card',
              ask: 'Goal: “Get more sales leads.” Which is a leading measure for it?',
              replies: ['Revenue last quarter', 'Outreach emails sent this week', 'Profit for the year'],
              right: 1,
              why: 'Emails sent can be tracked this week and tend to drive leads later. Revenue and profit report what already happened.',
            },
            {
              do: 'Read the fourth card',
              see: 'This card says “Improve morale” and nothing else. Delphine pencils beside it: “How would we know? Survey score? Staff who stay a year?” She will not pin a goal she cannot check.',
            },
          ],
          record: 'Write one goal of your own, then a measure you could check weekly.',
          after: 'If you cannot say how you would check it, it is a wish, not a goal.',
        },
      },
      { say: 'Notice that the key results are numbers with a start and an end. If you read them aloud on the last day, anyone can say whether you won.' },
      { say: 'Now the arithmetic. Targets are often a percentage of a baseline, so you must calculate them correctly. Percent of what is the usual trap.' },
      {
        solve: {
          title: 'Turn a percent goal into a number',
          prompt: 'Today the help desk takes 8 hours on average to answer a ticket. The goal is to cut that by 25%. What is the new target, in hours?',
          answer: 6,
          unit: 'hours',
          hints: [
            'A 25% cut means you remove a quarter of the 8 hours.',
            '25% of 8 is 2. Take it off the 8.',
          ],
          solution: '25% of 8 hours = 0.25 × 8 = 2 hours. New target = 8 − 2 = 6 hours.',
          after: 'Say it as “6 hours,” not “cut 25%.” People can aim at 6.',
        },
      },
      {
        solve: {
          title: 'How many more on time?',
          prompt: 'A shop ships 400 orders a month. On-time delivery is 82% now, and the goal is 90%. How many more orders a month must arrive on time?',
          answer: 32,
          unit: 'orders',
          hints: [
            'Find the on-time orders today: 82% of 400.',
            '82% of 400 is 328, and 90% of 400 is 360. Subtract.',
          ],
          solution: '0.82 × 400 = 328 on time now. 0.90 × 400 = 360 at goal. 360 − 328 = 32 more orders a month.',
          after: 'Thirty-two orders is something a team can picture. Eight percentage points is not.',
        },
      },
      { say: 'One more habit. Before you share a goal, ask: can one person own it, can they affect it, and can we see it weekly? If any answer is no, rewrite it.' },
      {
        check: {
          ask: 'Which goal can a single person own and a team can check every week?',
          replies: [
            'Make the company culture great',
            'Ship 10 customer orders a day by the end of June',
            'Be a better listener at some point',
            'Impress the board',
          ],
          right: 1,
          why: 'One owner, a number, a rhythm and a date. The others cannot be owned or checked, so nobody can tell if they happened.',
        },
      },
      {
        note: {
          prompt: 'Rewrite one vague goal from your own life as a goal with a baseline, a target, a date and a measure.',
          example: 'Vague: “Study more.” Better: “Raise weekly study time from 4 hours to 6 by Oct 31, tracked on a calendar.”',
        },
      },
      { say: 'A last warning. Every measure you announce changes behavior. Pick the ones you would be glad to see people chase, and drop the rest.' },
      { pause: PAUSE },
      { say: 'Today in one line: choose measures that show results, pair them so they stay honest, and do the arithmetic before you promise a number.' },
    ],
    recap: [
      'Pair measures, such as speed with quality, so improving one cannot quietly hurt another.',
      'A leading measure moves first and can be steered weekly. A lagging measure reports the result late.',
      'An OKR is one objective with two to four key results that prove it.',
      'Turn percent goals into plain numbers, such as “6 hours,” so people know what to aim at.',
    ],
    words: [
      { term: 'baseline', means: 'where a measure stands today, before the goal' },
      { term: 'leading measure', means: 'a number that moves first and predicts a later result' },
      { term: 'lagging measure', means: 'a number that reports a result after it has happened' },
      { term: 'OKR', means: 'objectives and key results: a goal in words plus two to four numbers that prove it' },
      { term: 'key result', means: 'a measurable outcome that shows an objective was reached' },
    ],
    homework: {
      deed: 'Write a goal with a baseline, target, date and paired measures',
      how: '1. Pick something real: a class grade, a job task, a fitness habit, a club.\n2. Write its baseline today with a real number.\n3. Write a target and a date.\n4. Choose one result measure and one paired measure that stops you from gaming it (for example, hours studied and quiz score).\n5. Add a leading measure you can check each week.\n6. Save it as one page or a note you can show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mgt201-6',
    title: 'Hard decisions, tested before you commit',
    minutes: 13,
    goals: [
      'Decide how much care a decision deserves and who should make it',
      'Compare options with payback time and expected value',
      'Run a pre-mortem and keep a decision log',
    ],
    steps: [
      {
        say: 'You have a method for decisions. Now we use it on the hard ones: costly, uncertain or hard to undo. The first question is how hard to think.',
        board: {
          title: 'MGT 201 · Lesson 6: Hard decisions',
          lines: [
            'Reversible or hard to undo?',
            'Who should decide: you, you with input, or the group?',
            'Numbers: payback and expected value',
            'Test the plan before you commit',
          ],
        },
      },
      { say: 'Some decisions are two-way doors. You walk through, dislike the room, and walk back. Trying a new meeting time is like that. Decide fast and learn.' },
      { say: 'Others are one-way doors: signing a two-year lease, firing someone, buying expensive equipment. Those deserve research, because going back is costly.' },
      {
        say: 'Then ask who should decide. Researchers Vroom and Yetton studied this. The more the team knows and must carry it out, the more you involve them.',
        board: {
          title: 'Who decides?',
          lines: [
            'You alone: urgent, or you have all the facts',
            'You after asking: others know things you do not',
            'The group: they must carry it out and buy in',
            'Say up front which mode you are using',
          ],
        },
      },
      {
        check: {
          ask: 'A manager must pick a new break schedule that every team member will live with. Which approach fits best?',
          replies: ['Decide alone and announce it', 'Ask the team for input, then decide and explain the choice', 'Flip a coin', 'Let the loudest person decide'],
          right: 1,
          why: 'People know their own needs and must follow the schedule, so asking first improves the choice and the buy-in. You still make the final call and say why.',
        },
      },
      {
        say: 'Now numbers. Payback period asks how long until a purchase earns its cost back. Managers and owners use it every week.',
        board: {
          title: 'Two quick tools',
          lines: [
            'Payback = cost ÷ savings per month',
            'Expected value = sum of (outcome × chance)',
            'Payback is fast but ignores what comes after',
            'Expected value ignores whether you can survive a loss',
          ],
        },
      },
      { say: 'Say a bakery is thinking about a new dough mixer. It costs money now and saves labor later. That is the usual shape of a purchase decision.' },
      {
        solve: {
          title: 'Payback on a new machine',
          prompt: 'A bakery can buy a dough mixer for $6,000. It will save $250 a month in labor. How many months until it pays for itself?',
          answer: 24,
          unit: 'months',
          hints: [
            'Payback = cost ÷ savings per month.',
            '$6,000 ÷ $250 = ?',
          ],
          solution: '$6,000 ÷ $250 per month = 24 months, which is 2 years. If the mixer lasts 8 years, the payback is a small slice of its life.',
          after: 'Payback ignores what happens after. It tells you speed, not whether the deal is good overall.',
        },
      },
      { say: 'Most real decisions have no sure outcome. A campaign might work or it might not, and you still have to choose before you know.' },
      { say: 'Uncertain choices use expected value: multiply each outcome by its chance and add. It is your average if you made the same bet many times.' },
      {
        solve: {
          title: 'Expected value of a bet',
          prompt: 'Option A: a promotion campaign with a 60% chance of earning $10,000 and a 40% chance of earning $0. Option B: a sure $5,500. What is the expected value of A, in dollars?',
          answer: 6000,
          unit: 'dollars',
          hints: [
            'Multiply each outcome by its chance: 0.60 × 10,000 and 0.40 × 0.',
            '0.60 × 10,000 = 6,000. Add 0.',
          ],
          solution: '0.60 × $10,000 = $6,000. 0.40 × $0 = $0. Expected value of A = $6,000, a little above the sure $5,500.',
          after: 'If you can afford a bad outcome, expected value is a fair guide. If $0 would sink you, take the sure thing.',
        },
      },
      {
        check: {
          ask: 'Expected value says Option A is worth $6,000 against a sure $5,500. A small shop that would close with a $0 result should probably…',
          replies: ['Always take A, because the math says so', 'Weigh survival too, and likely take the sure $5,500', 'Take neither', 'Ignore the numbers'],
          right: 1,
          why: 'The average is only a guide. When the bad outcome is one you cannot survive, the risk matters more than a small gain in the average.',
        },
      },
      {
        say: 'Before you commit, test the plan. Psychologist Gary Klein suggests a pre-mortem. Imagine it is a year later and the plan failed. Now write down why.',
        board: {
          title: 'A pre-mortem in five minutes',
          lines: [
            'Picture the plan having failed',
            'Everyone writes reasons, silently, for two minutes',
            'Collect and group the reasons',
            'Fix the top two before you start',
          ],
        },
      },
      {
        lab: {
          title: 'Pre-mortem for a move',
          at: 1,
          intro: 'Come to the boardroom table. Rashid’s team is about to move to a new ordering system. Let’s run a pre-mortem on it.',
          steps: [
            {
              do: 'Imagine it failed',
              see: 'Rashid says, “It is October. The new system flopped. Write why.” In two quiet minutes the cards say: no training, old data lost, nobody owns support, the busy season starts.',
            },
            {
              do: 'Group the reasons',
              ask: 'Three cards say “no training,” “nobody knows the shortcuts” and “people avoid it.” Which group name fits?',
              replies: ['Money', 'Skills and adoption', 'Weather'],
              right: 1,
              why: 'All three are about people being ready to use it. Naming the group shows where to spend the effort.',
            },
            {
              do: 'Fix the top two',
              ask: 'Which fix goes with “the busy season starts right after launch”?',
              replies: ['Move the launch to a quiet week', 'Hire a consultant to love it', 'Do nothing, it will work out'],
              right: 0,
              why: 'A timing risk has a timing fix. Moving the date costs little and removes the risk, which is the point of a pre-mortem.',
            },
            {
              do: 'Write it in the log',
              see: 'Rashid records the decision, the date, the reasons, the risks and who owns each fix. “In three months we read this and see what we got wrong,” he says.',
            },
          ],
          record: 'Pick a plan you have. Imagine it failed and write three reasons.',
          after: 'Failure is cheap on paper. The meeting costs five minutes and saves the launch.',
        },
      },
      { say: 'Afterward, people forget why they chose. Memory edits itself to match how things turned out, so a written note beats a confident memory.' },
      { say: 'The decision log is a short note: what we decided, why, what we expected, who owns it. It stops arguments later about what people remember.' },
      {
        explain: {
          ask: 'In your own words: why check whether a decision is reversible before deciding how much time to give it?',
          look: ['undo', 'cost', 'cheap', 'fast'],
          model: 'If you can undo a decision cheaply, you can decide quickly and learn. If undoing is costly, extra research and testing are worth the time.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: size the decision, pick who decides, check the numbers, test for failure, and write the choice down.' },
    ],
    recap: [
      'Reversible decisions can be made fast. Hard-to-undo decisions earn more research.',
      'The more the team knows and must carry the choice out, the more you involve them. You still say who decides.',
      'Payback is cost ÷ monthly savings. Expected value is each outcome times its chance, added up.',
      'A pre-mortem and a short decision log make a plan tougher and teach you from the result.',
    ],
    words: [
      { term: 'payback period', means: 'how long until a purchase earns back its cost' },
      { term: 'expected value', means: 'the average result if a bet were repeated, found by multiplying each outcome by its chance' },
      { term: 'pre-mortem', means: 'imagining a plan has failed and listing why, before you start it' },
      { term: 'decision log', means: 'a short record of what was decided, why and who owns it' },
      { term: 'reversible decision', means: 'a choice that can be undone at low cost' },
    ],
    homework: {
      deed: 'Make one real decision with a pre-mortem and a decision log',
      how: '1. Choose a real choice you face: a purchase, a schedule, a class, a project plan.\n2. Say whether it is easy or costly to undo.\n3. List two or three options and any numbers you can find (cost, payback, chances).\n4. Imagine it failed in a year. Write three reasons.\n5. Decide, then write the log: date, choice, why, expected result, and a date to review.\n6. Keep the page. Do not commit real money just for this exercise.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mgt201-7',
    title: 'Feedback, one-on-ones and hard talks',
    minutes: 13,
    goals: [
      'Give feedback that names a moment, a behavior and its effect',
      'Plan a useful one-on-one meeting',
      'Open a hard conversation without blame',
    ],
    steps: [
      {
        say: 'Leading is mostly talking with people, one at a time. Today we practice the three talks managers have most: feedback, one-on-ones and the hard talk.',
        board: {
          title: 'MGT 201 · Lesson 7: Talking with people',
          lines: [
            'Feedback: situation, behavior, impact',
            'One-on-one: their agenda first',
            'Hard talk: facts, effect, question, plan',
            'Do it early, privately and kindly',
          ],
        },
      },
      { say: 'Bad feedback sounds like “You have a bad attitude” or “Great job.” One is an insult. The other gives the person nothing to repeat or to fix.' },
      {
        say: 'A tool used widely in leadership training is called SBI: the situation, the behavior you saw, and the impact it had. It keeps you on facts.',
        board: {
          title: 'The SBI model',
          lines: [
            'Situation: when and where (“Tuesday’s client call”)',
            'Behavior: what you saw or heard, no guesses',
            'Impact: what it caused, for them or others',
            'Then ask for what you want next time',
          ],
        },
      },
      { say: 'Behavior means something a camera could record. “You interrupted Jo twice” is a behavior. “You were rude” is a judgment about what is inside someone.' },
      {
        check: {
          ask: 'Which sentence describes behavior, not a judgment?',
          replies: ['You were careless', 'You do not care about quality', 'The report went out with three wrong prices in the table', 'You have a bad attitude'],
          right: 2,
          why: 'Three wrong prices is something you can point to. “Careless,” “do not care” and “bad attitude” are guesses about the person, and they start arguments.',
        },
      },
      { say: 'The point of feedback is to change what happens next, not to feel better about having said it. Keep it short, and keep it about the work.' },
      { say: 'Praise works the same way. “Thanks for staying late on the Hendricks order” beats “nice job,” because the person knows exactly what to do again.' },
      {
        code: {
          title: 'Rewrite the feedback',
          kind: 'write',
          prompt: 'A teammate, Jo, talks over a colleague during a client call. Rewrite this feedback as SBI: when it happened, what she did, what it caused, and a request for next time.',
          starter: 'You always interrupt people and have a bad attitude in meetings.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names a moment (“on”, “during”, “when”)', uses: '\\b(on|during|when|in)\\b', flags: 'i' },
            { name: 'Names the effect (“so”, “because”, “which”)', uses: '\\b(so|because|which|as a result)\\b' },
            { name: 'Ends with a request or question', uses: '(\\?|\\bnext (time|call)\\b|\\bplease\\b|\\bcould you\\b|\\bcan you\\b)' },
            { name: 'No “always” or “never” about the person', lacks: '\\b(always|never)\\b', flags: 'i' },
            { name: 'No labels such as rude, lazy or bad attitude', lacks: '\\b(rude|lazy|careless|bad attitude|selfish)\\b', flags: 'i' },
          ],
          hints: [
            'Start with when: “On Tuesday’s client call…” Then say what you saw, as a camera would.',
            'Add the effect with “so” or “because,” then end with a request: “Next call, could you let her finish first?”',
          ],
          solution: 'On Tuesday’s client call, you spoke over Jo twice while she was explaining the delay. She stopped talking, so the client heard only half of the story. Next call, could you let her finish and then add your points?',
          review: 'Look for a specific moment, observable behavior, a real effect, and a request. No labels about the person.',
          after: 'That is SBI. It works because nobody can argue with a moment that happened.',
        },
      },
      {
        say: 'Now the one-on-one: a regular private meeting, often weekly, thirty minutes. It is the best tool a manager has for finding trouble early.',
        board: {
          title: 'A useful one-on-one',
          lines: [
            'Same time, held even when busy',
            'Their topics first, yours second',
            'Ask: what is in your way? What would help?',
            'Write down actions, both sides',
          ],
        },
      },
      { say: 'A one-on-one gets canceled first when things get busy. Resist that. Skipping it tells people they matter less than the schedule.' },
      { say: 'Do not use it as a status report. If you only ask about tasks, you learn what you could read on the board. Ask how the work is going for them, too.' },
      {
        check: {
          ask: 'In a one-on-one, which opening question usually gets the most useful answer?',
          replies: ['Are you on schedule?', 'What is getting in your way this week?', 'Did you finish task 14?', 'Anything to report?'],
          right: 1,
          why: 'It invites the person to name obstacles you cannot see. The others ask for a yes or no that you could get from the task board.',
        },
      },
      {
        say: 'The hard talk comes when something has gone wrong. Do it soon, in private, and keep it short. A problem you wait on grows, and so does your own dread.',
        board: {
          title: 'Opening a hard conversation',
          lines: [
            '1. Say the purpose in one calm sentence',
            '2. State the facts and the effect',
            '3. Ask for their view, and then listen',
            '4. Agree on what happens next, in writing',
          ],
        },
      },
      { say: 'People often put the hard talk off for weeks. Waiting does not make it easier. Let’s hear how one manager opens it, and how it can go wrong.' },
      {
        lab: {
          title: 'The first minute',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has to talk to a teammate who has missed two deadlines. Let’s hear how he opens.',
          steps: [
            {
              do: 'Choose Rashid’s first sentence',
              ask: 'Which opening sets the right tone?',
              replies: ['“We need to talk about the two missed deadlines and find a fix.”', '“You never finish on time.”', '“Everyone is upset with you.”'],
              right: 0,
              why: 'It names the purpose and the facts, and points toward a fix. “Never” and “everyone” are exaggerations that make people defend themselves.',
            },
            {
              do: 'Listen to the answer',
              see: 'The teammate says her laptop crashed twice and IT was slow. Rashid writes it down. “Thanks, that helps. Let’s see what else was in the way,” he says. A fact he did not have has just arrived.',
            },
            {
              do: 'Agree the next step',
              ask: 'Which closing is strongest?',
              replies: ['“Try to do better.”', '“Send me the draft by Thursday noon, and we’ll talk Friday at ten about the laptop.”', '“I hope this doesn’t happen again.”'],
              right: 1,
              why: 'A date, a deliverable and a next meeting. Hopes and “try harder” give nothing to check.',
            },
          ],
          record: 'Write one hard conversation you have been putting off. What is your first sentence?',
          after: 'The first minute decides whether it becomes a fight or a fix.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “you were rude” weaker feedback than “you spoke over Jo twice”?',
          look: ['behavior', 'judgment', 'observe', 'argue'],
          model: 'Rude is a judgment about the person, so they defend themselves. Speaking over Jo twice is something that happened, so it can be discussed and changed.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: be specific about a moment, keep to behavior and its effect, and finish with what happens next.' },
    ],
    recap: [
      'SBI feedback names the situation, the behavior a camera could record, and the impact.',
      'Praise the same way, so the person knows exactly what to repeat.',
      'A one-on-one is their meeting. Ask what is in their way, not only what is done.',
      'In a hard talk, state the purpose, facts and effect, listen, then agree a dated next step.',
    ],
    words: [
      { term: 'SBI', means: 'situation, behavior, impact: a way to give feedback that sticks to facts' },
      { term: 'behavior', means: 'what a person did or said that you could see or hear, not a guess about their mind' },
      { term: 'one-on-one', means: 'a regular private meeting between a manager and one team member' },
      { term: 'impact', means: 'what an action caused, for the person or for others' },
    ],
    homework: {
      deed: 'Give one real SBI feedback, praise or a request, to a real person',
      how: '1. Think of someone in your life: a teammate, a classmate, a coworker, a family member.\n2. Write SBI for something they did that helped, or a small thing you would like changed. Keep it to behavior.\n3. Give it in person or by a short message. Do not use “always” or “never.”\n4. Write down their reply and what you will do next.\n5. Keep the written SBI and the notes as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mgt201-8',
    title: 'Owners, RACI charts and workload',
    minutes: 13,
    goals: [
      'Fill in a RACI chart with exactly one accountable person per task',
      'Check whether a person’s workload fits their real hours',
      'Spot overload before work starts slipping',
    ],
    steps: [
      {
        say: 'Last unit, we said every task needs one owner. Today we make that precise with a real chart, then check that the owner has time to do it.',
        board: {
          title: 'MGT 201 · Lesson 8: Owners and workload',
          lines: [
            'RACI: who does it, who answers, who advises',
            'One accountable person per task, always',
            'Workload = hours needed vs. hours really free',
            'Overload shows up as slips, then errors',
          ],
        },
      },
      { say: 'Teams run into this on every project. Four people think someone else sent the invoice, and the client calls to ask why it has not arrived.' },
      {
        say: 'A RACI chart prevents that. It lists tasks down the side and people across the top. Each cell holds one letter, or stays empty.',
        board: {
          title: 'The four letters',
          lines: [
            'R, Responsible: does the work',
            'A, Accountable: owns the result, signs it off',
            'C, Consulted: gives input before it is done',
            'I, Informed: told after it is done',
          ],
        },
      },
      { say: 'The rule that makes it work: each row has exactly one A. Two A’s means nobody is sure. No A means no owner. Often A and R are one person.' },
      {
        check: {
          ask: 'A RACI row for “Send customer invoices” has two people marked A. What should the manager do?',
          replies: ['Leave it, two owners are safer', 'Pick one accountable person and change the other to R or C', 'Delete the row', 'Mark everyone I'],
          right: 1,
          why: 'One A means one person answers for the result. The other can still help as R, or advise as C.',
        },
      },
      { say: 'Without a chart, people fill gaps with guesses. With one, a new teammate can read it in a minute and know who to ask.' },
      { say: 'Do not overfill the chart. If every person is C on every task, nothing moves while people wait for opinions. Keep the C and I columns short.' },
      {
        lab: {
          title: 'Read the project wall chart',
          at: 2,
          intro: 'Come to the project wall. Delphine has a RACI chart for a product launch. Help her find the problems.',
          steps: [
            {
              do: 'Read row one: Book the venue',
              ask: 'Row one has R for Ana and Ben, and no A. What is missing?',
              replies: ['One accountable person', 'A bigger budget', 'More I’s'],
              right: 0,
              why: 'Two people do the work, but nobody answers for the result. Give one of them the A.',
            },
            {
              do: 'Read row two: Print the flyers',
              ask: 'Cy is A and R. Dee is C. Eli is I. Is that a sound row?',
              replies: ['Yes: one owner, a helper to consult, one told', 'No: Cy cannot be both A and R', 'No: someone must be I and C'],
              right: 0,
              why: 'A and R can be the same person. This row has one owner and clear roles for the rest.',
            },
            {
              do: 'Read row three: Approve the budget',
              ask: 'The CEO is C. The finance lead is A and R. The whole team is also marked C. What is the risk?',
              replies: ['Too many opinions slow the decision', 'Nobody knows the budget', 'The CEO is left out'],
              right: 0,
              why: 'When everybody is consulted, the decision waits on everyone. Move most of the team to I.',
            },
            {
              do: 'Read the chart’s bottom line',
              see: 'Delphine counts one person with an R in 14 of 20 rows. “She is the bottleneck,” she says. “Before we blame her, let’s check if she even has the hours.”',
            },
          ],
          record: 'Pick a group project you are in. Write three tasks and mark A, R, C, I for each.',
          after: 'A chart with clear A’s and few C’s moves faster than a meeting with no chart.',
        },
      },
      { say: 'Charts say who. They do not say whether that person has time. A great owner with no spare hours is still a late task.' },
      { say: 'Now workload. A person does not have forty hours of work in a forty-hour week. Meetings, email and interruptions eat part of every day.' },
      {
        say: 'Watch for the signs of overload before a big deadline is missed. Small slips come first.',
        board: {
          title: 'Signs of overload',
          lines: [
            'Small deadlines start to slip',
            'More typos and rework',
            'Shorter replies, fewer ideas',
            'People stop speaking up in meetings',
          ],
        },
      },
      {
        say: 'Many managers assume about two thirds to three quarters of the week is real work time. Measure your own team and use their number, not a guess.',
        board: {
          title: 'Capacity check',
          lines: [
            'Hours in the week: say 40',
            'Subtract meetings, email, admin: say 30%',
            'Usable hours: 40 × 0.70 = 28',
            'Compare with the hours the tasks need',
          ],
        },
      },
      {
        solve: {
          title: 'Does the work fit?',
          prompt: 'Maya works 40 hours a week, and 30% of that goes to meetings and admin. Her tasks need 34 hours. By how many hours is she overloaded?',
          answer: 6,
          unit: 'hours',
          hints: [
            'Usable hours = 40 minus 30% of 40.',
            '30% of 40 is 12, so she has 28 usable hours. Compare with 34.',
          ],
          solution: '30% of 40 = 12 hours of meetings and admin. Usable hours = 40 − 12 = 28. Tasks need 34. 34 − 28 = 6 hours overloaded.',
          after: 'Six hours a week is more than half a day. Something will slip unless a task moves or goes.',
        },
      },
      {
        solve: {
          title: 'Rebalancing a team',
          prompt: 'Ravi has 28 usable hours and tasks that need 22. Sam has 28 usable hours and tasks that need 31. If you move 5 hours of tasks from Sam to Ravi, how many hours of free time does Ravi have left?',
          answer: 1,
          unit: 'hour',
          hints: [
            'Ravi’s tasks after the move: 22 + 5.',
            '27 hours of tasks against 28 usable leaves 1.',
          ],
          solution: 'Ravi: 22 + 5 = 27 task hours; 28 − 27 = 1 hour free. Sam: 31 − 5 = 26 task hours; 28 − 26 = 2 hours free. Both now fit.',
          after: 'Moving work is better than asking Sam to work late. But keep a little slack for surprises.',
        },
      },
      {
        check: {
          ask: 'A person’s tasks need 28 hours and they have 28 usable hours. What is the main risk?',
          replies: ['None, it fits exactly', 'No slack: any surprise makes them late', 'They have too little work', 'They should be promoted'],
          right: 1,
          why: 'A plan at 100% of capacity has no room for a sick day or a rush request. Aim for a bit under, such as 80 to 90%.',
        },
      },
      {
        note: {
          prompt: 'List the main tasks you own right now. For each, who is accountable? Are you overloaded?',
          example: 'Essay: me (A, R). Group project: Leila (A), me (R). Part-time shift schedule: manager (A).',
        },
      },
      { say: 'When someone is over, you have three moves: shift a task, drop a task, or move a date. Asking them to work late is not one of them.' },
      { pause: PAUSE },
      { say: 'Today in one line: one accountable owner per task, few people consulted, and a workload that fits the hours someone truly has.' },
    ],
    recap: [
      'RACI means responsible, accountable, consulted, informed. Each task has exactly one A.',
      'Too many C’s slow decisions. Keep the consulted list short and move the rest to informed.',
      'Capacity is usable hours, not total hours. Subtract meetings and admin before assigning work.',
      'Leave slack. A plan at exactly 100% of someone’s capacity breaks at the first surprise.',
    ],
    words: [
      { term: 'RACI', means: 'a chart of who is responsible, accountable, consulted and informed for each task' },
      { term: 'accountable', means: 'the one person who answers for the result and signs it off' },
      { term: 'capacity', means: 'the hours a person can really give to tasks in a week' },
      { term: 'bottleneck', means: 'the person or step that limits how fast the whole job goes' },
      { term: 'slack', means: 'spare time kept in a plan for surprises' },
    ],
    homework: {
      deed: 'Make a RACI chart and a workload check for a real group task',
      how: '1. Choose a real project with at least three tasks: a class group project, a club event, a family chore plan.\n2. Make a table in a spreadsheet or on paper: tasks down the side, people across the top.\n3. Mark A, R, C, I in each row, with exactly one A in every row.\n4. For each person, estimate usable hours this week and hours their tasks need.\n5. If anyone is over, move or cut something and write what you changed.\n6. Save the chart.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mgt201-9',
    title: 'On the job: running the weekly team meeting',
    minutes: 13,
    goals: [
      'Build an agenda with a purpose and time for each item',
      'Write follow-up notes with an owner and a date on every action',
      'Work out what a meeting really costs',
    ],
    steps: [
      {
        say: 'Now we leave the classroom case and go to work. Rashid runs a weekly team meeting. Most of you will run one soon, so let’s do it the way pros do.',
        board: {
          title: 'MGT 201 · Lesson 9: The weekly meeting',
          lines: [
            'Case: a 30-minute weekly team meeting',
            'Tools: shared calendar, agenda doc, chat or email',
            'Output: decisions and actions, sent the same day',
            'Question: is a meeting even needed?',
          ],
        },
      },
      { say: 'The first question is whether to meet at all. If the goal is only to share information, a short written update is often faster and cheaper.' },
      { say: 'Meet when you need a decision, a discussion where people build on each other, or a sensitive topic. Those are things email handles badly.' },
      {
        say: 'A meeting runs on its agenda, and the agenda goes out ahead of time. Each item names a purpose, a time box and a person who leads it.',
        board: {
          title: 'A good agenda',
          lines: [
            '10:00 Open: goal for today (2 min, Rashid)',
            '10:02 Orders behind schedule: decide a fix (10 min, Ana)',
            '10:12 Holiday coverage: decide who works (8 min, Ben)',
            '10:20 Round table: blockers only (7 min)',
            '10:27 Read back actions (3 min, Rashid)',
          ],
        },
      },
      { say: 'Notice the verbs: decide, decide, blockers. An agenda item that says only “update” invites a lecture. Say what the meeting should produce.' },
      {
        check: {
          ask: 'Which agenda item is best written?',
          replies: ['Budget', 'Talk about the budget', 'Decide which two costs to cut to save $2,000 (10 min, Priya)', 'Budget thoughts'],
          right: 2,
          why: 'It names the outcome, the amount, the time box and the lead. The others tell people nothing about what to prepare or when to stop.',
        },
      },
      {
        say: 'During the meeting, the leader does three jobs: watch the clock, keep to the agenda, and make sure quieter people get a turn.',
        board: {
          title: 'The leader’s three jobs',
          lines: [
            'Watch the clock, and say when time is up',
            'Park off-topic points on a “later” list',
            'Ask the quiet people before the loud ones repeat',
          ],
        },
      },
      { say: 'When a side topic grows, say “Let’s park that and set a time.” Then write it down. People accept being stopped if their point is kept.' },
      { say: 'One person takes notes, ideally not the leader. Rashid rotates the job each week, so one person does not get stuck with it every time.' },
      {
        say: 'The notes matter more than the meeting. Good notes are short and list only what was decided and who will do what by when.',
        board: {
          title: 'Meeting notes that work',
          lines: [
            'Decisions: what we agreed, in one line each',
            'Actions: who, what, by when',
            'Open questions: who will find the answer',
            'Sent the same day, to everyone and others affected',
          ],
        },
      },
      {
        lab: {
          title: 'Fix the meeting',
          at: 1,
          intro: 'Come to the boardroom table. Rashid tapes up last week’s agenda and notes. They are not good. Let’s fix them together.',
          steps: [
            {
              do: 'Read the agenda',
              ask: 'It says “10:00–11:30 Team stuff.” What is the first fix?',
              replies: ['Break it into items with a purpose and time box each', 'Make it longer', 'Cancel the meeting forever'],
              right: 0,
              why: 'One big block has no end and no focus. Items with an outcome and a time box let people prepare and stop.',
            },
            {
              do: 'Read the notes',
              ask: 'The notes say “Ben to look at holiday cover.” What is missing?',
              replies: ['A due date', 'A longer description of Ben', 'A joke'],
              right: 0,
              why: 'An action needs an owner, a task and a date. “Look at” also invites a weak result, so say what Ben will produce.',
            },
            {
              do: 'Check who has what',
              ask: 'Two actions both say “Ana or Cy to do this.” What should Rashid do?',
              replies: ['Name one owner for each', 'Leave it, they will work it out', 'Give both to Rashid'],
              right: 0,
              why: 'Two possible owners is the same as no owner. Pick one person for each action, and let others help.',
            },
            {
              do: 'Choose the length',
              see: 'The meeting ran 45 minutes. Half the room was silent. Rashid cuts it to 30, drops the round table, and asks people to put blockers in the chat first. The team is back at work sooner.',
            },
          ],
          record: 'Think of a recent meeting of yours. Write one thing you would change.',
          after: 'Short agenda, one owner per action, notes the same day. That is the whole craft.',
        },
      },
      { say: 'Online meetings follow the same rules. Send the link with the agenda, start on time, and do not wait for latecomers more than a minute or two.' },
      { say: 'People also ask what a meeting costs. It is not free: it is the hourly wage of everyone in the room, for every minute, plus what they were not doing.' },
      {
        solve: {
          title: 'What does the meeting cost?',
          prompt: 'Eight people meet for 1.5 hours every week. Their wages average $30 an hour. What does one meeting cost in wages alone, in dollars?',
          answer: 360,
          unit: 'dollars',
          hints: [
            'People × hours × wage per hour.',
            '8 × 1.5 = 12 person-hours. Now times $30.',
          ],
          solution: '8 people × 1.5 hours = 12 person-hours. 12 × $30 = $360 per meeting. Over 50 weeks that is $18,000 a year.',
          after: 'Cut it to 30 minutes and it is $120. Time is the manager’s main spending.',
        },
      },
      {
        check: {
          ask: 'The meeting ends and nobody says who sends the notes. What usually happens?',
          replies: ['They are sent faster', 'Everyone assumes someone else will, and they never go out', 'The actions get done anyway', 'Nothing changes'],
          right: 1,
          why: 'The same “someone else” problem as with tasks. Name the note-taker and the sender before the meeting ends.',
        },
      },
      {
        code: {
          title: 'Write the follow-up email',
          kind: 'write',
          prompt: 'The team decided to move the launch from May 5 to May 12. Ana will update the customer list by May 7. Ben will email the vendor by May 6. Write the follow-up email to the team.',
          starter: 'Hi all, thanks for the meeting. We talked about the launch and some things need doing.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'States the decision (May 12)', uses: 'May 12' },
            { name: 'Gives Ana’s action and date', uses: 'Ana[^.]*May 7' },
            { name: 'Gives Ben’s action and date', uses: 'Ben[^.]*May 6' },
            { name: 'Has a clear subject-style first line or greeting', uses: '^(Subject|Hi|Hello|Team|Decisions)', flags: 'i' },
            { name: 'Avoids vague “look into”', lacks: '\\blook(ing)? (in|at|into)\\b', flags: 'i' },
          ],
          hints: [
            'Say the decision first, with its date. Then list each action in a line: who, what, by when.',
            'Example: “Ana will update the customer list by May 7.” Do the same for Ben, then ask people to reply with problems.',
          ],
          solution: 'Hi team, thanks for today. Decision: the launch moves from May 5 to May 12. Actions: Ana will update the customer list by May 7. Ben will email the vendor about the new date by May 6. If a date does not work for you, reply today and we will adjust. Rashid',
          review: 'Look for the decision, each action with owner and date, brevity, and a clear request for replies.',
          after: 'That email is what an employer wants: short, clear, and easy to act on.',
        },
      },
      {
        note: {
          prompt: 'Think of a meeting you have attended. What was its purpose, and was a decision made?',
          example: 'Study group: purpose was to split chapters. Decision: Mia takes ch. 4 by Friday.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: meet only when needed, run to an agenda, and send decisions and owned actions the same day.' },
    ],
    recap: [
      'Meet when you need a decision, a discussion or a sensitive talk. Use a written update for plain information.',
      'An agenda names each item’s outcome, time box and lead, and goes out before the meeting.',
      'Notes list decisions and actions with a single owner and a date, sent the same day.',
      'A meeting costs everyone’s wages for every minute. Time spent is the manager’s budget.',
    ],
    words: [
      { term: 'agenda', means: 'the plan for a meeting: items, order, time and who leads each' },
      { term: 'time box', means: 'a fixed amount of time set for an item, after which you move on' },
      { term: 'action item', means: 'a task from a meeting, with an owner and a due date' },
      { term: 'minutes', means: 'the written record of what a meeting decided and assigned' },
      { term: 'blocker', means: 'something that stops a person from making progress on a task' },
    ],
    homework: {
      deed: 'Run a 20-minute meeting with an agenda and send the follow-up',
      how: '1. Pick a real group: a study group, a club, a family plan, a work team.\n2. Write an agenda: three items, each with an outcome, a time box and who leads it. Send it a day ahead.\n3. Run it and keep to time. Ask someone to take notes.\n4. Send a follow-up the same day with decisions and actions, each with one owner and a date.\n5. Keep the agenda and the follow-up message as proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mgt201-10',
    title: 'On the job: hiring and onboarding a teammate',
    minutes: 13,
    goals: [
      'Write a job description that says what the person will do',
      'Use a scorecard and the same questions for every candidate',
      'Plan a new hire’s first 30 days',
    ],
    steps: [
      {
        say: 'Rashid’s team has an opening. Hiring is one of the biggest decisions a manager makes, and one of the easiest to get wrong. Let’s follow his process.',
        board: {
          title: 'MGT 201 · Lesson 10: Hiring and onboarding',
          lines: [
            'Case: Rashid hires a project coordinator',
            'Documents: job description, scorecard, offer',
            'Tools: job board, tracking system, calendar',
            'Always involve HR on rules and the offer',
          ],
        },
      },
      { say: 'He starts with the job, not the person. What will this person do in the first year? He writes five outcomes, not a list of buzzwords.' },
      {
        say: 'A job description should say what the work is, what skills are truly required, and what is only nice to have. Long wish lists scare off good people.',
        board: {
          title: 'Job description basics',
          lines: [
            'Title and a two-line summary of the work',
            '4–6 main duties, in plain verbs',
            'Must-have skills, a few',
            'Nice-to-have skills, clearly labeled',
            'Pay range, where the law or your policy asks for it',
          ],
        },
      },
      { say: 'HR tells him which rules apply. Some places require pay ranges in postings. Many bar asking about past pay. Check your own state, and ask HR, always.' },
      { say: 'Then comes the scorecard. Before reading any résumé, Rashid lists what the job needs and how much each matters. It is lesson two’s weighted matrix.' },
      {
        check: {
          ask: 'Why write the scorecard before looking at any candidates?',
          replies: ['It saves paper', 'It stops you from fitting the criteria to the person you already like', 'It is a legal requirement everywhere', 'It makes interviews longer'],
          right: 1,
          why: 'If you pick criteria after meeting someone you like, you will find reasons they fit. Criteria first keeps the comparison fair.',
        },
      },
      {
        say: 'Interviews often go wrong because a chat rewards the likable. A structured interview asks everyone the same questions and scores them.',
        board: {
          title: 'Structured interview',
          lines: [
            'Same questions, same order, every candidate',
            'Ask for real past examples: “Tell me about a time…”',
            'Score each answer on a rubric, right after',
            'Two interviewers compare scores separately',
          ],
        },
      },
      { say: 'Structured interviews predict job performance better than casual chats do. That finding has held up in hiring research over many years.' },
      { say: 'Keep the scoring honest: write down what the person said, not how you felt. Score each answer before you move to the next candidate.' },
      {
        say: 'Some topics are off limits. In the U.S., hiring may not rest on race, religion, sex, national origin, age, disability or other protected traits.',
        board: {
          title: 'Stay on the job',
          lines: [
            'Ask about skills, experience, availability',
            'Avoid: age, family plans, religion, health, origin',
            'If unsure, skip it and ask HR first',
            'Same questions for everyone',
          ],
        },
      },
      {
        lab: {
          title: 'Which question can you ask?',
          at: 1,
          intro: 'Come to the boardroom table. Rashid’s draft interview questions need a check before the first candidate comes in. Help him sort them.',
          steps: [
            {
              do: 'Read question one',
              ask: '“Tell me about a time you had to juggle three deadlines. What did you do?” Is it fine to ask?',
              replies: ['Yes: it is about job skills and a real past example', 'No: it is too personal', 'No: all interviews must be casual'],
              right: 0,
              why: 'It asks about work behavior and gives a concrete example. That is the model of a good structured question.',
            },
            {
              do: 'Read question two',
              ask: '“Are you planning to have children soon?” What should Rashid do?',
              replies: ['Cut it, and never ask it', 'Keep it but ask quietly', 'Ask only women'],
              right: 0,
              why: 'Family plans are not job requirements, and decisions based on them can be illegal discrimination. Remove it.',
            },
            {
              do: 'Read question three',
              ask: '“This role works some weekends. Can you work that schedule?” Fine?',
              replies: ['Yes, if it is a true requirement asked of every candidate', 'No: never ask about schedules', 'Only if they seem old'],
              right: 0,
              why: 'Availability that the job truly needs is a fair question when you ask it of everyone.',
            },
            {
              do: 'Score the answers',
              see: 'Two candidates answer question one. Rashid and Ana score each from 1 to 5, separately, before they compare. They differ by two points on one answer, so they talk it through. The discussion is about evidence, not feeling.',
            },
          ],
          record: 'Write three structured interview questions for a job you know well.',
          after: 'Same questions, a rubric and two scorers. That is how you get closer to the best person, not the best talker.',
        },
      },
      {
        solve: {
          title: 'Weigh the candidates',
          prompt: 'Weights: skills 50%, communication 30%, teamwork 20%. Candidate Lee scores 4, 5 and 3 (out of 5) on these. What is Lee’s weighted score?',
          answer: 4.1,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its weight: 4 × 0.50, 5 × 0.30, 3 × 0.20.',
            '2.0 + 1.5 + 0.6 = ?',
          ],
          solution: '4 × 0.50 = 2.0. 5 × 0.30 = 1.5. 3 × 0.20 = 0.6. Total = 4.1 out of 5.',
          after: 'The score is a thinking aid. If it surprises you, find out why before you decide.',
        },
      },
      { say: 'Once someone is hired, onboarding begins on day one. People decide quickly whether they made the right choice. A clear first month makes them stay.' },
      {
        say: 'A strong first month answers four questions: where do I sit, who do I ask, what do I do first, and how will I know I am doing well?',
        board: {
          title: 'The first 30 days',
          lines: [
            'Before day one: access, equipment, a buddy named',
            'Week 1: meet the team, learn the tools, one small task',
            'Weeks 2–3: real work, check-in every few days',
            'Day 30: talk about goals and how it is going',
          ],
        },
      },
      {
        check: {
          ask: 'A new hire arrives and nobody has set up her computer or told her what to do. What is the most likely result?',
          replies: ['She feels welcomed', 'She guesses, feels unwanted and may leave early', 'She works faster', 'She teaches herself everything quickly'],
          right: 1,
          why: 'The first days set the tone. Having access, a buddy and a first task ready tells her she was expected.',
        },
      },
      {
        note: {
          prompt: 'Imagine your first month at a job. What would make you feel ready on day one, and what would help by day thirty?',
          example: 'Day 1: a login that works and a named buddy. Day 30: a talk about how I am doing.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: write criteria first, interview in a structured way, stay on the job, and plan the new hire’s first thirty days.' },
    ],
    recap: [
      'Start with the job: five real outcomes, must-have and nice-to-have skills, written before you search.',
      'Write the scorecard before you meet candidates, so criteria do not bend to a favorite.',
      'Structured interviews use the same questions and scores for everyone, and stay on the job.',
      'Onboarding starts before day one. Give a buddy, access and a small first task, then check in at thirty days.',
    ],
    words: [
      { term: 'job description', means: 'a written summary of the work, duties and skills a role needs' },
      { term: 'scorecard', means: 'a list of weighted criteria used to rate candidates the same way' },
      { term: 'structured interview', means: 'an interview with the same questions and scoring for every candidate' },
      { term: 'onboarding', means: 'the process of helping a new hire learn the job and fit into the team' },
      { term: 'protected trait', means: 'a personal characteristic, such as age or religion, that law bars using in hiring decisions' },
    ],
    homework: {
      deed: 'Write a scorecard and five interview questions for a job you know',
      how: '1. Pick a job you know well: your own, a friend’s, a club role.\n2. Write four to six outcomes the person must achieve in their first year.\n3. Make a scorecard with four criteria and weights that add to 100%.\n4. Write five “Tell me about a time…” questions that stay on the job.\n5. Draft a 30-day plan: buddy, first task, a check-in date.\n6. Save it as one page. This is practice only: do not interview real people for jobs.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mgt201-11',
    title: 'On the job: a budget and a variance report',
    minutes: 13,
    goals: [
      'Read a budget-versus-actual table',
      'Calculate a variance and say whether it is favorable',
      'Write a short note to your boss about a budget problem',
    ],
    steps: [
      {
        say: 'Every manager gets a budget, and every manager is asked why the numbers moved. Today, Rashid has to explain a line in a spreadsheet to his boss.',
        board: {
          title: 'MGT 201 · Lesson 11: Budget and variance',
          lines: [
            'Case: a quarterly team budget in a spreadsheet',
            'Tools: Excel or Google Sheets, one tab per month',
            'Variance = actual − budget',
            'Output: a short note that explains and proposes',
          ],
        },
      },
      { say: 'A budget is a plan in dollars. It says what you expect to spend, and sometimes earn, over a period. A spreadsheet holds it, one line per cost.' },
      {
        say: 'Next to each budget line, you record what actually happened. The difference is called the variance. Both numbers and the gap go on one row.',
        board: {
          title: 'Budget versus actual',
          lines: [
            'Line         Budget   Actual   Variance',
            'Supplies     $2,000   $2,300     +$300',
            'Travel       $1,500   $1,100     −$400',
            'Software     $3,000   $3,000        $0',
            'Variance = Actual − Budget',
          ],
        },
      },
      { say: 'Is a variance good or bad? It depends on the line. Spending over budget is unfavorable. Earning more than budgeted is favorable.' },
      {
        check: {
          ask: 'Supplies were budgeted at $2,000 and the actual was $2,300. How should you describe the variance?',
          replies: ['$300 favorable', '$300 unfavorable, because spending exceeded the plan', '$2,300 unfavorable', 'No variance'],
          right: 1,
          why: 'Actual minus budget is +$300 on a cost line. Spending more than planned is unfavorable. A revenue line works the other way.',
        },
      },
      { say: 'Rashid builds the sheet himself in Excel or Google Sheets. One tab holds the plan, one holds the receipts, and a formula fills the variance column.' },
      { say: 'Raw dollars can mislead. A $300 miss on a $2,000 line is serious. A $300 miss on a $200,000 line is nothing. Say the variance as a percentage as well.' },
      {
        solve: {
          title: 'Variance in percent',
          prompt: 'Supplies were budgeted at $2,000 and the actual was $2,300. What is the variance as a percent of the budget?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Variance in dollars = 2,300 − 2,000.',
            '$300 ÷ $2,000 = 0.15.',
          ],
          solution: 'Variance = $2,300 − $2,000 = $300. $300 ÷ $2,000 = 0.15, which is 15% over budget.',
          after: 'Fifteen percent on one line gets noticed. Many teams set a rule, such as “explain anything over 10%.”',
        },
      },
      { say: 'Looking back is only half the job. A budget is useful because it lets you change course while there is still time to do it.' },
      { say: 'Now the more useful question: where will we end up? The run rate takes spending so far and projects it across the year.' },
      {
        solve: {
          title: 'Project the year',
          prompt: 'The annual budget is $48,000. After 4 months the team has spent $18,000. At that monthly pace, what will the full-year spending be, in dollars?',
          answer: 54000,
          unit: 'dollars',
          hints: [
            'Monthly pace = $18,000 ÷ 4 months.',
            '$4,500 a month × 12 months = ?',
          ],
          solution: '$18,000 ÷ 4 = $4,500 a month. $4,500 × 12 = $54,000. That is $6,000 over the $48,000 budget.',
          after: 'Catching that in April is cheap. Catching it in December is a crisis.',
        },
      },
      {
        check: {
          ask: 'A manager sees travel is $400 under budget, so she cancels a customer visit to “save money.” What is the risk?',
          replies: ['None, under budget is always good', 'Saving money may cost the sale the trip was meant to win', 'The budget will grow', 'The boss will not notice'],
          right: 1,
          why: 'A favorable variance is not automatically good. Ask why spending is low, and what the spending was for.',
        },
      },
      {
        say: 'Before you send any report, run three quick checks. They catch most spreadsheet mistakes.',
        board: {
          title: 'Check your sheet',
          lines: [
            'Do the rows add up to the total?',
            'Is every number in the right month?',
            'Does the sign (+ or −) match the meaning?',
          ],
        },
      },
      { say: 'Be honest with the numbers. Never move costs into a different month or line to make a report look better. That can be fraud, and it ends careers.' },
      {
        say: 'Rashid’s boss does not want a lecture on spreadsheets. She wants four things in a few lines: what happened, why, what it means, and what you propose.',
        board: {
          title: 'The variance note',
          lines: [
            'What: the number and the percent',
            'Why: the cause, in one sentence',
            'So what: where it will end up if nothing changes',
            'Proposal: your fix and a date to check',
          ],
        },
      },
      {
        lab: {
          title: 'Read the budget sheet',
          at: 0,
          intro: 'Come to the demonstration table. Rashid has the team’s sheet open. Let’s read it as his boss would.',
          steps: [
            {
              do: 'Open the Travel row',
              ask: 'Travel is budgeted at $1,500 with actual $1,100. Is the variance favorable?',
              replies: ['Yes, $400 under budget', 'No, because less spending is always bad', 'Yes, because the number is smaller'],
              right: 0,
              why: 'Spending $400 less than planned on a cost line is favorable. Still ask why: a trip may have been skipped that mattered.',
            },
            {
              do: 'Look for a pattern',
              see: 'Supplies are over for the third month running: +$280, +$310, +$300. “One month is noise,” Rashid says. “Three in a row is a trend. Something in how we order has changed.”',
            },
            {
              do: 'Find the cause',
              ask: 'Rashid learns that the supplier raised its prices by 15% in January. What should the note say?',
              replies: ['The supplier raised prices 15%, so the budget line is too low', 'Someone is stealing supplies', 'The team ordered too much for fun'],
              right: 0,
              why: 'State the cause that the evidence shows. Do not guess at blame. A price rise means the budget should change or the use should.',
            },
            {
              do: 'Propose a fix',
              ask: 'Which proposal is strongest?',
              replies: ['“We will try to be careful.”', '“Switch suppliers to save about $200 a month. I will report back by March 15.”', '“Someone should look into it.”'],
              right: 1,
              why: 'A specific action, an amount and a date. Wishes and “someone should” leave the boss with nothing to approve.',
            },
          ],
          record: 'Write the line in a budget of yours where actual and plan differ most.',
          after: 'Numbers, cause, projection, proposal. That is a note a boss will read twice.',
        },
      },
      {
        code: {
          title: 'Write the variance note',
          kind: 'write',
          prompt: 'Supplies are $2,300 against a $2,000 budget, 15% over, for the third month. The supplier raised prices in January. Write a short note to your boss with a proposal.',
          starter: 'Hi, supplies are a bit high. Not sure why. Let me know what you think.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'States the amount or percent (15%)', uses: '15\\s?%|\\$300' },
            { name: 'Gives the cause (supplier or price)', uses: '\\b(supplier|price|prices)\\b', flags: 'i' },
            { name: 'Makes a proposal (propose, will, recommend)', uses: '\\b(propose|recommend|will|suggest)\\b', flags: 'i' },
            { name: 'Gives a date to check back', uses: '\\b(by|on)\\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Monday|Tuesday|Wednesday|Thursday|Friday|the \\d)', flags: 'i' },
            { name: 'No vague “a bit” or “not sure”', lacks: '\\b(a bit|not sure|maybe)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the number: “Supplies are $300, or 15%, over budget for the third month.”',
            'Then the cause, your fix and a date: “I propose switching suppliers. I will report back by March 15.”',
          ],
          solution: 'Supplies are $300, or 15%, over budget this month, the third month in a row. The cause is a 15% price rise from our supplier in January. If nothing changes, we will be about $3,600 over this year. I propose switching to a second supplier, which should save about $200 a month. I will report back by March 15.',
          review: 'Check for the number, cause, projection, a specific proposal and a date. No hedging.',
          after: 'Clear and short. That is what managers are paid to send.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a variance, and why check why it happened before acting?',
          example: 'Variance is actual minus plan. It could come from timing, price or a mistake, so the fix depends on the cause.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: compare actual to budget, state the variance in dollars and percent, project the year, and propose a fix.' },
    ],
    recap: [
      'Variance is actual minus budget. Over budget on a cost is unfavorable. Over on revenue is favorable.',
      'Say a variance in percent as well as dollars, so its size is clear.',
      'The run rate projects the year from spending so far. It catches problems early.',
      'A variance note gives the number, cause, projection and a specific proposal with a date.',
    ],
    words: [
      { term: 'budget', means: 'a plan for spending and earning, in dollars, over a period' },
      { term: 'variance', means: 'the difference between actual and budget, found as actual minus budget' },
      { term: 'favorable variance', means: 'a result better for the bottom line than planned' },
      { term: 'run rate', means: 'a projection of a full period using the pace so far' },
      { term: 'line item', means: 'one row of a budget, such as supplies or travel' },
    ],
    homework: {
      deed: 'Build a one-month budget versus actual sheet and write a note',
      how: '1. In Excel or Google Sheets, list five of your own monthly expense lines, such as food, transport and subscriptions.\n2. Put a budget in one column and your real spending in another. Use your bank or receipts for the real figures.\n3. Add a variance column (actual minus budget) and a percent column.\n4. Find the biggest overspend, say why in one sentence, and write a two-line fix with a date.\n5. Save the sheet and your note. Keep your real balances private if you share it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mgt201-12',
    title: 'On the job: performance, fairness and ethics',
    minutes: 13,
    goals: [
      'Handle a performance problem early, with facts and a written record',
      'Know when to bring in HR',
      'Spot the ethical lines a manager must not cross',
    ],
    steps: [
      {
        say: 'This is the hardest part of managing: a person whose work is not good enough. Handled well, most cases end in a fix. Handled badly, in a lawsuit.',
        board: {
          title: 'MGT 201 · Lesson 12: Performance and ethics',
          lines: [
            'Case: a teammate who is often late',
            'Tools: notes, a shared file, an HR contact',
            'Rules: facts, fairness, privacy, no retaliation',
            'Check your own state and workplace policy',
          ],
        },
      },
      { say: 'Say Jo has been late on Mondays for a month. Rashid has noticed, but he has not said a word. That silence is the first mistake.' },
      {
        say: 'Speak early. A small problem named in week one is a short chat. Named in month six, it is a complaint, and the person asks why nobody said so.',
        board: {
          title: 'The performance steps',
          lines: [
            '1. Notice, and write down dates and facts',
            '2. Talk early and privately: facts, effect, question',
            '3. Agree what “good” looks like, with a date',
            '4. Follow up, and record the follow-up',
            '5. If it continues, bring in HR before any penalty',
          ],
        },
      },
      { say: 'Write facts, not judgments. “Late March 4, 11 and 18, by 20 to 30 minutes” is a fact. “Jo is lazy” is a guess that can hurt you later.' },
      {
        check: {
          ask: 'Which note is best for a manager’s record?',
          replies: ['Jo is lazy and doesn’t care', 'Jo arrived 25 minutes late on Mar 4, 11 and 18; we spoke on Mar 18', 'Jo is always late', 'Jo’s attitude is poor'],
          right: 1,
          why: 'It has dates, numbers and what was done. The others are opinions. If the case is reviewed later, facts help everyone, including Jo.',
        },
      },
      { say: 'In the talk, ask before you assume. Jo’s bus may have changed, or she may be caring for a parent. You might adjust, or point her to company help.' },
      {
        say: 'Here is a way to hold the talk. Keep to the same four parts each time, so you do not wander into blame.',
        board: {
          title: 'Four parts of the talk',
          lines: [
            'Purpose: “I want to talk about Monday starts”',
            'Facts: dates, times, how often',
            'Their view: ask, then listen',
            'Plan: what changes, who, by when',
          ],
        },
      },
      { say: 'Be consistent. Excuse one person for months and punish another in a week, and you will be accused of favoritism. That charge often sticks.' },
      {
        say: 'There are lines a manager must not cross, whatever the pressure. Some are law. Others are simply what makes people trust you.',
        board: {
          title: 'Lines you do not cross',
          lines: [
            'Never retaliate against someone who raises a concern',
            'Keep personal information private',
            'Treat similar cases the same way',
            'Do not ask anyone to break a rule or a law',
            'Do not take credit for your team’s work',
          ],
        },
      },
      {
        lab: {
          title: 'The Monday problem',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has notes on Jo and a decision to make. Walk through it with him.',
          steps: [
            {
              do: 'Read the first note',
              ask: 'Rashid waited three months to speak. What is the effect?',
              replies: ['Jo may feel surprised and the record looks weak', 'Nothing, it saves time', 'Jo will improve by herself'],
              right: 0,
              why: 'Late feedback surprises people and weakens any later action, since the record shows no earlier talk.',
            },
            {
              do: 'Hold the talk',
              see: 'Rashid says, “You’ve been 20 to 30 minutes late on three Mondays. What’s going on?” Jo says her bus changed. They plan a later Monday start, pending HR and coverage.',
            },
            {
              do: 'Check the policy',
              ask: 'Rashid is not sure whether he can change Jo’s hours. What should he do before agreeing?',
              replies: ['Check with HR and company policy', 'Promise it and hope', 'Ask the team to vote'],
              right: 0,
              why: 'Schedule rules can involve pay law and policy. Checking first avoids promising what you cannot give.',
            },
            {
              do: 'Another employee complains',
              ask: 'Another employee tells Rashid, privately, that Jo’s schedule feels unfair. What does Rashid do?',
              replies: ['Share Jo’s private reasons to calm things', 'Say it is handled, keep Jo’s details private, and explain the coverage fairly', 'Punish the employee for complaining'],
              right: 1,
              why: 'Jo’s reasons are private. Explaining the arrangement without her details respects her, and punishing someone for raising a concern is a line a manager does not cross.',
            },
          ],
          record: 'Write the one habit you would find hardest as a manager here: speaking early, writing facts, or keeping things private.',
          after: 'Early, factual, private and fair. If you hold those four, you are ahead of many managers.',
        },
      },
      { say: 'Praise matters here too. If Jo fixes the problem, tell her. People who improve and hear nothing soon decide improving was not noticed.' },
      { say: 'When do you call HR? Early. Before any warning, pay change or firing, and at once for harassment, safety, discrimination or a complaint.' },
      { say: 'In the U.S., rules differ by state and employer. Many jobs are “at will,” but laws still protect people. HR knows the details.' },
      {
        check: {
          ask: 'An employee tells you a coworker is harassing her. What is the right first move?',
          replies: ['Tell her to ignore it', 'Listen, keep it private as far as you can, and report it to HR right away', 'Confront the coworker yourself in a meeting', 'Wait to see if it happens again'],
          right: 1,
          why: 'Managers usually must report such concerns. Waiting or handling it alone can put the employee and the company at risk.',
        },
      },
      {
        code: {
          title: 'Write a factual note',
          kind: 'write',
          prompt: 'Write a short note for your own file about a talk with Jo: she was 25 minutes late on March 4, 11 and 18. You spoke on March 18 and agreed to a start-time check on March 25. Use facts only.',
          starter: 'Jo is lazy and always late. I told her to try harder and she has a bad attitude.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Gives the three dates', uses: 'March 4[^.]*11[^.]*18|Mar\\.? 4[^.]*11[^.]*18' },
            { name: 'Gives the length (25 minutes)', uses: '25 minutes' },
            { name: 'Records the talk and follow-up date (March 25)', uses: 'March 25|Mar\\.? 25' },
            { name: 'Has no labels or “always”', lacks: '\\b(lazy|always|attitude|careless|never)\\b', flags: 'i' },
          ],
          hints: [
            'Write what happened: dates, minutes late, and that you spoke on the 18th.',
            'End with what you agreed and the date of the next check, March 25. Leave out opinions.',
          ],
          solution: 'Jo arrived 25 minutes late on March 4, 11 and 18. On March 18, we spoke privately. I described the dates, and Jo said her bus schedule had changed. We agreed to review her start times on March 25. I will check with HR about adjusting her Monday hours.',
          review: 'Look for dates, amounts, the conversation, a follow-up date. No labels or opinions.',
          after: 'Factual notes protect everyone. Keep them short, dated and honest.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a dated, factual note better than “Jo has a bad attitude”?',
          look: ['fact', 'date', 'opinion', 'fair'],
          model: 'Dates and amounts can be checked and discussed. An opinion about attitude cannot be proven, starts a fight, and can look unfair if the case is reviewed.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: speak early, write facts, stay consistent and private, and bring in HR before you take any step that costs someone.' },
    ],
    recap: [
      'Speak early and privately about a problem, using dates and facts, never labels.',
      'Agree what good looks like, with a date, and write down the follow-up.',
      'Treat similar cases alike, keep personal details private, and never retaliate.',
      'Bring in HR before any warning or penalty, and at once for harassment, safety or a complaint.',
    ],
    words: [
      { term: 'documentation', means: 'dated, factual written notes about events and conversations at work' },
      { term: 'retaliation', means: 'punishing someone for raising a concern or taking part in a complaint' },
      { term: 'consistency', means: 'treating similar situations in the same way for everyone' },
      { term: 'confidentiality', means: 'keeping personal or sensitive information private' },
      { term: 'HR', means: 'human resources: the team that handles hiring, pay, rules and employee concerns' },
    ],
    homework: {
      deed: 'Write a practice performance conversation plan with a factual note',
      how: '1. Invent a case, or use a past work or group situation with names changed. Do not use real names.\n2. List three facts with dates and amounts.\n3. Write your first sentence for the talk: purpose, facts, effect.\n4. Write two questions you would ask before assuming a cause.\n5. Write a factual note of the talk and a follow-up date.\n6. List what you would ask HR before taking any step. Keep this as practice only; do not use it against a real person.',
      link: 'https://www.eeoc.gov/employers',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mgt201-13',
    title: 'Your project: plan a two-week team project',
    minutes: 13,
    goals: [
      'Choose a real project and say what finished looks like',
      'Write a one-page charter: goal, scope, people, dates and risks',
      'Work backward from a deadline to find the latest start',
    ],
    steps: [
      {
        say: 'Now it is your turn. For the next four lessons you will plan, run, check and finish one real project. Not a case study. Something with real people.',
        board: {
          title: 'MGT 201 · Lesson 13: Plan your project',
          lines: [
            'Your project: a two-week effort with a real group',
            'Ideas: a club event, a food drive, a study plan',
            'Today: choose it and write a one-page charter',
            'Keep it small enough to finish',
          ],
        },
      },
      { say: 'Choose something real and small: a charity bake sale, a study group before finals, a shared-room clean-up. Two weeks, three or more people.' },
      { say: 'No team? Use helpers. A friend, a classmate or a family member who owns a few tasks is enough to practice managing.' },
      {
        say: 'Every real project starts with a charter. It is a single page that says what you are doing, for whom, who does what, and when it is done.',
        board: {
          title: 'The one-page charter',
          lines: [
            'Goal: one SMART sentence',
            'Scope: what is in, and what is out',
            'People: who, and each one’s role',
            'Milestones: three or four dates',
            'Risks: the top three, and a plan for each',
          ],
        },
      },
      { say: 'The goal sentence uses everything from unit two. A baseline if there is one, a number, a date, and a measure you can check on the last day.' },
      { say: 'Scope is the fence around the work. Saying what is out matters as much as what is in. It stops a project quietly growing until it fails.' },
      {
        check: {
          ask: 'A two-week bake sale gets a new idea on day 5: add an online store. What does the charter say to do?',
          replies: ['Add it, more is better', 'Check it against the scope, and decide on purpose whether to change it', 'Ignore everyone', 'Cancel the project'],
          right: 1,
          why: 'Scope protects the project from drift. A change can be right, but it should be a decision with a trade-off, not something that creeps in.',
        },
      },
      {
        say: 'Next, milestones: three or four dates when something specific is done. Plan them backward from the deadline, because the end date is usually fixed.',
        board: {
          title: 'Plan backward',
          lines: [
            'Start from the fixed date: the event is June 20',
            'Ask what must be done the day before',
            'Then what must be done before that',
            'The latest start is the date you cannot miss',
          ],
        },
      },
      {
        solve: {
          title: 'Find the latest start',
          prompt: 'Your event is June 20. Flyers must be out by June 13. Design takes 2 days, approval 1 day and printing 3 days, one after another. What is the latest day of June to start the design?',
          answer: 7,
          unit: 'June',
          hints: [
            'Add the chain: 2 + 1 + 3 days.',
            '6 days of work must end by June 13. Count back 6 days from the 13th.',
          ],
          solution: '2 + 1 + 3 = 6 days of work in a row. It must be finished by June 13. June 13 − 6 days = June 7. So design must start by June 7, and one slip anywhere pushes the finish.',
          after: 'That chain is your critical path. We will see it in detail in project management.',
        },
      },
      { say: 'Why bother with a page? Because most project trouble is visible on day one to anyone who reads a clear plan. Writing it down is how you find it.' },
      {
        say: 'Size matters. Many first projects fail by being too big. Use this test before you commit.',
        board: {
          title: 'Is it small enough?',
          lines: [
            'Can it finish in two weeks?',
            'Can you name three people who will help?',
            'Is it free, or nearly?',
            'Could you explain it in one sentence?',
          ],
        },
      },
      { say: 'If any answer is no, shrink it. A finished small project teaches more than a half-finished large one, and it gives you something to show.' },
      { say: 'Risks come last. Ask the pre-mortem question: it is a month later and this failed. Why? Pick the top three and give each one a response.' },
      {
        lab: {
          title: 'Fix a weak charter',
          at: 2,
          intro: 'Come to the project wall. Delphine has pinned up a draft charter that has problems. Let’s improve it.',
          steps: [
            {
              do: 'Read the goal line',
              ask: 'The goal says “Run a great bake sale.” What is the best rewrite?',
              replies: ['Raise $500 for the food bank at a Saturday bake sale on June 20', 'Bake a lot', 'Make people happy'],
              right: 0,
              why: 'It names a number, a cause, an event and a date. On June 20 you can say whether you did it.',
            },
            {
              do: 'Read the scope',
              ask: 'The scope says “Everything related to the sale.” What is wrong?',
              replies: ['It has no fence: say what is in and what is out', 'It is too short', 'It is too specific'],
              right: 0,
              why: 'Without a fence, anything can be added. List what is included, and what is not, such as online sales.',
            },
            {
              do: 'Read the people',
              ask: 'The people section lists six names and no roles. What is missing?',
              replies: ['One accountable owner for each main task', 'A longer list of names', 'A group photo'],
              right: 0,
              why: 'Names are not roles. Each main task needs one named owner, as in the RACI chart.',
            },
            {
              do: 'Read the risks',
              see: 'The risks box says only “Bad weather.” Delphine adds two more with responses: “Not enough volunteers: ask for sign-ups a week ahead” and “Cash box shortage: keep $40 in coins.” Three risks, three plans.',
            },
          ],
          record: 'Write your project idea in one line, and list who might help.',
          after: 'A charter is not paperwork. It is the cheapest way to find problems.',
        },
      },
      {
        code: {
          title: 'Write your goal and scope',
          kind: 'write',
          prompt: 'Write a project goal and scope for a real project of yours or the bake sale. Include a number, a date, what is in scope, and what is out of scope.',
          starter: 'Goal: do a good event. Scope: everything.',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Has a goal line', uses: 'goal', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Has a date or month', uses: '\\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.?\\s*\\d|\\bby\\b', flags: 'i' },
            { name: 'Says what is in scope', uses: 'in scope|included|includes', flags: 'i' },
            { name: 'Says what is out of scope', uses: 'out of scope|not included|will not|excluded', flags: 'i' },
          ],
          hints: [
            'Start with “Goal:” and give a number, an event and a date.',
            'Then add “In scope:” with three things, and “Out of scope:” with one or two that you will not do.',
          ],
          solution: 'Goal: Raise $500 for the food bank at a bake sale on June 20, with six volunteers. In scope: baking, a table, signs and a cash box. Out of scope: online sales and any second location. We will check the total on June 21.',
          review: 'Look for a measurable goal with a date, and a clear fence of in and out.',
          after: 'That paragraph is the heart of your charter. Keep it close.',
        },
      },
      {
        check: {
          ask: 'Why work backward from the deadline when planning dates?',
          replies: ['It looks neater', 'The end date is fixed, so it shows the latest each step can start', 'Forward planning is illegal', 'It makes the project longer'],
          right: 1,
          why: 'The deadline is usually the one date you cannot move. Counting back shows how much slack you have.',
        },
      },
      {
        note: {
          prompt: 'Write your project in one sentence, then name the two people most likely to help.',
          example: 'Plan a Saturday bake sale on June 20 that raises $500 for the food bank, with Maya and Jo as helpers.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: pick a small real project, write a one-page charter, and plan backward from the date that cannot move.' },
    ],
    recap: [
      'Choose a small, real, two-week project with other people. Finished has to be something you can check.',
      'A charter is one page: goal, scope with its fence, people and roles, milestones and top three risks.',
      'Plan backward from the fixed date. The chain of steps shows the latest start.',
      'Changes to scope should be chosen on purpose, with the trade-off said out loud.',
    ],
    words: [
      { term: 'charter', means: 'a one-page summary of a project’s goal, scope, people, dates and risks' },
      { term: 'scope', means: 'the fence around a project: what is included and what is not' },
      { term: 'milestone', means: 'a date when a specific part of the work is finished' },
      { term: 'critical path', means: 'the chain of steps that sets the earliest the project can finish' },
      { term: 'scope creep', means: 'work slowly added to a project without a decision' },
    ],
    homework: {
      deed: 'Choose your project and write its one-page charter',
      how: '1. Pick a real two-week project with at least two other people: a club event, a study group, a donation drive, a family plan.\n2. Write the goal as one SMART sentence with a number and a date.\n3. Write what is in scope and out of scope.\n4. List people and one accountable owner per main task.\n5. Add three or four milestone dates, planned backward from the deadline.\n6. Write your top three risks and a response for each.\n7. Ask the others to read it and say yes. Save the page: it is the start of your portfolio piece.\n8. Keep it safe and legal: little or no money at stake, and check venue, school or club rules first if you will sell food or collect money.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mgt201-14',
    title: 'Your project: kick it off and keep it moving',
    minutes: 13,
    goals: [
      'Hold a short kickoff that makes owners and dates clear',
      'Run a simple task board and short check-ins',
      'Tell a blocker from a delay, and deal with each',
    ],
    steps: [
      {
        say: 'You have a charter. Now the work begins, and this is where projects stumble. Not for lack of plans, but of a steady rhythm of doing and checking.',
        board: {
          title: 'MGT 201 · Lesson 14: Run the project',
          lines: [
            'Kickoff: everyone hears the goal and their task',
            'A task board: To do, Doing, Done',
            'Check-ins: short, regular, about blockers',
            'Keep a decision log as you go',
          ],
        },
      },
      { say: 'Start with a kickoff, even for four people. Fifteen minutes. Read the goal aloud, show the scope, name the owners and confirm the dates.' },
      { say: 'The kickoff also lets people object. A date that sounds fine on paper may fail the moment someone says, “I am away that week.”' },
      {
        say: 'Then you need one place where everyone can see the work. A task board does it. It can be a paper wall, a shared sheet, or a free tool like Trello.',
        board: {
          title: 'A simple task board',
          lines: [
            'Three columns: To do | Doing | Done',
            'One card per task, with owner and due date',
            'Limit what is in Doing: finish before starting',
            'Update it at each check-in',
          ],
        },
      },
      { say: 'Why limit Doing? When people start many things at once, nothing gets finished. A limit of two or three cards each keeps the work flowing to Done.' },
      {
        check: {
          ask: 'One teammate has eight cards in “Doing” and none in “Done.” What should the manager suggest?',
          replies: ['Add more cards', 'Pick the two most important, finish them, and move the rest back to To do', 'Ignore the board', 'Remove the board'],
          right: 1,
          why: 'Too much work in progress hides stalled tasks and slows everything. Finishing a few beats half-starting many.',
        },
      },
      {
        say: 'Check-ins keep the project honest. Twice a week, ten minutes, standing or by chat. Each person answers three short questions.',
        board: {
          title: 'The three check-in questions',
          lines: [
            'What did I finish since last time?',
            'What will I do before next time?',
            'What is blocking me?',
          ],
        },
      },
      { say: 'Keep a decision log as you go: one line each for the date, the choice and the reason. It saves arguments when memories differ.' },
      {
        say: 'Know where each kind of message belongs, so people are not buried. Pick one channel and say so at the kickoff.',
        board: {
          title: 'Where does it go?',
          lines: [
            'Urgent blocker: call or message that person now',
            'Task news: the board',
            'Decisions: the log, and a note to everyone',
            'Everything else: the weekly check-in',
          ],
        },
      },
      { say: 'A blocker is something stopping work: you need a login, or a decision, or someone’s answer. The manager’s main job is to clear blockers fast.' },
      { say: 'Say the blocker aloud in the check-in, but do not wait for the check-in to clear it. Message the person who can help as soon as you know.' },
      { say: 'A delay is different. The work is moving, but slower than planned. Both matter, but a blocker needs action today, while a delay needs a plan.' },
      {
        lab: {
          title: 'Run a check-in',
          at: 1,
          intro: 'Come to the boardroom table. Rashid is running a ten-minute check-in for a project in its second week. Listen and judge.',
          steps: [
            {
              do: 'Hear Ana’s update',
              ask: 'Ana says, “I’m working on the flyers.” What should Rashid ask?',
              replies: ['“What exactly is done, and what is next by Thursday?”', '“Great, thanks.”', '“Why so slow?”'],
              right: 0,
              why: 'A vague update hides progress. Asking for done and next gets facts and a date.',
            },
            {
              do: 'Hear Ben’s update',
              ask: 'Ben says he cannot book the room until someone approves the form. Is that a blocker or a delay?',
              replies: ['A blocker: he cannot move until the approval comes', 'A delay', 'Neither'],
              right: 0,
              why: 'He is stopped, not slow. Rashid should ask who can approve and clear it that day.',
            },
            {
              do: 'Log the decision',
              see: 'The group decides to cut the third flyer design. Rashid types in the shared log: date, decision, reason, owner. The meeting ends in nine minutes. Two actions are on the board with names and dates.',
            },
            {
              do: 'Spot the silent one',
              ask: 'Cy has said nothing in three check-ins, and his cards have not moved. What does Rashid do?',
              replies: ['Ask Cy privately what is in the way, and offer help', 'Announce it to the group', 'Take his tasks without asking'],
              right: 0,
              why: 'Silence is often a blocker or overload. A private, curious question gets the truth without shaming him.',
            },
          ],
          record: 'Write the three check-in questions you will use with your own team.',
          after: 'Short, regular and about blockers. Check-ins are cheap, and they save projects.',
        },
      },
      {
        solve: {
          title: 'Are we on pace?',
          prompt: 'A project has 12 tasks and 14 days. After 5 days, 5 tasks are done. If the team keeps the same pace, how many days will it take to finish all 12, rounded to the nearest day?',
          answer: 12,
          unit: 'days',
          hints: [
            'Pace = 5 tasks ÷ 5 days = 1 task a day.',
            '12 tasks at 1 a day is 12 days.',
          ],
          solution: '5 tasks in 5 days is 1 task a day. 12 tasks take 12 days, which is within the 14-day plan, with 2 days to spare.',
          after: 'Two days of slack is thin. Watch the pace, because pace can slow near the end.',
        },
      },
      {
        check: {
          ask: 'Which message to a team about a missed date is most useful?',
          replies: [
            'Everyone needs to try harder',
            'The flyers are two days late. Ben, what do you need from me to finish by Friday?',
            'Who messed up?',
            'Hopefully we will be okay',
          ],
          right: 1,
          why: 'It states the fact, asks a named person, and gives a date. It treats the problem as something to solve, not someone to blame.',
        },
      },
      {
        code: {
          title: 'Write a check-in message',
          kind: 'write',
          prompt: 'Write a short message to your team for a Tuesday check-in. Say what is done, what is next by Friday, and ask for any blockers.',
          starter: 'Hi everyone, just checking in. Let me know how things are going.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says what is done', uses: '\\b(done|finished|completed)\\b', flags: 'i' },
            { name: 'Says what is next, with a day', uses: '\\b(Friday|Thursday|Wednesday|Monday|by)\\b', flags: 'i' },
            { name: 'Asks about blockers', uses: 'blocker|blocked|blocking|in your way|stuck', flags: 'i' },
            { name: 'Asks for a reply', uses: 'reply|answer|tell me|let me know', flags: 'i' },
          ],
          hints: [
            'Start with progress: “So far we have finished …”',
            'Name what comes by Friday, then ask: “What is blocking you? Reply by noon.”',
          ],
          solution: 'Hi team, quick check-in. So far we have finished the budget and the room booking. By Friday we need the flyers printed and the volunteer list done. What is in your way right now? Please reply by noon tomorrow so I can clear it. Thanks, everyone.',
          review: 'Look for done, next with a day, a question about blockers, and a clear ask for a reply.',
          after: 'Short, specific, with a question. Do that twice a week and you will rarely be surprised.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why limit how many cards are in “Doing” at once?',
          look: ['finish', 'flow', 'stalled', 'focus'],
          model: 'Too many started tasks means none gets finished and stalled work is hidden. A limit forces people to finish before starting, so work flows to Done.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: kick off clearly, show the work on a board, check in briefly twice a week, and clear blockers fast.' },
    ],
    recap: [
      'A short kickoff makes the goal, owners and dates clear, and lets people object early.',
      'A task board shows To do, Doing and Done. Limit Doing so work gets finished.',
      'Check-ins ask what is done, what is next and what is blocked. A manager’s job is to clear blockers.',
      'Compare pace with the plan. Same pace to the end tells you the finish date.',
    ],
    words: [
      { term: 'kickoff', means: 'the first meeting of a project, where goal, owners and dates are shared' },
      { term: 'task board', means: 'a visible list of tasks in columns such as To do, Doing and Done' },
      { term: 'check-in', means: 'a short regular update on progress and problems' },
      { term: 'blocker', means: 'something that stops a task from moving until it is cleared' },
      { term: 'pace', means: 'how much work gets finished per unit of time' },
    ],
    homework: {
      deed: 'Kick off your project and run its first check-in',
      how: '1. Hold a 15-minute kickoff with your team. Read the goal and scope, and confirm each owner and date.\n2. Set up a task board in a free tool such as Trello, a shared sheet or paper cards: To do, Doing, Done.\n3. Put each task on a card with an owner and due date.\n4. Run a ten-minute check-in with the three questions, and write down the blockers.\n5. Clear at least one blocker.\n6. Save a photo or screenshot of the board and your notes.',
      link: 'https://trello.com/guide',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mgt201-15',
    title: 'Your project: check progress and improve',
    minutes: 13,
    goals: [
      'Compare progress to plan using time used and work done',
      'Decide whether to change scope, date or help',
      'Run a short retrospective and write down what to change',
    ],
    steps: [
      {
        say: 'You are about halfway. This is the controlling step from lesson one, and it is the one most people skip. Compare, then decide. Do not just hope.',
        board: {
          title: 'MGT 201 · Lesson 15: Check and improve',
          lines: [
            'Compare: work done vs time used',
            'Decide: change scope, date or help',
            'Tell people what changed and why',
            'Learn: a short retrospective',
          ],
        },
      },
      { say: 'Start with two numbers: how much of the time is gone, and how much of the work is done. They should be close. If not, you have learned something.' },
      {
        say: 'Say your project is ten days long and day six is done. Sixty percent of the time is gone. If only forty percent of the work is done, you are behind.',
        board: {
          title: 'Time used vs work done',
          lines: [
            'Time used: 6 of 10 days = 60%',
            'Work done: 4 of 10 tasks = 40%',
            'Gap: 20 points behind',
            'Ask why before you fix it',
          ],
        },
      },
      {
        solve: {
          title: 'How far behind?',
          prompt: 'A project has 20 tasks and 10 days. After day 6, 9 tasks are done. How many points behind is it: percent of time used minus percent of work done?',
          answer: 15,
          unit: 'points',
          hints: [
            'Time used: 6 ÷ 10 = 60%. Work done: 9 ÷ 20 = ?',
            '9 ÷ 20 = 45%. Subtract: 60 − 45.',
          ],
          solution: 'Time used = 6 ÷ 10 = 60%. Work done = 9 ÷ 20 = 45%. 60 − 45 = 15 points behind.',
          after: 'A 15-point gap on day six is worth acting on now, not on day nine.',
        },
      },
      { say: 'Also look at what is going well. A progress check that only hunts for problems teaches your team to hide them from you.' },
      { say: 'Why are you behind? Maybe the plan was too big. Maybe a blocker sat for two days. Maybe someone is overloaded. The fix depends on the cause.' },
      {
        say: 'When you are behind, you have a few real choices. Name them out loud, with the cost of each.',
        board: {
          title: 'Four ways to catch up',
          lines: [
            'Cut scope: drop the least important task',
            'Move the date, if it can move',
            'Add help: a person or hours',
            'Do nothing, and accept failing',
          ],
        },
      },
      { say: 'Cutting scope is often the best choice, and the one people avoid. Keep what matters most to the goal and drop the rest. That is managing, not failing.' },
      {
        check: {
          ask: 'A project is 15 points behind and the event date cannot move. Which response is usually best?',
          replies: ['Hide the gap and work late', 'Cut the least important task and tell everyone why', 'Move the event', 'Wait until it is worse'],
          right: 1,
          why: 'With a fixed date, trimming the least valuable work protects the goal. Telling people why keeps trust and keeps the group aligned.',
        },
      },
      { say: 'Communicate any change the same day: the charter, the board and everyone affected. A change only you know about is a surprise waiting to happen.' },
      {
        say: 'Now the retrospective. It is a short meeting, thirty minutes at most, where the team looks at how it works, not just what it made.',
        board: {
          title: 'A simple retrospective',
          lines: [
            'What went well? Keep it.',
            'What did not? Say why.',
            'What will we change next week? Pick one or two.',
            'Write the changes down, with owners',
          ],
        },
      },
      { say: 'Hold it soon after the milestone, while memories are fresh. A retro a month late recalls only the last week and the loudest complaint.' },
      { say: 'Run it without blame. Say “the handoff failed,” not “you failed.” Every retro should end with one or two changes, each owned by a name.' },
      {
        lab: {
          title: 'Retro on the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has a retrospective board with sticky notes from a team at the halfway point. Sort them with her.',
          steps: [
            {
              do: 'Read the sticky notes',
              ask: 'A note says “Check-ins were short and caught the room problem.” Which column is it?',
              replies: ['Went well: keep doing it', 'Did not go well', 'Change'],
              right: 0,
              why: 'It names something that worked and is worth keeping. Retros should say what to protect, too.',
            },
            {
              do: 'Read the second note',
              ask: 'A note says “Ben did not finish the flyers.” How should Delphine reword it?',
              replies: ['“The flyer task was bigger than planned and nobody noticed until Thursday.”', 'Leave it, it is honest', 'Delete it silently'],
              right: 0,
              why: 'Reword blame into the process cause. Then the team can fix how it works rather than punish a person.',
            },
            {
              do: 'Pick the changes',
              ask: 'The team lists nine things to change. What does Delphine suggest?',
              replies: ['Choose the top one or two and give each an owner', 'Try all nine', 'Do none'],
              right: 0,
              why: 'A few changes get done. Nine changes become a list nobody follows.',
            },
            {
              do: 'Record the result',
              see: 'Delphine writes: “Change 1: tasks over 4 hours get split. Owner: Ana. Start: Monday. Change 2: blockers go in chat the same day. Owner: Ben.” She sets a date to see if both worked.',
            },
          ],
          record: 'Write one thing that has gone well in your project and one thing to change.',
          after: 'Look, decide, tell, learn. That is control done kindly.',
        },
      },
      {
        check: {
          ask: 'What makes a retrospective useful rather than a complaint session?',
          replies: ['Long speeches', 'Focus on process, pick one or two changes, and give them owners', 'Blaming the late people', 'Skipping it when busy'],
          right: 1,
          why: 'Process focus keeps it safe. Owned changes turn talk into action, and a later look shows whether they helped.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check work done against time used instead of just asking people how it is going?',
          look: ['number', 'gap', 'behind', 'early'],
          model: 'People tend to say things are fine. Comparing percent of work done with percent of time used gives a number that shows a gap early, while it can still be fixed.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: compare progress to the plan, choose a response with its cost, tell people, and learn in a short retro.' },
    ],
    recap: [
      'Compare the percent of time used with the percent of work done. A gap tells you to act now.',
      'To catch up: cut scope, move the date, add help, or accept failing. Say the cost of each.',
      'Communicate any change the same day, and update the charter and board.',
      'A retrospective looks at process without blame and ends with one or two owned changes.',
    ],
    words: [
      { term: 'progress check', means: 'comparing the work done so far with the plan and the time used' },
      { term: 'retrospective', means: 'a short team meeting to review how the work went and what to change' },
      { term: 'trade-off', means: 'something given up in order to get something else' },
      { term: 'slack', means: 'spare time in a plan for surprises' },
    ],
    homework: {
      deed: 'Do a midpoint progress check and a retrospective on your project',
      how: '1. Count the tasks done out of the total, and the days used out of the total. Write both as percents and the gap.\n2. If you are behind, write the four choices (cut, move, help, accept) and your pick with its cost.\n3. Update your charter and board, and tell the team what changed.\n4. Hold a 20-minute retrospective: what went well, what did not, one or two changes with owners.\n5. Save your numbers, the changes and the retro notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mgt201-16',
    title: 'Your project: finish it and show what you did',
    minutes: 13,
    goals: [
      'Close a project with a one-page report of results and lessons',
      'Turn the work into a résumé bullet with numbers',
      'Tell the project as a short interview story',
    ],
    steps: [
      {
        say: 'You are at the end. Finishing well is a skill of its own, and so is showing the work. Most people do the project and never tell anyone.',
        board: {
          title: 'MGT 201 · Lesson 16: Finish and show',
          lines: [
            'Close it: compare results to the goal',
            'Thank the people, and hand over what is left',
            'Write a one-page report',
            'Turn it into a résumé line and a story',
          ],
        },
      },
      {
        say: 'Before you close, tie off the loose ends. Unfinished business is what makes a project feel messy later.',
        board: {
          title: 'The closing checklist',
          lines: [
            'Every task done, handed on or dropped on purpose',
            'Money counted and accounts settled',
            'Files saved in one folder',
            'Everyone told it is over, and thanked',
          ],
        },
      },
      { say: 'Closing starts with the goal sentence from your charter. Open it, and compare the result with the number and the date. Did you hit it?' },
      { say: 'Say the answer plainly, whichever way it went. “We raised $430 against a $500 goal” is a good report. Hiding a miss is not.' },
      {
        say: 'A close-out report is one page. It is what a boss, a client or a future team would want to read in two minutes.',
        board: {
          title: 'The one-page close-out',
          lines: [
            'Goal and result: the numbers, side by side',
            'What went well, in two or three lines',
            'What did not, and why',
            'What we learned, and what to do next time',
            'Thanks, by name',
          ],
        },
      },
      { say: 'Ask your team for one sentence of feedback on how you led. It is the fastest way to learn what to do differently next time.' },
      { say: 'Thank people by name, and say what they did. “Maya ran the cash box and counted twice.” It costs nothing, and teams remember who thanked them.' },
      {
        check: {
          ask: 'Your project raised $430 of a $500 goal. Which opening line of the report is best?',
          replies: [
            'The project went great',
            'We raised $430 of our $500 goal; the shortfall came from fewer volunteers than planned',
            'Some money was raised',
            'It could have been worse',
          ],
          right: 1,
          why: 'It gives the number, the goal and a cause. Facts and honesty make a report believable, and the lesson helps the next team.',
        },
      },
      {
        say: 'Next, the résumé. An employer scans fast. A strong line has an action verb, what you did, a number, and the result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: Led, Organized, Planned',
            'Say what: a bake sale for six volunteers',
            'Add numbers: $430 raised in four hours',
            'Add the result or lesson, if it fits',
          ],
        },
      },
      { say: 'You can also show the work itself. A portfolio page with your charter, your board and your report proves what you did better than any adjective.' },
      { say: 'Compare. “Helped with a bake sale” says little. “Led six people to raise $430 for a food bank in two weeks” says what, how big and how well.' },
      {
        lab: {
          title: 'Sharpen the bullet',
          at: 0,
          intro: 'Come to the demonstration table. Rashid has three résumé bullets from his team. Help him make them better.',
          steps: [
            {
              do: 'Read the first bullet',
              ask: '“Responsible for a bake sale.” What is the best fix?',
              replies: ['“Led a six-person team to run a bake sale that raised $430 for a food bank.”', '“Did a bake sale.”', '“Bake sale (very successful).”'],
              right: 0,
              why: 'It starts with an action verb and gives team size, result and cause. Numbers make it believable.',
            },
            {
              do: 'Read the second bullet',
              ask: '“Organized a club event.” What is missing?',
              replies: ['Size and result, such as 40 guests and on a $200 budget', 'More adjectives', 'A longer title'],
              right: 0,
              why: 'Add the scale, such as people, money or time. Numbers let a reader picture what you did.',
            },
            {
              do: 'Read the third bullet',
              ask: '“Helped lead a team of 10 and doubled sales.” You only helped on a small part. What do you do?',
              replies: ['Say only what you really did and can explain', 'Keep it, nobody checks', 'Add more claims'],
              right: 0,
              why: 'Interviewers ask follow-up questions. Overstating can lose you the job. Be accurate about your role.',
            },
            {
              do: 'Prepare the story',
              see: 'Rashid says, “If they ask about it, use four parts: Situation, Task, Action, Result. That is called STAR. About twenty seconds each, and give the numbers.”',
            },
          ],
          record: 'Write one bullet about your project, with a verb and at least one number.',
          after: 'Honest numbers and a clear verb. That is all an employer needs.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project, or the bake sale. Start with an action verb, say what you did, include at least one number, and give a result.',
          starter: 'Responsible for helping with an event.',
          tests: [
            { name: 'Between 12 and 40 words', words: [12, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(led|organized|planned|managed|coordinated|ran|built|launched|created|scheduled|directed|raised)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Gives a result (raised, saved, increased, completed…)', uses: '\\b(raised|raising|saved|saving|increased|completed|reduced|delivered|finished|met|exceeded)\\b', flags: 'i' },
            { name: 'Avoids “responsible for” and “helped with”', lacks: 'responsible for|helped with', flags: 'i' },
          ],
          hints: [
            'Open with a verb such as Led, Organized or Ran.',
            'Add team size or scale, a number, and what it achieved: “raised $430.”',
          ],
          solution: 'Led a six-person volunteer team to plan and run a bake sale in two weeks, raising $430 for a local food bank.',
          review: 'Look for an action verb start, a real number, a result, and honesty about the writer’s role.',
          after: 'Put it on your résumé or portfolio page, and keep the report as proof.',
        },
      },
      {
        check: {
          ask: 'In a STAR story, what does the “R” stand for, and what belongs in it?',
          replies: ['Reason: why you wanted the job', 'Result: what happened, with numbers and what you learned', 'Rules: the company policies', 'Reply: what the interviewer said'],
          right: 1,
          why: 'Situation, Task, Action, Result. The result is what makes the story worth telling, and a number plus a lesson makes it stick.',
        },
      },
      { say: 'Last, what next? Management is learned by doing. Courses in organizational behavior, operations and project management go deeper.' },
      {
        note: {
          prompt: 'Write your project’s result in one sentence, and one thing you will do differently next time.',
          example: 'We raised $430 of $500; next time I will recruit volunteers two weeks earlier.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: close with honest numbers, thank people by name, put one clear line on your résumé, and be ready to tell it as a story.' },
    ],
    recap: [
      'Close by comparing the result with the goal, in numbers, and report the miss or the win plainly.',
      'A one-page report: goal and result, what went well, what did not, lessons, thanks by name.',
      'A résumé bullet uses an action verb, what you did, a number and a result, and stays honest.',
      'Tell the story as Situation, Task, Action, Result, and say what you would do next time.',
    ],
    words: [
      { term: 'close-out report', means: 'a short report at the end of a project comparing results with the goal' },
      { term: 'lessons learned', means: 'what the team knows now that should change how the next project is done' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'portfolio', means: 'a collection of your work samples that shows what you can do' },
    ],
    homework: {
      deed: 'Finish your project: close-out report, résumé bullet and STAR story',
      how: '1. Compare your result with the goal in your charter. Write the numbers side by side.\n2. Write a one-page close-out report: result, what went well, what did not, lessons, and thanks by name. Send it to your team.\n3. Write one honest résumé bullet with an action verb and a number.\n4. Write a 90-second STAR story out loud or on paper, and practice it once.\n5. Collect your charter, board photo, retro notes and report in one folder as your portfolio piece.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A shift lead compares the day’s scrap rate with the 2% standard, finds 4%, then fixes the cause. Which part of the control loop is fixing the cause?',
    replies: ['Setting the standard', 'Acting on the gap', 'Measuring the result', 'Comparing results with the plan'],
    right: 1,
    why: 'The standard, the measurement and the comparison are done. Fixing the cause is acting on the gap. After that, planning begins again.',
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
  {
    ask: 'A delivery team’s goal is “more deliveries per day.” Which measure best sits beside it so it cannot be gamed by rushing?',
    replies: ['Number of drivers hired', 'Fuel price per gallon', 'Share of deliveries that arrive undamaged and on time', 'Total miles driven'],
    right: 2,
    why: 'Speed measures can reward rushing. A quality measure, such as damage-free and on-time share, keeps more deliveries honest.',
  },
  {
    ask: 'A shop fills 50 orders a week and aims to raise that by 20%. What is the target, in orders a week?',
    replies: ['60', '70', '52', '58'],
    right: 0,
    why: '20% of 50 is 10. Adding it gives 60. Put the goal as a plain number so people can aim at it.',
  },
  {
    ask: 'A manager wants to try a new team chat app, and it can be dropped next month at no cost. How much analysis does this decision deserve?',
    replies: ['A six-month study', 'A formal vote of all staff', 'A committee report', 'Very little: try it, watch, and be ready to go back'],
    right: 3,
    why: 'A cheap, reversible choice is a two-way door. Decide fast and learn from using it.',
  },
  {
    ask: 'A $1,200 tool saves $100 a month. What is its payback period?',
    replies: ['6 months', '12 months', '24 months', '120 months'],
    right: 1,
    why: 'Payback = cost ÷ monthly savings = $1,200 ÷ $100 = 12 months.',
  },
  {
    ask: 'Which feedback follows the situation, behavior, impact pattern?',
    replies: [
      'You are sloppy with reports',
      'You never prepare for meetings',
      'In Monday’s meeting you read from the slides, so the client stopped asking questions',
      'Try to be more engaging',
    ],
    right: 2,
    why: 'It names a moment, a behavior anyone could observe, and its effect. The others are labels or vague requests.',
  },
  {
    ask: 'In a RACI chart, the row “Order the supplies” has no A. What is the best fix?',
    replies: ['Name one accountable person', 'Mark everyone as C', 'Delete the row', 'Add a second R'],
    right: 0,
    why: 'Each task needs exactly one accountable owner. Without an A, nobody answers for the result.',
  },
  {
    ask: 'Travel was budgeted at $4,000 and the actual is $4,400. What is the variance, and is it favorable?',
    replies: ['10% favorable', '10% unfavorable, because spending exceeded the budget', '$4,400 unfavorable', '0.1% favorable'],
    right: 1,
    why: 'Actual minus budget is $400, and $400 ÷ $4,000 is 10%. Spending over plan on a cost line is unfavorable.',
  },
  {
    ask: 'Which interview question is a poor choice for a structured U.S. job interview?',
    replies: [
      'Tell me about a time you met a tight deadline',
      'This role needs Saturday work. Can you work Saturdays?',
      'Walk me through how you would plan a week of tasks',
      'Do you plan to have children soon?',
    ],
    right: 3,
    why: 'Family plans are not a job requirement, and decisions based on them can be illegal discrimination. Stay on the job.',
  },
  {
    ask: 'A project is 10 days long. After day 6, only 4 of 10 tasks are done, and the date cannot move. Which move is most sensible?',
    replies: ['Say nothing and hope', 'Work everyone through the weekend without telling anyone', 'Cut the least important task and tell the team why', 'Move the due date secretly'],
    right: 2,
    why: 'Time used is 60% and work done is 40%. With a fixed date, trimming the least valuable task protects the goal, and telling people keeps trust.',
  },
  {
    ask: 'Which résumé bullet is strongest and still honest?',
    replies: [
      'Helped with an event',
      'Responsible for many things at a club',
      'Led a team of six to run a bake sale, raising $430 for a food bank',
      'Made the club better in every way',
    ],
    right: 2,
    why: 'It has an action verb, scale, a number and a result. The others are vague or claim too much.',
  },
];
