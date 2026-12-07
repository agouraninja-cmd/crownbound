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

  // ═══════════════════════════════════════ Unit 2 · Practice ═══ Lesson 5
  {
    id: 'hr304-5',
    title: 'Practice: diagnosing a mixed performance gap',
    minutes: 13,
    goals: [
      'Gather evidence on a gap from data, workers and observation',
      'Split a mixed problem into skill, tool, information and incentive causes',
      'Credit training with only its fair share of a gain when working out ROI',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. You know the question from lesson one. Now the cases get harder, because real problems usually have more than one cause.',
        board: {
          title: 'HR 304 · Practice: Diagnosing Gaps',
          lines: [
            'A worked case: the call center',
            'Now you: the warehouse',
            'Mistakes people really make',
            'Isolating what training truly caused',
          ],
        },
      },
      { say: 'The case. A call center’s first-call resolution fell from 78% to 64% after a new billing system went live. The director asks for a two-day course.' },
      { say: 'Notice what she brought you: a solution, not a problem. Your job is to find the problem first, then see whether her solution fits it.' },
      {
        say: 'Here is how I worked it. Evidence comes from three places, and you need all three, because each one hides what the others show.',
        board: {
          title: 'Worked example: gather evidence',
          lines: [
            'Data: resolution rates by team and by hire date',
            'Talk: five agents, two team leads, the trainer',
            'Watch: sit beside agents for an hour of calls',
            'Then sort each cause: skill, tool, info, incentive',
          ],
        },
      },
      { say: 'What I found. Agents hired before the change resolve 70% of calls; agents hired after resolve 52%. The newer ones were never shown the billing codes.' },
      { say: 'And everyone, old or new, loses calls because the billing screen times out after 90 seconds. That one is a tool problem no course can fix.' },
      {
        check: {
          ask: 'Of those two findings, which one points at a true skill gap that training could close?',
          replies: [
            'The billing screen timing out after 90 seconds',
            'Newer agents never being shown the billing codes',
            'Both of them equally',
          ],
          right: 1,
          why: 'Newer agents cannot do what they were never taught, so that is a skill gap. The timeout hurts trained agents too, so it is a tool fault for IT.',
        },
      },
      { say: 'So my answer to the director: a short codes session for newer agents, a ticket to IT for the timeout, and a baseline so we can show what changed.' },
      {
        say: 'Before you try one, the mistakes I see most. Each one leads to a course that costs money and changes nothing.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Taking the requested solution as the diagnosis',
            'Asking only managers, never the people doing the job',
            'Assuming one cause for a mixed problem',
            'No baseline number, so no way to show a change',
          ],
        },
      },
      {
        lab: {
          title: 'Now you: the warehouse pick errors',
          at: 0,
          intro: 'Come to the demonstration table. A warehouse’s wrong-item shipments doubled this quarter. Odette has four facts from the floor. Sort each one.',
          steps: [
            {
              do: 'Read the first fact',
              ask: 'The new handheld scanners give the same beep for a right item and a wrong one. What kind of cause is this?',
              replies: ['A skill gap', 'A tool problem', 'An incentive problem'],
              right: 1,
              why: 'Pickers cannot tell a wrong scan from a right one, however skilled. Fix the scanner’s settings or the device, not the people.',
            },
            {
              do: 'Read the second fact',
              ask: 'Temporary pickers were put straight on the floor and never shown how to read the shelf labels. What kind of cause?',
              replies: ['A skill gap', 'A tool problem', 'An information problem with the labels'],
              right: 0,
              why: 'They were never taught to read the labels, so they cannot. A short hands-on session plus a label card is the right answer here.',
            },
            {
              do: 'Read the third fact',
              ask: 'Pickers earn a bonus per item picked, and nothing changes when an item is wrong. What kind of cause?',
              replies: ['A skill gap', 'A tool problem', 'An incentive problem'],
              right: 2,
              why: 'The bonus rewards speed alone. People who know how to pick carefully will still rush. Add accuracy to the bonus before anything else.',
            },
            {
              do: 'Read the fourth fact',
              ask: 'In aisles 9 to 12 the bin labels have faded in the sun. What kind of cause?',
              replies: ['An information problem: the labels', 'A skill gap', 'An incentive problem'],
              right: 0,
              why: 'Skilled pickers cannot read a label that is not there. Reprint the labels: it is cheap, and it fixes errors that no class would.',
            },
            {
              do: 'Sort the four',
              see: 'Odette lays them out: one skill gap, one tool, one incentive, one label problem. “If we had run a course for everyone,” she says, “we would have fixed a quarter of it.”',
            },
          ],
          record: 'Write the four causes and the fix you would propose for each, in one line each.',
          after: 'Good sorting. Most real gaps are mixed like this. Training owns one slice, and HR helps the business fix the rest.',
        },
      },
      { say: 'Now the money. When results improve after training, the training rarely deserves all the credit. Other fixes and the season help too.' },
      {
        say: 'Jack Phillips added a fifth level to Kirkpatrick’s four: ROI, with the training’s effect isolated first. Here are the usual ways to isolate it.',
        board: {
          title: 'Isolating the effect of training',
          lines: [
            'Control group: compare trained and not-yet-trained',
            'Trend line: what was already happening before?',
            'Estimates: ask the people closest, then discount',
            'ROI uses only the benefit credited to training',
          ],
        },
      },
      {
        solve: {
          title: 'ROI with the credit isolated',
          prompt: 'After the warehouse fixes, errors fell and saved $45,000 in a year. A control group suggests training caused 60% of that. The training cost $15,000. What is the ROI as a percent? ROI = (credited benefit − cost) ÷ cost × 100.',
          answer: 80,
          unit: 'percent',
          accept: ['80%'],
          hints: [
            'Credited benefit = 60% of $45,000.',
            '0.60 × 45,000 = 27,000. Now subtract the cost.',
            '(27,000 − 15,000) ÷ 15,000 × 100 = 80.',
          ],
          solution: 'Credited benefit = 0.60 × 45,000 = $27,000. Net = 27,000 − 15,000 = $12,000. ROI = 12,000 ÷ 15,000 × 100 = 80%.',
          after: 'Right. Had you claimed all $45,000, you would have reported 200%, and a sharp finance chief would have stopped trusting your numbers.',
        },
      },
      { say: 'Report a result like that as an estimate, and say how you got it. An honest 80% that a CFO believes is worth more than a 200% nobody does.' },
      {
        check: {
          ask: 'Half the pickers are trained in May, the rest in July. In June you compare their errors. What method of isolating is that?',
          replies: ['A trend line', 'A control group', 'A participant estimate', 'A smile sheet'],
          right: 1,
          why: 'Comparing those trained with those not yet trained, at the same time and in the same place, is a control group: the best way to isolate the effect.',
        },
      },
      { say: 'Check your own work with three questions. Did I hear from the people doing the job? Does every cause have evidence? Is there a baseline?' },
      {
        explain: {
          ask: 'Why should you split a mixed problem into its causes before proposing a training course?',
          look: ['cause', 'skill', 'tool', 'incentive', 'evidence', 'cost'],
          model: 'Because training fixes only skill gaps. If some errors come from tools, labels or rewards, a course for everyone costs money and leaves those causes in place. Split them, and fix each with the right tool.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Gather evidence from data, from the workers and from watching the work. Most real gaps have more than one cause.',
      'Sort each cause: skill, tool, information or incentive. Training fixes only the skill slice; the rest need other fixes.',
      'Isolate training’s share before ROI: a control group, a trend line or careful estimates. Credit only that share.',
    ],
    words: [
      { term: 'first-call resolution', means: 'the share of customer calls solved on the first contact' },
      { term: 'baseline', means: 'the measure taken before a change, to compare against later' },
      { term: 'control group', means: 'people not yet given the training, compared with those who were' },
      { term: 'isolating the effect', means: 'working out how much of a gain the training itself caused' },
      { term: 'Phillips ROI', means: 'a fifth evaluation level that turns isolated results into a return on investment' },
    ],
    homework: {
      deed: 'Diagnose a real slowdown in your own life by its causes',
      how: 'Pick a task that often goes wrong for you or a group you belong to (late homework, a missed shift handover). Write the gap as numbers: what should happen and what does. List the evidence you have. Sort each cause as skill, tool, information or incentive, and write one fix for each. Keep the page.',
      link: 'https://www.td.org/content/atd-blog/conducting-a-training-needs-analysis',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hr304-6',
    title: 'Practice: building and testing a short course',
    minutes: 13,
    goals: [
      'Lay out a short session with the ADDIE steps and more practice than talk',
      'Plan spaced refreshers so the learning lasts',
      'Measure learning with a pre-test and post-test, and plan level 3 before launch',
    ],
    steps: [
      {
        say: 'Last time you found a real skill gap. Today you build the course for it, and you plan how to prove it worked before anyone sits down.',
        board: {
          title: 'HR 304 · Practice: Build and Test',
          lines: [
            'ADDIE: the steps most trainers follow',
            'A worked session plan, minute by minute',
            'Spacing, so it is not forgotten',
            'Measure: pre-test, post-test, level 3',
          ],
        },
      },
      {
        say: 'Most instructional designers follow ADDIE, or a faster loop built on it. It is not a law, just a checklist that keeps you from skipping steps.',
        board: {
          title: 'ADDIE',
          lines: [
            'Analyze: the gap, the learners, the setting',
            'Design: objectives, methods, how you will test',
            'Develop: build the slides, practice, job aid',
            'Implement: run it; Evaluate: check every level',
          ],
        },
      },
      { say: 'The worked example: the billing-codes session for newer agents, built for the gap you found last time.' },
      { say: 'Its objective: resolve a billing-code call alone, with the right code, in under six minutes. Every minute of the plan serves that.' },
      {
        say: 'Here is the 45-minute plan. Look at where the time goes.',
        board: {
          title: 'A 45-minute session plan',
          lines: [
            '5 min: why it matters (play one real call)',
            '10 min: show the six codes, one example each',
            '20 min: practice calls in pairs, with a checklist',
            '5 min: post-test on the codes',
            '5 min: hand out the code card (the job aid)',
          ],
        },
      },
      { say: 'Only ten minutes are pure telling, under a quarter. Nearly half is practice with feedback. Beginners get that ratio backward.' },
      { say: 'Next, spacing. Hermann Ebbinghaus showed in the 1880s that memory fades fast after one session. Short reviews, spread out, slow the fading.' },
      {
        check: {
          ask: 'Which plan uses spacing best for the billing codes?',
          replies: [
            'One four-hour session on a single day',
            'The 45-minute session, then a five-minute quiz at one week and one month',
            'The 45-minute session, repeated the same afternoon',
          ],
          right: 1,
          why: 'Short reviews spread over days and weeks make learning last. Repeating it the same day or cramming it into one long session fades quickly.',
        },
      },
      {
        say: 'Now how you will measure, decided before you teach. One way for each Kirkpatrick level.',
        board: {
          title: 'Measure each level',
          lines: [
            'Level 1: three-question survey at the end',
            'Level 2: the same short test before and after',
            'Level 3: audit five calls per agent at six weeks',
            'Level 4: first-call resolution, trained vs not yet',
          ],
        },
      },
      { say: 'For level 2, give the same test before and after. The gain shows the learning. A high score before tells you they knew it already.' },
      {
        solve: {
          title: 'Learning gain',
          prompt: 'Twelve newer agents take a ten-question codes test before the session and again after it. Their average before is 52%; their average after is 81%. By how many percentage points did the average rise?',
          answer: 29,
          unit: 'points',
          accept: ['29 points', '29%'],
          hints: [
            'The gain is the after average minus the before average.',
            '81 − 52.',
          ],
          solution: 'Gain = 81 − 52 = 29 percentage points. That is level 2 evidence: they can now do on a test what most could not before.',
          after: 'Right. And note it is a gain on a test, not yet on the job. That is what level 3 is for.',
        },
      },
      {
        say: 'The design mistakes that sink most short courses. Check your plan against this list before you build a single slide.',
        board: {
          title: 'Common design mistakes',
          lines: [
            'Too much telling, too little practice',
            'A test of recall when the job needs a task done',
            'No plan for level 3 until after launch',
            'The manager left out, so no one reinforces it',
          ],
        },
      },
      { say: 'Managers decide level 3. Brief them before the class, ask them to watch for the new behavior, and to praise it when they see it.' },
      { say: 'Your turn. Write the level 3 plan for the codes session, the way you would hand it to the team leads.' },
      {
        code: {
          title: 'Write a level 3 evaluation plan',
          kind: 'write',
          prompt: 'In 3 to 5 sentences, write how you will check that the newer agents use the billing codes on the job: what behavior, when, how you will check, and who checks.',
          starter: 'We will check the training.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says when, in weeks or months', uses: '\\b(week|weeks|month|months)\\b', flags: 'i' },
            { name: 'Says how: observe, audit, review or a checklist', uses: '\\b(observ\\w*|audit\\w*|review\\w*|checklist|listen\\w*|sample\\w*)\\b', flags: 'i' },
            { name: 'Names who checks', uses: '\\b(lead|leads|manager|managers|supervisor|supervisors|coach|trainer|quality)\\b', flags: 'i' },
            { name: 'Names the behavior: the codes', uses: 'code', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Start with the behavior you want to see: the right billing code used on a real call.',
            'Then when (six weeks after), how (five recorded calls audited with a checklist) and who (the team lead).',
          ],
          solution: 'We want to see newer agents choose the right billing code on real calls without help. Six weeks after the session, each team lead will audit five recorded calls per agent using the same checklist used in practice. They will note whether the code was right and the call was resolved. Agents who miss two or more will get a short coaching session with the trainer.',
          review: 'Looks for the behavior named, a time some weeks after training, a concrete method (a call audit, observation, a checklist), who does the checking, and what happens with the results.',
          after: 'Good. With that written before launch, you will know in six weeks whether the class changed anything at work.',
        },
      },
      {
        check: {
          ask: 'Why brief the managers before the class runs?',
          replies: [
            'So they can skip the class themselves',
            'Because what managers notice and praise decides whether the behavior sticks at work',
            'Because the law requires managers to approve all training',
          ],
          right: 1,
          why: 'People do what their manager watches and rewards. A manager who knows the new behavior can reinforce it, which is what level 3 depends on.',
        },
      },
      { say: 'Check your design with one look: can you point to the minute where each objective is practiced, and to how each will be measured?' },
      {
        note: {
          prompt: 'Draw a 30-minute plan for something you could teach a friend. Mark which minutes are telling and which are practice.',
          example: 'Tying a bowline: 5 min why; 5 min show; 15 min practice in pairs; 5 min test with eyes shut.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'ADDIE: analyze, design, develop, implement, evaluate. Decide how you will test before you build.',
      'Spend more time on practice with feedback than on telling. Space short reviews over days and weeks so it lasts.',
      'Level 2 is a pre-test and a post-test; level 3 is planned before launch and depends on managers who notice and praise.',
    ],
    words: [
      { term: 'ADDIE', means: 'analyze, design, develop, implement, evaluate: a common course-design process' },
      { term: 'instructional designer', means: 'a person whose job is to plan and build training' },
      { term: 'spacing', means: 'spreading short reviews over time so learning lasts' },
      { term: 'pre-test and post-test', means: 'the same test given before and after training, to measure the learning' },
      { term: 'forgetting curve', means: 'how quickly memory fades after learning, first shown by Ebbinghaus' },
    ],
    homework: {
      deed: 'Plan a 30-minute lesson with a pre-test and a post-test',
      how: 'Choose a skill you could teach someone in 30 minutes (a spreadsheet formula, a recipe, a card game). Write one measurable objective, a minute-by-minute plan where at least half is practice, a five-question test to give before and after, and two dates for spaced reviews. Save it as one page.',
      link: 'https://www.td.org/content/atd-blog/the-addie-model-explained',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hr304-7',
    title: 'Practice: coaching questions and the nine-box',
    minutes: 13,
    goals: [
      'Catch the four common coaching mistakes and rewrite the question',
      'Place people on a nine-box grid by performance and potential',
      'Work out ready-now bench strength and read what it means',
    ],
    steps: [
      {
        say: 'In lesson two you met GROW. Today you practice it until the questions come easily, and then you practice the talent review that sits beside it.',
        board: {
          title: 'HR 304 · Practice: Coaching and the Nine-Box',
          lines: [
            'Four coaching mistakes, and their fixes',
            'A coaching round at the interview table',
            'The nine-box: performance and potential',
            'Bench strength, ready now',
          ],
        },
      },
      {
        say: 'Here are the mistakes I hear from new coaches most often. All four take the thinking away from the person being coached.',
        board: {
          title: 'Coaching mistakes → fixes',
          lines: [
            'Giving advice → “What have you tried so far?”',
            'Closed questions → begin with what or how',
            '“Why did you…?” sounds like blame → “What led to…?”',
            'No commitment → “What will you do, and by when?”',
          ],
        },
      },
      { say: 'A worked example. A team lead, Ravi, says his reports are always late. A poor coach says, “Just start them earlier.” That is advice, not coaching.' },
      { say: 'A good coach asks, “What does a late week look like, from Monday on?” Ravi finds he starts on time but waits two days for numbers from finance.' },
      { say: 'Now the real problem is in the open, and Ravi found it himself. He will own the fix far more than he would own your advice.' },
      { say: 'Your turn next, at the interview table. First, a quick question.' },
      {
        check: {
          ask: 'Which is the best coaching question for the Reality step?',
          replies: [
            'Why are your reports always late?',
            'Have you tried a calendar reminder?',
            'What happens between the day you start and the day it is due?',
            'Do you think you could do better?',
          ],
          right: 2,
          why: 'It is open, it asks for facts, and it does not blame. “Why” sounds like an accusation, the second is advice, and the last is closed.',
        },
      },
      {
        lab: {
          title: 'A coaching round with Odette',
          at: 1,
          intro: 'Come to the interview table. Odette wants to move from recruiting into training. You coach her. Choose your next question each time.',
          steps: [
            {
              do: 'Open the conversation',
              ask: 'Odette sits down. What do you ask first?',
              replies: ['“What would you like to get out of our talk today?”', '“You should get a training certificate.”', '“Why haven’t you moved already?”'],
              right: 0,
              why: 'Start with her goal for the talk. Advice and a “why” question both put you in charge of a decision that is hers.',
            },
            {
              do: 'Explore where she is now',
              ask: 'She says, “To run onboarding sessions within a year.” Your next question?',
              replies: ['“Which sessions have you run so far, and how did they go?”', '“That is too ambitious.”', '“Is a year enough?”'],
              right: 0,
              why: 'Reality: open and factual. Judging her goal or asking a yes-or-no question would stop her thinking.',
            },
            {
              do: 'Widen the options',
              ask: 'She has run two sessions for new recruiters. What now?',
              replies: ['“Do the certificate.”', '“What could you do to get more practice? What else?”', '“Ask your manager.”'],
              right: 1,
              why: 'Options: ask for several, then ask “what else?” once more. The third idea is often the best one.',
            },
            {
              do: 'Close with a commitment',
              ask: 'She lists four ideas. How do you close?',
              replies: ['“Good luck!”', '“Pick all four.”', '“Which one will you do first, and by when?”'],
              right: 2,
              why: 'Will: a specific action and a date. Without it, a good talk fades by Friday.',
            },
            {
              do: 'Hear her answer',
              see: 'Odette says, “I’ll offer to co-run next month’s onboarding with the trainer, and ask her for feedback. By Friday.” She writes it down herself.',
            },
          ],
          record: 'Write the four questions you chose, one for each GROW step.',
          after: 'That was coaching. You did not tell her one thing to do, and she left with a plan that is hers.',
        },
      },
      {
        say: 'Now the talent review. Many firms place people on a nine-box grid: performance across, potential up. Each axis is low, medium or high.',
        board: {
          title: 'The nine-box grid',
          lines: [
            'Across: performance now (low, medium, high)',
            'Up: potential for larger roles (low, medium, high)',
            'Top right: high both: a likely successor',
            'High performance, low potential: keep and value',
            'Low performance anywhere: find the cause first',
          ],
        },
      },
      { say: 'The mistake here is treating potential as performance. A top salesperson may have little wish or aptitude to manage. Both are fine, but different.' },
      { say: 'Potential should rest on evidence: how fast they learn, how they handle new problems, and whether they want a bigger role. Ask them.' },
      {
        check: {
          ask: 'Ana is the best nurse on her unit but has said she never wants to manage. Where does she belong on the grid?',
          replies: [
            'High performance, lower potential to manage: keep, reward and grow her as an expert',
            'Top right: make her the next manager anyway',
            'Low performance: she lacks ambition',
          ],
          right: 0,
          why: 'Her performance is high. Her potential for a management role is lower because she does not want it. An expert track keeps her growing.',
        },
      },
      {
        say: 'From the grid you build the succession chart: for each critical role, who is ready now, who in one to two years, and who in three or more.',
        board: {
          title: 'Readiness for a critical role',
          lines: [
            'Ready now: could step in tomorrow',
            'Ready in 1–2 years: with a development plan',
            'Ready in 3+ years: early talent to watch',
            'No one: the role is exposed',
          ],
        },
      },
      {
        solve: {
          title: 'Ready-now bench strength',
          prompt: 'A hospital names 12 critical roles. For 5 of them, someone is ready now. For 4, the best successor is 1–2 years away, and for 3 there is no one. What percent of critical roles have a ready-now successor? Round to one decimal place.',
          answer: 41.7,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['41.7%', '42%'],
          hints: [
            'Ready-now bench strength = roles with a ready-now successor ÷ all critical roles.',
            '5 ÷ 12 = 0.4167. Now make it a percent.',
          ],
          solution: '5 ÷ 12 = 0.4167, or about 41.7%. Seven roles lack a ready-now successor, and three of them have no one at all.',
          after: 'Right. Those three empty roles are where development money should go first.',
        },
      },
      { say: 'Check your own grid by asking: what evidence put each person in that box? If the answer is “I just know,” the placement is a guess.' },
      { say: 'And watch for bias. People who look or sound like the leaders in the room get rated higher potential. Calibration across managers helps.' },
      {
        explain: {
          ask: 'What is the difference between performance and potential, and why does it matter for succession?',
          look: ['now', 'future', 'role', 'evidence', 'want', 'successor'],
          model: 'Performance is how well someone does their current job. Potential is whether they could grow into a larger one, which also depends on whether they want to. Mixing them up promotes great experts into roles they do not suit.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Good coaching asks open, blame-free questions and ends with a specific action and a date. Advice takes the ownership away.',
      'The nine-box places people by performance now and potential for larger roles. They are not the same thing.',
      'Ready-now bench strength = roles with a ready-now successor ÷ critical roles. Develop for the empty roles first.',
    ],
    words: [
      { term: 'open question', means: 'a question that cannot be answered yes or no, often starting with what or how' },
      { term: 'nine-box grid', means: 'a chart placing people by performance and potential, each low, medium or high' },
      { term: 'potential', means: 'the ability and wish to grow into a larger role' },
      { term: 'talent review', means: 'a meeting where leaders discuss people’s performance, potential and development' },
      { term: 'ready now', means: 'a successor who could step into a role at once' },
    ],
    homework: {
      deed: 'Hold a second coaching talk and log your questions',
      how: 'Ask a friend or classmate for 15 minutes on a goal of theirs. Use GROW, and avoid the four mistakes: no advice, open questions, no “why did you,” a commitment with a date. Afterward write down every question you asked and mark any that were advice or closed. Note one thing to do better.',
      link: 'https://www.mindtools.com/a3ry6l8/the-grow-model-of-coaching-and-mentoring',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hr304-8',
    title: 'Practice: costing a package and bargaining on interests',
    minutes: 14,
    goals: [
      'Cost a wage offer with its roll-up, not the raise alone',
      'Know your BATNA and the zone where a deal is possible',
      'Reframe a heated statement into an interest a mediator can work with',
    ],
    steps: [
      {
        say: 'In lesson three you costed a raise. Today the numbers get real, and then we practice the bargaining and mediation skills that go with them.',
        board: {
          title: 'HR 304 · Practice: Bargaining',
          lines: [
            'Roll-up: what a raise really costs',
            'BATNA and the zone of agreement',
            'Positional vs interest-based bargaining',
            'Reframing: from blame to interests',
          ],
        },
      },
      { say: 'A raise costs more than the raise. Some costs move with pay. People in bargaining call these the roll-up, and forgetting them is the classic error.' },
      {
        say: 'Here are the usual roll-up items. Check each one against the actual contract and plan documents.',
        board: {
          title: 'The roll-up',
          lines: [
            'Employer payroll tax: Social Security 6.2% + Medicare 1.45%',
            'Overtime: paid at 1.5 times the new, higher rate',
            'Retirement match set as a percent of pay',
            'Paid leave: each paid hour now costs more',
          ],
        },
      },
      { say: 'Worked example. A payroll of $1,000,000 gets a 3% raise: $30,000. Add the employer’s 7.65% payroll tax on that raise: $2,295. Total $32,295.' },
      {
        solve: {
          title: 'Now you: a raise with its payroll tax',
          prompt: 'A plant’s base payroll is $2,000,000. The union proposes a 4% raise. Counting the employer’s payroll tax of 7.65% on the added pay, what is the first-year cost of the raise, in dollars?',
          answer: 86120,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$86,120'],
          hints: [
            'First the raise: 4% of $2,000,000.',
            'The raise is $80,000. Now add 7.65% of it.',
            '80,000 × 1.0765 = 86,120.',
          ],
          solution: 'Raise = 0.04 × 2,000,000 = $80,000. Payroll tax on it = 0.0765 × 80,000 = $6,120. Total = $86,120 in the first year.',
          after: 'Right. Overtime and a pay match push it higher; pay above the Social Security wage base skips the 6.2%. Ask payroll for real figures.',
        },
      },
      { say: 'Mistakes I see in costing: only year one, forgetting that raises compound, and leaving out roll-up. Cost every year of the contract.' },
      { say: 'Cost the other side’s proposals and your own the same way, so the numbers on both sides of the table can be trusted.' },
      {
        say: 'Now the bargaining itself. Roger Fisher and William Ury’s Getting to Yes gave negotiators two tools that are still used everywhere.',
        board: {
          title: 'BATNA and the zone',
          lines: [
            'BATNA: your best alternative if no deal is made',
            'Never accept less than your BATNA',
            'The zone of possible agreement (ZOPA):',
            '   between your walk-away point and theirs',
          ],
        },
      },
      {
        check: {
          ask: 'The company will pay up to a 4% raise. The union will settle for nothing under 3%. Is there a zone of possible agreement?',
          replies: [
            'Yes, anywhere from 3% to 4%',
            'No, their numbers differ',
            'Only at exactly 3.5%',
          ],
          right: 0,
          why: 'The company’s walk-away is 4% and the union’s is 3%. Any figure between them is better for both than no deal, so the zone is 3% to 4%.',
        },
      },
      { say: 'Positional bargaining is offer and counter-offer on one number. Interest-based bargaining asks what each side needs, then builds options together.' },
      { say: 'Example: the union wants a 5% raise; the interest behind it is keeping up with child-care costs. A child-care stipend might meet it for less.' },
      {
        say: 'Mediators use the same idea in a dispute. They reframe: restate a heated line in neutral words that name the need behind it.',
        board: {
          title: 'Reframing',
          lines: [
            'Heard: “She never listens. She’s impossible.”',
            'Reframed: “It sounds like being heard on the',
            '   schedule really matters to you.”',
            'Drop the blame; keep the feeling; name the need',
          ],
        },
      },
      { say: 'A reframe is not agreement. It tells the speaker they were heard and tells the other person what is really at stake, without the insult.' },
      { say: 'Now you try one. Keep the feeling, drop every loaded word, and name what the person needs.' },
      {
        code: {
          title: 'Reframe a heated statement',
          kind: 'write',
          prompt: 'A worker in mediation says: “He always dumps his calls on me and I’m sick of it.” Rewrite it as a mediator’s neutral reframe in one or two sentences that names the interest underneath.',
          starter: 'He always dumps his calls on me and I’m sick of it.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Opens as a reflection (it sounds like, I hear, it seems)', uses: '\\b(sounds like|sounds as if|I hear|I’m hearing|I\'m hearing|it seems|you seem|you feel)\\b', flags: 'i' },
            { name: 'Names the interest: a fair share of the work', uses: '\\b(fair|fairly|share|shared|balance|balanced|even|evenly|workload)\\b', flags: 'i' },
            { name: 'Drops the blame words', lacks: '\\b(dumps?|sick|always|lazy|never)\\b', flags: 'i' },
            { name: '10 to 45 words', words: [10, 45] },
          ],
          hints: [
            'Begin with a reflection: “It sounds like…”',
            'Name the need, not the accusation: a fair share of the calls, a workload that is balanced.',
          ],
          solution: 'It sounds like the calls are not being shared evenly, and having a fair, balanced workload really matters to you.',
          review: 'Looks for a reflective opening, the underlying interest named (a fair or balanced share of the work), the feeling acknowledged without blame, and none of the loaded words from the original.',
          after: 'Good. Now the other worker can respond to a need, not an attack. That is how mediations turn.',
        },
      },
      {
        check: {
          ask: 'Which is the best reason to cost every year of a three-year contract, not just the first?',
          replies: [
            'Raises compound, so years two and three cost more than year one',
            'The law requires a three-year budget',
            'The first year never matters',
          ],
          right: 0,
          why: 'Each raise builds on the last, and roll-up grows with it. A deal that looks affordable in year one can strain the budget by year three.',
        },
      },
      {
        note: {
          prompt: 'Think of a choice you are deciding now (a job offer, a purchase). Write your BATNA: what you will do if this deal falls through.',
          example: 'Job offer: if they will not meet $52,000, my BATNA is staying in my current job and applying to two other firms.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cost a raise with its roll-up: payroll tax of 7.65%, overtime, pay-linked benefits. Cost every year; raises compound.',
      'Know your BATNA and never accept less. A deal is possible only between the two sides’ walk-away points.',
      'Interest-based bargaining and mediation both look past positions to needs. A reframe names the need without the blame.',
    ],
    words: [
      { term: 'roll-up', means: 'the costs that rise automatically when pay rises, such as payroll tax and overtime' },
      { term: 'BATNA', means: 'best alternative to a negotiated agreement: what you will do if there is no deal' },
      { term: 'ZOPA', means: 'zone of possible agreement: the range between the two sides’ walk-away points' },
      { term: 'positional bargaining', means: 'trading offers and counter-offers on fixed demands' },
      { term: 'interest-based bargaining', means: 'bargaining that starts from each side’s needs and builds options together' },
      { term: 'reframe', means: 'a mediator’s neutral restatement that names the need behind a heated statement' },
    ],
    homework: {
      deed: 'Write your BATNA and walk-away point for a real decision',
      how: 'Pick a real decision with a negotiation in it: a pay offer, a rent renewal, a used-bike price. Write what you want, your BATNA, your walk-away point, and your guess at the other side’s. Is there a zone of agreement? Then write two interests on each side and one option that meets both. Keep the page.',
      link: 'https://www.pon.harvard.edu/tag/batna/',
    },
  },

  // ══════════════════════════════════════ Unit 3 · On the Job ═══ Lesson 9
  {
    id: 'hr304-9',
    title: 'On the job: a program for new supervisors',
    minutes: 14,
    goals: [
      'Turn a manager’s vague request into a clear development problem',
      'Build a program on the 70-20-10 idea with an individual development plan',
      'Cost the program per person and propose it in a short email',
    ],
    steps: [
      {
        say: 'Welcome to the On the Job unit. Each lesson is a case like the ones that land on an HR desk. Today, a request from a vice president.',
        board: {
          title: 'HR 304 · On the Job: New Supervisors',
          lines: [
            'The request, and the questions you ask back',
            '70-20-10: where development happens',
            'The individual development plan (IDP)',
            'Cost it, then propose it by email',
          ],
        },
      },
      { say: 'The email reads: “We promoted 18 people to supervisor this year. Their teams’ turnover is up. I need leadership training. Budget is tight.”' },
      { say: 'Do not start shopping for a course. Start with the questions from unit one, asked politely. A good HR partner asks before buying.' },
      { say: 'Buying a course first is how firms spend money and change nothing. Four questions back can save the whole budget.' },
      {
        say: 'These are the questions I would send back, in one short reply.',
        board: {
          title: 'Questions back to the VP',
          lines: [
            'Which teams lost people, and what did exit interviews say?',
            'What do good supervisors here do that new ones don’t?',
            'What were the new supervisors given when promoted?',
            'What result would tell you this worked?',
          ],
        },
      },
      { say: 'The answers come back. Exit interviews mention unclear schedules and no feedback. The new supervisors got a title and a login, nothing else.' },
      { say: 'So this is partly a skill gap: giving feedback and planning a schedule were never taught. It is also an onboarding gap, which HR 301 covers.' },
      {
        say: 'Now the design. A rule of thumb from the Center for Creative Leadership says most growth happens on the job, not in a classroom.',
        board: {
          title: '70-20-10 (a rule of thumb)',
          lines: [
            '70: learning by doing: stretch tasks, real problems',
            '20: learning from others: coaching, mentors, peers',
            '10: formal learning: courses, reading, workshops',
            'A program uses all three, not just the 10',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the supervisor program is the “20”?',
          replies: [
            'A two-day workshop on giving feedback',
            'Pairing each new supervisor with an experienced one for monthly talks',
            'Leading next month’s schedule redesign themselves',
          ],
          right: 1,
          why: 'Learning from others is the 20: a mentor or peer coach. The workshop is the 10, and leading a real project is the 70.',
        },
      },
      {
        say: 'Each supervisor gets an individual development plan. Many firms keep it in their learning management system, the LMS. It is one page.',
        board: {
          title: 'An individual development plan (IDP)',
          lines: [
            'Goal: one skill, stated as a behavior',
            'Actions: a stretch task, a mentor, one course',
            'Support: what the manager will provide',
            'Dates: a check-in at 30, 60 and 90 days',
            'Evidence: how we will know it changed',
          ],
        },
      },
      { say: 'One point of fairness. Development is a benefit of the job. Offer the program to every new supervisor on the same terms, and track who takes part.' },
      {
        solve: {
          title: 'Cost per supervisor',
          prompt: 'The program’s workshop costs $18,000. The 18 supervisors each spend 16 paid hours in it at $50 an hour. Materials and the room cost $3,600. What is the full cost per supervisor, in dollars?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000'],
          hints: [
            'Paid time: 18 × 16 × $50.',
            'Paid time is $14,400. Total = 18,000 + 14,400 + 3,600.',
            'Total $36,000, divided by 18 people.',
          ],
          solution: 'Paid time = 18 × 16 × 50 = $14,400. Total = 18,000 + 14,400 + 3,600 = $36,000. Per supervisor = 36,000 ÷ 18 = $2,000.',
          after: 'Right. Many people forget the paid time, and it is often the largest cost of all.',
        },
      },
      { say: 'Set that beside the cost of turnover. Replacing a worker often costs a large share of a year’s pay. A few saved hires can pay for the program.' },
      {
        say: 'The proposal goes in a short email. Busy leaders read the first lines and decide. Put the answer first.',
        board: {
          title: 'The proposal email',
          lines: [
            'Line 1: what you recommend, and what it costs',
            'Why: the cause you found, in one or two lines',
            'What: the program’s three parts (70, 20, 10)',
            'How we will know: the measure and the date',
            'The ask: approval, or a 15-minute talk',
          ],
        },
      },
      {
        code: {
          title: 'Write the proposal email',
          kind: 'write',
          prompt: 'Write the body of your email to the VP in 5 to 8 sentences. Recommend the program, give the cost of $36,000 ($2,000 a supervisor), say the cause you found, name its parts, say how you will measure it, and ask for approval.',
          starter: 'Hi, here is some information about training.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Gives the cost', uses: '36,000|36000|2,000|2000', flags: 'i' },
            { name: 'Recommends something', uses: '\\b(recommend|propose|suggest)\\w*', flags: 'i' },
            { name: 'Names a mentor or coach', uses: '\\b(mentor|mentors|coach|coaching|peer)\\w*', flags: 'i' },
            { name: 'Says how it will be measured', uses: '\\b(turnover|measure|track|retention|exit)\\w*', flags: 'i' },
            { name: 'Asks for approval or a meeting', uses: '\\b(approv\\w*|approve|meet|talk|call|minutes)\\b', flags: 'i' },
            { name: '80 to 180 words', words: [80, 180] },
          ],
          hints: [
            'Open with the answer: “I recommend a 90-day program for our 18 new supervisors, at $36,000, or $2,000 each.”',
            'Then one line on the cause, one on the parts (a real project, a mentor, a feedback workshop), one on the measure, and the ask.',
          ],
          solution: 'I recommend a 90-day development program for our 18 new supervisors, at a total cost of $36,000, or $2,000 each. Exit interviews point to unclear schedules and little feedback, and the new supervisors were never taught either skill. Each supervisor would lead one real scheduling project, meet monthly with an experienced mentor, and attend a two-day feedback workshop. Each would have a one-page development plan with check-ins at 30, 60 and 90 days. We will measure turnover in their teams against last year, and survey their teams at 90 days. Could you approve the program this week, or give me 15 minutes to talk it through?',
          review: 'Looks for the recommendation and its cost in the first line, the cause in plain words, the three kinds of learning, a measure tied to the business problem (turnover), and a clear ask. Short sentences and no jargon.',
          after: 'Good. A VP can say yes to that in one reading, and knows how you will prove it worked.',
        },
      },
      {
        check: {
          ask: 'What should go in the first line of a proposal email to a busy leader?',
          replies: [
            'The history of leadership training',
            'Your recommendation and what it costs',
            'An apology for the long email',
          ],
          right: 1,
          why: 'Leaders often decide from the first lines. Put the answer and the cost first, then the reasons, then the details.',
        },
      },
      {
        note: {
          prompt: 'Write the one skill you most want to build this year as an IDP goal, with one 70, one 20 and one 10 action.',
          example: 'Goal: present to a group without notes. 70: lead our team’s weekly update. 20: ask Sam for feedback after each. 10: a free public-speaking course.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Answer a training request with questions first: the cause, what good looks like, what people were given, and the result wanted.',
      'Build on 70-20-10: learning by doing, from others and in courses. Each person gets a one-page IDP with dates and evidence.',
      'Cost per person includes paid time. Propose in a short email: recommendation and cost first, then cause, parts, measure and the ask.',
    ],
    words: [
      { term: '70-20-10', means: 'a rule of thumb that most development comes from doing, then from others, then from courses' },
      { term: 'IDP', means: 'individual development plan: one page of a person’s growth goal, actions, support and dates' },
      { term: 'LMS', means: 'learning management system: software that assigns, delivers and tracks training' },
      { term: 'stretch assignment', means: 'a real task a little beyond someone’s current skill, chosen to help them grow' },
      { term: 'HR business partner', means: 'an HR professional who advises one part of the business on its people' },
    ],
    homework: {
      deed: 'Write your own one-page individual development plan',
      how: 'Choose one skill that matters for the job you want. Write it as a behavior goal. Add one action of each kind: a stretch task you can start this month (70), a person to learn from (20), and one free course or book (10). Add check-in dates at 30, 60 and 90 days and how you will know it changed. Save it where you will see it.',
      link: 'https://www.ccl.org/articles/leading-effectively-articles/70-20-10-rule/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hr304-10',
    title: 'On the job: a talent review and a succession chart',
    minutes: 14,
    goals: [
      'Prepare and run a calibrated talent review meeting',
      'Catch bias and unlawful reasoning in a placement',
      'Report succession risk to a leader in plain numbers',
    ],
    steps: [
      {
        say: 'Today’s case: a software firm of 120 people. The CEO says the board wants a succession plan for eight key roles by next month.',
        board: {
          title: 'HR 304 · On the Job: Talent Review',
          lines: [
            'Prepare: the roles, the data, the grid',
            'Run: a calibration meeting',
            'Watch: bias, and reasons the law forbids',
            'Report: risk to the CEO and the board',
          ],
        },
      },
      { say: 'Most firms keep this in a spreadsheet or in their HR software. One row a key role: the person in it, their flight risk, and the successors.' },
      {
        say: 'Before the meeting, each manager places their own people on the nine-box with written evidence. That is the preparation.',
        board: {
          title: 'The succession sheet, one row a role',
          lines: [
            'Role, and why it is critical',
            'Incumbent, and risk of leaving: low, medium, high',
            'Emergency (interim) successor',
            'Planned successors: ready now, 1–2 years, 3+ years',
            'Development actions for each successor',
          ],
        },
      },
      { say: 'Note the emergency successor. If the head of security left tomorrow, who covers for 90 days? That person need not be the long-term choice.' },
      { say: 'Then calibration. The managers meet, and each must explain their placements to the others. HR runs it and asks for evidence.' },
      { say: 'Calibration exists because managers rate differently. One rates everyone high; another rates no one above medium. Comparing evens it out.' },
      { say: 'Your job in the room is to ask for evidence, keep time, and note every change and its reason. Try it now with real notes.' },
      {
        check: {
          ask: 'Why do firms hold a calibration meeting instead of taking each manager’s ratings as they are?',
          replies: [
            'So managers who rate easily or harshly are brought to one standard',
            'So the CEO can choose the ratings alone',
            'Because the law requires one each year',
          ],
          right: 0,
          why: 'Managers judge differently. Explaining placements to peers, with evidence, brings the ratings onto one shared standard and catches bias.',
        },
      },
      {
        lab: {
          title: 'Calibrate four placements',
          at: 0,
          intro: 'Come to the demonstration table. These are the notes from a calibration meeting. You run it. Decide what to do with each placement.',
          steps: [
            {
              do: 'Read the first placement',
              ask: 'A manager rates his longtime friend high potential. Asked for evidence, he says, “He’s just a natural.” What do you do?',
              replies: ['Accept it: he knows his team', 'Ask for specific examples, and hold the rating until there are some', 'Move the friend to low'],
              right: 1,
              why: 'A placement needs evidence. “A natural” is a feeling and may be affinity bias. Hold it until he can name what the person did.',
            },
            {
              do: 'Read the second placement',
              ask: 'An engineer had a rough last month after a strong year. Her manager rates her low performance. What do you ask?',
              replies: ['Nothing: last month counts most', 'How the whole year looks, not just the last month', 'Whether she should be fired'],
              right: 1,
              why: 'That is recency bias. Rate the whole review period. One bad month in a strong year is a thing to talk about, not a new rating.',
            },
            {
              do: 'Read the third placement',
              ask: 'A manager lowers a man’s potential “because he’s been out on medical leave and may not be up to it.” What do you do?',
              replies: ['Agree: leave shows he cannot handle it', 'Stop it: leave and health are not lawful reasons to mark someone down', 'Ask the man for his medical records'],
              right: 1,
              why: 'Holding protected leave or a health condition against someone can break the FMLA and the ADA, as HR 302 covers. Judge his work, nothing else.',
            },
            {
              do: 'Read the fourth placement',
              ask: 'The head of security has no ready-now successor and may retire soon. What is the first step?',
              replies: ['Name an emergency successor for 90 days and start a development plan', 'Wait until she announces it', 'Hire her replacement today'],
              right: 0,
              why: 'Cover the risk now with an interim name, and develop a planned successor. Waiting leaves the firm exposed if she leaves suddenly.',
            },
            {
              do: 'Close the meeting',
              see: 'Odette reads back the changes: one rating held for evidence, one restored to the full year, one corrected and noted to HR, one emergency successor named.',
            },
          ],
          record: 'Write the bias or legal problem you found in each of the first three placements, in one line each.',
          after: 'That is the job of the person running calibration: to ask “what is the evidence?” until the answer is real.',
        },
      },
      {
        say: 'Two ethics rules for the whole process. Both protect people as well as the firm.',
        board: {
          title: 'Ethics of a talent review',
          lines: [
            'Confidential: boxes are not shared as labels or gossip',
            'No promises: a successor list is not a job offer',
            'Evidence only: never age, health, leave, family',
            'Each person hears their development plan',
          ],
        },
      },
      { say: 'Then the report. The board does not want 120 names. It wants to know where the firm is exposed, and what is being done about it.' },
      { say: 'Keep names out of the board pack unless asked. Roles, numbers and plans tell the story, and they keep people’s reviews private.' },
      {
        say: 'A simple risk count tells that story. Look first for roles that are both likely to empty and have no one ready.',
        board: {
          title: 'The risk summary',
          lines: [
            '8 key roles reviewed',
            '3 have a ready-now successor (bench strength 37.5%)',
            '2 have a high-risk incumbent AND no one ready',
            'Plan: development for 5 successors; 1 outside search',
          ],
        },
      },
      {
        solve: {
          title: 'Ready-now bench strength',
          prompt: 'Of the firm’s 8 key roles, 3 have a ready-now successor. What is the ready-now bench strength, as a percent? Give one decimal place.',
          answer: 37.5,
          unit: 'percent',
          accept: ['37.5%'],
          hints: [
            'Bench strength = roles with a ready-now successor ÷ key roles.',
            '3 ÷ 8 = 0.375.',
          ],
          solution: '3 ÷ 8 = 0.375, or 37.5%. Five key roles have no one who could step in tomorrow.',
          after: 'Right. Lead your summary with that number and the two roles at highest risk.',
        },
      },
      {
        code: {
          title: 'Write the summary for the CEO',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, summarize the succession review for the CEO: how many roles, the bench strength, which risk is most urgent, and what you will do.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives the bench strength', uses: '37\\.5|three of (the )?eight|3 of (the )?8', flags: 'i' },
            { name: 'Names the most urgent risk', uses: '\\b(risk|urgent|exposed|retire|leav\\w*)\\b', flags: 'i' },
            { name: 'Says what you will do', uses: '\\b(plan|develop\\w*|search|mentor\\w*|will)\\b', flags: 'i' },
            { name: 'Names no rating of a person as a label', lacks: '\\b(low potential|lazy|weak)\\b', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Start with the scope and the number: “We reviewed 8 key roles; 3 have a ready-now successor, a bench strength of 37.5%.”',
            'Then the most urgent risk, the plan, and when you will report again.',
          ],
          solution: 'We reviewed all 8 key roles with the leadership team this week. Three have a ready-now successor, a bench strength of 37.5%. The most urgent risk is the head of security, who may retire within a year and has no one ready. We have named an interim successor and will start an outside search if no internal candidate is ready in six months. Five internal successors now have development plans, and I will report progress to you each quarter.',
          review: 'Looks for scope, the bench-strength number, the single most urgent risk, concrete actions with a time frame, and a calm, confidential tone that labels no individual.',
          after: 'Good. A board member can read that in a minute and know exactly where the firm stands.',
        },
      },
      {
        check: {
          ask: 'After the review, a successor asks, “Am I getting the director job?” What should her manager say?',
          replies: [
            '“Yes, it’s yours when she leaves.”',
            '“You’re in our plans, and here is your development plan; no job is promised.”',
            '“I can’t tell you anything about the review.”',
          ],
          right: 1,
          why: 'Be honest and useful without promising. A successor list is a plan, not an offer, and her development plan is hers to know.',
        },
      },
      { say: 'Check your own work before the board sees it: every placement has evidence, every critical role has an emergency name, every successor a plan.' },
      {
        explain: {
          ask: 'Why is an emergency successor different from a planned successor, and why does a firm need both?',
          look: ['interim', 'sudden', 'cover', 'long-term', 'develop', 'risk'],
          model: 'An emergency successor covers a role for a short time if someone leaves suddenly. A planned successor is being developed to take it over for good. Without the first, a sudden exit leaves a gap; without the second, there is no future.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Keep one row a key role: incumbent, risk of leaving, emergency successor, planned successors by readiness, and development actions.',
      'Calibrate: managers explain placements with evidence. Catch affinity and recency bias, and never use age, health or leave.',
      'Report risk in plain numbers: bench strength and the roles both likely to empty and with no one ready. Promise no jobs.',
    ],
    words: [
      { term: 'calibration', means: 'a meeting where managers compare and justify ratings to bring them to one standard' },
      { term: 'emergency successor', means: 'a person named to cover a role for a short time if it empties suddenly' },
      { term: 'flight risk', means: 'how likely a person is to leave the organization' },
      { term: 'affinity bias', means: 'favoring people who are like us' },
      { term: 'recency bias', means: 'letting the latest events outweigh the whole period being judged' },
    ],
    homework: {
      deed: 'Build a succession sheet for a team you know, with no real ratings',
      how: 'Pick a club, team or small business you know. List three roles it could not run without. For each, write why it is critical, who could cover in an emergency, and what a future successor would need to learn. Rate no real person; use roles and skills only. End with a two-sentence summary of the biggest risk.',
      link: 'https://www.shrm.org/topics-tools/tools/toolkits/engaging-succession-planning',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hr304-11',
    title: 'On the job: answering a grievance under a contract',
    minutes: 14,
    goals: [
      'Read a grievance against the contract and its timelines',
      'Test a discharge against the seven tests of just cause',
      'Write a step-two answer that holds up in arbitration',
    ],
    steps: [
      {
        say: 'Today’s case is from a unionized warehouse. A forklift driver, Dev, was fired for driving without his seatbelt. The union filed a grievance.',
        board: {
          title: 'HR 304 · On the Job: A Grievance',
          lines: [
            'The contract: the article, the steps, the clock',
            'Weingarten: a union rep at the interview',
            'The seven tests of just cause',
            'The step-two answer, in writing',
          ],
        },
      },
      { say: 'Your first document is the collective bargaining agreement, the CBA. Find the discipline article and the grievance article and read both.' },
      { say: 'Next, the clock. A grievance procedure has deadlines for each step, often counted in working days. Miss one and you may lose the case.' },
      {
        say: 'Then check how the investigation was done. In a union workplace, workers have a right that comes from a 1975 Supreme Court case.',
        board: {
          title: 'Weingarten rights',
          lines: [
            'From NLRB v. J. Weingarten (1975)',
            'In an investigatory interview that may lead to discipline',
            'the worker may ask for a union representative',
            'If asked: wait for the rep, or end the interview',
            'The worker must ask; the employer need not offer',
          ],
        },
      },
      { say: 'In Dev’s case the file shows he asked for his steward and the supervisor went on without one. That is a problem the union will raise.' },
      {
        check: {
          ask: 'A union worker in an investigatory interview asks for her steward. What should the supervisor do?',
          replies: [
            'Continue: the steward is not needed',
            'Pause until the steward can come, or end the interview',
            'Discipline her for delaying',
          ],
          right: 1,
          why: 'Once she asks, Weingarten rights apply. The employer must let the steward come, or stop the interview. Pressing on is an unfair labor practice.',
        },
      },
      {
        say: 'Arbitrators judge a firing by just cause. A common checklist is the seven tests, from arbitrator Carroll Daugherty’s 1966 decision.',
        board: {
          title: 'Seven tests of just cause',
          lines: [
            '1 Notice of the rule  2 A reasonable rule',
            '3 Investigated before discipline  4 Fairly',
            '5 Real proof',
            '6 Equal treatment of others who did the same',
            '7 A penalty that fits the offense and the record',
          ],
        },
      },
      { say: 'Arbitrators do not apply them like a machine, but a “no” to any one is a weak spot. Run Dev’s case through them.' },
      {
        check: {
          ask: 'A rule against using phones on the dock was never posted or taught. A worker is fired for it. Which test fails first?',
          replies: ['Notice', 'Proof', 'Equal treatment'],
          right: 0,
          why: 'A worker cannot fairly be fired for breaking a rule he was never told about. Notice, the first test, fails, and an arbitrator would likely overturn it.',
        },
      },
      {
        lab: {
          title: 'The step-two grievance meeting',
          at: 1,
          intro: 'Come to the interview table. Odette plays the union steward. Answer each point as the company’s HR person, by the evidence.',
          steps: [
            {
              do: 'Hear the first point',
              ask: '“Dev was never told about the seatbelt rule.” The file has his signed safety training from March. Which test does that settle?',
              replies: ['Notice: he knew the rule', 'Equal treatment', 'The penalty'],
              right: 0,
              why: 'A signed training record shows notice. The rule is plainly reasonable too: OSHA expects forklift operators to use the restraint provided.',
            },
            {
              do: 'Hear the second point',
              ask: '“Two other drivers went without belts last month and got a verbal warning.” The records confirm it. Which test is in trouble?',
              replies: ['Notice', 'Equal treatment', 'Proof'],
              right: 1,
              why: 'Firing Dev for what drew a verbal warning for others fails equal treatment, unless there is a real difference in his record.',
            },
            {
              do: 'Hear the third point',
              ask: '“He asked for me, and the supervisor questioned him anyway.” Is that true in the file?',
              replies: ['Yes: a Weingarten problem and a fairness problem', 'It does not matter', 'Only if he asked twice'],
              right: 0,
              why: 'He asked and was refused. That weakens the fairness of the investigation, test four, and is its own unfair labor practice.',
            },
            {
              do: 'Weigh the penalty',
              ask: 'Dev has nine years with a clean record. Given the three points, what is the strongest course for the company?',
              replies: ['Uphold the firing and go to arbitration', 'Offer reinstatement with a final written warning and retraining', 'Drop all discipline'],
              right: 1,
              why: 'The rule was fair and broken, so some discipline stands. But unequal treatment and the interview make firing hard to defend. Settle on a fair, lesser penalty.',
            },
          ],
          record: 'Write which of the seven tests the company passed and which it failed in Dev’s case.',
          after: 'That is how most grievances end: settled at a step, by people reading the evidence honestly, without an arbitrator.',
        },
      },
      { say: 'One firm rule: never treat a worker worse for filing a grievance. Filing is protected by the National Labor Relations Act.' },
      { say: 'Write down what was offered and agreed at the meeting, and send it to the steward the same day. Memories differ by next week.' },
      { say: 'Back pay is part of the settlement talk too. Your labor counsel or the contract’s past awards will guide the number. Ask; do not guess.' },
      {
        say: 'Now the written answer. Most contracts require one at each step, within a set number of days. Keep it factual and calm.',
        board: {
          title: 'The step-two answer',
          lines: [
            'The grievance: number, name, the article cited',
            'The facts found, in short sentences',
            'The decision: granted, denied, or settled how',
            'The reason, tied to the contract',
            'The next step and its deadline if not accepted',
          ],
        },
      },
      {
        code: {
          title: 'Write the step-two answer',
          kind: 'write',
          prompt: 'Write the company’s step-two answer to Dev’s grievance in 4 to 7 sentences: name the article, state the facts, give the decision (reinstatement with a final written warning and retraining), the reason, and the next step.',
          starter: 'We have decided about Dev.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Cites an article of the contract', uses: '\\barticle\\b', flags: 'i' },
            { name: 'States the decision: reinstatement', uses: 'reinstat\\w*', flags: 'i' },
            { name: 'Names the warning or retraining', uses: '\\b(warning|retrain\\w*|training)\\b', flags: 'i' },
            { name: 'Gives a reason: equal treatment or consistency', uses: '\\b(equal|consistent\\w*|other drivers|others|same)\\b', flags: 'i' },
            { name: 'Gives a next step or deadline', uses: '\\b(days|step three|step 3|arbitration|deadline|by)\\b', flags: 'i' },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Open with the grievance and the article: “This answers Grievance 24-07 under Article 12, Discipline.”',
            'Then the facts in two sentences, the decision, the reason (other drivers got a warning), and what happens if the union does not accept.',
          ],
          solution: 'This is the company’s step-two answer to Grievance 24-07, filed under Article 12, Discipline and Discharge. Dev was trained on the seatbelt rule in March and drove without his belt on June 3. Two other drivers who broke the same rule last month received verbal warnings. For consistency, the company will reinstate Dev to his position with a final written warning and a forklift safety retraining. If the union does not accept this answer, it may move the grievance to step three within ten working days, as the contract provides.',
          review: 'Looks for the grievance and article named, the facts stated neutrally, a clear decision, a reason tied to just cause (equal treatment), and the next step with its deadline. No blame or emotion.',
          after: 'Good. An arbitrator reading that later would see a company that followed its contract and treated people alike.',
        },
      },
      { say: 'Check it before you send it: every fact matches the file, the deadline is right by the contract, and labor counsel has seen any settlement.' },
      {
        note: {
          prompt: 'Of the seven tests of just cause, which one do you think employers fail most often, and why?',
          example: 'Equal treatment. Supervisors forgive friends and punish others, and no one checks the records first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start from the contract: the discipline and grievance articles, and every step’s deadline. Miss one and you can lose.',
      'Weingarten: a union worker may ask for a rep at an investigatory interview; then wait for the rep or stop.',
      'Judge a firing by the seven tests of just cause, settle where the evidence is weak, and answer each step in writing.',
    ],
    words: [
      { term: 'CBA', means: 'collective bargaining agreement: the union contract' },
      { term: 'grievance', means: 'a formal complaint that the contract was broken, moved through set steps' },
      { term: 'steward', means: 'a worker who represents the union on the job' },
      { term: 'Weingarten rights', means: 'a union worker’s right to a representative at an interview that may lead to discipline' },
      { term: 'just cause', means: 'a fair, proven reason for discipline, judged by tests such as notice and equal treatment' },
      { term: 'arbitration', means: 'the final step of most grievance procedures: a neutral decides, usually for good' },
    ],
    homework: {
      deed: 'Read a real union contract’s grievance article and map its steps',
      how: 'Many public-sector union contracts are posted online by cities, states and school districts. Find one and open its grievance article. Draw the steps as a timeline with each deadline. Then find the discipline article and write whether it uses the words “just cause.” Save the timeline.',
      link: 'https://www.nlrb.gov/about-nlrb/rights-we-protect/the-law/employees/weingarten-rights',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hr304-12',
    title: 'On the job: from survey results to a settled dispute',
    minutes: 14,
    goals: [
      'Read engagement survey results while protecting anonymity',
      'Report back to staff with a short “you said, we did” message',
      'Decide when a dispute can go to mediation and when it needs an investigation',
    ],
    steps: [
      {
        say: 'Today’s case: a clinic of 240 staff ran its yearly engagement survey. The director wants the results, a plan, and help with a feud on the night shift.',
        board: {
          title: 'HR 304 · On the Job: Survey and Dispute',
          lines: [
            'Read the results, and protect anonymity',
            'Pick one or two actions',
            'Report back: you said, we did',
            'The night-shift feud: mediate, or investigate?',
          ],
        },
      },
      { say: 'Survey platforms such as Qualtrics, Culture Amp and Glint give you a dashboard. Start with the response rate: who spoke, and who did not.' },
      { say: '180 of 240 answered: a 75% response rate, a good one. If a team’s rate is low, that is itself a finding about trust.' },
      {
        say: 'Protect anonymity first. Promise it, and keep the promise, or next year nobody answers honestly.',
        board: {
          title: 'Anonymity rules',
          lines: [
            'No report for a group under a minimum size (often 5)',
            'Comments shown without names, edited of clues',
            'Managers see their team’s results, not who said what',
            'Never try to work out who wrote a comment',
          ],
        },
      },
      {
        check: {
          ask: 'The night pharmacy team has three people, and its manager asks for their results. What should HR do?',
          replies: [
            'Send them: the manager has a right to know',
            'Fold them into a larger group: three is under the anonymity minimum',
            'Ask the three to sign their answers next time',
          ],
          right: 1,
          why: 'With three people, a manager could guess who said what. Combine them with a larger group so the promise of anonymity holds.',
        },
      },
      {
        say: 'Then read for the pattern. Favorable means agree or strongly agree. Find the lowest items and the teams that differ most.',
        board: {
          title: 'Three of the clinic’s items',
          lines: [
            '“I know what is expected of me”: 84% favorable',
            '“My schedule is posted in good time”: 51%',
            '“My manager recognizes good work”: 126 of 180',
            'Lowest teams: night shift, front desk',
          ],
        },
      },
      {
        solve: {
          title: 'Percent favorable',
          prompt: 'On “My manager recognizes good work,” 126 of the 180 people who answered chose agree or strongly agree. What percent is favorable?',
          answer: 70,
          unit: 'percent',
          accept: ['70%'],
          hints: [
            'Percent favorable = favorable answers ÷ all answers × 100.',
            '126 ÷ 180 = 0.70.',
          ],
          solution: '126 ÷ 180 = 0.70, or 70% favorable. That beats the schedule item at 51%, which is where the clinic should act first.',
          after: 'Right. Divide by those who answered that item, not by all staff.',
        },
      },
      { say: 'Pick one or two actions, not ten. The schedule item is lowest, and it is fixable: post schedules three weeks ahead, starting next month.' },
      { say: 'Then report back within weeks. People judge a survey by what happened after it. Silence teaches them that answering is pointless.' },
      { say: 'Your turn: write the message to all staff. Keep it short enough to read on a phone between patients.' },
      {
        code: {
          title: 'Write the “you said, we did” message',
          kind: 'write',
          prompt: 'Write a short message to all clinic staff in 4 to 6 sentences: thank them, give the response rate, name the main thing they said (schedules posted late), say what will change and when, and how they can give more input.',
          starter: 'Survey results are attached.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Thanks them', uses: '\\b(thank|thanks|grateful)\\b', flags: 'i' },
            { name: 'Gives the response rate', uses: '75|180', flags: 'i' },
            { name: 'Names the schedule issue', uses: 'schedul', flags: 'i' },
            { name: 'Says when it will change', uses: '\\b(week|weeks|month|starting|from|by|January|February|March|April|May|June|July|August|September|October|November|December)\\b', flags: 'i' },
            { name: 'Invites more input', uses: '\\b(share|tell|ideas|input|feedback|join|reply|contact|questions)\\b', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Open with thanks and the number: “Thank you: 180 of you, 75%, answered.”',
            'Then: “You told us schedules are posted too late. Starting next month, every schedule will be posted three weeks ahead.” End with how to give more ideas.',
          ],
          solution: 'Thank you to everyone who took this year’s survey: 180 of you, or 75%, answered. The clearest message was that schedules are posted too late to plan your lives around. Starting next month, every schedule will be posted at least three weeks ahead. We will ask you again in three months whether that is happening. If you have ideas about scheduling, reply to this message or join the working group that meets on Tuesday.',
          review: 'Looks for thanks, the response rate, the main finding in staff’s own terms, a specific change with a date, a promise to check back, and a way to give more input. Short and warm, no jargon.',
          after: 'Good. That message is the reason people will answer the survey next year.',
        },
      },
      { say: 'Now the feud. Two night-shift charge nurses clash over who covers the busy hours. Their staff are taking sides. The director asks you to mediate.' },
      {
        say: 'First decide whether mediation fits at all. It is for disagreements over work and how people work together, not for claims of wrongdoing.',
        board: {
          title: 'Mediate, or investigate?',
          lines: [
            'Mediate: clashes over work, styles, schedules',
            'Investigate first: harassment, discrimination,',
            '   threats, safety or a legal complaint (HR 302)',
            'Never pressure someone to mediate a harassment claim',
            'Mediation is voluntary; either may stop',
          ],
        },
      },
      {
        check: {
          ask: 'During your first talk, one nurse says the other has made repeated comments about her accent. What now?',
          replies: [
            'Carry on with the mediation as planned',
            'Pause the mediation and open an investigation into a possible harassment complaint',
            'Tell her to raise it in the joint session',
          ],
          right: 1,
          why: 'Comments about national origin could be unlawful harassment. That needs a prompt, fair investigation, not a compromise between two sides.',
        },
      },
      { say: 'In this case the comments did not happen; the clash is truly about coverage. So you mediate, using the steps from lesson four, and it settles.' },
      { say: 'The agreement is written, signed by both, and given a review date. Check it in a month: is it holding? Has the shift calmed down?' },
      {
        explain: {
          ask: 'Why must a harassment complaint be investigated rather than mediated?',
          look: ['law', 'duty', 'investigate', 'power', 'pressure', 'protect'],
          model: 'Because the employer has a legal duty to look into harassment and stop it. Mediation treats both sides as equals seeking a compromise, which can pressure the person who complained and leave the conduct unexamined.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read surveys for response rate, lowest items and teams. Protect anonymity: no reports for groups under the minimum, often five.',
      'Act on one or two things and report back soon: thanks, the rate, what you heard, what changes and when, how to say more.',
      'Mediate clashes over work and styles. Harassment, discrimination, threats and safety claims need an investigation first.',
    ],
    words: [
      { term: 'response rate', means: 'the share of people asked who answered a survey' },
      { term: 'percent favorable', means: 'the share who chose agree or strongly agree on an item' },
      { term: 'anonymity threshold', means: 'the smallest group size whose results may be reported' },
      { term: 'action plan', means: 'the one or two changes chosen after a survey, with owners and dates' },
      { term: 'you said, we did', means: 'a message telling staff what they reported and what changed because of it' },
    ],
    homework: {
      deed: 'Run a five-question anonymous survey and report back',
      how: 'With the group’s agreement, send a free anonymous form (Google Forms or Microsoft Forms, with names not collected) to a club, class or team of at least five. Ask five agree-or-disagree questions and one open one. Work out the response rate and percent favorable for each item. Send a short “you said, we did” note.',
      link: 'https://support.google.com/docs/answer/6281888',
    },
  },

  // ═════════════════════════════════════ Unit 4 · Your Project ═══ Lesson 13
  {
    id: 'hr304-13',
    title: 'Project: plan a short training session',
    minutes: 13,
    goals: [
      'Choose a real skill and a willing learner for a 20-minute session',
      'Check the need with the learner and write a measurable objective',
      'Plan the minutes and decide now how you will measure it',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will design, deliver, test and show a real 20-minute training session, taught to a real person.',
        board: {
          title: 'HR 304 · Project: Your Session',
          lines: [
            'One skill, one to three willing learners, 20 minutes',
            '13 plan it · 14 build and teach it',
            '15 check and improve it · 16 finish and show it',
            'Each homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why this project? Designing and running training is the core work of talent development. A finished session with results is proof you can do it.' },
      {
        say: 'First choose the skill. Small, useful and safe is the rule. You should be able to do it well yourself.',
        board: {
          title: 'Choosing the skill',
          lines: [
            'Good: a spreadsheet formula, a budgeting app, a recipe,',
            '   a résumé format, a phone feature, a card game',
            'Teachable in 20 minutes, with a visible result',
            'Safe and legal: no tools, chemicals or risky moves',
            'Something your learner actually wants',
          ],
        },
      },
      { say: 'Then find your learner: a friend, a family member, a classmate, a coworker. Ask them plainly, and let them say no. One to three people is enough.' },
      { say: 'Next, check the need with them. Ask what they already know, what they want to do with it, and what has stopped them so far.' },
      { say: 'Use the question from lesson one. If they could do it but lack the time or a tool, a training session is the wrong answer. Pick another skill.' },
      {
        check: {
          ask: 'Your aunt says she knows how to use her bank’s app but never has time to check it. Is a session on the app the right project?',
          replies: [
            'Yes, teach her the app anyway',
            'No: she has the skill; the gap is time, so pick a skill she lacks',
            'Yes, but make it longer',
          ],
          right: 1,
          why: 'She could do it if it mattered, so the gap is not a skill. Training would not change anything. Find something she truly cannot do yet.',
        },
      },
      {
        say: 'Now the objective, written as in lesson one: what they will do, under what conditions, to what standard.',
        board: {
          title: 'Your objective',
          lines: [
            'A visible behavior: build, make, set up, complete',
            'Conditions: alone, with the job aid, on their own phone',
            'Standard: a time, an accuracy, all the steps',
            'Example: build a monthly budget sheet with SUM,',
            '   alone, in under 10 minutes, with no errors',
          ],
        },
      },
      { say: 'Then the plan of the minutes. Use the shape from lesson six: a reason, a demonstration, mostly practice, then a check and the job aid.' },
      { say: 'Twenty minutes is short on purpose. A small session you can finish, measure and improve teaches you more than a long one you cannot.' },
      {
        solve: {
          title: 'How much of it is practice?',
          prompt: 'A 20-minute plan has 2 minutes on why it matters, 5 minutes of demonstration, 10 minutes of practice with feedback, and 3 minutes for the post-check and handing over the job aid. What percent of the session is practice?',
          answer: 50,
          unit: 'percent',
          accept: ['50%'],
          hints: [
            'Practice minutes ÷ total minutes × 100.',
            '10 ÷ 20 = 0.5.',
          ],
          solution: '10 ÷ 20 = 0.5, or 50% of the session is practice. Telling and showing take 7 minutes, 35%.',
          after: 'Right. Aim for at least half the time on practice. If your plan is mostly talking, cut the talk, not the practice.',
        },
      },
      {
        say: 'Decide your measures now, before you teach. You need one for each of the first three levels.',
        board: {
          title: 'Your measures',
          lines: [
            'Level 1: three questions at the end, rated 1 to 5',
            'Level 2: the same five-item check before and after',
            'Level 3: ask them in two weeks: have you used it?',
            'Write each one down today',
          ],
        },
      },
      { say: 'Keep the learner’s data private. Use first names or initials only, keep the results to yourself, and share them only in the form they agree to.' },
      { say: 'Finally, set the date. Book a real time with your learner within the next week, and write it in your calendar like any other deed.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write the brief for your session in 4 to 6 sentences: the skill, who the learner is (no full name), why they need it, the measurable objective, and the date you will teach it.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the learner’s relation, not a full name', uses: '\\b(friend|sister|brother|cousin|aunt|uncle|mother|father|mom|dad|grandmother|grandfather|classmate|coworker|roommate|neighbor|partner|teammate|learner)\\b', flags: 'i' },
            { name: 'Has a measurable standard (a number)', uses: '\\b(\\d+|one|two|three|four|five|ten|every|all|no errors)\\b', flags: 'i' },
            { name: 'Uses an action verb for the objective', uses: '\\b(build|make|set up|create|complete|use|enter|format|cook|play|write)\\b', flags: 'i' },
            { name: 'Gives a date or day', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|tomorrow|next week|\\d{1,2}/\\d{1,2})\\b', flags: 'i' },
            { name: 'Avoids vague verbs', lacks: '\\b(understand|know about|learn about|appreciate)\\b', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Start with the skill and the learner: “I will teach my roommate to build a monthly budget in a spreadsheet.”',
            'Then the need in one sentence, the objective with a number, and the date: “We meet Saturday at 2.”',
          ],
          solution: 'I will teach my roommate to build a simple monthly budget in Google Sheets. She wants to track her spending but has never used a spreadsheet formula. By the end, she will build a budget sheet that totals each category with SUM, alone, in under ten minutes, with no errors. I will measure it with a five-item check before and after, three rating questions, and a follow-up in two weeks. We will meet on Saturday afternoon at our kitchen table.',
          review: 'Looks for a small, safe skill, a learner described without a full name, a real need, an objective with a visible verb, a condition and a standard, the measures, and a date.',
          after: 'Good. That brief is the first page of your project. Every later step points back to it.',
        },
      },
      {
        check: {
          ask: 'When should you write your level 2 check?',
          replies: [
            'Before you teach, so you can give it at the start and the end',
            'After you teach, once you know what they learned',
            'Only if the session goes badly',
          ],
          right: 0,
          why: 'A pre-test must be given before teaching. Writing the check first also keeps the session aimed at the objective.',
        },
      },
      {
        note: {
          prompt: 'List three skills you could teach in 20 minutes, and for each, one person who might want to learn it.',
          example: 'SUM and charts in Sheets — my roommate. Hand-washing a wool sweater — my brother. Setting up two-factor login — my grandfather.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Your project: a real 20-minute session on a small, safe skill, taught to one to three willing learners.',
      'Check the need with them first. If they could already do it, choose another skill. Write one measurable objective.',
      'Plan at least half the time as practice, write your three measures before teaching, keep their data private, and set the date.',
    ],
    words: [
      { term: 'project brief', means: 'a short statement of a project’s aim, audience, objective and dates' },
      { term: 'micro-lesson', means: 'a short training session aimed at one skill' },
      { term: 'learner', means: 'the person being taught' },
      { term: 'informed agreement', means: 'a person saying yes after being told plainly what they are agreeing to' },
    ],
    homework: {
      deed: 'Choose your skill and learner, and write your project brief',
      how: '1. List three small, safe skills you can do well. 2. Ask one to three people if they would like 20 minutes of help with one; let them say no. 3. Ask what they know and want. 4. Write the brief: skill, learner (no full name), need, objective, measures. 5. Book the date.',
      link: 'https://www.td.org/content/atd-blog/how-to-write-learning-objectives',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hr304-14',
    title: 'Project: build the materials and teach it',
    minutes: 14,
    goals: [
      'Build a one-page job aid, a practice task and a five-item check',
      'Rehearse the session and plan for what can go wrong',
      'Teach it, giving feedback during practice, and record what happened',
    ],
    steps: [
      {
        say: 'You have a brief and a date. Today you build what you need, rehearse, and then teach it for real as your homework.',
        board: {
          title: 'HR 304 · Project: Build and Teach',
          lines: [
            'The job aid: one page, numbered steps',
            'The practice task and the five-item check',
            'A rehearsal, and a plan B',
            'Teach it; write down what happened',
          ],
        },
      },
      {
        say: 'Start with the job aid, because the demonstration follows it. Good job aids share a few traits.',
        board: {
          title: 'A good job aid',
          lines: [
            'One page; a title that says the task',
            'Numbered steps, each starting with a verb',
            'One action a step; five to nine steps',
            'A picture or example where words fall short',
            'Large enough to read at arm’s length',
          ],
        },
      },
      { say: 'Test each step by doing exactly what it says and nothing more. If you have to fill a gap from memory, your learner will be stuck there too.' },
      { say: 'Write yours now, for your own skill. If yours is not on a screen, use the spreadsheet example to practice the form.' },
      {
        code: {
          title: 'Write your job aid’s steps',
          kind: 'write',
          prompt: 'Write the steps of a job aid for your skill (or for adding a column total in a spreadsheet): a title line, then five to nine numbered steps, one per line, each starting with a verb.',
          starter: 'How to do it\nYou should first think about the column and then add it up.',
          tests: [
            { name: 'Five to nine numbered steps', count: '(^|\\n)\\s*\\d+[.)]\\s', min: 5, max: 9 },
            { name: '20 to 120 words in all', words: [20, 120] },
            { name: 'Starts steps with verbs (click, type, select, press, open…)', count: '(^|\\n)\\s*\\d+[.)]\\s+(Click|Type|Select|Press|Open|Choose|Enter|Drag|Pick|Tap|Check|Save|Add|Put|Place|Mix|Set|Find|Write|Go|Name|Highlight|Copy|Paste|Hold|Turn|Fold|Read|Look|Sort|Pour|Stir)\\b', min: 5 },
            { name: 'No “you should”', lacks: 'you should', flags: 'i' },
          ],
          hints: [
            'Number each line: “1. Click the empty cell under your numbers.”',
            'Begin every step with a verb you can see someone do: click, type, press, check.',
          ],
          solution: 'Add a column total in Google Sheets\n1. Click the empty cell under your last number.\n2. Type =SUM(\n3. Drag down over the numbers you want to add.\n4. Type ) to close the bracket.\n5. Press Enter.\n6. Check the total against a quick sum on your phone.\n7. Save by closing the tab; Sheets saves by itself.',
          review: 'Looks for a clear title, numbered steps that each begin with a visible verb and hold one action, nothing missing between steps, and a final check of the result.',
          after: 'Good. If a stranger could follow it without you, it is a real job aid.',
        },
      },
      { say: 'Next, the practice task. Make it like real use, not like the demonstration. If you show a grocery budget, practice on their own phone bill.' },
      { say: 'Then the five-item check. Each item should ask them to do a step or spot an error, not to recite a definition. That is what the job needs.' },
      {
        check: {
          ask: 'Which check item best tests your learner for a budget-sheet skill?',
          replies: [
            '“Define the word formula.”',
            '“Here is a sheet with a wrong total. Find and fix it.”',
            '“Did you enjoy learning formulas?”',
          ],
          right: 1,
          why: 'Finding and fixing a wrong total is the task itself. A definition tests memory, and enjoyment is a level 1 question, not a test of learning.',
        },
      },
      { say: 'Now rehearse, out loud, timed, with the materials in your hand. Most sessions run long the first time. Rehearsal is where you find out.' },
      {
        lab: {
          title: 'A dry run with Odette as the learner',
          at: 0,
          intro: 'Come to the demonstration table. Odette will play your learner, and things will go wrong, as they do. Choose how to handle each one.',
          steps: [
            {
              do: 'Start the demonstration',
              ask: 'Three minutes in, Odette says, “I already know this part.” What do you do?',
              replies: ['Finish the demonstration as planned', 'Check with a quick task; if she can do it, skip ahead to practice', 'Tell her to wait'],
              right: 1,
              why: 'Adults resent being taught what they know. A quick task proves it either way, and skipping ahead gives her more practice time.',
            },
            {
              do: 'Watch her practice',
              ask: 'She makes the same mistake twice. What kind of feedback helps most?',
              replies: ['“That’s wrong.”', '“Look at step 3 of the card: what does it say to do next?”', 'Take the mouse and do it for her'],
              right: 1,
              why: 'Point her to the job aid and let her find it. Doing it for her teaches nothing, and “wrong” gives no way forward.',
            },
            {
              do: 'Check the clock',
              ask: 'You are at minute 15 with the practice half done. What do you cut?',
              replies: ['The post-check', 'The rest of practice', 'Your closing story about why it matters'],
              right: 2,
              why: 'Keep the practice and the post-check: they are the learning and the evidence. Cut your own talk first.',
            },
            {
              do: 'Finish the run',
              see: 'Odette passes four of five items and says the card was the most useful part. You note: the demonstration ran four minutes long; cut one example.',
            },
          ],
          record: 'Write the one thing you will change after your own rehearsal, and why.',
          after: 'Every trainer finds something in a dry run. Better here than in front of your learner.',
        },
      },
      {
        say: 'Feedback during practice is where most learning happens. Keep it quick, specific and kind.',
        board: {
          title: 'Feedback in practice',
          lines: [
            'Say what was right, specifically',
            'Point to the step, not the person',
            'Ask before you tell: “What does step 3 say?”',
            'Let them do it again, at once',
          ],
        },
      },
      { say: 'On the day, give the pre-check first, before any teaching. Tell them it is not a grade: it only shows you where to start.' },
      { say: 'Choose a quiet place with the tools ready: their device charged, the job aid printed or on screen, a timer you can see.' },
      { say: 'Then teach to your plan, keep the clock in view, and finish with the post-check and the three rating questions. Hand over the job aid last.' },
      {
        say: 'Right after, while you remember, write a short session record. It is the evidence for next lesson.',
        board: {
          title: 'The session record',
          lines: [
            'Date, length, learner (initials only)',
            'Pre-check and post-check scores',
            'The three ratings, and anything they said',
            'Where they got stuck, and what you changed live',
          ],
        },
      },
      {
        check: {
          ask: 'Why give the pre-check before any teaching at all?',
          replies: [
            'To find what they already know, and to measure the gain afterward',
            'To grade them for a certificate',
            'To fill time while you set up',
          ],
          right: 0,
          why: 'A pre-check shows where to start and gives a baseline. Without it you cannot show that your session caused the score afterward.',
        },
      },
      {
        explain: {
          ask: 'Why should the practice task differ from the demonstration you showed?',
          look: ['real', 'copy', 'transfer', 'own', 'different', 'job'],
          model: 'If the practice copies the demonstration, they can repeat what they saw without really learning it. A new, real example makes them use the steps themselves, which is what they will need on their own later.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A job aid is one page of numbered steps, each one verb and one action. Test it by following it exactly.',
      'Practice on a real, different example; check items ask them to do or fix, not to define. Rehearse aloud and timed.',
      'Pre-check first, practice with quick, specific feedback, post-check and ratings, then write the session record at once.',
    ],
    words: [
      { term: 'dry run', means: 'a full rehearsal of a session before the real one' },
      { term: 'practice task', means: 'a realistic exercise where the learner does the skill' },
      { term: 'formative feedback', means: 'feedback given during practice to help the learner improve at once' },
      { term: 'session record', means: 'a short written note of what happened in a session and the results' },
    ],
    homework: {
      deed: 'Build your materials and teach your 20-minute session',
      how: '1. Write your job aid and test it by following it exactly. 2. Write a practice task and a five-item check. 3. Rehearse once aloud, timed. 4. Teach the session: pre-check, teach, practice, post-check, three rating questions, job aid. 5. Write the session record within the hour.',
      link: 'https://www.td.org/content/atd-blog/job-aids-the-performance-support-tool',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hr304-15',
    title: 'Project: check the results and improve the session',
    minutes: 13,
    goals: [
      'Score your session at levels 1 and 2 and read what the numbers say',
      'Find the one change most likely to improve it, from evidence',
      'Revise the materials and plan the level 3 follow-up',
    ],
    steps: [
      {
        say: 'You taught it. Now you find out how it went, honestly, and make it better. This is the step most trainers skip, and it is the one that grows you.',
        board: {
          title: 'HR 304 · Project: Check and Improve',
          lines: [
            'Level 1: what did they think?',
            'Level 2: what did they learn?',
            'Find the weak spot, from evidence',
            'Revise, and plan the two-week follow-up',
          ],
        },
      },
      {
        say: 'Start with level 1, the ratings. Work out the average for each question, and read any comment twice. Comments often say what numbers cannot.',
        board: {
          title: 'Level 1: the ratings',
          lines: [
            'Average each question, then all of them',
            'Find the lowest question, and its comment',
            'Liking is not learning: read level 2 next',
          ],
        },
      },
      {
        solve: {
          title: 'Your average rating',
          prompt: 'Two learners rated your session on three questions, from 1 to 5. Learner A gave 4, 5 and 3; learner B gave 5, 4 and 4. What is the average of all six ratings? Give one decimal place.',
          answer: 4.2,
          tolerance: 0.05,
          unit: 'out of 5',
          accept: ['4.17'],
          hints: [
            'Add all six ratings, then divide by six.',
            '4 + 5 + 3 + 5 + 4 + 4 = 25. Now 25 ÷ 6.',
          ],
          solution: 'The total is 4 + 5 + 3 + 5 + 4 + 4 = 25. 25 ÷ 6 = 4.17, or about 4.2 out of 5. Look at which question got the 3: that is where to look first.',
          after: 'Right. A high average is pleasant, but remember: level 1 tells you they liked it, not that they learned.',
        },
      },
      { say: 'Then level 2. Compare each learner’s pre-check with their post-check. The gain is the learning. Look item by item, not just at the total.' },
      { say: 'With one to three learners, numbers swing easily. Treat them as clues, not proof, and look for the same story in what you saw.' },
      {
        say: 'Reading the item-by-item results tells you where the session was weak.',
        board: {
          title: 'Reading the check, item by item',
          lines: [
            'Item missed before, right after: you taught it',
            'Item right before and after: they knew it; trim it',
            'Item missed after too: the session’s weak spot',
            'Item right before, wrong after: you confused them',
          ],
        },
      },
      {
        check: {
          ask: 'Both learners got item 4 wrong before and after the session. What does that tell you?',
          replies: [
            'The learners did not try hard enough',
            'That step was not taught or practiced well enough: improve that part',
            'The item should simply be removed',
          ],
          right: 1,
          why: 'If no one learned it, the session did not teach it. Look at that step in your demonstration, practice and job aid before blaming the learners.',
        },
      },
      { say: 'Now add your session record: where they got stuck, where time ran over. Set it beside the scores. The weak spot usually shows in both.' },
      { say: 'Choose ONE change: the one most likely to fix the weak spot. Changing five things at once means you cannot tell which one worked.' },
      {
        say: 'Write each change in an improvement log. It is how a trainer shows judgment, and it reads well in a portfolio.',
        board: {
          title: 'The improvement log',
          lines: [
            'What happened (the evidence: score, comment, time)',
            'What I think caused it',
            'The change I made',
            'How I will know it worked',
          ],
        },
      },
      { say: 'If you can, ask one more person to try the revised job aid alone. If they finish without asking you anything, the fix worked.' },
      { say: 'Write your entry now. Use your own session’s numbers if you have them; if not, use the example of item 4 to practice the form.' },
      {
        code: {
          title: 'Write an improvement log entry',
          kind: 'write',
          prompt: 'Write one improvement log entry in 4 to 6 sentences: what happened (with a number), what you think caused it, the change you made, and how you will know it worked.',
          starter: 'It went fine.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives evidence with a number', uses: '\\d', flags: 'i' },
            { name: 'Names a cause', uses: '\\b(because|caused|cause|since|due to|reason)\\b', flags: 'i' },
            { name: 'Names the change', uses: '\\b(changed|added|cut|moved|rewrote|replaced|split|removed|will change)\\b', flags: 'i' },
            { name: 'Says how you will know', uses: '\\b(next time|will check|will know|measure|test|try|see whether|see if)\\b', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Start with the evidence: “Both learners missed item 4, fixing a wrong range, before and after.”',
            'Then the cause, the one change (“I added a practice sheet with two wrong ranges”), and how you will know (“next learner’s item 4”).',
          ],
          solution: 'Both learners missed item 4, fixing a total with the wrong range, on the pre-check and again on the post-check. I think this happened because my demonstration never showed a wrong range, and the practice sheet had none either. I added a second practice sheet with two wrong ranges to find and fix, and a step to the job aid that says to check the highlighted range. I cut one demonstration example to keep the session at 20 minutes. Next time I will see whether the new learner gets item 4 right on the post-check.',
          review: 'Looks for specific evidence with a number, a plausible cause, one clear change (and what was cut to make room), and a concrete way to tell whether it worked.',
          after: 'Good. That is the habit that separates a trainer who improves from one who repeats the same session for years.',
        },
      },
      { say: 'Last, level 3. Two weeks after the session, ask your learner: have you used it since? What happened? What got in the way?' },
      { say: 'If they have not used it, that is useful too. Was it a skill problem, or no time, no tool, no reason? You know that question well by now.' },
      {
        check: {
          ask: 'Two weeks on, your learner says she has not used the budget sheet because she has no laptop at home. What is the best response?',
          replies: [
            'Teach the whole session again',
            'Show her how the same sheet works on her phone, a tool she has',
            'Mark the session a failure',
          ],
          right: 1,
          why: 'She has the skill but not the tool she was taught on. Solving the tool problem gets her using it; repeating the session would not.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask your learner at the two-week follow-up.',
          example: 'Have you used the budget sheet since? What did you use it for? What, if anything, made it hard?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Level 1 tells you what they thought; level 2, item by item, tells you what they learned and where the session was weak.',
      'Make one change at a time, chosen from evidence, and record it: what happened, the cause, the change, how you will know.',
      'Two weeks later, ask whether they used it. If not, look for a tool, time or reason problem before reteaching.',
    ],
    words: [
      { term: 'item analysis', means: 'looking at each test question’s results to see what was and was not learned' },
      { term: 'improvement log', means: 'a record of evidence, causes and the changes made to improve something' },
      { term: 'follow-up', means: 'a check some time after training to see whether the skill is used' },
      { term: 'iteration', means: 'one round of testing and improving a design' },
    ],
    homework: {
      deed: 'Score your session, log one improvement and revise the materials',
      how: '1. Average each rating question. 2. Compare pre- and post-check item by item. 3. Find the weak spot and write one improvement log entry. 4. Revise the job aid or practice task. 5. If you can, have someone try the new job aid alone. 6. Put the two-week follow-up in your calendar.',
      link: 'https://www.kirkpatrickpartners.com/the-kirkpatrick-model/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hr304-16',
    title: 'Project: finish it, show it and name it on a résumé',
    minutes: 13,
    goals: [
      'Assemble a one-page case study of your session with its results',
      'Write a résumé bullet and a 60-second interview story about it',
      'Choose what to learn next in talent development or labor relations',
    ],
    steps: [
      {
        say: 'This is the last lesson of HR 304. Today you turn your session into something you can show an employer, and you decide where to go next.',
        board: {
          title: 'HR 304 · Project: Show It',
          lines: [
            'A one-page case study',
            'A résumé bullet with a number',
            'A 60-second interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Employers hiring for training and HR roles want proof you can design, deliver and measure. Your project is exactly that, on a small scale.' },
      {
        say: 'The case study fits on one page, in this order. Attach the job aid and the improvement log behind it.',
        board: {
          title: 'The one-page case study',
          lines: [
            'The need: who, what gap, how you checked it',
            'The objective, and the plan of the minutes',
            'The results: ratings, the pre-to-post gain',
            'What you changed, and the follow-up result',
            'What you would do next time',
          ],
        },
      },
      { say: 'Keep your learner private: initials or “a family member” only, and ask before you show their results. Never put their full name on it.' },
      { say: 'Be honest about scale. It was one session for one or a few people. Say so. Employers trust a small, true result over a big, vague one.' },
      {
        say: 'Now the résumé bullet. The pattern: a strong verb, what you did, and a result with a number.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: “Responsible for training a person.”',
            'Strong: “Designed and delivered a 20-minute',
            '   spreadsheet session; raised the learner’s',
            '   check score from 40% to 100%.”',
            'Verb · what · result with a number',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Helped with some training',
            'Was responsible for teaching skills to others',
            'Designed a 20-minute budgeting session and raised two learners’ check scores by 60 points',
            'Passionate about learning and development',
          ],
          right: 2,
          why: 'It starts with a verb, says what you built, and gives a measured result. The others are vague or only describe a feeling.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project: a single sentence that starts with a strong past-tense verb, says what you designed or delivered, and gives a result with a number.',
          starter: 'Responsible for training stuff.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Delivered|Built|Created|Developed|Led|Taught|Ran|Wrote|Planned|Trained|Coached)\\b' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what was taught or built', uses: '\\b(session|lesson|training|workshop|job aid|course)\\b', flags: 'i' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: '12 to 40 words', words: [12, 40] },
          ],
          hints: [
            'Begin with a verb such as Designed or Delivered.',
            'Add the result: “raising the learner’s check score from 2 of 5 to 5 of 5.”',
          ],
          solution: 'Designed and delivered a 20-minute spreadsheet budgeting session with a one-page job aid, raising the learner’s skills-check score from 2 of 5 to 5 of 5.',
          review: 'Looks for a strong past-tense verb first, what was designed or delivered, a concrete measured result, and honest scale. No “responsible for,” no vague praise.',
          after: 'Good. That line will start real conversations in interviews.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, the result. Many interviewers expect this STAR shape.' },
      {
        say: 'Here is the 60-second version. Practice it aloud until it fits.',
        board: {
          title: 'The 60-second STAR story',
          lines: [
            'Situation: who needed what, and why',
            'Task: your objective, in one line',
            'Action: how you checked, built, taught, measured',
            'Result: the numbers, and the one thing you improved',
          ],
        },
      },
      { say: 'End the story with what you learned. “I learned to cut my own talking first” is the kind of line interviewers remember.' },
      {
        say: 'Where next? Here are real paths, depending on which part of this class you liked most.',
        board: {
          title: 'What to learn next',
          lines: [
            'Training: ATD’s APTD, later its CPTD credential',
            'HR overall: SHRM-CP, or HRCI’s aPHR to start',
            'Coaching: a coach-training program (ICF lists them)',
            'Disputes: a basic mediation course, often 40 hours',
            'Labor relations: read your state’s public union contracts',
          ],
        },
      },
      { say: 'And keep teaching. Each session you run is another case study. Five small, measured sessions make a stronger portfolio than one big claim.' },
      { say: 'Thank you for this class. Growing people and settling conflict well are rare skills. Use them gently, and they will open doors for you.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which closing line is best?',
          replies: [
            '“It went great, everybody loved it.”',
            '“Scores rose from 2 of 5 to 5 of 5, and I learned to cut my own talk for practice.”',
            '“I’m not sure it worked.”',
          ],
          right: 1,
          why: 'A measured result plus a lesson learned shows skill and judgment. Vague praise proves nothing, and doubt with no evidence undersells real work.',
        },
      },
      {
        explain: {
          ask: 'In two or three sentences, say what you can now do in talent development that you could not do before this class.',
          look: ['diagnose', 'objective', 'design', 'measure', 'coach', 'improve'],
          model: 'I can tell whether a problem needs training, write a measurable objective, and design a short session that is mostly practice. I can measure it at several levels and improve it from evidence, and I can coach with open questions.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Show the project as a one-page case study: need, objective, plan, results, changes. Keep the learner private and be honest about scale.',
      'A résumé bullet is a verb, what you did and a result with a number. Tell it in an interview as a 60-second STAR story.',
      'Next steps: ATD’s APTD or CPTD, SHRM-CP or aPHR, coach training, a basic mediation course, and more sessions of your own.',
    ],
    words: [
      { term: 'case study', means: 'a short write-up of a real piece of work: the problem, what was done and the results' },
      { term: 'portfolio', means: 'a collection of work samples that shows what you can do' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'APTD and CPTD', means: 'talent development credentials from the Association for Talent Development' },
      { term: 'SHRM-CP', means: 'a professional HR certification from the Society for Human Resource Management' },
    ],
    homework: {
      deed: 'Finish your case study, résumé bullet and STAR story',
      how: '1. Write the one-page case study: need, objective, plan, results, changes, next time. 2. Attach the job aid and improvement log. 3. Ask your learner if you may show the results. 4. Add your résumé bullet to your résumé or LinkedIn. 5. Record yourself telling the 60-second STAR story.',
      link: 'https://www.td.org/certification',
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
  {
    ask: 'Warehouse errors doubled. Scanners beep the same for right and wrong items, temps were never shown the labels, and pay rewards speed alone. What should HR propose?',
    replies: [
      'A training course for every picker',
      'Fix the scanners and the bonus, and train the temps on the labels',
      'Discipline the pickers with the most errors',
      'Wait a quarter to see if errors fall',
    ],
    right: 1,
    why: 'The problem is mixed: a tool, an incentive and one true skill gap. Training fixes only the skill slice; the scanner and the bonus need their own fixes.',
  },
  {
    ask: 'A training program cost $15,000. Errors fell and saved $45,000, and a control group shows training caused 60% of that. What is the ROI with the effect isolated?',
    replies: ['80%', '200%', '60%', '300%'],
    right: 0,
    why: 'Credited benefit = 0.60 × 45,000 = 27,000. ROI = (27,000 − 15,000) ÷ 15,000 = 80%. Claiming all $45,000 would wrongly give 200%.',
  },
  {
    ask: 'In a 45-minute session plan, which share of time best fits adult learners and the job?',
    replies: [
      'Nearly all of it spent on slides',
      'Half on a lecture, half on a written test',
      'Nearly half on practice with feedback, under a quarter on telling',
      'One long demonstration and no practice',
    ],
    right: 2,
    why: 'Adults learn by doing real tasks with feedback. Keep the telling short and give practice the largest share of the time.',
  },
  {
    ask: 'A coach asks her report, “Why are your reports always late?” What is the main problem with that question?',
    replies: [
      'It is too open',
      'It belongs to the Will step',
      'It is too short',
      'It sounds like blame; “What happens between starting and the due date?” works better',
    ],
    right: 3,
    why: '“Why did you…” questions sound like accusations and make people defend themselves. An open, factual “what” question invites them to look at what is really happening.',
  },
  {
    ask: 'A brilliant engineer delivers top work but has said she never wants to manage people. Where does she belong on a nine-box grid?',
    replies: [
      'High potential, low performance',
      'Low on both',
      'High performance, lower potential for management: keep her growing on an expert track',
      'Top right, as the next manager',
    ],
    right: 2,
    why: 'Performance is how well she does her job now; potential includes whether she wants a larger role. Mixing the two promotes experts into jobs they do not want.',
  },
  {
    ask: 'A union proposes a 4% raise on a $2,000,000 payroll. Counting only the employer’s 7.65% payroll tax as roll-up, what does the raise cost in its first year?',
    replies: ['$86,120', '$80,000', '$153,000', '$6,120'],
    right: 0,
    why: 'The raise is $80,000, and the employer pays 7.65% payroll tax on it, $6,120. Total $86,120. Forgetting the roll-up is the classic costing error.',
  },
  {
    ask: 'In a calibration meeting, a manager lowers a worker’s rating because he recently took medical leave. What should HR do?',
    replies: [
      'Accept it: managers know their people best',
      'Lower it further to be safe',
      'Ask the worker for his medical records',
      'Stop it: leave and health are not lawful reasons, so rate his work alone',
    ],
    right: 3,
    why: 'Marking someone down for protected leave or a health condition can break the FMLA and the ADA. Calibration exists to catch reasons like this.',
  },
  {
    ask: 'In a union workplace, a worker in an investigatory interview that could lead to discipline asks for her steward. What does Weingarten require?',
    replies: [
      'Nothing: the employer may continue',
      'The employer must wait for the steward or end the interview',
      'The employer must hire a lawyer for her',
      'The interview must be recorded on video',
    ],
    right: 1,
    why: 'Once she asks, she has a right to a representative. The employer must let the steward come or stop the interview; pressing on is an unfair labor practice.',
  },
  {
    ask: 'A driver is fired for a safety rule he was trained on, but two others who broke the same rule got only verbal warnings. Which test of just cause is weakest?',
    replies: ['Notice of the rule', 'A reasonable rule', 'Equal treatment', 'Proof that he broke it'],
    right: 2,
    why: 'He had notice and the rule is reasonable, but punishing him far more harshly than others for the same act fails equal treatment, unless his record truly differs.',
  },
  {
    ask: 'During survey follow-up, a nurse says a coworker keeps mocking her accent, and the director suggests mediation. What is the right course?',
    replies: [
      'Open a prompt investigation into possible harassment instead of mediating',
      'Mediate at once so they can compromise',
      'Ask both to settle it themselves',
      'Wait for next year’s survey',
    ],
    right: 0,
    why: 'Comments about national origin may be unlawful harassment. The employer must investigate; mediation treats it as a two-sided disagreement and can pressure the person who complained.',
  },
];
