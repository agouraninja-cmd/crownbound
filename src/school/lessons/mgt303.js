// MGT 303 — Project Management. Professor Gunnar Stavnsbo, the Boardroom, in
// the Guild Hall. Sixteen lessons in four units and the final test; the shape is written at the
// top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mgt303-1',
    title: 'Scope, schedule and budget',
    minutes: 13,
    goals: [
      'Tell a project from ordinary operations, and name its three constraints',
      'Write a short scope statement with deliverables and boundaries',
      'Build a bottom-up budget with a contingency, and a three-point time estimate',
    ],
    steps: [
      {
        say: 'Welcome to Project Management. I ran a factory floor for years, and then I fixed late projects. Today you learn why they are late.',
        board: {
          title: 'Scope, Schedule and Budget',
          lines: [
            'A project is temporary and makes something unique',
            'Three constraints: scope, time, cost',
            'The scope statement: what is in, what is out',
            'Estimating a budget and a duration',
          ],
        },
      },
      { say: 'A project has a start, an end, and a result that did not exist before. A wedding is a project. Running the bakery every morning is not.' },
      {
        check: {
          ask: 'Which of these is a project?',
          replies: [
            'Processing the same invoices every month',
            'Moving a clinic into a new building by June 1',
            'Staffing a help desk every weekday',
            'Cleaning an office each night',
          ],
          right: 1,
          why: 'The move has an end date and a one-time result. The other three repeat with no end. Repeating work is operations; a one-time effort with an end is a project.',
        },
      },
      {
        say: 'Every project is squeezed by three things at once. Copy these down. You will use them in every meeting you ever run.',
        board: {
          title: 'The triple constraint',
          lines: [
            'Scope: what you must deliver',
            'Time: when you must deliver it',
            'Cost: the money and effort you may spend',
            'Quality sits in the middle: cut corners and it drops',
            'Change one side and at least one other must move',
          ],
        },
      },
      { say: 'Rashid, our team lead, says it plainly. If the client wants more, it takes more time or more money. Anyone who promises otherwise is guessing.' },
      {
        say: 'The first document of any project is the scope statement. It says what the project is, so a stranger could tell whether a request belongs to it.',
        board: {
          title: 'A scope statement has',
          lines: [
            'Objective: the result and why it matters',
            'Deliverables: the things you will hand over',
            'Out of scope: what you will NOT do',
            'Assumptions and constraints',
            'Acceptance criteria: how we know it is done',
          ],
        },
      },
      { say: 'Most people skip the out-of-scope line. It is the most useful one. It is where you write down what the sponsor will want later.' },
      {
        say: 'Here is a short one for a retail website launch. Copy it, then notice every line is checkable.',
        board: {
          title: 'Example: shop website',
          lines: [
            'Objective: sell our mugs online by March 1',
            'Deliverables: site, payment setup, 20 product pages',
            'Out of scope: mobile app, international shipping',
            'Accepted when: a test order works start to finish',
          ],
        },
      },
      { say: 'Now scope creep. Someone asks for one small extra. Then another. Each one is easy to say yes to. Together they sink the date and the budget.' },
      {
        check: {
          ask: 'Mid-project the client says, “Could the site also take pre-orders? It is only a small change.” It is not in the scope statement. What now?',
          replies: [
            'Add it quietly so the client stays happy',
            'Refuse, and never discuss changes',
            'Estimate the time and cost, then let the sponsor decide',
            'Wait to see if the client mentions it again',
          ],
          right: 2,
          why: 'A change is fine when someone with authority chooses it knowing its price. Quietly adding it hides the cost. Flat refusal ignores real needs. The fix is a change request.',
        },
      },
      {
        say: 'Now budget. The reliable way is bottom up. List every piece of work, price each piece, and add them. A guess for the whole thing is a wish.',
        board: {
          title: 'Bottom-up budget',
          lines: [
            'Design $4,000   Build $9,000',
            'Testing $2,000  Launch ads $3,000',
            'Estimate = 4,000 + 9,000 + 2,000 + 3,000 = $18,000',
            'Contingency 10% = $1,800 for the unexpected',
            'Budget = $18,000 + $1,800 = $19,800',
          ],
        },
      },
      { say: 'Contingency is not padding to hide. It is a named reserve for surprises you cannot predict. The sponsor knows it exists and who may spend it.' },
      {
        solve: {
          title: 'Your own budget',
          prompt: 'A team estimates a conference at: venue $12,000, food $8,500, speakers $6,000 and printing $1,500. The sponsor requires a 10% contingency. What is the total budget in dollars?',
          answer: 30800,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$30,800', '30800.00'],
          hints: [
            'Add the four pieces first: 12,000 + 8,500 + 6,000 + 1,500.',
            'The estimate is $28,000. Ten percent of that is $2,800.',
          ],
          solution: 'Estimate = 12,000 + 8,500 + 6,000 + 1,500 = $28,000. Contingency = 10% × 28,000 = $2,800. Budget = 28,000 + 2,800 = $30,800.',
          after: 'Thirty thousand eight hundred. The reserve is a tenth of the estimate, added on top of it.',
        },
      },
      {
        say: 'Time estimates are guesses too, so ask for a range. Three numbers: best case, most likely, worst case. Weigh the likely one four times.',
        board: {
          title: 'Three-point estimate',
          lines: [
            'O = optimistic, M = most likely, P = pessimistic',
            'Expected = (O + 4M + P) ÷ 6',
            'O = 2 days, M = 5 days, P = 14 days',
            'Expected = (2 + 20 + 14) ÷ 6 = 36 ÷ 6 = 6 days',
          ],
        },
      },
      { say: 'Notice 6 is above the most likely 5. Bad cases can run long, but good ones cannot go below zero. The estimate leans toward the worst case.' },
      {
        solve: {
          title: 'Three-point estimate',
          prompt: 'A designer says a logo takes 4 days at best, 6 days most likely, and 14 days at worst. Using (O + 4M + P) ÷ 6, what is the expected duration?',
          answer: 7,
          unit: 'days',
          hints: [
            'Plug in O = 4, M = 6, P = 14. Multiply M by 4 first.',
            '4 + 24 + 14 = 42. Divide by 6.',
          ],
          solution: 'Expected = (O + 4M + P) ÷ 6 = (4 + 4 × 6 + 14) ÷ 6 = (4 + 24 + 14) ÷ 6 = 42 ÷ 6 = 7 days.',
          after: 'Seven days. Ask the person who will do the work for all three numbers. You will get honest answers.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three constraints, and why does changing one of them force a change in another?',
          example: 'Scope, time and cost. They are linked: more scope needs more time or more money, so no change is free.',
        },
      },
      { pause: 'Any questions so far? Scope statements and contingency are where beginners get stuck, so ask now.' },
      { say: 'Next time we turn a scope into a schedule: breaking work into pieces, drawing a Gantt chart, and finding the one chain that sets your end date.' },
    ],
    recap: [
      'A project is temporary and produces something unique. Repeating work is operations.',
      'Scope, time and cost are linked. Change one and another must move, or quality pays.',
      'A scope statement lists objective, deliverables, what is out, assumptions and how we accept the result.',
      'Budget bottom up and add a named contingency. Estimate time with (O + 4M + P) ÷ 6.',
    ],
    words: [
      { term: 'project', means: 'a temporary effort that creates a unique result' },
      { term: 'scope', means: 'the work and deliverables a project must produce, and no more' },
      { term: 'scope creep', means: 'unapproved extras that slowly grow the work' },
      { term: 'deliverable', means: 'a specific thing handed over at the end or along the way' },
      { term: 'contingency', means: 'a reserve of money or time set aside for surprises' },
      { term: 'three-point estimate', means: 'an expected time from best, likely and worst cases' },
    ],
    homework: {
      deed: 'Write a one-page scope statement for a real small project of yours',
      how: 'Pick something you will really do soon: a trip, a move, a party, a study plan. Write the objective, three deliverables, three things that are out of scope, and how you will know it is done. Then add a rough budget with a 10% reserve.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mgt303-2',
    title: 'Work breakdown, Gantt charts and critical path',
    minutes: 14,
    goals: [
      'Break a deliverable into a work breakdown structure',
      'Find the earliest finish and the critical path of a small network',
      'Say how much slack a task has, and read a Gantt chart',
    ],
    steps: [
      {
        say: 'Last time you wrote what the project is. Now: how long will it take? The answer starts by cutting the work into small pieces.',
        board: {
          title: 'Breaking Work Down, Then Scheduling It',
          lines: [
            'The work breakdown structure (WBS)',
            'Dependencies: what must finish first',
            'Earliest start and finish, the forward pass',
            'Critical path and slack; the Gantt chart',
          ],
        },
      },
      { say: 'A work breakdown structure splits a deliverable into smaller deliverables, level by level, until each piece can be estimated and owned by one person.' },
      {
        say: 'Here is a WBS for the shop website. Notice each box names a piece of the finished result. Copy the shape.',
        board: {
          title: 'WBS: shop website',
          lines: [
            '1 Site     1.1 Design    1.2 Build pages    1.3 Payments',
            '2 Content  2.1 Photos    2.2 Product text',
            '3 Launch   3.1 Testing   3.2 Go-live',
            'Bottom boxes are work packages, each with one owner',
          ],
        },
      },
      { say: 'One rule keeps a WBS honest, the hundred percent rule. The pieces under a box must add up to all of it, nothing missing and nothing extra.' },
      {
        check: {
          ask: 'A box “Launch” has two children: “Testing” and “Go-live.” Nobody has listed the launch announcement. What does the 100 percent rule say?',
          replies: [
            'The WBS is fine; announcements are not real work',
            'The WBS is incomplete: all work under Launch must appear in its children',
            'Testing should be split into three boxes',
            'The announcement belongs under a different project',
          ],
          right: 1,
          why: 'If the announcement is part of the launch, the children must include it. Work missing from the breakdown is work missing from the estimate, the schedule and the budget.',
        },
      },
      {
        say: 'Next, order. Some tasks cannot start until another finishes. That is a dependency. You cannot paint a wall that is not built.',
        board: {
          title: 'Dependencies',
          lines: [
            'Finish-to-start: B starts after A finishes (the common one)',
            'Start-to-start: B starts when A starts',
            'Lag or lead: a wait, or an overlap',
            'List predecessors for every task',
          ],
        },
      },
      {
        say: 'Now a small network. Each task has a duration in days and predecessors. Copy it. We will find the earliest the whole thing can finish.',
        board: {
          title: 'The network',
          lines: [
            'A  3 days   after: none',
            'B  4 days   after: A',
            'C  2 days   after: A',
            'D  5 days   after: B and C',
            'E  3 days   after: D',
          ],
        },
      },
      {
        say: 'The forward pass: a task starts when its last predecessor ends. Early finish is early start plus duration. D must wait for the slower of B and C.',
        board: {
          title: 'Forward pass',
          lines: [
            'A: starts 0, finishes 3',
            'B: starts 3, finishes 7     C: starts 3, finishes 5',
            'D: starts at 7 (B is slower), finishes 12',
            'E: starts 12, finishes 15',
            'The project finishes on day 15',
          ],
        },
      },
      { say: 'Trace the longest chain: A, B, D, E. That is 3 + 4 + 5 + 3 = 15 days. The other chain, A, C, D, E, is only 13. The longest chain is the critical path.' },
      { say: 'Delphine says it best. The critical path is the chain that decides the end date. Speed up anything else and the finish does not move.' },
      {
        say: 'Tasks off the critical path have slack, also called float: how long they can slip without delaying the end.',
        board: {
          title: 'Slack',
          lines: [
            'Slack = how late a task may start without moving the end',
            'Critical path tasks: slack = 0',
            'C could start as late as day 5 instead of 3',
            'So C has 2 days of slack',
          ],
        },
      },
      {
        check: {
          ask: 'On this network, a manager has money to speed up one task by two days. Which choice shortens the whole project?',
          replies: [
            'Task C, which has slack',
            'Task A, which comes first and is on the critical path',
            'Task C, because it is the shortest task',
            'Nothing can shorten the project',
          ],
          right: 1,
          why: 'A is on the 15-day path. Taking two days off A drops both paths: A-B-D-E to 13 and A-C-D-E to 11. The project ends on day 13. C has slack, so speeding it up changes nothing.',
        },
      },
      {
        lab: {
          title: 'Reading the wall',
          at: 2,
          intro: 'Come over to the project wall. Delphine has our network pinned up as bars on a timeline. A Gantt chart. Let’s read it together.',
          steps: [
            {
              do: 'Read the bars',
              see: 'Each bar is a task, drawn from its start day to its finish day. A runs days 0 to 3. B runs 3 to 7. C runs 3 to 5. D runs 7 to 12. E runs 12 to 15.',
            },
            {
              do: 'Find the end date',
              ask: 'Where does the last bar end?',
              replies: ['Day 12', 'Day 15', 'Day 17'],
              right: 1,
              why: 'E ends on day 15, and nothing runs later. The right edge of the last bar is the finish.',
            },
            {
              do: 'Look for the gap',
              see: 'Delphine points at C. After C ends on day 5, there is empty space until D begins on day 7. Red bars mark A, B, D and E. C is gray.',
            },
            {
              do: 'Slip task C by one day',
              ask: 'C now ends on day 6. Does the finish date move?',
              replies: ['Yes, to day 16', 'No, it stays at day 15'],
              right: 1,
              why: 'D still waits for B, which ends on day 7. C’s extra day uses one of its 2 days of slack, so the finish holds.',
            },
            {
              do: 'Slip task B by one day',
              ask: 'B now ends on day 8. What happens?',
              replies: ['Nothing; B is a small task', 'The finish moves to day 16', 'The finish moves to day 17'],
              right: 1,
              why: 'B is critical. D cannot start until day 8, so D, E and the whole project each shift one day. Finish: day 16.',
            },
          ],
          record: 'In your own words: why does a one-day delay on a red bar matter more than one on a gray bar?',
          after: 'That is why Delphine watches the red bars every morning. The gray ones are watched less closely, but not ignored. Slack runs out.',
        },
      },
      {
        solve: {
          title: 'Find the finish',
          prompt: 'Tasks: P (2 days, no predecessor), Q (6 days, after P), R (3 days, after P), S (4 days, after Q and R). What is the earliest finish of the project, in days?',
          answer: 12,
          unit: 'days',
          hints: [
            'Two paths: P, Q, S and P, R, S. Add the durations along each.',
            'P-Q-S is 2 + 6 + 4 = 12. P-R-S is 2 + 3 + 4 = 9. Take the longer.',
          ],
          solution: 'Path P-Q-S = 2 + 6 + 4 = 12 days. Path P-R-S = 2 + 3 + 4 = 9 days. The longest path sets the finish: 12 days. R has 3 days of slack (Q is 6, R is 3).',
          after: 'Twelve. And R has three days of slack, since Q takes three days longer than R.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the critical path, and why does speeding up a task off it not finish the project sooner?',
          example: 'It is the longest chain of dependent tasks and sets the end date. Off-path tasks have slack, so finishing them earlier changes nothing.',
        },
      },
      { pause: 'Any questions so far? The forward pass trips up beginners. If it did not click, ask me to walk the network again.' },
      { say: 'Real tools do this arithmetic for you. But you must know what the bars mean, or you will not know which one to watch.' },
      { say: 'One honest warning. Estimates for the critical path are the ones that matter most. Ask the people doing that work, and ask them early.' },
    ],
    recap: [
      'A WBS breaks each deliverable into pieces that add up to all of it. The lowest pieces are work packages with one owner each.',
      'Dependencies set the order. A task starts after its last predecessor finishes.',
      'The critical path is the longest chain of dependent tasks. It sets the earliest finish.',
      'Slack is how long a task can slip without moving the end. A Gantt chart draws it as bars.',
    ],
    words: [
      { term: 'work breakdown structure', means: 'a tree that splits a deliverable into smaller pieces' },
      { term: 'work package', means: 'the lowest piece in a WBS, owned and estimated by one person' },
      { term: 'dependency', means: 'a rule that one task must wait for another' },
      { term: 'critical path', means: 'the longest chain of dependent tasks; it sets the finish date' },
      { term: 'slack (float)', means: 'how long a task can slip without delaying the project' },
      { term: 'Gantt chart', means: 'a timeline with a bar for each task' },
    ],
    homework: {
      deed: 'Draw a WBS and a simple network for a real project of yours',
      how: 'Pick a project you will really do: a move, a party, a school project. Break it into at least eight work packages. Write a duration and a predecessor for each. Find the longest chain by adding durations, and circle your critical path. Then draw the tasks as bars on a timeline, a Gantt chart.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mgt303-3',
    title: 'Risk, communication and stakeholders',
    minutes: 14,
    goals: [
      'Write a risk entry and rank risks by expected cost',
      'Choose a response to a risk: avoid, reduce, transfer or accept',
      'Map stakeholders by power and interest, and plan how to talk to each',
    ],
    steps: [
      {
        say: 'Every plan we made is a guess about a future that has not happened. Risk management is how we say so out loud and prepare.',
        board: {
          title: 'Risk, Communication, Stakeholders',
          lines: [
            'A risk is something that might happen',
            'Probability times impact',
            'Four responses to a threat',
            'Stakeholders: who cares, and who decides',
          ],
        },
      },
      { say: 'A risk is an uncertain event that, if it happens, helps or hurts the project. A problem is a risk that already happened. Plan for risks now.' },
      {
        check: {
          ask: 'The team’s only electrician has told you he might move away next month. Is that a risk or a problem?',
          replies: [
            'A problem, because it affects the project already',
            'A risk, because it has not happened and may not',
            'Neither; people always leave',
            'A scope issue',
          ],
          right: 1,
          why: 'He might leave. It is uncertain, so it is a risk. If he does leave, it becomes a problem. A risk entry lets you prepare before that day.',
        },
      },
      {
        say: 'To compare risks, give each a probability and an impact in dollars. Multiply them. That is the expected monetary value, or EMV.',
        board: {
          title: 'Expected monetary value',
          lines: [
            'EMV = probability × impact',
            'Supplier late: 30% chance, costs $10,000',
            'EMV = 0.30 × 10,000 = $3,000',
            'Rank risks by EMV; look at the biggest first',
          ],
        },
      },
      { say: 'EMV is a guide, not a promise. A 30 percent risk will either cost ten thousand or nothing. But across many risks it points you to the big ones.' },
      {
        say: 'A risk register is the list you keep. Each line has the risk, its cause, probability, impact, a response and an owner.',
        board: {
          title: 'One risk register line',
          lines: [
            'Risk: the tent supplier delivers late',
            'Probability 30%   Impact $10,000   EMV $3,000',
            'Response: reduce, order a backup tent',
            'Owner: Rashid   Check: weekly',
          ],
        },
      },
      {
        say: 'Four standard responses to a threat. Avoid it, reduce it, transfer it, or accept it. Copy them with an example each.',
        board: {
          title: 'Responses to a threat',
          lines: [
            'Avoid: drop the risky plan (skip the outdoor event)',
            'Reduce: make it likelier to go well (a backup tent)',
            'Transfer: let another party carry it (buy insurance)',
            'Accept: do nothing now; set aside contingency',
          ],
        },
      },
      {
        lab: {
          title: 'Ranking risks',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has a risk register for an outdoor event. Let us rank the risks and choose responses.',
          steps: [
            {
              do: 'Read the register',
              see: 'Three lines. Rain: 40% chance, $5,000 loss. Speaker cancels: 10% chance, $12,000 loss. Printer error: 50% chance, $400 loss.',
            },
            {
              do: 'Work out the EMVs',
              ask: 'Which risk has the largest expected value?',
              replies: ['Rain, $2,000', 'Speaker cancels, $1,200', 'Printer error, $200'],
              right: 0,
              why: '0.40 × 5,000 = $2,000. Speaker: 0.10 × 12,000 = $1,200. Printer: 0.50 × 400 = $200. Rain comes out on top, even though the speaker is the single worst day.',
            },
            {
              do: 'Choose a response for rain',
              ask: 'Renting a tent costs $600 and removes most of the rain loss. Which response is that?',
              replies: ['Avoid', 'Reduce', 'Transfer'],
              right: 1,
              why: 'A tent does not remove rain, it lowers the damage. That is reduce. Avoid would mean dropping the outdoor plan entirely.',
            },
            {
              do: 'Choose a response for the speaker',
              ask: 'Event-cancellation insurance would repay the speaker loss. Which response is that?',
              replies: ['Transfer', 'Accept', 'Avoid'],
              right: 0,
              why: 'The cost moves to an insurer, who is paid for carrying it. That is transfer.',
            },
            {
              do: 'Choose a response for the printer',
              see: 'A $200 expected loss does not justify spending more than it saves. Rashid writes “accept” and moves on. Accepted risks still get an owner and a look each week.',
            },
          ],
          record: 'In your own words: why rank risks by expected value instead of by how scary each one feels?',
          after: 'That is a real register. The skill is not the math. It is looking, in advance, at what could go wrong.',
        },
      },
      {
        solve: {
          title: 'The biggest risk',
          prompt: 'Risk A: 5% chance of a $40,000 loss. Risk B: 30% chance of a $9,000 loss. Risk C: 60% chance of a $3,000 loss. What is the largest expected monetary value, in dollars?',
          answer: 2700,
          unit: 'dollars',
          accept: ['$2,700', '2700.00'],
          hints: [
            'Multiply each probability (as a decimal) by its loss.',
            'A is 2,000. B is 0.30 × 9,000. C is 1,800.',
          ],
          solution: 'A: 0.05 × 40,000 = $2,000. B: 0.30 × 9,000 = $2,700. C: 0.60 × 3,000 = $1,800. The largest is B at $2,700.',
          after: 'Risk B, the one that sounded middling. That is why we calculate.',
        },
      },
      {
        say: 'Now people. A stakeholder is anyone affected by the project or able to affect it: sponsor, customers, the team, neighbors, regulators.',
        board: {
          title: 'Stakeholder grid',
          lines: [
            'High power, high interest: manage closely',
            'High power, low interest: keep satisfied',
            'Low power, high interest: keep informed',
            'Low power, low interest: monitor',
          ],
        },
      },
      { say: 'Say the sponsor has high power and high interest. He gets a short weekly update and a call before any bad news is public. Never a surprise.' },
      {
        check: {
          ask: 'A city inspector can stop work at any time, but she is busy and cares little about your daily progress. Where is she on the grid?',
          replies: [
            'Manage closely',
            'Keep informed',
            'Monitor only',
            'Keep satisfied',
          ],
          right: 3,
          why: 'High power, low interest. She needs the paperwork and the milestones she cares about, delivered on time, but not daily updates. Keep her satisfied.',
        },
      },
      {
        say: 'A communication plan answers four questions for each audience. Who needs it, what do they need, how often, and by what channel.',
        board: {
          title: 'Communication plan, one row',
          lines: [
            'Who: the sponsor',
            'What: progress, risks, money left',
            'When: weekly, Friday, one page',
            'How: email, plus a call if a risk rises',
            'Owner: the project manager',
          ],
        },
      },
      { say: 'Good meetings follow the same idea. Rashid ends each one with decisions written down and sent out the same day. Who does what, by when.' },
      {
        explain: {
          ask: 'Explain how you would decide which project risk to deal with first, and one way you could respond to it.',
          look: ['probability', 'impact', 'expected', 'avoid', 'reduce', 'transfer', 'accept'],
          model: 'Estimate each risk’s probability and impact, multiply them for an expected value, and start with the biggest. Then pick a response: avoid it, reduce it, transfer it or accept it with a reserve.',
        },
      },
      { say: 'Risks can be good too. An opportunity, like a sponsor offering extra money, gets a response as well: exploit it, or share it with a partner.' },
      { say: 'Review the register every week. Risks change. New ones appear, and old ones fade once their date has passed.' },
      { pause: 'Any questions so far? Ask about any risk you are living with in your own life right now.' },
    ],
    recap: [
      'A risk is an uncertain event that may help or hurt. Once it happens it is a problem.',
      'Rank risks by expected value: probability times impact. A risk register adds a response and an owner.',
      'Respond to a threat by avoiding, reducing, transferring or accepting it.',
      'Map stakeholders by power and interest, and write down who hears what, how often.',
    ],
    words: [
      { term: 'risk', means: 'an uncertain event that could help or hurt the project' },
      { term: 'expected monetary value', means: 'probability times the dollar impact of a risk' },
      { term: 'risk register', means: 'the list of risks with responses and owners' },
      { term: 'stakeholder', means: 'anyone who affects or is affected by the project' },
      { term: 'communication plan', means: 'who gets what information, how often, and how' },
    ],
    homework: {
      deed: 'Write a risk register with five risks for something you will really do',
      how: 'Pick a real upcoming project or event. List five things that could go wrong. For each, give a probability, a dollar or hour impact, the expected value, a response and an owner. Then list the three stakeholders who matter most and how you will keep each informed.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mgt303-4',
    title: 'Agile and running a project to close',
    minutes: 14,
    goals: [
      'Say when a traditional plan fits and when an agile approach fits',
      'Describe a short agile cycle: backlog, sprint, review and retrospective',
      'Forecast finish time from velocity, and close a project properly',
    ],
    steps: [
      {
        say: 'So far we planned everything first. That works when you know what you are building. Today: what to do when you do not.',
        board: {
          title: 'Agile, and Running to Close',
          lines: [
            'Plan-driven and agile: when each fits',
            'The agile cycle: backlog, sprint, review',
            'Velocity: forecasting the finish',
            'Closing a project well',
          ],
        },
      },
      { say: 'A traditional or waterfall project plans the whole job up front and does it in order: design, build, test, deliver. A new building works like that.' },
      { say: 'Agile builds in short rounds. After each round you show something real and learn what to do next. It suits work where needs are unclear or shift.' },
      {
        say: 'Neither one is better. The question is how costly a change is, and how well you know what the customer wants.',
        board: {
          title: 'Which fits?',
          lines: [
            'Plan-driven: needs known, change is costly (a bridge)',
            'Agile: needs unclear, change is cheap (an app)',
            'Many teams mix: a fixed budget, flexible details',
          ],
        },
      },
      {
        check: {
          ask: 'A team will build a custom app. Customers have never seen anything like it and may change their minds often. Which approach fits best?',
          replies: [
            'Plan every detail first, then build exactly that',
            'Short rounds of building and showing, adjusting each time',
            'Skip planning entirely',
            'Hire more people before starting',
          ],
          right: 1,
          why: 'When needs are unclear, early feedback beats a perfect plan. Short rounds show real work and catch mistakes cheaply. Skipping all planning is not agile either.',
        },
      },
      { say: 'Agile came from software. In 2001 seventeen developers met in Utah and wrote the Agile Manifesto. It is short, and it is about priorities.' },
      {
        say: 'The manifesto prefers one thing over another; it does not throw the second away. Copy the four pairs.',
        board: {
          title: 'The Agile Manifesto values',
          lines: [
            'Individuals and interactions over processes and tools',
            'Working software over comprehensive documentation',
            'Customer collaboration over contract negotiation',
            'Responding to change over following a plan',
          ],
        },
      },
      {
        say: 'Scrum is the most common agile method. The team keeps a backlog, a ranked list of everything wanted. It works in a sprint, a short fixed round.',
        board: {
          title: 'One Scrum cycle',
          lines: [
            'Product backlog: ranked list of wanted work',
            'Sprint planning: pick what fits this sprint',
            'Sprint: 1 to 4 weeks; a quick daily check-in',
            'Review: show the finished work to the customer',
            'Retrospective: how can the team work better?',
          ],
        },
      },
      { say: 'Three roles in Scrum. The product owner decides what is most valuable. The developers build it. The Scrum Master coaches the team and clears blockers.' },
      {
        lab: {
          title: 'Planning a sprint',
          at: 2,
          intro: 'Come to the project wall. Delphine has a backlog of cards, each with a size in points. Our team can handle about 20 points in a sprint.',
          steps: [
            {
              do: 'Read the backlog',
              see: 'In ranked order: Login 8 points, Search 5 points, Cart 8 points, Wish list 3 points, Reviews 5 points. The most valuable card is at the top.',
            },
            {
              do: 'Pull cards in order',
              ask: 'Taking cards from the top, and skipping any that would go over, which set fits in 20 points?',
              replies: ['Login, Search, Cart', 'Login, Search, Wish list', 'Login, Cart, Reviews'],
              right: 1,
              why: 'Login 8 + Search 5 = 13. Cart (8) would make 21, over the limit, so the team skips to the Wish list (3) for 16. Login, Search, Cart and Login, Cart, Reviews both total 21.',
            },
            {
              do: 'Move cards to Doing',
              see: 'Delphine moves three cards into Doing. A limit of three cards at once keeps the team finishing work instead of starting everything.',
            },
            {
              do: 'Day 6: a card is blocked',
              ask: 'Search needs an answer from the payment vendor. What should the team do at the next daily check-in?',
              replies: ['Say nothing; it will sort itself out', 'Raise it, so someone can clear the block today', 'Move Search back to the backlog'],
              right: 1,
              why: 'The daily check-in is for surfacing blockers while they are small. Staying quiet lets a delay grow. Raise it and give it an owner.',
            },
            {
              do: 'Hold the review',
              see: 'The team shows two finished cards to the customer. She asks to change the search filters. That change goes on the backlog, ranked by how much it matters.',
            },
          ],
          record: 'In your own words: what did the customer’s feedback do to the plan, and why is that a feature, not a failure?',
          after: 'That is a sprint. A plan that changes with what you learn is not a failure of planning. It is the method working.',
        },
      },
      {
        say: 'To forecast, count what the team really finished in past sprints. That is velocity: points done per sprint. Use the average of recent sprints.',
        board: {
          title: 'Velocity forecast',
          lines: [
            'Last three sprints: 18, 22 and 20 points done',
            'Average velocity = (18 + 22 + 20) ÷ 3 = 20',
            'Backlog left: 100 points',
            'Sprints = 100 ÷ 20 = 5',
          ],
        },
      },
      {
        solve: {
          title: 'How many sprints?',
          prompt: 'A team finished 14, 16 and 18 points in its last three sprints. The backlog holds 96 points. Using the average velocity, how many more sprints are needed?',
          answer: 6,
          unit: 'sprints',
          hints: [
            'Average velocity: (14 + 16 + 18) ÷ 3.',
            'The average is 16 points. Divide 96 by 16.',
          ],
          solution: 'Average velocity = (14 + 16 + 18) ÷ 3 = 48 ÷ 3 = 16 points. Sprints = 96 ÷ 16 = 6. It is a forecast. Update it after every sprint.',
          after: 'Six. And when the next sprint finishes, you recalculate. That is honest planning.',
        },
      },
      {
        check: {
          ask: 'A manager wants more points per sprint, so he asks the team to give bigger estimates. What happens to velocity as a forecast?',
          replies: [
            'It becomes more accurate',
            'It stops meaning anything: more points, but no more real work',
            'It speeds the project up',
            'Nothing changes',
          ],
          right: 1,
          why: 'Velocity measures a team’s own pace in its own units. Inflating the points raises the number, not the work done, and forecasts become useless.',
        },
      },
      {
        say: 'Now the part people skip: closing. A project is not over when the work stops. It is over when someone with authority says it is accepted.',
        board: {
          title: 'Closing a project',
          lines: [
            'Get formal acceptance of the deliverables',
            'Hand over: documents, keys, training',
            'Settle contracts and final payments',
            'Release the team and the equipment',
            'Hold a lessons-learned review; write it down',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why a lessons-learned review matters, and what makes it useful rather than a blame session.',
          look: ['lessons', 'next', 'blame', 'process', 'written', 'owner'],
          model: 'It captures what worked and what did not so the next project starts smarter. It helps when it looks at the process, not at blame, and when the lessons are written down and given an owner.',
        },
      },
      { say: 'One last point. Whatever method you use, the same basics hold: a clear goal, one owner per task, honest news early, and the customer in view.' },
      { say: 'A fixed budget with a flexible scope is a common compromise. You decide the money and the date, and trade features to meet them.' },
      { pause: 'Any questions? Last chance on this class. Ask about running a real project of your own.' },
    ],
    recap: [
      'Plan-driven fits known needs and costly change. Agile fits unclear needs and cheap change.',
      'Scrum works in short sprints from a ranked backlog, ending in a review and a retrospective.',
      'Average velocity over recent sprints forecasts how many sprints remain.',
      'Close with acceptance, handover, settled contracts, a released team and written lessons.',
    ],
    words: [
      { term: 'waterfall', means: 'planning the whole project first and doing it in order' },
      { term: 'agile', means: 'building in short rounds and adjusting from feedback' },
      { term: 'backlog', means: 'a ranked list of work wanted' },
      { term: 'sprint', means: 'a short, fixed round of work, usually one to four weeks' },
      { term: 'velocity', means: 'points of work a team finishes per sprint' },
      { term: 'retrospective', means: 'a team meeting about how to work better' },
      { term: 'lessons learned', means: 'a review that records what to repeat and what to change' },
    ],
    homework: {
      deed: 'Run a one-week sprint on a real goal of yours and hold a review',
      how: 'List ten tasks for a real goal, rank them, and pull in only what fits one week. Track them as To Do, Doing and Done on paper. At week’s end, write what you finished, your velocity in tasks, and one thing to change next week.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mgt303-5',
    title: 'Practice: scoping and breaking down a messy request',
    minutes: 14,
    goals: [
      'Turn a vague request into a scope statement with clear boundaries',
      'Build a WBS of nouns, with work packages one person can own',
      'Roll a WBS up into a budget and catch the usual gaps',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice: harder cases, until you can use the tools without looking at your notes.',
        board: {
          title: 'MGT 303 · Practice: scope and WBS',
          lines: [
            'A vague request becomes a scope statement',
            'The scope becomes a WBS of deliverables',
            'The WBS becomes a budget',
            'Then we hunt for what is missing',
          ],
        },
      },
      { say: 'Real requests never arrive tidy. Here is one from a manager: “We are moving the office to the new building. Make it happen. Keep it cheap.”' },
      { say: 'That is a wish, not a scope. Your first job is to ask questions until every line of a scope statement has an answer you can check.' },
      {
        say: 'These five questions turn almost any request into a scope. Ask them in the first meeting, and write the answers down while you are in the room.',
        board: {
          title: 'Five questions for any request',
          lines: [
            'What result do you want, and by when?',
            'What exactly will you receive at the end?',
            'What is NOT part of this?',
            'What is fixed: the date, the money or the features?',
            'Who says it is done, and how will they judge it?',
          ],
        },
      },
      { say: 'Worked case. The answers came back: 40 staff move on the weekend of May 16. Desks, computers and phones work Monday at 8. Budget $20,000.' },
      { say: 'Out of scope: new furniture for everyone, and moving the warehouse. The office manager signs off after a walk-through on Sunday evening.' },
      {
        say: 'Here is the scope that came out of that meeting. Every line can be checked by a stranger. Copy it.',
        board: {
          title: 'Scope: office move',
          lines: [
            'Objective: 40 staff working in the new office May 18, 8 AM',
            'Deliverables: furniture moved, network and phones live',
            'Out of scope: new furniture, the warehouse',
            'Fixed: the date. Budget cap: $20,000',
            'Accepted: office manager’s Sunday walk-through',
          ],
        },
      },
      { say: 'Notice the date is fixed and the money has a cap. When something goes wrong, you already know which side may move: the extras.' },
      {
        say: 'Now the WBS. Name things, not actions. “Network working” is a deliverable. “Call the cable company” is a task inside it.',
        board: {
          title: 'WBS: office move',
          lines: [
            '1 Move plan   1.1 Floor plan   1.2 Staff schedule',
            '2 Movers      2.1 Contract     2.2 Packed crates',
            '3 IT          3.1 Network      3.2 Desks wired',
            '4 New space   4.1 Furniture    4.2 Signs and keys',
            '5 Project management: meetings, reports, sign-off',
          ],
        },
      },
      { say: 'Notice box 5. Managing the project is work too. Beginners leave it out, and then the hours they spend on meetings and reports are paid for by nobody.' },
      {
        check: {
          ask: 'Which item belongs in a WBS as a work package?',
          replies: [
            'Work hard on the move',
            'Network tested in the new office',
            'The whole office move',
            'Try to keep costs low',
          ],
          right: 1,
          why: 'A work package is a concrete deliverable that one person can own and estimate. The whole move is the top box. The other two are wishes, not deliverables.',
        },
      },
      { say: 'How small is small enough? A common rule of thumb: a work package takes between 8 and 80 hours, and fits inside one reporting period.' },
      {
        solve: {
          title: 'Roll up the move budget',
          prompt: 'The office move work packages cost: move plan $1,200, movers $6,500, IT $3,800, new space $5,000 and project management $500. The sponsor wants a 15% contingency on top. What is the total budget in dollars?',
          answer: 19550,
          unit: 'dollars',
          accept: ['$19,550', '19550.00'],
          hints: [
            'Add the five work packages first.',
            'They add to $17,000. Fifteen percent of that is $2,550.',
          ],
          solution: 'Estimate = 1,200 + 6,500 + 3,800 + 5,000 + 500 = $17,000. Contingency = 0.15 × 17,000 = $2,550. Budget = 17,000 + 2,550 = $19,550, just under the $20,000 limit.',
          after: 'Under twenty thousand, barely. Now you know the room you have, before a single crate is packed.',
        },
      },
      {
        lab: {
          title: 'Finding the holes in a WBS',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has a WBS a new coordinator wrote for a charity fun run. Let’s find what is missing.',
          steps: [
            {
              do: 'Read the WBS',
              see: 'Boxes: 1 Route, 2 Runners signed up, 3 Water stations, 4 T-shirts. Under Route: 1.1 Map, 1.2 Permit. The race is on public streets.',
            },
            {
              do: 'Think about race day',
              ask: 'What is missing that the event cannot run without?',
              replies: ['A finish-line photo booth', 'First aid and safety cover', 'A second T-shirt color'],
              right: 1,
              why: 'A public race needs first aid and safety cover, and the city often requires a plan before it grants the permit. The others are nice extras.',
            },
            {
              do: 'Look at the bottom boxes',
              ask: '“Runners signed up” has no children. Is that a problem?',
              replies: ['Yes: sign-up page, payments and reminders are hidden in it', 'No: one box is always enough'],
              right: 0,
              why: 'It hides several pieces of work. Split it until each piece can be estimated and owned by one person.',
            },
            {
              do: 'Add the missing box',
              see: 'Rashid writes “5 Project management” at the end: meetings, budget tracking, volunteer briefings and the final report.',
            },
          ],
          record: 'In your own words: name two kinds of work beginners often leave out of a WBS.',
          after: 'Missing boxes are the most common reason a budget runs short. You found two in three minutes. That is the skill.',
        },
      },
      { say: 'One more trap. A WBS is about what you deliver, not when. Order and dates come next lesson, on the schedule. Do not mix them on one page.' },
      {
        check: {
          ask: 'A sponsor says the date is fixed and the money is fixed. A new need appears. What must give?',
          replies: [
            'Nothing; the team works harder',
            'Scope: drop or delay a lower-value feature',
            'Quality: skip testing quietly',
          ],
          right: 1,
          why: 'With time and cost locked, scope is the side left to move. Quietly cutting quality is the hidden fourth option, and it always costs more later.',
        },
      },
      {
        code: {
          title: 'Scope a vague request',
          kind: 'write',
          prompt: 'Your aunt asks you to “sort out the family reunion this summer.” Write 4 to 6 sentences of a scope: the result and date, two deliverables, one thing out of scope, and how she will accept it.',
          starter: 'I will sort out the reunion.',
          tests: [
            { name: 'Gives a date or month', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|\\d{1,2}/\\d{1,2})\\b' },
            { name: 'Names deliverables', uses: '\\b(deliverables?|venue|invitations?|menu|schedule|booking)\\b', flags: 'i' },
            { name: 'Says what is out of scope', uses: '\\b(out of scope|not include|will not|won’t|won\'t|not part)\\b', flags: 'i' },
            { name: 'Says how it is accepted', uses: '\\b(accept|approve|signs? off|agree|done when)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Start with the result and the date: “The goal is a one-day reunion for about 30 relatives on July 12.”',
            'Then list two deliverables, one thing you will not do, and how your aunt will approve it.',
          ],
          solution: 'The goal is a one-day reunion for about 30 relatives at a park on Saturday, July 12. The deliverables are a booked picnic shelter, invitations sent by June 1, and a potluck sign-up sheet. Travel and hotel rooms for out-of-town relatives are out of scope. The budget is $400 for the shelter and supplies. The reunion is done when my aunt approves the plan by May 15 and the day runs as scheduled.',
          review: 'The professor looks for a result with a date, concrete deliverables, a clear boundary and a way to accept it. Checkable beats grand.',
          after: 'That one paragraph will save you a dozen arguments in July. The out-of-scope line is doing most of the work.',
        },
      },
      {
        note: {
          prompt: 'Write the five questions you will ask the next time someone hands you a vague request.',
          example: 'What result, by when? What do I hand over? What is not included? What is fixed? Who says it is done, and how?',
        },
      },
      { pause: 'Any questions so far? Ask about your own WBS if you drew one for last homework.' },
      { say: 'In one line: ask until the scope is checkable, name deliverables not actions, include project management, and roll the pieces up into the budget.' },
    ],
    recap: [
      'Five questions turn a vague request into a scope: result and date, deliverables, exclusions, what is fixed, who accepts.',
      'A WBS names deliverables, not actions. Work packages are roughly 8 to 80 hours and have one owner.',
      'Include project management as its own box. It is real work and real cost.',
      'Roll the work packages up into the budget, then add a named contingency.',
    ],
    words: [
      { term: 'work package', means: 'the lowest box in a WBS: a deliverable one person can own and estimate' },
      { term: '8/80 rule', means: 'a rule of thumb that a work package should take 8 to 80 hours' },
      { term: 'acceptance criteria', means: 'the checks that decide whether a deliverable is done' },
      { term: 'roll-up', means: 'adding the costs of lower boxes to get the total for a higher one' },
      { term: 'sponsor', means: 'the person who pays for the project and has authority over it' },
    ],
    homework: {
      deed: 'Turn one vague request in your life into a scope and a costed WBS',
      how: '1. Pick a real, vague request you have been given or want to do: a reunion, a room makeover, a club event, a study plan.\n2. Answer the five questions on paper or in a document.\n3. Draw a WBS with three to five top boxes, including project management.\n4. Price each work package (money or hours) and add them up, plus a 10 to 15% contingency.\n5. Save the page. It takes about 30 minutes.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mgt303-6',
    title: 'Practice: float, the backward pass and crashing',
    minutes: 14,
    goals: [
      'Run a forward and a backward pass on a six-task network',
      'Find each task’s total float and the critical path',
      'Shorten a schedule by crashing or fast-tracking, and price it',
    ],
    steps: [
      {
        say: 'Today we go deeper into the schedule. You know the forward pass. Now you add the backward pass, which shows how late each task may run.',
        board: {
          title: 'MGT 303 · Practice: the schedule',
          lines: [
            'Forward pass: earliest start (ES), earliest finish (EF)',
            'Backward pass: latest start (LS), latest finish (LF)',
            'Total float = LS − ES',
            'Shortening a schedule: crash or fast-track',
          ],
        },
      },
      {
        say: 'Here is our worked network. Copy it. Durations are in working days.',
        board: {
          title: 'Network: six tasks',
          lines: [
            'A 4 days, none        B 6 days, after A',
            'C 3 days, after A     D 5 days, after B',
            'E 4 days, after C     F 2 days, after D and E',
          ],
        },
      },
      { say: 'Forward pass. A runs 0 to 4. B runs 4 to 10. C runs 4 to 7. D runs 10 to 15. E runs 7 to 11. F waits for the later of D and E, so 15 to 17.' },
      { say: 'The project finishes on day 17. Now walk back from the end. F must finish by 17, so it must start by 15. That is its latest start.' },
      {
        say: 'Going back, a task’s latest finish is the earliest of the latest starts of the tasks after it. Copy the table.',
        board: {
          title: 'Backward pass and float',
          lines: [
            'F: LF 17, LS 15     D: LF 15, LS 10     E: LF 15, LS 11',
            'B: LF 10, LS 4      C: LF 11, LS 8      A: LF 4, LS 0',
            'Float = LS − ES: A 0, B 0, C 4, D 0, E 4, F 0',
            'Critical path: A, B, D, F = 17 days',
          ],
        },
      },
      { say: 'Zero float means critical. C and E share a path, and they share its 4 days of float. If C uses 3, E has only 1 left.' },
      { say: 'That is the point people miss. Float belongs to the path, not to each task. Two small slips on one path add up.' },
      {
        check: {
          ask: 'In the network on the board, C slips 3 days and then E slips 2 days. What happens to the finish?',
          replies: [
            'Nothing; each had 4 days of float',
            'It moves 1 day, to day 18',
            'It moves 5 days, to day 22',
          ],
          right: 1,
          why: 'C and E share 4 days of float. Together they slip 5 days, one more than the path can absorb, so F starts a day late and the project ends on day 18.',
        },
      },
      {
        solve: {
          title: 'Float on your own',
          prompt: 'Tasks: J (2 days, none), K (5 days, after J), L (3 days, after J), M (4 days, after L), N (3 days, after K and M). How many days of total float does task K have?',
          answer: 2,
          unit: 'days',
          hints: [
            'Paths: J-K-N is 10 days; J-L-M-N is 12 days. N starts on day 9.',
            'K finishes at the earliest on day 7, but N does not need it until day 9.',
          ],
          solution: 'Forward: J 0–2, K 2–7, L 2–5, M 5–9, N starts at max(7, 9) = 9 and ends 12. Backward: N LS 9, so K’s LF is 9 and LS is 9 − 5 = 4. Float = LS − ES = 4 − 2 = 2 days.',
          after: 'Two days. And the critical path is J, L, M, N, at 12 days.',
        },
      },
      { say: 'Now the sponsor calls. She needs the project two days sooner. You have two standard tools, and both cost something.' },
      {
        say: 'Crashing buys time with money. Fast-tracking buys time with risk. Only work on the critical path is worth shortening.',
        board: {
          title: 'Shortening a schedule',
          lines: [
            'Crash: add people or overtime to a critical task',
            'Crash cost per day = (crash cost − normal cost) ÷ days saved',
            'Crash the cheapest day first, then re-check the path',
            'Fast-track: overlap tasks that were in sequence (more risk)',
          ],
        },
      },
      {
        solve: {
          title: 'Price a crash',
          prompt: 'Task D normally takes 5 days and costs $4,000. With overtime it can take 3 days for $5,800. What is the crash cost per day saved, in dollars?',
          answer: 900,
          unit: 'dollars a day',
          accept: ['$900'],
          hints: [
            'Extra cost = 5,800 − 4,000. Days saved = 5 − 3.',
            'The extra cost is $1,800 over 2 days.',
          ],
          solution: 'Extra cost = 5,800 − 4,000 = $1,800. Days saved = 5 − 3 = 2. Crash cost per day = 1,800 ÷ 2 = $900 a day.',
          after: 'Nine hundred a day. Compare that with the other critical tasks and buy the cheapest day first.',
        },
      },
      { say: 'Watch out after each day you buy. When the critical path gets shorter, another path may become critical. Then crashing the old one stops helping.' },
      {
        check: {
          ask: 'To save two days, a manager proposes crashing task C in our network. Is that a good idea?',
          replies: [
            'Yes; any shorter task helps',
            'No; C has 4 days of float, so the finish does not move',
            'Yes, if overtime is cheap',
          ],
          right: 1,
          why: 'C is not critical. Shortening it only adds float. The money must go to A, B, D or F.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between crashing and fast-tracking, and say what each one costs.',
          look: ['money', 'risk', 'overlap', 'people', 'critical'],
          model: 'Crashing adds people or overtime to a critical task, so it costs money. Fast-tracking overlaps tasks that were meant to run one after another, so it costs risk and maybe rework. Both only help on the critical path.',
        },
      },
      { say: 'In real offices this math runs inside a scheduling program like Microsoft Project or Smartsheet.' },
      { say: 'Knowing it by hand lets you catch the tool when it is fed bad data, like a missing link between two tasks.' },
      { pause: 'Any questions so far? The backward pass trips most people the first time, so ask now.' },
      { say: 'In one line: pass forward, pass back, float is late start minus early start, and only buy time on the critical path, the cheapest day first.' },
    ],
    recap: [
      'The backward pass gives latest start and finish. Total float = LS − ES. Zero float means critical.',
      'Float is shared along a path. Two slips on the same path add up.',
      'Crash cost per day = (crash cost − normal cost) ÷ days saved. Buy the cheapest critical day first.',
      'Fast-tracking overlaps tasks: no extra money, but more risk of rework.',
    ],
    words: [
      { term: 'backward pass', means: 'working back from the end date to find each task’s latest start and finish' },
      { term: 'total float', means: 'how long a task can slip without delaying the project; LS minus ES' },
      { term: 'crashing', means: 'shortening a critical task by adding people or overtime, at extra cost' },
      { term: 'fast-tracking', means: 'overlapping tasks that were planned in sequence, at extra risk' },
      { term: 'near-critical path', means: 'a path with little float that can become critical after a change' },
    ],
    homework: {
      deed: 'Run a forward and backward pass on a real plan and find its float',
      how: '1. Take the network you drew in lesson 2, or list six to eight tasks for a real plan of yours with durations and predecessors.\n2. On paper or in a spreadsheet, write ES, EF, LS, LF and float for each task.\n3. Circle the critical path.\n4. Write one sentence: if you had to finish two days sooner, which task would you shorten, and how?\n5. Keep the page. It takes about 30 minutes.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mgt303-7',
    title: 'Practice: tracking cost and progress with earned value',
    minutes: 14,
    goals: [
      'Compute planned value, earned value and actual cost for a project',
      'Read CPI and SPI to say if a project is over budget or late',
      'Forecast the final cost with EAC = BAC ÷ CPI',
    ],
    steps: [
      {
        say: 'Halfway through a project, someone always asks: are we on track? “We spent half the money” does not answer it. Today you learn the tool that does.',
        board: {
          title: 'MGT 303 · Practice: earned value',
          lines: [
            'PV: the value of work planned by now',
            'EV: the value of work actually done',
            'AC: what you actually spent',
            'Then two ratios and one forecast',
          ],
        },
      },
      { say: 'Earned value management is a standard method. The U.S. government requires it on many large contracts.' },
      { say: 'You will meet it in construction, defense and IT. Simple versions work for a small project in a spreadsheet.' },
      {
        say: 'The idea is to measure work in dollars. Each task is worth its budget. When it is done, you have earned that value, whatever it really cost.',
        board: {
          title: 'The three numbers',
          lines: [
            'BAC = budget at completion (the whole budget)',
            'PV = budget of the work scheduled by today',
            'EV = budget of the work finished by today',
            'AC = actual cost of the work finished by today',
          ],
        },
      },
      { say: 'Worked case. A website project has a $40,000 budget over 8 weeks, spent evenly. At the end of week 4 the plan said half would be done. PV is $20,000.' },
      { say: 'But only 40 percent of the work is really finished. EV = 40% of 40,000 = $16,000. The invoices so far add up to $20,000. That is AC.' },
      {
        say: 'Now the two ratios. Above 1 is good. Below 1 is trouble. Copy the formulas and the worked numbers.',
        board: {
          title: 'Indexes and forecast',
          lines: [
            'CPI = EV ÷ AC = 16,000 ÷ 20,000 = 0.8',
            'SPI = EV ÷ PV = 16,000 ÷ 20,000 = 0.8',
            'CPI 0.8: each $1 spent buys 80 cents of work',
            'EAC = BAC ÷ CPI = 40,000 ÷ 0.8 = $50,000',
          ],
        },
      },
      { say: 'So this project is over budget and behind schedule. If nothing changes, it will cost about $50,000, ten thousand more than planned.' },
      { say: 'Notice it is week 4 of 8. There is still time to act. That is the whole value of the method: early warning.' },
      {
        check: {
          ask: 'A project has EV $30,000, AC $25,000 and PV $36,000. Which is true?',
          replies: [
            'Under budget and ahead of schedule',
            'Under budget but behind schedule',
            'Over budget and behind schedule',
            'Over budget but ahead of schedule',
          ],
          right: 1,
          why: 'CPI = 30,000 ÷ 25,000 = 1.2, so each dollar buys more work than planned. SPI = 30,000 ÷ 36,000 = 0.83, so less work is done than planned by now.',
        },
      },
      {
        solve: {
          title: 'The cost index',
          prompt: 'A kitchen remodel has a budget (BAC) of $60,000. By today the work finished is worth $27,000 (EV), and the actual cost so far is $30,000 (AC). What is the CPI? Give two decimal places.',
          answer: 0.9,
          tolerance: 0.005,
          accept: ['0.90', '.9', '.90'],
          hints: [
            'CPI = EV ÷ AC.',
            '27,000 ÷ 30,000.',
          ],
          solution: 'CPI = EV ÷ AC = 27,000 ÷ 30,000 = 0.90. Each dollar spent has bought 90 cents of planned work.',
          after: 'Point nine. Not a disaster yet, but now you know before the money runs out.',
        },
      },
      {
        solve: {
          title: 'Forecast the final cost',
          prompt: 'Same remodel: BAC $60,000 and CPI 0.90. If the cost performance continues, what is the estimate at completion (EAC = BAC ÷ CPI), in dollars? Round to the nearest dollar.',
          answer: 66667,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$66,667', '66666.67', '66,666.67'],
          hints: [
            'Divide 60,000 by 0.9.',
            '60,000 ÷ 0.9 is a little over 66,600.',
          ],
          solution: 'EAC = BAC ÷ CPI = 60,000 ÷ 0.9 = $66,667 (rounded). The project is heading about $6,667 over budget unless something changes.',
          after: 'That is the number your sponsor wants on page one of the status report.',
        },
      },
      { say: 'The common mistakes. People use percent of money spent as percent done. Or they give credit for work that is “90 percent done” for three weeks.' },
      {
        say: 'Simple crediting rules stop the second mistake. Pick one for the whole project and stick to it.',
        board: {
          title: 'Crediting rules',
          lines: [
            '0/100: no value until the task is finished',
            '50/50: half on start, half on finish',
            'Use small work packages so credit is honest',
            'Check: is EV based on work done, not money spent?',
          ],
        },
      },
      {
        lab: {
          title: 'Reading an earned value chart',
          at: 2,
          intro: 'Come to the project wall. Delphine has three lines plotted on one chart: PV, EV and AC, by week. Let’s read what they say.',
          steps: [
            {
              do: 'Find week 6',
              see: 'At week 6, PV is $30,000, EV is $27,000 and AC is $33,000. The AC line is the highest, the EV line the lowest.',
            },
            {
              do: 'Compare EV with AC',
              ask: 'EV is below AC. What does that mean?',
              replies: ['Over budget for the work done', 'Ahead of schedule', 'Under budget'],
              right: 0,
              why: 'You have spent $33,000 to get $27,000 of work. CPI = 27 ÷ 33 ≈ 0.82, below 1.',
            },
            {
              do: 'Compare EV with PV',
              ask: 'EV is below PV. What does that mean?',
              replies: ['Ahead of schedule', 'Behind schedule', 'On budget'],
              right: 1,
              why: 'Less work is finished than planned by week 6. SPI = 27 ÷ 30 = 0.9.',
            },
            {
              do: 'Ask what to do',
              see: 'Delphine circles the biggest-cost task behind the gap: rework on the database. She adds it to the issue log with an owner and a date.',
            },
          ],
          record: 'In your own words: why can a project look fine on money spent and still be in trouble?',
          after: 'The numbers do not fix anything. They point at where to look, early enough to act.',
        },
      },
      { say: 'One more: cost variance is EV minus AC, in dollars. In our website case it is 16,000 minus 20,000, which is minus $4,000. Negative means over budget.' },
      {
        note: {
          prompt: 'Write the four formulas, CPI, SPI, CV and EAC, and one sentence on what each tells a sponsor.',
          example: 'CPI = EV ÷ AC: value per dollar. SPI = EV ÷ PV: pace against plan. CV = EV − AC: dollars over or under. EAC = BAC ÷ CPI: likely final cost.',
        },
      },
      {
        check: {
          ask: 'A manager reports, “We have spent 60% of the budget, so we are 60% done.” What is wrong?',
          replies: [
            'Nothing; spending tracks progress',
            'Money spent is AC, not work done; progress is EV',
            'He should report hours instead of dollars',
          ],
          right: 1,
          why: 'Spending tells you AC. Work finished, valued at its budget, is EV. A team can spend 60% and finish 40%, which is exactly the trouble EV exists to catch.',
        },
      },
      { pause: 'Any questions so far? Ask me about PV and EV if they still blur together.' },
      { say: 'In one line: measure work done in budget dollars, compare it with plan and with spending, and forecast the end before it arrives.' },
    ],
    recap: [
      'PV is work planned by now, EV is work done, AC is money spent, all in dollars.',
      'CPI = EV ÷ AC and SPI = EV ÷ PV. Below 1 means over budget or behind schedule.',
      'EAC = BAC ÷ CPI forecasts the final cost if performance continues. CV = EV − AC.',
      'Credit work honestly with a fixed rule, like 0/100 or 50/50, on small work packages.',
    ],
    words: [
      { term: 'earned value (EV)', means: 'the budgeted value of the work actually finished' },
      { term: 'planned value (PV)', means: 'the budgeted value of the work scheduled to be done by now' },
      { term: 'actual cost (AC)', means: 'the money really spent on the work done so far' },
      { term: 'CPI', means: 'cost performance index, EV ÷ AC; below 1 is over budget' },
      { term: 'SPI', means: 'schedule performance index, EV ÷ PV; below 1 is behind schedule' },
      { term: 'EAC', means: 'estimate at completion, a forecast of the final cost' },
    ],
    homework: {
      deed: 'Compute CPI, SPI and EAC for a real plan of yours in a spreadsheet',
      how: '1. Take a real plan you are partway through: a course, a savings goal, a home project, a club task.\n2. In a free spreadsheet (Google Sheets or similar), list five to eight tasks with a budget each, in dollars or hours.\n3. Fill in PV (planned by today), EV (finished, 0/100 rule) and AC (actually spent).\n4. Compute CPI, SPI and EAC with formulas.\n5. Write two sentences: are you on track, and what will you change? Save the sheet.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mgt303-8',
    title: 'Practice: user stories, estimates and burndown',
    minutes: 13,
    goals: [
      'Write a user story with acceptance criteria that a team can build',
      'Estimate stories by relative size, as in planning poker',
      'Read a burndown chart and say whether a sprint is on track',
    ],
    steps: [
      {
        say: 'Last unit you planned a sprint at the wall. Today you practice the pieces that make sprints work: good stories, honest sizes and a burndown chart.',
        board: {
          title: 'MGT 303 · Practice: agile craft',
          lines: [
            'User stories with acceptance criteria',
            'Relative estimates: story points, planning poker',
            'Burndown charts',
            'Kanban and WIP limits',
          ],
        },
      },
      {
        say: 'A user story says who wants something, what, and why. The why matters most. It lets the team find a cheaper way to give the same value.',
        board: {
          title: 'A user story',
          lines: [
            'As a <type of user>, I want <goal>, so that <reason>',
            'As a shopper, I want to save my cart,',
            '  so that I can finish buying on my phone later',
            'Accepted when: given a saved cart, when I log in on',
            '  my phone, then I see the same items',
          ],
        },
      },
      { say: 'The acceptance criteria are the given, when, then lines. They turn “save my cart” into something a tester can check with a yes or a no.' },
      { say: 'The most common mistake is a story with no user in it, like “build the database.” That is a task. Ask who gets value from it, and write that.' },
      {
        say: 'Good stories pass a checklist called INVEST. Copy it. If a story fails a letter, rewrite it or split it.',
        board: {
          title: 'INVEST',
          lines: [
            'Independent   Negotiable   Valuable',
            'Estimable     Small        Testable',
            'Too big? Split by user, by step or by rule',
            'Not testable? Add given, when, then',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best user story?',
          replies: [
            'Build the database tables',
            'As a member, I want a reminder the day before class, so that I do not miss it',
            'Make the app better and faster',
          ],
          right: 1,
          why: 'It names the user, the goal and the reason, and it can be tested. The first is a technical task with no user. The third is a wish.',
        },
      },
      {
        code: {
          title: 'Write a user story',
          kind: 'write',
          prompt: 'A library wants its app to let members renew books. Write one user story in the “As a …, I want …, so that …” form, then one acceptance criterion as given, when, then.',
          starter: 'Renew books feature.',
          tests: [
            { name: 'Uses “As a”', uses: '\\bAs an? \\w+', flags: 'i' },
            { name: 'Uses “I want”', uses: '\\bI want\\b', flags: 'i' },
            { name: 'Uses “so that”', uses: '\\bso that\\b', flags: 'i' },
            { name: 'Has given, when and then', uses: '\\bgiven\\b[\\s\\S]*\\bwhen\\b[\\s\\S]*\\bthen\\b', flags: 'i' },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Start with the member: “As a library member, I want to renew a book in the app, so that …”',
            'Then the check: “Given a book due in three days with no holds, when I tap Renew, then the due date moves forward.”',
          ],
          solution: 'As a library member, I want to renew a borrowed book in the app, so that I can keep reading without a trip to the desk.\n\nGiven a book that is due in three days and has no holds, when I tap Renew, then the due date moves forward by three weeks and I see the new date.',
          review: 'The professor looks for a real user, a goal, a reason, and an acceptance check a tester could run with a clear yes or no.',
          after: 'A tester could check that in one minute. That is what makes a story buildable.',
        },
      },
      { say: 'Fixing a bad story is cheap now and costly later. Five minutes on the wording saves a day of building the wrong thing.' },
      { say: 'Now sizing. People are poor at guessing hours, but fair at comparing. Is this story bigger or smaller than that one? Story points use that.' },
      { say: 'In planning poker, everyone picks a card at once from a scale like 1, 2, 3, 5, 8, 13. Showing them together stops one loud voice from anchoring all.' },
      { say: 'If the cards differ widely, the highest and the lowest explain their thinking. Then everyone votes again.' },
      {
        check: {
          ask: 'In planning poker, one developer shows 2 and another shows 13 for the same story. What should happen next?',
          replies: [
            'Average them and move on',
            'Both explain their thinking, then the team votes again',
            'The most senior person decides',
          ],
          right: 1,
          why: 'A big gap means people understand the story differently. Talking it out finds the hidden work or the shortcut. Averaging hides the disagreement.',
        },
      },
      {
        say: 'A burndown chart shows the points left in a sprint, day by day. A straight ideal line runs from the total down to zero. The real line is drawn daily.',
        board: {
          title: 'Burndown: reading it',
          lines: [
            '10-day sprint, 40 points committed',
            'Ideal: 40 ÷ 10 = 4 points burned a day',
            'Day 6 ideal remaining: 40 − 6 × 4 = 16',
            'Real line above ideal = behind; below = ahead',
            'Flat for days = blocked work or work not split small',
          ],
        },
      },
      {
        solve: {
          title: 'Catching up',
          prompt: 'A 10-day sprint started with 40 points. After day 6, 22 points remain. How many points a day must the team finish over the last 4 days to end at zero?',
          answer: 5.5,
          tolerance: 0.01,
          unit: 'points a day',
          hints: [
            'Days left: 10 − 6 = 4.',
            'Divide the 22 points left by 4 days.',
          ],
          solution: 'Days left = 10 − 6 = 4. Needed pace = 22 ÷ 4 = 5.5 points a day, against 3 a day so far (18 points in 6 days). That is a big jump, so the honest move is to talk to the product owner about dropping a story.',
          after: 'Five and a half a day. When the needed pace is far above the past pace, trim scope early, not on the last day.',
        },
      },
      {
        lab: {
          title: 'A Kanban board with WIP limits',
          at: 2,
          intro: 'Come to the project wall. Delphine has turned part of it into a Kanban board for the support team. Watch what the limits do.',
          steps: [
            {
              do: 'Read the columns',
              see: 'Columns: To Do, Doing (limit 3), Review (limit 2), Done. Doing holds 3 cards. Review holds 2. Twelve cards wait in To Do.',
            },
            {
              do: 'A developer finishes a card',
              ask: 'Review is full at its limit of 2. What should she do next?',
              replies: ['Start a new card from To Do', 'Help review a card so work can flow', 'Put the card in Review anyway'],
              right: 1,
              why: 'The WIP limit says the jam is in Review. Starting new work would only pile up more half-done cards. Helping finish is the point.',
            },
            {
              do: 'Count finished cards',
              see: 'Over two weeks, 18 cards reached Done. Delphine writes “throughput: 9 cards a week” at the top of the board.',
            },
            {
              do: 'Forecast the queue',
              ask: 'Twelve cards wait in To Do. At 9 a week, about how long to clear them, if nothing new arrives?',
              replies: ['About 1 week', 'About 1.3 weeks', 'About 3 weeks'],
              right: 1,
              why: '12 ÷ 9 ≈ 1.3 weeks. Kanban teams forecast from throughput, just as Scrum teams forecast from velocity.',
            },
          ],
          record: 'In your own words: why does limiting work in progress make a team finish more, not less?',
          after: 'Stop starting, start finishing. That one line is the heart of Kanban.',
        },
      },
      {
        explain: {
          ask: 'Explain how a burndown chart warns a team early, and what they should do when it does.',
          look: ['ideal', 'above', 'behind', 'scope', 'product owner', 'blocked'],
          model: 'Each day the real line is compared with the ideal line. If it stays above, the team is behind, and a flat line shows blocked work. They should raise it at the daily check-in and agree with the product owner to trim scope early.',
        },
      },
      { say: 'One warning. Story points belong to one team. Never compare two teams by their points. Each team sizes in its own units.' },
      { pause: 'Any questions so far? Ask about stories from your own work or school if you like.' },
      { say: 'In one line: write stories with a who, what and why plus a test, size them by comparison, and watch the burndown every day, not on the last one.' },
    ],
    recap: [
      'A user story: As a user, I want a goal, so that a reason. Add given, when, then to make it testable.',
      'INVEST checks a story. Planning poker sizes it by comparison and surfaces disagreement.',
      'A burndown line above the ideal means behind. Act early: unblock or trim scope.',
      'Kanban limits work in progress and forecasts from throughput.',
    ],
    words: [
      { term: 'user story', means: 'a short need written as who wants what, and why' },
      { term: 'given, when, then', means: 'a form for acceptance checks: the setup, the action, the result' },
      { term: 'story point', means: 'a unit of relative size for work, not hours' },
      { term: 'planning poker', means: 'a team estimate where everyone shows a card at once' },
      { term: 'burndown chart', means: 'a chart of work left in a sprint, day by day' },
      { term: 'WIP limit', means: 'the most cards allowed in a column at one time' },
      { term: 'throughput', means: 'how many items a team finishes in a period' },
    ],
    homework: {
      deed: 'Write five user stories for a real need and track one week on a board',
      how: '1. Pick a real need: a club website, a family chore system, a study app you wish existed.\n2. Write five user stories in the As a, I want, so that form, each with one given, when, then check.\n3. Size them 1, 2, 3, 5 or 8 by comparing them with each other.\n4. Set up a free board (Trello, or sticky notes on a wall) with To Do, Doing (limit 2) and Done for your own week of tasks, and photograph it each day.\n5. Save the stories and the photos.',
      link: 'https://www.atlassian.com/agile/project-management/user-stories',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mgt303-9',
    title: 'On the job: the charter and the kickoff',
    minutes: 14,
    goals: [
      'Write a project charter from a manager’s request',
      'Assign roles with a RACI chart, one Accountable per row',
      'Open a project with a kickoff meeting and a clear follow-up email',
    ],
    steps: [
      {
        say: 'This unit is the job itself. Each lesson is a real case, done the way paid project managers do it today. We follow one project for four lessons.',
        board: {
          title: 'MGT 303 · On the job: the kickoff',
          lines: [
            'The case: a dental clinic’s text reminders',
            'The project charter',
            'Roles: the RACI chart',
            'The kickoff meeting and its email',
          ],
        },
      },
      { say: 'Here is the request. Dr. Okafor runs a dental clinic with three dentists. Too many patients miss appointments. About one in eight, she says.' },
      { say: 'She wants text message reminders instead of front-desk phone calls, live by September 1. She has $15,000. You are hired to manage it.' },
      {
        say: 'Before any work, you write a charter. It is short, often one or two pages. Once the sponsor signs it, the project exists and you have authority.',
        board: {
          title: 'The project charter',
          lines: [
            'Purpose and measurable objectives',
            'High-level scope, milestones and budget',
            'Key risks, assumptions and stakeholders',
            'The project manager named, and their authority',
            'The sponsor’s signature',
          ],
        },
      },
      { say: 'Objectives must be measurable. “Fewer no-shows” is a hope. “Cut missed appointments from 12% to 6% within three months of launch” is an objective.' },
      {
        check: {
          ask: 'Which charter objective is best?',
          replies: [
            'Improve the patient experience',
            'Reduce missed appointments from 12% to 6% within three months of go-live',
            'Use the newest texting technology',
          ],
          right: 1,
          why: 'It has a baseline, a target and a date, so everyone will know at the end whether it worked. The others cannot be measured or are not goals at all.',
        },
      },
      { say: 'Now the standard that shapes this project. In the U.S., patient information is protected by HIPAA. A text reminder holds health data, however small.' },
      { say: 'So the texting vendor must sign a business associate agreement with the clinic before it touches patient data.' },
      { say: 'And the messages should say little: a day, a time and a phone number. Never the treatment.' },
      { say: 'The clinic’s privacy officer goes on the stakeholder list now, not after launch. The clinic should also get each patient’s consent to texts.' },
      {
        check: {
          ask: 'When should the clinic’s privacy officer first be involved in the text reminder project?',
          replies: [
            'After launch, to review any complaints',
            'At the start, as a stakeholder who shapes the scope',
            'Never; texting is not a privacy matter',
          ],
          right: 1,
          why: 'Privacy rules change what you may build and which vendor you may hire. Learning that after launch means rework. A lawyer or privacy officer confirms the details.',
        },
      },
      {
        say: 'Next, who does what. A RACI chart lists the work down the side and the people across the top. Each cell gets one letter.',
        board: {
          title: 'RACI',
          lines: [
            'R: Responsible, does the work',
            'A: Accountable, owns the result; exactly one per row',
            'C: Consulted, asked before (two-way)',
            'I: Informed, told after (one-way)',
          ],
        },
      },
      {
        lab: {
          title: 'Filling in a RACI chart',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has a blank RACI chart for the clinic project. Let’s fill in a few rows.',
          steps: [
            {
              do: 'Read the people',
              see: 'Across the top: Dr. Okafor (sponsor), you (project manager), Lena (office manager), the vendor, and Sam (privacy officer).',
            },
            {
              do: 'Row: choose the vendor',
              ask: 'Who should be Accountable for choosing the texting vendor?',
              replies: ['Dr. Okafor, who pays and signs the contract', 'Everyone, equally', 'The vendor itself'],
              right: 0,
              why: 'One person owns each decision. The sponsor signs, so she is A. You run the comparison (R), Sam and Lena are C.',
            },
            {
              do: 'Row: message wording',
              ask: 'Lena writes the text wording; Sam, the privacy officer, reviews it and asks for changes first. Which letter is Sam?',
              replies: ['I', 'C', 'R'],
              right: 1,
              why: 'Sam is asked before the wording is final, and his answer can change it. That is Consulted.',
            },
            {
              do: 'Count the A’s',
              see: 'Rashid runs his finger down the chart. One row, “Train front desk,” has two A’s: Lena and you. He circles it and asks you to pick one.',
            },
          ],
          record: 'In your own words: why must every row have exactly one Accountable person?',
          after: 'Two owners means no owner. When it goes wrong, each thinks the other had it. One A per row prevents that.',
        },
      },
      {
        say: 'Then the kickoff meeting. Thirty to sixty minutes, everyone on the RACI. You leave with shared goals, named owners and the next dates.',
        board: {
          title: 'Kickoff agenda (45 min)',
          lines: [
            'Why we are doing this: the sponsor, 5 min',
            'Objectives, scope and what is out: 10 min',
            'Milestones and roles (RACI): 15 min',
            'Risks and how we will communicate: 10 min',
            'Questions, decisions, next steps: 5 min',
          ],
        },
      },
      { say: 'Rashid’s rule: the same day, send a short email with decisions, owners and dates. People remember a meeting differently. The email is the record.' },
      {
        code: {
          title: 'The kickoff follow-up email',
          kind: 'write',
          prompt: 'Write the follow-up email after the clinic kickoff: a subject line, the objective with its number and date, two decisions or owners, and the next meeting. 5 to 9 sentences.',
          starter: 'Hi all, thanks for coming. Talk soon.',
          tests: [
            { name: 'Has a subject line', uses: '^Subject:', flags: 'im' },
            { name: 'States the objective with a percent', uses: '\\d+\\s?(%|percent)', flags: 'i' },
            { name: 'Names an owner', uses: '\\b(owns?|owner|will|responsible)\\b', flags: 'i' },
            { name: 'Gives a date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday)\\b' },
            { name: 'Mentions the next meeting', uses: '\\bnext (meeting|check-in|call|status)\\b', flags: 'i' },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Open with “Subject: Text reminders kickoff: decisions and next steps” on its own line.',
            'Then the objective with 12% to 6%, who owns the vendor choice and the privacy review, and the date of the next meeting.',
          ],
          solution: 'Subject: Text reminders kickoff: decisions and next steps\n\nHi all, thank you for a useful kickoff today. Our objective is to cut missed appointments from 12% to 6% within three months of going live on September 1. Dr. Okafor will choose the texting vendor by June 20, and I will send her a comparison of three vendors by June 13. Sam owns the privacy review of the message wording. Lena will list which patients have agreed to receive texts. Our next meeting is Thursday, June 12, at 8 AM. Please reply by Friday if anything here is wrong.',
          review: 'The professor looks for a subject line, a measurable objective, named owners with dates, the next meeting, and an invitation to correct the record.',
          after: 'That email will be quoted back to you in a month, and you will be glad you wrote it.',
        },
      },
      {
        note: {
          prompt: 'List the five parts of a charter, and write one measurable objective for a project you care about.',
          example: 'Purpose and objectives, scope and milestones, risks and stakeholders, the PM and authority, the signature. Objective: raise our club’s attendance from 15 to 25 by March.',
        },
      },
      { pause: 'Any questions so far? Ask about charters or RACI charts from your own work if you have seen them.' },
      { say: 'In one line: a signed charter, a measurable objective, one Accountable per row, and a same-day email that becomes the record.' },
    ],
    recap: [
      'A charter authorizes the project: purpose, measurable objectives, scope, milestones, budget, risks, the PM and a signature.',
      'Rules shape scope. In the U.S., health data falls under HIPAA, so the privacy officer joins at the start.',
      'A RACI chart names who is Responsible, Accountable, Consulted and Informed, with one A per row.',
      'Run a timed kickoff and send the decisions, owners and dates by email the same day.',
    ],
    words: [
      { term: 'project charter', means: 'a short document that authorizes a project and names its manager' },
      { term: 'RACI chart', means: 'a grid of who is Responsible, Accountable, Consulted and Informed' },
      { term: 'kickoff meeting', means: 'the first meeting of the whole project team and key stakeholders' },
      { term: 'HIPAA', means: 'the U.S. law that protects patients’ health information' },
      { term: 'business associate agreement', means: 'a HIPAA contract a vendor signs before handling patient data' },
      { term: 'baseline', means: 'the starting measure an objective is compared against' },
    ],
    homework: {
      deed: 'Write a one-page charter and a RACI chart for a real group task',
      how: '1. Pick a real task in a group you belong to: a club event, a shared trip, a family project, a work task.\n2. Write a one-page charter: purpose, one measurable objective, scope and what is out, three milestones with dates, a budget, two risks, and who the sponsor is.\n3. Draw a RACI chart with four to six rows. Check that each row has exactly one A.\n4. If the group agrees, share it with them. Save the page either way.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mgt303-10',
    title: 'On the job: status reports and bad news',
    minutes: 13,
    goals: [
      'Write a weekly status report with a red, amber or green rating',
      'Tell a sponsor bad news early, with options and a recommendation',
      'Use an issue log, and tell an issue from a risk',
    ],
    steps: [
      {
        say: 'Late July on the clinic project. Things went wrong, as they do. Today you learn the most important habit of the job: honest status, sent on time.',
        board: {
          title: 'MGT 303 · On the job: status',
          lines: [
            'The weekly status report',
            'Red, amber, green',
            'Bad news: early, with options',
            'Issue log versus risk register',
          ],
        },
      },
      { say: 'Here is the news. The texting vendor says its link to the clinic’s scheduling software will be two weeks late. That link is on the critical path.' },
      { say: 'Your plan had 4 days of contingency on that path. Two weeks is 10 working days. The September 1 launch is now at risk.' },
      {
        say: 'A status report fits on one screen. The sponsor reads the top line and stops if it is green. So the top line must be true.',
        board: {
          title: 'Weekly status report',
          lines: [
            'Overall: Red / Amber / Green, and one sentence why',
            'Done this week; planned next week',
            'Schedule and budget against plan',
            'Top risks and issues, each with an owner',
            'Decisions needed, from whom, by when',
          ],
        },
      },
      {
        say: 'The colors need fixed meanings, agreed at kickoff, or everyone reads them differently.',
        board: {
          title: 'RAG ratings',
          lines: [
            'Green: on track; no help needed',
            'Amber: at risk; we have a plan to recover',
            'Red: will miss a target without a decision',
            'Never green last week and red today with no warning',
          ],
        },
      },
      {
        check: {
          ask: 'The launch will slip unless the sponsor approves extra money or a later date. Which color is honest?',
          replies: [
            'Green, so the sponsor stays calm',
            'Amber, since the team is working hard',
            'Red, because a decision is needed to hit the target',
          ],
          right: 2,
          why: 'Red means the target will be missed without a decision from above. Calling it amber or green delays that decision, and every week of delay shrinks the options.',
        },
      },
      { say: 'Projects drift into “watermelon” status: green outside, red inside. It happens when people fear the messenger gets shot. Do not let it be you.' },
      { say: 'Rashid takes bad news calmly. That is a manager’s skill too. If you punish bad news, you only stop hearing it.' },
      {
        say: 'Bad news to a sponsor has a shape. Never bring only a problem. Bring the facts, the options with their costs, and what you recommend.',
        board: {
          title: 'Bad news, in order',
          lines: [
            'What happened, in one or two plain sentences',
            'Impact on date, cost, scope or quality',
            'Options, each with its cost',
            'Your recommendation and the decision needed by when',
          ],
        },
      },
      { say: 'Your options here. One: launch September 15, no extra cost. Two: pay the vendor $3,000 to add a developer and keep September 1.' },
      { say: 'Three: launch September 1 with reminders by email only, then add texts on the 15th. You recommend three: it keeps the date and costs nothing extra.' },
      {
        code: {
          title: 'A red status email',
          kind: 'write',
          prompt: 'Write the email to Dr. Okafor: status red, what happened, the impact, the three options with their costs, your recommendation, and the decision you need with a date. 6 to 10 sentences.',
          starter: 'Hi Dr. Okafor, small hiccup, nothing to worry about.',
          tests: [
            { name: 'Says the status is red', uses: '\\bred\\b', flags: 'i' },
            { name: 'Names the vendor delay', uses: '\\b(vendor|delay|late|two weeks)\\b', flags: 'i' },
            { name: 'Gives options', uses: '\\boptions?\\b', flags: 'i' },
            { name: 'Gives a cost in dollars', uses: '\\$\\s?\\d' },
            { name: 'Recommends one', uses: '\\b(recommend|suggest|propose)\\b', flags: 'i' },
            { name: 'Asks for a decision by a date', uses: '\\b(decision|decide|approve)\\b[\\s\\S]*\\b(by|before)\\b', flags: 'i' },
            { name: 'Does not say there is nothing to worry about', lacks: 'nothing to worry|small hiccup', flags: 'i' },
            { name: '6 to 10 sentences', sentences: [6, 10] },
          ],
          hints: [
            'Start with the color and the reason: “Status is red: the vendor’s link to our scheduling software will be two weeks late.”',
            'Then the impact on September 1, the three options with costs, your recommendation, and “I need your decision by Friday, August 1.”',
          ],
          solution: 'Hi Dr. Okafor,\n\nStatus is red this week: the vendor’s link to our scheduling software will be two weeks late. Our plan had four days of reserve, so the September 1 launch will slip unless we decide something. There are three options. First, launch on September 15 at no extra cost. Second, pay the vendor $3,000 for another developer and keep September 1. Third, launch September 1 with email reminders only and add texts on September 15, at no extra cost. I recommend the third option because it keeps the date and the budget. I need your decision by Friday, August 1, so the vendor can plan.\n\nThanks,\nAlex',
          review: 'The professor looks for an honest color in the first line, facts before feelings, options with costs, one clear recommendation, and a dated decision request.',
          after: 'Short, calm and complete. A sponsor can decide from that in two minutes.',
        },
      },
      {
        say: 'Last, the issue log. A risk might happen. An issue has happened. The vendor delay began as a risk on your register. Today it moves to the issue log.',
        board: {
          title: 'Issue log, one row',
          lines: [
            'Issue: vendor link two weeks late (raised Jul 29)',
            'Impact: launch date; critical path',
            'Owner: project manager',
            'Action: sponsor decision by Aug 1; replan by Aug 4',
            'Status: open',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs on the issue log rather than the risk register?',
          replies: [
            'The front-desk manager might go on leave in August',
            'The test server crashed yesterday and is still down',
            'Patients may not opt in to texts',
          ],
          right: 1,
          why: 'The crash has already happened, so it is an issue to fix now. The other two might happen, so they stay risks, with responses planned in advance.',
        },
      },
      { say: 'Teams track all this in tools: Jira, Asana, Smartsheet, monday.com or a shared spreadsheet. The tool matters less than updating it every week.' },
      {
        explain: {
          ask: 'Explain why a project manager should report red early, and what to bring along with the bad news.',
          look: ['early', 'options', 'decision', 'cost', 'recommend', 'trust'],
          model: 'Early red gives the sponsor time and more options to choose from. Waiting shrinks the choices and costs trust. I bring the facts, the impact, options with their costs and my recommendation, and I ask for a decision by a date.',
        },
      },
      { pause: 'Any questions so far? Ask me how you would phrase bad news to your own boss.' },
    ],
    recap: [
      'A status report fits one screen: a RAG color with a reason, progress, risks and issues, and decisions needed.',
      'Agree what red, amber and green mean at kickoff. Red means a decision is needed to hit the target.',
      'Bad news goes early, with the facts, the impact, options with costs and a recommendation.',
      'A risk might happen; an issue has happened. Issues go on a log with an owner and an action.',
    ],
    words: [
      { term: 'status report', means: 'a short regular update on progress, risks, issues and decisions' },
      { term: 'RAG status', means: 'red, amber or green rating of a project’s health' },
      { term: 'watermelon project', means: 'one reported green on the outside while it is red inside' },
      { term: 'issue', means: 'a problem that has already happened and needs action' },
      { term: 'issue log', means: 'a list of open issues with owners, actions and status' },
      { term: 'escalation', means: 'taking a problem to someone with more authority to decide' },
    ],
    homework: {
      deed: 'Write a one-screen status report on a real task and send it',
      how: '1. Pick a real task you are doing for someone: a group assignment, a work task, a club job, a family plan.\n2. Write a one-screen status report: a RAG color and why, what is done, what is next, one risk or issue with an owner, and any decision you need.\n3. Send it to the person who cares most about the task (a teammate, your manager, a family member).\n4. Save a copy and note any reply. It takes about 20 minutes.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mgt303-11',
    title: 'On the job: change requests, contracts and ethics',
    minutes: 14,
    goals: [
      'Write a change request that shows its impact on time, cost and risk',
      'Tell fixed-price, time-and-materials and cost-reimbursable contracts apart',
      'Handle common ethical pressures with the PMI code as a guide',
    ],
    steps: [
      {
        say: 'Back at the clinic. The reminders launched on time, by email first. Now Dr. Okafor wants more. Today: change control, contracts and ethics.',
        board: {
          title: 'MGT 303 · On the job: change and ethics',
          lines: [
            'The change request',
            'The change control board',
            'Three kinds of contract',
            'Ethics under pressure',
          ],
        },
      },
      { say: 'Here is the new request. Dr. Okafor wants patients to confirm or cancel by replying to the text. It was not in the charter.' },
      { say: 'It is a good idea. It may cut no-shows further. But it is new scope, so it goes through change control, not through a hallway chat.' },
      {
        say: 'A change request is a one-page form. It lets someone with authority choose with the price in front of them.',
        board: {
          title: 'Change request',
          lines: [
            'What change, requested by whom, and why',
            'Impact: scope, schedule, cost, risk, quality',
            'Options, including “do not change”',
            'Recommendation',
            'Decision, by whom, date; then update the plan',
          ],
        },
      },
      { say: 'The vendor quotes two developers for 4 days at $650 a day each, plus a $400 setup fee. Testing adds 3 days on the critical path.' },
      {
        solve: {
          title: 'Price the change',
          prompt: 'The reply feature needs two developers for 4 days at $650 a day each, plus a one-time $400 setup fee. What is the total cost of the change, in dollars?',
          answer: 5600,
          unit: 'dollars',
          accept: ['$5,600', '5600.00'],
          hints: [
            'Developer cost = 2 people × 4 days × $650.',
            'That is $5,200. Add the setup fee.',
          ],
          solution: 'Developers: 2 × 4 × 650 = $5,200. Plus setup: 5,200 + 400 = $5,600. The change request also shows 3 days added to the schedule.',
          after: 'Five thousand six hundred, and three days. Now the sponsor can choose with eyes open.',
        },
      },
      { say: 'Three days on the critical path push the final sign-off three days later. The form says so plainly, beside the cost.' },
      { say: 'On large projects a change control board decides: the sponsor and a few key people. On small ones, the sponsor alone. Either way, it is written down.' },
      {
        lab: {
          title: 'A change control meeting',
          at: 1,
          intro: 'Come to the boardroom table. Rashid is chairing a short change control meeting. Three requests are on the table. You advise.',
          steps: [
            {
              do: 'Request 1: reply to confirm',
              ask: '$5,600 and 3 days. The budget has $6,000 of contingency left. What do you advise?',
              replies: ['Approve, using contingency, and update the plan', 'Reject all changes on principle', 'Approve without updating the plan'],
              right: 0,
              why: 'It serves the objective and fits the reserve. Approving means re-baselining: the schedule, the budget and the scope statement all change.',
            },
            {
              do: 'Request 2: a new logo in the texts',
              ask: 'Texts cannot show images without changing to a costlier message type. Value is small. Advice?',
              replies: ['Approve; the sponsor will like it', 'Defer it to a later phase and log it'],
              right: 1,
              why: 'Low value, real cost. Logging it as “later” respects the idea without risking the date.',
            },
            {
              do: 'Request 3: from a dentist, in the hallway',
              see: 'A dentist asked a developer directly to add birthday texts, and the developer started. Rashid stops the work and asks for a change request form.',
            },
            {
              do: 'Record the decisions',
              see: 'Rashid writes each decision in the change log: number, request, decision, who decided, date, and the new baseline numbers.',
            },
          ],
          record: 'In your own words: why is a hallway request dangerous even when the idea is good?',
          after: 'Changes are welcome. Hidden changes are not. The log is how you prove what was agreed when memories differ.',
        },
      },
      {
        say: 'Vendors work under contracts, and the type decides who carries the risk of cost overruns. Copy the three basic kinds.',
        board: {
          title: 'Contract types',
          lines: [
            'Fixed price: one price; seller carries cost risk',
            'Time and materials: pay per hour plus materials',
            '  buyer carries the risk; set a cap',
            'Cost-reimbursable: costs plus a fee; buyer’s risk',
            'Clear scope suits fixed price; unclear suits T&M',
          ],
        },
      },
      {
        check: {
          ask: 'The scope of a software job is still unclear. The buyer wants flexibility but fears runaway cost. Which contract fits best?',
          replies: [
            'Fixed price with no change process',
            'Time and materials with a not-to-exceed cap',
            'No contract, to stay flexible',
          ],
          right: 1,
          why: 'T&M handles unclear scope, and a not-to-exceed cap limits the buyer’s risk. A fixed price on unclear scope leads to padded bids and constant change disputes.',
        },
      },
      { say: 'Read every contract before you plan around it. Who pays for a change, and how changes are priced, is usually written in a clause near the end.' },
      { say: 'Now ethics. Most project ethics is not dramatic. It is small pressure: shade a report, accept a gift, promise a date you know is false.' },
      {
        say: 'PMI, the largest professional body for project managers, has a Code of Ethics and Professional Conduct built on four values. Copy them.',
        board: {
          title: 'PMI Code: four values',
          lines: [
            'Responsibility: own your decisions and mistakes',
            'Respect: for people, resources and their time',
            'Fairness: no favoritism; disclose conflicts of interest',
            'Honesty: report truthfully, no false promises',
          ],
        },
      },
      {
        check: {
          ask: 'A vendor bidding on your project offers you concert tickets “to say thanks.” What should you do?',
          replies: [
            'Accept; it is only tickets',
            'Decline, and follow your company’s gift policy and tell your manager',
            'Accept, and pick that vendor to return the favor',
          ],
          right: 1,
          why: 'A gift during a bid is a conflict of interest. Fairness means declining, disclosing it, and following the employer’s written policy.',
        },
      },
      {
        explain: {
          ask: 'Your manager asks you to report a red project as amber until after the board meeting. Explain what you would do and why.',
          look: ['honest', 'red', 'sponsor', 'options', 'trust', 'escalate'],
          model: 'I would not change the color. I would explain to my manager that a false amber takes options away from the people who must decide, and offer to bring a recovery plan with the red. If pressed, I would escalate under the company’s policy.',
        },
      },
      { pause: 'Any questions so far? Ethics questions especially: ask about a situation you have seen.' },
      { say: 'In one line: every change on paper with its price, contracts matched to how clear the scope is, and honesty even when it is awkward.' },
    ],
    recap: [
      'A change request shows the impact on scope, schedule, cost, risk and quality, and the decision is logged.',
      'Approved changes update the baseline. Hallway changes are stopped and put on the form.',
      'Fixed price puts cost risk on the seller; time and materials and cost-reimbursable put it on the buyer.',
      'The PMI code’s four values: responsibility, respect, fairness and honesty.',
    ],
    words: [
      { term: 'change request', means: 'a written proposal to change scope, time or cost, with its impact' },
      { term: 'change control board', means: 'the group that approves or rejects change requests' },
      { term: 're-baseline', means: 'to update the approved plan after a change is accepted' },
      { term: 'fixed-price contract', means: 'one agreed price; the seller carries the risk of overruns' },
      { term: 'time and materials', means: 'a contract paying for hours and materials used' },
      { term: 'conflict of interest', means: 'a personal stake that could bias a work decision' },
    ],
    homework: {
      deed: 'Write a real change request and read the PMI Code of Ethics',
      how: '1. Think of a real change to a plan you are part of: a class project, a trip, a work task, a family schedule.\n2. Write a one-page change request: what and why, the impact on time, cost and risk, two options including no change, and your recommendation.\n3. Give it to the person who would decide, or keep it as a draft if that is not possible.\n4. Read PMI’s Code of Ethics and Professional Conduct (free online) and write two sentences on one rule you did not expect.',
      link: 'https://www.pmi.org/about/ethics/code',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mgt303-12',
    title: 'On the job: closing, handoff and the career',
    minutes: 14,
    goals: [
      'Close a project with acceptance against criteria and a clean handoff',
      'Write a final report that compares plan with actual',
      'Name the common project roles and certifications in the U.S.',
    ],
    steps: [
      {
        say: 'Last case at the clinic. The texts are live and patients are replying. Now you close the project properly, which most teams skip.',
        board: {
          title: 'MGT 303 · On the job: closing',
          lines: [
            'Acceptance against the criteria',
            'Handoff to the people who run it',
            'The final report: plan versus actual',
            'The roles and the career',
          ],
        },
      },
      { say: 'First, acceptance. Go back to the charter and the scope. Check each acceptance criterion with the sponsor, one by one, and get it in writing.' },
      {
        lab: {
          title: 'The acceptance walk-through',
          at: 0,
          intro: 'Come to the demonstration table. The acceptance checklist is laid out, with test results beside each line. Let’s walk Dr. Okafor through it.',
          steps: [
            {
              do: 'Line 1: reminders go out',
              see: 'Test log: reminders sent 48 hours before 412 of 415 appointments in the pilot week. The 3 misses were patients with no mobile number on file.',
            },
            {
              do: 'Line 2: replies work',
              see: 'Test log: replying C confirms and X cancels; cancellations show in the schedule within one minute.',
            },
            {
              do: 'Line 3: privacy review',
              ask: 'Sam’s sign-off on the message wording is missing from the folder. What now?',
              replies: ['Close anyway; the texts work', 'Hold acceptance on that line until Sam signs', 'Delete the line'],
              right: 1,
              why: 'Privacy was an acceptance criterion. A working feature without its sign-off is not accepted. Ask Sam today; it is usually quick.',
            },
            {
              do: 'Get the signature',
              see: 'Sam signs the next morning. Dr. Okafor signs the acceptance form: the project’s scope is formally delivered.',
            },
          ],
          record: 'In your own words: why get acceptance in writing rather than a nod in the hallway?',
          after: 'The signature is the line between the project and normal operations. Without it, the project never quite ends.',
        },
      },
      {
        say: 'Next, the handoff. The project team leaves; Lena’s front desk runs the system from now on. They need everything to do it without you.',
        board: {
          title: 'Handoff package',
          lines: [
            'How-to guide (a runbook): daily checks, common fixes',
            'Training done, with names and dates',
            'Support contacts: vendor, help line, hours',
            'Accounts, passwords and contracts handed over safely',
            'Open items list with owners',
          ],
        },
      },
      { say: 'A good test of a handoff: could Lena run the system for a month if you were unreachable? If not, something is missing.' },
      { say: 'Never send passwords in plain email. Use the clinic’s password manager or its IT person to hand over accounts. Then have your own access removed.' },
      {
        check: {
          ask: 'After go-live, a few small defects remain open. What is the best way to close the project?',
          replies: [
            'Keep the project open until every defect is fixed',
            'List them as open items with owners in the handoff, agreed with the sponsor',
            'Leave them out of the handoff so the close looks clean',
          ],
          right: 1,
          why: 'Small known defects are normal at close. Naming them, with owners agreed by the sponsor, moves them to operations honestly. Hiding them costs trust.',
        },
      },
      {
        say: 'Then the final report. One or two pages: objectives met or not, schedule and budget against plan, and the main lessons.',
        board: {
          title: 'Final report: the clinic',
          lines: [
            'Objective: no-shows 12% to 6%; first month: 7%',
            'Schedule: texts live Sept 15, planned Sept 1',
            'Budget: $15,000 planned; actual $15,900',
            'Lessons: test the vendor link earlier next time',
          ],
        },
      },
      {
        solve: {
          title: 'How far over budget?',
          prompt: 'The clinic project was budgeted at $15,000 and actually cost $15,900. By what percent did it go over budget?',
          answer: 6,
          unit: 'percent',
          accept: ['6%', '6.0'],
          hints: [
            'The overrun in dollars is 15,900 − 15,000.',
            '$900 divided by the $15,000 budget, times 100.',
          ],
          solution: 'Overrun = 15,900 − 15,000 = $900. Percent = 900 ÷ 15,000 × 100 = 6%. The report explains it: the approved $5,600 change used up the reserve, and the last $900 came from testing that ran long.',
          after: 'Six percent, with an approved change behind it. Numbers plus the reason make an honest report.',
        },
      },
      { say: 'Notice the report says 7%, not 6%. The objective was three months after launch. Report the date when you will measure again, and who will do it.' },
      { say: 'Then file everything where the clinic can find it: the charter, the change log, the contracts, the final report. Then release the team.' },
      { say: 'Last, the work itself as a career. Many people start as a project coordinator, scheduling and keeping logs, like Delphine.' },
      {
        say: 'Then project manager, then program manager over several related projects. In agile teams the roles are Scrum Master and product owner.',
        board: {
          title: 'Roles and certifications (U.S.)',
          lines: [
            'Coordinator, then project manager, then program manager',
            'Agile: Scrum Master, product owner',
            'CAPM: entry level, 23 hours of PM education',
            'PMP: needs years of experience leading projects',
            'Check pmi.org for the current requirements',
          ],
        },
      },
      { say: 'For the PMP, PMI asks for 36 months leading projects if you have a four-year degree, or 60 without, plus 35 hours of training. Rules change, so check.' },
      {
        check: {
          ask: 'You are a student with no project experience who wants a first credential. Which fits best?',
          replies: [
            'PMP, because it is the best known',
            'CAPM, which is built for people starting out',
            'None exist for beginners',
          ],
          right: 1,
          why: 'The CAPM is PMI’s entry credential and needs education hours, not years of experience. The PMP requires years of leading projects first.',
        },
      },
      {
        note: {
          prompt: 'List the five parts of a handoff package, and the four parts of a final report.',
          example: 'Handoff: runbook, training, support contacts, accounts, open items. Report: objectives, schedule, budget, lessons.',
        },
      },
      { pause: 'Any questions so far? Ask about careers, certificates, or how to close a project you are on now.' },
      { say: 'In one line: accept in writing, hand off so they never need you, report plan against actual honestly, and keep the lessons.' },
    ],
    recap: [
      'Close with written acceptance, checked line by line against the criteria agreed at the start.',
      'A handoff gives operations a runbook, training, contacts, accounts handed over safely, and open items with owners.',
      'A final report compares objectives, schedule and budget with the plan and records the lessons.',
      'Careers run coordinator, PM, program manager. CAPM is an entry credential; PMP needs years of experience.',
    ],
    words: [
      { term: 'acceptance', means: 'the sponsor’s formal, written agreement that deliverables meet the criteria' },
      { term: 'handoff', means: 'passing a finished result to the people who will run it' },
      { term: 'runbook', means: 'a how-to guide for running and fixing a system day to day' },
      { term: 'final report', means: 'a closing document comparing results with the plan' },
      { term: 'program manager', means: 'a manager of several related projects with a shared goal' },
      { term: 'CAPM and PMP', means: 'PMI’s entry-level and experienced project management certifications' },
    ],
    homework: {
      deed: 'Write a final report and a handoff note for something you finished',
      how: '1. Pick a real task you finished recently: a group assignment, an event, a work project, a move.\n2. Write a one-page final report: the goal, what was delivered, schedule and cost against plan, and three lessons.\n3. Write a short handoff note for whoever carries on: what exists, where it is, who to ask, and what is still open.\n4. Look up the CAPM requirements on pmi.org and write one sentence on whether and when it would suit you.\n5. Save both pages.',
      link: 'https://www.pmi.org/certifications/certified-associate-capm',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mgt303-13',
    title: 'Your project: plan it',
    minutes: 14,
    goals: [
      'Choose a real project of your own that fits two to four weeks',
      'Write its charter, WBS, schedule and top risks on a few pages',
      'Set up a tracking board and a baseline you can measure against',
    ],
    steps: [
      {
        say: 'Now it is your turn. For four lessons you run one real project of your own, start to finish, with every tool from this class. It is yours to keep.',
        board: {
          title: 'MGT 303 · Your project',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: do it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'Pick something real that you would do anyway, so the plan meets real life. Planning a fake project teaches you nothing about how plans break.' },
      {
        say: 'Here is how to choose. Small enough to finish, big enough to need a plan. At least one other person should care about the result.',
        board: {
          title: 'Choosing your project',
          lines: [
            'Done in 2 to 4 weeks, about 10 to 25 hours of work',
            'Has a clear end and something to show',
            'At least one stakeholder besides you',
            'Safe, legal, cheap: no licensed or risky work',
            'Ideas: an event, a website, a sale, a study plan',
          ],
        },
      },
      { say: 'Good examples: a fundraiser bake sale for a club, a personal portfolio website, a family photo archive, a study plan that ends in an exam.' },
      { say: 'Keep it safe. No electrical, gas or roof work, no power tools without training, and no real money at risk. Hire a pro where one is needed.' },
      {
        check: {
          ask: 'Which is the best choice for your class project?',
          replies: [
            'Rewire the garage lights over a weekend',
            'Organize a used-book sale for your club in three weeks, with a goal of $300',
            'Someday write a novel',
          ],
          right: 1,
          why: 'It is safe, fits the time, has a stakeholder and a measurable goal. Electrical work is dangerous and often needs a permit or a licensed electrician, and “someday” has no end date.',
        },
      },
      {
        say: 'Your plan is four short pages, built in this order. Each one uses a lesson you have done. Nothing here is new; now it is real.',
        board: {
          title: 'Your plan, four pages',
          lines: [
            '1 Charter: objective with number and date, scope',
            '2 WBS with work packages and hours',
            '3 Schedule with dates and the critical path',
            '4 Risk register: top three, each with a response',
          ],
        },
      },
      {
        code: {
          title: 'Your project charter',
          kind: 'write',
          prompt: 'Write the core of your charter in 5 to 8 sentences: the project, a measurable objective with a date, two deliverables, one thing out of scope, the budget, and the stakeholder who will accept it.',
          starter: 'I am going to do a project.',
          tests: [
            { name: 'Gives a number in the objective', uses: '\\b\\d+' },
            { name: 'Gives a date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|\\d{1,2}/\\d{1,2})\\b' },
            { name: 'Names deliverables', uses: '\\b(deliverables?|will (hand over|produce|deliver|publish|create))\\b', flags: 'i' },
            { name: 'Says what is out of scope', uses: '\\b(out of scope|will not|won’t|won\'t|not include)\\b', flags: 'i' },
            { name: 'Gives a budget', uses: '(\\$\\s?\\d|\\bbudget\\b)', flags: 'i' },
            { name: 'Names who accepts it', uses: '\\b(accept|approve|signs? off|sponsor|stakeholder)\\b', flags: 'i' },
            { name: '5 to 8 sentences', sentences: [5, 8] },
          ],
          hints: [
            'Start with the project and the objective: “I will run a used-book sale for the hiking club and raise $300 by April 26.”',
            'Then two deliverables, one thing you will not do, a budget, and who will accept the result.',
          ],
          solution: 'I will run a used-book sale for my hiking club to raise money for trail tools. The objective is to raise at least $300 by Saturday, April 26. The deliverables are a collection of at least 200 donated books and a three-hour sale at the community center. Online sales and shipping are out of scope. The budget is $40 for signs and a table permit, paid by the club. Maria, the club treasurer, is the sponsor and will accept the result when she counts the cash box.',
          review: 'The professor looks for a real project, a numbered objective with a date, concrete deliverables, a clear boundary, a budget and a named person who accepts it.',
          after: 'That is a charter. Short, checkable, and signed by someone who cares.',
        },
      },
      {
        check: {
          ask: 'Your charter objective reads “Make the club better known.” What should you change?',
          replies: [
            'Nothing; it is a fine goal',
            'Add a number and a date, like “20 new sign-ups by May 3”',
            'Make it longer and more inspiring',
          ],
          right: 1,
          why: 'Without a number and a date, nobody can tell at the end whether you succeeded. A measurable objective is the first thing your stakeholder will check.',
        },
      },
      { say: 'Show the charter to your stakeholder before you go further. If they would not accept the result you describe, better to learn it today.' },
      { say: 'Next, your WBS in hours. Remember the rules: deliverables, not actions; 100 percent of the work; and a box for managing the project itself.' },
      {
        solve: {
          title: 'Your hours budget',
          prompt: 'A student’s book-sale WBS has work packages of 3, 5, 4 and 6 hours, plus 2 hours of project management. She adds a 15% contingency. What is her total hours budget? Give one decimal place.',
          answer: 23,
          tolerance: 0.05,
          unit: 'hours',
          accept: ['23.0'],
          hints: [
            'Add the five pieces: 3 + 5 + 4 + 6 + 2.',
            'That is 20 hours. Fifteen percent of 20 is 3.',
          ],
          solution: 'Estimate = 3 + 5 + 4 + 6 + 2 = 20 hours. Contingency = 0.15 × 20 = 3 hours. Budget = 20 + 3 = 23.0 hours. For a personal project, hours are often a better budget than dollars.',
          after: 'Twenty-three hours. Now put those hours on a calendar, or they will never happen.',
        },
      },
      { say: 'For a personal project, count hours, not dollars. Your hours are the scarce resource, and a time log will tell you where they went.' },
      { say: 'Then the schedule. Put each work package on a real date on your calendar, with its predecessors. Mark the critical path in red.' },
      {
        lab: {
          title: 'Checking a plan at the wall',
          at: 2,
          intro: 'Come to the project wall. Delphine pins up a student’s four-page plan for a portfolio website. Let’s check it before she starts.',
          steps: [
            {
              do: 'Read the charter',
              see: '“Objective: launch a portfolio site with 5 projects by May 10. Out of scope: a blog. Budget: $15 for a domain name. Accepted by: my mentor, Ms. Reyes.”',
            },
            {
              do: 'Read the schedule',
              ask: 'Every task sits on the weekends, and the last one ends on May 10 itself. What is missing?',
              replies: ['Nothing; it fits exactly', 'Any buffer: one slip and the date is lost', 'More tasks on weekdays'],
              right: 1,
              why: 'A plan with zero float on its last day has no room for one sick weekend. Add a buffer before the date, or move the date.',
            },
            {
              do: 'Read the risk register',
              ask: 'Her top risk is “I might get busy.” How should she improve it?',
              replies: ['Delete it; everyone gets busy', 'Make it specific, with a cause, a trigger and a response', 'Rate it 5 out of 5'],
              right: 1,
              why: '“Finals week, May 1 to 5, may take my weekend hours; response: finish the photos by April 27” is a risk she can actually manage.',
            },
            {
              do: 'Set the baseline',
              see: 'Delphine writes “Baseline, April 12” on the plan and photographs it. From now on, every change is measured against this version.',
            },
          ],
          record: 'Write the biggest risk to your own project as a cause, a trigger and a response.',
          after: 'A plan you have checked against a list is a plan you can trust. Now freeze the baseline.',
        },
      },
      {
        say: 'Last, a tracking board, To Do, Doing, Done, on paper, a wall or a free tool like Trello. One card per work package, each with a date.',
        board: {
          title: 'Before you start',
          lines: [
            'Charter shown to your stakeholder, and agreed',
            'WBS, schedule and risks written down',
            'Board set up; every card has a date',
            'Baseline saved: a dated copy of the plan',
          ],
        },
      },
      { say: 'Save the baseline. In lesson 15 you will compare what happened with this exact version. If you change the plan later, keep both.' },
      {
        note: {
          prompt: 'Write your project in one sentence, the person who will accept it, and the date you will finish.',
          example: 'A used-book sale for my hiking club, raising $300. Maria, the treasurer, accepts it. Done April 26.',
        },
      },
      { pause: 'Any questions about choosing or planning your project? Ask now, before you start.' },
      { say: 'In one line: pick something real and safe, write four short pages, show the charter to your stakeholder, and save the baseline.' },
    ],
    recap: [
      'Choose a safe, real project of 2 to 4 weeks with a clear end, something to show and a stakeholder.',
      'Plan it on four pages: charter, WBS with hours, dated schedule with a critical path, top three risks.',
      'Leave a buffer before the end date, and make every risk specific: cause, trigger, response.',
      'Set up a board, agree the charter with your stakeholder, and save a dated baseline.',
    ],
    words: [
      { term: 'baseline', means: 'the approved version of the plan that progress is measured against' },
      { term: 'buffer', means: 'spare time placed before a deadline to absorb slips' },
      { term: 'trigger', means: 'an early sign that a risk is starting to happen' },
      { term: 'hours budget', means: 'a budget counted in hours of work instead of dollars' },
      { term: 'stakeholder', means: 'anyone who affects or is affected by the project' },
    ],
    homework: {
      deed: 'Plan your own project: charter, WBS, schedule, risks and a board',
      how: '1. Choose a real, safe project you can finish in 2 to 4 weeks, with at least one stakeholder.\n2. Write the four pages: charter, WBS with hours (plus 10 to 15% contingency), schedule on real dates with the critical path marked, and three risks each with a trigger and a response.\n3. Show the charter to your stakeholder and ask them to agree to it.\n4. Set up a board (paper, a wall or Trello) with one card per work package.\n5. Save the plan with today’s date as your baseline.',
      link: 'https://trello.com',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mgt303-14',
    title: 'Your project: do it',
    minutes: 13,
    goals: [
      'Run your project on a steady rhythm of short checks and weekly status',
      'Log time, issues and changes as they happen, not from memory',
      'Measure progress in earned hours and spot a slip early',
    ],
    steps: [
      {
        say: 'Your plan is done. Now the work. Today is about running the project: small habits, every day, so nothing surprises you or your stakeholder.',
        board: {
          title: 'MGT 303 · Your project: do it',
          lines: [
            'The rhythm: daily check, weekly status',
            'Three logs: time, issues, changes',
            'Measuring progress in hours',
            'Keeping evidence as you go',
          ],
        },
      },
      {
        say: 'The rhythm is what keeps a project alive. Most personal projects die quietly in week two because nobody looks at them.',
        board: {
          title: 'Your rhythm',
          lines: [
            'Daily, 5 minutes: look at the board, move one card',
            'Ask: what is blocked? What is next on the red path?',
            'Weekly, 15 minutes: status note to your stakeholder',
            'Same day and time each week; put it on your calendar',
          ],
        },
      },
      { say: 'Put the weekly note on your calendar now, same day and time each week. A rhythm you have to remember is a rhythm you will skip.' },
      { say: 'Your daily check is a stand-up meeting with yourself. Three questions: what did I finish, what is next, what is in the way.' },
      { say: 'Answer them in one line each. If the third answer is the same two days running, it is an issue. Log it and act.' },
      { say: 'Keep three logs in one notebook or one spreadsheet. A time log, an issue log and a change log. Write in them the day things happen.' },
      {
        say: 'Here is what one week of logs might look like for the book sale. Copy the columns.',
        board: {
          title: 'Three logs',
          lines: [
            'Time: date, work package, hours',
            'Issue: date, problem, owner, action, status',
            'Change: date, change, why, impact, who agreed',
            'Example: Apr 9, community center booked out',
          ],
        },
      },
      { say: 'That issue is real. The center was booked. You open the issue, find the library meeting room is free, and ask Maria to approve the move.' },
      {
        check: {
          ask: 'Halfway through, you decide to add a bake table to the book sale. What should you do first?',
          replies: [
            'Just add it; it is your project',
            'Write it in the change log with its hours and cost, and ask your stakeholder',
            'Wait until the sale and see if there is time',
          ],
          right: 1,
          why: 'Even your own project has a sponsor and a baseline. A logged change with its impact keeps your plan honest and your stakeholder on side.',
        },
      },
      { say: 'Write it down the same day. A week later you will remember the problem but not when it started or what it cost.' },
      {
        say: 'Now progress. Use earned value in hours. Each work package is worth its planned hours. You earn them when it is done, 0/100.',
        board: {
          title: 'Earned hours, week 2',
          lines: [
            'Planned by today (PV): 12 hours of packages',
            'Packages finished (EV): worth 9 hours',
            'Hours actually spent (AC): 11 hours',
            'SPI = 9 ÷ 12 = 0.75   CPI = 9 ÷ 11 ≈ 0.82',
          ],
        },
      },
      {
        solve: {
          title: 'Are you on schedule?',
          prompt: 'By the end of week 1 you planned to finish packages worth 10 hours (PV). You finished packages worth 8 hours (EV) and spent 9 hours (AC). What is your SPI? Give two decimal places.',
          answer: 0.8,
          tolerance: 0.005,
          accept: ['0.80', '.8', '.80'],
          hints: [
            'SPI = EV ÷ PV.',
            '8 ÷ 10.',
          ],
          solution: 'SPI = EV ÷ PV = 8 ÷ 10 = 0.80. You are behind schedule: 80% of the planned work is done. CPI = 8 ÷ 9 ≈ 0.89, so each hour also buys a bit less than planned.',
          after: 'Point eight in week one is a gift: you know early. Look at the red path and decide what to do.',
        },
      },
      {
        lab: {
          title: 'A mid-project board check',
          at: 2,
          intro: 'Come to the project wall. Delphine has a student’s board, ten days into a three-week project. Let’s read it as she would.',
          steps: [
            {
              do: 'Count the columns',
              see: 'To Do: 5 cards. Doing: 4 cards. Done: 2 cards. Two of the Doing cards have not moved in six days.',
            },
            {
              do: 'Look at the stuck cards',
              ask: 'What is the most likely problem?',
              replies: ['Too many things started; few finished', 'The board has too many columns', 'Nothing; the work is just hard'],
              right: 0,
              why: 'Four cards in Doing and two finished means work is started, not done. Set a limit of two in Doing, and finish the stuck ones first.',
            },
            {
              do: 'Check the red path',
              ask: 'One stuck card is on the critical path. What goes in the weekly status?',
              replies: ['Green: plenty of time left', 'Amber, with the stuck card and a recovery plan'],
              right: 1,
              why: 'A stuck critical card threatens the date. Amber with a plan is honest and still under your control.',
            },
            {
              do: 'Take a photo',
              see: 'Delphine photographs the board and writes the date on the back. A picture each week becomes the story of the project.',
            },
          ],
          record: 'Look at your own board. Which card has sat in Doing the longest, and what is blocking it?',
          after: 'Boards do not lie, if you keep them current. Five minutes a day is all it takes.',
        },
      },
      { say: 'Keep evidence as you go: photos, files, screenshots, messages. You will use them in lesson 16 to show the work. Memory does not count in an interview.' },
      {
        code: {
          title: 'Your first weekly status note',
          kind: 'write',
          prompt: 'Write your first weekly status note to your stakeholder: a RAG color and why, what you finished, what comes next, one issue or risk with your action, and any decision you need. 5 to 8 sentences.',
          starter: 'Things are going OK.',
          tests: [
            { name: 'Gives a color', uses: '\\b(green|amber|red)\\b', flags: 'i' },
            { name: 'Says what is done', uses: '\\b(finished|done|completed)\\b', flags: 'i' },
            { name: 'Says what is next', uses: '\\b(next|this week|coming week)\\b', flags: 'i' },
            { name: 'Names an issue or risk', uses: '\\b(issue|risk|problem|blocked|delay)\\b', flags: 'i' },
            { name: '5 to 8 sentences', sentences: [5, 8] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start with the color and one reason: “Status: amber. The community center is booked on our date.”',
            'Then what is done, what is next, your action on the issue, and the decision you need from your stakeholder.',
          ],
          solution: 'Status: amber, because of one issue: the community center is booked on April 26. This week I finished collecting 140 books and made the signs. Next week I will collect the last 60 books and price everything. The library meeting room is free that day and costs nothing. I need your approval to move the sale there by Wednesday so I can update the signs. Otherwise we are on track for the $300 goal.',
          review: 'The professor looks for an honest color with a reason, facts about progress, a named issue with an action, and a clear decision request.',
          after: 'Send it. A stakeholder who hears from you every week trusts you with the next project.',
        },
      },
      {
        check: {
          ask: 'Your SPI is 0.75 at the end of week two of three. What is the best move?',
          replies: [
            'Wait; it usually evens out at the end',
            'Look at the critical path, then add hours, trim scope or warn your stakeholder now',
            'Stop tracking, since the numbers are discouraging',
          ],
          right: 1,
          why: 'A low SPI with a week left is a clear early warning. The red path tells you where catching up helps; telling your stakeholder now keeps every option open.',
        },
      },
      {
        note: {
          prompt: 'Write your three daily questions, and the day and time of your weekly status note.',
          example: 'What did I finish? What is next on the red path? What is blocking me? Status note: Sundays at 7 PM.',
        },
      },
      { say: 'Most of all, send the note even when the news is dull. A short “green, on track” every week is what makes your “amber” believed.' },
      { pause: 'Any questions so far? Ask about keeping the rhythm going when life gets busy.' },
      { say: 'In one line: five minutes a day on the board, one status note a week, three logs kept the same day, and progress measured in earned hours.' },
    ],
    recap: [
      'Keep a rhythm: a 5-minute daily check on the board and a weekly status note to your stakeholder.',
      'Log time, issues and changes the day they happen. Even your own changes go through your stakeholder.',
      'Measure progress in earned hours: SPI = EV ÷ PV and CPI = EV ÷ AC, with the 0/100 rule.',
      'Limit work in progress, watch the critical cards, and keep evidence as you go.',
    ],
    words: [
      { term: 'stand-up', means: 'a short daily check: what is done, what is next, what is blocking' },
      { term: 'time log', means: 'a record of hours spent on each work package' },
      { term: 'change log', means: 'a record of every change, why, its impact and who agreed' },
      { term: 'earned hours', means: 'the planned hours of work packages that are finished' },
      { term: 'evidence', means: 'photos, files and messages that show what the project did' },
    ],
    homework: {
      deed: 'Work your project for a week: daily checks, logs and one status note',
      how: '1. Do the work on your schedule this week.\n2. Every day, spend five minutes at your board: move cards, note what is blocked.\n3. Keep the time, issue and change logs the same day things happen.\n4. At the end of the week, compute PV, EV, AC, SPI and CPI in hours.\n5. Send a weekly status note to your stakeholder with a color, progress, an issue and any decision needed.\n6. Photograph your board. Save the logs and the note.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mgt303-15',
    title: 'Your project: check and improve it',
    minutes: 13,
    goals: [
      'Compare your project with its baseline on schedule, hours and quality',
      'Run an honest retrospective and pick one change to make',
      'Replan the rest of the project with a logged change',
    ],
    steps: [
      {
        say: 'Your project is underway. Today you stop, check it against the plan, and improve it while there is still time to make a difference.',
        board: {
          title: 'MGT 303 · Your project: check it',
          lines: [
            'Plan versus actual: schedule, hours, quality',
            'The retrospective: what to keep, what to change',
            'Pick one improvement and try it',
            'Replan, and keep the baseline honest',
          ],
        },
      },
      { say: 'Take out your baseline from lesson 13 and your logs. Put them side by side. We measure what happened, not what it felt like.' },
      {
        say: 'Three comparisons. Copy them, and fill them in for your own project when you get home.',
        board: {
          title: 'Plan versus actual',
          lines: [
            'Schedule: SPI, and the critical path’s new end date',
            'Hours: CPI, and EAC = budget hours ÷ CPI',
            'Quality: test each deliverable against its criteria',
            'Write the gaps as numbers, not adjectives',
          ],
        },
      },
      { say: 'Your logs are the raw data. If they have gaps, say so in your report. An honest gap is better than a number you made up afterward.' },
      {
        say: 'Here are the student’s numbers. Copy them before we work them.',
        board: {
          title: 'Worked case: portfolio site',
          lines: [
            'Budget at completion (BAC): 23 hours',
            'Earned value (EV): packages worth 15 hours done',
            'Actual cost (AC): 18 hours spent',
            'CPI = 15 ÷ 18 ≈ 0.83',
          ],
        },
      },
      { say: 'So far she has bought 15 hours of finished work with 18 hours of effort. Now forecast where that leads if nothing changes.' },
      {
        solve: {
          title: 'Forecast your hours',
          prompt: 'Her project has a budget of 23 hours (BAC). Finished packages are worth 15 hours (EV), and she has spent 18 hours (AC). Using EAC = BAC ÷ CPI, how many hours will the whole project likely take? One decimal place.',
          answer: 27.6,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            'First CPI = EV ÷ AC = 15 ÷ 18.',
            'CPI ≈ 0.833. Divide 23 by 0.833.',
          ],
          solution: 'CPI = 15 ÷ 18 ≈ 0.833. EAC = 23 ÷ 0.833 ≈ 27.6 hours. That is about 4.6 hours more than planned, more than her 3-hour contingency.',
          after: 'Now she knows: about five hours over. Time to find them or trim scope.',
        },
      },
      { say: 'Do not panic at a number like that. It is a forecast, not a verdict. It tells you to act now, while there are still choices.' },
      { say: 'Where do the extra hours come from? Check the time log. Usually one or two packages ate most of it. Fix those, not everything.' },
      {
        check: {
          ask: 'Her time log shows the “write project descriptions” package took 7 hours against 3 planned. What is the best response?',
          replies: [
            'Work all weekend to catch up without telling anyone',
            'Find why it ran long, and plan the rest with that lesson, cutting scope if needed',
            'Change the baseline so it looks on plan',
          ],
          right: 1,
          why: 'The cause tells you if the rest of the plan is too optimistic too. Rewriting the baseline to hide the gap destroys the one honest measure you have.',
        },
      },
      { say: 'Estimates for writing and for first-time tasks run long for almost everyone. Your log just proved it for you. Use that in your next plan.' },
      {
        say: 'Next, quality. Test each finished deliverable against its acceptance criteria now, before the end, when fixes are still cheap.',
        board: {
          title: 'A quality check',
          lines: [
            'List each acceptance criterion from your charter',
            'Test it: yes or no, with evidence',
            'Ask one stakeholder or user to try it',
            'Log every “no” as an issue with an owner and date',
          ],
        },
      },
      {
        lab: {
          title: 'A retrospective at the table',
          at: 1,
          intro: 'Come to the boardroom table. Rashid runs retrospectives for his team every two weeks. He will run one on your project with you.',
          steps: [
            {
              do: 'Set the rule',
              see: 'Rashid reads the rule aloud: “We assume everyone did the best they could with what they knew. We look at the process, not at blame.”',
            },
            {
              do: 'Fill three columns',
              see: 'Keep doing: daily board checks. Stop doing: starting new cards before finishing old ones. Start doing: estimating writing tasks at double.',
            },
            {
              do: 'Choose the improvements',
              ask: 'You have listed six possible changes. How many should you commit to for the rest of the project?',
              replies: ['All six, to be thorough', 'One or two, with an owner and a way to check', 'None; just note them'],
              right: 1,
              why: 'One or two changes actually get done and can be checked. Six get forgotten by Tuesday.',
            },
            {
              do: 'Write the action',
              see: 'Rashid writes: “Limit Doing to two cards. Check at next week’s status note.” It goes in the change log with today’s date.',
            },
          ],
          record: 'Write your own keep, stop and start, and the one change you will make.',
          after: 'Improving the way you work, mid-project, is what separates a manager from someone who only tracks.',
        },
      },
      { say: 'Now replan. If the forecast misses the date or the budget, choose: trim scope, add hours, or move the date. Then tell your stakeholder.' },
      { say: 'That is a change request, even on your own project. Log it, get agreement, and save the new plan as baseline two. Keep baseline one as well.' },
      {
        check: {
          ask: 'Why keep the first baseline after you approve a new one?',
          replies: [
            'To compare the final result with both, and learn how far your first estimate was off',
            'It is not needed; only the newest plan matters',
            'To show the stakeholder the first plan was better',
          ],
          right: 0,
          why: 'The gap between the first plan and the result is your best lesson in estimating. It is also honest: the history of the plan stays visible.',
        },
      },
      {
        explain: {
          ask: 'Explain how you checked your project this week, and the one change you are making as a result.',
          look: ['baseline', 'SPI', 'CPI', 'quality', 'retrospective', 'change'],
          model: 'I compared my logs with the baseline: SPI 0.8 and CPI 0.85, so I am behind and over hours, mostly on writing. Two criteria failed testing. In my retrospective I chose one change, limiting work in progress, and I logged a scope trim my stakeholder agreed to.',
        },
      },
      { say: 'Write up the whole check on one page: the numbers, the test results, the retrospective and the change. It feeds straight into lesson 16.' },
      { pause: 'Any questions so far? Bring your own numbers if you have them.' },
      { say: 'In one line: compare with the baseline in numbers, test quality early, run a short blameless retrospective, change one thing, and replan in the open.' },
    ],
    recap: [
      'Compare actual with the baseline in numbers: SPI, CPI, EAC and the critical path’s end date.',
      'Test each deliverable against its acceptance criteria before the end, while fixes are cheap.',
      'A retrospective looks at process, not blame: keep, stop, start, then one or two committed changes.',
      'Replan in the open with a logged change, and keep the original baseline to learn from.',
    ],
    words: [
      { term: 'variance', means: 'the gap between the plan and what actually happened' },
      { term: 'retrospective', means: 'a blameless look at how the work went, ending in a change to try' },
      { term: 'keep, stop, start', means: 'a simple three-column format for a retrospective' },
      { term: 're-baseline', means: 'to save an agreed new plan while keeping the old one for comparison' },
      { term: 'root cause', means: 'the underlying reason a problem happened, not just its symptom' },
    ],
    homework: {
      deed: 'Check your project against its baseline and make one improvement',
      how: '1. Put your baseline and your logs side by side.\n2. Compute SPI, CPI and EAC in hours, and the new end date of your critical path.\n3. Test each finished deliverable against its acceptance criteria; ask one stakeholder or user to try it.\n4. Write a keep, stop, start retrospective and choose one change.\n5. If you must replan, write a change request, get your stakeholder’s agreement, and save baseline two.\n6. Save the page. It takes about 30 minutes.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mgt303-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Close your project with acceptance, a final report and lessons learned',
      'Turn it into a one-page case study, a résumé line and an interview story',
      'Choose what to learn next in project management',
    ],
    steps: [
      {
        say: 'Last lesson. You finish your project properly, and then you learn to show it, so it opens doors. The second half matters as much as the first.',
        board: {
          title: 'MGT 303 · Your project: finish and show',
          lines: [
            'Close: acceptance, final report, lessons',
            'Show: a one-page case study',
            'Say it: a résumé line and an interview story',
            'Next: what to learn after this class',
          ],
        },
      },
      { say: 'Closing is the same as at the clinic, only smaller. Walk your stakeholder through the acceptance criteria and get a yes in writing.' },
      { say: 'A text or an email counts as writing. Then hand off anything that lives on: files, accounts, the club’s cash box, with a short note.' },
      { say: 'Then the final report: objective, result, schedule and hours against both baselines, and three lessons. One page. Write it while you still remember.' },
      {
        check: {
          ask: 'Your book sale raised $260 against a goal of $300. How should the final report put it?',
          replies: [
            'Call it a success and leave out the goal',
            'State $260 against $300, explain why, and say what you would change',
            'Leave the money out and talk about effort',
          ],
          right: 1,
          why: 'Missing a goal honestly, with the reason and a lesson, is a strong story. Hiding it makes the whole report untrustworthy.',
        },
      },
      {
        say: 'Now show it. A case study is one page that a stranger can read in two minutes. Copy its shape.',
        board: {
          title: 'One-page case study',
          lines: [
            'The problem and the goal, with a number',
            'What you did: plan, tools, key decisions',
            'The result, in numbers, against the goal',
            'What you learned and would do differently',
            'One picture: the board, the Gantt chart, the event',
          ],
        },
      },
      { say: 'Keep it short. A busy reader stops after the first paragraph, so the goal and the result with a number belong at the top.' },
      { say: 'Put it where people can find it: a portfolio page, a PDF you can attach, or a post. Leave out anyone’s private details unless they agree.' },
      {
        say: 'Next, a résumé line. Strong ones start with a verb, say what you did, and end with a number. Copy the pattern.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + how + result in numbers',
            'Planned and ran a used-book sale for a 40-member',
            '  club, coordinating 6 volunteers over 3 weeks;',
            '  raised $260 in one day on a $40 budget',
          ],
        },
      },
      {
        lab: {
          title: 'Judging résumé bullets',
          at: 0,
          intro: 'Come to the demonstration table. Three résumé bullets are on cards, written by past students. Let’s pick the strongest and fix the rest.',
          steps: [
            {
              do: 'Read card A',
              see: '“Responsible for an event.” No verb of action, no size, no result.',
            },
            {
              do: 'Read card B',
              see: '“Led a 3-week project to build a 5-page portfolio site; tracked progress on a Kanban board; launched 2 days early.”',
            },
            {
              do: 'Read card C',
              see: '“Hardworking team player who loves projects.” It describes a feeling, not a thing done.',
            },
            {
              do: 'Pick the strongest',
              ask: 'Which card would a hiring manager remember?',
              replies: ['A', 'B', 'C'],
              right: 1,
              why: 'B has an action verb, a size, a method and a measured result. A and C could describe anyone.',
            },
          ],
          record: 'Rewrite card A as a strong bullet for an event you have really run.',
          after: 'Numbers make a claim believable. Even small numbers: 3 weeks, 6 people, $40.',
        },
      },
      {
        check: {
          ask: 'In a STAR story about your project, which part should take the most time?',
          replies: [
            'The situation, with lots of background',
            'The action: what you yourself did and decided',
            'A list of everyone on the team',
          ],
          right: 1,
          why: 'Interviewers want to know what you did. Keep the situation short, say “I,” not only “we,” and spend most of the time on your actions and the result.',
        },
      },
      {
        say: 'In interviews, you will be asked, “Tell me about a project you led.” Answer with STAR. Practice it aloud until it takes about two minutes.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: the context, in a sentence or two',
            'Task: your goal and your role',
            'Action: what YOU did; the plan, a hard call',
            'Result: numbers, and what you learned',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and STAR story',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project, then a blank line, then a short STAR story of 4 to 7 sentences that includes one problem you handled and a result with a number.',
          starter: 'I did a project and it went well.',
          tests: [
            { name: 'Two paragraphs: the bullet, then the story', paragraphs: [2, 3] },
            { name: 'Starts with an action verb', uses: '^\\s*(Planned|Led|Ran|Organized|Managed|Built|Launched|Coordinated|Delivered|Created|Designed)\\b' },
            { name: 'Has a number', count: '\\b\\d+', min: 2 },
            { name: 'Names a problem you handled', uses: '\\b(problem|issue|risk|delay|booked|late|behind|slipped)\\b', flags: 'i' },
            { name: 'Says what you did', uses: '\\bI (planned|moved|decided|asked|cut|added|tracked|set|chose|limited|wrote|ran|led)\\b', flags: 'i' },
            { name: 'Says what you learned', uses: '\\b(learned|next time|would)\\b', flags: 'i' },
          ],
          hints: [
            'Bullet first: “Planned and ran a used-book sale for my hiking club over 3 weeks, raising $260 on a $40 budget.”',
            'Then STAR: the situation, your goal, the problem and what you did about it, the result with a number, and what you learned.',
          ],
          solution: 'Planned and ran a used-book sale for a 40-member hiking club over 3 weeks, coordinating 6 volunteers and raising $260 on a $40 budget.\n\nOur club needed money for trail tools, and I offered to run a book sale with a $300 goal. I wrote a charter, a schedule and a risk register, and tracked the work on a board. Two weeks before the sale, the community center turned out to be booked. I moved the sale to the library, got the treasurer’s approval, and changed the signs within two days. We raised $260 in one day. I learned to confirm the venue in week one, and next time I would add an online preorder.',
          review: 'The professor looks for an action verb and numbers in the bullet, and a STAR story with a real problem, the student’s own actions, a measured result and a lesson.',
          after: 'Read it aloud twice. That is the story you will tell at your next interview, and it is true.',
        },
      },
      { say: 'What to learn next. Read the Scrum Guide; it is free and short. Try a free plan of a tool like Trello, Asana or Jira on your next project.' },
      { say: 'If you want a credential, look at PMI’s CAPM, or a low-cost online certificate in project management. Most of all, volunteer to run the next thing.' },
      {
        explain: {
          ask: 'Explain in two or three sentences what your project taught you about managing projects that you did not know before.',
          look: ['plan', 'baseline', 'stakeholder', 'risk', 'status', 'learned'],
          model: 'I learned that the plan matters less than checking it every day. My biggest risk was one I had not listed, and the weekly status note to my stakeholder is what kept them patient when I moved the venue.',
        },
      },
      { pause: 'Any last questions? This is the end of the class. Ask about your project, your résumé or what to study next.' },
      { say: 'You started this class learning what a project is. You end it having run one. Every task with an owner, every meeting with an end. Well done.' },
    ],
    recap: [
      'Close with written acceptance, a one-page final report against both baselines, and three lessons.',
      'Show it as a one-page case study: goal, actions, numbered result, lessons and a picture.',
      'A résumé bullet is verb, what, how and a number. In interviews, tell it as STAR in about two minutes.',
      'Next: the Scrum Guide, a free tool on a real project, the CAPM, and volunteering to lead.',
    ],
    words: [
      { term: 'case study', means: 'a short write-up of a project: goal, actions, result and lessons' },
      { term: 'portfolio', means: 'a collection of your work that others can see' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a work story' },
      { term: 'résumé bullet', means: 'one line on a résumé: action verb, what, how and a result' },
      { term: 'Scrum Guide', means: 'the free, official short description of Scrum' },
    ],
    homework: {
      deed: 'Close your project and write its case study, résumé line and STAR story',
      how: '1. Walk your stakeholder through the acceptance criteria and get their yes in writing (a text or email is fine).\n2. Write a one-page final report: goal, result, schedule and hours against your baselines, three lessons.\n3. Turn it into a one-page case study with one picture, leaving out private details of others unless they agree.\n4. Write your résumé bullet and your STAR story, and say the story aloud once, timing it.\n5. Save all of it in one folder: this is your portfolio piece.',
      link: 'https://scrumguides.org/scrum-guide.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company repeats the same month-end report every month with no end date. Compared with building a new warehouse by next year, it is:',
    replies: [
      'A project, because it has deliverables',
      'Operations, because it repeats and has no end',
      'A project, because it costs money',
      'Operations, because it has a manager',
    ],
    right: 1,
    why: 'A project is temporary and creates a unique result. Repeating work with no end is operations. Both have deliverables, costs and managers.',
  },
  {
    ask: 'A client asks to add a feature that is outside the signed scope but promises it is small. The best first step is:',
    replies: [
      'Add it and hope no one notices the extra hours',
      'Say no and end the discussion',
      'Estimate its time and cost and take it to the sponsor',
      'Delay the whole project until the client forgets',
    ],
    right: 2,
    why: 'Scope changes are fine when the person with authority sees the cost. A change request shows the trade-off in time, money or scope.',
  },
  {
    ask: 'A team estimates: venue $9,000, catering $6,000, sound $3,000. They add a 10% contingency. The budget is:',
    replies: ['$19,800', '$18,000', '$19,000', '$20,800'],
    right: 0,
    why: 'Estimate = 9,000 + 6,000 + 3,000 = $18,000. Ten percent is $1,800, so the budget is $19,800.',
  },
  {
    ask: 'A task has optimistic 3 days, most likely 6 days and pessimistic 15 days. The three-point expected duration is:',
    replies: ['6 days', '8 days', '9 days', '7 days'],
    right: 3,
    why: '(3 + 4 × 6 + 15) ÷ 6 = (3 + 24 + 15) ÷ 6 = 42 ÷ 6 = 7 days.',
  },
  {
    ask: 'Task X takes 4 days with no predecessor. Y takes 7 days after X. Z takes 3 days after X. W takes 2 days after Y and Z. The critical path is:',
    replies: ['X, Z, W', 'X, Y, W', 'Y, W', 'X, Y, Z, W'],
    right: 1,
    why: 'X-Y-W = 4 + 7 + 2 = 13 days. X-Z-W = 4 + 3 + 2 = 9 days. The longer chain, X, Y, W, is critical, and Z has 4 days of slack.',
  },
  {
    ask: 'A task not on the critical path has 3 days of slack. It slips by 2 days. What happens to the project’s finish date?',
    replies: [
      'It does not change',
      'It moves 2 days later',
      'It moves 1 day later',
      'The critical path changes at once and the date moves 3 days',
    ],
    right: 0,
    why: 'Slack is the room a task has before it delays the end. A 2-day slip uses 2 of its 3 days, so the finish holds.',
  },
  {
    ask: 'A risk has a 25% chance of costing $12,000. Its expected monetary value is:',
    replies: ['$480', '$1,200', '$3,000', '$12,000'],
    right: 2,
    why: '0.25 × 12,000 = $3,000. EMV is probability times impact.',
  },
  {
    ask: 'A builder buys insurance so that a storm’s damage will be paid by the insurer. This risk response is:',
    replies: ['Avoid', 'Reduce', 'Accept', 'Transfer'],
    right: 3,
    why: 'Insurance moves the financial loss to another party. That is transfer. Avoid would be dropping the plan; reduce would lower the chance or size of the loss.',
  },
  {
    ask: 'A regulator can halt your project but wants only a quarterly report. On a power and interest grid, the best way to treat her is:',
    replies: [
      'Keep satisfied with the reports and milestones she needs',
      'Manage closely with daily updates',
      'Ignore her until something goes wrong',
      'Keep informed with weekly chat',
    ],
    right: 0,
    why: 'High power, low interest: keep her satisfied. Give her exactly what she needs on time and never surprise her.',
  },
  {
    ask: 'A team’s last three sprints finished 12, 15 and 18 points. The backlog has 75 points left. At the average velocity, about how many sprints remain?',
    replies: ['3', '4', '5', '6'],
    right: 2,
    why: 'Average velocity = (12 + 15 + 18) ÷ 3 = 15. The backlog of 75 points ÷ 15 = 5 sprints. It is a forecast to update each sprint.',
  },
  {
    ask: 'A WBS for a product launch lists “Design ads,” “Print flyers” and “Launch event,” but nothing for meetings, reports or approvals. What is wrong?',
    replies: [
      'Nothing; management work is never in a WBS',
      'The flyers should be split into ten boxes',
      'It is missing a project management box, so that work has no budget',
      'Launch events never belong in a WBS',
    ],
    right: 2,
    why: 'Managing the project is real work with real hours. Under the 100 percent rule it gets its own box, or its cost is paid for by nobody.',
  },
  {
    ask: 'Task Q has an earliest start of day 6 and a latest start of day 9. What is its total float?',
    replies: ['3 days', '6 days', '9 days', '15 days'],
    right: 0,
    why: 'Total float = LS − ES = 9 − 6 = 3 days. Q can slip up to three days before it delays the project.',
  },
  {
    ask: 'A task normally takes 6 days for $3,000. Crashed, it takes 4 days for $4,200. What is its crash cost per day saved?',
    replies: ['$300', '$1,200', '$700', '$600'],
    right: 3,
    why: 'Extra cost = 4,200 − 3,000 = $1,200. Days saved = 6 − 4 = 2. So $1,200 ÷ 2 = $600 a day.',
  },
  {
    ask: 'A project has EV $45,000, AC $50,000 and PV $40,000. Which is true?',
    replies: [
      'Over budget and ahead of schedule',
      'Under budget and ahead of schedule',
      'Over budget and behind schedule',
      'Under budget and behind schedule',
    ],
    right: 0,
    why: 'CPI = 45,000 ÷ 50,000 = 0.9, so over budget. SPI = 45,000 ÷ 40,000 = 1.125, so more work is done than planned: ahead of schedule.',
  },
  {
    ask: 'A project’s budget at completion is $80,000 and its CPI is 0.8. If performance continues, the estimate at completion is:',
    replies: ['$64,000', '$100,000', '$80,800', '$88,000'],
    right: 1,
    why: 'EAC = BAC ÷ CPI = 80,000 ÷ 0.8 = $100,000. Each dollar buys only 80 cents of work, so the whole job costs more.',
  },
  {
    ask: 'Which user story is written best?',
    replies: [
      'Set up the server',
      'Make checkout better',
      'As a parent, I want to pay school fees online, so that I do not have to visit the office',
      'Faster pages for everyone',
    ],
    right: 2,
    why: 'It names the user, the goal and the reason. The others are a technical task or vague wishes no tester could check.',
  },
  {
    ask: 'On a RACI chart, the row “Approve the budget” has two people marked A. What is the problem?',
    replies: [
      'None; two owners are safer',
      'Nobody is clearly accountable, so the decision can fall between them',
      'There must be at least three A’s',
      'A’s should never appear on budget rows',
    ],
    right: 1,
    why: 'Each row needs exactly one Accountable person. With two, each may assume the other owns it, and the decision stalls.',
  },
  {
    ask: 'A key vendor will deliver two weeks late, and the launch date will be missed unless the sponsor decides something. The weekly status should be:',
    replies: [
      'Green, to avoid alarming the sponsor',
      'Amber, and mention it next month',
      'No report until the vendor confirms',
      'Red, with the impact, options with costs and a recommendation',
    ],
    right: 3,
    why: 'Red means a decision is needed to hit the target. Reporting it early, with options and a recommendation, gives the sponsor the most choices.',
  },
  {
    ask: 'The scope of a job is still unclear, and the buyer wants to limit the risk of runaway costs. Which contract fits best?',
    replies: [
      'Time and materials with a not-to-exceed cap',
      'Fixed price with no change process',
      'Cost-reimbursable with no cap',
      'A handshake with no contract',
    ],
    right: 0,
    why: 'T&M suits unclear scope, and a not-to-exceed cap limits the buyer’s exposure. A fixed price on unclear scope invites padded bids and disputes.',
  },
  {
    ask: 'A project’s weekly reports were green for months, but the team knew it was in trouble. At the end it missed its date by a quarter. This is called:',
    replies: [
      'Fast-tracking',
      'A watermelon project: green outside, red inside',
      'Crashing the schedule',
      'Progressive elaboration',
    ],
    right: 1,
    why: 'A watermelon project hides red under green reports. The cure is fixed meanings for each color and a manager who takes bad news calmly.',
  },
];
