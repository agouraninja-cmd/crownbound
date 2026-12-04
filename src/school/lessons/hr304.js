// HR 304 — Talent Development & Labor Relations. Professor Mirembe Kasozi, the
// Talent Room in the Guild Hall (stations: the demonstration table, the
// interview table; Odette the recruiting assistant; the Hawthorne lamp, the
// pyramid of needs). Training needs and designing learning; careers, coaching
// and succession; unions and collective bargaining; engagement and settling
// disputes. Onboarding and performance reviews are HR 301's ground, the
// employment statutes HR 302's, pay HR 303's: only pointed at here. American
// practice, as it is today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hr304-1',
    title: 'Training needs and designing learning',
    minutes: 13,
    goals: [
      'Tell a training problem from a problem training cannot fix',
      'Write a learning objective that can be measured',
      'Evaluate training with the four levels and work out its return',
    ],
    steps: [
      {
        say: 'Welcome to HR 304. The first idea is a warning: when something goes wrong, the usual answer is “send them to training.” Often that is wrong.',
        board: {
          title: 'HR 304 · Lesson 1: Training Needs',
          lines: [
            'Find the gap before you build the class',
            'Is it a skill problem or something else?',
            'Write objectives; design for adults',
            'Evaluate: four levels, and the return',
          ],
        },
      },
      { say: 'Picture a restaurant. New servers keep entering orders wrong. The manager says, “Put them in a training class.” Is that the answer?' },
      { say: 'Maybe. Training is a tool for one kind of gap: people do not know how, or cannot do it yet. You have to prove that is the gap first.' },
      {
        say: 'A training needs assessment looks at three levels. Start at the top and work down.',
        board: {
          title: 'Needs assessment: three levels',
          lines: [
            'Organization: what do our goals need people to do?',
            'Task: what does the job require? (job analysis, HR 301)',
            'Person: who falls short, and in what exactly?',
            'The gap = what should happen − what does happen',
          ],
        },
      },
      { say: 'Once you have a gap, ask why it exists. Two famous trainers, Robert Mager and Peter Pipe, gave one question that sorts it.' },
      {
        say: 'Ask it of every gap before spending a dollar.',
        board: {
          title: 'The question',
          lines: [
            '“Could they do it if their life depended on it?”',
            'YES → they have the skill. Look elsewhere:',
            '   unclear goals, no tools, no feedback, wrong incentives',
            'NO → they lack the skill: training may be the answer',
          ],
        },
      },
      {
        lab: {
          title: 'Why are the orders going out wrong?',
          at: 0,
          intro: 'Come to the demonstration table. Odette has laid out the restaurant’s facts. We will sort what is training and what is not.',
          steps: [
            {
              do: 'Read the first fact',
              ask: 'The ordering tablets freeze every few minutes, and servers fall back on paper. Training problem?',
              replies: ['Yes, retrain them on the tablet', 'No, it is a tool problem: fix the tablets', 'Yes, send them to a class on paper orders'],
              right: 1,
              why: 'They could enter orders correctly if the tool worked. A broken tool is not a skill gap, and a class would not unfreeze a tablet.',
            },
            {
              do: 'Read the second fact',
              ask: 'The menu has 14 new dishes, and servers were never shown the new codes. Training problem?',
              replies: ['No, it is an incentive problem', 'Yes, they lack the knowledge', 'No, fire the servers'],
              right: 1,
              why: 'They cannot do what they were never shown. This is a true knowledge gap, and a short session with a code sheet will close it.',
            },
            {
              do: 'Read the third fact',
              ask: 'Servers who enter orders correctly get no thanks, and those who rush get a bigger tip share. Training problem?',
              replies: ['Yes, train them to be careful', 'No: the rewards point at the wrong behavior', 'Yes, train them to rush'],
              right: 1,
              why: 'They know how to enter orders correctly. The system rewards speed, so a class on care will not stick. Change the incentive first.',
            },
            {
              do: 'Sort the three',
              see: 'Odette stacks them: tablets (tool), menu codes (training), tips (incentive). “One class,” she says, “would have fixed one of three. And cost us a day of service.”',
            },
          ],
          record: 'In your own words: what question do you ask before deciding a problem needs training?',
          after: 'That is the skill: you did not start with the class, you started with the cause.',
        },
      },
      {
        check: {
          ask: 'Cooks make the sauce correctly in training but skip a step on busy nights because the recipe card is hard to find. What is the gap?',
          replies: [
            'A knowledge gap: retrain the cooks',
            'A resource problem: put the card where they can see it',
            'An attitude problem: discipline the cooks',
            'A hiring problem: replace them',
          ],
          right: 1,
          why: 'They can do it, as shown in training. The card is hard to find, so the fix is a job aid within reach, which is cheaper and faster than a class.',
        },
      },
      { say: 'When training is the answer, start with the objective. It says what the learner will be able to DO, in a way you can see and measure.' },
      {
        say: 'Compare a weak objective with a strong one. Notice the verbs.',
        board: {
          title: 'A measurable learning objective',
          lines: [
            'Weak: “Understand how to use the register.”',
            'Strong: “Ring up a three-item sale on the register',
            '   without help, in under two minutes.”',
            'Parts: the behavior, the conditions, the standard',
            'Avoid: understand, know, learn about, appreciate',
          ],
        },
      },
      {
        code: {
          title: 'Write an objective',
          kind: 'write',
          prompt: 'New cashiers must learn to handle a refund. In one or two sentences, write a measurable learning objective: say what they will do, under what conditions, and to what standard.',
          starter: 'By the end of training, a new cashier will',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb (process, issue, complete, handle, give)', uses: '\\b(process|processes|issue|issues|complete|completes|handle|handles|give|gives|perform|performs|enter|enters)\\b', flags: 'i' },
            { name: 'Names refund', uses: 'refund', flags: 'i' },
            { name: 'Has a standard: a number (time, steps, errors)', uses: '\\b(\\d+|one|two|three|four|five|ten|zero|every|all)\\b', flags: 'i' },
            { name: 'Avoids vague verbs', lacks: '\\b(understand|know|learn about|appreciate|be aware|be familiar)\\b', flags: 'i' },
            { name: '15 to 50 words', words: [15, 50] },
          ],
          hints: [
            'Pick a verb you could watch someone do: process, complete, issue.',
            'Add a standard: “within three minutes,” “with no errors,” “following all five steps.”',
          ],
          solution: 'By the end of training, a new cashier will process a customer refund without help, following all five steps on the checklist and finishing within three minutes.',
          review: 'Looks for an observable verb (process, complete), the task named (a refund), a condition such as without help, and a number or standard that makes it measurable. Vague verbs like “understand” do not count.',
          after: 'Now anyone can check it: watch a cashier do a refund and time it. That is what makes it a good objective.',
        },
      },
      { say: 'Next, design. Malcolm Knowles said adults want to know why, bring their own experience, and want to solve real problems.' },
      {
        say: 'So the design follows. Short pieces, real tasks, practice with feedback, and practice spread over days beats one long cram.',
        board: {
          title: 'Choosing a method',
          lines: [
            'On the job + a coach: hands-on skills',
            'Classroom or live online: discussion, new concepts',
            'E-learning: facts and rules, at the learner’s pace',
            'Job aid (checklist, card): rare or complex tasks',
            'Always: practice, then feedback, then practice again',
          ],
        },
      },
      { say: 'Do not scorn the job aid. Pilots have flown with checklists for decades. For a task done rarely, a good card beats memory every time.' },
      { say: 'Last, evaluate. Donald Kirkpatrick’s four levels, from 1959, are still the standard way to ask: did the training work?' },
      {
        say: 'Four questions, going from easy to measure to most valuable.',
        board: {
          title: 'Kirkpatrick’s four levels',
          lines: [
            '1 Reaction: did they like it?',
            '2 Learning: can they now do it? (test, demonstration)',
            '3 Behavior: do they do it on the job, weeks later?',
            '4 Results: did the business improve? (fewer errors)',
          ],
        },
      },
      {
        check: {
          ask: 'Six weeks after a class, a manager watches whether servers use the new order codes at work. Which level is that?',
          replies: ['Level 1, reaction', 'Level 2, learning', 'Level 3, behavior', 'Level 4, results'],
          right: 2,
          why: 'Checking what people do on the job after the training is level 3, behavior. Level 2 checks they could do it in class; level 4 asks about business results.',
        },
      },
      { say: 'Level 4 often leads to a dollar figure. The return on a training investment compares what it gained with what it cost.' },
      {
        solve: {
          title: 'Return on training',
          prompt: 'A restaurant spends $20,000 on training: design, a trainer, and servers’ paid time. Over the next year, fewer wrong orders save $30,000. What is the return on investment, as a percent? ROI = (benefit − cost) ÷ cost × 100.',
          answer: 50,
          unit: 'percent',
          accept: ['50%'],
          hints: [
            'Net benefit = benefit − cost.',
            '30,000 − 20,000 = 10,000.',
            '10,000 ÷ 20,000 × 100 = 50.',
          ],
          solution: 'Net benefit = 30,000 − 20,000 = $10,000. ROI = 10,000 ÷ 20,000 × 100 = 50%. Every dollar spent returned its dollar plus 50 cents.',
          after: 'Right. Be honest about which part of the savings the training truly caused. Other changes may have helped.',
        },
      },
      {
        explain: {
          ask: 'A manager says, “Our sales are down. Send everyone to a sales class.” What would you ask before agreeing?',
          look: ['gap', 'cause', 'skill', 'tools', 'incentive', 'could'],
          model: 'I would ask what the gap is and why. Could they sell if it mattered? If the cause is tools, pay, prices or unclear goals, a class will not help. If they truly lack a skill, then build training for it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A training need is a skill gap. If they could do it when their life depended on it, fix tools, goals, feedback or rewards instead.',
      'A learning objective states a visible behavior, the conditions and the standard. Adults learn best from real tasks, with practice and feedback.',
      'Evaluate at four levels: reaction, learning, behavior, results. ROI = (benefit − cost) ÷ cost × 100.',
    ],
    words: [
      { term: 'needs assessment', means: 'a study of the organization, the task and the person to find a training need' },
      { term: 'performance gap', means: 'the difference between what should happen and what does' },
      { term: 'learning objective', means: 'a statement of what a learner will be able to do, and how well' },
      { term: 'job aid', means: 'a checklist or card that guides a task so it need not be memorized' },
      { term: 'andragogy', means: 'the study of how adults learn' },
      { term: 'Kirkpatrick levels', means: 'four levels of evaluating training: reaction, learning, behavior, results' },
      { term: 'ROI', means: 'return on investment: (benefit − cost) ÷ cost, as a percent' },
    ],
    homework: {
      deed: 'Diagnose one real performance problem and write its objective',
      how: 'Think of a problem you have seen at a job or a club (late reports, wrong orders). Ask the question: could they do it if their life depended on it? Write whether it is training or not, and why. If training, write one measurable objective.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hr304-2',
    title: 'Careers, coaching and succession',
    minutes: 13,
    goals: [
      'Tell a mentor, a coach and a sponsor apart',
      'Run a coaching conversation with the GROW questions',
      'Name the steps of succession planning and check bench strength',
    ],
    steps: [
      {
        say: 'Remember Marcus, whose exit form said “no clear path to a senior role”? Today we build the thing his company lacked: a way to grow.',
        board: {
          title: 'HR 304 · Lesson 2: Careers and Succession',
          lines: [
            'Career paths and development plans',
            'Mentor, coach, sponsor',
            'Coaching conversations: the GROW model',
            'Succession planning',
          ],
        },
      },
      { say: 'Career development is shared. The employee owns it, the manager supports it, and HR builds the structure that makes it possible.' },
      {
        say: 'A path need not be a ladder straight up. Firms offer three shapes.',
        board: {
          title: 'Three career shapes',
          lines: [
            'Ladder: promotion up one line (clerk → lead → manager)',
            'Lattice: sideways moves to build new skills',
            'Dual ladder: a technical track and a management track',
            '   so experts can rise without managing',
          ],
        },
      },
      { say: 'A development plan makes it real. It lists where the person wants to go, strengths, gaps, and two or three actions with dates, plus a check-in.' },
      { say: 'Good actions come in three kinds: experience on the job, exposure to other people, and education. Mostly it is experience: stretch projects.' },
      { say: 'Three helpers get mixed up. A mentor shares experience. A coach asks questions that build a skill. A sponsor uses influence to open doors.' },
      {
        say: 'Say them in a line each.',
        board: {
          title: 'Mentor, coach, sponsor',
          lines: [
            'Mentor: “Here is what I learned.” Advice and perspective',
            'Coach: “What do you think?” Questions to build a skill',
            'Sponsor: “I will put your name forward.” Uses clout',
          ],
        },
      },
      {
        check: {
          ask: 'A senior director recommends Priya for a big project and speaks up for her in a promotion meeting. What role is she playing?',
          replies: ['Mentor', 'Coach', 'Sponsor', 'Trainer'],
          right: 2,
          why: 'She is using her influence to open doors for Priya. A mentor would advise; a coach would ask questions. Sponsors are scarce and matter most for advancement.',
        },
      },
      { say: 'Now coaching. A coach asks more than tells. People own an answer they find themselves, and they act on it. The most-used frame is GROW.' },
      {
        say: 'Four steps, four kinds of question. Copy this down; you will use it with real people.',
        board: {
          title: 'GROW',
          lines: [
            'Goal: “What do you want to be different?”',
            'Reality: “What is happening now? What have you tried?”',
            'Options: “What could you do? What else?”',
            'Will: “What will you do, and by when?”',
          ],
        },
      },
      {
        lab: {
          title: 'A coaching conversation with Odette',
          at: 1,
          intro: 'Come to the interview table. Odette says she wants to get better at presenting. You are the coach. Pick the best question at each step.',
          steps: [
            {
              do: 'Open with the Goal',
              ask: 'Odette: “I want to present better.” Your best next question?',
              replies: ['“What would better look like in three months?”', '“You should take a speaking class.”', '“Why are you bad at presenting?”'],
              right: 0,
              why: 'It asks about her goal in her own words and makes it concrete. Advice too early takes the problem away from her, and a “why are you bad” question is an attack.',
            },
            {
              do: 'Explore the Reality',
              ask: 'She says she reads her slides and gets nervous. Your best question?',
              replies: ['“What happens in the first minute?”', '“Just practice more.”', '“Everyone gets nervous.”'],
              right: 0,
              why: 'It asks for facts and lets her see the pattern. Reassurance and advice both end the conversation instead of exploring what is happening.',
            },
            {
              do: 'Find Options',
              ask: 'She is stuck. Your best question?',
              replies: ['“What could you try? What else?”', '“Here are the three things I would do.”', '“Why have you not tried anything?”'],
              right: 0,
              why: '“What else?” pulls out more ideas than people expect. You can offer one of yours later, once hers are on the table.',
            },
            {
              do: 'Close with the Will',
              ask: 'She has two ideas. Your closing question?',
              replies: ['“Good luck with that.”', '“Which one will you do this week, and when?”', '“Let me know how it goes sometime.”'],
              right: 1,
              why: 'The Will step turns talk into a commitment with a time. Without it, the conversation ends in a warm feeling and no change.',
            },
          ],
          record: 'In your own words: why does a coach hold back advice until the Options step?',
          after: 'Notice you said very little. A good coach talks far less than the person being coached.',
        },
      },
      { say: 'Two cautions. Coaching is not a warning, so do not use it to hide a performance problem. And if safety or the law is at stake, say so plainly.' },
      { say: 'Now the firm’s side. Succession planning asks: if a key person left tomorrow, who could step in? You plan before the gap, not after.' },
      {
        say: 'The steps are short. Most firms follow them for roles where a vacancy would hurt.',
        board: {
          title: 'Succession planning',
          lines: [
            '1. Pick the critical roles',
            '2. Assess candidates: performance and potential',
            '3. Rate readiness: now, 1–2 years, 3+ years',
            '4. Build development plans to close the gaps',
            '5. Review every year; keep it moving',
          ],
        },
      },
      { say: 'Many firms rate people on a nine-box grid: performance across the bottom, potential up the side. The top right is your stars.' },
      {
        check: {
          ask: 'A technician is rated top performance but low potential for management, and loves hands-on work. In the nine-box this person is best…',
          replies: ['Promoted to manager', 'Kept in role, recognized and paid well', 'Moved out', 'Ignored'],
          right: 1,
          why: 'High performers who want to stay hands-on are the backbone. Promoting them into management often loses a great technician and gains a poor manager.',
        },
      },
      { say: 'A caution on “potential.” It is a judgment, and judgments carry bias. Use written criteria, compare in a group, and apply the same rules to everyone.' },
      {
        solve: {
          title: 'Bench strength',
          prompt: 'A firm names 16 critical roles. Four of them have no successor who is ready now. What percent of the critical roles have a ready-now successor?',
          answer: 75,
          unit: 'percent',
          accept: ['75%'],
          hints: [
            'First find how many roles do have a ready-now successor.',
            '16 − 4 = 12 roles are covered.',
            '12 ÷ 16 = 0.75, or 75%.',
          ],
          solution: 'Covered roles = 16 − 4 = 12. Bench strength = 12 ÷ 16 = 0.75, or 75%. The other 25% are the roles to plan for first.',
          after: 'That is the number a CEO wants. It shows where the firm is exposed if someone leaves.',
        },
      },
      {
        note: {
          prompt: 'Write one real question you would ask a coworker at the GOAL step, and one at the OPTIONS step.',
          example: 'Goal: What would a great quarter look like for you? Options: What else could you try?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Careers can be ladders, lattices or dual ladders. A development plan has a goal, strengths, gaps, two or three dated actions and a check-in.',
      'A mentor shares experience, a coach asks questions, a sponsor opens doors. GROW: Goal, Reality, Options, Will.',
      'Succession planning picks critical roles, rates readiness and builds plans. Bench strength: the share of roles with a ready-now successor.',
    ],
    words: [
      { term: 'career ladder', means: 'a path of promotions up one line of work' },
      { term: 'career lattice', means: 'a path that includes sideways moves to build skills' },
      { term: 'development plan', means: 'a written plan of goals and actions for a person’s growth' },
      { term: 'mentor', means: 'someone who shares experience and advice' },
      { term: 'sponsor', means: 'a senior person who uses influence to advance someone' },
      { term: 'GROW model', means: 'a coaching frame: Goal, Reality, Options, Will' },
      { term: 'succession planning', means: 'preparing people to fill critical roles before they open' },
      { term: 'bench strength', means: 'the share of critical roles with a successor ready' },
    ],
    homework: {
      deed: 'Hold a 15-minute GROW conversation with a real person',
      how: 'Ask a friend, a classmate or a coworker if you can coach them on a small goal. Use the four GROW steps and ask questions only. Afterward, write down how much you talked, which question worked best, and what they chose to do.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hr304-3',
    title: 'Unions and collective bargaining',
    minutes: 14,
    goals: [
      'Explain how a union is recognized and what employers must not do',
      'Sort bargaining topics into mandatory, permissive and illegal',
      'Say how a contract is bargained, costed and enforced through grievances',
    ],
    steps: [
      {
        say: 'Today is about unions. I am not here to be for them or against them. An HR leader must know the rules cold, because both sides can break them.',
        board: {
          title: 'HR 304 · Lesson 3: Unions',
          lines: [
            'The law: workers’ rights under the NLRA',
            'How a union is recognized',
            'Bargaining: what is required',
            'The contract and the grievance process',
          ],
        },
      },
      { say: 'The idea behind a union is simple. One worker bargains alone; many together bargain as one voice. That is collective bargaining.' },
      {
        say: 'The main U.S. law for private employers is the National Labor Relations Act of 1935. The NLRB, a federal agency, enforces it.',
        board: {
          title: 'The NLRA, in brief',
          lines: [
            'Covers most private-sector employers',
            'Section 7: the right to organize, bargain collectively,',
            '   and act together for mutual aid',
            'Public workers: covered by other federal or state laws',
            'Enforced by the NLRB',
          ],
        },
      },
      { say: 'Section 7 protects more than unions. Two or more workers talking together about pay or working conditions is protected, even with no union anywhere.' },
      {
        say: 'Now how a union gets in. It starts with the workers and ends with a vote.',
        board: {
          title: 'Becoming the bargaining representative',
          lines: [
            'Workers sign authorization cards',
            'About 30% sign → petition the NLRB for an election',
            'Secret-ballot vote: a majority of votes cast wins',
            'The NLRB certifies the union',
            'The employer must now bargain with it',
          ],
        },
      },
      { say: 'During a campaign, the law limits employers. A handy memory aid is TIPS: do not Threaten, Interrogate, make Promises, or Spy on union activity.' },
      {
        check: {
          ask: 'During an organizing drive, a supervisor asks a worker, “Did you sign a union card? Who else did?” What is this?',
          replies: [
            'Fine, because it is a casual question',
            'An unfair labor practice: interrogating workers',
            'A protected management right',
            'A required part of an election',
          ],
          right: 1,
          why: 'Asking who supports the union is interrogation, one of the TIPS. HR trains supervisors on these lines long before any drive begins.',
        },
      },
      { say: 'Once a union is certified, both sides must bargain in good faith: meet, exchange proposals and explain positions. It does not mean agreeing.' },
      {
        say: 'Not every topic is open to the same rules. The law sorts them into three.',
        board: {
          title: 'Three kinds of bargaining topics',
          lines: [
            'Mandatory: wages, hours, benefits, discipline, seniority',
            '   (each side must bargain, in good faith, on these)',
            'Permissive: allowed by agreement only (e.g. who sits',
            '   on each other’s bargaining team)',
            'Illegal: a clause the law forbids (e.g. closed shop)',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the proposals',
          at: 1,
          intro: 'Come to the interview table. Odette has the union’s proposal list and the firm’s own. Sort each item before the first session.',
          steps: [
            {
              do: 'Read: the hourly wage scale',
              ask: 'Which kind of topic is a wage scale?',
              replies: ['Mandatory', 'Permissive', 'Illegal'],
              right: 0,
              why: 'Wages are the core of mandatory subjects. Neither side may refuse to bargain over them, though neither must give in.',
            },
            {
              do: 'Read: overtime assignment rules',
              ask: 'Which kind of topic are the rules for assigning overtime?',
              replies: ['Mandatory: hours and conditions of work', 'Permissive', 'Illegal'],
              right: 0,
              why: 'Hours and working conditions are mandatory. Who gets extra shifts, and how it is decided, is the kind of everyday matter a contract exists to settle.',
            },
            {
              do: 'Read: who sits on the union’s team',
              ask: 'The firm demands that the union drop one of its chosen negotiators. Which kind of topic is that?',
              replies: ['Mandatory', 'Permissive: neither side must agree to it', 'Illegal'],
              right: 1,
              why: 'Each side picks its own negotiators. Insisting on it as a condition to bargain would itself be refusing to bargain in good faith.',
            },
            {
              do: 'Read: hire only union members',
              ask: 'A proposal says the firm may hire only people already in the union. What is it?',
              replies: ['Mandatory', 'Permissive', 'Illegal: a closed shop is banned'],
              right: 2,
              why: 'A closed shop has been unlawful since the Taft-Hartley Act of 1947. A clause may require paying dues after hire in some states; check state law.',
            },
          ],
          record: 'In your own words: what is the difference between a mandatory and a permissive topic?',
          after: 'Sorting first keeps the table from stalling. You will not waste a week arguing over something neither side must discuss.',
        },
      },
      { say: 'The result is a collective bargaining agreement. It usually covers wages, hours, benefits, seniority, “just cause” for discipline and grievances.' },
      { say: 'It often has two more clauses. A management rights clause lists what the firm decides alone, and a no-strike clause bars strikes during the contract.' },
      {
        say: 'HR does a great deal of the work behind the table. One piece is costing every proposal, because an increase compounds.',
        board: {
          title: 'Costing a proposal',
          lines: [
            'Ask: what is it worth in year 1? in year 3?',
            'Raise of r% a year for n years:',
            '   new payroll = payroll × (1 + r)^n',
            'Example: 3% for 2 years on $1,000,000',
            '   1,000,000 × 1.03 × 1.03 = $1,060,900',
          ],
        },
      },
      {
        solve: {
          title: 'Cost the union’s proposal',
          prompt: 'The current payroll is $2,000,000. The union proposes a 4% raise each year for three years. By how many dollars will the yearly payroll be higher in year 3 than today?',
          answer: 249728,
          unit: 'dollars',
          accept: ['$249,728'],
          hints: [
            'Each year multiplies payroll by 1.04, so after 3 years: × 1.04 × 1.04 × 1.04.',
            '1.04 cubed is 1.124864.',
            '2,000,000 × 1.124864 = 2,249,728. Subtract 2,000,000.',
          ],
          solution: '1.04³ = 1.124864. Payroll in year 3 = 2,000,000 × 1.124864 = $2,249,728. Increase over today = $249,728 a year. That is more than 3 × 4% × 2,000,000 would suggest, because raises compound.',
          after: 'Right. Add the cost of payroll taxes and benefits tied to pay, and you have the real figure to show the CFO.',
        },
      },
      { say: 'Bargaining runs in rounds: proposals, counterproposals, a tentative agreement, then a ratification vote by members. A mediator helps if talks stall.' },
      { say: 'The Federal Mediation and Conciliation Service offers mediators free. With no deal, the union may strike or the firm lock out, within legal limits.' },
      { say: 'After the contract, the daily work is the grievance procedure: a written path for a worker who thinks the contract was broken.' },
      {
        say: 'Typical steps. Each is a chance to solve it at the lowest level.',
        board: {
          title: 'A grievance, step by step',
          lines: [
            '1. Worker and steward raise it with the supervisor',
            '2. If not settled: the department head or HR',
            '3. If not settled: senior management and union officials',
            '4. Binding arbitration: a neutral decides; both abide',
          ],
        },
      },
      {
        check: {
          ask: 'A supervisor suspends a worker without the warning steps the contract requires. The worker’s union wants it undone. What is the proper route?',
          replies: [
            'An immediate strike',
            'A grievance under the contract, ending in arbitration if needed',
            'Nothing; supervisors may suspend anyone',
            'A new round of bargaining',
          ],
          right: 1,
          why: 'The contract has a no-strike clause and a grievance process for exactly this. It protects the worker and keeps the workplace running.',
        },
      },
      {
        explain: {
          ask: 'A manager says, “We have to bargain in good faith, so we must give the union what it asks.” What is wrong with that?',
          look: ['agree', 'meet', 'proposals', 'explain', 'counter', 'obligation'],
          model: 'Good faith means meeting, exchanging proposals and explaining your reasons. It does not require agreeing or making a concession. A firm may say no, as long as it is honest and keeps bargaining.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The NLRA protects the right to organize. A union is certified after a secret-ballot vote; employers avoid threats, interrogation, promises, spying.',
      'Bargain in good faith: meet, propose, explain, not necessarily agree. Wages and hours are mandatory; a closed shop is illegal.',
      'A contract covers pay, seniority, just cause, management rights and a grievance process ending in arbitration. Cost every proposal; raises compound.',
    ],
    words: [
      { term: 'NLRA', means: 'the National Labor Relations Act, the main law on private-sector unions' },
      { term: 'collective bargaining', means: 'workers negotiating together, through a union, with an employer' },
      { term: 'unfair labor practice', means: 'an action by an employer or union that the NLRA forbids' },
      { term: 'mandatory subject', means: 'a topic, like wages, that each side must bargain over' },
      { term: 'grievance', means: 'a worker’s formal complaint that a contract was broken' },
      { term: 'arbitration', means: 'a neutral person hears both sides and makes a binding decision' },
      { term: 'ratification', means: 'the union members’ vote to accept a contract' },
      { term: 'closed shop', means: 'an illegal arrangement: only union members may be hired' },
    ],
    homework: {
      deed: 'Read how an election works on the NLRB’s own page',
      how: 'Go to the NLRB’s page on conducting elections. Write the steps in order in your own words. Then write three things a supervisor may not do during a campaign, using TIPS. Finally, say whether your own state is a right-to-work state.',
      link: 'https://www.nlrb.gov/about-nlrb/what-we-do/conduct-elections',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hr304-4',
    title: 'Employee engagement and resolving disputes',
    minutes: 14,
    goals: [
      'Say what drives engagement and compute an eNPS',
      'Name the conflict styles and the steps of a dispute ladder',
      'Run a mediation: opening, interests, options, agreement',
    ],
    steps: [
      {
        say: 'Last lesson of the unit. Two linked ideas: how to keep people committed, and what to do when people disagree.',
        board: {
          title: 'HR 304 · Lesson 4: Engagement and Disputes',
          lines: [
            'What drives engagement; how to measure it',
            'Acting on what you learn',
            'Conflict styles and the dispute ladder',
            'Mediation: positions and interests',
          ],
        },
      },
      { say: 'Look at the lamp on the shelf. At Hawthorne, workers did better when they felt noticed. Engagement is that feeling grown into a program.' },
      { say: 'Engagement means people are committed and willing to give extra effort. It is different from satisfaction: a happy employee can still be coasting.' },
      {
        say: 'What drives it? Mostly the same few things, in surveys and in practice.',
        board: {
          title: 'What drives engagement',
          lines: [
            'Meaningful work and a clear purpose',
            'A good direct manager (often the biggest factor)',
            'A chance to grow and learn',
            'Recognition, and pay that feels fair',
            'A voice: being heard, and seeing something change',
          ],
        },
      },
      { say: 'Frederick Herzberg split it in 1959. Bad pay and conditions cause dissatisfaction, but fixing them does not motivate. Achievement and recognition do.' },
      { say: 'Measure it with a yearly survey and shorter pulse surveys. One popular question: “How likely are you to recommend us as a place to work, 0 to 10?”' },
      {
        say: 'That gives the employee net promoter score, or eNPS. It is one number you can follow.',
        board: {
          title: 'eNPS',
          lines: [
            'Promoters: 9 or 10 · Passives: 7 or 8 · Detractors: 0–6',
            'eNPS = % promoters − % detractors',
            'Range: −100 to +100. Passives do not count.',
            'Example: 50% promoters, 20% detractors → eNPS = +30',
          ],
        },
      },
      {
        solve: {
          title: 'Compute the eNPS',
          prompt: 'A company surveys 100 employees. 45 score 9 or 10, 30 score 7 or 8, and 25 score 0 to 6. What is the eNPS?',
          answer: 20,
          unit: 'points',
          accept: ['+20'],
          hints: [
            'Promoters are 45% of the people; detractors are 25%.',
            'Passives (the 30) are left out.',
            '45 − 25 = 20.',
          ],
          solution: 'Promoters: 45 of 100 = 45%. Detractors: 25 of 100 = 25%. Passives are ignored. eNPS = 45 − 25 = +20.',
          after: 'Right. Follow the trend, and compare departments, and with other firms. The single number matters less than what drives it.',
        },
      },
      { say: 'A survey’s worth is in what comes next. Share results, choose one or two actions, and report back: “You said, we did.” Asking and not acting is worse.' },
      {
        check: {
          ask: 'Engagement scores are low in one department only. What is the best first step?',
          replies: [
            'Replace its manager',
            'Meet with groups there to understand why, then act',
            'Send a company-wide thank-you email',
            'Wait for next year’s survey',
          ],
          right: 1,
          why: 'The score tells you where to look, not why. Talk to the people, then act on what you hear. Replacing a manager before you understand the cause may fix nothing.',
        },
      },
      { say: 'Now conflict. It will happen wherever people work together, and it is not always bad. Handled well, it sharpens ideas.' },
      {
        say: 'A well-known model, from Thomas and Kilmann, lists five styles. None is best. Each fits some moments.',
        board: {
          title: 'Five conflict styles',
          lines: [
            'Competing: win; good for emergencies',
            'Collaborating: solve it together; good for big issues',
            'Compromising: split the difference; good under time',
            'Avoiding: step back; good to cool down',
            'Accommodating: give way; good when it matters more to them',
          ],
        },
      },
      { say: 'Disputes at work usually climb a ladder: talk to the person, then the manager, then HR, then a mediator, then a formal hearing or arbitration.' },
      { say: 'Mediation is the rung HR likes most. A neutral helps two people find their own solution. It is voluntary and confidential; the neutral never decides.' },
      { say: 'Arbitration is different. A neutral hears both sides and decides, and the decision may be binding. Remember it from the union grievance steps.' },
      {
        say: 'A mediation follows a plain path. Learn the order; the rest is listening.',
        board: {
          title: 'Steps of a mediation',
          lines: [
            '1. Opening: rules, role, confidentiality',
            '2. Each person tells the story, uninterrupted',
            '3. Find the interests behind the positions',
            '4. Brainstorm options together',
            '5. Choose one; write it down; set a check-in',
          ],
        },
      },
      { say: 'The key idea comes from Roger Fisher and William Ury’s book Getting to Yes. A position is what someone demands. An interest is why they want it.' },
      { say: 'Two people may want the same desk. The position is “I get the window desk.” The interest might be light or quiet. Both can often be met.' },
      {
        lab: {
          title: 'A mediation: the corner desk',
          at: 1,
          intro: 'Come to the interview table. Dana and Eli both want the same corner desk. You are the mediator. Listen first, then help them find a way.',
          steps: [
            {
              do: 'Listen to Dana',
              ask: 'Dana: “I take customer calls all day. The corner is quiet; the open floor makes me make errors.” What is her interest?',
              replies: ['The corner desk itself', 'Quiet for customer calls', 'Beating Eli'],
              right: 1,
              why: 'The corner desk is her position. The quiet she needs to do her calls well is the interest, and quiet can be found in more than one place.',
            },
            {
              do: 'Listen to Eli',
              ask: 'Eli: “I do detailed data checks. I need to concentrate, and the corner has no foot traffic.” What is his interest?',
              replies: ['To keep his seniority', 'Focus to do detailed checks well', 'To annoy Dana'],
              right: 1,
              why: 'Eli also needs a calm spot to work. Both interests are about conditions for good work, not about who gets the particular desk.',
            },
            {
              do: 'Brainstorm options',
              ask: 'Which option meets both interests?',
              replies: ['Flip a coin for the desk', 'Dana takes calls in the small phone room; Eli gets the corner', 'Eli moves out because he is junior'],
              right: 1,
              why: 'Dana gets quiet for her calls and Eli keeps his focus. The coin leaves one loser, and seniority was not a reason either of them gave.',
            },
            {
              do: 'Write the agreement',
              see: 'You write it down: a two-week trial, with a check-in at the end of it. Both sign. “It was never about the desk,” Dana says. Eli nods.',
            },
          ],
          record: 'In your own words: how did finding the interests change the answer?',
          after: 'That is the mediator’s craft. You did not decide anything. You only helped them see what each one needed.',
        },
      },
      {
        check: {
          ask: 'In a mediation, one person wants to hear the mediator rule on who is right. What is the best response?',
          replies: [
            'Rule quickly to end the conflict',
            'Explain that the mediator does not decide, and help them find their own agreement',
            'End the session',
            'Ask HR to decide for them',
          ],
          right: 1,
          why: 'A mediator facilitates and does not judge. People keep agreements they build themselves. If a ruling is what they want, arbitration or a formal process is the route.',
        },
      },
      {
        code: {
          title: 'Open a mediation',
          kind: 'write',
          prompt: 'You are the mediator. In 4 to 7 sentences, give your opening to two coworkers: say who you are, that you will not decide, that it is voluntary and confidential, and that each will get to speak without interruption.',
          starter: '',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says the process is confidential', uses: 'confidential|private', flags: 'i' },
            { name: 'Says it is voluntary', uses: 'voluntar|your choice|free to|may (stop|leave|end)|can (stop|leave|end)|optional|opt out|choose to', flags: 'i' },
            { name: 'Says the mediator does not decide', uses: '(not|n[’\']t|never)\\s+(\\w+\\s+){0,3}(decid\\w*|decision\\w*|judg\\w*|take\\s+sides|rule\\b|ruling|pick\\b|determin\\w*|choose\\b)|no\\s+sides', flags: 'i' },
            { name: 'Each person speaks without interruption', uses: 'interrupt|uninterrupted|your turn|each of you|turn to speak|take turns|taking turns|in turn|equal time|cut off', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start with your role: “I am here to help the two of you talk. I will not decide who is right.”',
            'Then the ground rules: confidential; voluntary; each gets a turn without interruption.',
          ],
          solution: 'Thank you both for coming. I am here to help the two of you find a solution, and I will not decide who is right or take sides. Everything said here is confidential, and taking part is voluntary, so either of you may stop at any time. Each of you will have a turn to tell your story without interruption. Then we will look at what each of you needs and work on options together. Does that sound all right?',
          review: 'Looks for the mediator’s role (helps, does not decide), confidentiality, that taking part is voluntary, a turn for each side without interruption, and an invitation to begin. A calm, even tone matters more than length.',
          after: 'Good. A clear opening sets the rules and lowers the heat, before anyone has said a hard word.',
        },
      },
      {
        note: {
          prompt: 'Think of a real disagreement you had. Write the other person’s position, and the interest you think was behind it.',
          example: 'Position: he wanted the car Friday. Interest: he had a job interview across town.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Engagement is commitment and extra effort. The manager, purpose, growth, recognition and voice drive it. eNPS = % promoters − % detractors.',
      'Act on surveys: share results, pick one or two actions, report back. Conflict has five styles; disputes climb a ladder to mediation.',
      'A mediator does not decide: opening, each person’s story, interests behind positions, options, a written agreement. Interests often both can be met.',
    ],
    words: [
      { term: 'engagement', means: 'commitment to the work and willingness to give extra effort' },
      { term: 'pulse survey', means: 'a short, frequent survey that tracks how people feel' },
      { term: 'eNPS', means: 'employee net promoter score: % promoters minus % detractors' },
      { term: 'conflict style', means: 'a usual way of handling disagreement, such as competing or avoiding' },
      { term: 'mediation', means: 'a neutral helps two parties reach their own agreement; voluntary, not binding until signed' },
      { term: 'arbitration', means: 'a neutral hears both sides and decides' },
      { term: 'position', means: 'what a person says they want' },
      { term: 'interest', means: 'the need or reason behind a position' },
    ],
    homework: {
      deed: 'Separate position from interest in a real disagreement',
      how: 'Pick a real disagreement between two people you know (not an argument you are too close to). Write each person’s position and the interest behind it. Then list three options that could meet both interests. Share it with someone if you can.',
      link: 'https://www.mediate.com/articles/',
    },
  },
];

export const EXAM = [
  {
    ask: 'New servers keep making mistakes. They know the procedure and do it right when watched, but the point-of-sale screen is slow and they take shortcuts. What is the best fix?',
    replies: ['Repeat the training class', 'Fix the slow screen', 'Discipline the servers', 'Hire experienced servers'],
    right: 1,
    why: 'They could do it right, so this is not a skill gap. The slow tool causes the shortcuts. Training again would not help; fixing the tool would.',
  },
  {
    ask: 'Which learning objective is best written?',
    replies: [
      'Understand the refund policy',
      'Know how refunds work',
      'Appreciate customer service',
      'Process a refund without help in under three minutes',
    ],
    right: 3,
    why: 'It names a visible behavior, a condition and a standard. The others use verbs like understand, know and appreciate, which cannot be observed or measured.',
  },
  {
    ask: 'Six weeks after a class, observers check whether trainees use the new method on the job. Which Kirkpatrick level is that?',
    replies: ['Level 1: Reaction', 'Level 2: Learning', 'Level 3: Behavior', 'Level 4: Results'],
    right: 2,
    why: 'Checking whether people do it at work weeks later is level 3. Level 2 is whether they could do it right after class, and level 4 is the business result.',
  },
  {
    ask: 'A $40,000 training program saves $60,000 in its first year. What is the ROI?',
    replies: ['33%', '150%', '20%', '50%'],
    right: 3,
    why: 'ROI = (benefit − cost) ÷ cost = (60,000 − 40,000) ÷ 40,000 = 0.50, or 50%. Dividing by the benefit gives 33%, the usual slip.',
  },
  {
    ask: 'A manager recommends Jo for a stretch assignment and argues for her in a promotion meeting. Which of these is that manager acting as?',
    replies: ['Her sponsor', 'Her coach', 'Her trainer', 'Her mentee'],
    right: 0,
    why: 'Using influence to open doors is sponsorship. A mentor shares advice and a coach asks questions to build skill.',
  },
  {
    ask: 'In the GROW model, which question belongs to the Options step?',
    replies: ['“What do you want to be different?”', '“What is happening now?”', '“What will you do, and by when?”', '“What could you do? What else?”'],
    right: 3,
    why: 'Options explores possible actions. The first is Goal, the second Reality, and the third Will, the commitment that closes the conversation.',
  },
  {
    ask: 'A firm has 20 critical roles, and 14 have a successor who is ready now. What is its bench strength?',
    replies: ['70%', '60%', '30%', '14%'],
    right: 0,
    why: '14 of 20 = 0.70, or 70%. The other six roles are where the firm is exposed if a person leaves.',
  },
  {
    ask: 'During a union organizing drive, which action by a supervisor is an unfair labor practice?',
    replies: [
      'Telling workers the company’s honest view about the costs of dues',
      'Following the rules for who may enter the building',
      'Promising a raise if workers vote against the union',
      'Answering workers’ questions truthfully',
    ],
    right: 2,
    why: 'Promising a benefit to sway a vote is one of the TIPS (Threaten, Interrogate, Promise, Spy). A truthful opinion without a threat or promise is allowed.',
  },
  {
    ask: 'The union proposes a 3% raise each year for 3 years on a $1,000,000 payroll. About how much higher is the yearly payroll in year 3?',
    replies: ['$90,000', '$92,727', '$30,000', '$100,000'],
    right: 1,
    why: '1.03 × 1.03 × 1.03 = 1.092727. A payroll of $1,000,000 becomes $1,092,727, an increase of $92,727, a little more than 9% because raises compound.',
  },
  {
    ask: 'Two coworkers both want the same Friday off. One needs to attend a family event; the other wants to avoid a deadline. In mediation, what are these?',
    replies: ['Their positions', 'Their interests', 'Their options', 'Their agreements'],
    right: 1,
    why: 'The shared “I want Friday off” is the position. Each person’s reason, the event and the deadline, is the interest, and interests often allow a creative deal.',
  },
];
