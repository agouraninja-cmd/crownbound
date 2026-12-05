// MGT 303 — Project Management. Professor Gunnar Stavnsbo, the Boardroom, in
// the Guild Hall. Four lessons and the final test; the shape is written at the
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
];
