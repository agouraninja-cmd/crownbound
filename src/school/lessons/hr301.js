// HR 301 — Human Resource Management. Professor Mirembe Kasozi, the Talent Room
// in the Guild Hall (stations: the demonstration table, the interview table;
// Odette the recruiting assistant; the Hawthorne lamp, the pyramid of needs).
// What HR does and the employee life cycle; job analysis and workforce
// planning; recruiting and selection; onboarding, performance and exits.
// Employment LAW is HR 302's ground and pay is HR 303's: here it is only
// pointed at. American practice, as it is today. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hr301-1',
    title: 'What HR does: roles and the employee life cycle',
    minutes: 13,
    goals: [
      'Name the main jobs of an HR department',
      'Walk through the employee life cycle from first ad to farewell',
      'Compute a turnover rate and say what it tells you',
    ],
    steps: [
      {
        say: 'Welcome to the Talent Room, and to HR 301. I’m Professor Kasozi. I did HR at a hospital and a software firm. This class is the whole job.',
        board: {
          title: 'HR 301 · Lesson 1: What HR Does',
          lines: [
            'The jobs of an HR department',
            'Who does what: HR and the line manager',
            'The employee life cycle',
            'A number HR watches: turnover',
          ],
        },
      },
      { say: 'Follow one person. Marcus sees a job ad, applies, interviews, starts, learns, gets reviewed, and one day leaves. HR touches every step.' },
      {
        say: 'An HR department usually has six areas. Small firms have one person doing all of them. Big firms have a team for each.',
        board: {
          title: 'Six areas of HR',
          lines: [
            'Staffing: planning, recruiting, selecting, onboarding',
            'Pay and benefits: what people earn and receive',
            'Training and development: building skills and careers',
            'Employee and labor relations: concerns, disputes, unions',
            'Compliance and safety: following employment law',
          ],
        },
      },
      { say: 'The sixth is data. HR keeps the records, runs the payroll systems and studies numbers like turnover and time to hire.' },
      { say: 'People often split HR into generalists and specialists. A generalist handles a bit of everything. A specialist goes deep, like benefits or recruiting.' },
      { say: 'And here is a split that matters daily: HR is a staff function, and the manager is the line. Line managers decide. HR advises and keeps it fair.' },
      { say: 'Say a manager wants to fire someone on the spot. HR cannot overrule her, but HR can ask: what is documented, and is it lawful?' },
      {
        check: {
          ask: 'A department head wants to hire her old friend for an open job without posting it. Which response fits HR’s role?',
          replies: ['Hire him: it is her department', 'Advise her to post it and use the same process for all candidates', 'Refuse and report her to the CEO', 'Let him start, then fill out the paperwork'],
          right: 1,
          why: 'HR advises the manager and protects fairness. A posted job and a shared process help avoid favoritism and legal risk.',
        },
      },
      {
        say: 'Now the thread through all of it. This is the employee life cycle, the path every person takes with a company.',
        board: {
          title: 'The employee life cycle',
          lines: [
            'Attract → Select → Onboard → Develop → Retain → Separate',
            'Each stage is a chance to keep or lose the person',
            'HR owns the process; managers own the daily experience',
            'Lessons 2–4 follow this path',
          ],
        },
      },
      { say: 'Why does it matter? Look at the lamp on that shelf. At the Hawthorne Works, output rose when lighting changed, even when it got dimmer.' },
      { say: 'Researchers took away that being noticed and cared about can matter as much as the change. People are not machines. That is HR’s starting point.' },
      {
        lab: {
          title: 'Marcus’s file, stage by stage',
          at: 0,
          intro: 'Come to the demonstration table. Marcus’s whole file is spread out. Help me put each paper at the right stage.',
          steps: [
            {
              do: 'Pick up the job ad',
              ask: 'The posted ad that drew Marcus in belongs to which stage?',
              replies: ['Attract', 'Develop', 'Separate'],
              right: 0,
              why: 'Attract is about drawing candidates in: the ad, the careers page, referrals and the company’s reputation.',
            },
            {
              do: 'Pick up the interview scorecard',
              ask: 'The scored interview that led to his offer belongs to which stage?',
              replies: ['Onboard', 'Select', 'Retain'],
              right: 1,
              why: 'Selection is choosing among candidates: interviews, tests, references. The scorecard is the evidence for the choice.',
            },
            {
              do: 'Pick up the 30-60-90 plan',
              ask: 'The plan for his first three months is which stage?',
              replies: ['Onboard', 'Attract', 'Select'],
              right: 0,
              why: 'Onboarding is helping a new hire get productive and feel at home. It starts before day one and runs for months.',
            },
            {
              do: 'Pick up the exit form',
              see: 'It is Marcus’s resignation: he took a job nearer home. Under “reason for leaving” he wrote, “no clear path to a senior role here.”',
            },
            {
              do: 'Read what it tells you',
              ask: 'Which earlier stage most likely failed, based on his reason?',
              replies: ['Attract', 'Develop', 'Select'],
              right: 1,
              why: 'A missing career path is a development and retention problem. The exit form is feedback on a stage that came earlier.',
            },
          ],
          record: 'In your own words: why do exits give HR information about earlier stages?',
          after: 'Good eye. The life cycle is a loop. How people leave tells you how to attract and keep the next ones.',
        },
      },
      {
        say: 'One number HR watches closely is turnover: how much of the workforce leaves in a period.',
        board: {
          title: 'Turnover rate',
          lines: [
            'Turnover % = separations ÷ average headcount × 100',
            'Average headcount = (start + end) ÷ 2',
            'Example: start 200, end 220, 21 left',
            'Average = 210 · 21 ÷ 210 = 0.10 = 10%',
          ],
        },
      },
      { say: 'Include everyone who left, quits and firings alike. Some HR teams also track voluntary turnover alone, since those are the people you wish had stayed.' },
      { say: 'No number is “good” on its own. Compare it with your industry and your own past. And ask who is leaving: new hires, or your best?' },
      {
        solve: {
          title: 'Find the turnover rate',
          prompt: 'A clinic began the year with 180 employees and ended it with 220. During the year, 30 people left. What was the annual turnover rate, as a percent?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15.0'],
          hints: [
            'Average headcount = (start + end) ÷ 2.',
            'The average is (180 + 220) ÷ 2 = 200.',
            'Turnover = 30 ÷ 200 × 100 = 15.',
          ],
          solution: 'Average headcount = (180 + 220) ÷ 2 = 200. Turnover = 30 ÷ 200 = 0.15, which is 15%.',
          after: 'Right. Now ask why: who left, and from where? The number only starts the question.',
        },
      },
      {
        check: {
          ask: 'A shop had 50 workers all year. Ten left and ten replacements came. What is turnover?',
          replies: ['0%, because the headcount did not change', '10%', '20%', '50%'],
          right: 2,
          why: 'Ten separations ÷ 50 average headcount = 20%. Headcount stayed flat, but the churn was real: replacing and training ten people costs time.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between HR’s role and a line manager’s role.',
          look: ['advise', 'manager', 'decide', 'process', 'fair'],
          model: 'The manager runs the team and makes the decisions about her people. HR sets up fair processes, advises on the law and policy, and keeps the records. HR supports the decision rather than making it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'HR covers staffing, pay and benefits, development, employee relations, compliance and safety, and the data behind them.',
      'The life cycle is attract, select, onboard, develop, retain, separate. How people leave tells you where earlier stages failed.',
      'Turnover % = separations ÷ average headcount × 100. Compare it with your industry and your own past.',
    ],
    words: [
      { term: 'HR generalist', means: 'an HR person who handles a bit of everything' },
      { term: 'line manager', means: 'a manager who directs a team and makes the daily decisions' },
      { term: 'staff function', means: 'a department that advises and supports rather than runs the core work' },
      { term: 'employee life cycle', means: 'the stages a person passes through, from attraction to separation' },
      { term: 'onboarding', means: 'helping a new hire become productive and feel at home' },
      { term: 'turnover rate', means: 'separations divided by average headcount, as a percent' },
      { term: 'separation', means: 'any end of employment, quit or fired' },
    ],
    homework: {
      deed: 'Map one real job through the life cycle',
      how: 'Pick a job you or a family member has had. On a sheet of paper, list the six stages and write one real thing that happened at each stage. Circle the stage that went best and the stage that went worst.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hr301-2',
    title: 'Job analysis and workforce planning',
    minutes: 13,
    goals: [
      'Do a job analysis and write a clear job description',
      'Tell essential duties from the rest',
      'Work out a staffing gap from demand and supply',
    ],
    steps: [
      {
        say: 'You can’t hire for a job you can’t describe. And you can’t plan for the year if you don’t know how many people you need.',
        board: {
          title: 'Lesson 2: Job Analysis and Planning',
          lines: [
            'Job analysis: finding out what a job really is',
            'Job description and job specification',
            'Workforce planning: demand, supply, gap',
          ],
        },
      },
      { say: 'Job analysis is the study of a job: its duties, the skills it needs, the conditions it is done in. Everything in HR starts here.' },
      {
        say: 'There are four common ways to collect that information. Good analysts use more than one.',
        board: {
          title: 'Four ways to study a job',
          lines: [
            'Observe: watch someone do it',
            'Interview: ask the people who do it, and their manager',
            'Questionnaire: ask many people the same questions',
            'Work diary: the worker logs tasks for a week or two',
          ],
        },
      },
      { say: 'Each has a catch. People describe their jobs the way they wish they were, or leave out the parts they do without thinking. Compare what you hear.' },
      {
        lab: {
          title: 'Watching a barista work',
          at: 0,
          intro: 'Come to the demonstration table. Odette recorded a morning of a café barista. Let’s analyze the job, not the person.',
          steps: [
            {
              do: 'Read the first hour',
              see: 'She grinds, pulls shots and steams milk for 40 minutes straight, takes orders at the register, wipes the counter and restocks cups between rushes.',
            },
            {
              do: 'Read the second hour',
              see: 'She also lifts 25-pound milk crates from the cooler, cleans the machine, answers a customer’s allergy question and counts the till.',
            },
            {
              do: 'Pick the essential duty',
              ask: 'Which duty is clearly essential to the barista job?',
              replies: ['Making drinks accurately and quickly', 'Choosing the café’s music', 'Designing the menu'],
              right: 0,
              why: 'An essential function is a fundamental duty: the reason the job exists. Drinks are the core, and the others are not part of this job.',
            },
            {
              do: 'Check the lifting',
              ask: 'Lifting 25-pound crates is done twice a day. Should the description list it?',
              replies: ['Yes: it is a real requirement, stated plainly', 'No: leave out anything physical', 'Only say “heavy lifting”'],
              right: 0,
              why: 'List real demands accurately, such as “lift up to 25 pounds.” A false or vague requirement can screen out people who could do the job.',
            },
            {
              do: 'Check the qualifications',
              ask: 'Which requirement would be unfair padding for this job?',
              replies: ['Ability to work a busy shift', 'A bachelor’s degree', 'Food-handler card, where required'],
              right: 1,
              why: 'A degree is not needed to make coffee. Inflated requirements shrink the pool of good candidates and can shut out groups without a job reason.',
            },
          ],
          record: 'In your own words: how does watching a job differ from asking about it?',
          after: 'Exactly. What you see and what people say can differ. Both belong in the analysis.',
        },
      },
      {
        say: 'The analysis becomes two documents. One describes the job. The other describes the person who fits it.',
        board: {
          title: 'The two documents',
          lines: [
            'Job description: title, summary, duties, conditions',
            '  mark the essential functions',
            'Job specification: knowledge, skills, abilities, other',
            '  characteristics (KSAOs) a person needs',
          ],
        },
      },
      { say: 'Keep a description short enough to be read. A one-page list of true duties beats five pages that nobody opens.' },
      { say: 'The Americans with Disabilities Act protects people who can do a job’s essential functions, with or without a reasonable accommodation.' },
      { say: 'So the written list matters. If an employer says a duty is essential, the description is evidence. It should be true and kept up to date.' },
      {
        check: {
          ask: 'A job description lists “Ability to lift 50 pounds,” but the job requires lifting only light boxes. What is the risk?',
          replies: ['None: it is just a safe number', 'It may screen out capable people with no job reason', 'It will lower pay', 'It makes the job exempt from overtime'],
          right: 1,
          why: 'A requirement that the job does not truly have can exclude people unfairly and become evidence of discrimination. State only real demands.',
        },
      },
      {
        say: 'Now the planning side. Workforce planning asks: how many people, with which skills, will we need, and how many will we have?',
        board: {
          title: 'Workforce planning in four steps',
          lines: [
            '1. Forecast demand: work to be done ÷ output per person',
            '2. Forecast supply: current staff − leavers + inflow',
            '3. Gap = demand − supply',
            '4. Plan: hire, train, promote, overtime, contract, automate',
          ],
        },
      },
      { say: 'Example. A bakery expects 1,800 orders a week. A baker handles 150 orders a week. Demand is 1,800 ÷ 150 = 12 bakers.' },
      { say: 'The bakery has 10 bakers, and one is retiring. Supply next year is 10 − 1 = 9. The gap is 12 − 9 = 3.' },
      { say: 'A gap of three is not “hire three” automatically. You could train a counter worker, change the schedule or buy an oven that saves labor.' },
      {
        solve: {
          title: 'Find the staffing gap',
          prompt: 'A clinic expects 4,500 patient visits a month. A nurse handles about 300 visits a month. It has 14 nurses now. Two are expected to leave, and one nurse is promoted in from another unit. How many more nurses must it find? (gap = demand − supply)',
          answer: 2,
          unit: 'nurses',
          hints: [
            'Demand = visits ÷ visits per nurse.',
            '4,500 ÷ 300 = 15 nurses needed.',
            'Supply = 14 − 2 + 1 = 13. The gap is 15 − 13.',
          ],
          solution: 'Demand: 4,500 ÷ 300 = 15 nurses. Supply: 14 − 2 leaving + 1 coming in = 13. Gap = 15 − 13 = 2 nurses.',
          after: 'Two. Now the real work: where do they come from, and how fast can they start?',
        },
      },
      {
        check: {
          ask: 'A store’s supply of cashiers exceeds demand by 4 next quarter. Which action fits best?',
          replies: ['Hire four more', 'Plan to move or retrain people, and pause hiring', 'Cut everyone’s hours by 4 percent', 'Do nothing and see'],
          right: 1,
          why: 'A surplus means skills are in the wrong place. Redeploying and pausing hiring come before layoffs, which cost trust and knowledge.',
        },
      },
      {
        note: {
          prompt: 'Write the three most important duties of a job you have held, and one you would drop from its description.',
          example: 'Greeting customers, ringing sales, closing the till. I would drop “other duties as assigned” as too vague.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Job analysis collects facts about a job by observing, interviewing, surveying and keeping work diaries.',
      'A job description lists duties and marks the essential functions; a job specification lists the KSAOs a person needs. State only real requirements.',
      'Workforce planning: demand = work ÷ output per person; supply = current − leavers + inflow; gap = demand − supply.',
    ],
    words: [
      { term: 'job analysis', means: 'a study of a job’s duties, skills and conditions' },
      { term: 'job description', means: 'a written list of a job’s title, duties and conditions' },
      { term: 'essential functions', means: 'the fundamental duties a job exists to do' },
      { term: 'KSAOs', means: 'knowledge, skills, abilities and other characteristics a job needs' },
      { term: 'workforce planning', means: 'forecasting how many people and which skills a firm will need and have' },
      { term: 'staffing gap', means: 'forecast demand for people minus forecast supply' },
    ],
    homework: {
      deed: 'Write a one-page job description for a job you have held',
      how: 'Use a job you have had. Write the title, a two-sentence summary, five to eight duties with the essential ones marked, and a short list of true requirements. Ask someone who did that job whether you missed anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hr301-3',
    title: 'Recruiting and selection',
    minutes: 13,
    goals: [
      'Write a job ad that draws the right people',
      'Design a structured interview and score it fairly',
      'Work out how many offers you need for a hiring goal',
    ],
    steps: [
      {
        say: 'Recruiting finds people. Selection chooses among them. Hiring wrong is expensive, and the mistakes are often made before the interview.',
        board: {
          title: 'Lesson 3: Recruiting and Selection',
          lines: [
            'Where candidates come from',
            'A clear job ad',
            'Structured interviews and scoring',
            'The hiring funnel',
          ],
        },
      },
      { say: 'Candidates come from two pools. Internal: your own people, through promotion or transfer. External: everyone else.' },
      { say: 'Internal hiring is faster and rewards loyalty. External hiring brings new ideas. Employee referrals are popular but can copy your current mix.' },
      {
        say: 'Odette is drafting an ad. The best ones are plain and honest. Here is what they carry.',
        board: {
          title: 'What a good ad includes',
          lines: [
            'A clear, ordinary job title',
            'What you will actually do: the real duties',
            'Must-have requirements, kept to the true ones',
            'The pay range, where you can say it',
            'How to apply, and the company in a sentence',
          ],
        },
      },
      { say: 'Several states and cities now require a pay range in ads. Check your state. Even where not required, a range saves everyone’s time.' },
      {
        check: {
          ask: 'An ad says, “Rockstar ninja wanted, young and energetic, must thrive in chaos.” What is its biggest problem?',
          replies: ['It is too short', 'It is vague and hints at age bias', 'It lists pay', 'It names the company'],
          right: 1,
          why: '“Young” can signal age bias, and “rockstar ninja” says nothing about the real work. Clear duties draw the right people and avoid trouble.',
        },
      },
      { say: 'Selection is where gut feeling does the most damage. We feel we know a good person within minutes. That feeling is often wrong.' },
      {
        say: 'Research on hiring has found for decades that structured interviews predict job performance better than casual chats. Here is what “structured” means.',
        board: {
          title: 'A structured interview',
          lines: [
            'Same questions, same order, for every candidate',
            'Questions tied to the job’s real duties',
            'Behavioral: “Tell me about a time you…”',
            'Situational: “What would you do if…”',
            'Score each answer against a rubric, right away',
          ],
        },
      },
      { say: 'A rubric states what a weak, fair and strong answer looks like, before you meet anyone. Then you score the answer and not the person’s charm.' },
      {
        lab: {
          title: 'Score two candidates',
          at: 1,
          intro: 'Come to the interview table. Odette interviewed two people for a customer-service job. Score them with the rubric.',
          steps: [
            {
              do: 'Read the question and the rubric',
              see: '“Tell me about a time you handled an upset customer.” Rubric: 1 = vague or blames the customer; 3 = a clear example and a fix; 5 = a clear example, a fix and what they learned.',
            },
            {
              do: 'Hear the first candidate',
              ask: 'Dev says, “Honestly, customers are mostly rude. I just stay calm.” What score does the rubric give?',
              replies: ['1', '3', '5'],
              right: 0,
              why: 'There is no specific example and a blaming tone. Calm is a good trait, but this answer shows no event, no action and no result.',
            },
            {
              do: 'Hear the second candidate',
              ask: 'Rosa describes a refund dispute, how she listened, offered an exchange and later changed how she explained policy. Score?',
              replies: ['1', '3', '5'],
              right: 2,
              why: 'A clear situation, an action, a result, and a lesson learned: that matches the top of the rubric.',
            },
            {
              do: 'Notice the gut feeling',
              ask: 'Dev was funnier and chatted about the same sports team as Odette. How should that affect the score?',
              replies: ['Add a point: rapport matters', 'Not at all: score only the rubric', 'Subtract a point for being too casual'],
              right: 1,
              why: 'Rapport can be a bias, such as similarity to us. A rubric keeps the score on what the job needs.',
            },
          ],
          record: 'In your own words: why does the rubric come before the interview?',
          after: 'Yes. Writing the standard first keeps us honest about the candidate in front of us.',
        },
      },
      { say: 'Other tools help. A work sample asks the person to do a piece of the job. Reference checks and background checks come last.' },
      { say: 'In the U.S., a background check from an outside company falls under a federal law. You need written notice and the candidate’s written consent first.' },
      { say: 'If you may reject someone because of what a report says, a process of notice comes first. Ask your attorney, and keep the steps in order.' },
      { say: 'In all of it, ask only what the job requires. HR 302 covers the questions you must never ask. For now, keep to the duties.' },
      {
        code: {
          title: 'Write two behavioral questions',
          kind: 'write',
          prompt: 'Write two interview questions for a customer-service job. Each must begin “Tell me about a time” and ask about a real job skill. A short follow-up is fine.',
          starter: '',
          tests: [
            { name: 'Two to six sentences', sentences: [2, 6] },
            { name: 'Both begin with “Tell me about a time”', count: 'tell me about a time', min: 2, flags: 'i' },
            { name: 'Mentions a job skill (customer, upset, listen, deadline, team…)', uses: '\\b(customer|upset|angry|listen|deadline|team|mistake|difficult|busy|pressure)\\w*', flags: 'i' },
            { name: 'Does not ask about family, age or religion', lacks: '\\b(married|children|kids|pregnan\\w*|religio\\w*|church|how old|your age)\\b', flags: 'i' },
          ],
          hints: [
            'Begin each with: Tell me about a time you…',
            'Pick real duties: an upset customer, a mistake, a busy shift.',
          ],
          solution: 'Tell me about a time you helped a customer who was upset. What did you do, and how did it end? Tell me about a time you made a mistake at work. How did you fix it?',
          review: 'Looks for: two behavioral questions, each beginning “Tell me about a time”, tied to the job and not to personal traits.',
          after: 'Good. Now every candidate gets the same questions, and a rubric scores what they say.',
        },
      },
      {
        say: 'Last piece: the funnel. Many people apply, fewer are interviewed, a few get offers, and fewer still accept.',
        board: {
          title: 'The hiring funnel',
          lines: [
            'Last year: 400 applied → 80 interviewed',
            '20 offers made → 15 accepted',
            'Offer acceptance rate = 15 ÷ 20 = 75%',
            'Offers needed = hires wanted ÷ acceptance rate',
          ],
        },
      },
      {
        solve: {
          title: 'How many offers?',
          prompt: 'Last year 20 offers produced 15 hires. This year a company needs to hire 30 people, and expects the same acceptance rate. How many offers must it make?',
          answer: 40,
          unit: 'offers',
          hints: [
            'First find last year’s acceptance rate: 15 ÷ 20.',
            'The acceptance rate was 0.75.',
            'Offers needed = 30 ÷ 0.75.',
          ],
          solution: 'Acceptance rate = 15 ÷ 20 = 0.75. Offers needed = hires ÷ rate = 30 ÷ 0.75 = 40 offers.',
          after: 'Forty. Recruiters plan backward from the hire they need to the number of people they must reach.',
        },
      },
      {
        check: {
          ask: 'Two interviewers ask different questions of two finalists and compare their feelings. What would improve fairness most?',
          replies: ['Hire the one both liked more', 'Ask the same job-related questions and score with a rubric', 'Let the manager choose without notes', 'Add one more informal chat'],
          right: 1,
          why: 'Identical questions and written scoring let you compare candidates on the same evidence and leave a record to back your choice.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a structured interview is usually fairer than an informal one.',
          look: ['same', 'questions', 'rubric', 'score', 'bias'],
          model: 'Every candidate gets the same job-related questions, and answers are scored against a rubric set in advance. That reduces gut feeling and similarity bias, and it leaves evidence for the decision.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A good ad is plain: real duties, true requirements, the pay range where you can and how to apply.',
      'Structured interviews ask every candidate the same job-related questions and score them with a rubric written in advance.',
      'Work backward through the funnel: offers needed = hires wanted ÷ acceptance rate.',
    ],
    words: [
      { term: 'internal hire', means: 'filling a job with someone already at the company' },
      { term: 'structured interview', means: 'one where every candidate gets the same questions and a scored rubric' },
      { term: 'behavioral question', means: 'a question asking about a real past situation: “Tell me about a time…”' },
      { term: 'rubric', means: 'a written scale of what weak, fair and strong answers look like' },
      { term: 'work sample', means: 'a task from the real job that a candidate performs as a test' },
      { term: 'acceptance rate', means: 'the share of offers that candidates say yes to' },
    ],
    homework: {
      deed: 'Write a plain job ad and a three-question interview guide',
      how: 'Pick any job. Write a ten-line ad with duties, true requirements and a pay range. Then write three behavioral questions and a 1-to-5 rubric for one of them. Show it to a friend and ask what was unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hr301-4',
    title: 'Onboarding, performance and exits',
    minutes: 13,
    goals: [
      'Plan a new hire’s first 90 days',
      'Give clear feedback and conduct a fair review',
      'Handle a departure with care and good records',
    ],
    steps: [
      {
        say: 'The offer is accepted. Now the life cycle’s long middle: getting someone started, helping them do well, and parting well when it ends.',
        board: {
          title: 'Lesson 4: Onboarding, Performance, Exits',
          lines: [
            'Onboarding: the first 90 days',
            'Performance: goals, feedback, review',
            'Exits: leaving well',
          ],
        },
      },
      { say: 'Onboarding is more than a tour and a login. It is how a new person learns the work, the people and the way things are done.' },
      { say: 'It starts before day one with a welcome message and the first-day plan. Early weeks decide whether people feel they chose well.' },
      {
        say: 'Some paperwork cannot wait. In the U.S., the Form I-9 proves a worker may work here. The worker fills in part of it by the first day.',
        board: {
          title: 'First-week essentials',
          lines: [
            'Form I-9: employee completes Section 1 by day one;',
            '  employer completes Section 2 within 3 business days',
            'Tax forms: federal W-4 and any state form',
            'Policies, safety training, the role’s tools and access',
            'A named buddy and a 30-60-90-day plan',
          ],
        },
      },
      { say: 'A 30-60-90 plan sets the new hire’s learning goals: first learn, then contribute, then own something. A manager checks in at each point.' },
      {
        check: {
          ask: 'A new hire’s first day: no desk ready, no login, and her manager is away. What was the real failure?',
          replies: ['Nothing important: the first day is only paperwork', 'Onboarding was not planned in advance', 'She should have asked sooner', 'The offer was too low'],
          right: 1,
          why: 'Day one should be ready before the person arrives. A poor start tells a new hire that the company is disorganized, and many leave early.',
        },
      },
      {
        say: 'Next, performance. A good system is a loop, not a once-a-year surprise.',
        board: {
          title: 'The performance loop',
          lines: [
            'Set clear goals together (specific, measurable)',
            'Coach and give feedback all year',
            'Review: compare results with goals; use real examples',
            'Plan development, then set the next goals',
          ],
        },
      },
      { say: 'Feedback is the daily tool. A simple model has three parts: the situation, the behavior you saw, and the impact it had.' },
      { say: 'Not “you’re careless.” Instead: “In Tuesday’s meeting, the report had three wrong totals. The client saw them and asked for a corrected copy.”' },
      { say: 'Reviews have predictable errors. Recency bias: the latest events outweigh the whole year. Halo: one strength colors everything.' },
      { say: 'Leniency: rating everyone high. Central tendency: rating everyone “average.” Notes kept all year help against all of these.' },
      {
        lab: {
          title: 'A review at the interview table',
          at: 1,
          intro: 'Come to the interview table. You are about to review a team member, Jo. Odette has the notes. Let’s do it fairly.',
          steps: [
            {
              do: 'Read Jo’s notes',
              see: 'Jo met 8 of 10 goals. She trained two new hires and caught a billing error. But last month she missed a deadline and the whole team stayed late. Last week she helped another team finish a rush job.',
            },
            {
              do: 'Notice the bias',
              ask: 'The missed deadline was last month and the help last week. What bias should you guard against in the rating?',
              replies: ['Recency: weighing the latest events too much', 'Halo: she seems good at everything', 'Central tendency: rating everyone average'],
              right: 0,
              why: 'Recency bias lets recent events outweigh the year. Review the whole period, and keep notes through the year to help with that.',
            },
            {
              do: 'Choose an opening',
              ask: 'How should you begin the conversation?',
              replies: ['Start with the missed deadline', 'Start with her results against goals, then specifics', 'Ask her to rate herself and agree'],
              right: 1,
              why: 'Begin with the whole year’s facts against agreed goals. Specific strengths and the one real issue come with evidence. A self-rating alone invites vague talk.',
            },
            {
              do: 'Give the deadline feedback',
              ask: 'Which version is better feedback on the deadline?',
              replies: ['“You’re unreliable.”', '“The March 14 report was two days late, and the team stayed late to finish.”', '“Try harder next time.”'],
              right: 1,
              why: 'It names the date, the behavior and the impact, and attacks no character. She can fix that.',
            },
            {
              do: 'Close the loop',
              see: 'Jo says the deadline slipped because a vendor sent data late. You agree on a new goal: flag any delay to you two days before the due date. You both write it down.',
            },
          ],
          record: 'In your own words: how do you keep a review fair when memory is short?',
          after: 'Good. A fair review is built on notes, goals and examples. And it ends with a plan, not a verdict.',
        },
      },
      {
        code: {
          title: 'Write feedback on a real behavior',
          kind: 'write',
          prompt: 'A team member arrived late three times this week and the front desk was uncovered. In 3 to 5 sentences, write the feedback you would give: the situation, what you saw, and its impact.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the behavior (late or arrived)', uses: '\\b(late|arrived|arrival|came in)\\b', flags: 'i' },
            { name: 'Gives a specific time or count', uses: '\\b(three|3|Monday|Tuesday|Wednesday|Thursday|Friday|this week)\\b', flags: 'i' },
            { name: 'States the impact', uses: '\\b(desk|coverage|customers?|team|schedule|shift|uncovered|waited)\\w*', flags: 'i' },
            { name: 'Avoids labels about character', lacks: '\\b(lazy|irresponsible|careless|unreliable|always|never|attitude)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you saw on which days, as a fact.',
            'Then say what it caused: the desk was uncovered, customers waited.',
          ],
          solution: 'I want to talk about this week. You arrived 20 minutes late on Monday, Wednesday and Friday. On those mornings the front desk was uncovered, and customers waited at the door. Can we talk about what is getting in the way?',
          review: 'Looks for: specific days or a count, the behavior described as a fact, the impact on others, no labels about character, and an invitation to talk.',
          after: 'Good: facts, impact, and a question. The person can answer a question. A label only starts an argument.',
        },
      },
      {
        say: 'Finally, exits. People leave by resigning, being let go, retiring, or when a position is cut. Each calls for care.',
        board: {
          title: 'Offboarding checklist',
          lines: [
            'Collect equipment; end system access (same day if fired)',
            'Final pay, on time, as your state requires',
            'Benefits: explain what happens and what the person may elect',
            'Exit interview when someone resigns (optional for them)',
            'Keep records as the law requires',
          ],
        },
      },
      { say: 'Exit interviews teach. Ask what drew them to leave, what would have kept them, and what advice they have. Look for patterns across many exits.' },
      { say: 'And how you treat the person who leaves speaks to everyone who stays. Be respectful, be brief and be fair. The law on firing is HR 302’s ground.' },
      {
        check: {
          ask: 'Three engineers leave within six months, all saying their manager never gave feedback. What should HR do first?',
          replies: ['Ignore it: people leave', 'Look into the manager’s practice and coach or support him', 'Raise pay for the whole team', 'Stop doing exit interviews'],
          right: 1,
          why: 'A pattern across exits points at a cause. Examine the manager’s habits and help him improve. Pay alone would not fix a lack of feedback.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you would put in a new hire’s first-week plan, and one thing you would never do on day one.',
          example: 'Put in: lunch with the team. Never: leave them alone with no tasks or login.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Onboarding is planned before day one: the I-9 on time, tools and access ready, a buddy, and a 30-60-90 plan.',
      'Performance is a loop of goals, steady feedback and a fair review built on notes, examples and the whole period.',
      'Good feedback states the situation, the behavior and its impact. Offboarding is a checklist and a respectful, fair goodbye.',
    ],
    words: [
      { term: 'onboarding plan', means: 'a schedule of tasks and learning for a new hire’s first weeks' },
      { term: 'Form I-9', means: 'the U.S. form that proves a new worker may legally work here' },
      { term: '30-60-90 plan', means: 'goals for a new hire’s first three months' },
      { term: 'performance review', means: 'a conversation comparing results with goals over a period' },
      { term: 'recency bias', means: 'judging a whole period by its latest events' },
      { term: 'halo effect', means: 'letting one strength color the rating of everything else' },
      { term: 'offboarding', means: 'the steps for ending someone’s employment smoothly' },
    ],
    homework: {
      deed: 'Write a 30-60-90 plan for a role you could start',
      how: 'Pick a real or imagined role. Write three goals for each of the first 30, 60 and 90 days: what to learn, then what to contribute, then what to own. Add who will check in at each point, and one question you would ask your manager.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A manager wants to give a raise to one employee today, over HR’s concern about pay equity. Whose job is it to decide, and what is HR’s role?',
    replies: ['The manager decides within the policy, and HR advises and keeps it fair', 'HR decides all pay', 'The employee decides', 'Neither: the CEO must approve every raise'],
    right: 0,
    why: 'Line managers make decisions about their people. HR is a staff function: it advises, sets fair processes and checks them against the law and policy.',
  },
  {
    ask: 'A company started the year with 90 employees and ended with 110. Twenty people left during the year. What was the turnover rate?',
    replies: ['10%', '18%', '22%', '20%'],
    right: 3,
    why: 'Average headcount = (90 + 110) ÷ 2 = 100. Turnover = 20 ÷ 100 = 20%.',
  },
  {
    ask: 'An exit form says, “I wanted to learn new skills but never got training.” Which life cycle stage is the evidence about?',
    replies: ['Attract', 'Select', 'Develop and retain', 'Onboard only'],
    right: 2,
    why: 'Skills growth and keeping people belong to development and retention. Exit feedback shows where an earlier stage fell short.',
  },
  {
    ask: 'Which job-analysis method is least likely to show the parts of a job a worker does without thinking?',
    replies: ['Watching the worker for a morning', 'Asking the worker to describe the job', 'Keeping a work diary', 'Asking the manager and the worker together'],
    right: 1,
    why: 'People leave out routine tasks and describe the job as they think of it. Observation catches what interviews and questionnaires miss.',
  },
  {
    ask: 'A café expects 2,400 drinks a week, and one barista can make 400 a week. It has 5 baristas, and one will leave. What is the gap?',
    replies: ['0', '1', '2', '3'],
    right: 2,
    why: 'Demand is 2,400 ÷ 400 = 6. Supply is 5 − 1 = 4. Gap = 6 − 4 = 2.',
  },
  {
    ask: 'Which requirement in a job description is most likely to be unfair padding for a receptionist job?',
    replies: ['Answers phones politely', 'Uses basic office software', 'Master’s degree', 'Greets visitors'],
    right: 2,
    why: 'A graduate degree is not needed to do the work, and padding shrinks the pool and can shut out capable people for no job reason.',
  },
  {
    ask: 'Why do HR teams write the scoring rubric before the first interview?',
    replies: ['To make interviews shorter', 'So everyone scores answers against the same standard, not their feeling', 'To avoid asking questions', 'Because the law requires it'],
    right: 1,
    why: 'A standard set in advance keeps scoring about the job’s needs and reduces bias from likability and similarity.',
  },
  {
    ask: 'A firm made 25 offers last year and 20 were accepted. It now needs 36 hires. About how many offers should it plan to make?',
    replies: ['36', '45', '29', '40'],
    right: 1,
    why: 'Acceptance rate = 20 ÷ 25 = 0.80. Offers needed = 36 ÷ 0.80 = 45.',
  },
  {
    ask: 'A new hire completes Section 1 of the Form I-9 on the first day. By when must the employer complete Section 2?',
    replies: ['Within 3 business days of the start date', 'Within 30 days', 'Before the first paycheck', 'It is not required'],
    right: 0,
    why: 'The employee completes Section 1 by the first day of work, and the employer completes Section 2 within three business days of the start.',
  },
  {
    ask: 'Which feedback is best for an employee whose reports have had errors three times this month?',
    replies: ['“You’re sloppy.”', '“Please be more careful.”', '“This is not good enough, and you know it.”', '“The last three reports had wrong totals. The client caught them. What can we change?”'],
    right: 3,
    why: 'It states facts and impact, labels no character and invites a solution.',
  },
];
