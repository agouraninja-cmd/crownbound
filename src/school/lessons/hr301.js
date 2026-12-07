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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hr301-5',
    title: 'Practice: the numbers HR reports',
    minutes: 14,
    goals: [
      'Split turnover into voluntary, involuntary and first-year turnover',
      'Work out time to fill and cost per hire from a real-looking record',
      'Catch the common mistakes in HR math before a manager does',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one walked the employee life cycle. Unit two is practice. Today: the numbers a manager asks for, worked until they are easy.',
        board: {
          title: 'HR 301 · Practice: The Numbers',
          lines: [
            'Turnover, split the useful way',
            'Time to fill and time to hire',
            'Cost per hire',
            'Checking your own math',
          ],
        },
      },
      { say: 'You know turnover: people who left divided by average headcount. Today we split it, because one company-wide number hides where the trouble is.' },
      {
        say: 'Here are the splits most HR teams use. Each one answers a different question about who is leaving and why.',
        board: {
          title: 'Turnover, split',
          lines: [
            'Voluntary: the person chose to leave',
            'Involuntary: the company ended it',
            'By team, by tenure, by manager',
            'First-year: hires who left within 12 months',
            'Regrettable: people you wanted to keep',
          ],
        },
      },
      { say: 'A worked example. A warehouse averaged 200 workers. Fifty left: 35 quit and 15 were let go. Turnover is 25 percent; voluntary turnover is 17.5.' },
      { say: 'First-year turnover is counted against hires, not headcount: of the people hired, how many were gone within a year? It judges hiring and onboarding.' },
      {
        solve: {
          title: 'First-year turnover',
          prompt: 'A call center hired 40 people last year. Within twelve months of their start dates, 14 of them had left. What percent of those new hires left in their first year?',
          answer: 35,
          unit: 'percent',
          accept: ['35%', '35.0'],
          hints: [
            'First-year turnover compares leavers with the people hired, not with the whole headcount.',
            'Divide the 14 who left by the 40 who were hired.',
            '14 ÷ 40 = 0.35, which is 35%.',
          ],
          solution: 'First-year turnover = new hires who left within a year ÷ new hires = 14 ÷ 40 = 0.35 = 35%.',
          after: 'Right. More than a third gone in a year points at hiring, the job preview or onboarding. That is where to look next.',
        },
      },
      {
        say: 'Next, how long hiring takes. There are two clocks, and people mix them up.',
        board: {
          title: 'Two clocks for hiring',
          lines: [
            'Time to fill: job approved → offer accepted',
            'Time to hire: candidate applies → offer accepted',
            'Time to fill shows the process; time to hire, the wait',
            'Use the median when one search ran very long',
          ],
        },
      },
      { say: 'The median is the middle value. Five searches took 20, 25, 28, 30 and 95 days. The mean is 39.6; the median is 28, much nearer a typical search.' },
      {
        check: {
          ask: 'One search of five took 95 days, the rest about a month. Which number best tells a manager how long a typical search takes?',
          replies: ['The mean', 'The median', 'The longest search', 'The shortest search'],
          right: 1,
          why: 'One long search drags the mean up. The median is the middle search, so it shows what is typical. Report the long one separately and say why it ran long.',
        },
      },
      {
        say: 'Now cost per hire. It counts what you spent outside the company and inside it, divided by the people hired.',
        board: {
          title: 'Cost per hire',
          lines: [
            'External: ads, job boards, agency fees, background checks',
            'Internal: recruiters’ and interviewers’ time, referral bonuses',
            '(External + internal) ÷ number of hires',
            'A standard formula from SHRM and ANSI',
          ],
        },
      },
      {
        solve: {
          title: 'Find the cost per hire',
          prompt: 'Last quarter a company spent $24,000 on external costs (ads, an agency, background checks) and $16,000 on internal costs (recruiter and interviewer time). It hired 20 people. What was the cost per hire, in dollars?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000', '2000.00'],
          hints: [
            'Add the external and internal costs first.',
            '$24,000 + $16,000 = $40,000.',
            '$40,000 ÷ 20 hires = $2,000.',
          ],
          solution: 'Total cost = $24,000 + $16,000 = $40,000. Cost per hire = $40,000 ÷ 20 = $2,000.',
          after: 'Good. Cheap is not the goal, though. A cheap hire who quits in three months costs far more than a careful one.',
        },
      },
      { say: 'The mistakes people really make. First: dividing by the year-end headcount instead of the average. In a growing firm it makes turnover look smaller.' },
      { say: 'Second: mixing periods, like a month of leavers over a year’s headcount. Third: counting transfers as leavers. They left a team, not the company.' },
      {
        check: {
          ask: 'A team had 10 people in January and 30 in December. Six left. Someone divides by 30 and reports 20%. What is the right figure?',
          replies: ['20% is right', '30%, using the average headcount of 20', '60%', '6%'],
          right: 1,
          why: 'Average headcount = (10 + 30) ÷ 2 = 20. Six ÷ 20 = 30%. Dividing by the end number made a fast-growing team look healthier than it is.',
        },
      },
      { say: 'Check your own work with a sense test. Turnover over 100 percent outside fast food or seasonal work? A cost per hire below one job ad? Look again.' },
      {
        explain: {
          ask: 'Why should HR split turnover by type and by team instead of reporting one company-wide number?',
          look: ['voluntary', 'team', 'manager', 'hide', 'cause'],
          model: 'One number can hide the real problem. Splitting it shows whether people are quitting or being let go, and which team or manager they are leaving, so HR can find the cause and fix it.',
        },
      },
      { pause: PAUSE },
      { say: 'Last rule: numbers are for decisions. End every figure you report with one line on what it means and what you would do about it.' },
    ],
    recap: [
      'Split turnover: voluntary and involuntary, by team and manager, and first-year turnover counted against hires.',
      'Time to fill runs from approval to acceptance; report the median when one search ran long.',
      'Cost per hire = (external + internal costs) ÷ hires. Divide by average headcount, and sense-check every result.',
    ],
    words: [
      { term: 'voluntary turnover', means: 'people who chose to leave, as a share of average headcount' },
      { term: 'involuntary turnover', means: 'people the company let go, as a share of average headcount' },
      { term: 'first-year turnover', means: 'the share of new hires who leave within twelve months' },
      { term: 'time to fill', means: 'days from a job’s approval to an accepted offer' },
      { term: 'time to hire', means: 'days from a candidate’s application to an accepted offer' },
      { term: 'cost per hire', means: 'external plus internal hiring costs, divided by the number of hires' },
      { term: 'median', means: 'the middle value when the numbers are put in order' },
    ],
    homework: {
      deed: 'Build a one-page HR numbers sheet in a spreadsheet',
      how: '1. Open the BLS JOLTS page and find the latest monthly quits rate for one industry you care about. 2. In a spreadsheet, invent a 50-person business in that industry: start and end headcount, leavers split voluntary and involuntary, hires, and hiring costs. 3. Compute turnover, voluntary turnover and cost per hire with formulas. 4. Under each number, write one line on what it means and what you would do.',
      link: 'https://www.bls.gov/jlt/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hr301-6',
    title: 'Practice: a job description that works',
    minutes: 13,
    goals: [
      'Sort a job’s duties into essential and marginal',
      'Strip padded requirements and coded words from a job ad',
      'Write a clear ad with real duties, real requirements and pay',
    ],
    steps: [
      {
        say: 'Today we take a messy job description and make it work. In lesson 2 you studied a barista’s job. This one grew wild over ten years at a busy office.',
        board: {
          title: 'HR 301 · Practice: Job Descriptions',
          lines: [
            'From job analysis to a clean description',
            'Essential and marginal duties',
            'Padding and coded words',
            'A rewrite at your writing desk',
          ],
        },
      },
      {
        say: 'Start with the duties. Every duty is either essential, the reason the job exists, or marginal, something extra that someone else could do.',
        board: {
          title: 'Essential or marginal?',
          lines: [
            'Essential: the reason the job exists',
            'Essential: few others could do it, or it takes real skill',
            'Marginal: occasional, or easily handed to someone else',
            'Essential duties matter for accommodation (HR 302)',
          ],
        },
      },
      { say: 'A front-desk coordinator at a clinic: greeting patients and booking appointments are essential. Watering the plants on Fridays is marginal.' },
      { say: 'Write the duties as actions with a result: “Books appointments in the scheduling system,” not “Responsible for scheduling.”' },
      { say: 'Mark them honestly. If everything is essential, nothing is, and the list stops guiding the people who hire, train and review against it.' },
      {
        check: {
          ask: 'Which duty is essential for a delivery driver?',
          replies: ['Driving the route safely and on time', 'Restocking the break room', 'Helping plan the holiday party', 'Sorting the lost and found'],
          right: 0,
          why: 'Driving the route is why the job exists. The others are occasional extras that anyone on the team could pick up.',
        },
      },
      {
        say: 'Now the requirements. Old descriptions collect padding: things nobody needs to do the work, added because they sounded impressive.',
        board: {
          title: 'Three kinds of padding',
          lines: [
            'Degrees the work does not need',
            'Years of experience picked out of the air',
            '“Must lift 50 pounds” for a desk job',
            'Ten tools listed when two are really used',
          ],
        },
      },
      { say: 'Padding is not harmless. Strong people skip ads they think they do not fit, and a requirement no one uses is hard to defend if a hire is challenged.' },
      { say: 'Watch the words too. “Rockstar,” “ninja” and “young, energetic team” tell readers who you picture. “Digital native” can read as a hint about age.' },
      {
        check: {
          ask: 'A posting for an entry-level clerk asks for “5+ years of experience.” What is the best fix?',
          replies: ['Raise it to 10 years', 'Leave it: more experience is always better', 'Ask what the work needs on day one and write that instead', 'Delete every requirement'],
          right: 2,
          why: 'Requirements should name what the work needs, like accurate data entry or comfort with a calendar app. Experience numbers picked out of the air shut out good people.',
        },
      },
      {
        say: 'Here is what a good ad holds. Readers decide in seconds, so the things they look for come first and plainly.',
        board: {
          title: 'A good job ad',
          lines: [
            'A title people really search for',
            'What you will do: five to seven duties',
            'What you need, and what is nice to have',
            'Pay range, schedule, location and benefits',
            'How to apply, and that accommodations are offered',
          ],
        },
      },
      { say: 'Pay ranges: a growing number of states and cities, among them Colorado, California, Washington and New York, require them in postings. Check yours.' },
      {
        lab: {
          title: 'Mark up a messy job ad',
          at: 0,
          intro: 'Come to the demonstration table. Here is the receptionist ad the office has used for ten years. Bring a pen and mark what has to change.',
          steps: [
            {
              do: 'Read the requirements',
              ask: '“Bachelor’s degree required” for a receptionist. Keep it, cut it or change it?',
              replies: ['Keep it as it is', 'Cut it, or make it a nice-to-have', 'Raise it to a master’s degree'],
              right: 1,
              why: 'Nothing in the duties needs a degree. A high school diploma or equivalent and the real skills, like phones and scheduling, describe the job honestly.',
            },
            {
              do: 'Check the lifting line',
              ask: '“Must lift 50 pounds.” The job is at a desk, but paper deliveries of about 20 pounds arrive weekly. What should the ad say?',
              replies: ['Keep 50 pounds to be safe', 'Say: occasionally lift boxes of up to 20 pounds', 'Say nothing at all about it'],
              right: 1,
              why: 'State the real weight and how often. An inflated physical demand can screen out people, including people with disabilities, for no job reason.',
            },
            {
              do: 'Read the opening line',
              see: '“Join our young, energetic team!” You change it to “Join a friendly, busy front office.” Same welcome, no hint about who should apply.',
            },
            {
              do: 'Count the duties',
              see: 'Twelve duties are listed. Five fill most of the day. You keep those five and fold the rest into one line: “other front-office tasks as needed.”',
            },
          ],
          record: 'Write the three questions you will ask before keeping any requirement in a job ad.',
          after: 'That ad is now half the length and twice as useful. Short and true beats long and impressive.',
        },
      },
      {
        code: {
          title: 'Rewrite a padded job ad',
          kind: 'write',
          prompt: 'Rewrite this receptionist ad so it is fair and clear: 4 to 8 sentences, with real duties, real requirements, a pay range and a line on accommodations.',
          starter: 'Rockstar receptionist wanted for our young, energetic team! Master’s degree and 10 years of experience required. Must lift 50 pounds.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Gives a pay range in dollars', uses: '\\$\\d' },
            { name: 'Names real duties', uses: '\\b(schedul|greet|phone|calls|appointments)', flags: 'i' },
            { name: 'Offers accommodations', uses: 'accommodat', flags: 'i' },
            { name: 'No coded or padded words', lacks: '\\b(rockstar|ninja|young|energetic|digital native|master)', flags: 'i' },
            { name: 'No inflated lifting line', lacks: '50 pounds', flags: 'i' },
          ],
          hints: [
            'Start with the title, the schedule and where the job is. Then the pay range and benefits.',
            'Then three or four real duties, then what someone truly needs, and what is only nice to have.',
            'End with how to apply, and say that anyone who needs an accommodation to apply can ask.',
          ],
          solution: 'Front Desk Receptionist, full time, Monday to Friday, at our downtown dental office. Pay is $18 to $21 an hour, with health insurance and paid time off. You will greet patients, answer calls, schedule appointments and keep the waiting room running smoothly. You need a high school diploma or equivalent, a friendly manner and comfort with a computer calendar. Front-desk experience is a plus but not required. Apply with a short note and your résumé, and tell us if you need an accommodation to apply.',
          review: 'A good ad tells a stranger what the job is, what it pays and whether to apply, with no padding and no words that hint at who is wanted.',
          after: 'Good. Anyone capable could read that and know whether to apply. That is the whole job of an ad.',
        },
      },
      { say: 'Check your own ad by reading it as a stranger would. Could a capable person tell what the job is, what it pays and whether they should apply?' },
      {
        note: {
          prompt: 'In your own words: what makes a duty essential, and why does it matter to mark duties honestly?',
          example: 'Essential means the job exists to do it… Marking honestly matters because…',
        },
      },
      { pause: PAUSE },
      { say: 'A clean job description is used for years: in ads, interviews, reviews and pay decisions. The hour you spend on it pays back many times.' },
    ],
    recap: [
      'Sort duties into essential, the reason the job exists, and marginal, extras someone else could do.',
      'Cut padded degrees, made-up years and inflated physical demands, and words that hint at who is wanted.',
      'A good ad gives the title, real duties, real requirements, pay, schedule, how to apply and an accommodations line.',
    ],
    words: [
      { term: 'essential function', means: 'a duty that is the reason the job exists' },
      { term: 'marginal function', means: 'an occasional duty that someone else could easily do' },
      { term: 'padding', means: 'requirements added to an ad that the work does not need' },
      { term: 'coded language', means: 'words in an ad that hint at the age, sex or kind of person wanted' },
      { term: 'pay transparency', means: 'stating the pay range in a posting, required in some states and cities' },
    ],
    homework: {
      deed: 'Rewrite one real job ad so it is clear, fair and complete',
      how: '1. Find a real job posting online for an entry-level role. 2. Print or copy it, and mark every padded requirement, coded word and missing fact (pay, schedule, how to apply). 3. Rewrite it on one page using the good-ad checklist. 4. Keep both versions side by side to show.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hr301-7',
    title: 'Practice: fair interviews and fair selection',
    minutes: 14,
    goals: [
      'Score a candidate on a weighted scorecard and calibrate a panel',
      'Turn interview questions to avoid into lawful, job-related ones',
      'Check a hiring step for adverse impact with the four-fifths rule',
    ],
    steps: [
      {
        say: 'In lesson 3 you wrote behavioral questions and a rubric. Today, the messy part: three interviewers, one candidate, and three different scores.',
        board: {
          title: 'HR 301 · Practice: Fair Selection',
          lines: [
            'A scorecard with weights',
            'A panel that scores the same way',
            'Questions to avoid, and what to ask instead',
            'References, background checks, the four-fifths rule',
          ],
        },
      },
      { say: 'Each skill gets a 1-to-5 score against the rubric’s anchors. Then each score is multiplied by its weight, and the results are added.' },
      { say: 'Not every part of a job matters equally. A weighted scorecard gives each skill a share of 100 percent, set before the first interview.' },
      {
        solve: {
          title: 'A weighted score',
          prompt: 'A scorecard weights customer skill 40%, scheduling 35% and teamwork 25%. A candidate scores 4, 3 and 5 out of 5 on them. What is her weighted score out of 5?',
          answer: 3.9,
          tolerance: 0.01,
          accept: ['3.90'],
          hints: [
            'Multiply each score by its weight, then add.',
            '4 × 0.40 = 1.6, and 3 × 0.35 = 1.05.',
            '1.6 + 1.05 + 5 × 0.25 = 1.6 + 1.05 + 1.25 = 3.9.',
          ],
          solution: 'Customer skill 4 × 0.40 = 1.60. Scheduling 3 × 0.35 = 1.05. Teamwork 5 × 0.25 = 1.25. Total = 3.90 out of 5.',
          after: 'Right. The weights came from the job analysis, before anyone met her. That is what keeps them honest.',
        },
      },
      {
        say: 'Now calibration: getting a panel to score against the same standard. This is how good teams do it.',
        board: {
          title: 'Calibrating a panel',
          lines: [
            'Each interviewer scores alone, before talking',
            'Compare: where do scores differ by 2 or more?',
            'Each gives the evidence: what the candidate said',
            'Agree from evidence, not from rank or volume',
            'The manager decides; the notes go on file',
          ],
        },
      },
      { say: 'Why alone first? The first opinion spoken pulls the others toward it. That is anchoring, and it is strong, especially when the boss speaks first.' },
      { say: 'Two more mistakes: chatting about a candidate in the hallway before scoring, and changing the questions for someone you like. Same questions for all.' },
      {
        lab: {
          title: 'Calibrate a panel',
          at: 1,
          intro: 'Come to the interview table. Odette has laid out the three score sheets from this morning. They do not agree. Let us sort it out.',
          steps: [
            {
              do: 'Lay out the three score sheets',
              see: 'Question 2, on handling an angry customer: you gave a 4, Odette gave a 4, and the hiring manager gave a 2. Everything else is within a point.',
            },
            {
              do: 'Ask the manager for evidence',
              ask: 'The manager says, “He just didn’t seem like a people person.” What do you ask?',
              replies: ['“What did he say in his answer that showed that?”', '“Fine, we’ll average the three scores.”', '“Let’s go with your score, you’re the boss.”'],
              right: 0,
              why: 'A score must rest on what was said, measured against the rubric. A feeling about “seeming like” something is where bias slips in.',
            },
            {
              do: 'Read the notes together',
              see: 'The notes show he named the situation, calmed the customer, gave a refund within policy and called back the next day. The manager agrees it meets the rubric’s 4.',
            },
            {
              do: 'Check a reference',
              ask: 'His former supervisor will only confirm his dates and job title. What does that tell you?',
              replies: ['He was a poor worker', 'Nothing bad: many employers confirm only dates and title', 'You must reject him'],
              right: 1,
              why: 'Many employers allow only dates and title to be confirmed. It is a policy, not a warning sign. Ask the candidate for another reference who can speak to the work.',
            },
            {
              do: 'Plan the background check',
              ask: 'You want a screening company to run a criminal record check. What must happen first?',
              replies: ['Nothing: just run it', 'A written disclosure and his written permission, under the FCRA', 'A call to his family'],
              right: 1,
              why: 'The Fair Credit Reporting Act needs a stand-alone written notice and his signed OK. Acting on the report needs notices too, and many states and cities limit what you may ask.',
            },
          ],
          record: 'In your own words: why should every score on the sheet have a note beside it?',
          after: 'Good. Evidence settled it, not rank. That is calibration, and it is most of what makes a panel fair.',
        },
      },
      {
        say: 'Some questions predict nothing about the job and invite a claim. The law is HR 302’s ground. The practical rule is on the board.',
        board: {
          title: 'Ask this, not that',
          lines: [
            'Age? → “Are you 18 or older?” (only if the job needs it)',
            'Children? → “Can you work the posted schedule?”',
            'Origin? → “Are you authorized to work in the U.S.?”',
            'Disability? → “Can you do the essential duties?”',
            'Pay history? Banned in many states: ask expectations',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks a candidate, “Are you planning to start a family soon?” What should HR do?',
          replies: ['Nothing: it is small talk', 'Note her answer for the file', 'Stop that line, coach the interviewer, and score only the job questions', 'Ask every candidate the same thing'],
          right: 2,
          why: 'Family plans have nothing to do with the job and can be evidence of sex or pregnancy bias. HR coaches the interviewer and makes sure the answer plays no part.',
        },
      },
      {
        say: 'Last, a check on the whole process, not one person. The federal Uniform Guidelines give a simple first test.',
        board: {
          title: 'The four-fifths rule',
          lines: [
            'Selection rate = hired ÷ applied, for each group',
            'Divide each group’s rate by the highest group’s rate',
            'Under 0.80, four-fifths? A sign of adverse impact',
            'A flag to look into, not proof of discrimination',
          ],
        },
      },
      { say: 'Example: 50 men took a test and 20 passed, 40 percent. Forty women took it and 10 passed, 25 percent. 25 ÷ 40 is 0.625, under 0.80. Look closer.' },
      {
        solve: {
          title: 'Check for adverse impact',
          prompt: 'For a sales job, 60 applicants were 40 or older and 12 were hired. Of 80 applicants under 40, 24 were hired. Divide the lower selection rate by the higher one. What is the impact ratio, to two decimal places?',
          answer: 0.67,
          tolerance: 0.01,
          accept: ['0.667', '2/3'],
          hints: [
            'Selection rate = hired ÷ applied, for each group.',
            'Over 40: 12 ÷ 60 = 0.20. Under 40: 24 ÷ 80 = 0.30.',
            '0.20 ÷ 0.30 = 0.67.',
          ],
          solution: 'Over 40: 12 ÷ 60 = 20%. Under 40: 24 ÷ 80 = 30%. Impact ratio = 0.20 ÷ 0.30 = 0.67, under 0.80, so it is a flag for adverse impact on older applicants.',
          after: 'Right, and below 0.80. Next you would ask which step screened them out, and whether it truly predicts the job.',
        },
      },
      {
        check: {
          ask: 'Group A’s selection rate is 50% and Group B’s is 35%. What does the four-fifths rule say?',
          replies: ['No concern: 35% is more than a quarter', 'A flag: 35 ÷ 50 = 0.70, under 0.80', 'Proof of illegal discrimination', 'It only applies to tests'],
          right: 1,
          why: '0.35 ÷ 0.50 = 0.70, below 0.80, so it is a sign of adverse impact. It calls for a closer look at the step, not a verdict.',
        },
      },
      { say: 'When a step fails the test, ask whether it truly predicts the job, and whether a fairer step would work as well. Bring in employment counsel.' },
      { say: 'And keep the records: applications, notes and scores. Federal rules expect most employers to keep hiring records for at least a year.' },
      { say: 'Check your own panel before an offer: every score has a note, every big gap was talked through, and the decision names the evidence.' },
      {
        explain: {
          ask: 'Why should each interviewer score alone before the panel talks?',
          look: ['anchoring', 'evidence', 'alone', 'bias', 'fair'],
          model: 'If people talk first, the first opinion spoken, often the boss’s, pulls everyone toward it. Scoring alone keeps each judgment on the evidence, and the panel can then compare honest scores.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A weighted scorecard, set from the job analysis before any interview, keeps scores tied to what the job needs.',
      'Calibrate: score alone, compare the gaps, settle them with evidence. Ask every candidate only job-related questions.',
      'The four-fifths rule: a group’s selection rate under 80% of the highest group’s is a flag to investigate.',
    ],
    words: [
      { term: 'weighted scorecard', means: 'a scoring sheet where each skill counts for a set share of the total' },
      { term: 'calibration', means: 'interviewers comparing scores and settling differences with evidence' },
      { term: 'anchoring', means: 'being pulled toward the first number or opinion heard' },
      { term: 'FCRA', means: 'the Fair Credit Reporting Act, which governs background checks by outside companies' },
      { term: 'adverse impact', means: 'a neutral-looking step that screens out one group much more than another' },
      { term: 'four-fifths rule', means: 'a group’s selection rate under 80% of the top group’s signals adverse impact' },
    ],
    homework: {
      deed: 'Build a weighted scorecard for a job you know',
      how: '1. Pick a job you know well. 2. List four skills it needs and give each a weight that adds up to 100%. 3. For each skill, write one interview question and what a 1, 3 and 5 answer sounds like. 4. Score yourself honestly as if you had applied, and compute your weighted score.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hr301-8',
    title: 'Practice: goals, coaching and improvement plans',
    minutes: 14,
    goals: [
      'Turn vague expectations into SMART goals',
      'Document a performance problem with dates, facts and impact',
      'Build a fair performance improvement plan a willing person could pass',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you the performance loop and feedback that names behavior. Today the hard case: someone is falling short, and it must be handled well.',
        board: {
          title: 'HR 301 · Practice: Performance',
          lines: [
            'Vague goals → SMART goals',
            'Notes written as it happens',
            'Coaching before discipline',
            'A fair improvement plan',
          ],
        },
      },
      {
        say: 'It starts with a clear goal. If the person never knew the target, the problem is the goal, not the person.',
        board: {
          title: 'SMART goals',
          lines: [
            'Specific: what exactly',
            'Measurable: how you will know',
            'Achievable: possible with the time and tools',
            'Relevant: tied to the team’s goals',
            'Time-bound: by when',
          ],
        },
      },
      { say: 'Vague: “Be better with customers.” SMART: “Raise your average survey score from 3.8 to 4.3 by June 30, using the new greeting script.”' },
      {
        check: {
          ask: 'Which goal is SMART?',
          replies: ['Be more proactive', 'Improve your sales this year', 'Work on teamwork', 'Close 20 new accounts by September 30 using the referral list'],
          right: 3,
          why: 'It says what, how many, by when and how. The others cannot be measured, so no one could say whether they were met.',
        },
      },
      {
        say: 'Documentation, done right, protects everyone, including the employee. Write it the day it happens.',
        board: {
          title: 'Notes that hold up',
          lines: [
            'Date and time, written the same day',
            'What happened, as a camera would see it',
            'The impact on work, customers or the team',
            'What was said and agreed',
            'No guesses about motives or health',
          ],
        },
      },
      { say: 'Mistakes: saving everything for the annual review, writing “bad attitude,” and guessing causes, like “she must be depressed.” Facts only.' },
      {
        check: {
          ask: 'A manager’s note says, “Sam has a bad attitude.” What should it say instead?',
          replies: ['“Sam is lazy.”', '“Sam seems unhappy at home.”', '“On May 3, Sam rolled his eyes and walked out of the team meeting mid-review.”', 'Nothing: leave it out of the file'],
          right: 2,
          why: 'A note should say what a camera would see, with a date. “Bad attitude” is a label nobody can check, and guesses about home life do not belong in a file.',
        },
      },
      { say: 'Give a copy of the notes to the person when a step is formal. Surprises at review time mean the notes were kept but the talks were not had.' },
      { say: 'Coaching comes first. Ask what is getting in the way. Often it is training, tools, a schedule or something at home, and help fixes it fast.' },
      {
        lab: {
          title: 'A coaching talk',
          at: 1,
          intro: 'Come to the interview table. Odette will play Dana, a support agent who closes 18 tickets a day. The standard is 25. You lead the talk.',
          steps: [
            {
              do: 'Open the talk',
              ask: 'Which opening is best?',
              replies: ['“Your numbers are terrible.”', '“You’re at 18 tickets a day and the standard is 25. What’s getting in the way?”', '“HR says you’re on thin ice.”'],
              right: 1,
              why: 'It states the facts and the standard calmly, and asks an open question. People explain more when they are not on the defensive.',
            },
            {
              do: 'Listen to Dana',
              see: 'Dana says billing tickets take her three times as long. She joined after the billing training and never had it. The others all did.',
            },
            {
              do: 'Decide the next step',
              ask: 'What should come next?',
              replies: ['Start a formal improvement plan today', 'Book the billing training, set a clear goal and check in weekly', 'Ignore it: she has a reason'],
              right: 1,
              why: 'The cause is a missing tool, not effort. Fix the cause and set a clear target. A formal plan comes only if coaching and support do not work.',
            },
            {
              do: 'Write it down',
              see: 'You note the date, the numbers, Dana’s reason, the training booked and the weekly check-in. Dana reads it and signs that she has seen it.',
            },
          ],
          record: 'Write the open question you would use to start a hard performance talk.',
          after: 'Good. You found the cause in five minutes. Many performance problems end right there.',
        },
      },
      {
        say: 'If coaching does not work, there is a formal step. A performance improvement plan, a PIP, has five parts.',
        board: {
          title: 'A performance improvement plan',
          lines: [
            'The gap: the standard and the result, with examples',
            'Two or three SMART goals',
            'Support: training, check-ins, resources',
            'A timeline, often 30 to 90 days',
            'What happens if the goals are met, and if not',
          ],
        },
      },
      { say: 'Before a plan, HR checks: was the standard clear, was coaching tried, and are others below standard treated the same way?' },
      { say: 'A plan written to fail, with goals no one could hit, is not fair and does not hold up. Write it so a willing person really could succeed.' },
      { say: 'A plan ends one of three ways: met and closed, nearly met and extended once, or not met and the next step, which HR 302’s questions then check.' },
      {
        code: {
          title: 'Write SMART goals for a plan',
          kind: 'write',
          prompt: 'Dana closes 18 tickets a day. The standard is 25, with a quality score of 90% or more. Write two SMART goals for her 60-day plan, and the support she gets: 2 to 5 sentences.',
          starter: 'Dana needs to work harder and care more.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Names the target of 25', uses: '\\b25\\b' },
            { name: 'Names the quality bar', uses: '\\b90(%| percent)', flags: 'i' },
            { name: 'Has a deadline', uses: '\\b\\d+ (days|weeks)\\b', flags: 'i' },
            { name: 'Names the support', uses: '\\b(meet|check-in|check in|training|coach)', flags: 'i' },
            { name: 'No labels', lacks: '\\b(harder|lazy|attitude|care more)\\b', flags: 'i' },
          ],
          hints: [
            'Goal one is speed: from 18 to 25, by when, measured how?',
            'Goal two is quality: keep the score at 90% or more over the same 60 days.',
            'Add who meets her, how often and for how long.',
          ],
          solution: 'Within 60 days, Dana will raise her average to 25 closed tickets a day, measured weekly in the ticket system. Over the same 60 days, she will keep her quality score at 90% or higher on the review sample. She will finish the billing training in the first week, and her team lead will meet her every Monday for 15 minutes to review her numbers.',
          review: 'Each goal should be specific and measurable, with a deadline, and the plan should name real support. No labels about effort or character.',
          after: 'That is a plan a willing person could pass, and anyone could tell on day 60 whether she did.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a fair performance improvement plan in your own words.',
          example: 'The gap, with examples… the goals… the support…',
        },
      },
      { pause: PAUSE },
      { say: 'Check your own plan: could Dana read it and know exactly what to do, by when, and what help she gets? If not, rewrite it before anyone signs.' },
    ],
    recap: [
      'SMART goals are specific, measurable, achievable, relevant and time-bound. A vague goal cannot be missed or met.',
      'Write notes the same day: date, what a camera would see, the impact, what was agreed. No labels or guesses.',
      'Coach first and fix causes. A PIP names the gap, SMART goals, support, a timeline and what happens next.',
    ],
    words: [
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'coaching', means: 'helping a person improve by asking, listening and removing obstacles' },
      { term: 'documentation', means: 'dated, factual notes about work events, written when they happen' },
      { term: 'performance improvement plan', means: 'a formal plan with goals, support and a timeline to close a gap' },
      { term: 'PIP', means: 'short for performance improvement plan' },
    ],
    homework: {
      deed: 'Turn three vague goals of your own into SMART goals',
      how: '1. Write three vague goals from your own work, study or life, like “get fitter” or “save more.” 2. Rewrite each as a SMART goal: what, how much, by when, and how you will measure it. 3. For each, write one obstacle and the support that would remove it. 4. Put a check-in date for each in your calendar.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hr301-9',
    title: 'On the job: the hiring request',
    minutes: 14,
    goals: [
      'Run an intake meeting with a hiring manager before anything is posted',
      'Take a job from requisition to a dated hiring plan',
      'Write the kickoff email that confirms the plan',
    ],
    steps: [
      {
        say: 'Unit three is the job as people are paid to do it. Each lesson is one case. Today: Harbor Family Clinic, 30 staff, and a manager who needs help fast.',
        board: {
          title: 'HR 301 · On the Job: The Hiring Request',
          lines: [
            'A real request from a busy manager',
            'The intake meeting',
            'The requisition and the tools',
            'A dated plan, and an email to send',
          ],
        },
      },
      { say: 'Dr. Reyes emails: “Jen quit. I need another medical assistant ASAP, same as her. Can you post it today?” That email is where real HR work starts.' },
      { say: 'Do not post today. Spend thirty minutes in an intake meeting first. A rushed ad for the wrong job wastes weeks, and weeks cost more than a meeting.' },
      {
        say: 'Here is what to cover. Bring the old job description and mark it up as you talk.',
        board: {
          title: 'The intake meeting',
          lines: [
            'Is it the same job, or has it changed?',
            'Must-haves and nice-to-haves, each with a reason',
            'Pay range and schedule',
            'Who interviews, and when they are free',
            'The start date, and who makes the final call',
          ],
        },
      },
      { say: 'Ask why Jen left. If the 8 PM closing shifts drove her off, the next person may leave too. Fix the job before you fill it.' },
      {
        check: {
          ask: 'Dr. Reyes says the new hire “must have five years of experience.” What is the best response?',
          replies: ['Write five years into the ad', 'Ask what those years would let someone do on day one, and write that as the requirement', 'Tell her experience does not matter', 'Ask for ten years to be safe'],
          right: 1,
          why: 'The real need may be “can room patients and take vital signs on their own.” That is the requirement. A certified assistant with one year may do it well.',
        },
      },
      {
        say: 'Next, the requisition. In most firms no job is posted until one is approved.',
        board: {
          title: 'The requisition',
          lines: [
            'A request to hire, approved before posting',
            'Title, team, pay range, new job or replacement',
            'Approved by the budget owner, often finance',
            'Kept in an HRIS or ATS: Workday, BambooHR, Greenhouse',
            'Its approval date starts the time-to-fill clock',
          ],
        },
      },
      { say: 'An ATS, an applicant tracking system, collects applications, moves candidates through stages and keeps the record. Keep notes there, not in email.' },
      { say: 'Sourcing: post on Indeed, LinkedIn or a state job bank, but also ask staff for referrals and call the local college’s medical assistant program.' },
      {
        say: 'Then a plan with dates. Work backward from the start date the manager wants.',
        board: {
          title: 'Work backward from the start date',
          lines: [
            'Posting open: 10 days',
            'Screening: 5 days',
            'Interviews and scoring: 7 days',
            'Offer and acceptance: 3 days',
            'Notice at the old job: usually 2 weeks',
          ],
        },
      },
      {
        solve: {
          title: 'Is the start date realistic?',
          prompt: 'Dr. Reyes wants the new assistant to start 45 days from today. The plan: posting 10 days, screening 5, interviews 7, offer and acceptance 3, then 14 days of notice at the old job. How many days of slack are left?',
          answer: 6,
          unit: 'days',
          accept: ['6 days', 'six'],
          hints: [
            'Add up every step of the plan.',
            '10 + 5 + 7 + 3 + 14 = 39 days.',
            '45 − 39 = 6 days of slack.',
          ],
          solution: 'Plan = 10 + 5 + 7 + 3 + 14 = 39 days. Slack = 45 − 39 = 6 days. One week of slack is thin: one busy interviewer could use it up.',
          after: 'Right. Six days is thin. Tell her now, and book the interview days today so the panel’s calendars are not the delay.',
        },
      },
      { say: 'Ethics on the job: candidates’ information is private. Share résumés only with the panel, and never talk about candidates in the break room.' },
      {
        check: {
          ask: 'A panel member wants to forward all the résumés to a friend at another company “for advice.” What do you say?',
          replies: ['No: candidate information goes only to people in this hiring process', 'Yes, if the friend is in HR', 'Yes, but only the best ones', 'Yes, if names are left on'],
          right: 0,
          why: 'Candidates shared their details to apply for this job. Passing them on breaks their trust and, in some places, privacy law. Keep them in the ATS, with the panel only.',
        },
      },
      { say: 'Before the first interview, send the panel the scorecard and the questions, and book a 15-minute calibration slot right after the last interview.' },
      { say: 'Then close the loop in writing: what you heard, what you will do and by when. Managers trust HR that writes things down and then does them.' },
      {
        code: {
          title: 'The kickoff email',
          kind: 'write',
          prompt: 'Write Dr. Reyes an email after your intake meeting. Confirm the job, the pay range, the panel and the timeline, and ask for anything you need: 5 to 9 sentences.',
          starter: 'Hi, posting it today. Thanks!',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Addressed to Dr. Reyes', uses: 'Dr\\.? Reyes' },
            { name: 'Confirms the pay range', uses: '\\$\\d' },
            { name: 'Names the panel or interviews', uses: '\\b(panel|interview)', flags: 'i' },
            { name: 'Gives the start date or timeline', uses: '\\bstart', flags: 'i' },
            { name: 'Asks for something by a day', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday)\\b' },
          ],
          hints: [
            'Open by thanking her and saying what the email confirms.',
            'Then one sentence each: what changed in the job, the pay range, the panel and interview days, and the posting date.',
            'End with the likely start and one thing you need from her by a named day.',
          ],
          solution: 'Hi Dr. Reyes,\n\nThank you for meeting with me about the medical assistant role. To confirm, the job is the same as Jen’s, but the last shift will now end at 6 PM instead of 8 PM. The pay range is $19 to $23 an hour, approved by finance today. You, Nurse Patel and I will be the interview panel, and interviews will be on Tuesday and Thursday of the third week. I will post the job on Monday and ask our staff for referrals. If all goes to plan, the new hire can start in about 40 days. Please send me any changes to the job description by Friday.\n\nThanks,\nSam',
          review: 'A kickoff email confirms what was agreed, with numbers and dates, and asks for one clear thing. It should be short enough to read on a phone.',
          after: 'Good. If anything goes wrong in week three, that email is the shared plan everyone agreed to.',
        },
      },
      {
        explain: {
          ask: 'Why spend thirty minutes on an intake meeting before posting a job a manager needs filled fast?',
          look: ['changed', 'requirements', 'why', 'left', 'weeks'],
          model: 'The meeting checks whether the job changed, what is truly required, the pay, the panel and why the last person left. Posting the wrong job fast wastes weeks and may hire someone who also leaves.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Before posting, hold an intake meeting: what changed, real must-haves, pay, panel, start date, and why the last person left.',
      'A requisition is approved before any posting. The ATS keeps candidates and notes; résumés stay with the panel.',
      'Work backward from the start date, and confirm the plan in a short email with numbers and dates.',
    ],
    words: [
      { term: 'intake meeting', means: 'HR’s first meeting with a hiring manager to define the job and the plan' },
      { term: 'requisition', means: 'an approved request to hire, with title, pay range and reason' },
      { term: 'ATS', means: 'applicant tracking system: software that collects and tracks candidates' },
      { term: 'HRIS', means: 'human resources information system: the employee records software' },
      { term: 'sourcing', means: 'finding candidates: posting, referrals, schools and outreach' },
      { term: 'slack', means: 'spare days in a plan before the deadline is at risk' },
    ],
    homework: {
      deed: 'Hold a 20-minute intake talk about a real job and email the plan',
      how: '1. Ask someone who has hired people (a manager, a club leader, a family business owner) for 20 minutes. 2. Pick a job they filled or will fill, and ask the five intake questions from the board. 3. Draft a dated hiring plan, working back from a start date. 4. Email them a 5- to 9-sentence summary, and keep the sent email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hr301-10',
    title: 'On the job: a new hire’s first week',
    minutes: 14,
    goals: [
      'Complete U.S. new-hire paperwork on time: I-9, W-4 and the state report',
      'Lay out a first week with access, a buddy and real work',
      'Keep new-hire records private and stored correctly',
    ],
    steps: [
      {
        say: 'Same clinic, two weeks on. Leo accepted the medical assistant job. Today you get him from “yes” to a good first week, by the rules.',
        board: {
          title: 'HR 301 · On the Job: The First Week',
          lines: [
            'The gap between “yes” and day one',
            'The paperwork, and its deadlines',
            'Access, tools and a buddy',
            'Private records, kept right',
          ],
        },
      },
      { say: 'The gap between the offer and day one matters. People who hear nothing in that gap get cold feet, and some take another offer.' },
      { say: 'Send a welcome email within a day: start time, parking, who meets him, what to wear, and the I-9 lists of documents he may choose from.' },
      {
        say: 'Here is the paperwork in the U.S. Each piece has its own deadline, and the I-9 is the one people miss.',
        board: {
          title: 'New-hire paperwork (U.S.)',
          lines: [
            'Form I-9: Section 1 by day one, Section 2 in 3 business days',
            'E-Verify, if your employer uses it: the same window',
            'Form W-4 for federal tax, plus a state form if needed',
            'New-hire report to the state: within 20 days at most',
            'Benefits enrollment: often a 30-day window',
          ],
        },
      },
      { say: 'For the I-9, the new hire chooses which documents to show from the official lists. Asking for a particular one, like a green card, is not allowed.' },
      {
        check: {
          ask: 'Leo brings a U.S. passport for his I-9. The office manager wants to see his Social Security card too. What is right?',
          replies: ['Ask for both, to be safe', 'Accept the passport: it proves both identity and work authorization', 'Ask for a birth certificate as well', 'Ask for his driver’s license instead'],
          right: 1,
          why: 'A U.S. passport is a List A document: it covers identity and work authorization alone. Asking for more or for specific documents can be unlawful document abuse.',
        },
      },
      {
        solve: {
          title: 'When is Section 2 due?',
          prompt: 'Leo starts work on a Wednesday. Section 2 of the Form I-9 must be completed within three business days of his first day. Counting Monday to Friday as business days, on which weekday is it due at the latest?',
          answer: 'Monday',
          accept: ['Mon'],
          hints: [
            'Day one is Wednesday. Count the three business days after it.',
            'Thursday is one, Friday is two. The weekend does not count.',
            'The third business day is Monday.',
          ],
          solution: 'His first day is Wednesday. Three business days after it: Thursday (1), Friday (2), skip the weekend, Monday (3). Section 2 is due by Monday.',
          after: 'Right. Better still, do it on Wednesday morning. A deadline is the latest, not the plan.',
        },
      },
      { say: 'The new-hire report lets states find parents who owe child support. Federal law sets 20 days at most; some states want it sooner. Check yours.' },
      { say: 'In a clinic there is more. Under HIPAA, staff who may see patient records get privacy training. Many clinics hold the records login until it is done.' },
      {
        say: 'Then the practical side. Nothing says “we forgot you” like a laptop that is not ready.',
        board: {
          title: 'Access and tools',
          lines: [
            'Badge, keys, email, scheduling and records logins',
            'Scrubs, a locker, a workstation',
            'A buddy for the first month',
            'A first-week calendar with real work in it',
            'A 30-day check-in already booked',
          ],
        },
      },
      {
        lab: {
          title: 'Lay out Leo’s first week',
          at: 0,
          intro: 'Come to the demonstration table. Leo’s file and a blank week planner are here. Help me build a first week he will tell his friends about.',
          steps: [
            {
              do: 'Sort the before-day-one pile',
              ask: 'Which task belongs before day one?',
              replies: ['Order his badge and set up his logins', 'Hold his 90-day review', 'Run his exit interview'],
              right: 0,
              why: 'Access takes days to set up. Started early, it is waiting for him. Left to Monday, he spends his first days unable to work.',
            },
            {
              do: 'Plan Monday morning',
              see: 'Paperwork takes 45 minutes, not the whole day. Then a tour, lunch with his buddy Maria, and an hour shadowing her as she rooms patients.',
            },
            {
              do: 'Check on Wednesday',
              ask: 'He started Monday. It is Wednesday, and his I-9 Section 2 is not signed. What now?',
              replies: ['Wait until next month', 'Complete it today: it is due by Thursday', 'Skip it for a good worker'],
              right: 1,
              why: 'From a Monday start, three business days is Thursday. There is still time, but do it now, and fix the step in your checklist that let it slip.',
            },
            {
              do: 'Book the check-ins',
              see: 'You book 15 minutes with his manager on day 5, day 30 and day 60, and send Leo a short three-question survey on day 30.',
            },
          ],
          record: 'Which first-week task do you think gets forgotten most, and how would you make sure it never is?',
          after: 'Good. His first week has a welcome, real work and a person to ask. That is most of what keeps new hires.',
        },
      },
      {
        say: 'Mistakes that sink first weeks are easy to name and easy to prevent with a checklist.',
        board: {
          title: 'First-week mistakes',
          lines: [
            'Computer or logins not ready',
            'No one expecting him at the door',
            'A whole day reading policies alone',
            'No real work until week three',
          ],
        },
      },
      { say: 'Records: keep I-9s apart from personnel files, for 3 years after hire or 1 year after he leaves, whichever is later.' },
      { say: 'Medical papers, like the vaccine records a clinic requires, go in a separate, locked medical file too. Managers see only what they need.' },
      {
        check: {
          ask: 'Under federal law, how soon must a new hire be reported to the state’s new-hire directory?',
          replies: ['Within 20 days of hire, or sooner if the state says so', 'Within 90 days', 'Within one year', 'There is no rule'],
          right: 0,
          why: 'Federal law sets 20 days as the outside limit, and many states set a shorter one. Payroll systems often send it for you, but HR checks that it went.',
        },
      },
      {
        note: {
          prompt: 'List what you would want ready on your own first day at a new job, and who should own each item.',
          example: 'My login: IT. Someone to have lunch with: my manager…',
        },
      },
      { pause: PAUSE },
      { say: 'Report back on day 5 in one line to the manager: paperwork done, access working, buddy met, and any issue to fix. Then put the check-ins in the ATS.' },
    ],
    recap: [
      'Welcome the new hire within a day of yes. I-9 Section 1 by day one, Section 2 within three business days, his choice of documents.',
      'Send the W-4, the state new-hire report (20 days at most) and benefits enrollment on time.',
      'Have access, a buddy and real work ready. Keep I-9s and medical papers apart from the personnel file.',
    ],
    words: [
      { term: 'Form W-4', means: 'the U.S. form a worker fills in to set federal tax withholding' },
      { term: 'E-Verify', means: 'a federal online system some employers use to confirm work authorization' },
      { term: 'new-hire report', means: 'a report to the state of each new hire, used to collect child support' },
      { term: 'List A document', means: 'an I-9 document, like a U.S. passport, that proves identity and work authorization' },
      { term: 'HIPAA', means: 'the U.S. law that protects patients’ health information' },
      { term: 'buddy', means: 'a coworker assigned to help a new hire through the first weeks' },
    ],
    homework: {
      deed: 'Write a first-week checklist and welcome email for a real job',
      how: '1. Pick a job you know: yours, a past one, or a family member’s. 2. Write a checklist in three columns: before day one, day one, first week, with an owner for each item. 3. Read the Form I-9 page on USCIS’s website and add the two deadlines. 4. Write the welcome email you would send the new hire. Keep both.',
      link: 'https://www.uscis.gov/i-9',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hr301-11',
    title: 'On the job: a conflict, a warning, a file',
    minutes: 14,
    goals: [
      'Separate an attendance problem from a conduct problem and handle each',
      'Run a quick, fair fact-finding with open questions',
      'Write a written warning that is factual, fair and clear about next steps',
    ],
    steps: [
      {
        say: 'New case: Northgate Foods, a warehouse of 80 staff. Kim, a supervisor, calls: Tom was late six times this month, and yesterday yelled at a coworker.',
        board: {
          title: 'HR 301 · On the Job: A Hard Week',
          lines: [
            'A late worker and a shouting match',
            'Coaching, then progressive discipline',
            'A quick, fair fact-finding',
            'A written warning that holds up',
          ],
        },
      },
      { say: 'Two issues, two tracks. Lateness is attendance, handled by the policy. Yelling at a coworker is conduct, and it needs the facts first.' },
      {
        say: 'Most employers use steps, so the response grows with the problem and people get a fair chance to fix it.',
        board: {
          title: 'Progressive discipline',
          lines: [
            'A coaching conversation',
            'A verbal warning, written down',
            'A written warning',
            'A final written warning',
            'Termination: decided with HR, and often counsel',
          ],
        },
      },
      { say: 'Most U.S. jobs are at will: either side may end it for any lawful reason. Steps still matter. They give a fair chance and show consistent treatment.' },
      { say: 'First, the policy. What does the handbook say about lateness? How were others with six late arrivals handled? Consistency is your best protection.' },
      {
        check: {
          ask: 'Tom has never been spoken to about lateness. Others with the same record got a documented verbal warning. What step fits?',
          replies: ['Fire him: six is too many', 'A documented verbal warning, as others got', 'Nothing at all', 'A final written warning'],
          right: 1,
          why: 'Same record, same step. Skipping ahead for Tom alone would be inconsistent, and inconsistency is what turns a discipline decision into a claim.',
        },
      },
      {
        say: 'Now the shouting. A fact-finding does not need to be long. It needs to be prompt, fair and written down.',
        board: {
          title: 'A fair fact-finding',
          lines: [
            'Start within a day or two',
            'Hear the coworker, Tom and anyone who saw it',
            'Open questions; notes dated and signed',
            'Share only with people who need to know',
            'Decide on the evidence, and write down why',
          ],
        },
      },
      { say: 'For the lateness, Kim holds a short, private talk: the dates, the policy, the impact on the team, and the question “What is getting in the way?”' },
      { say: 'If the yelling involved slurs or anything about race, sex or another protected trait, it moves at once to the harassment process from HR 302.' },
      {
        lab: {
          title: 'Hear the witnesses',
          at: 1,
          intro: 'Come to the interview table. Odette has the notes from the dock. We will hear both sides, then decide what the evidence shows.',
          steps: [
            {
              do: 'Interview the coworker, Ana',
              see: 'Ana says Tom shouted, “Move your stuff or I’ll move it for you,” at the loading dock at 2 PM. She felt shaken. No one was touched. A driver heard it.',
            },
            {
              do: 'Ask Tom an open question',
              ask: 'Which is the best first question for Tom?',
              replies: ['“Why did you threaten Ana?”', '“Tell me what happened at the dock yesterday afternoon.”', '“You know you’re in trouble, right?”'],
              right: 1,
              why: 'An open question lets him tell it his way, and his own words are the best evidence. The others accuse him before you have heard him.',
            },
            {
              do: 'Hear Tom',
              see: 'Tom says Ana’s pallets blocked his lane for the third time, he was behind, and he lost his temper. He regrets it. He adds that his bus route changed last month.',
            },
            {
              do: 'Weigh the evidence',
              ask: 'Ana, the driver and Tom all agree on the words. What is your finding?',
              replies: ['Not substantiated', 'Substantiated: he shouted a threatening remark, with no contact', 'Fire him today'],
              right: 1,
              why: 'Everyone agrees on what was said, so it is substantiated. The response should fit it: a first incident, no contact, and he owns it. A written warning fits.',
            },
          ],
          record: 'In your own words: what did Tom tell you that could fix the lateness, and what would you try?',
          after: 'Good. You heard both sides before deciding, and you found a cause for the lateness. That is a fair process.',
        },
      },
      { say: 'Notice what Tom gave you: a bus route change. Could his shift start 20 minutes later? Fixing the cause beats punishing it forever.' },
      { say: 'Ethics: Tom’s side is heard before any decision, the file says what he said, and he may add his own comments to the warning.' },
      {
        code: {
          title: 'Write the written warning',
          kind: 'write',
          prompt: 'Write Tom’s written warning for the shouting, 5 to 9 sentences: the date, what happened, the rule, what must change, the support offered and what happens next.',
          starter: 'Tom, you have an anger problem and everyone is tired of it.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Addressed to Tom', uses: '\\bTom\\b' },
            { name: 'Gives the date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December) \\d' },
            { name: 'Names the rule', uses: '\\b(policy|handbook|code of conduct)\\b', flags: 'i' },
            { name: 'Says what happens next time', uses: '\\b(may result|will result|final warning)', flags: 'i' },
            { name: 'Offers support', uses: '\\b(training|assistance|EAP|support)\\b', flags: 'i' },
            { name: 'No labels', lacks: '\\b(anger problem|crazy|psycho|hothead|tired of)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what this is and the date. Then the words he said, in quotation marks, and where.',
            'Then the rule in the handbook, and what he must do instead next time.',
            'End with the support offered, what another incident may lead to, and a line for his signature and comments.',
          ],
          solution: 'Tom, this is a written warning about your conduct on March 12. At about 2 PM at the loading dock, you shouted at a coworker, “Move your stuff or I’ll move it for you.” Two people heard it, and you agreed in our meeting that it happened. Our handbook’s code of conduct says employees must not threaten or intimidate coworkers. From now on, if your lane is blocked, tell your supervisor instead of confronting the coworker. We will enroll you in a conflict skills training, and our employee assistance program is free and confidential. Another threatening remark may result in a final warning or termination. Please sign below to show you received this warning; you may add your own comments.',
          review: 'A good warning states the facts and the date, names the rule, says what must change and what support is offered, and says plainly what happens next. No labels.',
          after: 'That warning is fair to Tom and could be read aloud to anyone. It tells him exactly how to keep his job.',
        },
      },
      {
        check: {
          ask: 'Kim wants to put the warning in Tom’s file without showing it to him. What is the right way?',
          replies: ['File it quietly, to avoid a scene', 'Email it to the whole team', 'Meet Tom, go over it, and ask him to sign that he received it', 'Tell him about it only if he asks'],
          right: 2,
          why: 'A warning only works if he knows about it. His signature shows he received it, not that he agrees, and he may add his own comments.',
        },
      },
      { say: 'A mistake to avoid: a supervisor who disciplines while angry. Wait a day, check the facts and the policy, then act.' },
      {
        say: 'Last, tell the people who need to know. A short note to Kim and the operations manager is enough.',
        board: {
          title: 'The note to the manager',
          lines: [
            'The finding, in one sentence',
            'The action taken',
            'The cause found, and the fix tried',
            'The next check-in date',
          ],
        },
      },
      {
        explain: {
          ask: 'Why does HR check how others with the same record were treated before deciding Tom’s discipline?',
          look: ['consistent', 'same', 'fair', 'policy', 'claim'],
          model: 'Treating the same conduct the same way is fair, and it is the best protection against a claim that someone was singled out because of who they are. The policy and past cases show what the consistent step is.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Split the issues: attendance follows the policy; conduct needs a prompt, fair fact-finding first.',
      'Progressive discipline gives a fair chance; consistency with how others were treated is the best protection.',
      'A written warning states the date, the facts, the rule, what must change, the support and the next step.',
    ],
    words: [
      { term: 'progressive discipline', means: 'responses that grow in steps, from coaching to termination' },
      { term: 'at-will employment', means: 'a job either side may end for any lawful reason, the U.S. default' },
      { term: 'fact-finding', means: 'a short, fair gathering of accounts and evidence about an incident' },
      { term: 'substantiated', means: 'shown to have happened by the evidence gathered' },
      { term: 'written warning', means: 'a formal, signed record of a problem and what must change' },
      { term: 'employee assistance program', means: 'a free, confidential counseling and referral service offered by an employer' },
    ],
    homework: {
      deed: 'Find and summarize a real employee handbook’s conduct and attendance rules',
      how: '1. Find a real employee handbook: your own job’s, or a public one a city, school or university posts online. 2. Find its attendance and conduct sections. 3. On one page, write the steps of its discipline process and one thing you would make clearer. 4. Note where an employee can add comments or appeal.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hr301-12',
    title: 'On the job: exits, data and the monthly report',
    minutes: 14,
    goals: [
      'Run a complete, respectful exit with the right notices',
      'Use exit and stay interviews to find what to fix',
      'Report the month’s people numbers to a CEO with one recommendation',
    ],
    steps: [
      {
        say: 'Last case of the unit. Brightline Software, 120 people. Priya, a senior engineer, resigns with two weeks’ notice. Her manager is upset.',
        board: {
          title: 'HR 301 · On the Job: Exits and the Report',
          lines: [
            'A strong engineer resigns',
            'A respectful, complete exit',
            'What leavers, and stayers, tell you',
            'A short report to the CEO',
          ],
        },
      },
      { say: 'First, a thank-you and a handoff plan. Who takes her projects, and what does she write down? People talk, and some come back. Leave the door open.' },
      {
        say: 'Then the checklist. Some items are set by law, and some by your state, so check your state.',
        board: {
          title: 'The exit checklist',
          lines: [
            'Final pay: the deadline is set by each state',
            'Unused vacation: paid out by state law or by policy',
            'Benefits end date, and the COBRA notice (20+ staff)',
            'Equipment back; every login off on her last day',
            'An exit interview, ideally not by her manager',
          ],
        },
      },
      { say: 'COBRA lets her keep the group health plan by paying for it, usually for up to 18 months after a job ends. She gets at least 60 days to choose.' },
      {
        check: {
          ask: 'Who sets the deadline for Priya’s final paycheck?',
          replies: ['Federal law: always the next payday', 'Each state sets its own rule, and some say the last day', 'Priya chooses', 'There is no deadline anywhere'],
          right: 1,
          why: 'Federal law sets no deadline for final pay. States do, and they differ: some require it on the last day, others by the next payday. Check your state.',
        },
      },
      {
        say: 'Now the part most companies waste: what she can tell you. Ask open questions, then listen.',
        board: {
          title: 'Exit and stay interviews',
          lines: [
            '“What made you start looking?”',
            '“What would have kept you here?”',
            '“What should we never change?”',
            'Stay interviews: the same questions, asked now',
          ],
        },
      },
      { say: 'Stay interviews ask people who are staying the same questions. They tell you what to fix while there is still time to keep people.' },
      { say: 'Ethics: exit comments are shared as themes, never as quotes with names. If people fear being quoted, they stop telling you the truth.' },
      { say: 'A layoff is different. A separation agreement trades extra pay for a release of claims, and an employment lawyer reviews it.' },
      { say: 'For workers 40 and over, federal law gives 21 days to consider it, 45 in a group layoff, and 7 days to change their mind after signing.' },
      {
        say: 'Once a month, HR tells leadership how the people side is going. One page, in this order.',
        board: {
          title: 'The monthly people report',
          lines: [
            'Headcount: start, hires, leavers, end',
            'Turnover: voluntary and regrettable',
            'Open jobs and median time to fill',
            'What leavers said: the top reasons',
            'One recommendation, with its cost',
          ],
        },
      },
      { say: 'Put a price on turnover so leaders take it seriously. Estimates run from about half to twice a year’s pay per leaver, depending on the role.' },
      {
        solve: {
          title: 'What did turnover cost?',
          prompt: 'Brightline lost 12 engineers last year. Their average salary was $90,000. The company estimates each departure costs one third of a year’s salary to replace. What was the total cost, in dollars?',
          answer: 360000,
          unit: 'dollars',
          accept: ['$360,000'],
          hints: [
            'Find the cost of one departure first.',
            'One third of $90,000 is $30,000.',
            '12 × $30,000 = $360,000.',
          ],
          solution: 'One departure = $90,000 ÷ 3 = $30,000. Twelve departures = 12 × $30,000 = $360,000.',
          after: 'Right. Now a $40,000 fix that keeps even two engineers pays for itself. That is how a recommendation gets approved.',
        },
      },
      { say: 'Real tools: the HRIS, Workday or BambooHR, gives the headcount, and a spreadsheet does the rest. Charts help, but one clear sentence helps more.' },
      {
        code: {
          title: 'The monthly update to the CEO',
          kind: 'write',
          prompt: 'October: started with 118, hired 6, lost 4 (3 voluntary), ended at 120. Two leavers named a lack of career growth. Write the CEO a 5- to 9-sentence update with numbers and one recommendation.',
          starter: 'Things are mostly fine this month, people come and go.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Gives the end headcount', uses: '\\b120\\b' },
            { name: 'Gives the leavers', uses: '\\b(4|four)\\b', flags: 'i' },
            { name: 'Names the reason', uses: '\\b(growth|career|promotion)', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|propose|suggest)', flags: 'i' },
            { name: 'Uses numbers throughout', count: '\\d+', min: 5 },
          ],
          hints: [
            'Open with the month and the headcount math: start, hires, leavers, end.',
            'Then how many left by choice, and what the exit interviews said, as a theme.',
            'End with one recommendation, what it costs, and an offer to discuss it.',
          ],
          solution: 'Here is the people update for October. We started the month with 118 employees, hired 6 and lost 4, so we end at 120. Three of the four departures were voluntary, and two were senior engineers. In exit interviews, both engineers named a lack of career growth as their main reason. Our median time to fill was 34 days, and 5 jobs are open. I recommend we publish a simple engineering career ladder by the end of next quarter, at a cost of about 20 hours of leadership time. I am happy to walk through it at Monday’s meeting.',
          review: 'A CEO update is short, leads with the numbers, reports reasons as themes, and ends with one costed recommendation.',
          after: 'Good. The CEO can read it in thirty seconds and say yes or no to one thing. That is a report that gets acted on.',
        },
      },
      {
        check: {
          ask: 'Which exit interview question will tell you the most about what to fix?',
          replies: ['“Did you like your desk?”', '“Are you sure you want to go?”', '“Who is to blame?”', '“What would have made you stay?”'],
          right: 3,
          why: 'It points straight at something the company could change. The others are closed, defensive or invite gossip.',
        },
      },
      {
        note: {
          prompt: 'Write the three stay-interview questions you would ask a strong employee this month.',
          example: 'What keeps you here? What would tempt you away?…',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An exit is a checklist (final pay by state rule, COBRA, equipment, access) and a respectful goodbye.',
      'Exit and stay interviews ask what would keep people. Share themes, never quotes with names.',
      'Report monthly: headcount, turnover, open jobs, top reasons, and one costed recommendation.',
    ],
    words: [
      { term: 'COBRA', means: 'U.S. law letting people keep group health coverage for a time after a job ends, paying for it' },
      { term: 'exit interview', means: 'a talk with a leaver about why they are going and what would have kept them' },
      { term: 'stay interview', means: 'a talk with a current employee about what keeps them and what might not' },
      { term: 'separation agreement', means: 'extra pay offered in return for a release of legal claims' },
      { term: 'regrettable turnover', means: 'leavers the company wanted to keep' },
      { term: 'people report', means: 'HR’s regular summary of headcount, turnover and hiring for leaders' },
    ],
    homework: {
      deed: 'Hold one stay interview and write up what you learned',
      how: '1. Ask a friend, family member or coworker who has a job for 15 minutes. 2. Ask: what keeps you there, what would tempt you away, what would you change, and what should never change. 3. Write a half-page summary as themes, with no names. 4. Add one recommendation their employer could act on.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hr301-13',
    title: 'Project: plan an HR toolkit for one real role',
    minutes: 13,
    goals: [
      'Choose one real role and the five pieces of its HR toolkit',
      'Plan a job analysis from a real person and from O*NET',
      'Set a dated plan for the four project lessons',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will build an HR toolkit for one real role: the papers a small employer needs to hire well.',
        board: {
          title: 'HR 301 · Your Project: The Toolkit',
          lines: [
            'One real role, from a job you know',
            'Five pieces, from job analysis to review',
            'Plan it, build it, test it, show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why this project? Small employers rarely have HR. Someone who can hand an owner a clear job description, interview guide and onboarding plan helps.' },
      {
        say: 'Here are the five pieces. Each one uses a skill from this class, so you have already practiced every part.',
        board: {
          title: 'The five pieces',
          lines: [
            '1. Job analysis notes (lesson 2)',
            '2. Job description and a fair ad (lesson 6)',
            '3. Structured interview guide and scorecard (lesson 7)',
            '4. A 30-60-90 onboarding plan (lessons 4 and 10)',
            '5. A one-page review form with SMART goals (lesson 8)',
          ],
        },
      },
      { say: 'Choose the role. Your own job, a past one, a role at a club or volunteer group, or a family business. Pick one you can study in real life.' },
      { say: 'If it is a real business, ask the owner first. Never put real employees’ names, pay or private details in it. A made-up business is fine too.' },
      {
        check: {
          ask: 'Which role is the best choice for your project?',
          replies: ['A CEO job you have only read about', 'A role you can study in real life, with someone who does it or from your own job', 'Every job at a large company', 'A job you invent with no one to ask'],
          right: 1,
          why: 'The toolkit is only as good as the job analysis under it. A role you can watch or ask about gives you the real tasks, not guesses.',
        },
      },
      {
        say: 'Start with the job analysis. Use two sources, so one can check the other.',
        board: {
          title: 'Two sources for the job analysis',
          lines: [
            'A 20-minute talk with someone who does the job',
            'O*NET Online: tasks, skills and tools for the occupation',
            'Or your own notes, if it is your own job',
            'List tasks with how often and how important',
          ],
        },
      },
      { say: 'Ask your subject’s OK before the talk, and tell them how you will use it. Take notes on tasks and tools, not on their pay or their coworkers.' },
      { say: 'O*NET is a free U.S. Department of Labor database. Search the job title and you get its common tasks, skills, tools and typical pay.' },
      { say: 'In the talk, ask for a typical day, hour by hour. Then ask what happens on the worst day. The worst day shows the skills the job really needs.' },
      {
        lab: {
          title: 'Practice a job analysis interview',
          at: 1,
          intro: 'Come to the interview table. Odette has agreed to be your practice subject. Find out what a recruiting assistant really does.',
          steps: [
            {
              do: 'Ask about a typical day',
              see: 'Odette says she posts jobs, answers candidate emails and books interviews. She makes it sound simple.',
            },
            {
              do: 'Dig for the hidden tasks',
              ask: 'Which follow-up will find the tasks she forgot?',
              replies: ['“So that’s everything?”', '“Walk me through yesterday, from when you sat down.”', '“Do you like your job?”'],
              right: 1,
              why: 'A real day, step by step, turns up the routine tasks people stop noticing. Yesterday she also fixed three calendar clashes and chased late interview scores.',
            },
            {
              do: 'Check O*NET',
              see: 'O*NET’s list for Human Resources Assistants includes keeping records and explaining policies to applicants. Odette does both and had not mentioned either.',
            },
            {
              do: 'Rate the tasks',
              ask: 'Booking interviews: daily, and errors waste many people’s time. How do you mark it?',
              replies: ['Marginal', 'Essential', 'Leave it off'],
              right: 1,
              why: 'Done every day, central to the role and costly when done badly: that is an essential task, and it belongs high in the job description.',
            },
          ],
          record: 'Write the three questions you will ask in your own job analysis talk.',
          after: 'Good. Two sources, and each caught what the other missed. Your own job analysis will work the same way.',
        },
      },
      {
        say: 'Last, the plan. Put dates on it now, and pick the people you will need.',
        board: {
          title: 'Your project plan',
          lines: [
            'The role and the organization',
            'Your two sources, with the talk booked',
            'Each piece, with a date to finish it',
            'A friend for a mock interview in lesson 15',
            'One person who will read the finished toolkit',
          ],
        },
      },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'Your estimates: the job analysis talk 20 minutes, writing up its notes 25, the job description 45, the interview guide and scorecard 60, the onboarding plan 45 and the review form 30. How many hours is that in all?',
          answer: 3.75,
          unit: 'hours',
          accept: ['3 3/4', '225 minutes'],
          hints: [
            'Add the minutes first.',
            '20 + 25 + 45 + 60 + 45 + 30 = 225 minutes.',
            '225 ÷ 60 = 3.75 hours.',
          ],
          solution: '20 + 25 + 45 + 60 + 45 + 30 = 225 minutes. 225 ÷ 60 = 3.75 hours, or 3 hours 45 minutes.',
          after: 'Right: under four hours, in short sessions. Put them in your calendar now, one piece a session.',
        },
      },
      { say: 'Leave slack in the plan, as you did for Dr. Reyes. Something always runs late, usually the talk you need from someone else.' },
      { say: 'A common mistake is starting with the job ad. The ad is the last thing written. Everything in it should come from the job analysis.' },
      {
        check: {
          ask: 'Your toolkit is for a real local café. What must stay out of it?',
          replies: ['The café’s type of business', 'Real employees’ names, pay and private details', 'The job’s tasks', 'The shift times'],
          right: 1,
          why: 'Private details about real people do not belong in a student project. Describe the job, not the person who does it now.',
        },
      },
      {
        explain: {
          ask: 'Why start the toolkit with a job analysis instead of writing the job ad first?',
          look: ['tasks', 'real', 'requirements', 'interview', 'based'],
          model: 'Everything else depends on knowing the real tasks and skills. The ad, the interview questions, the onboarding plan and the review goals all come from the job analysis, so starting there keeps them true and consistent.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: an HR toolkit for one real role, in five pieces, from job analysis to review form.',
      'Base the job analysis on two sources: a talk with someone who does the job, and O*NET.',
      'Plan with dates, keep real people’s private details out, and write the ad last.',
    ],
    words: [
      { term: 'HR toolkit', means: 'the set of documents an employer needs to hire and manage one role well' },
      { term: 'O*NET', means: 'a free U.S. Department of Labor database of occupations, tasks and skills' },
      { term: 'job analysis interview', means: 'a talk with someone in a job to learn its real tasks and skills' },
      { term: 'project plan', means: 'the pieces of a project, with owners and dates' },
    ],
    homework: {
      deed: 'Choose your role and do a 20-minute job analysis',
      how: '1. Choose your role and, for a real business, ask the owner’s permission. 2. Hold a 20-minute talk with someone who does the job (or write up your own job): a typical day, the worst day, the tools. 3. Look the job up on O*NET Online and add any tasks you missed. 4. List the tasks, marking each essential or marginal, with how often it is done. 5. Write your dated project plan.',
      link: 'https://www.onetonline.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hr301-14',
    title: 'Project: write the job description and interview guide',
    minutes: 14,
    goals: [
      'Turn your job analysis into a job description and a fair ad',
      'Write a structured interview guide with a weighted scorecard',
      'Write rubric anchors so any interviewer scores the same way',
    ],
    steps: [
      {
        say: 'Today you build the middle of the toolkit. Bring your job analysis notes. Everything you write today comes from them.',
        board: {
          title: 'HR 301 · Your Project: Build It',
          lines: [
            'The job description, from your notes',
            'The ad, short and fair',
            'The interview guide: five questions',
            'Rubric anchors and weights',
          ],
        },
      },
      {
        say: 'The job description first. It is the master document; the ad is cut from it.',
        board: {
          title: 'The job description',
          lines: [
            'Title, team, who it reports to, full or part time',
            'A two-sentence summary of why the job exists',
            'Essential duties as actions, most important first',
            'Requirements and nice-to-haves, each from your notes',
            'Physical demands and schedule, stated honestly',
          ],
        },
      },
      { say: 'For each requirement, point to a task in your notes that needs it. If you cannot, it is padding. Cut it or make it a nice-to-have.' },
      { say: 'Then cut the ad from it: the title, five to seven duties, the real requirements, pay, schedule, how to apply, and an accommodations line.' },
      {
        check: {
          ask: 'Your notes show the job uses a point-of-sale system daily. Your draft requires “advanced Excel.” What do you do?',
          replies: ['Keep Excel: it sounds good', 'Replace it with comfort using a point-of-sale system, since that is what the notes show', 'Require both, to be safe', 'Remove every skill'],
          right: 1,
          why: 'Requirements come from the real tasks. Advanced Excel is padding for this job; the point-of-sale system is what the work uses every day.',
        },
      },
      {
        say: 'Now the interview guide. A good one is a script any interviewer could run.',
        board: {
          title: 'The interview guide',
          lines: [
            'A two-minute welcome and what to expect',
            'Five questions: four behavioral, one situational',
            'Each tied to a skill on the scorecard, with weights',
            'Anchors for a 1, 3 and 5 answer',
            'Ten minutes for the candidate’s questions',
          ],
        },
      },
      { say: 'Behavioral asks what someone did: “Tell me about a time…”. Situational asks what they would do: “A customer arrives as you close. What do you do?”' },
      { say: 'Anchors make the score fair. A 1 has no real example. A 3 has a real example but little about the result. A 5 shows the situation, actions and result.' },
      {
        code: {
          title: 'One question and its rubric',
          kind: 'write',
          prompt: 'Write one behavioral question for your role and its rubric: what a 1, a 3 and a 5 answer sound like. 4 to 8 sentences.',
          starter: 'Are you a hard worker?',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'A behavioral question', uses: '\\b(Tell me about|Describe a time|Give me an example)', flags: 'i' },
            { name: 'Describes a 1', uses: '\\b1\\b' },
            { name: 'Describes a 3', uses: '\\b3\\b' },
            { name: 'Describes a 5', uses: '\\b5\\b' },
            { name: 'A 5 names a result', uses: '\\bresult', flags: 'i' },
          ],
          hints: [
            'Start with “Tell me about a time you…” and a real moment from the job.',
            'Then one or two sentences for each anchor: 1, 3 and 5.',
            'A 5 should name the situation, what the person did, and the result.',
          ],
          solution: 'Question: Tell me about a time you had to handle an upset customer on your own. A 1 answer gives no real example, or blames the customer. A 3 answer gives a real example and a reasonable fix, but says little about how it ended. A 5 answer names the situation, what the person did step by step, and the result, such as the customer coming back. A 5 answer also says what they learned or would do next time.',
          review: 'The question should be about something the job really involves, and each anchor should be clear enough that two interviewers would give the same score.',
          after: 'Good. Write four more like it, so every skill on your scorecard has a question, and your guide is done.',
        },
      },
      {
        lab: {
          title: 'Test your questions',
          at: 1,
          intro: 'Bring your draft to the interview table. Odette checks every guide before it is used. Let her check yours.',
          steps: [
            {
              do: 'Read question 3 aloud',
              ask: 'Your draft says, “Do you have childcare for the evening shifts?” What should it be?',
              replies: ['Keep it: the shifts are real', '“This job has evening shifts on Tuesday and Thursday. Can you work them?”', 'Ask only the women'],
              right: 1,
              why: 'Ask about the job’s needs, the same way for everyone. Questions about family can be evidence of bias and tell you nothing about the work.',
            },
            {
              do: 'Check the weights',
              ask: 'Your weights are 40, 30, 20 and 20 percent. What is wrong?',
              replies: ['Nothing', 'They add to 110%, not 100%', 'Weights must all be equal'],
              right: 1,
              why: 'Weights must add up to 100 percent. Take ten points from the skill that matters least in your job analysis.',
            },
            {
              do: 'Time the guide',
              see: 'Read at a normal pace with short answers, five questions and follow-ups take about 35 minutes. With the welcome and the candidate’s questions, it is a 50-minute interview.',
            },
          ],
          record: 'Note every change Odette’s check led you to make, and why.',
          after: 'Good. A guide that has been checked before the first candidate saves you from fixing mistakes in front of one.',
        },
      },
      {
        say: 'Then the scorecard sheet itself, one page per candidate, filled in during or right after the interview.',
        board: {
          title: 'The scorecard sheet',
          lines: [
            'Candidate, date, interviewer',
            'Each skill, its weight, a score of 1 to 5',
            'A line of evidence beside every score',
            'The weighted total, worked out after',
          ],
        },
      },
      { say: 'Mistakes to catch: a question you would only ask some people, a rubric that rewards confidence over content, and weights that do not add to 100.' },
      {
        check: {
          ask: 'A rubric says a 5 answer is “very confident and likable.” What is the problem?',
          replies: ['Nothing: confidence matters most', 'It scores style and likability, not what the person did and its result', 'It is too long', '5 should be the lowest score'],
          right: 1,
          why: 'Anchors should describe the content of a good answer. Likability is where similarity bias creeps in, and confident people are not always right.',
        },
      },
      { say: 'Use the same guide for every candidate. If a question turns out to be weak, change it for the next search, not halfway through this one.' },
      { say: 'Keep both documents to two pages or less. Short documents get used; long ones get filed and forgotten.' },
      {
        note: {
          prompt: 'For your role, list the four skills on your scorecard, each with its weight and the task in your notes it comes from.',
          example: 'Customer service, 35%: greets and helps walk-in customers…',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you will test all of it on real people. Book your mock interview now: a friend, 20 minutes, sometime this week.' },
    ],
    recap: [
      'The job description is the master document: purpose, essential duties as actions, and requirements each tied to a task.',
      'The interview guide is a script: five questions tied to weighted skills, with anchors for a 1, 3 and 5.',
      'Check every question is job-related and asked of all, and that the weights add to 100.',
    ],
    words: [
      { term: 'behavioral question', means: 'an interview question about what someone actually did in the past' },
      { term: 'situational question', means: 'an interview question about what someone would do in a set scene' },
      { term: 'rubric anchor', means: 'a description of what an answer at a given score sounds like' },
      { term: 'interview guide', means: 'the script for a structured interview: questions, anchors and timing' },
    ],
    homework: {
      deed: 'Write your role’s job description, ad and interview guide',
      how: '1. From your job analysis notes, write the job description (two pages at most), tying each requirement to a task. 2. Cut a short ad from it, with pay and an accommodations line. 3. Write the interview guide: welcome, five questions with 1-3-5 anchors, weights adding to 100, and time for questions. 4. Book a friend for a 20-minute mock interview this week.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hr301-15',
    title: 'Project: test it and make it better',
    minutes: 14,
    goals: [
      'Run a mock interview with your guide and compare two scorers',
      'Have someone who does the job check your job description',
      'Keep a change log of what you tested and fixed',
    ],
    steps: [
      {
        say: 'A document you have not tested is a guess. Today you try every piece of your toolkit on real people and fix what breaks.',
        board: {
          title: 'HR 301 · Your Project: Test and Improve',
          lines: [
            'A mock interview with a real person',
            'Two scorers, compared',
            'A reader for the job description',
            'A change log of what you fixed',
          ],
        },
      },
      {
        say: 'The interview guide gets the hardest test. Here is how to run it.',
        board: {
          title: 'The mock interview',
          lines: [
            'A friend plays the candidate, from a real past job',
            'You run the guide word for word',
            'A second friend scores too',
            'Both score alone, then compare',
            'Ask the candidate what was unclear',
          ],
        },
      },
      { say: 'Before you start, tell your friends it is practice, the answers stay private, and they may stop or skip a question at any time.' },
      { say: 'Record it only with everyone’s clear permission, and delete it when you are done. Written notes work fine.' },
      { say: 'As you go, mark every time the candidate asks, “What do you mean?” That question shows a place where the wording needs fixing.' },
      {
        check: {
          ask: 'Your friend gives a vague answer to question 2, and so does your second friend in a retry. What is most likely?',
          replies: ['Both friends are poor candidates', 'The question invites vague answers; rewrite it to ask for one specific time', 'The rubric is too strict', 'Nothing needs to change'],
          right: 1,
          why: 'When different people give the same vague answer, the question is the cause. Asking for one specific time pulls out a real example.',
        },
      },
      { say: 'Then compare the scorers. On how many questions did you land within one point of each other? Low agreement means the anchors are unclear.' },
      {
        solve: {
          title: 'How well did the scorers agree?',
          prompt: 'Your guide has 5 questions. You and the second scorer were within one point of each other on 4 of them. What percent of the questions did you agree on?',
          answer: 80,
          unit: 'percent',
          accept: ['80%'],
          hints: [
            'Agreement = questions within one point ÷ all questions.',
            '4 ÷ 5 = 0.8.',
            '0.8 × 100 = 80%.',
          ],
          solution: 'Agreement = 4 ÷ 5 = 0.80 = 80%. Look at the one question you split on: its anchors need to be sharper.',
          after: 'Right. Now fix that one question’s anchors and you are closer to a panel that scores the same way.',
        },
      },
      {
        lab: {
          title: 'A mock interview with Odette',
          at: 1,
          intro: 'Come to the interview table. Odette will play your candidate, and a colleague of hers will score with you. Run your guide as written.',
          steps: [
            {
              do: 'Ask question 1 word for word',
              see: 'Odette answers with a clear story about a busy Saturday. You both score it a 4 with notes. That question works.',
            },
            {
              do: 'Follow up on a vague answer',
              ask: 'On question 2 Odette says, “I always stay calm with customers.” What do you ask next?',
              replies: ['“Can you tell me about one specific time?”', '“Great. Next question.”', '“That’s a bad answer.”'],
              right: 0,
              why: 'A general claim is not evidence. A neutral follow-up asking for one real time gets you something you can score against the anchors.',
            },
            {
              do: 'Compare the scores',
              see: 'On question 4 you gave a 5 and her colleague a 3. Your anchors for a 3 and a 5 both say “good result.” You rewrite the 5: it must name a result someone could check.',
            },
            {
              do: 'Ask Odette what was unclear',
              see: 'She says question 3 used the word “escalate,” which a newcomer may not know. You change it to “pass to your manager.”',
            },
          ],
          record: 'Note the two changes this mock interview led to, and why each makes the guide better.',
          after: 'Good. Two fixes in twenty minutes. That is what testing is for, and why no guide should meet a real candidate untested.',
        },
      },
      {
        say: 'Next, the job description. Check it against this list, then give it to a real reader.',
        board: {
          title: 'Checking the job description',
          lines: [
            'A stranger can say what the job is in one sentence',
            'Every requirement ties to a task',
            'No coded words; pay and schedule are there',
            'Short sentences, plain words',
            'Someone who does the job agrees it is true',
          ],
        },
      },
      { say: 'Give it to the person you interviewed in lesson 13 and ask one question: “Is this your job?” Their answer is the best test there is.' },
      { say: 'Then the onboarding plan and the review form. Would a new person know what to do on day one, and how they will be judged at day 90?' },
      {
        say: 'Write down every change as you make it. The change log becomes part of the toolkit.',
        board: {
          title: 'The change log',
          lines: [
            'What you tested, and with whom',
            'What went wrong',
            'What you changed',
            'Why it is better now',
          ],
        },
      },
      { say: 'In an interview, “I tested it, and here is what I fixed” is worth more than a perfect first draft. Employers hire people who improve their work.' },
      {
        code: {
          title: 'Write your change log',
          kind: 'write',
          prompt: 'Write a change log for your toolkit: at least three changes, each with what you tested, what went wrong and what you changed. 3 to 8 sentences.',
          starter: 'I fixed some stuff.',
          tests: [
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Says how it was tested', uses: '\\b(tested|mock|tried)', flags: 'i' },
            { name: 'At least three changes', count: '\\b(changed|rewrote|cut|added|removed)\\b', min: 3, flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|so that|so I)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you tested and with whom.',
            'Then one sentence a change: what went wrong, and what you changed, cut, rewrote or added.',
            'Give the reason for each, with “because” or “so.”',
          ],
          solution: 'I tested the interview guide in a mock interview with my friend Jordan, and a second friend scored it too. Question 2 drew vague answers every time, so I rewrote it to ask for one specific time a customer was upset. Our scores split by two points on question 4 because the anchors for a 3 and a 5 both said “good result,” so I changed the 5 to require a result someone could check. The barista I interviewed read the job description and said nobody uses the cleaning log, so I cut it. I added a buddy to day one of the onboarding plan because my own first day had no one to ask.',
          review: 'A good change log is specific: what was tested, what broke, what changed and why. It shows judgment, not just effort.',
          after: 'That log tells a hiring manager you test your work and act on what you find. Keep it at the end of the toolkit.',
        },
      },
      {
        check: {
          ask: 'You scored a 5 and your second scorer a 2 on the same answer. What is the best first step?',
          replies: ['Average them to 3.5', 'Use your score: it is your guide', 'Compare what each of you heard against the anchors, then sharpen that anchor', 'Drop the question'],
          right: 2,
          why: 'A three-point split means the anchor let you read the answer differently. Find which words caused it and rewrite them, then the next panel will agree.',
        },
      },
      { say: 'Thank your friends, keep their answers private, and send them the finished toolkit. They gave you an hour of their time.' },
      {
        explain: {
          ask: 'Why test an interview guide with a mock interview before using it on real candidates?',
          look: ['unclear', 'vague', 'scorers', 'fix', 'fair'],
          model: 'A mock interview shows which questions are unclear or draw vague answers, and whether two scorers agree. Fixing that before real candidates makes the interview fairer and the scores more useful.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Test the interview guide in a mock interview, with two people scoring alone, then compare and sharpen the anchors.',
      'Ask someone who does the job, “Is this your job?” about your job description.',
      'Keep a change log: what you tested, what went wrong, what you changed and why.',
    ],
    words: [
      { term: 'mock interview', means: 'a practice interview run with a stand-in candidate' },
      { term: 'scorer agreement', means: 'how often two interviewers give nearly the same score' },
      { term: 'change log', means: 'a record of what was changed in a piece of work, and why' },
      { term: 'follow-up question', means: 'a neutral question that asks for a specific example' },
    ],
    homework: {
      deed: 'Run a mock interview with your guide and write your change log',
      how: '1. Run your interview guide with a friend as the candidate and a second friend scoring. 2. Score alone, compare, and work out your agreement. 3. Ask the person from your job analysis whether the job description is their job. 4. Fix what you found and write a change log of at least three changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hr301-16',
    title: 'Project: finish it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Assemble the toolkit into one clean, honest document',
      'Describe the project on a résumé and in a 60-second interview story',
      'Choose what to learn next in HR',
    ],
    steps: [
      {
        say: 'You built and tested your toolkit. Today you finish it, learn to show it, and plan your next step in HR.',
        board: {
          title: 'HR 301 · Your Project: Finish and Show',
          lines: [
            'One clean PDF',
            'A résumé line that is honest',
            'A 60-second story for interviews',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Assemble it as one PDF, in the order an employer would use it.',
        board: {
          title: 'Assemble the toolkit',
          lines: [
            'Cover: the role, the organization, your name, the date',
            'A contents line',
            'The five pieces, in life-cycle order',
            'The change log at the end',
            'No real people’s names or private details',
          ],
        },
      },
      { say: 'Say on the cover that it is a student project, and whether the owner used it. Honest framing makes it more believable, not less.' },
      { say: 'The résumé line: a strong verb, what you made, the scale, and the result. “Built an HR toolkit…” beats “Responsible for HR documents.”' },
      {
        check: {
          ask: 'Which résumé line describes the project honestly and well?',
          replies: ['Ran HR for a café', 'Responsible for various HR tasks', 'Built a hiring and onboarding toolkit for a café role; tested it in a mock interview', 'HR expert'],
          right: 2,
          why: 'It says what you made and how you tested it, with no claim to have run HR. Specific and true beats big and vague.',
        },
      },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write your résumé line, then a portfolio summary of the toolkit: what it holds, how you built it, how you tested it, and the result. 3 to 6 sentences in all.',
          starter: 'Responsible for various HR stuff.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Built|Created|Designed|Wrote|Developed)\\b' },
            { name: 'Names the job description', uses: 'job description', flags: 'i' },
            { name: 'Names the interview guide', uses: 'interview', flags: 'i' },
            { name: 'Names the onboarding plan', uses: 'onboarding', flags: 'i' },
            { name: 'No weak phrases', lacks: '\\b(responsible for|helped with|various|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Built or Designed, then what you made and for which role.',
            'Then how you built it: the job analysis and its sources.',
            'Then how you tested it, one thing you changed, and the result.',
          ],
          solution: 'Built an HR toolkit for a front-desk role at a local dental office: a job analysis, a job description, a structured interview guide with a scorecard, a 30-60-90 onboarding plan and a review form. I based the job analysis on a 20-minute interview with the office manager and the O*NET task list. I tested the interview guide in a mock interview and rewrote two questions that drew vague answers. The office manager plans to use the onboarding plan for her next hire.',
          review: 'The line should start with a strong verb and say what was made. The summary should be specific and honest about what was tested and used.',
          after: 'Good. That paragraph goes on a portfolio page or into a cover letter as it stands.',
        },
      },
      {
        say: 'In an interview, tell it in about sixty seconds. Four beats, said aloud twice before you go.',
        board: {
          title: 'Tell it in 60 seconds',
          lines: [
            'The situation: who needed what',
            'What you did: the five pieces',
            'How you tested it, and one fix',
            'The result, and what you learned',
          ],
        },
      },
      { say: 'This is the STAR pattern: situation, task, action, result. It is what your lesson 3 rubric rewarded. Now you are the candidate.' },
      { say: 'Expect a follow-up: “A manager wants to skip the interviews and hire a friend. What do you do?” You know this: advise, explain the risk, one process.' },
      {
        lab: {
          title: 'Practice your 60 seconds',
          at: 1,
          intro: 'Come to the interview table one last time. Odette will interview you about your project, as an HR manager would.',
          steps: [
            {
              do: 'Tell your story',
              see: 'You tell it in 75 seconds. Odette nods at the change log and asks how it turned out.',
            },
            {
              do: 'Answer the hard question',
              ask: 'Odette asks, “What was the hardest part?” Which answer works best?',
              replies: ['“Nothing was hard.”', '“Getting two scorers to agree. We split on one question, so I rewrote its anchors.”', '“My friends were bad at it.”'],
              right: 1,
              why: 'It names a real problem, what you did about it, and shows you improve your work. That is what the question is really asking.',
            },
            {
              do: 'Hear her feedback',
              see: 'She says you spent too long on the job description and too little on the test. You cut the first part to one sentence, and it lands in 60 seconds.',
            },
          ],
          record: 'Write your 60-second story in four short lines: situation, what you did, how you tested it, the result.',
          after: 'Good. Say it aloud twice more at home. A story you have told before comes out calm in the real room.',
        },
      },
      {
        say: 'And what next? Here are the roads from this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'HR 302: employment law and compliance',
            'HR 303: compensation and benefits',
            'HR 304: talent development and labor relations',
            'Certifications: HRCI’s aPHR, SHRM’s SHRM-CP',
            'First jobs: HR assistant, recruiting coordinator',
          ],
        },
      },
      { say: 'The aPHR, from HRCI, is made for people new to HR. Check each body’s website for its current eligibility, exam and fees before you plan.' },
      {
        check: {
          ask: 'Which credential is designed for people new to human resources?',
          replies: ['The aPHR, from HRCI', 'A law license', 'A CPA license', 'The SPHR, for senior HR leaders'],
          right: 0,
          why: 'The aPHR, Associate Professional in Human Resources, is HRCI’s entry-level certification. The SPHR is for experienced senior professionals.',
        },
      },
      { say: 'Keep the toolkit current. When you learn HR 302’s law or HR 303’s pay rules, come back and add what this version does not yet know.' },
      { say: 'Share the toolkit with one person who could use it: the owner, the person you interviewed, or a teacher. A user’s feedback beats a grade.' },
      {
        note: {
          prompt: 'Write the one thing you will learn next in HR, and the first step you will take toward it this month.',
          example: 'HR 302, because… This month I will…',
        },
      },
      { pause: PAUSE },
      { say: 'That is HR 301. You have followed a person from the first ad to the farewell, and built tools to treat people well at every stage. Use them.' },
    ],
    recap: [
      'Assemble one honest PDF: a cover, the five pieces in life-cycle order, the change log, no private details.',
      'Describe it with a strong verb, what you made and how you tested it, and tell it as a 60-second STAR story.',
      'Next: HR 302, 303 and 304, an entry-level certification like the aPHR, and a first HR job.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work that you can show employers' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story' },
      { term: 'aPHR', means: 'Associate Professional in Human Resources, HRCI’s entry-level certification' },
      { term: 'SHRM-CP', means: 'the SHRM Certified Professional credential for HR practitioners' },
    ],
    homework: {
      deed: 'Finish your HR toolkit PDF and add it to your résumé',
      how: '1. Assemble the cover, contents, five pieces and change log into one PDF, with no real people’s private details. 2. Send it to one person who could use it and note their reply. 3. Add your résumé line and the portfolio summary to your résumé or portfolio page. 4. Say your 60-second story aloud twice. 5. Write down your next HR step and its date.',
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
  {
    ask: 'Last quarter a firm spent $30,000 on external hiring costs and $20,000 on internal ones, and hired 25 people. What was its cost per hire?',
    replies: ['$2,000', '$1,200', '$800', '$50,000'],
    right: 0,
    why: 'Cost per hire = (external + internal) ÷ hires = ($30,000 + $20,000) ÷ 25 = $2,000.',
  },
  {
    ask: 'A screening step passes 60% of one group of applicants and 45% of another. What does the four-fifths rule say?',
    replies: ['No concern: 45% is close to half', 'A flag for adverse impact: 0.45 ÷ 0.60 = 0.75, under 0.80', 'Proof of illegal discrimination', 'It applies only when fewer than ten people apply'],
    right: 1,
    why: 'The lower rate divided by the higher is 0.75, below four-fifths. It is a signal to look closely at the step, not proof on its own.',
  },
  {
    ask: 'Why should each interviewer on a panel score a candidate alone before the panel talks?',
    replies: ['To finish sooner', 'So the manager can overrule the others', 'So the first opinion spoken does not anchor everyone else', 'Because the law forbids talking'],
    right: 2,
    why: 'The first view voiced, often the most senior one, pulls the others toward it. Scoring alone keeps each score tied to the evidence.',
  },
  {
    ask: 'Which goal for a warehouse picker is a SMART goal?',
    replies: ['Be faster on the floor', 'Show more ownership', 'Try harder this quarter', 'Raise accuracy from 97% to 99.5% by March 31, checked in the weekly audit'],
    right: 3,
    why: 'It says what, how much, by when and how it is measured. The others cannot be measured, so no one could tell if they were met.',
  },
  {
    ask: 'In a single layoff, a 52-year-old worker is offered a separation agreement. Under federal law, how much time must the worker be given?',
    replies: ['21 days to consider it, and 7 days to change their mind after signing', '24 hours to sign', '45 days in every case', 'No time at all'],
    right: 0,
    why: 'For workers 40 and over, federal law (the OWBPA) requires 21 days to consider, 45 in a group layoff, and 7 days to revoke after signing.',
  },
  {
    ask: 'A bar is hiring a bartender. Which interview question about age is appropriate?',
    replies: ['“What year did you graduate?”', '“How old are your children?”', '“When were you born?”', '“Are you old enough to serve alcohol under our state’s law?”'],
    right: 3,
    why: 'Ask only what the job needs: whether the person meets the legal minimum age to serve. Birth years and graduation dates invite age bias.',
  },
  {
    ask: 'Before deciding the discipline for an attendance problem, what should HR check first?',
    replies: ['The worker’s age', 'What the worker’s friends think', 'The policy, and how others with the same record were treated', 'Whether the worker is popular'],
    right: 2,
    why: 'Consistency with the policy and with past cases is what makes discipline fair, and it is the best protection against a claim of unequal treatment.',
  },
  {
    ask: 'A company with 50 employees ends someone’s job. What does COBRA let that person do?',
    replies: ['Keep the group health plan for a time, usually paying the full cost', 'Get free health insurance for life', 'Collect unemployment from the employer', 'Keep their job title'],
    right: 0,
    why: 'COBRA, for employers with 20 or more employees, lets people keep group health coverage for a time, usually up to 18 months after a job ends, at their own cost.',
  },
  {
    ask: 'You must write a job description for a role you have never done. Which pair of sources is best?',
    replies: ['A competitor’s ad and a guess', 'A TV show about the job', 'The manager’s wish list alone', 'A 20-minute talk with someone in the job, and the O*NET task list'],
    right: 3,
    why: 'Someone who does the job knows the real tasks, and O*NET catches what they forget. Two sources check each other.',
  },
  {
    ask: 'What is the main advantage of a stay interview over an exit interview?',
    replies: ['It is shorter', 'It finds what to fix while the person still works there', 'It is required by law', 'It replaces pay raises'],
    right: 1,
    why: 'An exit interview learns why someone left after it is too late. A stay interview asks the same questions in time to keep them.',
  },
];
